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
//       icon: CalendarDays,
//       iconColor: 'text-primary',
//       bgColor: 'bg-primary-soft',
//     },
//     {
//       title: 'Pending Review',
//       value: pending,
//       icon: Clock,
//       iconColor: 'text-amber-500',
//       bgColor: 'bg-amber-100',
//     },
//     {
//       title: 'Approved',
//       value: approved,
//       icon: CircleCheck,
//       iconColor: 'text-green-600',
//       bgColor: 'bg-green-100',
//     },
//     {
//       title: 'Rejected',
//       value: rejected,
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

import { CalendarDays, Clock, CircleCheck, CircleX } from 'lucide-react'

import type { Booking } from '../../types/booking.types'

interface BookingStatsProps {
  bookings: Booking[]
}

const BookingStats = ({ bookings }: BookingStatsProps) => {
  const total = bookings.length

  const pending = bookings.filter((booking) => booking.status === 'Pending').length

  const approved = bookings.filter((booking) => booking.status === 'Approved').length

  const rejected = bookings.filter((booking) => booking.status === 'Rejected').length

  const stats = [
    {
      title: 'Total Bookings',
      value: total,
      subtitle: 'All customer bookings',
      icon: CalendarDays,
      iconColor: 'text-primary',
      bgColor: 'bg-primary-soft',
    },
    {
      title: 'Pending Review',
      value: pending,
      subtitle: 'Awaiting review',
      icon: Clock,
      iconColor: 'text-amber-500 dark:text-amber-400',
      bgColor: 'bg-amber-100 dark:bg-amber-500/15',
    },
    {
      title: 'Approved',
      value: approved,
      subtitle: 'Approved bookings',
      icon: CircleCheck,
      iconColor: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-100 dark:bg-green-500/15',
    },
    {
      title: 'Rejected',
      value: rejected,
      subtitle: 'Rejected bookings',
      icon: CircleX,
      iconColor: 'text-red-500 dark:text-red-400',
      bgColor: 'bg-red-100 dark:bg-red-500/15',
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon

        return (
          <div
            key={item.title}
            className="
              flex min-w-0 items-center justify-between gap-3
              rounded-2xl border border-[#E2EAF5]
              bg-white p-4
              shadow-[0_3px_12px_rgba(31,54,88,0.06)]
              transition-all duration-200
              hover:-translate-y-0.5 hover:shadow-md
              dark:border-[#34445E] dark:bg-[#202D43]
              dark:shadow-none
              md:p-5
            "
          >
            <div className="min-w-0">
              <p className="text-sm font-medium text-[#718097] dark:text-[#AAB8CC]">{item.title}</p>

              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#17243D] dark:text-white">
                {item.value}
              </h2>

              <p className="mt-1 text-xs text-[#8A96AA] dark:text-[#8998AE]">{item.subtitle}</p>
            </div>

            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl md:h-14 md:w-14 ${item.bgColor}`}
            >
              <Icon size={26} strokeWidth={2} className={item.iconColor} />
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default BookingStats
