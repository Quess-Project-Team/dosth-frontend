import { Smartphone, CreditCard, Landmark, Wallet, Eye } from 'lucide-react'

import type { Payment } from '../../types/payment.types'
import PaymentStatusBadge from './PaymentStatusBadge'

interface Props {
  payments: Payment[]
  onView: (payment: Payment) => void
}

// Function to display the correct icon for each payment method
const getPaymentMethodIcon = (method: string) => {
  switch (method.toLowerCase().trim()) {
    case 'upi':
      return <Smartphone size={20} className="text-green-600" />

    case 'card':
      return <CreditCard size={20} className="text-blue-600" />

    case 'net banking':
      return <Landmark size={20} className="text-indigo-600" />

    case 'wallet':
      return <Wallet size={20} className="text-blue-600" />

    default:
      return <CreditCard size={20} className="text-gray-500" />
  }
}

const PaymentTable = ({ payments, onView }: Props) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Table Heading */}
      <div className="p-5 border-b flex items-center gap-3">
        {/* <CreditCard className="text-blue-700" size={24} /> */}
        <CreditCard className="text-primary" size={24} />

        <h2 className="text-xl font-bold text-gray-800">Payments List</h2>
      </div>

      {/* Payment Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left whitespace-nowrap">
          {/* Table Header */}
          <thead className="bg-gray-50 text-gray-700">
            <tr>
              <th className="px-4 py-4">#</th>
              <th className="px-4 py-4">Booking ID</th>
              <th className="px-4 py-4">Customer Name</th>
              <th className="px-4 py-4">Amount</th>
              <th className="px-4 py-4">Payment Method</th>
              <th className="px-4 py-4">Status</th>
              <th className="px-4 py-4">Payment Date</th>
              <th className="px-4 py-4">Transaction ID</th>
              <th className="px-4 py-4">Actions</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-gray-100">
            {payments.length === 0 ? (
              <tr>
                <td colSpan={9} className="text-center py-10 text-gray-500">
                  No payment records found.
                </td>
              </tr>
            ) : (
              payments.map((payment, index) => (
                <tr key={payment.id} className="hover:bg-blue-50/50 transition-colors">
                  {/* Serial Number */}
                  <td className="px-4 py-4">{index + 1}</td>

                  {/* Booking ID */}
                  {/* <td className="px-4 py-4 font-medium text-blue-700">{payment.bookingId}</td> */}
                  <td className="px-4 py-4 font-medium text-primary">{payment.bookingId}</td>

                  {/* Customer Name */}
                  <td className="px-4 py-4 font-medium">{payment.customerName}</td>

                  {/* Amount */}
                  <td className="px-4 py-4 font-semibold">
                    ₹{payment.amount.toLocaleString('en-IN')}
                  </td>

                  {/* Payment Method with Icon */}
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      {getPaymentMethodIcon(payment.paymentMethod)}

                      <span className="text-gray-700 font-medium">{payment.paymentMethod}</span>
                    </div>
                  </td>

                  {/* Payment Status */}
                  <td className="px-4 py-4">
                    <PaymentStatusBadge status={payment.status} />
                  </td>

                  {/* Payment Date */}
                  <td className="px-4 py-4 text-gray-600">
                    {new Date(payment.paymentDate).toLocaleString('en-IN', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </td>

                  {/* Transaction ID */}
                  <td className="px-4 py-4 text-gray-600">{payment.transactionId}</td>

                  {/* View Action */}
                  <td className="px-4 py-4">
                    <button
                      onClick={() => onView(payment)}
                      // className="inline-flex items-center gap-1 border border-blue-300 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition"
                      className="inline-flex items-center gap-1 border border-[var(--primary-color)] text-primary px-4 py-2 rounded-lg hover:bg-primary hover:text-white transition"
                    >
                      <Eye size={15} />
                      View
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
export default PaymentTable
