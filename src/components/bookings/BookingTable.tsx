// import { Eye } from 'lucide-react'

// import type { Booking } from '../../types/booking.types'
// import BookingStatusBadge from './BookingStatusBadge'

// interface Props {
//   bookings: Booking[]
//   onView: (booking: Booking) => void
//   onApprove?: (booking: Booking) => void
//   onReject?: (booking: Booking) => void
// }

// const BookingTable = ({ bookings, onView }: Props) => {
//   if (bookings.length === 0) {
//     return (
//       <div className="bg-white dark:bg-slate-800 rounded-xl border border-[#eeeafa] dark:border-slate-700 p-10 text-center">
//         <p className="text-gray-500 dark:text-gray-300 font-medium">No bookings found.</p>
//         <p className="text-gray-400 dark:text-gray-400 text-sm mt-1">
//           Try changing your search or filters.
//         </p>
//       </div>
//     )
//   }

//   return (
//     <div className="bg-white dark:bg-slate-800 rounded-xl border border-[#eeeafa] dark:border-slate-700 shadow-sm overflow-hidden">
//       <div className="overflow-x-auto">
//         <table className="w-full text-left border-collapse min-w-[1100px]">
//           {/* <thead className="bg-[#f5f3ff] dark:bg-slate-700"> */}
//           <thead className="bg-primary-soft dark:bg-slate-700">
//             {/* <thead className="bg-primary-soft dark:bg-[#172538]"> */}

//             <tr>
//               {[
//                 'Booking ID',
//                 'Customer Name',
//                 'Helper Name',
//                 'Service',
//                 'Booking Date',
//                 'Booking Time',
//                 'Amount',
//                 'Status',
//                 'Action',
//               ].map((heading) => (
//                 <th
//                   key={heading}
//                   className="px-4 py-4 text-xs font-bold text-gray-600 dark:text-gray-200 whitespace-nowrap"
//                 >
//                   {heading}
//                 </th>
//               ))}
//             </tr>
//           </thead>

//           <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
//             {bookings.map((booking) => (
//               <tr
//                 key={booking.id}
//                 className="bg-white dark:bg-slate-800 hover:bg-[var(--primary-color-soft)] dark:hover:bg-slate-700 transition-colors"
//               >
//                 <td className="px-4 py-4 text-sm font-semibold text-gray-800 dark:text-white">
//                   {booking.id}
//                 </td>

//                 <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-200">
//                   {booking.customerName}
//                 </td>

//                 <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-200">
//                   {booking.helperName}
//                 </td>

//                 <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-200">
//                   {booking.service}
//                 </td>

//                 <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-200 whitespace-nowrap">
//                   {new Date(`${booking.bookingDate}T00:00:00`).toLocaleDateString('en-IN', {
//                     day: '2-digit',
//                     month: 'short',
//                     year: 'numeric',
//                   })}
//                 </td>

//                 <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-200 whitespace-nowrap">
//                   {booking.bookingTime}
//                 </td>

//                 <td className="px-4 py-4 text-sm font-medium text-gray-800 dark:text-white">
//                   ₹{booking.amount}
//                 </td>

//                 <td className="px-4 py-4">
//                   <BookingStatusBadge status={booking.status} />
//                 </td>

//                 <td className="px-4 py-4">
//                   <button
//                     onClick={() => onView(booking)}
//                     title="View booking details"
//                     className="flex items-center gap-1.5 border border-[var(--primary-color)] text-primary hover:bg-primary-soft dark:hover:bg-slate-700 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
//                   >
//                     <Eye size={15} />
//                     <span>View Details</span>
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       <div className="flex flex-col sm:flex-row justify-between items-center gap-3 px-5 py-4 border-t border-gray-100 dark:border-slate-700">
//         <p className="text-sm text-gray-500 dark:text-gray-300">
//           Showing {bookings.length} bookings
//         </p>

//         <span className="text-xs text-gray-400 dark:text-gray-400">DOSTH Booking Management</span>
//       </div>
//     </div>
//   )
// }
// export default BookingTable

import { Eye } from 'lucide-react'

import type { Booking } from '../../types/booking.types'
import BookingStatusBadge from './BookingStatusBadge'

interface Props {
  bookings: Booking[]
  onView: (booking: Booking) => void
  onApprove?: (booking: Booking) => void
  onReject?: (booking: Booking) => void
}

