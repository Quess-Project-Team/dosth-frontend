// import axiosClient from '../api/axiosClient'
// import { ENDPOINTS } from '../api/endpoints'

// import type {
//   PromotionBanner,
//   CreatePromotionBannerPayload,
//   UpdatePromotionBannerPayload,
// } from '../types/promotion.types'

// type Id = string | number

// function unwrap<T>(response: unknown): T {
//   if (response && typeof response === 'object' && 'data' in response) {
//     const data = (response as { data: unknown }).data

//     if (data && typeof data === 'object' && 'data' in data) {
//       return (data as { data: T }).data
//     }

//     return data as T
//   }

//   return response as T
// }

// // Get all promotion banners
// export async function fetchPromotionBanners(): Promise<PromotionBanner[]> {
//   const response = await axiosClient.get(ENDPOINTS.promotions.banners)
//   const data = unwrap<unknown>(response)

//   if (Array.isArray(data)) {
//     return data as PromotionBanner[]
//   }

//   if (data && typeof data === 'object') {
//     const result = data as Record<string, unknown>

//     if (Array.isArray(result.items)) {
//       return result.items as PromotionBanner[]
//     }

//     if (Array.isArray(result.content)) {
//       return result.content as PromotionBanner[]
//     }

//     if (Array.isArray(result.data)) {
//       return result.data as PromotionBanner[]
//     }
//   }

//   return []
// }

// // Get a single banner
// export async function fetchPromotionBanner(id: Id): Promise<PromotionBanner> {
//   const response = await axiosClient.get(ENDPOINTS.promotions.banner(id))

//   return unwrap<PromotionBanner>(response)
// }

// // Create a banner
// export async function createPromotionBanner(
//   payload: CreatePromotionBannerPayload,
// ): Promise<PromotionBanner> {
//   const response = await axiosClient.post(ENDPOINTS.promotions.banners, payload)

//   return unwrap<PromotionBanner>(response)
// }

// // Update banner metadata
// export async function updatePromotionBanner(
//   id: Id,
//   payload: UpdatePromotionBannerPayload,
// ): Promise<PromotionBanner> {
//   const response = await axiosClient.patch(ENDPOINTS.promotions.banner(id), payload)

//   return unwrap<PromotionBanner>(response)
// }

// // Upload banner image
// export async function uploadPromotionBannerImage(id: Id, file: File): Promise<unknown> {
//   const formData = new FormData()
//   formData.append('file', file)

//   const response = await axiosClient.post(ENDPOINTS.promotions.bannerImage(id), formData)

//   return unwrap<unknown>(response)
// }

// // Remove banner image
// export async function removePromotionBannerImage(id: Id): Promise<void> {
//   await axiosClient.delete(ENDPOINTS.promotions.bannerImage(id))
// }

// // Preview banner image
// export async function previewPromotionBannerImage(id: Id): Promise<Blob> {
//   const response = await axiosClient.get(ENDPOINTS.promotions.bannerImage(id), {
//     responseType: 'blob',
//   })

//   return response.data as Blob
// }

// import type {
//   BookingOffer,
//   BookingOfferRedemption,
//   CreateBookingOfferPayload,
//   UpdateBookingOfferPayload,
// } from '../types/promotion.types'

// // Get all booking offers
// export async function fetchBookingOffers(): Promise<BookingOffer[]> {
//   const response = await axiosClient.get(ENDPOINTS.promotions.offers)
//   const data = unwrap<unknown>(response)

//   if (Array.isArray(data)) {
//     return data as BookingOffer[]
//   }

//   if (data && typeof data === 'object') {
//     const result = data as Record<string, unknown>

//     if (Array.isArray(result.items)) return result.items as BookingOffer[]
//     if (Array.isArray(result.content)) return result.content as BookingOffer[]
//     if (Array.isArray(result.data)) return result.data as BookingOffer[]
//   }

//   return []
// }

