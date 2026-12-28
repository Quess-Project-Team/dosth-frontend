// import axios from 'axios'
// import axiosClient from '../api/axiosClient'
// import { ENDPOINTS } from '../api/endpoints'
// import type {
//   Customer,
//   CustomerStatus,
//   CustomerSummary,
//   UpdateCustomerPayload,
// } from '../types/customer.types'
// import {
//   mapCustomerResponse,
//   mapCustomersResponse,
//   mapCustomerSummaryResponse,
// } from './customerMapper'
// import {
//   getCustomerDuplicateField as identifyCustomerDuplicateField,
//   getCustomerDuplicateMessage,
//   getCustomerServerMessage,
// } from '../utils/customerError'

// export interface CustomerFieldError {
//   field: string
//   message: string
// }

// function getCustomerResponseData(error: unknown): Record<string, unknown> | undefined {
//   if (!axios.isAxiosError(error)) return undefined

//   const data = error.response?.data
//   return data && typeof data === 'object' && !Array.isArray(data)
//     ? (data as Record<string, unknown>)
//     : undefined
// }

// export function getCustomerFieldErrors(error: unknown): Record<string, string> {
//   const result: Record<string, string> = {}
//   const data = getCustomerResponseData(error)
//   if (!data || typeof data !== 'object') return result

//   if (Array.isArray(data.fieldErrors)) {
//     for (const item of data.fieldErrors) {
//       if (
//         item &&
//         typeof item === 'object' &&
//         typeof (item as CustomerFieldError).field === 'string' &&
//         typeof (item as CustomerFieldError).message === 'string'
//       ) {
//         result[(item as CustomerFieldError).field] = (item as CustomerFieldError).message
//       }
//     }
//   }
//   return result
// }

// export function getCustomerDuplicateField(error: unknown) {
//   if (!axios.isAxiosError(error)) return null
//   return identifyCustomerDuplicateField(error.response?.status, error.response?.data)
// }

// export function getCustomerErrorMessage(error: unknown): string {
//   if (axios.isAxiosError(error)) {
//     const status = error.response?.status
//     const data = error.response?.data as Record<string, unknown> | string | undefined
//     const fieldErrors = getCustomerFieldErrors(error)

//     let serverMessage = ''
//     if (typeof data === 'string') {
//       serverMessage = data
//     } else if (data && typeof data === 'object') {
//       serverMessage = getCustomerServerMessage(data)
//     }

//     const duplicateField = getCustomerDuplicateField(error)
//     if (duplicateField) return getCustomerDuplicateMessage(duplicateField)
//     if (status === 400) {
//       const firstFieldMsg = Object.values(fieldErrors)[0]
//       return firstFieldMsg || serverMessage || 'Invalid customer data provided.'
//     }
//     if (status === 401) {
//       return 'Session expired. Please sign in again.'
//     }
//     if (status === 403) {
//       return 'You do not have permission to manage customers.'
//     }
//     if (status === 404) {
//       return serverMessage || 'Customer record not found.'
//     }
//     if (status === 409) {
//       return serverMessage || 'Conflict updating customer. Email or phone may already exist.'
//     }
//     if (status && status >= 500) {
//       return 'Server error processing customer request. Please try again later.'
//     }
//     return serverMessage || 'Unable to complete customer action.'
//   }

//   return error instanceof Error ? error.message : 'An unexpected error occurred.'
// }

// export interface FetchCustomersParams {
//   page?: number
//   size?: number
//   search?: string
//   status?: string
//   registeredFrom?: string
//   registeredTo?: string
//   sortBy?: string
//   direction?: 'ASC' | 'DESC'
// }

// export interface CustomerPage {
//   customers: Customer[]
//   page: number
//   size: number
//   totalElements: number
//   totalPages: number
// }

// // ─── API068: GET /api/v1/admin/customers ──────────────────────────────────────
// export async function fetchCustomers(params?: FetchCustomersParams): Promise<Customer[]> {
//   const queryParams: Record<string, unknown> = {}
//   if (params?.page !== undefined) queryParams.page = params.page
//   if (params?.size !== undefined) queryParams.size = params.size
//   if (params?.search && params.search.trim()) queryParams.search = params.search.trim()
//   if (params?.status && params.status !== 'ALL') queryParams.status = params.status
//   if (params?.registeredFrom) queryParams.registeredFrom = params.registeredFrom
//   if (params?.registeredTo) queryParams.registeredTo = params.registeredTo
//   if (params?.sortBy) queryParams.sortBy = params.sortBy
//   if (params?.direction) queryParams.direction = params.direction

