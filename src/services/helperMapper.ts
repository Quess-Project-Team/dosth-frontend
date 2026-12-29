// import type { AdminHelper, HelperApprovalStatus, HelperCategory } from '../types/helper.types'

// type RawRecord = Record<string, unknown>

// function extractCategoryData(
//   raw: unknown,
//   rawIds?: unknown,
// ): {
//   categories: string[]
//   categoryIds: string[]
//   categoryDetails: HelperCategory[]
// } {
//   const categories: string[] = []
//   const categoryIds: string[] = []
//   const categoryDetails: HelperCategory[] = []

//   if (Array.isArray(raw)) {
//     for (const item of raw) {
//       if (typeof item === 'string') {
//         const trimmed = item.trim()
//         if (trimmed) categories.push(trimmed)
//       } else if (item && typeof item === 'object') {
//         const obj = item as RawRecord
//         const rawId = obj.id ?? obj.category_id ?? obj.categoryId
//         const id = rawId != null ? String(rawId).trim() : ''
//         const rawName = obj.name ?? obj.category_name ?? obj.categoryName
//         const name = typeof rawName === 'string' ? rawName.trim() : id

//         if (name) categories.push(name)
//         if (id) categoryIds.push(id)
//         if (id || name) {
//           categoryDetails.push({ id, name })
//         }
//       }
//     }
//   } else if (typeof raw === 'string') {
//     for (const part of raw.split(',')) {
//       const trimmed = part.trim()
//       if (trimmed) categories.push(trimmed)
//     }
//   }

//   if (Array.isArray(rawIds)) {
//     const explicitIds = rawIds
//       .map((val) => (val != null ? String(val).trim() : ''))
//       .filter((val) => val.length > 0)

//     if (explicitIds.length > 0 && categoryIds.length === 0) {
//       categoryIds.push(...explicitIds)
//       if (categoryDetails.length === 0 && categories.length === explicitIds.length) {
//         categories.forEach((name, idx) => {
//           categoryDetails.push({ id: explicitIds[idx], name })
//         })
//       }
//     }
//   }

//   return { categories, categoryIds, categoryDetails }
// }

// export function mapHelperResponse(data: unknown): AdminHelper {
//   if (!data || typeof data !== 'object') {
//     return {
//       id: '',
//       fullName: '',
//       approvalStatus: 'PENDING',
//       accountStatus: 'UNKNOWN',
//       isDeactivated: false,
//       ratingAverage: 0,
//       ratingCount: 0,
//       acceptanceRate: 0,
//       categories: [],
//     }
//   }

//   const raw = data as RawRecord

//   // Handle potential nested data wrappers
//   const item: RawRecord =
//     raw.data && typeof raw.data === 'object' && !Array.isArray(raw.data)
//       ? (raw.data as RawRecord)
//       : raw.helper && typeof raw.helper === 'object' && !Array.isArray(raw.helper)
//         ? (raw.helper as RawRecord)
//         : raw

//   const rawId = item.id ?? item.user_id ?? item.userId ?? item.helper_id ?? item.helperId ?? ''
//   const id = String(rawId)

//   const rawUserId = item.user_id ?? item.userId
//   const userId = rawUserId != null ? String(rawUserId) : undefined

//   const rawName = item.full_name ?? item.fullName ?? item.name
//   const fullName = typeof rawName === 'string' ? rawName.trim() : ''

//   const rawEmail = item.email ?? item.email_address ?? item.emailAddress
//   const email = typeof rawEmail === 'string' ? rawEmail.trim() : undefined

//   const rawPhone = item.phone ?? item.phone_number ?? item.phoneNumber
//   const phone = typeof rawPhone === 'string' ? rawPhone.trim() : undefined

//   const rawCity = item.city ?? item.location
//   const city = typeof rawCity === 'string' ? rawCity.trim() : undefined

//   const rawPhoto =
//     item.profile_picture_url ??
//     item.profilePictureUrl ??
//     item.profile_photo_url ??
//     item.profilePhotoUrl ??
//     item.avatar_url ??
//     item.avatarUrl ??
//     item.photo_url ??
//     item.photoUrl ??
//     item.photo_object_key ??
//     item.photoObjectKey
//   const photoObjectKey = typeof rawPhoto === 'string' ? rawPhoto.trim() : undefined

