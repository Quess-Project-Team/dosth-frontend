// import { Smartphone, CreditCard, Landmark, Wallet, Eye } from 'lucide-react'

// import type { Payment } from '../../types/payment.types'
// import PaymentStatusBadge from './PaymentStatusBadge'

// interface Props {
//   payments: Payment[]
//   onView: (payment: Payment) => void
// }

// // Function to display the correct icon for each payment method
// const getPaymentMethodIcon = (method: string) => {
//   switch (method.toLowerCase().trim()) {
//     case 'upi':
//       return <Smartphone size={20} className="text-green-600" />

//     case 'card':
//       return <CreditCard size={20} className="text-blue-600" />

//     case 'net banking':
//       return <Landmark size={20} className="text-indigo-600" />

//     case 'wallet':
//       return <Wallet size={20} className="text-blue-600" />

//     default:
//       return <CreditCard size={20} className="text-gray-500" />
//   }
// }

// const PaymentTable = ({ payments, onView }: Props) => {
//   return (
//     <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
//       {/* Table Heading */}
//       <div className="p-5 border-b flex items-center gap-3">
//         {/* <CreditCard className="text-blue-700" size={24} /> */}
//         <CreditCard className="text-primary" size={24} />

//         <h2 className="text-xl font-bold text-gray-800">Payments List</h2>
//       </div>

//       {/* Payment Table */}
//       <div className="overflow-x-auto">
//         <table className="w-full text-sm text-left whitespace-nowrap">
//           {/* Table Header */}
//           <thead className="bg-gray-50 text-gray-700">
//             <tr>
//               <th className="px-4 py-4">#</th>
//               <th className="px-4 py-4">Booking ID</th>
//               <th className="px-4 py-4">Customer Name</th>
//               <th className="px-4 py-4">Amount</th>
//               <th className="px-4 py-4">Payment Method</th>
//               <th className="px-4 py-4">Status</th>
//               <th className="px-4 py-4">Payment Date</th>
//               <th className="px-4 py-4">Transaction ID</th>
//               <th className="px-4 py-4">Actions</th>
//             </tr>
//           </thead>

//           {/* Table Body */}
//           <tbody className="divide-y divide-gray-100">
//             {payments.length === 0 ? (
//               <tr>
//                 <td colSpan={9} className="text-center py-10 text-gray-500">
//                   No payment records found.
//                 </td>
//               </tr>
//             ) : (
//               payments.map((payment, index) => (
//                 <tr key={payment.id} className="hover:bg-blue-50/50 transition-colors">
//                   {/* Serial Number */}
//                   <td className="px-4 py-4">{index + 1}</td>

//                   {/* Booking ID */}
//                   {/* <td className="px-4 py-4 font-medium text-blue-700">{payment.bookingId}</td> */}
//                   <td className="px-4 py-4 font-medium text-primary">{payment.bookingId}</td>

//                   {/* Customer Name */}
//                   <td className="px-4 py-4 font-medium">{payment.customerName}</td>

//                   {/* Amount */}
//                   <td className="px-4 py-4 font-semibold">
//                     ₹{payment.amount.toLocaleString('en-IN')}
//                   </td>

//                   {/* Payment Method with Icon */}
//                   <td className="px-4 py-4">
//                     <div className="flex items-center gap-3">
//                       {getPaymentMethodIcon(payment.paymentMethod)}

//                       <span className="text-gray-700 font-medium">{payment.paymentMethod}</span>
//                     </div>
//                   </td>

//                   {/* Payment Status */}
//                   <td className="px-4 py-4">
//                     <PaymentStatusBadge status={payment.status} />
//                   </td>

//                   {/* Payment Date */}
//                   <td className="px-4 py-4 text-gray-600">
//                     {new Date(payment.paymentDate).toLocaleString('en-IN', {
//                       day: '2-digit',
//                       month: 'short',
//                       year: 'numeric',
//                       hour: '2-digit',
//                       minute: '2-digit',
//                     })}
//                   </td>

//                   {/* Transaction ID */}
//                   <td className="px-4 py-4 text-gray-600">{payment.transactionId}</td>

//                   {/* View Action */}
//                   <td className="px-4 py-4">
//                     <button
//                       onClick={() => onView(payment)}
//                       // className="inline-flex items-center gap-1 border border-blue-300 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition"
//                       className="inline-flex items-center gap-1 border border-[var(--primary-color)] text-primary px-4 py-2 rounded-lg hover:bg-primary hover:text-white transition"
//                     >
//                       <Eye size={15} />
//                       View
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   )
// }
// export default PaymentTable

import { Smartphone, CreditCard, Landmark, Wallet, Eye } from 'lucide-react'

import type { Payment } from '../../types/payment.types'
import PaymentStatusBadge from './PaymentStatusBadge'

interface Props {
  payments: Payment[]
  onView: (payment: Payment) => void
}

