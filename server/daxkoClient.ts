import { config } from './config.js'
import { logger } from './logger.js'

export class DaxkoApiError extends Error {
  status: number
  code: string
  details?: unknown

  constructor(message: string, status = 502, code = 'DAXKO_API_ERROR', details?: unknown) {
    super(message)
    this.name = 'DaxkoApiError'
    this.status = status
    this.code = code
    this.details = details
  }
}

interface PartnerTokenCache {
  accessToken: string
  expiresAt: number
}

let partnerTokenCache: PartnerTokenCache | null = null

export interface DaxkoMemberMe {
  memberId: string
  unitId: string
  fullName: string
  firstName?: string
  lastName?: string
  email: string
  raw: Record<string, unknown>
}

export interface DaxkoUnitMember {
  memberId: string
  firstName: string
  lastName: string
  fullName: string
  relationship?: string
  dateOfBirth?: string
  age?: number
  status?: string
  isPrimary?: boolean
  isChild: boolean
}

export interface DaxkoRegistrationItem {
  registrationId: string
  memberId: string
  memberName?: string
  programId?: string
  programName: string
  offeringId?: string
  offeringName?: string
  programType?: string
  locationName?: string
  status: string
  startDate?: string
  endDate?: string
}

export interface DaxkoCheckinRecord {
  memberId: string
  memberName: string
  checkInTime: string
  checkOutTime?: string
  locationName?: string
}

export interface DaxkoAttendanceResult {
  available: boolean
  hasCheckoutTimes: boolean
  reason?: 'not_enabled' | 'no_records' | 'error'
  records: DaxkoCheckinRecord[]
}

export type BrightMindsCategory = 'preschool' | 'afterschool' | 'summer' | 'other'

export interface DaxkoOfferingSummary {
  offeringId: string
  programId: string
  locationId: string
  locationName: string
  programName: string
  offeringName: string
  programType: string
  category: BrightMindsCategory
  description?: string
  startDate?: string
  endDate?: string
  minAge?: number
  maxAge?: number
  spotsAvailable?: number | null
  registrationOpen?: boolean
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {}
}

function pickString(obj: Record<string, unknown>, ...keys: string[]): string {
  for (const key of keys) {
    const val = obj[key]
    if (typeof val === 'string' && val.trim()) return val.trim()
    if (typeof val === 'number') return String(val)
  }
  return ''
}

function pickNumber(obj: Record<string, unknown>, ...keys: string[]): number | undefined {
  for (const key of keys) {
    const val = obj[key]
    if (typeof val === 'number' && !Number.isNaN(val)) return val
    if (typeof val === 'string' && val.trim() && !Number.isNaN(Number(val))) {
      return Number(val)
    }
  }
  return undefined
}

function calculateAgeFromDob(dob: string | undefined): number | undefined {
  if (!dob) return undefined
  const parsed = new Date(dob)
  if (Number.isNaN(parsed.getTime())) return undefined
  const today = new Date()
  let age = today.getUTCFullYear() - parsed.getUTCFullYear()
  const monthDiff = today.getUTCMonth() - parsed.getUTCMonth()
  if (monthDiff < 0 || (monthDiff === 0 && today.getUTCDate() < parsed.getUTCDate())) {
    age -= 1
  }
  return age >= 0 ? age : undefined
}

function classifyOfferingCategory(text: string, programType: string): BrightMindsCategory {
  const haystack = `${text} ${programType}`.toLowerCase()
  if (config.daxko.categoryKeywords.preschool.some((kw) => haystack.includes(kw))) {
    return 'preschool'
  }
  if (config.daxko.categoryKeywords.afterschool.some((kw) => haystack.includes(kw))) {
    return 'afterschool'
  }
  if (
    programType.toLowerCase().includes('camp') ||
    config.daxko.categoryKeywords.summer.some((kw) => haystack.includes(kw))
  ) {
    return 'summer'
  }
  return 'other'
}