//   const rawApproval = item.approval_status ?? item.approvalStatus ?? 'PENDING'
//   const approvalStatus: HelperApprovalStatus = String(rawApproval).toUpperCase()

//   const rawStatus = item.account_status ?? item.accountStatus ?? item.status
//   const statusStr = rawStatus != null ? String(rawStatus).trim().toUpperCase() : ''

//   const isDeactivatedFlag =
//     item.is_deactivated === true ||
//     item.isDeactivated === true ||
//     item.deactivated === true ||
//     statusStr === 'DEACTIVATED' ||
//     approvalStatus === 'DEACTIVATED'

//   const accountStatus = isDeactivatedFlag ? 'DEACTIVATED' : statusStr || 'UNKNOWN'

//   const rawRating =
//     item.rating_average ??
//     item.ratingAverage ??
//     item.rating ??
//     item.avg_rating ??
//     item.averageRating
//   const ratingAverage = rawRating != null ? Number(rawRating) || 0 : 0

//   const rawRatingCount =
//     item.rating_count ??
//     item.ratingCount ??
//     item.ratings_count ??
//     item.ratingsCount ??
//     item.total_ratings
//   const ratingCount = rawRatingCount != null ? Number(rawRatingCount) || 0 : 0

//   const rawAcceptance = item.acceptance_rate ?? item.acceptanceRate
//   const acceptanceRate = rawAcceptance != null ? Number(rawAcceptance) || 0 : 0

//   const rawBookings =
//     item.total_bookings ?? item.totalBookings ?? item.bookings_count ?? item.bookingsCount
//   const totalBookings = rawBookings != null ? Number(rawBookings) : undefined

//   const rawCategories =
//     item.categories ?? item.category_names ?? item.categoryNames ?? item.category_ids
//   const rawCategoryIds = item.category_ids ?? item.categoryIds
//   const { categories, categoryIds, categoryDetails } = extractCategoryData(
//     rawCategories,
//     rawCategoryIds,
//   )

//   const rawCreatedAt = item.created_at ?? item.createdAt
//   const createdAt = typeof rawCreatedAt === 'string' ? rawCreatedAt : undefined

//   const rawApprovedAt = item.approved_at ?? item.approvedAt
//   const approvedAt = typeof rawApprovedAt === 'string' ? rawApprovedAt : undefined

//   const rawUpdatedAt = item.updated_at ?? item.updatedAt
//   const updatedAt = typeof rawUpdatedAt === 'string' ? rawUpdatedAt : undefined

//   const rawLastActive =
//     item.last_active ?? item.lastActive ?? item.last_active_at ?? item.lastActiveAt
//   const lastActive = typeof rawLastActive === 'string' ? rawLastActive : undefined

//   const rawBio = item.bio ?? item.description ?? item.about
//   const bio = typeof rawBio === 'string' ? rawBio.trim() : undefined

//   const rawExp = item.experience ?? item.experience_years ?? item.experienceYears
//   const experience = typeof rawExp === 'string' ? rawExp.trim() : undefined

//   return {
//     id,
//     userId,
//     fullName,
//     email: email || undefined,
//     phone: phone || undefined,
//     city: city || undefined,
//     photoObjectKey: photoObjectKey || undefined,
//     approvalStatus,
//     accountStatus,
//     isDeactivated: isDeactivatedFlag,
//     ratingAverage,
//     ratingCount,
//     acceptanceRate,
//     totalBookings,
//     categories,
//     ...(categoryIds.length > 0 ? { categoryIds } : {}),
//     ...(categoryDetails.length > 0 ? { categoryDetails } : {}),
//     createdAt,
//     approvedAt,
//     updatedAt,
//     lastActive,
//     bio,
//     experience,
//   }
// }

// export function mapHelpersResponse(data: unknown): AdminHelper[] {
//   if (!data) return []

//   // Direct array
//   if (Array.isArray(data)) {
//     return data.map(mapHelperResponse)
//   }

//   if (typeof data === 'object') {
//     const raw = data as RawRecord

//     // Spring Page response: { content: [...] }
//     if (Array.isArray(raw.content)) {
//       return raw.content.map(mapHelperResponse)
//     }

