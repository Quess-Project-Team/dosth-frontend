// import type { KycStatus } from './kyc.types'

// interface Props {
//   status: KycStatus
// }

// export default function KycStatusBadge({ status }: Props) {
//   const styles: Record<KycStatus, string> = {
//     PENDING_APPROVAL: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',

//     APPROVED: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',

//     REJECTED: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
//   }

//   const labels: Record<KycStatus, string> = {
//     PENDING_APPROVAL: 'Pending Approval',
//     APPROVED: 'Approved',
//     REJECTED: 'Rejected',
//   }

//   return (
//     <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}>
//       {labels[status]}
//     </span>
//   )
// }

import type { KycStatus } from './kyc.types'

interface Props {
  status: KycStatus
}

export default function KycStatusBadge({ status }: Props) {
  const styles: Record<KycStatus, string> = {
    DRAFT: 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400',

    SUBMITTED: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',

    IN_REVIEW: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',

    APPROVED: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',

    REJECTED: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  }

  const labels: Record<KycStatus, string> = {
    DRAFT: 'Draft',
    SUBMITTED: 'Submitted',
    IN_REVIEW: 'In Review',
    APPROVED: 'Approved',
    REJECTED: 'Rejected',
  }

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}>
      {labels[status]}
    </span>
  )
}
