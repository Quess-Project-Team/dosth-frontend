// import type { PaymentStatus } from '../../types/payment.types'
// import { CheckCircle, Clock, XCircle } from 'lucide-react'

// interface Props {
//   status: PaymentStatus
// }

// const PaymentStatusBadge = ({ status }: Props) => {
//   const styles: Record<PaymentStatus, string> = {
//     Success:
//       'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300 dark:border dark:border-green-700',

//     Pending:
//       'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300 dark:border dark:border-orange-700',

//     Failed:
//       'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300 dark:border dark:border-red-700',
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

const STATUS_STYLES: Record<PaymentStatus, string> = {
  Success:
    'border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',

  Pending:
    'border border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300',

  Failed:
    'border border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300',
}

const PaymentStatusBadge = ({ status }: Props) => {
  const Icon = status === 'Success' ? CheckCircle : status === 'Pending' ? Clock : XCircle

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold ${STATUS_STYLES[status]}`}
    >
      <Icon size={13} strokeWidth={2.2} />
      {status}
    </span>
  )
}

export default PaymentStatusBadge