//     // Standard wrapped response: { data: [...] }
//     if (Array.isArray(raw.data)) {
//       return raw.data.map(mapHelperResponse)
//     }

//     // Items wrapper: { items: [...] }
//     if (Array.isArray(raw.items)) {
//       return raw.items.map(mapHelperResponse)
//     }

//     // Helpers wrapper: { helpers: [...] }
//     if (Array.isArray(raw.helpers)) {
//       return raw.helpers.map(mapHelperResponse)
//     }
//   }

//   return []
// }

// // Safely convert API count values into numbers
// function getHelperCount(value: unknown): number {
//   if (typeof value === 'number' && Number.isFinite(value)) {
//     return value
//   }

//   if (typeof value === 'string' && value.trim() !== '') {
//     const count = Number(value)
//     return Number.isFinite(count) ? count : 0
//   }

//   return 0
// }

// // Safely read API objects
// function getHelperRecord(value: unknown): RawRecord {
//   return value && typeof value === 'object' && !Array.isArray(value) ? (value as RawRecord) : {}
// }

// // Dashboard helper statistics
// export function mapDashboardHelperCounts(metrics: unknown, kyc: unknown) {
//   const helperMetrics = getHelperRecord(metrics)
//   const kycMetrics = getHelperRecord(kyc)
//   const approvalStatus = getHelperRecord(helperMetrics.byApprovalStatus)

//   const pending = getHelperCount(kycMetrics.pendingReview)
//   const reviewing = getHelperCount(kycMetrics.inReview)

//   return {
//     total: getHelperCount(helperMetrics.total),
//     active: getHelperCount(helperMetrics.activeAccounts),
//     verified: getHelperCount(approvalStatus.APPROVED),
//     pendingKyc: pending + reviewing,
//   }
// }

// // Helper summary statistics
// export function mapHelperSummary(metrics: unknown) {
//   const helperMetrics = getHelperRecord(metrics)

//   return {
//     total: getHelperCount(helperMetrics.total),
//     approved: getHelperCount(helperMetrics.activeApprovedHelpers),
//     deactivated: getHelperCount(helperMetrics.deactivatedHelpers),
//   }
// }

// // Check whether a helper is both active and approved
// export function isActiveApprovedHelper(helper: AdminHelper): boolean {
//   return helper.accountStatus === 'ACTIVE' && helper.approvalStatus === 'APPROVED'
// }

// // import type {
// //   AdminHelper,
// //   HelperApprovalStatus,
// // } from '../types/helper.types'

// // type ApiRecord = Record<string, unknown>

// // function isRecord(value: unknown): value is ApiRecord {
// //   return typeof value === 'object' && value !== null && !Array.isArray(value)
// // }

// // function getString(value: unknown, fallback = ''): string {
// //   if (typeof value === 'string') return value.trim()
// //   if (typeof value === 'number') return String(value)
// //   return fallback
// // }

// // function getNumber(value: unknown, fallback = 0): number {
// //   if (typeof value === 'number' && Number.isFinite(value)) return value

// //   if (typeof value === 'string' && value.trim() !== '') {
// //     const parsed = Number(value)
// //     return Number.isFinite(parsed) ? parsed : fallback
// //   }

// //   return fallback
// // }

// // function getFirstValue(
// //   record: ApiRecord,
// //   keys: string[],
// // ): unknown {
// //   for (const key of keys) {
// //     if (record[key] !== undefined && record[key] !== null) {
// //       return record[key]
// //     }
// //   }

// //   return undefined
// // }

// // function getCategories(value: unknown): string[] {
// //   if (!Array.isArray(value)) return []

// //   return value
// //     .map((category) => {
// //       if (typeof category === 'string') return category.trim()

// //       if (isRecord(category)) {
// //         return getString(
// //           getFirstValue(category, ['name', 'category_name', 'categoryName']),
// //         )
// //       }

// //       return ''
// //     })
// //     .filter(Boolean)
// // }

// // function unwrapHelper(data: unknown): ApiRecord {
// //   let current = data

// //   // Handle common API wrappers without assuming a single response shape.
// //   for (let i = 0; i < 3; i += 1) {
// //     if (!isRecord(current)) break

// //     if (isRecord(current.helper)) {
// //       current = current.helper
// //       continue
// //     }

