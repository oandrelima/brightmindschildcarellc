import crypto from 'node:crypto'
import dotenv from 'dotenv'

dotenv.config()

const nodeEnv = process.env.NODE_ENV || 'development'
const isProduction = nodeEnv === 'production'

function resolveSessionSecret(): string {
  const secret = process.env.SESSION_SECRET?.trim()
  const isDefaultPlaceholder =
    !secret || secret.startsWith('replace-with-') || secret.length < 32

  if (isDefaultPlaceholder) {
    if (isProduction) {
      throw new Error(
        'FATAL: SESSION_SECRET must be set to a strong random string (at least 32 characters) in production.'
      )
    }
    // Ephemeral dev-only secret so local startups never use a predictable static string
    return crypto.randomBytes(32).toString('hex')
  }

  return secret
}

function parseKeywords(raw: string | undefined, fallback: string[]): string[] {
  if (!raw || !raw.trim()) return fallback
  return raw
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean)
}

const daxkoApiBaseUrl = (process.env.DAXKO_API_BASE_URL || 'https://api.daxko.com/v3').replace(
  /\/+$/,
  ''
)
const daxkoOperationsHost = (
  process.env.DAXKO_OPERATIONS_HOST || 'operations.daxko.com'
).replace(/^https?:\/\//, '').replace(/\/+$/, '')

const daxkoOrgClientId = process.env.DAXKO_ORG_CLIENT_ID?.trim() || ''
const daxkoApiClientId = process.env.DAXKO_API_CLIENT_ID?.trim() || ''
const daxkoApiClientSecret = process.env.DAXKO_API_CLIENT_SECRET?.trim() || ''
const daxkoOAuthRedirectUri = process.env.DAXKO_OAUTH_REDIRECT_URI?.trim() || ''
const frontendOrigin = (process.env.FRONTEND_ORIGIN || 'http://localhost:5173').replace(
  /\/+$/,
  ''
)

const isPartnerApiConfigured = Boolean(
  daxkoOrgClientId && daxkoApiClientId && daxkoApiClientSecret
)

const isMemberOAuthConfigured = Boolean(isPartnerApiConfigured && daxkoOAuthRedirectUri)

export const config = {
  nodeEnv,
  isProduction,
  port: Number(process.env.PORT || 3001),
  trustProxy: process.env.TRUST_PROXY === 'true' || isProduction,
  frontendOrigin,
  sessionSecret: resolveSessionSecret(),
  daxko: {
    apiBaseUrl: daxkoApiBaseUrl,
    operationsHost: daxkoOperationsHost,
    orgClientId: daxkoOrgClientId,
    apiClientId: daxkoApiClientId,
    apiClientSecret: daxkoApiClientSecret,
    oauthRedirectUri: daxkoOAuthRedirectUri,
    oauthScope:
      process.env.DAXKO_OAUTH_SCOPE?.trim() ||
      (daxkoOrgClientId ? `client:${daxkoOrgClientId} member:basic_info` : 'member:basic_info'),
    checkoutReturnUri:
      process.env.DAXKO_CHECKOUT_RETURN_URI?.trim() ||
      `${frontendOrigin}/parent-portal?checkout=complete`,
    accountPortalUrl:
      process.env.DAXKO_ACCOUNT_PORTAL_URL?.trim() ||
      (daxkoOrgClientId
        ? `https://${daxkoOperationsHost}/Online/${encodeURIComponent(daxkoOrgClientId)}/Security/login.mvc`
        : ''),
    isPartnerApiConfigured,
    isMemberOAuthConfigured,
    categoryKeywords: {
      preschool: parseKeywords(process.env.DAXKO_PRESCHOOL_KEYWORDS, [
        'preschool',
        'pre-school',
        'pre school',
        'early learning',
        'toddler',
        'pre-k',
        'little sparks',
      ]),
      afterschool: parseKeywords(process.env.DAXKO_AFTERSCHOOL_KEYWORDS, [
        'after school',
        'after-school',
        'afterschool',
        'before school',
        'before & after',
        'bright club',
      ]),
      summer: parseKeywords(process.env.DAXKO_SUMMER_KEYWORDS, [
        'summer',
        'camp',
        'break camp',
        'vacation',
        'holiday camp',
      ]),
    },
  },
} as const