const getPaymentMethodIcon = (method: string) => {
  switch (method.toLowerCase().trim()) {
    case 'upi':
      return <Smartphone size={17} className="shrink-0 text-emerald-600 dark:text-emerald-400" />

    case 'card':
      return <CreditCard size={17} className="shrink-0 text-blue-600 dark:text-blue-400" />

    case 'net banking':
      return <Landmark size={17} className="shrink-0 text-indigo-600 dark:text-indigo-400" />

    case 'wallet':
      return <Wallet size={17} className="shrink-0 text-violet-600 dark:text-violet-400" />

    default:
      return <CreditCard size={17} className="shrink-0 text-slate-500 dark:text-slate-400" />
  }
}

const PaymentTable = ({ payments, onView }: Props) => {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#DCE6F5] bg-white shadow-sm dark:border-[#34445E] dark:bg-[#202D43]">
      {/* Table Heading */}
      <div className="flex items-center gap-3 border-b border-[#E5ECF6] px-5 py-4 dark:border-[#34445E]">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
          <CreditCard size={19} />
        </div>

        <div>
          <h2 className="text-base font-bold text-[#17243D] dark:text-white">Payments List</h2>
          <p className="mt-0.5 text-xs text-[#718097] dark:text-[#AAB8CC]">
            View and manage payment transactions
          </p>
        </div>

        <span className="ml-auto rounded-lg bg-[#F1F5FB] px-3 py-1.5 text-xs font-semibold text-[#52627B] dark:bg-[#293951] dark:text-[#C4D0E0]">
          {payments.length} {payments.length === 1 ? 'Payment' : 'Payments'}
        </span>
      </div>

      {/* Payment Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1050px] border-collapse text-left text-sm">
          <thead className="border-b border-[#E3EAF5] bg-[#F1F5FC] text-[11px] font-bold uppercase tracking-wide text-[#52627B] dark:border-[#34445E] dark:bg-[#263750] dark:text-[#C1CDDE]">
            <tr>
              <th className="px-5 py-3.5">#</th>
              <th className="px-5 py-3.5">Booking ID</th>
              <th className="px-5 py-3.5">Customer Name</th>
              <th className="px-5 py-3.5">Amount</th>
              <th className="px-5 py-3.5">Payment Method</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5">Payment Date</th>
              <th className="px-5 py-3.5">Transaction ID</th>
              <th className="px-5 py-3.5 text-center">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#EAF0F8] text-[#263653] dark:divide-[#34445E] dark:text-[#E4EAF5]">
            {payments.length === 0 ? (
              <tr>
                <td colSpan={9} className="px-5 py-14 text-center">
                  <div className="mx-auto flex max-w-sm flex-col items-center">
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#F1F5FC] text-[#8291A8] dark:bg-[#293951] dark:text-[#AAB8CC]">
                      <CreditCard size={22} />
                    </div>
                    <p className="text-sm font-semibold text-[#263653] dark:text-[#E4EAF5]">
                      No payment records found
                    </p>
                    <p className="mt-1 text-xs text-[#8291A8] dark:text-[#AAB8CC]">
                      Try changing your search or filter criteria.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              payments.map((payment, index) => (
                <tr
                  key={payment.id}
                  className="transition-colors hover:bg-[#F7F9FD] dark:hover:bg-[#293951]"
                >
                  <td className="px-5 py-3.5 text-xs text-[#718097] dark:text-[#AAB8CC]">
                    {index + 1}
                  </td>

                  <td className="px-5 py-3.5">
                    <span className="font-semibold text-primary">{payment.bookingId}</span>
                  </td>

                  <td className="px-5 py-3.5">
                    <span className="font-medium text-[#263653] dark:text-[#E4EAF5]">
                      {payment.customerName}
                    </span>
                  </td>

                  <td className="px-5 py-3.5">
                    <span className="font-bold text-[#17243D] dark:text-white">
                      ₹{payment.amount.toLocaleString('en-IN')}
                    </span>
                  </td>

                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      {getPaymentMethodIcon(payment.paymentMethod)}
                      <span className="font-medium text-[#52627B] dark:text-[#C4D0E0]">
                        {payment.paymentMethod}
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-3.5">
                    <PaymentStatusBadge status={payment.status} />
                  </td>

                  <td className="px-5 py-3.5 text-xs text-[#52627B] dark:text-[#B7C4D6]">
                    {new Date(payment.paymentDate).toLocaleString('en-IN', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </td>

                  <td className="px-5 py-3.5">
                    <span className="font-mono text-xs text-[#52627B] dark:text-[#B7C4D6]">
                      {payment.transactionId}
                    </span>
                  </td>

                  <td className="px-5 py-3.5 text-center">
                    <button
                      type="button"
                      onClick={() => onView(payment)}
                      title={`View payment ${payment.transactionId}`}
                      aria-label={`View payment for booking ${payment.bookingId}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--primary-color)] px-3 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--primary-color-soft)]"
                    >
                      <Eye size={14} />
                      View
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default PaymentTable
