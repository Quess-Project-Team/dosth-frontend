// import type { BookingStatus } from '../../types/booking.types'

// interface Props {
//   status: BookingStatus
// }

// const styles: Record<BookingStatus, string> = {
//   Pending: 'bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300',
//   Approved: 'bg-green-100 text-green-700 dark:bg-green-950/50 dark:text-green-300',
//   Rejected: 'bg-red-100 text-red-600 dark:bg-red-950/50 dark:text-red-300',
//   Completed: 'bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300',
//   Unknown: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
// }

// const BookingStatusBadge = ({ status }: Props) => {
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
    Pending: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
    Approved: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
    Rejected: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-300',
    Completed: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
    Unknown: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200',
  }

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  )
}

export default BookingStatusBadge
