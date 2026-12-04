import type { KycStatus } from './kyc.types'

interface KycStatusBadgeProps {
  status: KycStatus
}

const KycStatusBadge = ({ status }: KycStatusBadgeProps) => {
  const styles: Record<KycStatus, string> = {
    Pending: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
    Approved: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    Rejected: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  }

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}
    >
      <span className="mr-2 h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  )
}

export default KycStatusBadge
