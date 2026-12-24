// import { FileText, Clock, CheckCircle, XCircle } from 'lucide-react'

// import type { KycStatsProps } from './kyc.types'

// export default function KycStats({ applications }: KycStatsProps) {
//   // Total number of KYC applications
//   const total = applications.length

//   // Count applications according to their status
//   // const pending = applications.filter((item) => item.status === 'PENDING_APPROVAL').length

//   const pending = applications.filter(
//     (item) => item.status === 'SUBMITTED' || item.status === 'IN_REVIEW',
//   ).length

//   const approved = applications.filter((item) => item.status === 'APPROVED').length

//   const rejected = applications.filter((item) => item.status === 'REJECTED').length

//   // Statistics displayed on the dashboard
//   const stats: {
//     title: string
//     value: number
//     icon: typeof FileText
//     color: string
//     bg: string
//   }[] = [
//     {
//       title: 'Total Applications',
//       value: total,
//       icon: FileText,
//       color: 'text-blue-500',
//       bg: 'bg-blue-100 dark:bg-blue-900/30',
//     },
//     {
//       title: 'Pending',
//       value: pending,
//       icon: Clock,
//       color: 'text-yellow-500',
//       bg: 'bg-yellow-100 dark:bg-yellow-900/30',
//     },
//     {
//       title: 'Approved',
//       value: approved,
//       icon: CheckCircle,
//       color: 'text-green-500',
//       bg: 'bg-green-100 dark:bg-green-900/30',
//     },
//     {
//       title: 'Rejected',
//       value: rejected,
//       icon: XCircle,
//       color: 'text-red-500',
//       bg: 'bg-red-100 dark:bg-red-900/30',
//     },
//   ]

//   return (
//     <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
//       {stats.map((stat) => {
//         const Icon = stat.icon

//         return (
//           <div
//             key={stat.title}
//             className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800"
//           >
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm text-gray-500 dark:text-gray-400">{stat.title}</p>

//                 <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
//                   {stat.value}
//                 </h2>
//               </div>

//               <div className={`rounded-lg p-3 ${stat.bg}`}>
//                 <Icon className={stat.color} size={23} />
//               </div>
//             </div>
//           </div>
//         )
//       })}
//     </div>
//   )
// }

import { FileText, Clock3, CheckCircle2, XCircle } from 'lucide-react'

import type { KycStatsProps } from './kyc.types'

export default function KycStats({ applications }: KycStatsProps) {
  const total = applications.length

  const pending = applications.filter(
    (item) => item.status === 'SUBMITTED' || item.status === 'IN_REVIEW',
  ).length

  const approved = applications.filter((item) => item.status === 'APPROVED').length

  const rejected = applications.filter((item) => item.status === 'REJECTED').length

  const stats = [
    {
      title: 'Total Applications',
      value: total,
      icon: FileText,
      iconColor: 'text-blue-600 dark:text-blue-400',
      iconBg: 'bg-blue-50 dark:bg-blue-500/10',
    },
    {
      title: 'Pending',
      value: pending,
      icon: Clock3,
      iconColor: 'text-amber-600 dark:text-amber-400',
      iconBg: 'bg-amber-50 dark:bg-amber-500/10',
    },
    {
      title: 'Approved',
      value: approved,
      icon: CheckCircle2,
      iconColor: 'text-emerald-600 dark:text-emerald-400',
      iconBg: 'bg-emerald-50 dark:bg-emerald-500/10',
    },
    {
      title: 'Rejected',
      value: rejected,
      icon: XCircle,
      iconColor: 'text-red-600 dark:text-red-400',
      iconBg: 'bg-red-50 dark:bg-red-500/10',
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon

        return (
          <div
            key={stat.title}
            className="
              group flex items-center justify-between
              rounded-2xl border border-slate-200
              bg-white p-5 shadow-sm
              transition-all duration-200
              hover:-translate-y-0.5 hover:shadow-md
              dark:border-slate-700 dark:bg-slate-900
            "
          >
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.title}</p>

              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                {stat.value}
              </h2>
            </div>

            <div
              className={`
                flex h-11 w-11 shrink-0 items-center justify-center
                rounded-xl ${stat.iconBg}
              `}
            >
              <Icon size={23} strokeWidth={2} className={stat.iconColor} />
            </div>
          </div>
        )
      })}
    </div>
  )
}
