import { Clock, ArrowRight } from 'lucide-react'
import type { ActivityItem } from '../../types/settings.types'

interface Props {
  activities: ActivityItem[]
  onViewAll: () => void
}

const RecentActivity = ({ activities, onViewAll }: Props) => {
  return (
    <section className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Clock className="text-blue-600" size={23} />

          <div>
            <h3 className="font-bold text-slate-900">Recent Activity</h3>

            <p className="text-xs text-slate-500">Latest system activities</p>
          </div>
        </div>

        <button
          onClick={onViewAll}
          className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-800"
        >
          View All Logs
          <ArrowRight size={16} />
        </button>
      </div>

      <div className="mt-4 space-y-3">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex flex-wrap justify-between gap-2 border-t border-slate-100 pt-3"
          >
            <div>
              <p className="text-sm font-semibold text-slate-800">{activity.title}</p>

              <p className="text-xs text-slate-500">{activity.description}</p>
            </div>

            <span className="text-xs text-slate-400">{activity.time}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default RecentActivity
