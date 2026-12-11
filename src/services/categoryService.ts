import axiosClient from '../api/axiosClient'
import { ENDPOINTS } from '../api/endpoints'
import type { CategoryRate, ServiceCategory } from '../types/category.types'
import { getApiErrorMessage } from '../utils/apiError'

export interface BackendCategoryResponse {
  id: number
  name: string
  description?: string | null
  active: boolean
  hasRate: boolean
  createdAt: string
  updatedAt: string
  currentRate?: {
    hourlyRate: number
    minimumHours: number
    commissionPercent: number
    effectiveFrom?: string | null
  } | null
  helperCount?: number
  bookingCount?: number
}

export interface BackendCategoryPageResponse {
  content: BackendCategoryResponse[]
  page: number
  size: number
  totalElements: number
  totalPages: number
  first: boolean
  last: boolean
}

export function mapBackendCategoryToServiceCategory(cat: BackendCategoryResponse): ServiceCategory {
  const currentRate = cat.currentRate

  return {
    id: String(cat.id),
    name: cat.name,
    slug: cat.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    description: cat.description || '',
    iconName: 'Sparkles',
    active: cat.active,
    baseHourlyRate: currentRate?.hourlyRate ?? 0,
    minimumHours: currentRate?.minimumHours ?? 1,
    commissionPercent: currentRate?.commissionPercent ?? 15,
    popular: false,
    tasksCount: 0,
    activeHelpersCount: cat.helperCount ?? 0,
    totalBookings: cat.bookingCount ?? 0,
    tasks: [],
    createdAt: cat.createdAt,
    updatedAt: cat.updatedAt,
  }
}

export interface CategoryListParams {
  page?: number
  size?: number
  active?: 'all' | 'true' | 'false'
  q?: string
  sortBy?: string
  direction?: 'ASC' | 'DESC'
}

export async function fetchCategories(params?: CategoryListParams): Promise<ServiceCategory[]> {
  const queryParams: Record<string, unknown> = {
    page: params?.page ?? 0,
    size: params?.size ?? 100,
    active: params?.active ?? 'all',
  }
  if (params?.q) queryParams.q = params.q
  if (params?.sortBy) queryParams.sortBy = params.sortBy
  if (params?.direction) queryParams.direction = params.direction

  const response = await axiosClient.get<BackendCategoryPageResponse>(ENDPOINTS.categories.list, {
    params: queryParams,
  })

  const items = response.data?.content || []
  return items.map(mapBackendCategoryToServiceCategory)
}

export async function createCategory(payload: {
  name: string
  description?: string
  active?: boolean
  hourlyRate?: number
  minimumHours?: number
  commissionPercent?: number
}): Promise<ServiceCategory & { ratePublishError?: string }> {
  const response = await axiosClient.post<BackendCategoryResponse>(ENDPOINTS.categories.create, {
    name: payload.name.trim(),
    description: payload.description?.trim() || undefined,
    active: payload.active ?? true,
  })

  const created: ServiceCategory & { ratePublishError?: string } =
    mapBackendCategoryToServiceCategory(response.data)

  // If rate parameters provided, publish rate immediately
  if (payload.hourlyRate && payload.hourlyRate > 0) {
    try {
      await publishCategoryRate(created.id, {
        hourlyRate: payload.hourlyRate,
        minimumHours: payload.minimumHours ?? 1,
        commissionPercent: payload.commissionPercent ?? 15,
      })
      created.baseHourlyRate = payload.hourlyRate
      created.minimumHours = payload.minimumHours ?? 1
      created.commissionPercent = payload.commissionPercent ?? 15
    } catch (rateErr) {
      created.ratePublishError = getApiErrorMessage(rateErr, 'Could not save category pricing')
    }
  }

  return created
}

export async function updateCategory(
  id: string | number,
  payload: {
    name?: string
    description?: string
    active?: boolean
  },
): Promise<ServiceCategory> {
  const response = await axiosClient.patch<BackendCategoryResponse>(
    ENDPOINTS.categories.update(id),
    payload,
  )
  return mapBackendCategoryToServiceCategory(response.data)
}

export async function deleteCategory(id: string | number): Promise<void> {
  await axiosClient.delete(ENDPOINTS.categories.delete(id))
}

export async function publishCategoryRate(
  id: string | number,
  payload: {
    hourlyRate: number
    minimumHours: number
    commissionPercent: number
    effectiveFrom?: string
  },
): Promise<void> {
  await axiosClient.post(ENDPOINTS.categories.publishRate(id), {
    hourlyRate: payload.hourlyRate,
    minimumHours: payload.minimumHours,
    commissionPercent: payload.commissionPercent,
    effectiveFrom: payload.effectiveFrom,
  })
}

export async function getCategoryRates(id: string | number): Promise<CategoryRate[]> {
  const response = await axiosClient.get<CategoryRate[]>(ENDPOINTS.categories.rates(id))
  return response.data || []
}
