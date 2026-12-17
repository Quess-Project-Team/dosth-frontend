import axiosClient from '../api/axiosClient'
import { ENDPOINTS } from '../api/endpoints'

import type {
  PromotionBanner,
  CreatePromotionBannerPayload,
  UpdatePromotionBannerPayload,
} from '../types/promotion.types'

type Id = string | number

function unwrap<T>(response: unknown): T {
  if (response && typeof response === 'object' && 'data' in response) {
    const data = (response as { data: unknown }).data

    if (data && typeof data === 'object' && 'data' in data) {
      return (data as { data: T }).data
    }

    return data as T
  }

  return response as T
}

// Get all promotion banners
export async function fetchPromotionBanners(): Promise<PromotionBanner[]> {
  const response = await axiosClient.get(ENDPOINTS.promotions.banners)
  const data = unwrap<unknown>(response)

  if (Array.isArray(data)) {
    return data as PromotionBanner[]
  }

  if (data && typeof data === 'object') {
    const result = data as Record<string, unknown>

    if (Array.isArray(result.items)) {
      return result.items as PromotionBanner[]
    }

    if (Array.isArray(result.content)) {
      return result.content as PromotionBanner[]
    }

    if (Array.isArray(result.data)) {
      return result.data as PromotionBanner[]
    }
  }

  return []
}

// Get a single banner
export async function fetchPromotionBanner(id: Id): Promise<PromotionBanner> {
  const response = await axiosClient.get(ENDPOINTS.promotions.banner(id))

  return unwrap<PromotionBanner>(response)
}

// Create a banner
export async function createPromotionBanner(
  payload: CreatePromotionBannerPayload,
): Promise<PromotionBanner> {
  const response = await axiosClient.post(ENDPOINTS.promotions.banners, payload)

  return unwrap<PromotionBanner>(response)
}

// Update banner metadata
export async function updatePromotionBanner(
  id: Id,
  payload: UpdatePromotionBannerPayload,
): Promise<PromotionBanner> {
  const response = await axiosClient.patch(ENDPOINTS.promotions.banner(id), payload)

  return unwrap<PromotionBanner>(response)
}

// Upload banner image
export async function uploadPromotionBannerImage(id: Id, file: File): Promise<unknown> {
  const formData = new FormData()
  formData.append('file', file)

  const response = await axiosClient.post(ENDPOINTS.promotions.bannerImage(id), formData)

  return unwrap<unknown>(response)
}

// Remove banner image
export async function removePromotionBannerImage(id: Id): Promise<void> {
  await axiosClient.delete(ENDPOINTS.promotions.bannerImage(id))
}

// Preview banner image
export async function previewPromotionBannerImage(id: Id): Promise<Blob> {
  const response = await axiosClient.get(ENDPOINTS.promotions.bannerImage(id), {
    responseType: 'blob',
  })

  return response.data as Blob
}
