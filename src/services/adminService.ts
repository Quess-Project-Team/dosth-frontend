import axiosClient from '../api/axiosClient'
import { ENDPOINTS } from '../api/endpoints'
import type {
  AdminAccount,
  AdminPage,
  AdminStatus,
  CreateAdminRequest,
  CreateAdminResponse,
} from '../types/admin.types'

export function extractTemporaryPassword(value: unknown): string {
  if (!value || typeof value !== 'object') return ''

  const record = value as Record<string, unknown>
  return typeof record.temporaryPassword === 'string' ? record.temporaryPassword : ''
}

function isAdminAccount(value: unknown): value is AdminAccount {
  if (typeof value !== 'object' || value === null) return false
  const admin = value as Partial<AdminAccount>
  return (
    (typeof admin.userId === 'number' || typeof admin.userId === 'string') &&
    typeof admin.username === 'string' &&
    (admin.status === 'ACTIVE' || admin.status === 'DEACTIVATED') &&
    typeof admin.mustChangePassword === 'boolean' &&
    typeof admin.totpEnabled === 'boolean' &&
    typeof admin.createdAt === 'string' &&
    typeof admin.isCurrent === 'boolean'
  )
}

function parseAdminPage(data: unknown, page: number, size: number): AdminPage {
  if (Array.isArray(data)) {
    if (!data.every(isAdminAccount)) {
      throw new Error('The admin listing response did not match the expected admin item fields.')
    }
    return {
      items: data,
      page,
      size,
      totalElements: data.length,
      totalPages: data.length === 0 ? 0 : 1,
    }
  }

  if (typeof data !== 'object' || data === null) {
    throw new Error('The admin listing response was not a valid page.')
  }

  const response = data as Record<string, unknown>
  const candidates = [response.items, response.content, response.admins]
  const items = candidates.find(Array.isArray)
  if (!items || !items.every(isAdminAccount)) {
    throw new Error('The admin listing response did not contain valid admin items.')
  }
  const adminItems = items as AdminAccount[]

  return {
    items: adminItems,
    page:
      typeof response.page === 'number'
        ? response.page
        : typeof response.number === 'number'
          ? response.number
          : page,
    size: typeof response.size === 'number' ? response.size : size,
    totalElements:
      typeof response.totalElements === 'number' ? response.totalElements : adminItems.length,
    totalPages:
      typeof response.totalPages === 'number' ? response.totalPages : adminItems.length ? 1 : 0,
  }
}

export async function listAdmins(options: {
  page: number
  size: number
  q: string
  status: 'ALL' | AdminStatus
  includeDeleted?: boolean
}): Promise<AdminPage> {
  const page = Math.max(0, options.page)
  const size = Math.min(100, Math.max(1, options.size))
  const response = await axiosClient.get<unknown>(ENDPOINTS.admins.list, {
    params: {
      page,
      size,
      q: options.q.trim() || undefined,
      status: options.status === 'ALL' ? undefined : options.status,
      includeDeleted: options.includeDeleted || undefined,
    },
  })
  return parseAdminPage(response.data, page, size)
}

export async function createAdmin(request: CreateAdminRequest): Promise<CreateAdminResponse> {
  const response = await axiosClient.post<CreateAdminResponse>(ENDPOINTS.admins.create, request, {
    headers: { 'Cache-Control': 'no-store' },
  })
  return response.data
}

export async function deactivateAdmin(userId: number | string): Promise<void> {
  await axiosClient.patch(ENDPOINTS.admins.deactivate(userId))
}

export async function reactivateAdmin(userId: number | string): Promise<void> {
  await axiosClient.patch(ENDPOINTS.admins.reactivate(userId))
}

export async function deleteAdmin(userId: number | string): Promise<void> {
  await axiosClient.delete(ENDPOINTS.admins.delete(userId))
}

export async function resetAdminPassword(userId: number | string): Promise<{
  userId: number | string
  username: string
  temporaryPassword: string
  mustChangePassword: true
}> {
  const response = await axiosClient.post<{
    userId: number | string
    username: string
    temporaryPassword: string
    mustChangePassword: true
  }>(ENDPOINTS.admins.resetPassword(userId), undefined, {
    headers: { 'Cache-Control': 'no-store' },
  })
  return response.data
}
