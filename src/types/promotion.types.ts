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

//   // Keep these only if supported by the backend.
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

// export type OfferDiscountType = 'PERCENTAGE' | 'FIXED'

// export interface BookingOffer {
//   id: string | number
//   title: string
//   description?: string
//   code: string
//   discountType: OfferDiscountType
//   discountValue: number
//   minBookingAmount?: number
//   maxDiscountAmount?: number
//   startDate?: string
//   endDate?: string
//   usageLimit?: number
//   active: boolean
//   [key: string]: unknown
// }

// export interface CreateBookingOfferPayload {
//   title: string
//   description: string
//   code: string
//   discountType: OfferDiscountType
//   discountValue: number
//   minBookingAmount?: number
//   maxDiscountAmount?: number
//   startDate?: string
//   endDate?: string
//   usageLimit?: number
// }

// export type UpdateBookingOfferPayload = Partial<CreateBookingOfferPayload> & {
//   active?: boolean
// }

// export interface BookingOfferRedemption {
//   id: string | number
//   [key: string]: unknown
// }

// export type PromotionPlacement =
//   | 'CUSTOMER_HOME'
//   | 'SERVICE_DETAILS'
//   | 'BOOKING'

// export type PromotionActionType =
//   | 'NONE'
//   | 'CATEGORY'
//   | 'SERVICE'
//   | 'OFFER'

// export interface PromotionAction {
//   type: PromotionActionType
//   [key: string]: unknown
// }

// export interface PromotionBanner {
//   id: string | number
//   title?: string
//   description?: string
//   subtitle?: string

//   placement?: PromotionPlacement | string
//   action?: PromotionAction

//   active?: boolean
//   visible?: boolean

//   imageUrl?: string
//   image?: string
//   imageObjectKey?: string
//   imageAltText?: string

//   startsAt?: string | null
//   endsAt?: string | null
//   displayOrder?: number

//   expectedVersion?: number
//   version?: number

//   createdAt?: string
//   updatedAt?: string

//   [key: string]: unknown
// }

// export interface CreatePromotionBannerPayload {
//   title: string
//   description: string
//   placement: PromotionPlacement
//   action: PromotionAction
// }

// export interface UpdatePromotionBannerPayload {
//   title: string
//   description: string
//   placement: PromotionPlacement
//   action: PromotionAction
//   active: boolean
//   expectedVersion: number
// }

// export type OfferDiscountType = 'PERCENTAGE' | 'FIXED'

// /**
//  * Booking offer response model.
//  *
//  * The legacy fields remain optional for displaying older records.
//  * New offer request structures should be aligned with the exact
//  * backend DTO before creating or updating offers.
//  */
// export interface BookingOffer {
//   id: string | number
//   title: string
//   description?: string

//   code?: string
//   discountType?: OfferDiscountType
//   discountValue?: number

//   minBookingAmount?: number
//   maxDiscountAmount?: number
//   startDate?: string
//   endDate?: string
//   usageLimit?: number

//   active: boolean

//   expectedVersion?: number
//   version?: number

//   [key: string]: unknown
// }

// /**
//  * Kept for compatibility with the existing BookingOffers component.
//  * The exact new nested offer payload is not assumed here.
//  */
// export interface CreateBookingOfferPayload {
//   [key: string]: unknown
// }

// export interface UpdateBookingOfferPayload {
//   [key: string]: unknown
// }

// export interface BookingOfferRedemption {
//   id: string | number
//   [key: string]: unknown
// }

// -----------------------------------------------------------------------------
// Booking Offers - WEB-03
// -----------------------------------------------------------------------------



export type OfferDiscountType =
  | 'PERCENTAGE'
  | 'FIXED_AMOUNT'

// -----------------------------------------------------------------------------
// Promotion placement
// -----------------------------------------------------------------------------

export type PromotionPlacement =
  | 'CUSTOMER_HOME'
  | 'SERVICE_DETAILS'
  | 'BOOKING'

// -----------------------------------------------------------------------------
// Promotion action
// -----------------------------------------------------------------------------

export type PromotionActionType =
  | 'NONE'
  | 'CATEGORY'
  | 'SERVICE'
  | 'OFFER'

export interface PromotionAction {
  type: PromotionActionType
  [key: string]: unknown
}

// -----------------------------------------------------------------------------
// Promotion banner
// -----------------------------------------------------------------------------

export interface PromotionBanner {
  id: string | number

  title: string

  description?: string

  subtitle?: string

  placement: PromotionPlacement

  action?: PromotionAction

  image?: string | null

  imageUrl?: string | null

  imageObjectKey?: string | null

  imageMediaType?: string | null

  imageAltText?: string

  active: boolean

  displayOrder?: number

  startsAt?: string | null

  endsAt?: string | null

  expectedVersion?: number

  version?: number

  createdAt?: string

  updatedAt?: string

  [key: string]: unknown
}

// -----------------------------------------------------------------------------
// Create promotion banner
// -----------------------------------------------------------------------------

export interface CreatePromotionBannerPayload {
  title: string

  description: string

  placement: PromotionPlacement

  action: PromotionAction

  displayOrder?: number

  startsAt?: string | null

  endsAt?: string | null

  imageAltText?: string
}

// -----------------------------------------------------------------------------
// Update promotion banner
// -----------------------------------------------------------------------------

export interface UpdatePromotionBannerPayload
  extends CreatePromotionBannerPayload {
  active: boolean

  expectedVersion: number
}

// -----------------------------------------------------------------------------
// Booking offer nested objects
// -----------------------------------------------------------------------------

export type BookingOfferDiscount = Record<
  string,
  unknown
>

export type BookingOfferEligibilityRules = Record<
  string,
  unknown
>

export type BookingOfferFinancialPolicy = Record<
  string,
  unknown
>

// -----------------------------------------------------------------------------
// Booking offer
// -----------------------------------------------------------------------------

export interface BookingOffer {
  id: string | number

  title: string

  description?: string

  terms?: string

  active: boolean

  displayOrder?: number

  currency?: string

  discount?: BookingOfferDiscount

  eligibilityRules?: BookingOfferEligibilityRules

  financialPolicy?: BookingOfferFinancialPolicy

  startsAt?: string | null

  endsAt?: string | null

  globalLimit?: number | null

  perCustomerLimit?: number | null

  expectedVersion?: number

  version?: number

  createdAt?: string

  updatedAt?: string

  [key: string]: unknown
}

// -----------------------------------------------------------------------------
// Create booking offer
// -----------------------------------------------------------------------------

export interface CreateBookingOfferPayload {
  title: string

  description: string

  terms: string

  active: boolean

  displayOrder: number

  currency: string

  discount: BookingOfferDiscount

  eligibilityRules: BookingOfferEligibilityRules

  financialPolicy: BookingOfferFinancialPolicy

  startsAt: string | null

  endsAt: string | null

  globalLimit: number | null

  perCustomerLimit: number | null
}

// -----------------------------------------------------------------------------
// Update booking offer
// -----------------------------------------------------------------------------

export interface UpdateBookingOfferPayload
  extends CreateBookingOfferPayload {
  expectedVersion: number
}

// -----------------------------------------------------------------------------
// Booking offer redemptions
// -----------------------------------------------------------------------------

export interface BookingOfferRedemption {
  id: string | number

  [key: string]: unknown
}
