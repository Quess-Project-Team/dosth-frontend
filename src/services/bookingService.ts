// import axiosClient from '../api/axiosClient'
// import { ENDPOINTS } from '../api/endpoints'
// import type { Booking, BookingStatus } from '../types/booking.types'
// import { getCalendarDateFromTimestamp } from '../utils/calendarDate'

// export interface BackendBookingListItem {
//   id: number
//   status: string
//   bookingType: string
//   category?: { id: number; name: string } | null
//   customer?: { id: number; fullName: string } | null
//   helper?: { id: number; fullName: string } | null
//   scheduledAt?: string | null
//   createdAt: string
//   estimateAmount?: number | null
//   finalAmount?: number | null
//   paymentStatus?: string | null
//   hasOpenDispute?: boolean
// }

// export interface BackendBookingPageResponse {
//   content: BackendBookingListItem[]
//   page: number
//   size: number
//   totalElements: number
//   totalPages: number
//   first: boolean
//   last: boolean
// }

// export interface BackendBookingDetailResponse {
//   booking: {
//     id: number
//     status: string
//     bookingType: string
//     category?: { id: number; name: string } | null
//     addressText?: string | null
//     scheduledAt?: string | null
//     estimatedHours?: number | null
//     hourlyRateSnapshot?: number | null
//     minimumHoursSnapshot?: number | null
//     commissionPercentSnapshot?: number | null
//     estimateAmount?: number | null
//     assignedAt?: string | null
//     createdAt: string
//     updatedAt: string
//   }
//   customer: {
//     id: number
//     fullName: string
//     maskedPhone?: string | null
//   }
//   helper?: {
//     id: number
//     fullName: string
//     maskedPhone?: string | null
//     approvalStatus?: string | null
//   } | null
//   timeline?: Array<{
//     id: number
//     eventType: string
//     occurredAt: string
//     actor?: { userId: number; role: string } | null
//   }>
//   bill?: {
//     actualMinutes?: number | null
//     billableMinutes?: number | null
//     subtotalAmount?: number | null
//     commissionAmount?: number | null
//     totalAmount?: number | null
//   } | null
//   payments?: Array<{
//     id: number
//     status: string
//     amount: number
//     currency: string
//     provider: string
//     paidAt?: string | null
//     failureReason?: string | null
//   }>
// }

// export function mapBackendStatusToBookingStatus(backendStatus: string): BookingStatus {
//   const upper = (backendStatus || '').toUpperCase()
//   if (upper === 'COMPLETED') return 'Completed'
//   if (upper === 'CANCELLED' || upper === 'REJECTED') return 'Rejected'
//   if (upper === 'ACCEPTED' || upper === 'CONFIRMED' || upper === 'IN_PROGRESS') return 'Approved'
//   return 'Pending'
// }

// export function mapBackendListItemToBooking(item: BackendBookingListItem): Booking {
//   const bookingDateSource = item.scheduledAt || item.createdAt
//   const dateObj = new Date(bookingDateSource)
//   const isValidDate = !isNaN(dateObj.getTime())
//   const sourceDate = getCalendarDateFromTimestamp(bookingDateSource)

//   const bookingDate = sourceDate
//     ? sourceDate
//     : isValidDate
//       ? dateObj.toISOString().slice(0, 10)
//       : new Date().toISOString().slice(0, 10)

//   const bookingTime = isValidDate
//     ? dateObj.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })
//     : '10:00 AM'

//   let paymentStatus: 'Paid' | 'Pending' | 'Refunded' = 'Pending'
//   const pStatus = (item.paymentStatus || '').toUpperCase()
//   if (pStatus === 'PAID' || pStatus === 'SUCCESS') paymentStatus = 'Paid'
//   else if (pStatus === 'REFUNDED') paymentStatus = 'Refunded'

//   return {
//     id: String(item.id),
//     categoryId: item.category ? String(item.category.id) : undefined,
//     customerName: item.customer?.fullName || 'Anonymous Customer',
//     helperName: item.helper?.fullName || 'Not Assigned',
//     service: item.category?.name || 'General Help',
//     bookingDate,
//     bookingTime,
//     amount: item.finalAmount ?? item.estimateAmount ?? 0,
//     status: mapBackendStatusToBookingStatus(item.status),
//     customerPhone: '—',
//     helperPhone: '—',
//     address: 'Customer Address',
//     paymentStatus,
//   }
// }

