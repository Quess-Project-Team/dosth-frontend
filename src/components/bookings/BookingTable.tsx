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
//       <div className="bg-white rounded-xl border border-[#eeeafa] p-10 text-center">
//         <p className="text-gray-500 font-medium">No bookings found.</p>
//         <p className="text-gray-400 text-sm mt-1">Try changing your search or filters.</p>
//       </div>
//     )
//   }

//   return (
//     <div className="bg-white rounded-xl border border-[#eeeafa] shadow-sm overflow-hidden">
//       <div className="overflow-x-auto">
//         <table className="w-full text-left border-collapse min-w-[1100px]">
//           <thead className="bg-[#f5f3ff]">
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
//                   className="px-4 py-4 text-xs font-bold text-gray-600 whitespace-nowrap"
//                 >
//                   {heading}
//                 </th>
//               ))}
//             </tr>
//           </thead>

//           <tbody className="divide-y divide-gray-100">
//             {bookings.map((booking) => (
//               <tr key={booking.id} className="hover:bg-[#faf9ff] transition-colors">
//                 <td className="px-4 py-4 text-sm font-semibold text-gray-800">{booking.id}</td>

//                 <td className="px-4 py-4 text-sm text-gray-700">{booking.customerName}</td>

//                 <td className="px-4 py-4 text-sm text-gray-700">{booking.helperName}</td>

//                 <td className="px-4 py-4 text-sm text-gray-700">{booking.service}</td>

//                 <td className="px-4 py-4 text-sm text-gray-700 whitespace-nowrap">
//                   {new Date(`${booking.bookingDate}T00:00:00`).toLocaleDateString('en-IN', {
//                     day: '2-digit',
//                     month: 'short',
//                     year: 'numeric',
//                   })}
//                 </td>

//                 <td className="px-4 py-4 text-sm text-gray-700 whitespace-nowrap">
//                   {booking.bookingTime}
//                 </td>

//                 <td className="px-4 py-4 text-sm font-medium text-gray-800">₹{booking.amount}</td>

//                 <td className="px-4 py-4">
//                   <BookingStatusBadge status={booking.status} />
//                 </td>

//                 <td className="px-4 py-4">
//                   <button
//                     onClick={() => onView(booking)}
//                     title="View booking details"
//                     className="flex items-center gap-1.5 border border-purple-200 text-purple-600 hover:bg-purple-50 px-3 py-1.5 rounded-lg text-xs font-semibold"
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

//       <div className="flex flex-col sm:flex-row justify-between items-center gap-3 px-5 py-4 border-t border-gray-100">
//         <p className="text-sm text-gray-500">Showing {bookings.length} bookings</p>

//         <span className="text-xs text-gray-400">DOSTH Booking Management</span>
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
  if (bookings.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-[#eeeafa] dark:border-slate-700 p-10 text-center">
        <p className="text-gray-500 dark:text-gray-300 font-medium">No bookings found.</p>
        <p className="text-gray-400 dark:text-gray-400 text-sm mt-1">
          Try changing your search or filters.
        </p>
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-[#eeeafa] dark:border-slate-700 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[1100px]">
          {/* <thead className="bg-[#f5f3ff] dark:bg-slate-700"> */}
          <thead className="bg-primary-soft dark:bg-slate-700">
            {/* <thead className="bg-primary-soft dark:bg-[#172538]"> */}

            <tr>
              {[
                'Booking ID',
                'Customer Name',
                'Helper Name',
                'Service',
                'Booking Date',
                'Booking Time',
                'Amount',
                'Status',
                'Action',
              ].map((heading) => (
                <th
                  key={heading}
                  className="px-4 py-4 text-xs font-bold text-gray-600 dark:text-gray-200 whitespace-nowrap"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
            {bookings.map((booking) => (
              <tr
                key={booking.id}
                className="bg-white dark:bg-slate-800 hover:bg-[var(--primary-color-soft)] dark:hover:bg-slate-700 transition-colors"
              >
                <td className="px-4 py-4 text-sm font-semibold text-gray-800 dark:text-white">
                  {booking.id}
                </td>

                <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-200">
                  {booking.customerName}
                </td>

                <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-200">
                  {booking.helperName}
                </td>

                <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-200">
                  {booking.service}
                </td>

                <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-200 whitespace-nowrap">
                  {new Date(`${booking.bookingDate}T00:00:00`).toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })}
                </td>

                <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-200 whitespace-nowrap">
                  {booking.bookingTime}
                </td>

                <td className="px-4 py-4 text-sm font-medium text-gray-800 dark:text-white">
                  ₹{booking.amount}
                </td>

                <td className="px-4 py-4">
                  <BookingStatusBadge status={booking.status} />
                </td>

                <td className="px-4 py-4">
                  <button
                    onClick={() => onView(booking)}
                    title="View booking details"
                    className="flex items-center gap-1.5 border border-[var(--primary-color)] text-primary hover:bg-primary-soft dark:hover:bg-slate-700 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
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

      <div className="flex flex-col sm:flex-row justify-between items-center gap-3 px-5 py-4 border-t border-gray-100 dark:border-slate-700">
        <p className="text-sm text-gray-500 dark:text-gray-300">
          Showing {bookings.length} bookings
        </p>

        <span className="text-xs text-gray-400 dark:text-gray-400">DOSTH Booking Management</span>
      </div>
    </div>
  )
}
export default BookingTable
