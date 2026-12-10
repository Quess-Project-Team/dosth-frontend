import type { AdminHelper, HelperApprovalStatus } from '../types/helper.types'


type RawRecord = Record<string, unknown>

function extractCategories(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw
      .map((item) => {
        if (typeof item === 'string') return item
        if (item && typeof item === 'object') {
          const obj = item as RawRecord
          if (typeof obj.name === 'string') return obj.name
          if (typeof obj.category_name === 'string') return obj.category_name
          if (typeof obj.categoryName === 'string') return obj.categoryName
          if (obj.id != null) return String(obj.id)
        }
        return ''
      })
      .filter((s): s is string => Boolean(s && s.trim().length > 0))
  }

  if (typeof raw === 'string') {
    return raw
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0)
  }

  return []
}

export function mapHelperResponse(data: unknown): AdminHelper {
  if (!data || typeof data !== 'object') {
    return {
      id: '',
      fullName: '',
      approvalStatus: 'PENDING',
      accountStatus: 'UNKNOWN',
      isDeactivated: false,
      ratingAverage: 0,
      ratingCount: 0,
      acceptanceRate: 0,
      categories: [],
    }
  }

  const raw = data as RawRecord

  // Handle potential nested data wrappers
  const item: RawRecord =
    raw.data && typeof raw.data === 'object' && !Array.isArray(raw.data)
      ? (raw.data as RawRecord)
      : raw.helper && typeof raw.helper === 'object' && !Array.isArray(raw.helper)
        ? (raw.helper as RawRecord)
        : raw

  const rawId = item.id ?? item.user_id ?? item.userId ?? item.helper_id ?? item.helperId ?? ''
  const id = String(rawId)

  const rawUserId = item.user_id ?? item.userId
  const userId = rawUserId != null ? String(rawUserId) : undefined

  const rawName = item.full_name ?? item.fullName ?? item.name
  const fullName = typeof rawName === 'string' ? rawName.trim() : ''

  const rawEmail = item.email ?? item.email_address ?? item.emailAddress
  const email = typeof rawEmail === 'string' ? rawEmail.trim() : undefined

  const rawPhone = item.phone ?? item.phone_number ?? item.phoneNumber
  const phone = typeof rawPhone === 'string' ? rawPhone.trim() : undefined

  const rawCity = item.city ?? item.location
  const city = typeof rawCity === 'string' ? rawCity.trim() : undefined

  const rawPhoto = item.photo_object_key ?? item.photoObjectKey ?? item.photo_url ?? item.photoUrl
  const photoObjectKey = typeof rawPhoto === 'string' ? rawPhoto.trim() : undefined

  const rawApproval = item.approval_status ?? item.approvalStatus ?? 'PENDING'
  const approvalStatus: HelperApprovalStatus = String(rawApproval).toUpperCase()

  const rawStatus = item.account_status ?? item.accountStatus ?? item.status
  const statusStr = rawStatus != null ? String(rawStatus).trim().toUpperCase() : ''

  const isDeactivatedFlag =
    item.is_deactivated === true ||
    item.isDeactivated === true ||
    item.deactivated === true ||
    statusStr === 'DEACTIVATED' ||
    approvalStatus === 'DEACTIVATED'

  const accountStatus = isDeactivatedFlag ? 'DEACTIVATED' : statusStr || 'UNKNOWN'

  const rawRating =
    item.rating_average ??
    item.ratingAverage ??
    item.rating ??
    item.avg_rating ??
    item.averageRating
  const ratingAverage = rawRating != null ? Number(rawRating) || 0 : 0

  const rawRatingCount =
    item.rating_count ??
    item.ratingCount ??
    item.ratings_count ??
    item.ratingsCount ??
    item.total_ratings
  const ratingCount = rawRatingCount != null ? Number(rawRatingCount) || 0 : 0

  const rawAcceptance = item.acceptance_rate ?? item.acceptanceRate
  const acceptanceRate = rawAcceptance != null ? Number(rawAcceptance) || 0 : 0

  const rawBookings =
    item.total_bookings ?? item.totalBookings ?? item.bookings_count ?? item.bookingsCount
  const totalBookings = rawBookings != null ? Number(rawBookings) : undefined

  const rawCategories =
    item.categories ?? item.category_names ?? item.categoryNames ?? item.category_ids
  const categories = extractCategories(rawCategories)

  const rawCreatedAt = item.created_at ?? item.createdAt
  const createdAt = typeof rawCreatedAt === 'string' ? rawCreatedAt : undefined

  const rawApprovedAt = item.approved_at ?? item.approvedAt
  const approvedAt = typeof rawApprovedAt === 'string' ? rawApprovedAt : undefined

  const rawUpdatedAt = item.updated_at ?? item.updatedAt
  const updatedAt = typeof rawUpdatedAt === 'string' ? rawUpdatedAt : undefined

  const rawLastActive =
    item.last_active ?? item.lastActive ?? item.last_active_at ?? item.lastActiveAt
  const lastActive = typeof rawLastActive === 'string' ? rawLastActive : undefined

  const rawBio = item.bio ?? item.description ?? item.about
  const bio = typeof rawBio === 'string' ? rawBio.trim() : undefined

  const rawExp = item.experience ?? item.experience_years ?? item.experienceYears
  const experience = typeof rawExp === 'string' ? rawExp.trim() : undefined

  return {
    id,
    userId,
    fullName,
    email: email || undefined,
    phone: phone || undefined,
    city: city || undefined,
    photoObjectKey: photoObjectKey || undefined,
    approvalStatus,
    accountStatus,
    isDeactivated: isDeactivatedFlag,
    ratingAverage,
    ratingCount,
    acceptanceRate,
    totalBookings,
    categories,
    createdAt,
    approvedAt,
    updatedAt,
    lastActive,
    bio,
    experience,
  }
}

