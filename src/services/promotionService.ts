// import axiosClient from '../api/axiosClient'
// import { ENDPOINTS } from '../api/endpoints'

// import type {
//   PromotionBanner,
//   CreatePromotionBannerPayload,
//   UpdatePromotionBannerPayload,
//   BookingOffer,
//   BookingOfferRedemption,
//   CreateBookingOfferPayload,
//   UpdateBookingOfferPayload,
// } from '../types/promotion.types'

// type Id = string | number

// // -----------------------------------------------------------------------------
// // Response helpers
// // -----------------------------------------------------------------------------

// function unwrap<T>(response: unknown): T {
//   if (response !== null && typeof response === 'object' && 'data' in response) {
//     const outerData = (response as { data: unknown }).data

//     if (
//       outerData !== null &&
//       typeof outerData === 'object' &&
//       !Array.isArray(outerData) &&
//       'data' in outerData
//     ) {
//       return (outerData as { data: T }).data
//     }

//     return outerData as T
//   }

//   return response as T
// }

// function unwrapList<T>(response: unknown, resourceName: string): T[] {
//   const data = unwrap<unknown>(response)

//   if (Array.isArray(data)) {
//     return data as T[]
//   }

//   if (data === null || data === undefined) {
//     return []
//   }

//   if (typeof data === 'object') {
//     const result = data as Record<string, unknown>

//     const possibleLists = [result.items, result.content, result.data, result.results]

//     for (const list of possibleLists) {
//       if (Array.isArray(list)) {
//         return list as T[]
//       }
//     }

//     if (Object.keys(result).length === 0) {
//       return []
//     }
//   }

//   throw new Error(
//     `Unable to load ${resourceName}. The API returned an unsupported response format.`,
//   )
// }

// // -----------------------------------------------------------------------------
// // Promotion banners
// // -----------------------------------------------------------------------------

// export async function fetchPromotionBanners(): Promise<PromotionBanner[]> {
//   const response = await axiosClient.get(ENDPOINTS.promotions.banners)

//   return unwrapList<PromotionBanner>(response, 'promotion banners')
// }

// export async function fetchPromotionBanner(id: Id): Promise<PromotionBanner> {
//   const response = await axiosClient.get(ENDPOINTS.promotions.banner(id))

//   return unwrap<PromotionBanner>(response)
// }

// export async function createPromotionBanner(
//   payload: CreatePromotionBannerPayload,
// ): Promise<PromotionBanner> {
//   const response = await axiosClient.post(ENDPOINTS.promotions.banners, payload)

//   return unwrap<PromotionBanner>(response)
// }

// export async function updatePromotionBanner(
//   id: Id,
//   payload: UpdatePromotionBannerPayload,
// ): Promise<PromotionBanner> {
//   const response = await axiosClient.patch(ENDPOINTS.promotions.banner(id), payload)

//   return unwrap<PromotionBanner>(response)
// }

// // -----------------------------------------------------------------------------
// // Promotion banner image operations
// // -----------------------------------------------------------------------------

// export async function uploadPromotionBannerImage(id: Id, file: File): Promise<unknown> {
//   const formData = new FormData()

//   formData.append('file', file)

//   const response = await axiosClient.post(ENDPOINTS.promotions.bannerImage(id), formData)

//   return unwrap<unknown>(response)
// }

// export async function removePromotionBannerImage(id: Id): Promise<void> {
//   await axiosClient.delete(ENDPOINTS.promotions.bannerImage(id))
// }

// export async function previewPromotionBannerImage(id: Id): Promise<Blob> {
//   const response = await axiosClient.get(ENDPOINTS.promotions.bannerImage(id), {
//     responseType: 'blob',
//   })

//   return response.data as Blob
// }

// // -----------------------------------------------------------------------------
// // Booking offers
// // -----------------------------------------------------------------------------

// export async function fetchBookingOffers(): Promise<BookingOffer[]> {
//   const response = await axiosClient.get(ENDPOINTS.promotions.offers)

