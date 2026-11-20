import axiosClient from '../api/axiosClient'
import type { Payment } from '../types/payment.types'

export const getPayments = async (): Promise<Payment[]> => {
  const response = await axiosClient.get('/api/v1/admin/payments')

  // Read the response returned by the backend
  const result = response.data

  // If backend directly returns an array
  if (Array.isArray(result)) {
    return result as Payment[]
  }

  // If backend returns { data: [...] }
  if (Array.isArray(result?.data)) {
    return result.data as Payment[]
  }

  // If backend returns { payments: [...] }
  if (Array.isArray(result?.payments)) {
    return result.payments as Payment[]
  }

  // If backend returns { data: { payments: [...] } }
  if (Array.isArray(result?.data?.payments)) {
    return result.data.payments as Payment[]
  }

  throw new Error('Unexpected payment API response format')
}
