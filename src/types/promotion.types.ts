// // -----------------------------------------------------------------------------
// // Booking Offers - WEB-03
// // -----------------------------------------------------------------------------

// export type OfferDiscountType = 'PERCENTAGE' | 'FIXED_AMOUNT'

// // -----------------------------------------------------------------------------
// // Promotion placement
// // -----------------------------------------------------------------------------

// export type PromotionPlacement = 'CUSTOMER_HOME' | 'SERVICE_DETAILS' | 'BOOKING'

// // -----------------------------------------------------------------------------
// // Promotion action
// // -----------------------------------------------------------------------------

// export type PromotionActionType = 'NONE' | 'CATEGORY' | 'SERVICE' | 'OFFER'

// export interface PromotionAction {
//   type: PromotionActionType
//   [key: string]: unknown
// }

// // -----------------------------------------------------------------------------
// // Promotion banner
// // -----------------------------------------------------------------------------

// export interface PromotionBanner {
//   id: string | number

//   title: string

//   description?: string

//   subtitle?: string

//   placement: PromotionPlacement

//   action?: PromotionAction

//   image?: string | null

//   imageUrl?: string | null

//   imageObjectKey?: string | null

//   imageMediaType?: string | null

//   imageAltText?: string

//   active: boolean

//   displayOrder?: number

//   startsAt?: string | null

//   endsAt?: string | null

//   expectedVersion?: number

//   version?: number

//   createdAt?: string

//   updatedAt?: string

//   [key: string]: unknown
// }

// // -----------------------------------------------------------------------------
// // Create promotion banner
// // -----------------------------------------------------------------------------

// export interface CreatePromotionBannerPayload {
//   title: string

//   description: string

//   placement: PromotionPlacement

//   action: PromotionAction

//   displayOrder?: number

//   startsAt?: string | null

//   endsAt?: string | null

//   imageAltText?: string
// }

// // -----------------------------------------------------------------------------
// // Update promotion banner
// // -----------------------------------------------------------------------------

// export interface UpdatePromotionBannerPayload extends CreatePromotionBannerPayload {
//   active: boolean

//   expectedVersion: number
// }

// // -----------------------------------------------------------------------------
// // Booking offer nested objects
// // -----------------------------------------------------------------------------

// export type BookingOfferDiscount = Record<string, unknown>

// export type BookingOfferEligibilityRules = Record<string, unknown>

// export type BookingOfferFinancialPolicy = Record<string, unknown>

// // -----------------------------------------------------------------------------
// // Booking offer
// // -----------------------------------------------------------------------------

// export interface BookingOffer {
//   id: string | number

//   title: string

//   description?: string

//   terms?: string

//   active: boolean

//   displayOrder?: number

//   currency?: string

//   discount?: BookingOfferDiscount

//   eligibilityRules?: BookingOfferEligibilityRules

//   financialPolicy?: BookingOfferFinancialPolicy

//   startsAt?: string | null

//   endsAt?: string | null

//   globalLimit?: number | null

//   perCustomerLimit?: number | null

//   expectedVersion?: number

//   version?: number

//   createdAt?: string

//   updatedAt?: string

//   [key: string]: unknown
// }

// // -----------------------------------------------------------------------------
// // Create booking offer
// // -----------------------------------------------------------------------------

// export interface CreateBookingOfferPayload {
//   title: string

//   description: string

//   terms: string

//   active: boolean

//   displayOrder: number

//   currency: string

//   discount: BookingOfferDiscount

//   eligibilityRules: BookingOfferEligibilityRules

//   financialPolicy: BookingOfferFinancialPolicy

//   startsAt: string | null

//   endsAt: string | null

//   globalLimit: number | null

//   perCustomerLimit: number | null
// }

// // -----------------------------------------------------------------------------
// // Update booking offer
// // -----------------------------------------------------------------------------

// export interface UpdateBookingOfferPayload extends CreateBookingOfferPayload {
//   expectedVersion: number
// }

// // -----------------------------------------------------------------------------
// // Booking offer redemptions
// // -----------------------------------------------------------------------------

// export interface BookingOfferRedemption {
//   id: string | number

