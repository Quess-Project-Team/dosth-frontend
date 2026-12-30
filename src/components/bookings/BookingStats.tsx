// import { CalendarDays, Clock, CircleCheck, CircleX } from 'lucide-react'

// import type { Booking } from '../../types/booking.types'

// interface BookingStatsProps {
//   bookings: Booking[]
// }

// const BookingStats = ({ bookings }: BookingStatsProps) => {
//   const total = bookings.length

//   const pending = bookings.filter((b) => b.status === 'Pending').length

//   const approved = bookings.filter((b) => b.status === 'Approved').length

//   const rejected = bookings.filter((b) => b.status === 'Rejected').length

//   const stats = [
//     {
//       title: 'Total Bookings',
//       value: total,
//       subtitle: 'All customer bookings',
//       icon: CalendarDays,
//       iconColor: 'text-primary',
//       bgColor: 'bg-primary-soft dark:bg-primary/20',
//     },
//     {
//       title: 'Pending Review',
//       value: pending,
//       subtitle: 'Awaiting review',
//       icon: Clock,
//       iconColor: 'text-amber-500',
//       bgColor: 'bg-amber-100',
//     },
//     {
//       title: 'Approved',
//       value: approved,
//       subtitle: 'Approved bookings',
//       icon: CircleCheck,
//       iconColor: 'text-green-600',
//       bgColor: 'bg-green-100',
//     },
//     {
//       title: 'Rejected',
//       value: rejected,
//       subtitle: 'Rejected bookings',
//       icon: CircleX,
//       iconColor: 'text-red-500',
//       bgColor: 'bg-red-100',
//     },
//   ]

//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
//       {stats.map((item) => {
//         const Icon = item.icon

//         return (
//           <div
//             key={item.title}
//             className="bg-white rounded-xl border border-[#eeeafa] p-5 flex items-center gap-4 shadow-sm"
//           >
//             <div
//               className={`${item.bgColor} w-14 h-14 rounded-full flex items-center justify-center shrink-0`}
//             >
//               <Icon size={27} className={item.iconColor} />
//             </div>

//             <div>
//               <p className="text-sm text-gray-500">{item.title}</p>

//               <h2 className="text-2xl font-bold text-gray-800">{item.value}</h2>
//             </div>
//           </div>
//         )
//       })}
//     </div>
//   )
// }

// export default BookingStats

// import { CalendarDays, Clock, CircleCheck, CircleX, AlertCircle } from 'lucide-react'
import { ClipboardList, Clock, CircleCheck, CircleX, AlertCircle } from 'lucide-react'

import type { Booking } from '../../types/booking.types'

interface BookingStatsProps {
  bookings: Booking[]
}

const BookingStats = ({ bookings }: BookingStatsProps) => {
  const total = bookings.length

  const pending = bookings.filter((booking) => booking.status === 'Pending').length

  const approved = bookings.filter((booking) => booking.status === 'Approved').length

  const rejected = bookings.filter((booking) => booking.status === 'Rejected').length

  const unknown = bookings.filter((booking) => booking.status === 'Unknown').length

  const stats = [
    {
      title: 'Total Bookings',
      value: total,
      icon: ClipboardList,
      iconColor: 'text-primary',
      bgColor: 'bg-primary-soft dark:bg-primary/20',
    },
    {
      title: 'Pending Review',
      value: pending,
      icon: Clock,
      iconColor: 'text-amber-600 dark:text-amber-400',
      bgColor: 'bg-amber-100 dark:bg-amber-900/30',
    },
    {
      title: 'Approved',
      value: approved,
      icon: CircleCheck,
      iconColor: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-100 dark:bg-green-900/30',
    },
    {
      title: 'Rejected',
      value: rejected,
      icon: CircleX,
      iconColor: 'text-red-600 dark:text-red-400',
      bgColor: 'bg-red-100 dark:bg-red-900/30',
    },
    {
      title: 'Unknown Status',
      value: unknown,
      icon: AlertCircle,
      iconColor: 'text-slate-600 dark:text-slate-300',
      bgColor: 'bg-slate-100 dark:bg-slate-700',
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
      {stats.map((item) => {
        const Icon = item.icon

        return (
          <div
            key={item.title}
            className="flex min-w-0 items-center gap-4 rounded-xl border border-[#eeeafa] bg-white p-5 shadow-sm transition-colors dark:border-slate-700 dark:bg-slate-800"
          >
            <div
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full ${item.bgColor}`}
            >
              <Icon size={27} className={item.iconColor} />
            </div>

            <div className="min-w-0">
              <p className="text-sm text-gray-500 dark:text-slate-400">{item.title}</p>

              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">{item.value}</h2>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default BookingStats