//   return unwrapList<BookingOffer>(response, 'booking offers')
// }

// export async function createBookingOffer(
//   payload: CreateBookingOfferPayload,
// ): Promise<BookingOffer> {
//   const response = await axiosClient.post(ENDPOINTS.promotions.offers, payload)

//   return unwrap<BookingOffer>(response)
// }

// export async function fetchBookingOffer(id: Id): Promise<BookingOffer> {
//   const response = await axiosClient.get(ENDPOINTS.promotions.offer(id))

//   return unwrap<BookingOffer>(response)
// }

// export async function updateBookingOffer(
//   id: Id,
//   payload: UpdateBookingOfferPayload,
// ): Promise<BookingOffer> {
//   const response = await axiosClient.patch(ENDPOINTS.promotions.offer(id), payload)

//   return unwrap<BookingOffer>(response)
// }

// export async function fetchOfferRedemptions(id: Id): Promise<BookingOfferRedemption[]> {
//   const response = await axiosClient.get(ENDPOINTS.promotions.redemptions(id))

//   return unwrapList<BookingOfferRedemption>(response, 'booking offer redemptions')
// }

// -----------------------------------------------------------------------------
// Promotion placements and actions
// -----------------------------------------------------------------------------

// import axiosClient from '../api/axiosClient'
// import { ENDPOINTS } from '../api/endpoints'

// import type {
//   BookingOffer,
//   BookingOfferRedemption,
//   CreateBookingOfferPayload,
//   CreatePromotionBannerPayload,
//   PromotionBanner,
//   PromotionPage,
//   PromotionListParams,
//   UpdateBookingOfferPayload,
//   UpdatePromotionBannerPayload,
// } from '../types/promotion.types'

// type Id = string | number

// type UnknownRecord = Record<string, unknown>

// function isRecord(value: unknown): value is UnknownRecord {
//   return typeof value === 'object' && value !== null && !Array.isArray(value)
// }

// /** Supports Axios responses and APIs wrapped as { data: ... }. */
// function unwrap<T>(response: unknown): T {
//   if (!isRecord(response) || !('data' in response)) return response as T

//   const outerData = response.data
//   if (isRecord(outerData) && 'data' in outerData) {
//     return outerData.data as T
//   }

//   return outerData as T
// }

// function toPage<T>(response: unknown, resourceName: string): PromotionPage<T> {
//   const data = unwrap<unknown>(response)

//   if (Array.isArray(data)) {
//     return {
//       content: data as T[],
//       page: 0,
//       size: data.length,
//       totalElements: data.length,
//       totalPages: data.length > 0 ? 1 : 0,
//     }
//   }

//   if (!isRecord(data)) {
//     throw new Error(`Unable to load ${resourceName}: the API returned an invalid response.`)
//   }

//   const content = data.content ?? data.items ?? data.data
//   if (!Array.isArray(content)) {
//     throw new Error(`Unable to load ${resourceName}: the API response does not contain a content list.`)
//   }

//   const page = Number(data.page ?? 0)
//   const size = Number(data.size ?? content.length)
//   const totalElements = Number(data.totalElements ?? content.length)
//   const totalPages = Number(
//     data.totalPages ?? (size > 0 ? Math.ceil(totalElements / size) : 0),
//   )

//   return {
//     content: content as T[],
//     page: Number.isFinite(page) ? page : 0,
//     size: Number.isFinite(size) ? size : content.length,
//     totalElements: Number.isFinite(totalElements) ? totalElements : content.length,
//     totalPages: Number.isFinite(totalPages) ? totalPages : 0,
//   }
// }

// function buildListParams(params: PromotionListParams = {}): Record<string, unknown> {
//   const result: Record<string, unknown> = {}

//   if (params.page !== undefined) result.page = params.page
//   if (params.size !== undefined) result.size = params.size
//   if (params.search?.trim()) result.search = params.search.trim()
//   if (params.active !== undefined) result.active = params.active
//   if (params.placement) result.placement = params.placement
//   if (params.discountType) result.discountType = params.discountType