async function daxkoRequest<T = unknown>(
  path: string,
  options: {
    method?: string
    token?: string
    body?: unknown
    formBody?: URLSearchParams
    query?: Record<string, string | number | boolean | undefined>
  } = {}
): Promise<T> {
  const url = new URL(`${config.daxko.apiBaseUrl}${path.startsWith('/') ? path : `/${path}`}`)
  if (options.query) {
    for (const [k, v] of Object.entries(options.query)) {
      if (v !== undefined && v !== '') {
        url.searchParams.set(k, String(v))
      }
    }
  }

  const headers: Record<string, string> = {
    Accept: 'application/json',
  }

  if (options.token) {
    headers.Authorization = `Bearer ${options.token}`
  }

  let fetchBody: string | undefined
  if (options.formBody) {
    headers['Content-Type'] = 'application/x-www-form-urlencoded'
    fetchBody = options.formBody.toString()
  } else if (options.body !== undefined) {
    headers['Content-Type'] = 'application/json'
    fetchBody = JSON.stringify(options.body)
  }

  const response = await fetch(url.toString(), {
    method: options.method || 'GET',
    headers,
    body: fetchBody,
  })

  const rawText = await response.text()
  let parsed: unknown = null
  if (rawText) {
    try {
      parsed = JSON.parse(rawText)
    } catch {
      parsed = { raw: rawText }
    }
  }

  if (!response.ok) {
    logger.warn('Daxko API request failed', {
      path,
      method: options.method || 'GET',
      status: response.status,
    })
    const errRecord = asRecord(parsed)
    const msg =
      pickString(errRecord, 'message', 'error_description', 'error') ||
      `Daxko API returned HTTP ${response.status}`
    throw new DaxkoApiError(msg, response.status, 'DAXKO_UPSTREAM_ERROR', parsed)
  }

  return parsed as T
}

export async function getPartnerAccessToken(): Promise<string> {
  if (!config.daxko.isPartnerApiConfigured) {
    throw new DaxkoApiError(
      'Daxko Partner API credentials are not configured on the server.',
      503,
      'DAXKO_NOT_CONFIGURED'
    )
  }

  if (partnerTokenCache && partnerTokenCache.expiresAt > Date.now() + 60_000) {
    return partnerTokenCache.accessToken
  }

  // Official Daxko v3 client_credentials token endpoint: POST /v3/partners/oauth2/token
  const payload = await daxkoRequest<Record<string, unknown>>('/partners/oauth2/token', {
    method: 'POST',
    body: {
      grant_type: 'client_credentials',
      client_id: config.daxko.apiClientId,
      client_secret: config.daxko.apiClientSecret,
      scope: `client:${config.daxko.orgClientId}`,
    },
  })

  const accessToken = pickString(payload, 'access_token')
  const expiresIn = pickNumber(payload, 'expires_in') ?? 3600

  if (!accessToken) {
    throw new DaxkoApiError(
      'Daxko token endpoint did not return an access_token.',
      502,
      'DAXKO_INVALID_TOKEN_RESPONSE'
    )
  }

  partnerTokenCache = {
    accessToken,
    expiresAt: Date.now() + expiresIn * 1000,
  }

  return accessToken
}

/**
 * Official Daxko Member OAuth 2.0 Authorization URL
 * Reference: https://api.daxko.com/v3/docs/tutorials/member_authentication
 */
export function buildMemberOAuthUrl(state: string): string {
  if (!config.daxko.isMemberOAuthConfigured) {
    throw new DaxkoApiError(
      'Daxko Member OAuth is not configured on the server.',
      503,
      'DAXKO_OAUTH_NOT_CONFIGURED'
    )
  }

  const url = new URL(`https://${config.daxko.operationsHost}/online/auth`)
  url.searchParams.set('response_type', 'code')
  url.searchParams.set('scope', config.daxko.oauthScope)
  url.searchParams.set('state', state)
  url.searchParams.set('client_id', config.daxko.apiClientId)
  url.searchParams.set('redirect_uri', config.daxko.oauthRedirectUri)
  return url.toString()
}

/**
 * Official Daxko Member OAuth 2.0 Authorization Code Exchange
 * Endpoint: POST /v3/partners/oauth2/members/token
 */
export async function exchangeMemberAuthorizationCode(code: string): Promise<{
  accessToken: string
  expiresIn: number
}> {
  const partnerToken = await getPartnerAccessToken()
  const form = new URLSearchParams()
  form.set('grant_type', 'authorization_code')
  form.set('client_id', config.daxko.apiClientId)
  form.set('client_secret', config.daxko.apiClientSecret)
  form.set('code', code)
  form.set('redirect_uri', config.daxko.oauthRedirectUri)

  const payload = await daxkoRequest<Record<string, unknown>>('/partners/oauth2/members/token', {
    method: 'POST',
    token: partnerToken,
    formBody: form,
  })

  const accessToken = pickString(payload, 'access_token')
  const expiresIn = pickNumber(payload, 'expires_in') ?? 3600

  if (!accessToken) {
    throw new DaxkoApiError(
      'Daxko member token exchange did not return an access_token.',
      502,
      'DAXKO_MEMBER_TOKEN_MISSING'
    )
  }

  return { accessToken, expiresIn }
}

