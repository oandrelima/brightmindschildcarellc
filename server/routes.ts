import { Router, type NextFunction, type Request, type Response } from 'express'
import { config } from './config.js'
import {
  addOfferingToRegistrationCart,
  buildMemberOAuthUrl,
  createRegistrationCart,
  DaxkoApiError,
  exchangeMemberAuthorizationCode,
  fetchAuthenticatedMember,
  fetchAuthorizedCheckins,
  fetchBundleRequirements,
  fetchUnitMembers,
  fetchUnitRegistrations,
  generateCartOneTimeCheckoutLink,
  searchDaxkoOfferings,
  submitBundleSteps,
} from './daxkoClient.js'
import { logger } from './logger.js'
import {
  createParentSession,
  destroyParentSession,
  getParentSession,
  isCartOwnedBySession,
  isMemberAuthorizedInSession,
  issueOAuthStateCookie,
  type ParentSession,
  registerOwnedCart,
  verifyAndClearOAuthState,
} from './session.js'

interface AuthenticatedRequest extends Request {
  parentSession?: ParentSession
}

// Lightweight in-memory rate limiter for auth & write routes
function createRateLimiter(maxRequests: number, windowMs: number) {
  const hits = new Map<string, { count: number; resetAt: number }>()

  setInterval(() => {
    const now = Date.now()
    for (const [key, entry] of hits.entries()) {
      if (entry.resetAt <= now) hits.delete(key)
    }
  }, windowMs).unref()

  return (req: Request, res: Response, next: NextFunction) => {
    const key = req.ip || 'unknown'
    const now = Date.now()
    const current = hits.get(key)

    if (!current || current.resetAt <= now) {
      hits.set(key, { count: 1, resetAt: now + windowMs })
      next()
      return
    }

    if (current.count >= maxRequests) {
      res.status(429).json({
        error: 'TOO_MANY_REQUESTS',
        message: 'Too many requests. Please wait a moment and try again.',
      })
      return
    }

    current.count += 1
    next()
  }
}

function requireParentSession(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  const session = getParentSession(req, res)
  if (!session) {
    res.status(401).json({
      error: 'UNAUTHORIZED',
      message: 'Please sign in with your Daxko account to access the Parent Portal.',
    })
    return
  }
  req.parentSession = session
  next()
}

function handleApiError(err: unknown, res: Response, context: string): void {
  if (err instanceof DaxkoApiError) {
    logger.warn(`Daxko error in ${context}`, { code: err.code, status: err.status })
    res.status(err.status >= 400 && err.status < 600 ? err.status : 502).json({
      error: err.code,
      message: err.message,
    })
    return
  }

  logger.error(`Unexpected error in ${context}`, {
    name: err instanceof Error ? err.name : 'UnknownError',
  })
  res.status(500).json({
    error: 'INTERNAL_SERVER_ERROR',
    message: 'An unexpected error occurred while communicating with Daxko.',
  })
}