//   const response = await axiosClient.get(ENDPOINTS.customers.list, { params: queryParams })
//   return mapCustomersResponse(response.data)
// }

// export async function fetchCustomerPage(params?: FetchCustomersParams): Promise<CustomerPage> {
//   const page = params?.page ?? 0
//   const size = params?.size ?? 20
//   const queryParams: Record<string, unknown> = { page, size }
//   if (params?.search && params.search.trim()) queryParams.search = params.search.trim()
//   if (params?.status && params.status !== 'ALL') queryParams.status = params.status
//   if (params?.registeredFrom) queryParams.registeredFrom = params.registeredFrom
//   if (params?.registeredTo) queryParams.registeredTo = params.registeredTo
//   if (params?.sortBy) queryParams.sortBy = params.sortBy
//   if (params?.direction) queryParams.direction = params.direction

//   const response = await axiosClient.get<unknown>(ENDPOINTS.customers.list, {
//     params: queryParams,
//   })
//   const responseData = response.data
//   const pageData =
//     responseData &&
//     typeof responseData === 'object' &&
//     'data' in responseData &&
//     responseData.data &&
//     typeof responseData.data === 'object'
//       ? responseData.data
//       : responseData
//   const pageRecord =
//     pageData && typeof pageData === 'object' && !Array.isArray(pageData)
//       ? (pageData as Record<string, unknown>)
//       : {}
//   const customers = mapCustomersResponse(pageData)
//   const rawTotal = Number(pageRecord.totalElements ?? customers.length)
//   const rawPage = Number(pageRecord.number ?? pageRecord.page ?? pageRecord.currentPage ?? page)
//   const rawSize = Number(pageRecord.size ?? size)
//   const rawTotalPages = Number(pageRecord.totalPages)
//   const totalElements = Number.isFinite(rawTotal) && rawTotal >= 0 ? rawTotal : customers.length
//   const pageSize = Number.isFinite(rawSize) && rawSize > 0 ? rawSize : size

//   return {
//     customers,
//     page: Number.isFinite(rawPage) && rawPage >= 0 ? rawPage : page,
//     size: pageSize,
//     totalElements,
//     totalPages:
//       Number.isFinite(rawTotalPages) && rawTotalPages >= 0
//         ? rawTotalPages
//         : Math.ceil(totalElements / pageSize),
//   }
// }

// // ─── API069: GET /api/v1/admin/customers/summary ──────────────────────────────
// export async function fetchCustomerSummary(): Promise<CustomerSummary> {
//   const response = await axiosClient.get(ENDPOINTS.customers.summary)
//   return mapCustomerSummaryResponse(response.data)
// }

// // ─── API070: GET /api/v1/admin/customers/{id} ─────────────────────────────────
// export async function fetchCustomer(id: string | number): Promise<Customer> {
//   const response = await axiosClient.get(ENDPOINTS.customers.detail(id))
//   return mapCustomerResponse(response.data)
// }

// // ─── API071: PATCH /api/v1/admin/customers/{id} ───────────────────────────────
// export async function updateCustomer(
//   id: string | number,
//   payload: UpdateCustomerPayload,
// ): Promise<Customer> {
//   const body: Record<string, string> = {}
//   const nameVal = (payload.fullName ?? payload.full_name)?.trim()
//   if (nameVal !== undefined) body.fullName = nameVal
//   if (payload.email !== undefined) body.email = payload.email.trim().toLowerCase()
//   if (payload.phone !== undefined) body.phone = payload.phone.trim()

//   const response = await axiosClient.patch(ENDPOINTS.customers.update(id), body)
//   return mapCustomerResponse(response.data)
// }

