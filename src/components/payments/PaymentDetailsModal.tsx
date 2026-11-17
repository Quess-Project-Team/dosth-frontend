import { X, Receipt } from 'lucide-react'
import type { Payment } from '../../types/payment.types'
import PaymentStatusBadge from './PaymentStatusBadge'

interface Props {
  payment: Payment | null
  onClose: () => void
}

const PaymentDetailsModal = ({ payment, onClose }: Props) => {
  if (!payment) return null

  const details = [
    ['Booking ID', payment.bookingId],
    ['Customer Name', payment.customerName],
    ['Amount', `₹${payment.amount.toLocaleString('en-IN')}`],
    ['Payment Method', payment.paymentMethod],
    ['Transaction ID', payment.transactionId],
    ['Payment Date', new Date(payment.paymentDate).toLocaleString('en-IN')],
  ]

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-xl shadow-xl">
        <div className="flex justify-between items-center p-5 border-b">
          <div className="flex items-center gap-2">
            <Receipt className="text-blue-600" size={23} />

            <h2 className="text-xl font-bold text-gray-800">Payment Details</h2>
          </div>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-600"
            aria-label="Close payment details"
          >
            <X size={22} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="bg-blue-50 rounded-lg p-5 text-center">
            <p className="text-gray-500 text-sm">Payment Amount</p>

            <h2 className="text-3xl font-bold text-blue-700 mt-1">
              ₹{payment.amount.toLocaleString('en-IN')}
            </h2>

            <div className="mt-3">
              <PaymentStatusBadge status={payment.status} />
            </div>
          </div>

          {details.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 border-b pb-3">
              <span className="text-gray-500 text-sm">{label}</span>

              <span className="font-medium text-gray-800 text-sm text-right break-all">
                {value}
              </span>
            </div>
          ))}
        </div>

        <div className="p-5 border-t flex justify-end">
          <button
            onClick={onClose}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

export default PaymentDetailsModal
