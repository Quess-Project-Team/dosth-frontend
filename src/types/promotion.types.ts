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
  createdAt?: string
  updatedAt?: string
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
