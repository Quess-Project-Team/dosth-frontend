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

export interface CustomerFieldError {
  field: string
  message: string
}

export function getCustomerFieldErrors(error: unknown): Record<string, string> {
  const result: Record<string, string> = {}
  if (!axios.isAxiosError(error)) return result

  const data = error.response?.data as Record<string, unknown> | undefined
  if (!data || typeof data !== 'object') return result

  if (Array.isArray(data.fieldErrors)) {
    for (const item of data.fieldErrors) {
      if (
        item &&
        typeof item === 'object' &&
        typeof (item as CustomerFieldError).field === 'string' &&
        typeof (item as CustomerFieldError).message === 'string'
      ) {
        result[(item as CustomerFieldError).field] = (item as CustomerFieldError).message
      }
    }
  }
  return result
}

export function getCustomerErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status
    const data = error.response?.data as Record<string, unknown> | string | undefined
    const fieldErrors = getCustomerFieldErrors(error)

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
      const firstFieldMsg = Object.values(fieldErrors)[0]
      return firstFieldMsg || serverMessage || 'Invalid customer data provided.'
    }
    if (status === 401) {
      return 'Session expired. Please sign in again.'
    }
    if (status === 403) {
      return 'You do not have permission to manage customers.'
    }
    if (status === 404) {
      return serverMessage || 'Customer record not found.'
    }
    if (status === 409) {
      if (/phone/i.test(serverMessage)) {
        return 'This mobile number is already registered.'
      }
      return serverMessage || 'Conflict updating customer. Email or phone may already exist.'
    }
    if (status && status >= 500) {
      return 'Server error processing customer request. Please try again later.'
    }
    return serverMessage || 'Unable to complete customer action.'
  }

  return error instanceof Error ? error.message : 'An unexpected error occurred.'
}

export interface FetchCustomersParams {
  page?: number
  size?: number
  search?: string
  status?: string
  registeredFrom?: string
  registeredTo?: string
  sortBy?: string
  direction?: 'ASC' | 'DESC'
}

// ─── API068: GET /api/v1/admin/customers ──────────────────────────────────────
export async function fetchCustomers(params?: FetchCustomersParams): Promise<Customer[]> {
  const queryParams: Record<string, unknown> = {}
  if (params?.page !== undefined) queryParams.page = params.page
  if (params?.size !== undefined) queryParams.size = params.size
  if (params?.search && params.search.trim()) queryParams.search = params.search.trim()
  if (params?.status && params.status !== 'ALL') queryParams.status = params.status
  if (params?.registeredFrom) queryParams.registeredFrom = params.registeredFrom
  if (params?.registeredTo) queryParams.registeredTo = params.registeredTo
  if (params?.sortBy) queryParams.sortBy = params.sortBy
  if (params?.direction) queryParams.direction = params.direction

  const response = await axiosClient.get(ENDPOINTS.customers.list, { params: queryParams })
  return mapCustomersResponse(response.data)
}

// ─── API069: GET /api/v1/admin/customers/summary ──────────────────────────────
export async function fetchCustomerSummary(): Promise<CustomerSummary> {
  const response = await axiosClient.get(ENDPOINTS.customers.summary)
  return mapCustomerSummaryResponse(response.data)
}

// ─── API070: GET /api/v1/admin/customers/{id} ─────────────────────────────────
export async function fetchCustomer(id: string | number): Promise<Customer> {
  const response = await axiosClient.get(ENDPOINTS.customers.detail(id))
  return mapCustomerResponse(response.data)
}

// ─── API071: PATCH /api/v1/admin/customers/{id} ───────────────────────────────
export async function updateCustomer(
  id: string | number,
  payload: UpdateCustomerPayload,
): Promise<Customer> {
  const body: Record<string, string> = {}
  const nameVal = (payload.fullName ?? payload.full_name)?.trim()
  if (nameVal !== undefined) body.fullName = nameVal
  if (payload.email !== undefined) body.email = payload.email.trim().toLowerCase()
  if (payload.phone !== undefined) body.phone = payload.phone.trim()

  const response = await axiosClient.patch(ENDPOINTS.customers.update(id), body)
  return mapCustomerResponse(response.data)
}

// ─── API072: PATCH /api/v1/admin/customers/{id}/status ────────────────────────
export async function updateCustomerStatus(
  id: string | number,
  status: CustomerStatus,
): Promise<Customer> {
  const response = await axiosClient.patch(ENDPOINTS.customers.status(id), { status })
  return mapCustomerResponse(response.data)
}

// ─── API073: PATCH /api/v1/admin/customers/{id}/block ──────────────────────────
export async function blockCustomer(id: string | number): Promise<Customer> {
  const response = await axiosClient.patch(ENDPOINTS.customers.block(id))
  return mapCustomerResponse(response.data)
}

// ─── API074: PATCH /api/v1/admin/customers/{id}/unblock ────────────────────────
export async function unblockCustomer(id: string | number): Promise<Customer> {
  const response = await axiosClient.patch(ENDPOINTS.customers.unblock(id))
  return mapCustomerResponse(response.data)
}
