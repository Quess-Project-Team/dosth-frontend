import { FileText, Clock, CheckCircle, XCircle } from 'lucide-react'

interface KycStatsProps {
  total: number
  pending: number
  approved: number
  rejected: number
}

const KycStats = ({ total, pending, approved, rejected }: KycStatsProps) => {
  const stats = [
    {
      title: 'Total Applications',
      value: total,
      icon: FileText,
      color: 'text-blue-600',
      bg: 'bg-blue-100 dark:bg-blue-900/30',
    },
    {
      title: 'Pending Applications',
      value: pending,
      icon: Clock,
      color: 'text-amber-600',
      bg: 'bg-amber-100 dark:bg-amber-900/30',
    },
    {
      title: 'Approved Applications',
      value: approved,
      icon: CheckCircle,
      color: 'text-green-600',
      bg: 'bg-green-100 dark:bg-green-900/30',
    },
    {
      title: 'Rejected Applications',
      value: rejected,
      icon: XCircle,
      color: 'text-red-600',
      bg: 'bg-red-100 dark:bg-red-900/30',
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon

        return (
          <div
            key={stat.title}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.title}</p>

                <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </h2>
              </div>

              <div className={`rounded-xl p-3 ${stat.bg}`}>
                <Icon className={`h-6 w-6 ${stat.color}`} />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default KycStats
