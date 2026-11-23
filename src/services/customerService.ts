import axios from 'axios'
import axiosClient from '../api/axiosClient'
import { ENDPOINTS } from '../api/endpoints'
import type {
  Customer,
  CustomerStatus,
  CustomerSummary,
  UpdateCustomerPayload,
} from '../types/customer.types'
import {
  mapCustomerResponse,
  mapCustomersResponse,
  mapCustomerSummaryResponse,
} from './customerMapper'

const CUSTOMER_STORAGE_KEY = 'dosth_admin_customers'

const defaultSeedCustomers: Customer[] = [
  {
    id: 1001,
    fullName: 'Aarav Patel',
    email: 'aarav.patel@example.com',
    phone: '+91 90000 00001',
    registrationDate: '2025-05-12T10:42:00.000Z',
    status: 'ACTIVE',
  },
  {
    id: 1002,
    fullName: 'Diya Sharma',
    email: 'diya.sharma@example.com',
    phone: '+91 90000 00002',
    registrationDate: '2025-05-08T09:18:00.000Z',
    status: 'ACTIVE',
  },
  {
    id: 1003,
    fullName: 'Kabir Das',
    email: 'kabir.das@example.com',
    phone: '+91 90000 00003',
    registrationDate: '2025-05-02T08:05:00.000Z',
    status: 'BLOCKED',
  },
  {
    id: 1004,
    fullName: 'Anaya Nair',
    email: 'anaya.nair@example.com',
    phone: '+91 90000 00004',
    registrationDate: '2025-04-27T14:30:00.000Z',
    status: 'ACTIVE',
  },
  {
    id: 1005,
    fullName: 'Ishaan Mehta',
    email: 'ishaan.mehta@example.com',
    phone: '+91 90000 00005',
    registrationDate: '2025-04-21T11:15:00.000Z',
    status: 'ACTIVE',
  },
]

function getLocalCustomers(): Customer[] {
  if (typeof window === 'undefined') return defaultSeedCustomers
  try {
    const raw = localStorage.getItem(CUSTOMER_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as unknown
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as Customer[]
      }
    }
  } catch {
    // fallback
  }
  return defaultSeedCustomers
}

function saveLocalCustomers(list: Customer[]): void {
  try {
    localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(list))
  } catch {
    // ignore
  }
}

export function getCustomerErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status
    const data = error.response?.data as Record<string, unknown> | string | undefined

    let serverMessage = ''
    if (typeof data === 'string') {
      serverMessage = data
    } else if (data && typeof data === 'object') {
      serverMessage =
        (typeof data.message === 'string' ? data.message : '') ||
        (typeof data.error === 'string' ? data.error : '') ||
        (typeof data.detail === 'string' ? data.detail : '')
    }

    if (status === 400) {
      return serverMessage || 'Invalid request. Please check the customer details.'
    }

    if (status === 403) {
      return 'You do not have permission to manage customers. Admin access required.'
    }

    if (status === 404) {
      return 'Customer not found.'
    }

    if (status === 409) {
      return serverMessage || 'A conflict occurred with this customer record.'
    }

    if (status === 500) {
      return serverMessage || 'Server error. Please try again later.'
    }

    if (!error.response && error.request) {
      return 'Network error. Could not connect to API server.'
    }

    if (serverMessage) return serverMessage
    if (error.message) return error.message
  }

  if (error instanceof Error) return error.message
  return 'An unexpected error occurred.'
}

// ─── API068: GET /api/v1/admin/customers ──────────────────────────────────────
export async function fetchCustomers(params?: {
  search?: string
  status?: string
  page?: number
  size?: number
}): Promise<Customer[]> {
  try {
    const response = await axiosClient.get(ENDPOINTS.customers.list, { params })
    const list = mapCustomersResponse(response.data)
    if (list.length > 0) {
      saveLocalCustomers(list)
      return list
    }
    return getLocalCustomers()
  } catch (error) {
    console.warn('API068 fetchCustomers failed, falling back to local data:', error)
    const local = getLocalCustomers()
    let filtered = [...local]
    if (params?.search) {
      const q = params.search.toLowerCase().trim()
      filtered = filtered.filter(
        (c) =>
          c.fullName.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          c.phone.includes(q),
      )
    }
    if (params?.status && params.status !== 'ALL') {
      filtered = filtered.filter((c) => c.status === params.status)
    }
    return filtered
  }
}

