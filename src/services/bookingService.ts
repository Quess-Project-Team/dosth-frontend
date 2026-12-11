import axiosClient from '../api/axiosClient'
import { ENDPOINTS } from '../api/endpoints'
import type { Booking, BookingStatus } from '../types/booking.types'
import { getCalendarDateFromTimestamp } from '../utils/calendarDate'

export interface BackendBookingListItem {
  id: number
  status: string
  bookingType: string
  category?: { id: number; name: string } | null
  customer?: { id: number; fullName: string } | null
  helper?: { id: number; fullName: string } | null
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
    status: string
    bookingType: string
    category?: { id: number; name: string } | null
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
    actor?: { userId: number; role: string } | null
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

export function mapBackendStatusToBookingStatus(backendStatus: string): BookingStatus {
  const upper = (backendStatus || '').toUpperCase()
  if (upper === 'COMPLETED') return 'Completed'
  if (upper === 'CANCELLED' || upper === 'REJECTED') return 'Rejected'
  if (upper === 'ACCEPTED' || upper === 'CONFIRMED' || upper === 'IN_PROGRESS') return 'Approved'
  return 'Pending'
}

export function mapBackendListItemToBooking(item: BackendBookingListItem): Booking {
  const bookingDateSource = item.scheduledAt || item.createdAt
  const dateObj = new Date(bookingDateSource)
  const isValidDate = !isNaN(dateObj.getTime())
  const sourceDate = getCalendarDateFromTimestamp(bookingDateSource)

  const bookingDate = sourceDate
    ? sourceDate
    : isValidDate
      ? dateObj.toISOString().slice(0, 10)
      : new Date().toISOString().slice(0, 10)

  const bookingTime = isValidDate
    ? dateObj.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })
    : '10:00 AM'

  let paymentStatus: 'Paid' | 'Pending' | 'Refunded' = 'Pending'
  const pStatus = (item.paymentStatus || '').toUpperCase()
  if (pStatus === 'PAID' || pStatus === 'SUCCESS') paymentStatus = 'Paid'
  else if (pStatus === 'REFUNDED') paymentStatus = 'Refunded'

  return {
    id: String(item.id),
    categoryId: item.category ? String(item.category.id) : undefined,
    customerName: item.customer?.fullName || 'Anonymous Customer',
    helperName: item.helper?.fullName || 'Not Assigned',
    service: item.category?.name || 'General Help',
    bookingDate,
    bookingTime,
    amount: item.finalAmount ?? item.estimateAmount ?? 0,
    status: mapBackendStatusToBookingStatus(item.status),
    customerPhone: '—',
    helperPhone: '—',
    address: 'Customer Address',
    paymentStatus,
  }
}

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

export async function getBookings(params?: BookingQueryParams): Promise<{
  bookings: Booking[]
  totalElements: number
  totalPages: number
}> {
  const queryParams: Record<string, unknown> = {
    page: params?.page ?? 0,
    size: params?.size ?? 50,
  }

  if (params?.status && params.status.length > 0) queryParams.status = params.status
  if (params?.bookingType) queryParams.bookingType = params.bookingType
  if (params?.categoryId) queryParams.categoryId = params.categoryId
  if (params?.customerId) queryParams.customerId = params.customerId
  if (params?.helperId) queryParams.helperId = params.helperId
  if (params?.createdFrom) queryParams.createdFrom = params.createdFrom
  if (params?.createdTo) queryParams.createdTo = params.createdTo
  if (params?.q) queryParams.q = params.q
  if (params?.sortBy) queryParams.sortBy = params.sortBy
  if (params?.direction) queryParams.direction = params.direction

  const response = await axiosClient.get<BackendBookingPageResponse>(ENDPOINTS.bookings.list, {
    params: queryParams,
  })

  const rawList = response.data?.content || []
  return {
    bookings: rawList.map(mapBackendListItemToBooking),
    totalElements: response.data?.totalElements ?? rawList.length,
    totalPages: response.data?.totalPages ?? 1,
  }
}

export async function getBookingDetail(id: string | number): Promise<BackendBookingDetailResponse> {
  const response = await axiosClient.get<BackendBookingDetailResponse>(
    ENDPOINTS.bookings.detail(id),
  )
  return response.data
}
