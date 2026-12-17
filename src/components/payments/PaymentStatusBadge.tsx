// import type { PaymentStatus } from '../../types/payment.types'
// import { CheckCircle, Clock, XCircle } from 'lucide-react'

// interface Props {
//   status: PaymentStatus
// }

// const PaymentStatusBadge = ({ status }: Props) => {
//   const styles = {
//     Success: 'bg-green-100 text-green-700',
//     Pending: 'bg-orange-100 text-orange-700',
//     Failed: 'bg-red-100 text-red-700',
//   }

//   return (
//     <span
//       className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${styles[status]}`}
//     >
//       {status === 'Success' && <CheckCircle size={14} />}
//       {status === 'Pending' && <Clock size={14} />}
//       {status === 'Failed' && <XCircle size={14} />}

//       {status}
//     </span>
//   )
// }

// export default PaymentStatusBadge

import type { PaymentStatus } from '../../types/payment.types'
import { CheckCircle, Clock, XCircle } from 'lucide-react'

interface Props {
  status: PaymentStatus
}

const PaymentStatusBadge = ({ status }: Props) => {
  const styles: Record<PaymentStatus, string> = {
    Success:
      'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300 dark:border dark:border-green-700',

    Pending:
      'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300 dark:border dark:border-orange-700',

    Failed:
      'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300 dark:border dark:border-red-700',
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${styles[status]}`}
    >
      {status === 'Success' && <CheckCircle size={14} />}
      {status === 'Pending' && <Clock size={14} />}
      {status === 'Failed' && <XCircle size={14} />}

      {status}
    </span>
  )
}

export default PaymentStatusBadge
