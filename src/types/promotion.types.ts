// export type PromotionPlacement = 'CUSTOMER_HOME' | 'HOME_SERVICES'

// export interface PromotionBanner {
//   id: string | number
//   title?: string
//   description?: string
//   subtitle?: string
//   targetUrl?: string
//   placement?: PromotionPlacement | string
//   active?: boolean
//   visible?: boolean
//   imageUrl?: string
//   createdAt?: string
//   updatedAt?: string
//   [key: string]: unknown
// }

// export interface CreatePromotionBannerPayload {
//   title: string
//   description: string
//   targetUrl: string
//   placement: PromotionPlacement
// }

// export interface UpdatePromotionBannerPayload {
//   title: string
//   description: string
//   targetUrl: string
//   active: boolean
// }

// export type PromotionPlacement = 'CUSTOMER_HOME' | 'HOME_SERVICES'

// export interface PromotionBanner {
//   id: string | number
//   title?: string
//   description?: string
//   subtitle?: string
//   targetUrl?: string
//   placement?: PromotionPlacement | string

//   active?: boolean
//   visible?: boolean

//   imageUrl?: string
//   image?: string

//   createdAt?: string
//   updatedAt?: string

//   // Optional policy information.
//   // Confirm these properties with the backend team.
//   visibilityPolicy?: string
//   startsAt?: string
//   endsAt?: string

//   [key: string]: unknown
// }

// export interface CreatePromotionBannerPayload {
//   title: string
//   description: string
//   targetUrl: string
//   placement: PromotionPlacement
// }

// export interface UpdatePromotionBannerPayload {
//   title: string
//   description: string
//   targetUrl: string
//   active: boolean
// }

export type PromotionPlacement = 'CUSTOMER_HOME' | 'HOME_SERVICES'

export interface PromotionBanner {
  id: string | number
  title?: string
  description?: string
  subtitle?: string
  targetUrl?: string
  placement?: PromotionPlacement | string

  active?: boolean
  visible?: boolean

  imageUrl?: string
  image?: string

  createdAt?: string
  updatedAt?: string

  // Keep these only if supported by the backend.
  visibilityPolicy?: string
  startsAt?: string
  endsAt?: string

  [key: string]: unknown
}

export interface CreatePromotionBannerPayload {
  title: string
  description: string
  targetUrl: string
  placement: PromotionPlacement
}

export interface UpdatePromotionBannerPayload {
  title: string
  description: string
  targetUrl: string
  active: boolean
}

export type OfferDiscountType = 'PERCENTAGE' | 'FIXED'

export interface BookingOffer {
  id: string | number
  title: string
  description?: string
  code: string
  discountType: OfferDiscountType
  discountValue: number
  minBookingAmount?: number
  maxDiscountAmount?: number
  startDate?: string
  endDate?: string
  usageLimit?: number
  active: boolean
  [key: string]: unknown
}

export interface CreateBookingOfferPayload {
  title: string
  description: string
  code: string
  discountType: OfferDiscountType
  discountValue: number
  minBookingAmount?: number
  maxDiscountAmount?: number
  startDate?: string
  endDate?: string
  usageLimit?: number
}

export type UpdateBookingOfferPayload = Partial<CreateBookingOfferPayload> & {
  active?: boolean
}

export interface BookingOfferRedemption {
  id: string | number
  [key: string]: unknown
}