// // Create booking offer
// export async function createBookingOffer(
//   payload: CreateBookingOfferPayload,
// ): Promise<BookingOffer> {
//   const response = await axiosClient.post(ENDPOINTS.promotions.offers, payload)

//   return unwrap<BookingOffer>(response)
// }

// // Get offer details
// export async function fetchBookingOffer(id: string | number): Promise<BookingOffer> {
//   const response = await axiosClient.get(ENDPOINTS.promotions.offer(id))

//   return unwrap<BookingOffer>(response)
// }

// // Update booking offer
// export async function updateBookingOffer(
//   id: string | number,
//   payload: UpdateBookingOfferPayload,
// ): Promise<BookingOffer> {
//   const response = await axiosClient.patch(ENDPOINTS.promotions.offer(id), payload)

//   return unwrap<BookingOffer>(response)
// }

// // Get redemption history
// export async function fetchOfferRedemptions(
//   id: string | number,
// ): Promise<BookingOfferRedemption[]> {
//   const response = await axiosClient.get(ENDPOINTS.promotions.redemptions(id))

//   const data = unwrap<unknown>(response)

//   if (Array.isArray(data)) {
//     return data as BookingOfferRedemption[]
//   }

//   if (data && typeof data === 'object') {
//     const result = data as Record<string, unknown>

//     if (Array.isArray(result.items)) return result.items as BookingOfferRedemption[]
//     if (Array.isArray(result.content)) return result.content as BookingOfferRedemption[]
//     if (Array.isArray(result.data)) return result.data as BookingOfferRedemption[]
//   }

//   return []
// }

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

// /**
//  * Unwraps the common Axios response shapes:
//  * response.data
//  * response.data.data
//  *
//  * It does not silently convert unexpected response structures into
//  * successful empty results.
//  */
// function unwrap<T>(response: unknown): T {
//   if (!response || typeof response !== 'object' || !('data' in response)) {
//     return response as T
//   }

//   const outerData = (response as { data: unknown }).data

//   if (
//     outerData &&
//     typeof outerData === 'object' &&
//     'data' in outerData
//   ) {
//     return (outerData as { data: T }).data
//   }

//   return outerData as T
// }

// function unwrapList<T>(response: unknown, resourceName: string): T[] {
//   const data = unwrap<unknown>(response)

//   if (Array.isArray(data)) {
//     return data as T[]
//   }

//   if (data && typeof data === 'object') {
//     const result = data as Record<string, unknown>

//     if (Array.isArray(result.items)) {
//       return result.items as T[]
//     }

//     if (Array.isArray(result.content)) {
//       return result.content as T[]
//     }

//     if (Array.isArray(result.data)) {
//       return result.data as T[]
//     }
//   }

//   throw new Error(
//     `The ${resourceName} response has an unexpected format. Please check the API response.`,
//   )
// }

// // -----------------------------------------------------------------------------
// // Promotion banners
// // -----------------------------------------------------------------------------

// export async function fetchPromotionBanners(): Promise<PromotionBanner[]> {
//   const response = await axiosClient.get(ENDPOINTS.promotions.banners)

//   return unwrapList<PromotionBanner>(response, 'promotion banners')
// }

// export async function fetchPromotionBanner(
//   id: Id,
// ): Promise<PromotionBanner> {
//   const response = await axiosClient.get(
//     ENDPOINTS.promotions.banner(id),
//   )

//   return unwrap<PromotionBanner>(response)
// }

// export async function createPromotionBanner(
//   payload: CreatePromotionBannerPayload,
// ): Promise<PromotionBanner> {
//   const response = await axiosClient.post(
//     ENDPOINTS.promotions.banners,
//     payload,
//   )

//   return unwrap<PromotionBanner>(response)
// }

// export async function updatePromotionBanner(
//   id: Id,
//   payload: UpdatePromotionBannerPayload,
// ): Promise<PromotionBanner> {
//   const response = await axiosClient.patch(
//     ENDPOINTS.promotions.banner(id),
//     payload,
//   )