export function mapHelpersResponse(data: unknown): AdminHelper[] {
  if (!data) return []

  // Direct array
  if (Array.isArray(data)) {
    return data.map(mapHelperResponse)
  }

  if (typeof data === 'object') {
    const raw = data as RawRecord

    // Spring Page response: { content: [...] }
    if (Array.isArray(raw.content)) {
      return raw.content.map(mapHelperResponse)
    }

    // Standard wrapped response: { data: [...] }
    if (Array.isArray(raw.data)) {
      return raw.data.map(mapHelperResponse)
    }

    // Items wrapper: { items: [...] }
    if (Array.isArray(raw.items)) {
      return raw.items.map(mapHelperResponse)
    }

    // Helpers wrapper: { helpers: [...] }
    if (Array.isArray(raw.helpers)) {
      return raw.helpers.map(mapHelperResponse)
    }
  }

  return []
}

// Safely convert API count values into numbers
function getHelperCount(value: unknown): number {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value
  }

  if (typeof value === 'string' && value.trim() !== '') {
    const count = Number(value)
    return Number.isFinite(count) ? count : 0
  }

  return 0
}

// Safely read API objects
function getHelperRecord(value: unknown): RawRecord {
  return value && typeof value === 'object' && !Array.isArray(value) ? (value as RawRecord) : {}
}

// Dashboard helper statistics
export function mapDashboardHelperCounts(metrics: unknown, kyc: unknown) {
  const helperMetrics = getHelperRecord(metrics)
  const kycMetrics = getHelperRecord(kyc)
  const approvalStatus = getHelperRecord(helperMetrics.byApprovalStatus)

  const pending = getHelperCount(kycMetrics.pendingReview)
  const reviewing = getHelperCount(kycMetrics.inReview)

  return {
    total: getHelperCount(helperMetrics.total),
    active: getHelperCount(helperMetrics.activeAccounts),
    verified: getHelperCount(approvalStatus.APPROVED),
    pendingKyc: pending + reviewing,
  }
}

// Helper summary statistics
export function mapHelperSummary(metrics: unknown) {
  const helperMetrics = getHelperRecord(metrics)

  return {
    total: getHelperCount(helperMetrics.total),
    approved: getHelperCount(helperMetrics.activeApprovedHelpers),
    deactivated: getHelperCount(helperMetrics.deactivatedHelpers),
  }
}

// Check whether a helper is both active and approved
export function isActiveApprovedHelper(helper: AdminHelper): boolean {
  return helper.accountStatus === 'ACTIVE' && helper.approvalStatus === 'APPROVED'
}
