import { Activity, Clock } from 'lucide-react'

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
      {loading ? (
        <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
          Loading activity records...
        </p>
      ) : activities.length === 0 ? (
        <div className="py-8 text-center">
          <Clock className="mx-auto mb-3 text-slate-400" size={30} />

          <p className="text-sm text-slate-500 dark:text-slate-400">No recent activity recorded.</p>
        </div>
      ) : (
        <div className="divide-y divide-slate-100 dark:divide-slate-700">
          {activities.map((item) => (
            <div key={item.id} className="py-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold text-slate-800 dark:text-slate-200">{item.title}</p>

                <span className="text-xs text-slate-400 dark:text-slate-500">{item.time}</span>
              </div>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.description}</p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-4 flex justify-end border-t border-slate-100 pt-4 dark:border-slate-700">
        <button
          type="button"
          onClick={onViewAll}
          className="text-sm font-semibold text-[var(--primary-color)] hover:underline"
        >
          View Full Audit Logs →
        </button>
      </div>
    </SettingsCard>
  )
}

export default ActivitySettings