/**
 * Official Member Profile Lookup
 * Endpoint: GET /v3/members/me (using member-scoped Bearer token)
 */
export async function fetchAuthenticatedMember(memberAccessToken: string): Promise<DaxkoMemberMe> {
  const data = await daxkoRequest<Record<string, unknown>>('/members/me', {
    token: memberAccessToken,
  })

  const nameObj = asRecord(data.name)
  const firstName = pickString(nameObj, 'first') || pickString(data, 'first_name', 'firstName')
  const lastName = pickString(nameObj, 'last') || pickString(data, 'last_name', 'lastName')
  const fullName =
    [firstName, lastName].filter(Boolean).join(' ') ||
    pickString(data, 'full_name', 'display_name', 'name')

  const memberId = pickString(data, 'member_id', 'id')
  const unitId = pickString(data, 'member_unit_id', 'unit_id')
  const email = pickString(data, 'email', 'email_address')

  if (!memberId) {
    throw new DaxkoApiError(
      'Daxko /v3/members/me did not include a member_id.',
      502,
      'DAXKO_MEMBER_PROFILE_INCOMPLETE'
    )
  }

  return {
    memberId,
    unitId,
    fullName: fullName || `Member ${memberId}`,
    firstName,
    lastName,
    email,
    raw: data,
  }
}

/**
 * Official Membership Unit Lookup
 * Endpoint: GET /v3/units/{unit_id}
 */
export async function fetchUnitMembers(
  unitId: string,
  authenticatedMemberId: string
): Promise<{
  unitName?: string
  unitStatus?: string
  members: DaxkoUnitMember[]
}> {
  if (!unitId) {
    return { members: [] }
  }

  const partnerToken = await getPartnerAccessToken()
  const payload = await daxkoRequest<Record<string, unknown>>(
    `/units/${encodeURIComponent(unitId)}`,
    { token: partnerToken }
  )

  const rawMembers = Array.isArray(payload.members)
    ? payload.members
    : Array.isArray(asRecord(payload.unit).members)
      ? (asRecord(payload.unit).members as unknown[])
      : []

  const members: DaxkoUnitMember[] = rawMembers
    .map((entry) => {
      const m = asRecord(entry)
      const nameObj = asRecord(m.name)
      const firstName = pickString(nameObj, 'first') || pickString(m, 'first_name', 'firstName')
      const lastName = pickString(nameObj, 'last') || pickString(m, 'last_name', 'lastName')
      const fullName =
        [firstName, lastName].filter(Boolean).join(' ') || pickString(m, 'full_name', 'name')
      const memberId = pickString(m, 'member_id', 'id')
      const relationship = pickString(
        m,
        'relationship',
        'member_type',
        'role',
        'type',
        'age_group_name'
      )
      const dateOfBirth = pickString(m, 'date_of_birth', 'dob', 'birth_date') || undefined
      const age = pickNumber(m, 'age') ?? calculateAgeFromDob(dateOfBirth)
      const status = pickString(m, 'status', 'membership_status') || undefined
      const isPrimary = Boolean(m.is_primary || m.primary || memberId === authenticatedMemberId)

      const relLower = relationship.toLowerCase()
      const isExplicitChild =
        relLower.includes('child') ||
        relLower.includes('dependent') ||
        relLower.includes('youth') ||
        relLower.includes('minor') ||
        relLower.includes('son') ||
        relLower.includes('daughter')

      const isChild =
        memberId !== authenticatedMemberId &&
        (isExplicitChild || (typeof age === 'number' && age < 18))

      return {
        memberId,
        firstName,
        lastName,
        fullName: fullName || memberId,
        relationship: relationship || undefined,
        dateOfBirth,
        age,
        status,
        isPrimary,
        isChild,
      }
    })
    .filter((m) => Boolean(m.memberId))

  return {
    unitName: pickString(payload, 'name', 'unit_name') || undefined,
    unitStatus: pickString(payload, 'status') || undefined,
    members,
  }
}

/**
 * Official Member / Unit Registrations Lookup
 * Endpoint: GET /v3/members/{member_id}/registrations?include_all_unit_registrations=true
 */