//   return result
// }

// // -----------------------------------------------------------------------------
// // Promotional banners
// // -----------------------------------------------------------------------------

// export async function fetchPromotionBannersPage(
//   params: PromotionListParams = {},
// ): Promise<PromotionPage<PromotionBanner>> {
//   const response = await axiosClient.get(ENDPOINTS.promotions.banners, {
//     params: buildListParams(params),
//   })
//   return toPage<PromotionBanner>(response, 'promotional banners')
// }

// /** Backwards-compatible list function used by the existing Promotions page. */
// export async function fetchPromotionBanners(): Promise<PromotionBanner[]> {
//   const page = await fetchPromotionBannersPage({ page: 0, size: 100 })
//   return page.content
// }

// export async function fetchPromotionBanner(id: Id): Promise<PromotionBanner> {
//   const response = await axiosClient.get(ENDPOINTS.promotions.banner(id))
//   return unwrap<PromotionBanner>(response)
// }

// export async function createPromotionBanner(
//   payload: CreatePromotionBannerPayload,
// ): Promise<PromotionBanner> {
//   const response = await axiosClient.post(ENDPOINTS.promotions.banners, payload)
//   return unwrap<PromotionBanner>(response)
// }

// export async function updatePromotionBanner(
//   id: Id,
//   payload: UpdatePromotionBannerPayload,
// ): Promise<PromotionBanner> {
//   const response = await axiosClient.patch(ENDPOINTS.promotions.banner(id), payload)
//   return unwrap<PromotionBanner>(response)
// }

// export async function uploadPromotionBannerImage(id: Id, file: File): Promise<unknown> {
//   const formData = new FormData()
//   formData.append('file', file)

//   const response = await axiosClient.post(
//     ENDPOINTS.promotions.bannerImage(id),
//     formData,
//     { headers: { 'Content-Type': 'multipart/form-data' } },
//   )
//   return unwrap<unknown>(response)
// }

// export async function removePromotionBannerImage(id: Id): Promise<void> {
//   await axiosClient.delete(ENDPOINTS.promotions.bannerImage(id))
// }

// /**
//  * Banner uploads are managed through the admin endpoint, but image delivery is
//  * exposed by the public banner media endpoint in the backend.
//  */
// export async function previewPromotionBannerImage(id: Id): Promise<Blob> {
//   const response = await axiosClient.get(ENDPOINTS.promotions.publicBanner(id), {
//     responseType: 'blob',
//   })
//   return response.data as Blob
// }

// // -----------------------------------------------------------------------------
// // Booking offers
// // -----------------------------------------------------------------------------

// export async function fetchBookingOffersPage(
//   params: PromotionListParams = {},
// ): Promise<PromotionPage<BookingOffer>> {
//   const response = await axiosClient.get(ENDPOINTS.promotions.offers, {
//     params: buildListParams(params),
//   })
//   return toPage<BookingOffer>(response, 'booking offers')
// }

// /** Backwards-compatible list function used by the existing BookingOffers page. */
// export async function fetchBookingOffers(): Promise<BookingOffer[]> {
//   const page = await fetchBookingOffersPage({ page: 0, size: 100 })
//   return page.content
// }

// export async function createBookingOffer(
//   payload: CreateBookingOfferPayload,
// ): Promise<BookingOffer> {
//   const response = await axiosClient.post(ENDPOINTS.promotions.offers, payload)
//   return unwrap<BookingOffer>(response)
// }

// export async function fetchBookingOffer(id: Id): Promise<BookingOffer> {
//   const response = await axiosClient.get(ENDPOINTS.promotions.offer(id))
//   return unwrap<BookingOffer>(response)
// }

// export async function updateBookingOffer(
//   id: Id,
//   payload: UpdateBookingOfferPayload,
// ): Promise<BookingOffer> {
//   const response = await axiosClient.patch(ENDPOINTS.promotions.offer(id), payload)
//   return unwrap<BookingOffer>(response)
// }