// //     if (
// //       isRecord(current.data) &&
// //       !('user_id' in current) &&
// //       !('id' in current)
// //     ) {
// //       current = current.data
// //       continue
// //     }

// //     break
// //   }

// //   return isRecord(current) ? current : {}
// // }

// // export function mapHelperResponse(data: unknown): AdminHelper {
// //   const raw = unwrapHelper(data)

// //   const userId = getFirstValue(raw, ['user_id', 'userId', 'id'])
// //   const id = getString(userId)

// //   const approvalStatus = getString(
// //     getFirstValue(raw, ['approval_status', 'approvalStatus']),
// //     'PENDING_APPROVAL',
// //   ).toUpperCase() as HelperApprovalStatus

// //   const accountStatus = getString(
// //     getFirstValue(raw, ['account_status', 'accountStatus']),
// //     'ACTIVE',
// //   ).toUpperCase()

// //   const explicitDeactivated = getFirstValue(raw, [
// //     'is_deactivated',
// //     'isDeactivated',
// //   ])

// //   const isDeactivated =
// //     explicitDeactivated === true ||
// //     accountStatus === 'DEACTIVATED'

// //   return {
// //     id,
// //     userId: typeof userId === 'string' || typeof userId === 'number'
// //       ? userId
// //       : undefined,

// //     fullName: getString(
// //       getFirstValue(raw, ['full_name', 'fullName', 'name']),
// //       'Unknown Helper',
// //     ),

// //     email: getString(getFirstValue(raw, ['email'])),
// //     phone: getString(getFirstValue(raw, ['phone', 'mobile', 'phone_number'])),
// //     city: getString(getFirstValue(raw, ['city', 'city_name'])),

// //     photoObjectKey: getString(
// //       getFirstValue(raw, ['photo_object_key', 'photoObjectKey']),
// //     ) || undefined,

// //     approvalStatus,
// //     accountStatus,
// //     isDeactivated,

// //     ratingAverage: getNumber(
// //       getFirstValue(raw, ['rating_average', 'ratingAverage']),
// //     ),

// //     ratingCount: getNumber(
// //       getFirstValue(raw, ['rating_count', 'ratingCount']),
// //     ),

// //     acceptanceRate: getNumber(
// //       getFirstValue(raw, ['acceptance_rate', 'acceptanceRate']),
// //     ),

// //     totalBookings: getNumber(
// //       getFirstValue(raw, ['total_bookings', 'totalBookings']),
// //     ),

// //     categories: getCategories(raw.categories),

// //     createdAt: getString(
// //       getFirstValue(raw, ['created_at', 'createdAt']),
// //     ) || undefined,

// //     approvedAt: getString(
// //       getFirstValue(raw, ['approved_at', 'approvedAt']),
// //     ) || undefined,

// //     updatedAt: getString(
// //       getFirstValue(raw, ['updated_at', 'updatedAt']),
// //     ) || undefined,

// //     lastActive: getString(
// //       getFirstValue(raw, ['last_active', 'lastActive']),
// //     ) || undefined,

// //     bio: getString(getFirstValue(raw, ['bio', 'description'])),
// //     experience: getString(
// //       getFirstValue(raw, ['experience', 'years_of_experience']),
// //     ),
// //   }
// // }

// // export function mapHelpersResponse(data: unknown): AdminHelper[] {
// //   let current = data

// //   // Support arrays and common paginated/list response formats.
// //   for (let i = 0; i < 4; i += 1) {
// //     if (Array.isArray(current)) {
// //       return current
// //         .filter(isRecord)
// //         .map((helper) => mapHelperResponse(helper))
// //     }

// //     if (!isRecord(current)) return []

// //     const list = getFirstValue(current, [
// //       'helpers',
// //       'results',
// //       'items',
// //       'content',
// //     ])

// //     if (Array.isArray(list)) {
// //       return list
// //         .filter(isRecord)
// //         .map((helper) => mapHelperResponse(helper))
// //     }

// //     if (current.data !== undefined) {
// //       current = current.data
// //       continue
// //     }

// //     return []
// //   }

// //   return []
// // }

// // export function isActiveApprovedHelper(helper: AdminHelper): boolean {
// //   return (
// //     helper.approvalStatus === 'APPROVED' &&
// //     helper.accountStatus === 'ACTIVE' &&
// //     !helper.isDeactivated
// //   )
// // }