//   return unwrap<PromotionBanner>(response)
// }

// // -----------------------------------------------------------------------------
// // Promotion banner image operations
// // -----------------------------------------------------------------------------

// export async function uploadPromotionBannerImage(
//   id: Id,
//   file: File,
// ): Promise<unknown> {
//   const formData = new FormData()
//   formData.append('file', file)

//   const response = await axiosClient.post(
//     ENDPOINTS.promotions.bannerImage(id),
//     formData,
//   )

//   return unwrap<unknown>(response)
// }

// export async function removePromotionBannerImage(
//   id: Id,
// ): Promise<void> {
//   await axiosClient.delete(
//     ENDPOINTS.promotions.bannerImage(id),
//   )
// }

// export async function previewPromotionBannerImage(
//   id: Id,
// ): Promise<Blob> {
//   const response = await axiosClient.get(
//     ENDPOINTS.promotions.bannerImage(id),
//     {
//       responseType: 'blob',
//     },
//   )

//   return response.data as Blob
// }

// // -----------------------------------------------------------------------------
// // Booking offers
// // -----------------------------------------------------------------------------

// export async function fetchBookingOffers(): Promise<BookingOffer[]> {
//   const response = await axiosClient.get(
//     ENDPOINTS.promotions.offers,
//   )

//   return unwrapList<BookingOffer>(response, 'booking offers')
// }

// export async function createBookingOffer(
//   payload: CreateBookingOfferPayload,
// ): Promise<BookingOffer> {
//   const response = await axiosClient.post(
//     ENDPOINTS.promotions.offers,
//     payload,
//   )

//   return unwrap<BookingOffer>(response)
// }

// export async function fetchBookingOffer(
//   id: Id,
// ): Promise<BookingOffer> {
//   const response = await axiosClient.get(
//     ENDPOINTS.promotions.offer(id),
//   )

//   return unwrap<BookingOffer>(response)
// }

// export async function updateBookingOffer(
//   id: Id,
//   payload: UpdateBookingOfferPayload,
// ): Promise<BookingOffer> {
//   const response = await axiosClient.patch(
//     ENDPOINTS.promotions.offer(id),
//     payload,
//   )

//   return unwrap<BookingOffer>(response)
// }

// export async function fetchOfferRedemptions(
//   id: Id,
// ): Promise<BookingOfferRedemption[]> {
//   const response = await axiosClient.get(
//     ENDPOINTS.promotions.redemptions(id),
//   )

//   return unwrapList<BookingOfferRedemption>(
//     response,
//     'booking offer redemptions',
//   )
// }


import axiosClient from '../api/axiosClient'
import { ENDPOINTS } from '../api/endpoints'

import type {
  PromotionBanner,
  CreatePromotionBannerPayload,
  UpdatePromotionBannerPayload,
  BookingOffer,
  BookingOfferRedemption,
  CreateBookingOfferPayload,
  UpdateBookingOfferPayload,
} from '../types/promotion.types'

type Id = string | number

// -----------------------------------------------------------------------------
// Response helpers
// -----------------------------------------------------------------------------

function unwrap<T>(response: unknown): T {
  if (
    response !== null &&
    typeof response === 'object' &&
    'data' in response
  ) {
    const outerData = (response as { data: unknown }).data

    if (
      outerData !== null &&
      typeof outerData === 'object' &&
      !Array.isArray(outerData) &&
      'data' in outerData
    ) {
      return (outerData as { data: T }).data
    }

    return outerData as T
  }

  return response as T
}