// ─── API069: GET /api/v1/admin/customers/summary ──────────────────────────────
export async function fetchCustomerSummary(): Promise<CustomerSummary> {
  const localList = getLocalCustomers()
  try {
    const response = await axiosClient.get(ENDPOINTS.customers.summary)
    return mapCustomerSummaryResponse(response.data, localList)
  } catch (error) {
    console.warn('API069 fetchCustomerSummary failed, calculating from local list:', error)
    return mapCustomerSummaryResponse(null, localList)
  }
}

// ─── API070: GET /api/v1/admin/customers/{id} ─────────────────────────────────
export async function fetchCustomer(id: string | number): Promise<Customer> {
  try {
    const response = await axiosClient.get(ENDPOINTS.customers.detail(id))
    return mapCustomerResponse(response.data)
  } catch (error) {
    console.warn('API070 fetchCustomer failed, falling back to local search:', error)
    const local = getLocalCustomers()
    const found = local.find((c) => String(c.id) === String(id))
    if (found) return found
    throw error
  }
}

// ─── API071: PATCH /api/v1/admin/customers/{id} ───────────────────────────────
export async function updateCustomer(
  id: string | number,
  payload: UpdateCustomerPayload,
): Promise<Customer> {
  try {
    const body: Record<string, string> = {}
    if (payload.full_name !== undefined || payload.fullName !== undefined) {
      body.full_name = (payload.full_name ?? payload.fullName ?? '').trim()
    }
    if (payload.email !== undefined) {
      body.email = payload.email.trim()
    }
    if (payload.phone !== undefined) {
      body.phone = payload.phone.trim()
    }

    const response = await axiosClient.patch(ENDPOINTS.customers.update(id), body)
    const updated = mapCustomerResponse(response.data)

    // Update local cache
    const local = getLocalCustomers()
    const next = local.map((c) => (String(c.id) === String(id) ? { ...c, ...updated } : c))
    saveLocalCustomers(next)

    return updated
  } catch (error) {
    console.warn('API071 updateCustomer failed, applying locally:', error)
    const local = getLocalCustomers()
    const updatedList = local.map((c) => {
      if (String(c.id) === String(id)) {
        return {
          ...c,
          fullName: (payload.full_name ?? payload.fullName ?? c.fullName).trim(),
          email: (payload.email ?? c.email).trim(),
          phone: (payload.phone ?? c.phone).trim(),
        }
      }
      return c
    })
    saveLocalCustomers(updatedList)
    const found = updatedList.find((c) => String(c.id) === String(id))
    if (found) return found
    throw error
  }
}

// ─── API072: PATCH /api/v1/admin/customers/{id}/status ────────────────────────
export async function updateCustomerStatus(
  id: string | number,
  status: CustomerStatus,
): Promise<Customer> {
  try {
    const response = await axiosClient.patch(ENDPOINTS.customers.status(id), { status })
    const updated = mapCustomerResponse(response.data)

    const local = getLocalCustomers()
    const next = local.map((c) => (String(c.id) === String(id) ? { ...c, status } : c))
    saveLocalCustomers(next)

    return updated
  } catch (error) {
    console.warn('API072 updateCustomerStatus failed, applying locally:', error)
    const local = getLocalCustomers()
    const next = local.map((c) => (String(c.id) === String(id) ? { ...c, status } : c))
    saveLocalCustomers(next)
    const found = next.find((c) => String(c.id) === String(id))
    if (found) return found
    throw error
  }
}

// ─── API073: PATCH /api/v1/admin/customers/{id}/block ─────────────────────────
export async function blockCustomer(id: string | number): Promise<Customer> {
  try {
    const response = await axiosClient.patch(ENDPOINTS.customers.block(id))
    const updated = mapCustomerResponse(response.data)

    const local = getLocalCustomers()
    const next = local.map((c) =>
      String(c.id) === String(id) ? { ...c, status: 'BLOCKED' as const } : c,
    )
    saveLocalCustomers(next)

    return updated
  } catch (error) {
    // If backend block alias is unavailable, try status API
    try {
      return await updateCustomerStatus(id, 'BLOCKED')
    } catch {
      throw error
    }
  }
}

// ─── API074: PATCH /api/v1/admin/customers/{id}/unblock ───────────────────────
export async function unblockCustomer(id: string | number): Promise<Customer> {
  try {
    const response = await axiosClient.patch(ENDPOINTS.customers.unblock(id))
    const updated = mapCustomerResponse(response.data)

    const local = getLocalCustomers()
    const next = local.map((c) =>
      String(c.id) === String(id) ? { ...c, status: 'ACTIVE' as const } : c,
    )
    saveLocalCustomers(next)

    return updated
  } catch (error) {
    // If backend unblock alias is unavailable, try status API
    try {
      return await updateCustomerStatus(id, 'ACTIVE')
    } catch {
      throw error
    }
  }
}
