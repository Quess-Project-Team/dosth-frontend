// import { Eye } from 'lucide-react'

// import type { Booking } from '../../types/booking.types'
// import BookingStatusBadge from './BookingStatusBadge'

// interface Props {
//   bookings: Booking[]
//   onView: (booking: Booking) => void
//   onApprove?: (booking: Booking) => void
//   onReject?: (booking: Booking) => void
// }

// const formatBookingDate = (date: string): string => {
//   if (!date) return '—'

//   const parsedDate = new Date(`${date}T00:00:00`)

//   if (Number.isNaN(parsedDate.getTime())) return '—'

//   return parsedDate.toLocaleDateString('en-IN', {
//     day: '2-digit',
//     month: 'short',
//     year: 'numeric',
//   })
// }

// const formatAmount = (amount: number): string => {
//   if (!Number.isFinite(amount)) return '—'

//   return new Intl.NumberFormat('en-IN', {
//     maximumFractionDigits: 2,
//   }).format(amount)
// }

// const BookingTable = ({ bookings, onView }: Props) => {
//   const tableHeadings = [
//     'Booking ID',
//     'Customer Name',
//     'Helper Name',
//     'Service',
//     'Booking Date',
//     'Booking Time',
//     'Amount',
//     'Status',
//     'Action',
//   ]

//   if (bookings.length === 0) {
//     return (
//       <div className="bg-white dark:bg-slate-800 rounded-xl border border-[#eeeafa] dark:border-slate-700 p-10 text-center">
//         <p className="text-gray-500 dark:text-gray-300 font-medium">
//           No bookings found.
//         </p>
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
//           <thead className="bg-primary-soft dark:bg-slate-700">
//             <tr>
//               {tableHeadings.map((heading) => (
//                 <th
//                   key={heading}
//                   className="px-4 py-4 text-xs font-bold text-gray-600 dark:text-gray-200 whitespace-nowrap"
//                 >
//                   {heading}
//                 </th>
//               ))}
//             </tr>
//           </thead>

//           <tbody className="divide-y divide-[#E9EEF6] dark:divide-[#34445E]">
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
//                   {formatBookingDate(booking.bookingDate)}
//                 </td>

//                 <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-200 whitespace-nowrap">
//                   {booking.bookingTime}
//                 </td>

//                 <td className="px-4 py-4 text-sm font-medium text-gray-800 dark:text-white">
//                   ₹{formatAmount(booking.amount)}
//                 </td>

//                 <td className="px-4 py-4">
//                   <BookingStatusBadge status={booking.status} />
//                 </td>

//                 <td className="px-4 py-4">
//                   <button
//                     type="button"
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

//         <span className="text-xs text-gray-400 dark:text-gray-400">
//           DOSTH Booking Management
//         </span>
//       </div>
//     </div>
//   )
// }

// export default BookingTable

import { Eye, CalendarDays, ClipboardList } from 'lucide-react'

import type { Booking } from '../../types/booking.types'
import BookingStatusBadge from './BookingStatusBadge'

interface Props {
  bookings: Booking[]
  onView: (booking: Booking) => void
  onApprove?: (booking: Booking) => void
  onReject?: (booking: Booking) => void
}

// const formatBookingDate = (date: string): string => {
//   if (!date) return '—'

//   const parsedDate = new Date(`${date}T00:00:00`)

//   if (Number.isNaN(parsedDate.getTime())) return '—'

//   return parsedDate.toLocaleDateString('en-IN', {
//     day: '2-digit',
//     month: 'short',
//     year: 'numeric',
//   })
// }
const formatBookingDate = (date?: string | null): string => {
  if (!date?.trim()) return 'Not scheduled'

  const parsedDate = new Date(/^\d{4}-\d{2}-\d{2}$/.test(date) ? `${date}T00:00:00` : date)

  if (Number.isNaN(parsedDate.getTime())) return 'Not scheduled'

  return parsedDate.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

const formatAmount = (amount: number): string => {
  if (!Number.isFinite(amount)) return '—'

  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 2,
  }).format(amount)
}

