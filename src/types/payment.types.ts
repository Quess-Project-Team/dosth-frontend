export type PaymentStatus = 'Success' | 'Pending' | 'Failed'

export type PaymentMethod = 'UPI' | 'Card' | 'Net Banking' | 'Wallet'

export interface Payment {
  id: number
  bookingId: string
  customerName: string
  amount: number
  paymentMethod: PaymentMethod
  status: PaymentStatus
  paymentDate: string
  transactionId: string
}
