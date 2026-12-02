// Frontend API client communicating ONLY with our own secure BFF backend.
// Never sends Daxko secrets or calls protected Daxko APIs directly from the browser.

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '')

export interface DaxkoStatusResponse {
  partnerApiConfigured: boolean
  memberOAuthConfigured: boolean
  operationsHost: string
  accountPortalUrl: string | null
}

export interface SessionAccount {
  memberId: string
  unitId: string
  fullName: string
  email: string
}

export interface AuthSessionResponse {
  authenticated: boolean
  memberOAuthConfigured: boolean
  account?: SessionAccount
}

export interface PortalRegistrationItem {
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

export interface PortalChild {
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
  registrations: PortalRegistrationItem[]
}

export interface PortalCheckinRecord {
  memberId: string
  memberName: string
  checkInTime: string
  checkOutTime?: string
  locationName?: string
}

export interface PortalAttendance {
  available: boolean
  hasCheckoutTimes: boolean
  reason?: 'not_enabled' | 'no_records' | 'error'
  records: PortalCheckinRecord[]
}

export interface PortalDashboardResponse {
  account: {
    memberId: string
    unitId: string | null
    unitName: string | null
    unitStatus: string | null
    fullName: string
    email: string | null
  }
  unitAvailable: boolean
  children: PortalChild[]
  otherHouseholdMembers: PortalChild[]
  registrationsAvailable: boolean
  registrations: PortalRegistrationItem[]
  attendance: PortalAttendance
  support: {
    accountPortalUrl: string | null
    supportEmail: string
    supportPhone: string
  }
}

export type OfferingCategory = 'preschool' | 'afterschool' | 'summer' | 'other'

export interface DaxkoOffering {
  offeringId: string
  programId: string
  locationId: string
  locationName: string
  programName: string
  offeringName: string
  programType: string
  category: OfferingCategory
  description?: string
  startDate?: string
  endDate?: string
  minAge?: number
  maxAge?: number
  spotsAvailable?: number | null
  registrationOpen?: boolean
}

export interface OfferingsResponse {
  configured: boolean
  offerings: DaxkoOffering[]
  message?: string
}

export interface StartRegistrationResponse {
  cartId: string
  productBundleId: string
  requiredSteps: string[]
  requirements: {
    instances: unknown
    questions: unknown
    agreements: unknown
  }
}

export class ApiClientError extends Error {
  status: number
  code: string

  constructor(message: string, status: number, code = 'API_ERROR') {
    super(message)
    this.name = 'ApiClientError'
    this.status = status
    this.code = code
  }
}

async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
      ...(init.headers || {}),
    },
  })

  const data = (await response.json().catch(() => ({}))) as Record<string, unknown>

  if (!response.ok) {
    throw new ApiClientError(
      typeof data.message === 'string' ? data.message : `Request failed (${response.status})`,
      response.status,
      typeof data.error === 'string' ? data.error : 'API_ERROR'
    )
  }

  return data as T
}

export function getDaxkoOAuthLoginUrl(): string {
  return `${API_BASE}/api/auth/daxko/login`
}

export function getDaxkoStatus(): Promise<DaxkoStatusResponse> {
  return apiFetch<DaxkoStatusResponse>('/api/daxko/status')
}

export function getAuthSession(): Promise<AuthSessionResponse> {
  return apiFetch<AuthSessionResponse>('/api/auth/session')
}

export function logoutSession(): Promise<{ ok: boolean }> {
  return apiFetch<{ ok: boolean }>('/api/auth/logout', { method: 'POST' })
}

export function getPortalDashboard(): Promise<PortalDashboardResponse> {
  return apiFetch<PortalDashboardResponse>('/api/portal/dashboard')
}

export function getLiveOfferings(params?: {
  search?: string
  programType?: string
}): Promise<OfferingsResponse> {
  const qs = new URLSearchParams()
  if (params?.search) qs.set('search', params.search)
  if (params?.programType) qs.set('program_type', params.programType)
  const suffix = qs.toString() ? `?${qs.toString()}` : ''
  return apiFetch<OfferingsResponse>(`/api/daxko/offerings${suffix}`)
}

export function startDaxkoRegistration(payload: {
  memberId: string
  programId: string
  offeringId: string
  locationId: string
}): Promise<StartRegistrationResponse> {
  return apiFetch<StartRegistrationResponse>('/api/daxko/registrations/start', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function submitDaxkoBundleSteps(
  cartId: string,
  bundleId: string,
  steps: {
    instances?: unknown
    questions?: unknown
    agreements?: unknown
  }
): Promise<{ ok: boolean }> {
  return apiFetch<{ ok: boolean }>(
    `/api/daxko/registrations/${encodeURIComponent(cartId)}/bundles/${encodeURIComponent(bundleId)}/steps`,
    {
      method: 'POST',
      body: JSON.stringify(steps),
    }
  )
}

export function createDaxkoCheckoutLink(cartId: string): Promise<{
  cartId: string
  checkoutUrl: string
  expiresInSeconds: number
}> {
  return apiFetch(`/api/daxko/registrations/${encodeURIComponent(cartId)}/checkout`, {
    method: 'POST',
  })
}
