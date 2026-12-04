import { Clock, ArrowRight } from 'lucide-react'
import type { ActivityItem } from '../../types/settings.types'

interface Props {
  activities: ActivityItem[]
  onViewAll: () => void
}

const RecentActivity = ({ activities, onViewAll }: Props) => {
  return (
    <section className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {/* <Clock className="text-blue-600" size={23} /> */}
          <Clock size={22} className="text-[var(--primary-color)]" />

          <div>
            <h3 className="font-bold text-slate-900 dark:text-white">Recent Activity</h3>

            <p className="text-xs text-slate-500 dark:text-slate-400">Latest system activities</p>
          </div>
        </div>

        <button
          onClick={onViewAll}
          className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
        >
          View All Logs
          <ArrowRight size={16} />
        </button>
      </div>

      <div className="mt-4 space-y-3">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex flex-wrap justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-700"
          >
            <div>
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {activity.title}
              </p>

              <p className="text-xs text-slate-500 dark:text-slate-400">{activity.description}</p>
            </div>

            <span className="text-xs text-slate-400 dark:text-slate-500">{activity.time}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default RecentActivity