// // export function mapHelperSummary(metrics: unknown): {
// //   total: number
// //   approved: number
// //   deactivated: number
// // } {
// //   if (!isRecord(metrics)) {
// //     return {
// //       total: 0,
// //       approved: 0,
// //       deactivated: 0,
// //     }
// //   }

// //   return {
// //     total: getNumber(
// //       getFirstValue(metrics, ['total', 'total_helpers', 'totalHelpers']),
// //     ),
// //     approved: getNumber(
// //       getFirstValue(metrics, ['approved', 'approved_helpers', 'approvedHelpers']),
// //     ),
// //     deactivated: getNumber(
// //       getFirstValue(metrics, [
// //         'deactivated',
// //         'deactivated_helpers',
// //         'deactivatedHelpers',
// //       ]),
// //     ),
// //   }
// // }

import type { AdminHelper, HelperApprovalStatus, HelperCategory } from '../types/helper.types'

type RawRecord = Record<string, unknown>

// -----------------------------------------------------------------------------
// Basic utilities
// -----------------------------------------------------------------------------

function isRecord(value: unknown): value is RawRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function getFirstValue(record: RawRecord, keys: string[]): unknown {
  for (const key of keys) {
    if (record[key] !== undefined && record[key] !== null) {
      return record[key]
    }
  }

  return undefined
}

function getString(value: unknown, fallback = ''): string {
  if (typeof value === 'string') {
    return value.trim()
  }

  if (typeof value === 'number' && Number.isFinite(value)) {
    return String(value)
  }

  return fallback
}

function getNumber(value: unknown, fallback = 0): number {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value
  }

  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value)

    return Number.isFinite(parsed) ? parsed : fallback
  }

  return fallback
}

function getBoolean(value: unknown): boolean {
  if (typeof value === 'boolean') {
    return value
  }

  if (typeof value === 'number') {
    return value === 1
  }

  if (typeof value === 'string') {
    return ['true', '1', 'yes'].includes(value.trim().toLowerCase())
  }

  return false
}

// -----------------------------------------------------------------------------
// API response unwrapping
// -----------------------------------------------------------------------------

function unwrapHelper(data: unknown): RawRecord {
  let current = data

  for (let index = 0; index < 5; index += 1) {
    if (!isRecord(current)) {
      return {}
    }

    if (isRecord(current.helper)) {
      current = current.helper
      continue
    }

    if (
      isRecord(current.data) &&
      !('id' in current) &&
      !('user_id' in current) &&
      !('helper_id' in current)
    ) {
      current = current.data
      continue
    }

    return current
  }

  return isRecord(current) ? current : {}
}

// -----------------------------------------------------------------------------
// Category mapping
// -----------------------------------------------------------------------------

function extractCategoryData(
  raw: unknown,
  rawIds?: unknown,
): {
  categories: string[]
  categoryIds: string[]
  categoryDetails: HelperCategory[]
} {
  const categories: string[] = []
  const categoryIds: string[] = []
  const categoryDetails: HelperCategory[] = []

  if (Array.isArray(raw)) {
    for (const item of raw) {
      if (typeof item === 'string') {
        const name = item.trim()

        if (name) {
          categories.push(name)
        }

        continue
      }

      if (!isRecord(item)) {
        continue
      }

      const id = getString(getFirstValue(item, ['id', 'category_id', 'categoryId']))

      const name = getString(getFirstValue(item, ['name', 'category_name', 'categoryName']))

      if (name) {
        categories.push(name)
      }

      if (id) {
        categoryIds.push(id)
      }

      if (id || name) {
        categoryDetails.push({
          id,
          name,
        })
      }
    }
  } else if (typeof raw === 'string') {
    raw.split(',').forEach((part) => {
      const name = part.trim()

      if (name) {
        categories.push(name)
      }
    })
  }

  if (Array.isArray(rawIds)) {
    const explicitIds = rawIds.map((value) => getString(value)).filter(Boolean)

    if (categoryIds.length === 0) {
      categoryIds.push(...explicitIds)

      if (categoryDetails.length === 0 && categories.length === explicitIds.length) {
        categories.forEach((name, index) => {
          categoryDetails.push({
            id: explicitIds[index],
            name,
          })
        })
      }
    }
  }

  return {
    categories: [...new Set(categories)],
    categoryIds: [...new Set(categoryIds)],
    categoryDetails,
  }
}

