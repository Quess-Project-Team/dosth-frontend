// import { Activity, Clock } from 'lucide-react'

// import type { ActivityItem } from '../../../types/settings.types'

// import SettingsCard from '../../../components/settings/SettingsCard'

// interface Props {
//   activities: ActivityItem[]
//   loading: boolean
//   onViewAll: () => void
// }

// const ActivitySettings = ({ activities, loading, onViewAll }: Props) => {
//   return (
//     <SettingsCard
//       title="Recent Activity"
//       description="View recent administrative actions and system activity."
//       icon={<Activity size={22} className="text-[var(--primary-color)]" />}
//     >
//       {loading ? (
//         <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
//           Loading activity records...
//         </p>
//       ) : activities.length === 0 ? (
//         <div className="py-8 text-center">
//           <Clock className="mx-auto mb-3 text-slate-400" size={30} />

//           <p className="text-sm text-slate-500 dark:text-slate-400">No recent activity recorded.</p>
//         </div>
//       ) : (
//         <div className="divide-y divide-slate-100 dark:divide-slate-700">
//           {activities.map((item) => (
//             <div key={item.id} className="py-4">
//               <div className="flex flex-wrap items-center justify-between gap-2">
//                 <p className="font-semibold text-slate-800 dark:text-slate-200">{item.title}</p>

//                 <span className="text-xs text-slate-400 dark:text-slate-500">{item.time}</span>
//               </div>

//               <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.description}</p>
//             </div>
//           ))}
//         </div>
//       )}

//       <div className="mt-4 flex justify-end border-t border-slate-100 pt-4 dark:border-slate-700">
//         <button
//           type="button"
//           onClick={onViewAll}
//           className="text-sm font-semibold text-[var(--primary-color)] hover:underline"
//         >
//           View Full Audit Logs →
//         </button>
//       </div>
//     </SettingsCard>
//   )
// }

// export default ActivitySettings

import { Activity, Clock, ArrowRight, History } from 'lucide-react'

import type { ActivityItem } from '../../../types/settings.types'

import SettingsCard from '../../../components/settings/SettingsCard'

interface Props {
  activities: ActivityItem[]
  loading: boolean
  onViewAll: () => void
}

const ActivitySettings = ({ activities, loading, onViewAll }: Props) => {
  return (
    <SettingsCard
      title="Recent Activity"
      description="View recent administrative actions and system activity."
      icon={<Activity size={22} className="text-[var(--primary-color)]" />}
    >
      <div className="space-y-4">
        {/* Activity Summary */}
        <div className="flex items-center justify-between gap-3 rounded-xl border border-blue-100 bg-gradient-to-r from-[#F1F6FF] to-white p-4 dark:border-slate-700 dark:from-[#24344D] dark:to-[#202D43]">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[var(--primary-color)] shadow-sm dark:bg-slate-800">
              <History size={19} />
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                Activity History
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Your recent administrative activity
              </p>
            </div>
          </div>

          <span className="rounded-full border border-blue-100 bg-white px-3 py-1 text-xs font-semibold text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200">
            {activities.length} Records
          </span>
        </div>

        {/* Activity List */}
        {loading ? (
          <div className="rounded-xl border border-slate-200 bg-white py-10 text-center dark:border-slate-700 dark:bg-[#202D43]">
            <Clock size={25} className="mx-auto mb-3 animate-pulse text-[var(--primary-color)]" />
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Loading activity records...
            </p>
          </div>
        ) : activities.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 py-10 text-center dark:border-slate-700 dark:bg-slate-900/40">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white text-slate-400 shadow-sm dark:bg-slate-800 dark:text-slate-500">
              <Clock size={23} />
            </div>

            <p className="mt-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
              No recent activity
            </p>

            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Administrative actions will appear here when available.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-[#202D43]">
            <div className="divide-y divide-slate-100 dark:divide-slate-700">
              {activities.map((item, index) => (
                <div
                  key={item.id}
                  className="group flex gap-3 px-4 py-4 transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/60"
                >
                  {/* Activity Icon */}
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-[var(--primary-color)]">
                    <Activity size={17} />
                  </div>

                  {/* Activity Details */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                        {item.title}
                      </p>

                      <span className="flex shrink-0 items-center gap-1 text-[11px] text-slate-400 dark:text-slate-500">
                        <Clock size={12} />
                        {item.time}
                      </span>
                    </div>

                    <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                      {item.description}
                    </p>

                    {index === 0 && (
                      <span className="mt-2 inline-flex rounded-full border border-blue-100 bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300">
                        Latest activity
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* View All Activities */}
        <div className="flex flex-col gap-3 border-t border-slate-200 pt-4 dark:border-slate-700 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Review the complete history of administrative actions.
          </p>

          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--primary-color)] px-4 py-2 text-xs font-semibold text-[var(--primary-color)] transition-colors hover:bg-primary hover:text-white"
          >
            View Full Audit Logs
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </SettingsCard>
  )
}

export default ActivitySettings