// // ─── API072: PATCH /api/v1/admin/customers/{id}/status ────────────────────────
// export async function updateCustomerStatus(
//   id: string | number,
//   status: CustomerStatus,
// ): Promise<Customer> {
//   const response = await axiosClient.patch(ENDPOINTS.customers.status(id), { status })
//   return mapCustomerResponse(response.data)
// }

// // ─── API073: PATCH /api/v1/admin/customers/{id}/block ──────────────────────────
// export async function blockCustomer(id: string | number): Promise<Customer> {
//   const response = await axiosClient.patch(ENDPOINTS.customers.block(id))
//   return mapCustomerResponse(response.data)
// }

// // ─── API074: PATCH /api/v1/admin/customers/{id}/unblock ────────────────────────
// export async function unblockCustomer(id: string | number): Promise<Customer> {
//   const response = await axiosClient.patch(ENDPOINTS.customers.unblock(id))
//   return mapCustomerResponse(response.data)
// }


import axios from 'axios'
import axiosClient from '../api/axiosClient'
import { ENDPOINTS } from '../api/endpoints'
import type {
  Customer,
  CustomerStatus,
  CustomerSummary,
} from '../types/customer.types'
import {
  mapCustomerResponse,
  mapCustomersResponse,
  mapCustomerSummaryResponse,
} from './customerMapper'
import {
  getCustomerDuplicateField as identifyCustomerDuplicateField,
  getCustomerDuplicateMessage,
  getCustomerServerMessage,
} from '../utils/customerError'

export interface CustomerFieldError {
  field: string
  message: string
}

function getCustomerResponseData(
  error: unknown,
): Record<string, unknown> | undefined {
  if (!axios.isAxiosError(error)) return undefined

  const data = error.response?.data

  return data && typeof data === 'object' && !Array.isArray(data)
    ? (data as Record<string, unknown>)
    : undefined
}

export function getCustomerFieldErrors(
  error: unknown,
): Record<string, string> {
  const result: Record<string, string> = {}
  const data = getCustomerResponseData(error)

  if (!data || typeof data !== 'object') return result

  if (Array.isArray(data.fieldErrors)) {
    for (const item of data.fieldErrors) {
      if (
        item &&
        typeof item === 'object' &&
        typeof (item as CustomerFieldError).field === 'string' &&
        typeof (item as CustomerFieldError).message === 'string'
      ) {
        result[(item as CustomerFieldError).field] =
          (item as CustomerFieldError).message
      }
    }
  }

  return result
}

export function getCustomerDuplicateField(error: unknown) {
  if (!axios.isAxiosError(error)) return null

  return identifyCustomerDuplicateField(
    error.response?.status,
    error.response?.data,
  )
}

export function getCustomerErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status
    const data = error.response?.data as
      | Record<string, unknown>
      | string
      | undefined

    const fieldErrors = getCustomerFieldErrors(error)

    let serverMessage = ''

    if (typeof data === 'string') {
      serverMessage = data
    } else if (data && typeof data === 'object') {
      serverMessage = getCustomerServerMessage(data)
    }

    const duplicateField = getCustomerDuplicateField(error)

    if (duplicateField) {
      return getCustomerDuplicateMessage(duplicateField)
    }

    if (status === 400) {
      const firstFieldMsg = Object.values(fieldErrors)[0]

      return (
        firstFieldMsg ||
        serverMessage ||
        'Invalid customer data provided.'
      )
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
      return (
        serverMessage ||
        'Conflict updating customer. Email or phone may already exist.'
      )
    }

    if (status && status >= 500) {
      return 'Server error processing customer request. Please try again later.'
    }

    return serverMessage || 'Unable to complete customer action.'
  }

  return error instanceof Error
    ? error.message
    : 'An unexpected error occurred.'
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

export interface CustomerPage {
  customers: Customer[]
  page: number
  size: number
  totalElements: number
  totalPages: number
}