//   [key: string]: unknown
// }

// -----------------------------------------------------------------------------
// Promotion placements and actions
// -----------------------------------------------------------------------------

// export type PromotionPlacement = 'CUSTOMER_HOME' | 'SERVICE_DETAILS' | 'BOOKING'

// export type PromotionActionType = 'NONE' | 'CATEGORY' | 'SERVICE' | 'OFFER'

// export type OfferDiscountType = 'PERCENTAGE' | 'FIXED_AMOUNT'

// export interface PromotionPage<T> {
//   content: T[]
//   page: number
//   size: number
//   totalElements: number
//   totalPages: number
// }

// export interface PromotionListParams {
//   page?: number
//   size?: number
//   search?: string
//   active?: boolean
//   placement?: string
//   discountType?: string
// }

// export type PromotionAction =
//   | { type: 'NONE' }
//   | { type: 'CATEGORY'; categoryId: number }
//   | { type: 'SERVICE'; categoryId: number; taskId: number }
//   | { type: 'OFFER'; offerId: string }

// // -----------------------------------------------------------------------------
// // Promotion banner
// // -----------------------------------------------------------------------------

// export interface PromotionBanner {
//   id: string | number

//   title: string

//   description?: string

//   subtitle?: string

//   placement: PromotionPlacement

//   action?: PromotionAction

//   image?: string | null

//   imageUrl?: string | null

//   imageObjectKey?: string | null

//   imageMediaType?: string | null

//   accessibilityLabel?: string

//   active: boolean

//   displayOrder?: number

//   startsAt?: string | null

//   endsAt?: string | null

//   expectedVersion?: number

//   version?: number

//   createdAt?: string

//   updatedAt?: string

//   [key: string]: unknown
// }

// // -----------------------------------------------------------------------------
// // Create promotion banner
// // -----------------------------------------------------------------------------

// export interface CreatePromotionBannerPayload {
//   title: string

//   description: string

//   placement: PromotionPlacement

//   action: PromotionAction

//   active: boolean

//   displayOrder?: number

//   startsAt?: string | null

//   endsAt?: string | null

//   accessibilityLabel?: string
// }

// // -----------------------------------------------------------------------------
// // Update promotion banner
// // -----------------------------------------------------------------------------

// export interface UpdatePromotionBannerPayload extends CreatePromotionBannerPayload {
//   active: boolean

//   expectedVersion: number
// }

// // -----------------------------------------------------------------------------
// // Booking offer nested objects
// // -----------------------------------------------------------------------------

// export type BookingOfferDiscount =
//   | { type: 'PERCENTAGE'; percentage: number; maximumDiscountMinor?: number }
//   | { type: 'FIXED_AMOUNT'; amountMinor: number; currency: string }

// export interface BookingOfferEligibilityRules {
//   categoryIds?: number[]
//   taskIds?: number[]
//   pricingModels?: Array<'HOURLY' | 'FIXED' | 'QUANTITY' | 'PACKAGE'>
//   packageIds?: string[]
//   bookingModes?: Array<'INSTANT' | 'SCHEDULED'>
//   minimumDurationHours?: number
//   maximumDurationHours?: number
//   minimumQuantity?: number
//   maximumQuantity?: number
// }

// export type BookingOfferFinancialPolicy = Record<string, never>

// export interface BookingOffer {
//   id: string | number
//   title: string
//   description?: string
//   terms?: string[]
//   active: boolean
//   displayOrder?: number
//   currency?: string
//   minimumSubtotalMinor?: number
//   discount?: BookingOfferDiscount
//   eligibilityRules?: BookingOfferEligibilityRules
//   financialPolicy?: BookingOfferFinancialPolicy
//   startsAt?: string | null
//   endsAt?: string | null
//   globalLimit?: number | null
//   perCustomerLimit?: number | null
//   expectedVersion?: number
//   version?: number
//   createdAt?: string
//   updatedAt?: string
//   [key: string]: unknown
// }