// export async function fetchOfferRedemptionsPage(
//   id: Id,
//   params: Pick<PromotionListParams, 'page' | 'size'> = {},
// ): Promise<PromotionPage<BookingOfferRedemption>> {
//   const response = await axiosClient.get(ENDPOINTS.promotions.redemptions(id), {
//     params: {
//       ...(params.page !== undefined ? { page: params.page } : {}),
//       ...(params.size !== undefined ? { size: params.size } : {}),
//     },
//   })
//   return toPage<BookingOfferRedemption>(response, 'offer redemptions')
// }

// /** Backwards-compatible list function used by the existing BookingOffers page. */
// export async function fetchOfferRedemptions(
//   id: Id,
// ): Promise<BookingOfferRedemption[]> {
//   const page = await fetchOfferRedemptionsPage(id, { page: 0, size: 100 })
//   return page.content
// }

import axiosClient from '../api/axiosClient'
import { ENDPOINTS } from '../api/endpoints'

import type {
  BookingOffer,
  BookingOfferRedemption,
  CreateBookingOfferPayload,
  CreatePromotionBannerPayload,
  PromotionBanner,
  PromotionPage,
  PromotionListParams,
  UpdateBookingOfferPayload,
  UpdatePromotionBannerPayload,
} from '../types/promotion.types'

type Id = string | number

type UnknownRecord = Record<string, unknown>

// -----------------------------------------------------------------------------
// Response helpers
// -----------------------------------------------------------------------------

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/**
 * Supports Axios responses and APIs wrapped as:
 * { data: response }
 * { data: { data: response } }
 */
function unwrap<T>(response: unknown): T {
  if (!isRecord(response) || !('data' in response)) {
    return response as T
  }

  const outerData = response.data

  if (isRecord(outerData) && 'data' in outerData) {
    return outerData.data as T
  }

  return outerData as T
}

function toPage<T>(response: unknown, resourceName: string): PromotionPage<T> {
  const data = unwrap<unknown>(response)

  if (Array.isArray(data)) {
    return {
      content: data as T[],
      page: 0,
      size: data.length,
      totalElements: data.length,
      totalPages: data.length > 0 ? 1 : 0,
    }
  }

  if (!isRecord(data)) {
    throw new Error(`Unable to load ${resourceName}: the API returned an invalid response.`)
  }

  const content = data.content ?? data.items ?? data.data

  if (!Array.isArray(content)) {
    throw new Error(
      `Unable to load ${resourceName}: the API response does not contain a content list.`,
    )
  }

  const page = Number(data.page ?? 0)
  const size = Number(data.size ?? content.length)
  const totalElements = Number(data.totalElements ?? content.length)

  const totalPages = Number(data.totalPages ?? (size > 0 ? Math.ceil(totalElements / size) : 0))

  return {
    content: content as T[],
    page: Number.isFinite(page) ? page : 0,
    size: Number.isFinite(size) ? size : content.length,
    totalElements: Number.isFinite(totalElements) ? totalElements : content.length,
    totalPages: Number.isFinite(totalPages) ? totalPages : 0,
  }
}

function buildListParams(params: PromotionListParams = {}): Record<string, unknown> {
  const result: Record<string, unknown> = {}

  if (params.page !== undefined) {
    result.page = params.page
  }

  if (params.size !== undefined) {
    result.size = params.size
  }

  if (params.search?.trim()) {
    result.search = params.search.trim()
  }

  if (params.active !== undefined) {
    result.active = params.active
  }

  if (params.placement) {
    result.placement = params.placement
  }

  if (params.discountType) {
    result.discountType = params.discountType
  }

  return result
}

// -----------------------------------------------------------------------------
// Promotional banners
// -----------------------------------------------------------------------------

export async function fetchPromotionBannersPage(
  params: PromotionListParams = {},
): Promise<PromotionPage<PromotionBanner>> {
  const response = await axiosClient.get(ENDPOINTS.promotions.banners, {
    params: buildListParams(params),
  })

  return toPage<PromotionBanner>(response, 'promotional banners')
}

/**
 * Backwards-compatible function.
 */
