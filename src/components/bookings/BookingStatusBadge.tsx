// import type { BookingStatus } from '../../types/booking.types'

// interface Props {
//   status: BookingStatus
// }

// const BookingStatusBadge = ({ status }: Props) => {
//   const styles: Record<BookingStatus, string> = {
//     Pending: 'bg-amber-100 text-amber-700',
//     Approved: 'bg-green-100 text-green-700',
//     Rejected: 'bg-red-100 text-red-600',
//     Completed: 'bg-blue-100 text-blue-700',
//   }

//   return (
//     <span
//       className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${styles[status]}`}
//     >
//       {status}
//     </span>
//   )
// }

// export default BookingStatusBadge

import type { BookingStatus } from '../../types/booking.types'

interface Props {
  status: BookingStatus
}

const BookingStatusBadge = ({ status }: Props) => {
  const styles: Record<BookingStatus, string> = {
    Pending: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400',

    Approved: 'bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-400',

    Rejected: 'bg-red-100 text-red-600 dark:bg-red-500/15 dark:text-red-400',

    Completed: 'bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400',
  }

  return (
    <span
      className={`
        inline-flex items-center justify-center
        whitespace-nowrap rounded-full
        px-3 py-1
        text-[11px] font-bold
        leading-4
        transition-colors duration-200
        ${styles[status]}
      `}
    >
      {status}
    </span>
  )
}

export default BookingStatusBadge
