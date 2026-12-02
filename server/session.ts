import crypto from 'node:crypto'
import type { Request, Response } from 'express'
import { config } from './config.js'

export const SESSION_COOKIE_NAME = 'bm_parent_session'
export const OAUTH_STATE_COOKIE_NAME = 'bm_daxko_oauth_state'

const SESSION_TTL_MS = 1000 * 60 * 60 * 4 // 4 hours sliding session
const STATE_TTL_MS = 1000 * 60 * 10 // 10 minutes for OAuth redirect flow

export interface ParentSession {
  id: string
  memberId: string
  unitId: string
  fullName: string
  email: string
  memberAccessToken: string
  memberTokenExpiresAt: number
  authorizedMemberIds: string[]
  ownedCartIds: string[]
  createdAt: number
  expiresAt: number
}

const sessions = new Map<string, ParentSession>()

// Periodic cleanup of expired server-side sessions
setInterval(() => {
  const now = Date.now()
  for (const [id, session] of sessions.entries()) {
    if (session.expiresAt <= now) {
      sessions.delete(id)
    }
  }
}, 1000 * 60 * 15).unref()

function signValue(value: string): string {
  const signature = crypto
    .createHmac('sha256', config.sessionSecret)
    .update(value)
    .digest('base64url')
  return `${value}.${signature}`
}

function verifySignedValue(signed: string | undefined): string | null {
  if (!signed || !signed.includes('.')) return null
  const lastDot = signed.lastIndexOf('.')
  const raw = signed.slice(0, lastDot)
  const providedSig = signed.slice(lastDot + 1)
  if (!raw || !providedSig) return null

  const expectedSig = crypto
    .createHmac('sha256', config.sessionSecret)
    .update(raw)
    .digest('base64url')

  const providedBuf = Buffer.from(providedSig)
  const expectedBuf = Buffer.from(expectedSig)
  if (providedBuf.length !== expectedBuf.length) return null
  if (!crypto.timingSafeEqual(providedBuf, expectedBuf)) return null
  return raw
}

function isCrossSiteDeployment(): boolean {
  try {
    const frontendUrl = new URL(config.frontendOrigin)
    if (config.daxko.oauthRedirectUri) {
      const redirectUrl = new URL(config.daxko.oauthRedirectUri)
      return frontendUrl.hostname !== redirectUrl.hostname
    }
    return false
  } catch {
    return false
  }
}

function cookieOptions(maxAgeMs: number) {
  const crossSite = config.isProduction && isCrossSiteDeployment()
  return {
    httpOnly: true,
    secure: config.isProduction,
    sameSite: (crossSite ? 'none' : 'lax') as 'none' | 'lax',
    path: '/',
    maxAge: maxAgeMs,
  }
}

export function issueOAuthStateCookie(res: Response): string {
  const nonce = crypto.randomBytes(24).toString('base64url')
  const issuedAt = Date.now().toString()
  const payload = `${nonce}:${issuedAt}`
  res.cookie(OAUTH_STATE_COOKIE_NAME, signValue(payload), cookieOptions(STATE_TTL_MS))
  return nonce
}

export function verifyAndClearOAuthState(
  req: Request,
  res: Response,
  returnedState: string | undefined
): boolean {
  const cookieRaw = req.cookies?.[OAUTH_STATE_COOKIE_NAME] as string | undefined
  res.clearCookie(OAUTH_STATE_COOKIE_NAME, { path: '/' })

  if (!returnedState || !cookieRaw) return false
  const verifiedPayload = verifySignedValue(cookieRaw)
  if (!verifiedPayload) return false

  const [storedNonce, issuedAtRaw] = verifiedPayload.split(':')
  const issuedAt = Number(issuedAtRaw)
  if (!storedNonce || Number.isNaN(issuedAt)) return false
  if (Date.now() - issuedAt > STATE_TTL_MS) return false

  const a = Buffer.from(storedNonce)
  const b = Buffer.from(returnedState)
  if (a.length !== b.length) return false
  return crypto.timingSafeEqual(a, b)
}

export function createParentSession(
  res: Response,
  data: Omit<ParentSession, 'id' | 'createdAt' | 'expiresAt' | 'ownedCartIds'>
): ParentSession {
  const id = crypto.randomBytes(32).toString('base64url')
  const now = Date.now()
  const session: ParentSession = {
    ...data,
    id,
    ownedCartIds: [],
    createdAt: now,
    expiresAt: now + SESSION_TTL_MS,
  }
  sessions.set(id, session)
  res.cookie(SESSION_COOKIE_NAME, signValue(id), cookieOptions(SESSION_TTL_MS))
  return session
}

export function getParentSession(req: Request, res?: Response): ParentSession | null {
  const signedId = req.cookies?.[SESSION_COOKIE_NAME] as string | undefined
  const sessionId = verifySignedValue(signedId)
  if (!sessionId) return null

  const session = sessions.get(sessionId)
  if (!session) return null

  if (session.expiresAt <= Date.now()) {
    sessions.delete(sessionId)
    if (res) res.clearCookie(SESSION_COOKIE_NAME, { path: '/' })
    return null
  }

  // Sliding session renewal
  session.expiresAt = Date.now() + SESSION_TTL_MS
  return session
}

export function destroyParentSession(req: Request, res: Response): void {
  const signedId = req.cookies?.[SESSION_COOKIE_NAME] as string | undefined
  const sessionId = verifySignedValue(signedId)
  if (sessionId) {
    sessions.delete(sessionId)
  }
  res.clearCookie(SESSION_COOKIE_NAME, { path: '/' })
}

export function isMemberAuthorizedInSession(
  session: ParentSession,
  requestedMemberId: string
): boolean {
  if (!requestedMemberId) return false
  return session.authorizedMemberIds.includes(requestedMemberId)
}

export function registerOwnedCart(session: ParentSession, cartId: string): void {
  if (cartId && !session.ownedCartIds.includes(cartId)) {
    session.ownedCartIds.push(cartId)
  }
}

export function isCartOwnedBySession(session: ParentSession, cartId: string): boolean {
  if (!cartId) return false
  return session.ownedCartIds.includes(cartId)
}