export function createApiRouter(): Router {
  const router = Router()
  const authLimiter = createRateLimiter(30, 60_000)
  const writeLimiter = createRateLimiter(25, 60_000)

  // Health & Non-Sensitive Integration Status
  router.get('/health', (_req, res) => {
    res.json({
      ok: true,
      service: 'brightminds-daxko-bff',
      timestamp: new Date().toISOString(),
    })
  })

  router.get('/daxko/status', (_req, res) => {
    res.json({
      partnerApiConfigured: config.daxko.isPartnerApiConfigured,
      memberOAuthConfigured: config.daxko.isMemberOAuthConfigured,
      operationsHost: config.daxko.operationsHost,
      accountPortalUrl: config.daxko.accountPortalUrl || null,
    })
  })

  // ===========================================================================
  // 1. OAuth 2.0 Authorization Code Flow (Official Daxko Member Authentication)
  // ===========================================================================

  router.get('/auth/session', (req, res) => {
    const session = getParentSession(req, res)
    if (!session) {
      res.json({
        authenticated: false,
        memberOAuthConfigured: config.daxko.isMemberOAuthConfigured,
      })
      return
    }

    res.json({
      authenticated: true,
      memberOAuthConfigured: config.daxko.isMemberOAuthConfigured,
      account: {
        memberId: session.memberId,
        unitId: session.unitId,
        fullName: session.fullName,
        email: session.email,
      },
    })
  })

  router.get('/auth/daxko/login', authLimiter, (_req, res) => {
    if (!config.daxko.isMemberOAuthConfigured) {
      res.redirect(`${config.frontendOrigin}/parent-portal?auth_error=oauth_not_configured`)
      return
    }

    try {
      const state = issueOAuthStateCookie(res)
      const authorizeUrl = buildMemberOAuthUrl(state)
      res.redirect(authorizeUrl)
    } catch (err) {
      logger.error('Failed to initiate Daxko OAuth login', {
        name: err instanceof Error ? err.name : 'UnknownError',
      })
      res.redirect(`${config.frontendOrigin}/parent-portal?auth_error=login_init_failed`)
    }
  })

  router.get('/auth/daxko/callback', authLimiter, async (req, res) => {
    const errorParam = typeof req.query.error === 'string' ? req.query.error : undefined
    const code = typeof req.query.code === 'string' ? req.query.code : undefined
    const state = typeof req.query.state === 'string' ? req.query.state : undefined

    if (errorParam) {
      logger.warn('Daxko OAuth callback returned error', { error: errorParam })
      res.redirect(`${config.frontendOrigin}/parent-portal?auth_error=access_denied`)
      return
    }

    // Strict CSRF state verification
    if (!verifyAndClearOAuthState(req, res, state)) {
      logger.warn('Daxko OAuth state mismatch — potential CSRF rejected')
      res.redirect(`${config.frontendOrigin}/parent-portal?auth_error=invalid_state`)
      return
    }

    if (!code) {
      res.redirect(`${config.frontendOrigin}/parent-portal?auth_error=missing_code`)
      return
    }

    try {
      // Exchange authorization code server-to-server for member-scoped token
      const tokenData = await exchangeMemberAuthorizationCode(code)

      // Fetch authenticated parent identity from Daxko /v3/members/me
      const member = await fetchAuthenticatedMember(tokenData.accessToken)

      // Resolve all authorized members strictly within the parent's own Daxko unit
      const authorizedMemberIds = new Set<string>([member.memberId])
      if (member.unitId) {
        try {
          const unit = await fetchUnitMembers(member.unitId, member.memberId)
          for (const unitMember of unit.members) {
            authorizedMemberIds.add(unitMember.memberId)
          }
        } catch (unitErr) {
          logger.warn('Could not preload unit members during callback; will retry on dashboard load', {
            status: unitErr instanceof DaxkoApiError ? unitErr.status : 500,
          })
        }
      }

      createParentSession(res, {
        memberId: member.memberId,
        unitId: member.unitId,
        fullName: member.fullName,
        email: member.email,
        memberAccessToken: tokenData.accessToken,
        memberTokenExpiresAt: Date.now() + tokenData.expiresIn * 1000,
        authorizedMemberIds: Array.from(authorizedMemberIds),
      })

      res.redirect(`${config.frontendOrigin}/parent-portal?auth=success`)
    } catch (err) {
      logger.error('Daxko OAuth callback failed', {
        code: err instanceof DaxkoApiError ? err.code : 'CALLBACK_FAILED',
        status: err instanceof DaxkoApiError ? err.status : 500,
      })
      res.redirect(`${config.frontendOrigin}/parent-portal?auth_error=token_exchange_failed`)
    }
  })

  router.post('/auth/logout', (req, res) => {
    destroyParentSession(req, res)
    res.json({ ok: true })
  })

  // ===========================================================================
  // 2. Protected Parent Portal Dashboard & Strict Family-Scoped Endpoints
  // ===========================================================================

  router.get('/portal/dashboard', requireParentSession, async (req: AuthenticatedRequest, res) => {
    const session = req.parentSession!

    try {
      // 1. Refresh authorized household members live from Daxko
      let unitName: string | undefined
      let unitStatus: string | undefined
      let unitMembers: Awaited<ReturnType<typeof fetchUnitMembers>>['members'] = []
      let unitAvailable = true

      if (session.unitId) {
        try {
          const unitData = await fetchUnitMembers(session.unitId, session.memberId)
          unitName = unitData.unitName
          unitStatus = unitData.unitStatus
          unitMembers = unitData.members
          // Refresh authorized member IDs strictly from Daxko's authoritative unit membership
          const refreshedIds = new Set<string>([session.memberId])
          for (const m of unitMembers) refreshedIds.add(m.memberId)
          session.authorizedMemberIds = Array.from(refreshedIds)
        } catch {
          unitAvailable = false
        }
      } else {
        unitAvailable = false
      }

      // 2. Fetch live registrations for this authenticated unit only
      let registrationsAvailable = true
      let registrations: Awaited<ReturnType<typeof fetchUnitRegistrations>> = []
      try {
        registrations = await fetchUnitRegistrations(
          session.memberId,
          session.authorizedMemberIds
        )
      } catch {
        registrationsAvailable = false
      }

      // 3. Fetch attendance / check-ins strictly filtered to authorized unit members
      const attendance = await fetchAuthorizedCheckins(session.authorizedMemberIds, 30)

      // Separate children/dependents from household members while preserving all authorized dependents
      const children = unitMembers
        .filter((m) => m.isChild)
        .map((child) => ({
          ...child,
          registrations: registrations.filter((reg) => reg.memberId === child.memberId),
        }))

      // If Daxko didn't return relationship/DOB tags to distinguish children, expose non-primary unit members clearly
      const otherHouseholdMembers = unitMembers
        .filter((m) => !m.isChild && m.memberId !== session.memberId)
        .map((member) => ({
          ...member,
          registrations: registrations.filter((reg) => reg.memberId === member.memberId),
        }))

      res.json({
        account: {
          memberId: session.memberId,
          unitId: session.unitId || null,
          unitName: unitName || null,
          unitStatus: unitStatus || null,
          fullName: session.fullName,
          email: session.email || null,
        },
        unitAvailable,
        children,
        otherHouseholdMembers,
        registrationsAvailable,
        registrations,
        attendance,
        support: {
          accountPortalUrl: config.daxko.accountPortalUrl || null,
          supportEmail: 'hello@brightmindschildcare.com',
          supportPhone: '(555) 234-8910',
        },
      })
    } catch (err) {
      handleApiError(err, res, 'GET /portal/dashboard')
    }
  })

  // Strict per-child endpoint with explicit IDOR protection
  router.get(
    '/portal/children/:memberId',
    requireParentSession,
    async (req: AuthenticatedRequest, res) => {
      const session = req.parentSession!
      const requestedMemberId = String(req.params.memberId || '')

      if (!isMemberAuthorizedInSession(session, requestedMemberId)) {
        logger.warn('Blocked unauthorized child access attempt', {
          authenticatedMemberId: session.memberId,
        })
        res.status(403).json({
          error: 'FORBIDDEN',
          message: 'You are not authorized to access records for this member.',
        })
        return
      }

      try {
        const [unitData, registrations, attendance] = await Promise.all([
          session.unitId
            ? fetchUnitMembers(session.unitId, session.memberId)
            : Promise.resolve({ members: [] }),
          fetchUnitRegistrations(session.memberId, [requestedMemberId]),
          fetchAuthorizedCheckins([requestedMemberId], 30),
        ])

        const child = unitData.members.find((m) => m.memberId === requestedMemberId) || null
        res.json({ child, registrations, attendance })
      } catch (err) {
        handleApiError(err, res, 'GET /portal/children/:memberId')
      }
    }
  )

  // ===========================================================================
  // 3. Live Daxko Programs & Offerings Discovery (Server-Side Proxy — Safe)
  // ===========================================================================

  router.get('/daxko/offerings', async (req, res) => {
    if (!config.daxko.isPartnerApiConfigured) {
      res.json({
        configured: false,
        offerings: [],
        message:
          'Live Daxko offerings will appear here once Daxko Partner API credentials are configured on the server.',
      })
      return
    }

    try {
      const search = typeof req.query.search === 'string' ? req.query.search.trim() : undefined
      const programType =
        typeof req.query.program_type === 'string' ? req.query.program_type.trim() : undefined

      const offerings = await searchDaxkoOfferings({ search, programType })
      res.json({
        configured: true,
        offerings,
      })
    } catch (err) {
      handleApiError(err, res, 'GET /daxko/offerings')
    }
  })

  // ===========================================================================
  // 4. Official Daxko Program Registration Cart & Hosted One-Time Checkout Flow
  // ===========================================================================

  router.post(
    '/daxko/registrations/start',
    writeLimiter,
    requireParentSession,
    async (req: AuthenticatedRequest, res) => {
      const session = req.parentSession!
      const body = (req.body || {}) as Record<string, unknown>

      const memberId = typeof body.memberId === 'string' ? body.memberId.trim() : ''
      const programId = typeof body.programId === 'string' ? body.programId.trim() : ''
      const offeringId = typeof body.offeringId === 'string' ? body.offeringId.trim() : ''
      const locationId = typeof body.locationId === 'string' ? body.locationId.trim() : ''

      if (!memberId || !programId || !offeringId || !locationId) {
        res.status(400).json({
          error: 'VALIDATION_ERROR',
          message: 'memberId, programId, offeringId, and locationId are required.',
        })
        return
      }

      // CRITICAL SECURITY CHECK: Verify parent is only registering a member of their own unit
      if (!isMemberAuthorizedInSession(session, memberId)) {
        logger.warn('Blocked registration attempt for unauthorized memberId', {
          authenticatedMemberId: session.memberId,
        })
        res.status(403).json({
          error: 'FORBIDDEN',
          message: 'You can only register members linked to your own Daxko account.',
        })
        return
      }

      try {
        // Step 1: Create official Daxko registration cart
        const { cartId } = await createRegistrationCart()
        registerOwnedCart(session, cartId)

        // Step 2: Add offering to cart for the selected child
        const bundle = await addOfferingToRegistrationCart(cartId, {
          memberId,
          programId,
          offeringId,
          locationId,
        })

        // Step 3: Fetch any required instances, custom questions, and agreements
        const requirements = await fetchBundleRequirements(
          cartId,
          bundle.productBundleId,
          bundle.requiredSteps
        )

        res.status(201).json({
          cartId,
          productBundleId: bundle.productBundleId,
          requiredSteps: bundle.requiredSteps,
          requirements,
        })
      } catch (err) {
        handleApiError(err, res, 'POST /daxko/registrations/start')
      }
    }
  )

  router.post(
    '/daxko/registrations/:cartId/bundles/:bundleId/steps',
    writeLimiter,
    requireParentSession,
    async (req: AuthenticatedRequest, res) => {
      const session = req.parentSession!
      const cartId = String(req.params.cartId || '')
      const bundleId = String(req.params.bundleId || '')

      if (!isCartOwnedBySession(session, cartId)) {
        res.status(403).json({
          error: 'FORBIDDEN',
          message: 'You are not authorized to modify this registration cart.',
        })
        return
      }

      const body = (req.body || {}) as {
        instances?: unknown
        questions?: unknown
        agreements?: unknown
      }

      try {
        await submitBundleSteps(cartId, bundleId, {
          instances: body.instances,
          questions: body.questions,
          agreements: body.agreements,
        })
        res.json({ ok: true, cartId, productBundleId: bundleId })
      } catch (err) {
        handleApiError(err, res, 'POST /daxko/registrations/:cartId/bundles/:bundleId/steps')
      }
    }
  )

  router.post(
    '/daxko/registrations/:cartId/checkout',
    writeLimiter,
    requireParentSession,
    async (req: AuthenticatedRequest, res) => {
      const session = req.parentSession!
      const cartId = String(req.params.cartId || '')

      if (!isCartOwnedBySession(session, cartId)) {
        res.status(403).json({
          error: 'FORBIDDEN',
          message: 'You are not authorized to check out this registration cart.',
        })
        return
      }

      try {
        const returnUrl = new URL(config.daxko.checkoutReturnUri)
        returnUrl.searchParams.set('cart_id', cartId)

        const { url } = await generateCartOneTimeCheckoutLink(cartId, returnUrl.toString())
        res.json({
          cartId,
          checkoutUrl: url,
          expiresInSeconds: 600,
        })
      } catch (err) {
        handleApiError(err, res, 'POST /daxko/registrations/:cartId/checkout')
      }
    }
  )

  return router
}
