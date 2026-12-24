// import type { KycStatus } from './kyc.types'

// interface Props {
//   status: KycStatus
// }

// export default function KycStatusBadge({ status }: Props) {
//   const styles: Record<KycStatus, string> = {
//     DRAFT: 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400',

//     SUBMITTED: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',

//     IN_REVIEW: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',

//     APPROVED: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',

//     REJECTED: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
//   }

//   const labels: Record<KycStatus, string> = {
//     DRAFT: 'Draft',
//     SUBMITTED: 'Submitted',
//     IN_REVIEW: 'In Review',
//     APPROVED: 'Approved',
//     REJECTED: 'Rejected',
//   }

//   return (
//     <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}>
//       {labels[status]}
//     </span>
//   )
// }

import { CheckCircle2, XCircle, Clock3, FileEdit, Send } from 'lucide-react'

import type { KycStatus } from './kyc.types'

interface Props {
  status: KycStatus
}

const statusConfig: Record<
  KycStatus,
  {
    label: string
    styles: string
    icon: typeof CheckCircle2
  }
> = {
  DRAFT: {
    label: 'Draft',
    styles: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
    icon: FileEdit,
  },

  SUBMITTED: {
    label: 'Submitted',
    styles: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400',
    icon: Send,
  },

  IN_REVIEW: {
    label: 'In Review',
    styles: 'bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400',
    icon: Clock3,
  },

  APPROVED: {
    label: 'Approved',
    styles: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400',
    icon: CheckCircle2,
  },

  REJECTED: {
    label: 'Rejected',
    styles: 'bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400',
    icon: XCircle,
  },
}

export default function KycStatusBadge({ status }: Props) {
  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${config.styles}`}
    >
      <Icon size={13} strokeWidth={2.5} />
      {config.label}
    </span>
  )
}
