// export type BookingStatus = 'Pending' | 'Approved' | 'Rejected' | 'Completed'

// export interface Booking {
//   id: string
//   categoryId?: string
//   customerName: string
//   helperName: string
//   service: string
//   bookingDate: string
//   bookingTime: string
//   amount: number
//   status: BookingStatus
//   customerPhone: string
//   helperPhone: string
//   address: string
//   paymentStatus: 'Paid' | 'Pending' | 'Refunded'
// }

export type BookingStatus = 'Pending' | 'Approved' | 'Rejected' | 'Completed' | 'Unknown'

export type BookingPaymentStatus = 'Paid' | 'Pending' | 'Refunded' | 'Failed' | 'Unknown'

export interface Booking {
  id: string
  categoryId?: string
  customerName: string
  helperName: string
  service: string
  bookingDate: string
  bookingTime: string
  amount: number
  status: BookingStatus
  customerPhone: string
  helperPhone: string
  address: string
  paymentStatus: BookingPaymentStatus
}