// -----------------------------------------------------------------------------
// Empty helper fallback
// -----------------------------------------------------------------------------

const EMPTY_HELPER: AdminHelper = {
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

// -----------------------------------------------------------------------------
// Map individual helper response
// -----------------------------------------------------------------------------

export function mapHelperResponse(data: unknown): AdminHelper {
  if (!isRecord(data)) {
    return { ...EMPTY_HELPER }
  }

  const item = unwrapHelper(data)

  const rawId = getFirstValue(item, ['id', 'helper_id', 'helperId', 'user_id', 'userId'])

  const id = getString(rawId)

  const rawUserId = getFirstValue(item, ['user_id', 'userId'])

  const userId =
    typeof rawUserId === 'string' || typeof rawUserId === 'number' ? rawUserId : undefined

  const fullName = getString(getFirstValue(item, ['full_name', 'fullName', 'name']))

  const email = getString(getFirstValue(item, ['email', 'email_address', 'emailAddress']))

  const phone = getString(getFirstValue(item, ['phone', 'phone_number', 'phoneNumber', 'mobile']))

  const city = getString(getFirstValue(item, ['city', 'city_name', 'location']))

  const photoObjectKey = getString(
    getFirstValue(item, [
      'profile_picture_url',
      'profilePictureUrl',
      'profile_photo_url',
      'profilePhotoUrl',
      'avatar_url',
      'avatarUrl',
      'photo_url',
      'photoUrl',
      'photo_object_key',
      'photoObjectKey',
    ]),
  )

  const approvalStatus = getString(
    getFirstValue(item, ['approval_status', 'approvalStatus']),
    'PENDING',
  ).toUpperCase() as HelperApprovalStatus

  const rawAccountStatus = getString(
    getFirstValue(item, ['account_status', 'accountStatus', 'status']),
  ).toUpperCase()

  const explicitDeactivated = getBoolean(
    getFirstValue(item, ['is_deactivated', 'isDeactivated', 'deactivated']),
  )

  // Explicit account status takes priority over the deactivation flag.
  // This ensures a successfully reactivated ACTIVE account is mapped correctly.
  const isDeactivated = rawAccountStatus
    ? rawAccountStatus === 'DEACTIVATED'
    : explicitDeactivated || approvalStatus === 'DEACTIVATED'

  const accountStatus = isDeactivated ? 'DEACTIVATED' : rawAccountStatus || 'UNKNOWN'

  const ratingAverage = getNumber(
    getFirstValue(item, [
      'rating_average',
      'ratingAverage',
      'rating',
      'avg_rating',
      'averageRating',
    ]),
  )

  const ratingCount = getNumber(
    getFirstValue(item, [
      'rating_count',
      'ratingCount',
      'ratings_count',
      'ratingsCount',
      'total_ratings',
    ]),
  )

  const acceptanceRate = getNumber(getFirstValue(item, ['acceptance_rate', 'acceptanceRate']))

  const rawBookings = getFirstValue(item, [
    'total_bookings',
    'totalBookings',
    'bookings_count',
    'bookingsCount',
  ])

  const totalBookings = rawBookings === undefined ? undefined : getNumber(rawBookings)

  const rawCategories = getFirstValue(item, ['categories', 'category_names', 'categoryNames'])

  const rawCategoryIds = getFirstValue(item, ['category_ids', 'categoryIds'])

  const { categories, categoryIds, categoryDetails } = extractCategoryData(
    rawCategories,
    rawCategoryIds,
  )

  const createdAt = getString(getFirstValue(item, ['created_at', 'createdAt']))

  const approvedAt = getString(getFirstValue(item, ['approved_at', 'approvedAt']))

  const updatedAt = getString(getFirstValue(item, ['updated_at', 'updatedAt']))

  const lastActive = getString(
    getFirstValue(item, ['last_active', 'lastActive', 'last_active_at', 'lastActiveAt']),
  )

  const bio = getString(getFirstValue(item, ['bio', 'description', 'about']))

  const experience = getString(
    getFirstValue(item, [
      'experience',
      'experience_years',
      'experienceYears',
      'years_of_experience',
    ]),
  )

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
    isDeactivated,

    ratingAverage,
    ratingCount,
    acceptanceRate,
    totalBookings,

    categories,

    ...(categoryIds.length > 0 ? { categoryIds } : {}),

    ...(categoryDetails.length > 0 ? { categoryDetails } : {}),

    createdAt: createdAt || undefined,
    approvedAt: approvedAt || undefined,
    updatedAt: updatedAt || undefined,
    lastActive: lastActive || undefined,

    bio: bio || undefined,
    experience: experience || undefined,
  }
}