const BookingTable = ({ bookings, onView }: Props) => {
  const tableHeadings = [
    'Booking ID',
    'Customer Name',
    'Helper Name',
    'Service',
    'Booking Date',
    'Booking Time',
    'Amount',
    'Status',
    'Action',
  ]

  if (bookings.length === 0) {
    return (
      <div className="overflow-hidden rounded-2xl border border-[#E2EAF5] bg-white p-10 text-center shadow-sm dark:border-[#34445E] dark:bg-[#202D43]">
        <div
          className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl"
          style={{
            backgroundColor: 'var(--primary-color-soft)',
            color: 'var(--primary-color)',
          }}
        >
          <Eye size={25} />
        </div>

        <p className="font-semibold text-[#17243D] dark:text-white">No bookings found</p>

        <p className="mt-1 text-sm text-[#718097] dark:text-[#AAB8CC]">
          Try changing your search or filters.
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E2EAF5] bg-white shadow-[0_3px_12px_rgba(31,54,88,0.06)] dark:border-[#34445E] dark:bg-[#202D43] dark:shadow-none">
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1100px] border-collapse text-left">
          {/* Table Header */}
          <thead className="bg-[#F0F5FD] dark:bg-[#263750]">
            <tr>
              {tableHeadings.map((heading) => (
                <th
                  key={heading}
                  className="whitespace-nowrap border-b border-[#E2EAF5] px-4 py-4 text-[11px] font-bold uppercase tracking-wide text-[#40516C] dark:border-[#3B4B64] dark:text-[#D5DFED]"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-[#E9EEF6] dark:divide-[#34445E]">
            {bookings.map((booking) => (
              <tr
                key={booking.id}
                className="bg-white transition-colors duration-150 hover:bg-[#F5F7FA] dark:bg-[#202D43] dark:hover:bg-[#293951]"
              >
                {/* Booking ID */}
                <td className="whitespace-nowrap px-4 py-3.5 text-sm font-bold text-[#17243D] dark:text-white">
                  {booking.id}
                </td>

                {/* Customer Name */}
                <td className="whitespace-nowrap px-4 py-3.5 text-sm font-medium text-[#35445D] dark:text-[#E0E7F1]">
                  {booking.customerName}
                </td>

                {/* Helper Name */}
                <td className="whitespace-nowrap px-4 py-3.5 text-sm text-[#35445D] dark:text-[#E0E7F1]">
                  {booking.helperName}
                </td>

                {/* Service */}
                <td className="whitespace-nowrap px-4 py-3.5 text-sm text-[#35445D] dark:text-[#E0E7F1]">
                  {booking.service}
                </td>

                {/* Booking Date */}
                <td className="whitespace-nowrap px-4 py-3.5 text-sm text-[#35445D] dark:text-[#E0E7F1]">
                  {new Date(`${booking.bookingDate}T00:00:00`).toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })}
                </td>

                {/* Booking Time */}
                <td className="whitespace-nowrap px-4 py-3.5 text-sm text-[#35445D] dark:text-[#E0E7F1]">
                  {booking.bookingTime}
                </td>

                {/* Amount */}
                <td className="whitespace-nowrap px-4 py-3.5 text-sm font-bold text-[#17243D] dark:text-white">
                  ₹{booking.amount}
                </td>

                {/* Status */}
                <td className="whitespace-nowrap px-4 py-3.5">
                  <BookingStatusBadge status={booking.status} />
                </td>

                {/* Action */}
                <td className="whitespace-nowrap px-4 py-3.5">
                  <button
                    type="button"
                    onClick={() => onView(booking)}
                    title="View booking details"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-all duration-200 hover:bg-[var(--primary-color-soft)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color-soft)] dark:hover:bg-[#34445E]"
                    style={{
                      borderColor: 'var(--primary-color)',
                      color: 'var(--primary-color)',
                    }}
                  >
                    <Eye size={15} />
                    <span>View Details</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Table Footer */}
      <div className="flex flex-col items-center justify-between gap-2 border-t border-[#E5EBF3] bg-[#FAFBFE] px-5 py-4 dark:border-[#34445E] dark:bg-[#1D2A40] sm:flex-row">
        <p className="text-xs font-medium text-[#718097] dark:text-[#AAB8CC]">
          Showing{' '}
          <span className="font-bold text-[#263653] dark:text-white">{bookings.length}</span>{' '}
          bookings
        </p>

        <span className="text-xs text-[#8A96AA] dark:text-[#8F9EB4]">
          myDosth Booking Management
        </span>
      </div>
    </div>
  )
}

export default BookingTable
