import axiosClient from '../api/axiosClient'
import { ENDPOINTS } from '../api/endpoints'
import type { Payment, PaymentMethod, PaymentStatus } from '../types/payment.types'

export interface BackendPaymentItem {
  id: number
  bookingId?: number | null
  gateway?: string | null
  gatewayOrderId?: string | null
  gatewayPaymentId?: string | null
  amount: number
  currency?: string | null
  status: string
  method?: string | null
  feeAmount?: number | null
  feeTaxAmount?: number | null
  feeSource?: string | null
  failureReason?: string | null
  paidAt?: string | null
  createdAt: string
}

export interface BackendPaymentPageResponse {
  content: BackendPaymentItem[]
  page: number
  size: number
  totalElements: number
  totalPages: number
  first: boolean
  last: boolean
}

function mapMethod(raw?: string | null): PaymentMethod {
  if (!raw) return 'UPI'
  const upper = raw.toUpperCase()
  if (upper.includes('UPI')) return 'UPI'
  if (upper.includes('CARD') || upper.includes('DEBIT') || upper.includes('CREDIT')) return 'Card'
  if (upper.includes('NET') || upper.includes('BANK')) return 'Net Banking'
  return 'Wallet'
}

function mapStatus(raw?: string | null): PaymentStatus {
  if (!raw) return 'Pending'
  const upper = raw.toUpperCase()
  if (upper === 'PAID' || upper === 'SUCCESS') return 'Success'
  if (upper === 'FAILED' || upper === 'CANCELLED') return 'Failed'
  return 'Pending'
}

export function mapBackendPayment(item: BackendPaymentItem): Payment {
  return {
    id: item.id,
    bookingId: item.bookingId ? `#${item.bookingId}` : 'N/A',
    customerName: item.bookingId ? `Booking #${item.bookingId}` : `Payment #${item.id}`,
    amount: Number(item.amount) || 0,
    paymentMethod: mapMethod(item.method),
    status: mapStatus(item.status),
    paymentDate: item.paidAt || item.createdAt || new Date().toISOString(),
    transactionId: item.gatewayPaymentId || item.gatewayOrderId || `TXN-${item.id}`,
  }
}

export interface GetPaymentsParams {
  page?: number
  size?: number
  status?: string
  bookingId?: number
  from?: string
  to?: string
}

export const getPayments = async (params?: GetPaymentsParams): Promise<Payment[]> => {
  const queryParams: Record<string, unknown> = {
    page: params?.page ?? 0,
    size: params?.size ?? 100,
  }
  if (params?.status && params.status !== 'All') queryParams.status = params.status
  if (params?.bookingId) queryParams.bookingId = params.bookingId
  if (params?.from) queryParams.from = params.from
  if (params?.to) queryParams.to = params.to

  const response = await axiosClient.get(ENDPOINTS.payments.list, { params: queryParams })
  const result = response.data

  // If backend returns PageResponse: { content: [...] }
  if (result && Array.isArray(result.content)) {
    return result.content.map(mapBackendPayment)
  }

  // If backend directly returns an array
  if (Array.isArray(result)) {
    return result.map(mapBackendPayment)
  }

  // If backend returns { data: [...] }
  if (Array.isArray(result?.data)) {
    return result.data.map(mapBackendPayment)
  }

  // If backend returns { payments: [...] }
  if (Array.isArray(result?.payments)) {
    return result.payments.map(mapBackendPayment)
  }

  return []
}