export async function fetchUnitRegistrations(
  authenticatedMemberId: string,
  authorizedMemberIds: string[]
): Promise<DaxkoRegistrationItem[]> {
  const partnerToken = await getPartnerAccessToken()
  const payload = await daxkoRequest<Record<string, unknown>>(
    `/members/${encodeURIComponent(authenticatedMemberId)}/registrations`,
    {
      token: partnerToken,
      query: {
        include_all_unit_registrations: true,
        page_size: 100,
      },
    }
  )

  const list = Array.isArray(payload.registrations)
    ? payload.registrations
    : Array.isArray(payload.data)
      ? payload.data
      : []

  const allowedSet = new Set(authorizedMemberIds)

  return list
    .map((entry) => {
      const r = asRecord(entry)
      const memberObj = asRecord(r.member)
      const programObj = asRecord(r.program)
      const offeringObj = asRecord(r.offering)
      const locationObj = asRecord(r.location)

      const memberId = pickString(memberObj, 'id', 'member_id') || pickString(r, 'member_id')
      const registrationId =
        pickString(r, 'id', 'registration_id') ||
        `${memberId}-${pickString(programObj, 'id')}-${pickString(offeringObj, 'id')}`

      return {
        registrationId,
        memberId,
        memberName:
          pickString(memberObj, 'name', 'full_name') || pickString(r, 'member_name') || undefined,
        programId: pickString(programObj, 'id') || pickString(r, 'program_id') || undefined,
        programName:
          pickString(programObj, 'name') ||
          pickString(r, 'program_name', 'name') ||
          'Daxko Program',
        offeringId: pickString(offeringObj, 'id') || pickString(r, 'offering_id') || undefined,
        offeringName:
          pickString(offeringObj, 'name') || pickString(r, 'offering_name') || undefined,
        programType: pickString(r, 'program_type', 'type') || undefined,
        locationName:
          pickString(locationObj, 'name') || pickString(r, 'location_name') || undefined,
        status: pickString(r, 'status', 'registration_status') || 'Active',
        startDate: pickString(r, 'start_date', 'startDate') || undefined,
        endDate: pickString(r, 'end_date', 'endDate') || undefined,
      }
    })
    .filter((item) => !item.memberId || allowedSet.has(item.memberId))
}

/**
 * Official Branch Check-Ins Lookup (strictly filtered to authorized unit members only!)
 * Endpoint: GET /v3/checkins?start_date=YYYY-MM-DD&end_date=YYYY-MM-DD
 */
export async function fetchAuthorizedCheckins(
  authorizedMemberIds: string[],
  daysBack = 30
): Promise<DaxkoAttendanceResult> {
  if (authorizedMemberIds.length === 0) {
    return { available: false, hasCheckoutTimes: false, reason: 'no_records', records: [] }
  }

  const endDate = new Date()
  const startDate = new Date(endDate.getTime() - daysBack * 24 * 60 * 60 * 1000)
  const formatUtcDate = (d: Date) => d.toISOString().slice(0, 10)

  try {
    const partnerToken = await getPartnerAccessToken()
    const payload = await daxkoRequest<Record<string, unknown>>('/checkins', {
      token: partnerToken,
      query: {
        start_date: formatUtcDate(startDate),
        end_date: formatUtcDate(endDate),
      },
    })

    const rawList = Array.isArray(payload.checkins) ? payload.checkins : []
    const allowedSet = new Set(authorizedMemberIds)

    const records: DaxkoCheckinRecord[] = []
    let hasCheckoutTimes = false

    for (const entry of rawList) {
      const c = asRecord(entry)
      const memberId = pickString(c, 'member_id')
      if (!memberId || !allowedSet.has(memberId)) continue

      const checkInObj = asRecord(c.check_in)
      const checkOutObj = asRecord(c.check_out)
      const locationObj = asRecord(checkInObj.location)

      const checkInTime =
        pickString(checkInObj, 'date', 'timestamp') || pickString(c, 'check_in_date', 'date')
      const checkOutTime =
        pickString(checkOutObj, 'date', 'timestamp') ||
        pickString(c, 'check_out_date', 'checkout_date') ||
        undefined

      if (checkOutTime) hasCheckoutTimes = true

      if (checkInTime) {
        records.push({
          memberId,
          memberName: pickString(c, 'member_name') || memberId,
          checkInTime,
          checkOutTime,
          locationName: pickString(locationObj, 'name') || undefined,
        })
      }
    }

    records.sort((a, b) => b.checkInTime.localeCompare(a.checkInTime))

    return {
      available: true,
      hasCheckoutTimes,
      reason: records.length === 0 ? 'no_records' : undefined,
      records,
    }
  } catch (err) {
    if (err instanceof DaxkoApiError && (err.status === 401 || err.status === 403 || err.status === 404)) {
      return {
        available: false,
        hasCheckoutTimes: false,
        reason: 'not_enabled',
        records: [],
      }
    }
    return {
      available: false,
      hasCheckoutTimes: false,
      reason: 'error',
      records: [],
    }
  }
}