// export interface BookingQueryParams {
//   page?: number
//   size?: number
//   status?: string[]
//   bookingType?: string
//   categoryId?: number
//   customerId?: number
//   helperId?: number
//   createdFrom?: string
//   createdTo?: string
//   q?: string
//   sortBy?: string
//   direction?: 'ASC' | 'DESC'
// }

// export async function getBookings(params?: BookingQueryParams): Promise<{
//   bookings: Booking[]
//   totalElements: number
//   totalPages: number
// }> {
//   const queryParams: Record<string, unknown> = {
//     page: params?.page ?? 0,
//     size: params?.size ?? 50,
//   }

//   if (params?.status && params.status.length > 0) queryParams.status = params.status
//   if (params?.bookingType) queryParams.bookingType = params.bookingType
//   if (params?.categoryId) queryParams.categoryId = params.categoryId
//   if (params?.customerId) queryParams.customerId = params.customerId
//   if (params?.helperId) queryParams.helperId = params.helperId
//   if (params?.createdFrom) queryParams.createdFrom = params.createdFrom
//   if (params?.createdTo) queryParams.createdTo = params.createdTo
//   if (params?.q) queryParams.q = params.q
//   if (params?.sortBy) queryParams.sortBy = params.sortBy
//   if (params?.direction) queryParams.direction = params.direction

//   const response = await axiosClient.get<BackendBookingPageResponse>(ENDPOINTS.bookings.list, {
//     params: queryParams,
//   })

//   const rawList = response.data?.content || []
//   return {
//     bookings: rawList.map(mapBackendListItemToBooking),
//     totalElements: response.data?.totalElements ?? rawList.length,
//     totalPages: response.data?.totalPages ?? 1,
//   }
// }

// export async function getBookingDetail(id: string | number): Promise<BackendBookingDetailResponse> {
//   const response = await axiosClient.get<BackendBookingDetailResponse>(
//     ENDPOINTS.bookings.detail(id),
//   )
//   return response.data
// }

import axiosClient from '../api/axiosClient'
import { ENDPOINTS } from '../api/endpoints'

import type { Booking, BookingStatus, BookingPaymentStatus } from '../types/booking.types'

import { getCalendarDateFromTimestamp } from '../utils/calendarDate'

// ======================================================
// BACKEND RESPONSE TYPES
// ======================================================

export interface BackendBookingListItem {
  id: number
  status: string
  bookingType: string

  category?: {
    id: number
    name: string
  } | null

  customer?: {
    id: number
    fullName: string
  } | null

  helper?: {
    id: number
    fullName: string
  } | null

  scheduledAt?: string | null
  createdAt: string

  estimateAmount?: number | null
  finalAmount?: number | null
  paymentStatus?: string | null
  hasOpenDispute?: boolean
}

export interface BackendBookingPageResponse {
  content: BackendBookingListItem[]
  page: number
  size: number
  totalElements: number
  totalPages: number
  first: boolean
  last: boolean
}
export interface BackendBookingDetailResponse {
  booking: {
    id: number
    generation?: number
    status: string
    bookingType: string

    category?: {
      id: number
      name: string
    } | null

    addressText?: string | null
    scheduledAt?: string | null
    estimatedHours?: number | null
    hourlyRateSnapshot?: number | null
    minimumHoursSnapshot?: number | null
    commissionPercentSnapshot?: number | null
    estimateAmount?: number | null
    assignedAt?: string | null
    createdAt: string
    updatedAt: string
  }

  customer: {
    id: number
    fullName: string
    maskedPhone?: string | null
  }

  helper?: {
    id: number
    fullName: string
    maskedPhone?: string | null
    approvalStatus?: string | null
  } | null

  timeline?: Array<{
    id: number
    eventType: string
    occurredAt: string

    actor?: {
      userId: number
      role: string
    } | null
  }>