function unwrapList<T>(
  response: unknown,
  resourceName: string,
): T[] {
  const data = unwrap<unknown>(response)

  if (Array.isArray(data)) {
    return data as T[]
  }

  if (data === null || data === undefined) {
    return []
  }

  if (typeof data === 'object') {
    const result = data as Record<string, unknown>

    const possibleLists = [
      result.items,
      result.content,
      result.data,
      result.results,
    ]

    for (const list of possibleLists) {
      if (Array.isArray(list)) {
        return list as T[]
      }
    }

    if (Object.keys(result).length === 0) {
      return []
    }
  }

  throw new Error(
    `Unable to load ${resourceName}. The API returned an unsupported response format.`,
  )
}

// -----------------------------------------------------------------------------
// Promotion banners
// -----------------------------------------------------------------------------

export async function fetchPromotionBanners(): Promise<
  PromotionBanner[]
> {
  const response = await axiosClient.get(
    ENDPOINTS.promotions.banners,
  )

  return unwrapList<PromotionBanner>(
    response,
    'promotion banners',
  )
}

export async function fetchPromotionBanner(
  id: Id,
): Promise<PromotionBanner> {
  const response = await axiosClient.get(
    ENDPOINTS.promotions.banner(id),
  )

  return unwrap<PromotionBanner>(response)
}

export async function createPromotionBanner(
  payload: CreatePromotionBannerPayload,
): Promise<PromotionBanner> {
  const response = await axiosClient.post(
    ENDPOINTS.promotions.banners,
    payload,
  )

  return unwrap<PromotionBanner>(response)
}

export async function updatePromotionBanner(
  id: Id,
  payload: UpdatePromotionBannerPayload,
): Promise<PromotionBanner> {
  const response = await axiosClient.patch(
    ENDPOINTS.promotions.banner(id),
    payload,
  )

  return unwrap<PromotionBanner>(response)
}

// -----------------------------------------------------------------------------
// Promotion banner image operations
// -----------------------------------------------------------------------------

export async function uploadPromotionBannerImage(
  id: Id,
  file: File,
): Promise<unknown> {
  const formData = new FormData()

  formData.append('file', file)

  const response = await axiosClient.post(
    ENDPOINTS.promotions.bannerImage(id),
    formData,
  )

  return unwrap<unknown>(response)
}

export async function removePromotionBannerImage(
  id: Id,
): Promise<void> {
  await axiosClient.delete(
    ENDPOINTS.promotions.bannerImage(id),
  )
}

export async function previewPromotionBannerImage(
  id: Id,
): Promise<Blob> {
  const response = await axiosClient.get(
    ENDPOINTS.promotions.bannerImage(id),
    {
      responseType: 'blob',
    },
  )

  return response.data as Blob
}

// -----------------------------------------------------------------------------
// Booking offers
// -----------------------------------------------------------------------------

export async function fetchBookingOffers(): Promise<
  BookingOffer[]
> {
  const response = await axiosClient.get(
    ENDPOINTS.promotions.offers,
  )

  return unwrapList<BookingOffer>(
    response,
    'booking offers',
  )
}

export async function createBookingOffer(
  payload: CreateBookingOfferPayload,
): Promise<BookingOffer> {
  const response = await axiosClient.post(
    ENDPOINTS.promotions.offers,
    payload,
  )

  return unwrap<BookingOffer>(response)
}

export async function fetchBookingOffer(
  id: Id,
): Promise<BookingOffer> {
  const response = await axiosClient.get(
    ENDPOINTS.promotions.offer(id),
  )

  return unwrap<BookingOffer>(response)
}

export async function updateBookingOffer(
  id: Id,
  payload: UpdateBookingOfferPayload,
): Promise<BookingOffer> {
  const response = await axiosClient.patch(
    ENDPOINTS.promotions.offer(id),
    payload,
  )

  return unwrap<BookingOffer>(response)
}

export async function fetchOfferRedemptions(
  id: Id,
): Promise<BookingOfferRedemption[]> {
  const response = await axiosClient.get(
    ENDPOINTS.promotions.redemptions(id),
  )

  return unwrapList<BookingOfferRedemption>(
    response,
    'booking offer redemptions',
  )
}
