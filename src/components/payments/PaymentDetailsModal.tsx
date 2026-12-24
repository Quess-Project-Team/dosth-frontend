// import { X, Receipt } from 'lucide-react'
// import type { Payment } from '../../types/payment.types'
// import PaymentStatusBadge from './PaymentStatusBadge'

// interface Props {
//   payment: Payment | null
//   onClose: () => void
// }

// const PaymentDetailsModal = ({ payment, onClose }: Props) => {
//   if (!payment) return null

//   const details = [
//     ['Booking ID', payment.bookingId],
//     ['Customer Name', payment.customerName],
//     ['Amount', `₹${payment.amount.toLocaleString('en-IN')}`],
//     ['Payment Method', payment.paymentMethod],
//     ['Transaction ID', payment.transactionId],
//     ['Payment Date', new Date(payment.paymentDate).toLocaleString('en-IN')],
//   ]

//   return (
//     <div className="fixed inset-0 z-50 bg-black/50 dark:bg-black/70 flex items-center justify-center p-4">
//       {/* Modal Container */}
//       <div className="bg-white dark:bg-slate-800 w-full max-w-lg rounded-xl shadow-xl border border-gray-200 dark:border-slate-700">
//         {/* Modal Header */}
//         <div className="flex justify-between items-center p-5 border-b border-gray-200 dark:border-slate-700">
//           <div className="flex items-center gap-2">
//             <Receipt className="text-primary" size={23} />

//             <h2 className="text-xl font-bold text-gray-800 dark:text-white">Payment Details</h2>
//           </div>

//           <button
//             onClick={onClose}
//             className="text-gray-500 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 transition-colors"
//             aria-label="Close payment details"
//           >
//             <X size={22} />
//           </button>
//         </div>

//         {/* Modal Body */}
//         <div className="p-6 space-y-4">
//           {/* Payment Amount Card */}
//           <div className="bg-primary-soft dark:bg-slate-900 border border-[var(--primary-color)] rounded-lg p-5 text-center">
//             <p className="text-gray-500 dark:text-gray-400 text-sm">Payment Amount</p>

//             <h2 className="text-3xl font-bold text-primary mt-1">
//               ₹{payment.amount.toLocaleString('en-IN')}
//             </h2>

//             <div className="mt-3">
//               <PaymentStatusBadge status={payment.status} />
//             </div>
//           </div>

//           {/* Payment Information */}
//           {details.map(([label, value]) => (
//             <div
//               key={label}
//               className="flex justify-between gap-4 border-b border-gray-200 dark:border-slate-600 pb-3"
//             >
//               <span className="text-gray-500 dark:text-gray-400 text-sm">{label}</span>

//               <span className="font-medium text-gray-800 dark:text-gray-100 text-sm text-right break-all">
//                 {value}
//               </span>
//             </div>
//           ))}
//         </div>

//         {/* Modal Footer */}
//         <div className="p-5 border-t border-gray-200 dark:border-slate-700 flex justify-end">
//           <button
//             onClick={onClose}
//             className="btn-primary text-white px-5 py-2 rounded-lg transition-colors"
//           >
//             Close
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default PaymentDetailsModal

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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-sm p-4">
      {/* Modal Container */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="payment-details-title"
        className="
          w-full max-w-lg max-h-[90vh] overflow-y-auto
          rounded-2xl border border-[#E2EAF5]
          bg-white shadow-2xl
          dark:border-[#34445E] dark:bg-[#202D43]
        "
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#E8EDF5] p-5 dark:border-[#34445E]">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft">
              <Receipt size={21} className="text-primary" />
            </div>

            <div>
              <h2
                id="payment-details-title"
                className="text-lg font-bold text-[#172B4D] dark:text-white"
              >
                Payment Details
              </h2>
              <p className="text-xs text-[#8492A6] dark:text-slate-400">
                View transaction information
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close payment details"
            className="
              flex h-9 w-9 items-center justify-center rounded-lg
              text-[#64748B] transition-colors
              hover:bg-red-50 hover:text-red-600
              dark:text-slate-300 dark:hover:bg-red-950/40 dark:hover:text-red-300
            "
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="space-y-5 p-5 sm:p-6">
          {/* Payment Amount Card */}
          <div
            className="
              rounded-xl border border-[var(--primary-color)]
              bg-primary-soft p-5 text-center
              dark:bg-[#17243A]
            "
          >
            <p className="text-sm font-medium text-[#64748B] dark:text-slate-400">Payment Amount</p>

            <h3 className="mt-2 text-3xl font-bold tracking-tight text-primary">
              ₹{payment.amount.toLocaleString('en-IN')}
            </h3>

            <div className="mt-4">
              <PaymentStatusBadge status={payment.status} />
            </div>
          </div>

          {/* Payment Information */}
          <div className="space-y-0">
            <h3 className="mb-3 text-sm font-semibold text-[#344563] dark:text-slate-200">
              Transaction Information
            </h3>

            {details.map(([label, value]) => (
              <div
                key={label}
                className="
                  flex items-start justify-between gap-4
                  border-b border-[#E8EDF5] py-3 last:border-b-0
                  dark:border-[#34445E]
                "
              >
                <span className="shrink-0 text-sm text-[#8492A6] dark:text-slate-400">{label}</span>

                <span className="break-all text-right text-sm font-medium text-[#263B59] dark:text-slate-100">
                  {String(value)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex justify-end border-t border-[#E8EDF5] p-5 dark:border-[#34445E]">
          <button
            type="button"
            onClick={onClose}
            style={{ backgroundColor: 'var(--primary-color)' }}
            className="
              rounded-lg px-6 py-2.5 text-sm font-semibold text-white
              shadow-sm transition-all duration-200
              hover:opacity-90 active:scale-[0.98]
              focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]
              focus:ring-offset-2 dark:focus:ring-offset-[#202D43]
            "
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

export default PaymentDetailsModal