// GET /api/v1/admin/customers
export async function fetchCustomers(
  params?: FetchCustomersParams,
): Promise<Customer[]> {
  const queryParams: Record<string, unknown> = {}

  if (params?.page !== undefined) queryParams.page = params.page
  if (params?.size !== undefined) queryParams.size = params.size

  if (params?.search && params.search.trim()) {
    queryParams.search = params.search.trim()
  }

  if (params?.status && params.status !== 'ALL') {
    queryParams.status = params.status
  }

  if (params?.registeredFrom) {
    queryParams.registeredFrom = params.registeredFrom
  }

  if (params?.registeredTo) {
    queryParams.registeredTo = params.registeredTo
  }

  if (params?.sortBy) queryParams.sortBy = params.sortBy
  if (params?.direction) queryParams.direction = params.direction

  const response = await axiosClient.get(ENDPOINTS.customers.list, {
    params: queryParams,
  })

  return mapCustomersResponse(response.data)
}

export async function fetchCustomerPage(
  params?: FetchCustomersParams,
): Promise<CustomerPage> {
  const page = params?.page ?? 0
  const size = params?.size ?? 20

  const queryParams: Record<string, unknown> = { page, size }

  if (params?.search && params.search.trim()) {
    queryParams.search = params.search.trim()
  }

  if (params?.status && params.status !== 'ALL') {
    queryParams.status = params.status
  }

  if (params?.registeredFrom) {
    queryParams.registeredFrom = params.registeredFrom
  }

  if (params?.registeredTo) {
    queryParams.registeredTo = params.registeredTo
  }

  if (params?.sortBy) queryParams.sortBy = params.sortBy
  if (params?.direction) queryParams.direction = params.direction

  const response = await axiosClient.get<unknown>(
    ENDPOINTS.customers.list,
    { params: queryParams },
  )

  const responseData = response.data

  const pageData =
    responseData &&
    typeof responseData === 'object' &&
    'data' in responseData &&
    responseData.data &&
    typeof responseData.data === 'object'
      ? responseData.data
      : responseData

  const pageRecord =
    pageData &&
    typeof pageData === 'object' &&
    !Array.isArray(pageData)
      ? (pageData as Record<string, unknown>)
      : {}

  const customers = mapCustomersResponse(pageData)

  const rawTotal = Number(
    pageRecord.totalElements ?? customers.length,
  )

  const rawPage = Number(
    pageRecord.number ??
      pageRecord.page ??
      pageRecord.currentPage ??
      page,
  )

  const rawSize = Number(pageRecord.size ?? size)
  const rawTotalPages = Number(pageRecord.totalPages)

  const totalElements =
    Number.isFinite(rawTotal) && rawTotal >= 0
      ? rawTotal
      : customers.length

  const pageSize =
    Number.isFinite(rawSize) && rawSize > 0
      ? rawSize
      : size

  return {
    customers,
    page:
      Number.isFinite(rawPage) && rawPage >= 0
        ? rawPage
        : page,
    size: pageSize,
    totalElements,
    totalPages:
      Number.isFinite(rawTotalPages) && rawTotalPages >= 0
        ? rawTotalPages
        : Math.ceil(totalElements / pageSize),
  }
}

// GET /api/v1/admin/customers/summary
export async function fetchCustomerSummary(): Promise<CustomerSummary> {
  const response = await axiosClient.get(
    ENDPOINTS.customers.summary,
  )

  return mapCustomerSummaryResponse(response.data)
}

// GET /api/v1/admin/customers/{id}
export async function fetchCustomer(
  id: string | number,
): Promise<Customer> {
  const response = await axiosClient.get(
    ENDPOINTS.customers.detail(id),
  )

  return mapCustomerResponse(response.data)
}

// PATCH /api/v1/admin/customers/{id}/status
export async function updateCustomerStatus(
  id: string | number,
  status: CustomerStatus,
): Promise<Customer> {
  const response = await axiosClient.patch(
    ENDPOINTS.customers.status(id),
    { status },
  )

  return mapCustomerResponse(response.data)
}

// PATCH /api/v1/admin/customers/{id}/block
export async function blockCustomer(
  id: string | number,
): Promise<Customer> {
  const response = await axiosClient.patch(
    ENDPOINTS.customers.block(id),
  )

  return mapCustomerResponse(response.data)
}

// PATCH /api/v1/admin/customers/{id}/unblock
export async function unblockCustomer(
  id: string | number,
): Promise<Customer> {
  const response = await axiosClient.patch(
    ENDPOINTS.customers.unblock(id),
  )

  return mapCustomerResponse(response.data)
}
