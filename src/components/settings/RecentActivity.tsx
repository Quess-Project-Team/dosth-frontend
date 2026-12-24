// import { Clock, ArrowRight } from 'lucide-react'
// import type { ActivityItem } from '../../types/settings.types'

// interface Props {
//   activities: ActivityItem[]
//   onViewAll: () => void
// }

// const RecentActivity = ({ activities, onViewAll }: Props) => {
//   return (
//     <section className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
//       <div className="flex flex-wrap items-center justify-between gap-3">
//         <div className="flex items-center gap-3">
//           {/* <Clock className="text-blue-600" size={23} /> */}
//           <Clock size={22} className="text-[var(--primary-color)]" />

//           <div>
//             <h3 className="font-bold text-slate-900 dark:text-white">Recent Activity</h3>

//             <p className="text-xs text-slate-500 dark:text-slate-400">Latest system activities</p>
//           </div>
//         </div>

//         <button
//           onClick={onViewAll}
//           className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
//         >
//           View All Logs
//           <ArrowRight size={16} />
//         </button>
//       </div>

//       <div className="mt-4 space-y-3">
//         {activities.map((activity) => (
//           <div
//             key={activity.id}
//             className="flex flex-wrap justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-700"
//           >
//             <div>
//               <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
//                 {activity.title}
//               </p>

//               <p className="text-xs text-slate-500 dark:text-slate-400">{activity.description}</p>
//             </div>

//             <span className="text-xs text-slate-400 dark:text-slate-500">{activity.time}</span>
//           </div>
//         ))}
//       </div>
//     </section>
//   )
// }

// export default RecentActivity

import { Clock, ArrowRight, Activity } from 'lucide-react'
import type { ActivityItem } from '../../types/settings.types'

interface Props {
  activities: ActivityItem[]
  onViewAll: () => void
}

const RecentActivity = ({ activities, onViewAll }: Props) => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl"
            style={{
              backgroundColor: 'var(--primary-color-soft)',
              color: 'var(--primary-color)',
            }}
          >
            <Clock size={19} />
          </div>

          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Recent Activity</h3>

            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Latest system activities
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="group flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-semibold transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] dark:hover:bg-slate-800"
          style={{ color: 'var(--primary-color)' }}
        >
          View All Logs
          <ArrowRight
            size={16}
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </button>
      </div>

      {/* Activity List */}
      <div className="mt-5">
        {activities.length > 0 ? (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {activities.map((activity, index) => (
              <div
                key={activity.id}
                className="group flex items-start gap-3 py-4 first:pt-0 last:pb-0"
              >
                {/* Activity Indicator */}
                <div className="relative flex shrink-0 flex-col items-center">
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: 'var(--primary-color-soft)',
                      color: 'var(--primary-color)',
                    }}
                  >
                    <Activity size={16} />
                  </div>

                  {index !== activities.length - 1 && (
                    <div className="absolute top-10 h-full w-px bg-slate-200 dark:bg-slate-700" />
                  )}
                </div>

                {/* Activity Details */}
                <div className="flex min-w-0 flex-1 flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-800 transition-colors group-hover:text-[var(--primary-color)] dark:text-slate-100">
                      {activity.title}
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                      {activity.description}
                    </p>
                  </div>

                  <span className="shrink-0 rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                    {activity.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 py-9 text-center dark:border-slate-700">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500">
              <Clock size={20} />
            </div>

            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              No recent activity
            </p>

            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              System activities will appear here.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default RecentActivity