export async function fetchPromotionBanners(): Promise<PromotionBanner[]> {
  const page = await fetchPromotionBannersPage({
    page: 0,
    size: 100,
  })

  return page.content
}

export async function fetchPromotionBanner(id: Id): Promise<PromotionBanner> {
  const response = await axiosClient.get(ENDPOINTS.promotions.banner(id))

  return unwrap<PromotionBanner>(response)
}

export async function createPromotionBanner(
  payload: CreatePromotionBannerPayload,
): Promise<PromotionBanner> {
  const response = await axiosClient.post(ENDPOINTS.promotions.banners, payload)

  return unwrap<PromotionBanner>(response)
}

export async function updatePromotionBanner(
  id: Id,
  payload: UpdatePromotionBannerPayload,
): Promise<PromotionBanner> {
  const response = await axiosClient.patch(ENDPOINTS.promotions.banner(id), payload)

  return unwrap<PromotionBanner>(response)
}

export async function uploadPromotionBannerImage(id: Id, file: File): Promise<unknown> {
  const formData = new FormData()

  formData.append('file', file)

  const response = await axiosClient.post(ENDPOINTS.promotions.bannerImage(id), formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })

  return unwrap<unknown>(response)
}

export async function removePromotionBannerImage(id: Id): Promise<void> {
  await axiosClient.delete(ENDPOINTS.promotions.bannerImage(id))
}

/**
 * Image uploads use the admin endpoint.
 * Image delivery uses the public banner media endpoint.
 */
export async function previewPromotionBannerImage(id: Id): Promise<Blob> {
  const response = await axiosClient.get(ENDPOINTS.promotions.publicBanner(id), {
    responseType: 'blob',
  })

  return response.data as Blob
}

// -----------------------------------------------------------------------------
// Booking offers
// -----------------------------------------------------------------------------

export async function fetchBookingOffersPage(
  params: PromotionListParams = {},
): Promise<PromotionPage<BookingOffer>> {
  const response = await axiosClient.get(ENDPOINTS.promotions.offers, {
    params: buildListParams(params),
  })

  return toPage<BookingOffer>(response, 'booking offers')
}

/**
 * Backwards-compatible function.
 */
export async function fetchBookingOffers(): Promise<BookingOffer[]> {
  const page = await fetchBookingOffersPage({
    page: 0,
    size: 100,
  })

  return page.content
}

export async function createBookingOffer(
  payload: CreateBookingOfferPayload,
): Promise<BookingOffer> {
  const response = await axiosClient.post(ENDPOINTS.promotions.offers, payload)

  return unwrap<BookingOffer>(response)
}

export async function fetchBookingOffer(id: Id): Promise<BookingOffer> {
  const response = await axiosClient.get(ENDPOINTS.promotions.offer(id))

  return unwrap<BookingOffer>(response)
}

export async function updateBookingOffer(
  id: Id,
  payload: UpdateBookingOfferPayload,
): Promise<BookingOffer> {
  const response = await axiosClient.patch(ENDPOINTS.promotions.offer(id), payload)

  return unwrap<BookingOffer>(response)
}

// -----------------------------------------------------------------------------
// Offer redemption history
// -----------------------------------------------------------------------------

export async function fetchOfferRedemptionsPage(
  id: Id,
  params: Pick<PromotionListParams, 'page' | 'size'> = {},
): Promise<PromotionPage<BookingOfferRedemption>> {
  const response = await axiosClient.get(ENDPOINTS.promotions.redemptions(id), {
    params: {
      ...(params.page !== undefined ? { page: params.page } : {}),
      ...(params.size !== undefined ? { size: params.size } : {}),
    },
  })

  return toPage<BookingOfferRedemption>(response, 'offer redemptions')
}

/**
 * Backwards-compatible function.
 */
export async function fetchOfferRedemptions(id: Id): Promise<BookingOfferRedemption[]> {
  const page = await fetchOfferRedemptionsPage(id, {
    page: 0,
    size: 100,
  })

  return page.content
}