// -----------------------------------------------------------------------------
// Map helper list response
// -----------------------------------------------------------------------------

export function mapHelpersResponse(data: unknown): AdminHelper[] {
  let current = data

  for (let index = 0; index < 5; index += 1) {
    if (Array.isArray(current)) {
      return current.filter(isRecord).map(mapHelperResponse)
    }

    if (!isRecord(current)) {
      return []
    }

    const list = getFirstValue(current, ['content', 'helpers', 'items', 'results'])

    if (Array.isArray(list)) {
      return list.filter(isRecord).map(mapHelperResponse)
    }

    if (current.data !== undefined) {
      current = current.data
      continue
    }

    return []
  }

  return []
}

// -----------------------------------------------------------------------------
// Dashboard helper statistics
// -----------------------------------------------------------------------------

function getHelperRecord(value: unknown): RawRecord {
  return isRecord(value) ? value : {}
}

function getNestedRecord(record: RawRecord, key: string): RawRecord {
  return getHelperRecord(record[key])
}

function getMetric(record: RawRecord, keys: string[]): number {
  return getNumber(getFirstValue(record, keys))
}

export function mapDashboardHelperCounts(metrics: unknown, kyc: unknown) {
  const helperMetrics = getHelperRecord(metrics)
  const kycMetrics = getHelperRecord(kyc)

  const approvalStatus = getNestedRecord(helperMetrics, 'byApprovalStatus')

  const pending = getMetric(kycMetrics, ['pendingReview', 'pending_review'])

  const reviewing = getMetric(kycMetrics, ['inReview', 'in_review'])

  return {
    total: getMetric(helperMetrics, ['total', 'total_helpers', 'totalHelpers']),

    active: getMetric(helperMetrics, ['activeAccounts', 'active_accounts']),

    verified: getMetric(approvalStatus, ['APPROVED', 'approved']),

    pendingKyc: pending + reviewing,
  }
}

// -----------------------------------------------------------------------------
// Helper summary statistics
// -----------------------------------------------------------------------------

export function mapHelperSummary(metrics: unknown): {
  total: number
  approved: number
  deactivated: number
} {
  const helperMetrics = getHelperRecord(metrics)

  const nestedMetrics = isRecord(helperMetrics.helpers) ? helperMetrics.helpers : helperMetrics

  return {
    total: getMetric(nestedMetrics, ['total', 'total_helpers', 'totalHelpers']),

    approved: getMetric(nestedMetrics, [
      'activeApprovedHelpers',
      'active_approved_helpers',
      'approved_helpers',
      'approvedHelpers',
      'approved',
    ]),

    deactivated: getMetric(nestedMetrics, [
      'deactivatedHelpers',
      'deactivated_helpers',
      'deactivatedHelpersCount',
      'deactivated',
    ]),
  }
}

// -----------------------------------------------------------------------------
// Helper status checks
// -----------------------------------------------------------------------------

export function isActiveApprovedHelper(helper: AdminHelper): boolean {
  return (
    helper.approvalStatus === 'APPROVED' &&
    helper.accountStatus === 'ACTIVE' &&
    !helper.isDeactivated
  )
}

export function isEligibleForReactivation(helper: AdminHelper): boolean {
  return (
    helper.approvalStatus === 'APPROVED' &&
    helper.accountStatus === 'DEACTIVATED' &&
    helper.isDeactivated
  )
}

export function isEligibleForDeactivation(helper: AdminHelper): boolean {
  return (
    helper.approvalStatus === 'APPROVED' &&
    helper.accountStatus === 'ACTIVE' &&
    !helper.isDeactivated
  )
}