/**
 * Official Offerings Search
 * Endpoint: GET /v3/programs/offerings/search
 */
export async function searchDaxkoOfferings(params?: {
  search?: string
  programType?: string
}): Promise<DaxkoOfferingSummary[]> {
  const partnerToken = await getPartnerAccessToken()
  const payload = await daxkoRequest<Record<string, unknown>>('/programs/offerings/search', {
    token: partnerToken,
    query: {
      registration_type: 'online',
      search: params?.search,
      program_type: params?.programType,
      sort: '+name',
    },
  })

  const rawOfferings = Array.isArray(payload.offerings)
    ? payload.offerings
    : Array.isArray(payload.data)
      ? payload.data
      : []

  return rawOfferings
    .map((entry) => {
      const o = asRecord(entry)
      const programObj = asRecord(o.program)
      const locations = Array.isArray(o.locations) ? o.locations : []
      const firstLocation = asRecord(locations[0] ?? o.location)
      const ageObj = asRecord(o.restrictions)
      const availabilityObj = asRecord(o.availability)

      const offeringId = pickString(o, 'id', 'offering_id')
      const programId = pickString(programObj, 'id') || pickString(o, 'program_id')
      const locationId = pickString(firstLocation, 'id') || pickString(o, 'location_id')
      const locationName =
        pickString(firstLocation, 'name') || pickString(o, 'location_name') || 'Main Center'
      const programName = pickString(programObj, 'name') || pickString(o, 'program_name')
      const offeringName = pickString(o, 'name', 'offering_name') || programName
      const programType = pickString(o, 'type', 'program_type') || 'child_care'
      const description = pickString(o, 'description') || undefined

      const category = classifyOfferingCategory(
        `${programName} ${offeringName} ${description || ''}`,
        programType
      )

      const spotsAvailable =
        pickNumber(availabilityObj, 'spots_available', 'remaining') ??
        pickNumber(o, 'spots_available') ??
        null

      return {
        offeringId,
        programId,
        locationId,
        locationName,
        programName: programName || offeringName,
        offeringName,
        programType,
        category,
        description,
        startDate: pickString(o, 'start_date') || undefined,
        endDate: pickString(o, 'end_date') || undefined,
        minAge: pickNumber(ageObj, 'min_age') ?? pickNumber(o, 'min_age'),
        maxAge: pickNumber(ageObj, 'max_age') ?? pickNumber(o, 'max_age'),
        spotsAvailable,
        registrationOpen: o.registration_open !== false,
      }
    })
    .filter((o) => Boolean(o.offeringId && o.programId))
}

// =============================================================================
// Official Daxko Program Registration Cart & Hosted One-Time Checkout Flow
// Reference: https://api.daxko.com/v3/docs/tutorials/program_registration/index.html
// =============================================================================

export async function createRegistrationCart(): Promise<{ cartId: string }> {
  const partnerToken = await getPartnerAccessToken()
  const payload = await daxkoRequest<Record<string, unknown>>('/carts', {
    method: 'POST',
    token: partnerToken,
    body: {},
  })

  const cartId = pickString(payload, 'cart_id', 'id')
  if (!cartId) {
    throw new DaxkoApiError('Daxko POST /v3/carts did not return a cart_id.', 502)
  }
  return { cartId }
}

export async function addOfferingToRegistrationCart(
  cartId: string,
  params: {
    memberId: string
    programId: string
    offeringId: string
    locationId: string
  }
): Promise<{
  cartId: string
  productBundleId: string
  requiredSteps: string[]
  raw: Record<string, unknown>
}> {
  const partnerToken = await getPartnerAccessToken()
  const payload = await daxkoRequest<Record<string, unknown>>(
    `/carts/${encodeURIComponent(cartId)}/offerings`,
    {
      method: 'POST',
      token: partnerToken,
      body: {
        member_id: params.memberId,
        program_id: params.programId,
        offerings: [
          {
            offering_id: params.offeringId,
            location_id: params.locationId,
          },
        ],
        registration_type: 'online',
        dry_run: false,
      },
    }
  )

  const productBundleId = pickString(payload, 'product_bundle_id', 'bundle_id', 'id')
  const infoObj = asRecord(payload.info)
  const stepsObj = asRecord(infoObj.steps)
  const requiredSteps = Array.isArray(stepsObj.required)
    ? stepsObj.required.filter((s): s is string => typeof s === 'string')
    : []

  if (!productBundleId) {
    throw new DaxkoApiError(
      'Daxko POST /v3/carts/{cart_id}/offerings did not return a product_bundle_id.',
      502
    )
  }

  return { cartId, productBundleId, requiredSteps, raw: payload }
}