const BookingTable = ({ bookings, onView }: Props) => {
  if (bookings.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-[#eeeafa] bg-white px-5 py-14 text-center shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-soft dark:bg-slate-700">
          <ClipboardList size={30} className="text-primary dark:text-slate-200" />
        </div>

        <h3 className="text-base font-semibold text-gray-800 dark:text-white">No bookings found</h3>

        <p className="mt-1 max-w-sm text-sm text-gray-500 dark:text-slate-400">
          There are no bookings matching your current search or filters. Try changing your filters
          and search again.
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[#eeeafa] bg-white shadow-sm transition-colors dark:border-slate-700 dark:bg-slate-800">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4 dark:border-slate-700">
        <div>
          <h3 className="text-base font-semibold text-gray-800 dark:text-white">Booking Records</h3>

          <p className="mt-1 text-xs text-gray-500 dark:text-slate-400">
            View booking information and current status.
          </p>
        </div>

        <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary dark:bg-slate-700 dark:text-slate-200">
          {bookings.length} {bookings.length === 1 ? 'Booking' : 'Bookings'}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[1100px] border-collapse text-left">
          {/* <thead className="bg-primary-soft dark:bg-slate-700"> */}
          <thead className="bg-[#F1F4FC] dark:bg-slate-700">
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
                  scope="col"
                  // className="whitespace-nowrap px-4 py-4 text-xs font-bold uppercase tracking-wide text-gray-600 dark:text-gray-200"
                  className="whitespace-nowrap px-5 py-3.5 text-xs font-bold uppercase tracking-wide text-[#536176] dark:text-gray-200"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
            {bookings.map((booking) => (
              // <tr
              //   key={booking.id}
              //   className="bg-white transition-colors hover:bg-[var(--primary-color-soft)] dark:bg-slate-800 dark:hover:bg-slate-700"
              // >
              <tr
                key={booking.id}
                className="bg-white transition-colors hover:bg-[#F7F8FC] dark:bg-slate-800 dark:hover:bg-slate-700"
              >
                {/* Booking ID */}
                <td className="whitespace-nowrap px-4 py-4 text-sm font-semibold text-gray-800 dark:text-white">
                  #{booking.id}
                </td>

                {/* Customer */}
                <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-200">
                  {booking.customerName || '—'}
                </td>

                {/* Helper */}
                <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-200">
                  {booking.helperName || '—'}
                </td>

                {/* Service */}
                <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-200">
                  {booking.service || '—'}
                </td>

                {/* Booking Date */}
                <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-700 dark:text-gray-200">
                  <div className="flex items-center gap-2">
                    <CalendarDays
                      size={16}
                      className="shrink-0 text-gray-400 dark:text-slate-400"
                    />

                    {formatBookingDate(booking.bookingDate)}
                  </div>
                </td>

                {/* Booking Time */}
                <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-700 dark:text-gray-200">
                  {/* {booking.bookingTime || '—'} */}
                  {booking.bookingTime?.trim() || 'Not scheduled'}
                </td>

                {/* Amount */}
                <td className="whitespace-nowrap px-4 py-4 text-sm font-semibold text-gray-800 dark:text-white">
                  {Number.isFinite(booking.amount) ? `₹${formatAmount(booking.amount)}` : '—'}
                </td>

                {/* Status */}
                <td className="px-4 py-4">
                  <BookingStatusBadge status={booking.status} />
                </td>

                {/* Action */}
                <td className="px-4 py-4">
                  <button
                    type="button"
                    onClick={() => onView(booking)}
                    title={`View booking ${booking.id} details`}
                    aria-label={`View booking ${booking.id} details`}
                    className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--primary-color)] px-3 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary-soft focus:outline-none focus:ring-4 focus:ring-[var(--primary-color-soft)] dark:hover:bg-slate-700"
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

      <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-100 px-5 py-4 dark:border-slate-700 sm:flex-row">
        <p className="text-sm text-gray-500 dark:text-slate-400">
          Showing {bookings.length} {bookings.length === 1 ? 'booking' : 'bookings'}
        </p>

        <span className="text-xs font-medium text-gray-400 dark:text-slate-500">
          DOSTH Booking Management
        </span>
      </div>
    </div>
  )
}

export default BookingTable