  bill?: {
    actualMinutes?: number | null
    billableMinutes?: number | null
    subtotalAmount?: number | null
    commissionAmount?: number | null
    totalAmount?: number | null
  } | null

  payments?: Array<{
    id: number
    status: string
    amount: number
    currency: string
    provider: string
    paidAt?: string | null
    failureReason?: string | null
  }>
}

// ======================================================
// BOOKING STATUS MAPPING
// ======================================================

export function mapBackendStatusToBookingStatus(backendStatus?: string | null): BookingStatus {
  const status = (backendStatus ?? '').trim().toUpperCase()

  switch (status) {
    case 'COMPLETED':
      return 'Completed'

    case 'CANCELLED':
    case 'CANCELED':
    case 'REJECTED':
      return 'Rejected'

    case 'ACCEPTED':
    case 'CONFIRMED':
    case 'IN_PROGRESS':
      return 'Approved'

    case 'PENDING':
    case 'CREATED':
      return 'Pending'

    default:
      return 'Unknown'
  }
}

// ======================================================
// PAYMENT STATUS MAPPING
// ======================================================

export function mapBackendPaymentStatus(backendStatus?: string | null): BookingPaymentStatus {
  const status = (backendStatus ?? '').trim().toUpperCase()

  switch (status) {
    case 'PAID':
    case 'SUCCESS':
    case 'SUCCEEDED':
      return 'Paid'

    case 'PENDING':
    case 'PROCESSING':
    case 'INITIATED':
      return 'Pending'

    case 'REFUNDED':
      return 'Refunded'

    case 'FAILED':
    case 'FAILURE':
      return 'Failed'

    default:
      return 'Unknown'
  }
}

// ======================================================
// DATE HELPERS
// ======================================================

function isValidDate(value?: string | null): boolean {
  if (!value || !value.trim()) {
    return false
  }

  return !Number.isNaN(new Date(value).getTime())
}

function getBookingDate(value?: string | null): string {
  if (!isValidDate(value)) {
    return ''
  }

  try {
    return getCalendarDateFromTimestamp(value!) || ''
  } catch {
    return ''
  }
}

function getBookingTime(value?: string | null): string {
  if (!isValidDate(value)) {
    return ''
  }

  try {
    return new Date(value!).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    })
  } catch {
    return ''
  }
}

// ======================================================
// MAP BACKEND BOOKING TO FRONTEND BOOKING
// ======================================================

export function mapBackendListItemToBooking(item: BackendBookingListItem): Booking {
  const scheduledAt = item.scheduledAt

  const bookingDate = getBookingDate(scheduledAt)
  const bookingTime = getBookingTime(scheduledAt)

  return {
    id: String(item.id),

    categoryId: item.category ? String(item.category.id) : undefined,

    customerName: item.customer?.fullName?.trim() || '—',

    helperName: item.helper?.fullName?.trim() || 'Not Assigned',

    service: item.category?.name?.trim() || '—',

    bookingDate,
    bookingTime,

    amount: item.finalAmount ?? item.estimateAmount ?? 0,

    status: mapBackendStatusToBookingStatus(item.status),

    customerPhone: '—',
    helperPhone: '—',
    address: '—',

    paymentStatus: mapBackendPaymentStatus(item.paymentStatus),
  }
}

// ======================================================
// BOOKING QUERY PARAMETERS
// ======================================================

export interface BookingQueryParams {
  page?: number
  size?: number
  status?: string[]
  bookingType?: string
  categoryId?: number
  customerId?: number
  helperId?: number
  createdFrom?: string
  createdTo?: string
  q?: string
  sortBy?: string
  direction?: 'ASC' | 'DESC'
}

// ======================================================
// BOOKING LIST RESPONSE
// ======================================================

export interface BookingListResult {
  bookings: Booking[]
  totalElements: number
  totalPages: number
  page: number
  size: number
  first: boolean
  last: boolean
}

// ======================================================
// GET BOOKINGS
// GET /api/v1/admin/bookings
// ======================================================