// export interface CreateBookingOfferPayload {
//   title: string
//   description: string
//   terms: string[]
//   active: boolean
//   displayOrder: number
//   currency: string
//   minimumSubtotalMinor: number
//   discount: BookingOfferDiscount
//   eligibilityRules: BookingOfferEligibilityRules
//   financialPolicy: BookingOfferFinancialPolicy
//   startsAt: string | null
//   endsAt: string | null
//   globalLimit: number | null
//   perCustomerLimit: number | null
// }

// export interface UpdateBookingOfferPayload extends CreateBookingOfferPayload {
//   expectedVersion: number
// }

// // -----------------------------------------------------------------------------
// // Booking offer redemptions
// // -----------------------------------------------------------------------------

// export interface BookingOfferRedemption {
//   id: string | number

//   [key: string]: unknown
// }

export type PromotionPlacement = 'CUSTOMER_HOME' | 'SERVICE_DETAILS' | 'BOOKING'

export type PromotionActionType = 'NONE' | 'CATEGORY' | 'SERVICE' | 'OFFER'

export type OfferDiscountType = 'PERCENTAGE' | 'FIXED_AMOUNT'

// -----------------------------------------------------------------------------
// Pagination
// -----------------------------------------------------------------------------

export interface PromotionPage<T> {
  content: T[]
  page: number
  size: number
  totalElements: number
  totalPages: number
}

export interface PromotionListParams {
  page?: number
  size?: number
  search?: string
  active?: boolean
  placement?: string
  discountType?: string
}

// -----------------------------------------------------------------------------
// Promotion actions
// -----------------------------------------------------------------------------

export type PromotionAction =
  | { type: 'NONE' }
  | { type: 'CATEGORY'; categoryId: number }
  | {
      type: 'SERVICE'
      categoryId: number
      taskId: number
    }
  | {
      type: 'OFFER'
      offerId: string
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

  accessibilityLabel?: string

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
  active: boolean

  displayOrder?: number
  startsAt?: string | null
  endsAt?: string | null
  accessibilityLabel?: string
}

// -----------------------------------------------------------------------------
// Update promotion banner
// -----------------------------------------------------------------------------

export interface UpdatePromotionBannerPayload extends CreatePromotionBannerPayload {
  expectedVersion: number
}

// -----------------------------------------------------------------------------
// Booking offer discount
// -----------------------------------------------------------------------------

export type BookingOfferDiscount =
  | {
      type: 'PERCENTAGE'
      percentage: number
      maximumDiscountMinor?: number
    }
  | {
      type: 'FIXED_AMOUNT'
      amountMinor: number
      currency: string
    }

// -----------------------------------------------------------------------------
// Booking offer eligibility
// -----------------------------------------------------------------------------

export interface BookingOfferEligibilityRules {
  categoryIds?: number[]
  taskIds?: number[]

  pricingModels?: Array<'HOURLY' | 'FIXED' | 'QUANTITY' | 'PACKAGE'>

  packageIds?: string[]

  bookingModes?: Array<'INSTANT' | 'SCHEDULED'>

  minimumDurationHours?: number
  maximumDurationHours?: number

  minimumQuantity?: number
  maximumQuantity?: number
}

// -----------------------------------------------------------------------------
// Booking offer
// -----------------------------------------------------------------------------

export interface BookingOffer {
  id: string | number
  title: string
  description?: string
  terms?: string[]

  active: boolean
  displayOrder?: number

  currency?: string
  minimumSubtotalMinor?: number

  discount?: BookingOfferDiscount

  eligibilityRules?: BookingOfferEligibilityRules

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
  terms: string[]

  active: boolean
  displayOrder: number

  currency: string
  minimumSubtotalMinor: number

  discount: BookingOfferDiscount

  eligibilityRules: BookingOfferEligibilityRules

  startsAt: string | null
  endsAt: string | null

  globalLimit: number | null
  perCustomerLimit: number | null
}

// -----------------------------------------------------------------------------
// Update booking offer
// -----------------------------------------------------------------------------

export interface UpdateBookingOfferPayload extends CreateBookingOfferPayload {
  expectedVersion: number
}

// -----------------------------------------------------------------------------
// Booking offer redemptions
// -----------------------------------------------------------------------------

export interface BookingOfferRedemption {
  id: string | number

  [key: string]: unknown
}