export async function fetchBundleRequirements(
  cartId: string,
  productBundleId: string,
  requiredSteps: string[]
): Promise<{
  instances: unknown
  questions: unknown
  agreements: unknown
}> {
  const partnerToken = await getPartnerAccessToken()
  const base = `/carts/${encodeURIComponent(cartId)}/product_bundles/${encodeURIComponent(productBundleId)}`

  const safeGet = async (suffix: string) => {
    try {
      return await daxkoRequest(`${base}/${suffix}`, { token: partnerToken })
    } catch {
      return null
    }
  }

  const shouldFetchAll = requiredSteps.length === 0
  const [instances, questions, agreements] = await Promise.all([
    shouldFetchAll || requiredSteps.includes('instances') ? safeGet('instances') : null,
    shouldFetchAll || requiredSteps.includes('questions') ? safeGet('questions') : null,
    shouldFetchAll || requiredSteps.includes('agreements') ? safeGet('agreements') : null,
  ])

  return { instances, questions, agreements }
}

export async function submitBundleSteps(
  cartId: string,
  productBundleId: string,
  steps: {
    instances?: unknown
    questions?: unknown
    agreements?: unknown
  }
): Promise<void> {
  const partnerToken = await getPartnerAccessToken()
  const base = `/carts/${encodeURIComponent(cartId)}/product_bundles/${encodeURIComponent(productBundleId)}`

  if (steps.instances !== undefined) {
    await daxkoRequest(`${base}/instances`, {
      method: 'PUT',
      token: partnerToken,
      body: steps.instances,
    })
  }
  if (steps.questions !== undefined) {
    await daxkoRequest(`${base}/questions`, {
      method: 'PUT',
      token: partnerToken,
      body: steps.questions,
    })
  }
  if (steps.agreements !== undefined) {
    await daxkoRequest(`${base}/agreements`, {
      method: 'PUT',
      token: partnerToken,
      body: steps.agreements,
    })
  }
}

/**
 * Official Daxko One-Time Checkout Link (valid 10 minutes, redirects to Daxko Operations Online)
 * Endpoint: POST /v3/carts/{cart_id}/one_time_link
 */
export async function generateCartOneTimeCheckoutLink(
  cartId: string,
  redirectUri: string
): Promise<{ url: string }> {
  const partnerToken = await getPartnerAccessToken()
  const payload = await daxkoRequest<Record<string, unknown>>(
    `/carts/${encodeURIComponent(cartId)}/one_time_link`,
    {
      method: 'POST',
      token: partnerToken,
      body: {
        redirect_uri: redirectUri,
        step: 'pay',
        header: 'show',
        nav: 'hide',
        footer: 'hide',
      },
    }
  )

  const url = pickString(payload, 'url', 'one_time_link', 'redirect_url')
  if (!url) {
    throw new DaxkoApiError(
      'Daxko POST /v3/carts/{cart_id}/one_time_link did not return a checkout url.',
      502
    )
  }

  return { url }
}

/**
 * One-time Partner OAuth2 Redirect URI configuration helper
 * Endpoint: PUT /v3/partners/oauth2/members/settings
 */
export async function updateMemberOAuthSettings(params: {
  validRedirectUris: string[]
  signUpUrl?: string
  forgotPasswordUrl?: string
}): Promise<unknown> {
  const partnerToken = await getPartnerAccessToken()
  const links: Record<string, { url: string }> = {}
  if (params.signUpUrl) links.sign_up = { url: params.signUpUrl }
  if (params.forgotPasswordUrl) links.forgot_password = { url: params.forgotPasswordUrl }

  return daxkoRequest('/partners/oauth2/members/settings', {
    method: 'PUT',
    token: partnerToken,
    body: {
      settings: {
        valid_redirect_uris: params.validRedirectUris,
        ...(Object.keys(links).length > 0 ? { links } : {}),
      },
    },
  })
}