export async function getBookings(params?: BookingQueryParams): Promise<BookingListResult> {
  const requestedPage = params?.page ?? 0
  const requestedSize = params?.size ?? 50

  const queryParams: Record<string, unknown> = {
    page: Number.isFinite(requestedPage) ? Math.max(0, Math.floor(requestedPage)) : 0,

    size: Number.isFinite(requestedSize) ? Math.max(1, Math.floor(requestedSize)) : 50,
  }

  if (params?.status?.length) {
    queryParams.status = params.status
  }

  if (params?.bookingType) {
    queryParams.bookingType = params.bookingType
  }

  if (params?.categoryId !== undefined) {
    queryParams.categoryId = params.categoryId
  }

  if (params?.customerId !== undefined) {
    queryParams.customerId = params.customerId
  }

  if (params?.helperId !== undefined) {
    queryParams.helperId = params.helperId
  }

  if (params?.createdFrom) {
    queryParams.createdFrom = params.createdFrom
  }

  if (params?.createdTo) {
    queryParams.createdTo = params.createdTo
  }

  if (params?.q?.trim()) {
    queryParams.q = params.q.trim()
  }

  if (params?.sortBy) {
    queryParams.sortBy = params.sortBy
  }

  if (params?.direction) {
    queryParams.direction = params.direction
  }

  const response = await axiosClient.get<BackendBookingPageResponse>(ENDPOINTS.bookings.list, {
    params: queryParams,
  })

  const data = response.data

  const rawList = Array.isArray(data?.content) ? data.content : []

  const page = Number(data?.page ?? queryParams.page)
  const size = Number(data?.size ?? queryParams.size)

  return {
    bookings: rawList.map(mapBackendListItemToBooking),

    totalElements: data?.totalElements ?? rawList.length,

    totalPages: data?.totalPages ?? (rawList.length > 0 ? 1 : 0),

    page: Number.isFinite(page) ? page : 0,

    size: Number.isFinite(size) ? size : 50,

    first: data?.first ?? true,

    last: data?.last ?? true,
  }
}

// ======================================================
// GET BOOKING DETAILS
// GET /api/v1/admin/bookings/{id}
// ======================================================

export async function getBookingDetail(id: string | number): Promise<BackendBookingDetailResponse> {
  const bookingId = String(id).trim()

  if (!bookingId || !/^\d+$/.test(bookingId)) {
    throw new Error('A valid booking ID is required.')
  }

  const response = await axiosClient.get<BackendBookingDetailResponse>(
    ENDPOINTS.bookings.detail(bookingId),
  )

  if (!response.data?.booking || !response.data?.customer) {
    throw new Error('Booking details were not found in the server response.')
  }

  return response.data
}

// export type CancellationWaiverReason =
//   | 'PLATFORM_FAILURE'
//   | 'HELPER_UNAVAILABLE'

// export interface CancellationWaiverRequest {
//   expected_generation: number

//   reason: CancellationWaiverReason
//   justification: string
// }

// export interface CancellationWaiverResponse {
//   status: 'VERIFIED'
// }

// export const createCancellationWaiver = (
//   id: string | number,
//   payload: CancellationWaiverRequest,
// ) =>
//   axiosClient.post<CancellationWaiverResponse>(
//     ENDPOINTS.bookings.cancellationWaiver(id),
//     payload,
//   )

// export interface CancellationWaiverRequest {
//   expected_generation: number
//   reason: CancellationWaiverReason
//   justification: string
// }

// export const createCancellationWaiver = (
//   id: string | number,
//   payload: CancellationWaiverRequest,
// ) =>
//   axiosClient.post(
//     ENDPOINTS.bookings.cancellationWaiver(id),
//     payload,
//   )

export type CancellationWaiverReason = 'PLATFORM_FAILURE' | 'HELPER_UNAVAILABLE'

export interface CancellationWaiverRequest {
  expected_generation: number
  reason: CancellationWaiverReason
  justification: string
}

export interface CancellationWaiverResponse {
  status: 'VERIFIED'
}

export const createCancellationWaiver = (id: string | number, payload: CancellationWaiverRequest) =>
  axiosClient.post<CancellationWaiverResponse>(ENDPOINTS.bookings.cancellationWaiver(id), payload)
