export type CustomerStatus = 'ACTIVE' | 'BLOCKED'

export interface Customer {
  id: number | string
  fullName: string
  email: string
  phone: string
  registrationDate: string
  status: CustomerStatus
}

export interface CustomerSummary {
  totalCustomers: number
  activeCustomers: number
  blockedCustomers: number
}

export interface UpdateCustomerPayload {
  full_name?: string
  fullName?: string
  email?: string
  phone?: string
}

export interface CustomerStatusPayload {
  status: CustomerStatus
}

export interface Booking {
  bookingId: number
  serviceName: string
  bookingDate: string
  amount: number
  status: string
}

export interface CustomerResponse {
  content: Customer[]
  totalElements: number
  totalPages: number
  number: number
}
