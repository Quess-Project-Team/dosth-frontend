// import { useEffect, useMemo, useState } from 'react'
// import { Activity, AlertCircle, AlertTriangle, Info, RefreshCw } from 'lucide-react'

// import { fetchAuditLogs } from '../../services/auditLogService'
// import type { AuditLogItem, AuditSeverity } from '../../types/audit.types'

// type ActivityFilter = 'ALL' | AuditSeverity

// const severityStyles: Record<AuditSeverity, string> = {
//   INFO: 'bg-blue-50 text-blue-700',
//   WARNING: 'bg-amber-50 text-amber-800',
//   CRITICAL: 'bg-rose-50 text-rose-700',
// }

// function isActivityFilter(value: string): value is ActivityFilter {
//   return value === 'ALL' || value === 'INFO' || value === 'WARNING' || value === 'CRITICAL'
// }

// function formatTimestamp(value: string): string {
//   const timestamp = new Date(value)
//   return Number.isNaN(timestamp.getTime())
//     ? value
//     : timestamp.toLocaleString(undefined, {
//         dateStyle: 'medium',
//         timeStyle: 'short',
//       })
// }

// function getErrorMessage(error: unknown): string {
//   if (error instanceof Error && error.message) return error.message
//   return 'Could not load activity. Please try again.'
// }

// export default function Notifications() {
//   const [activity, setActivity] = useState<AuditLogItem[]>([])
//   const [filter, setFilter] = useState<ActivityFilter>('ALL')
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)

//   const loadActivity = async () => {
//     setLoading(true)
//     setError(null)

//     try {
//       const response = await fetchAuditLogs({ size: 50 })
//       setActivity(response.logs)
//     } catch (loadError: unknown) {
//       setError(getErrorMessage(loadError))
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => {
//     void loadActivity()
//   }, [])

//   const visibleActivity = useMemo(
//     () => activity.filter((item) => filter === 'ALL' || item.severity === filter),
//     [activity, filter],
//   )

//   const warningCount = activity.filter((item) => item.severity === 'WARNING').length
//   const criticalCount = activity.filter((item) => item.severity === 'CRITICAL').length

//   return (
//     <div className="space-y-6">
//       <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//         <div>
//           <h1 className="text-2xl font-bold tracking-tight text-slate-900">
//             Notifications &amp; Activity
//           </h1>
//           <p className="mt-1 text-sm text-slate-500">Recent administrator and system activity.</p>
//         </div>
//         <button
//           type="button"
//           onClick={() => void loadActivity()}
//           disabled={loading}
//           className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-50"
//         >
//           <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
//           Refresh
//         </button>
//       </div>

//       <div className="grid gap-3 sm:grid-cols-3">
//         <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
//           <p className="text-xs font-medium text-slate-500">Recent events loaded</p>
//           <p className="mt-1 text-2xl font-bold text-slate-900">
//             {loading ? '…' : activity.length}
//           </p>
//         </div>
//         <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
//           <p className="text-xs font-medium text-slate-500">Warnings</p>
//           <p className="mt-1 text-2xl font-bold text-amber-700">{loading ? '…' : warningCount}</p>
//         </div>
//         <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
//           <p className="text-xs font-medium text-slate-500">Critical events</p>
//           <p className="mt-1 text-2xl font-bold text-rose-700">{loading ? '…' : criticalCount}</p>
//         </div>
//       </div>

//       <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//         <div className="flex flex-col gap-3 border-b border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
//           <div>
//             <h2 className="font-semibold text-slate-900">Activity feed</h2>
//             <p className="mt-0.5 text-xs text-slate-500">
//               Events are read from the administrator audit log.
//             </p>
//           </div>
//           <label className="flex items-center gap-2 text-xs font-medium text-slate-600">
//             Severity
//             <select
//               value={filter}
//               onChange={(event) => {
//                 const value = event.target.value
//                 setFilter(isActivityFilter(value) ? value : 'ALL')
//               }}
//               className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 outline-none focus:border-blue-500"
//             >
//               <option value="ALL">All events</option>
//               <option value="INFO">Info</option>
//               <option value="WARNING">Warnings</option>
//               <option value="CRITICAL">Critical</option>
//             </select>
//           </label>
//         </div>

//         {error && (
//           <div
//             role="alert"
//             className="m-4 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
//           >
//             <AlertCircle size={18} className="shrink-0" />
//             <span>{error}</span>
//             <button
//               type="button"
//               onClick={() => void loadActivity()}
//               className="ml-auto font-semibold underline"
//             >
//               Retry
//             </button>
//           </div>
//         )}

//         {loading ? (
//           <div className="p-8 text-center text-sm text-slate-500" role="status">
//             Loading activity…
//           </div>
//         ) : error ? null : visibleActivity.length === 0 ? (
//           <div className="flex flex-col items-center px-6 py-12 text-center">
//             <Activity className="h-9 w-9 text-slate-300" />
//             <h3 className="mt-3 font-semibold text-slate-800">No activity found</h3>
//             <p className="mt-1 text-sm text-slate-500">
//               {filter === 'ALL'
//                 ? 'New administrator and system events will appear here.'
//                 : 'No events match this severity filter.'}
//             </p>
//           </div>
//         ) : (
//           <ul className="divide-y divide-slate-100">
//             {visibleActivity.map((item) => {
//               const SeverityIcon = item.severity === 'INFO' ? Info : AlertTriangle

//               return (
//                 <li key={item.id} className="flex gap-3 px-4 py-4 sm:px-5">
//                   <span
//                     className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full ${severityStyles[item.severity]}`}
//                   >
//                     <SeverityIcon size={17} />
//                   </span>
//                   <div className="min-w-0 flex-1">
//                     <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
//                       <div>
//                         <p className="font-semibold text-slate-900">{item.actionLabel}</p>
//                         <p className="mt-0.5 text-sm text-slate-600">{item.description}</p>
//                       </div>
//                       <time dateTime={item.timestamp} className="shrink-0 text-xs text-slate-500">
//                         {formatTimestamp(item.timestamp)}
//                       </time>
//                     </div>
//                     <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
//                       <span className="rounded-full bg-slate-100 px-2.5 py-1 font-medium text-slate-600">
//                         {item.entityType} #{item.entityId}
//                       </span>
//                       <span className="text-slate-500">By {item.actor.name}</span>
//                       <span
//                         className={`rounded-full px-2.5 py-1 font-semibold ${severityStyles[item.severity]}`}
//                       >
//                         {item.severity}
//                       </span>
//                     </div>
//                   </div>
//                 </li>
//               )
//             })}
//           </ul>
//         )}
//       </section>
//     </div>
//   )
// }

import { useEffect, useMemo, useState } from 'react'
import { Activity, AlertCircle, AlertTriangle, Info, RefreshCw } from 'lucide-react'

import { fetchAuditLogs } from '../../services/auditLogService'
import type { AuditLogItem, AuditSeverity } from '../../types/audit.types'

type ActivityFilter = 'ALL' | AuditSeverity

const severityStyles: Record<AuditSeverity, string> = {
  INFO: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
  WARNING: 'bg-amber-50 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
  CRITICAL: 'bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-300',
}

function isActivityFilter(value: string): value is ActivityFilter {
  return value === 'ALL' || value === 'INFO' || value === 'WARNING' || value === 'CRITICAL'
}

function formatTimestamp(value: string): string {
  const timestamp = new Date(value)

  return Number.isNaN(timestamp.getTime())
    ? value
    : timestamp.toLocaleString(undefined, {
        dateStyle: 'medium',
        timeStyle: 'short',
      })
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message) return error.message
  return 'Could not load activity. Please try again.'
}

export default function Notifications() {
  const [activity, setActivity] = useState<AuditLogItem[]>([])
  const [filter, setFilter] = useState<ActivityFilter>('ALL')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadActivity = async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetchAuditLogs({ size: 50 })
      setActivity(response.logs)
    } catch (loadError: unknown) {
      setError(getErrorMessage(loadError))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadActivity()
  }, [])

  const visibleActivity = useMemo(
    () => activity.filter((item) => filter === 'ALL' || item.severity === filter),
    [activity, filter],
  )

  const warningCount = activity.filter((item) => item.severity === 'WARNING').length
  const criticalCount = activity.filter((item) => item.severity === 'CRITICAL').length

  return (
    <div className="notifications-page space-y-6">
      {/* Page heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Notifications &amp; Activity
          </h1>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Recent administrator and system activity.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void loadActivity()}
          disabled={loading}
          // className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          className="btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold shadow-sm disabled:opacity-50"
        >
          <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {/* Statistics cards */}
      <div className="grid gap-3 sm:grid-cols-3">
        {/* <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900"> */}
        <div className="rounded-xl border border-[var(--primary-color)] bg-primary-soft p-4 shadow-sm dark:border-[var(--primary-color)] dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Recent events loaded
          </p>

          <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
            {loading ? '…' : activity.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Warnings</p>

          <p className="mt-1 text-2xl font-bold text-amber-700 dark:text-amber-400">
            {loading ? '…' : warningCount}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Critical events</p>

          <p className="mt-1 text-2xl font-bold text-rose-700 dark:text-rose-400">
            {loading ? '…' : criticalCount}
          </p>
        </div>
      </div>

      {/* Activity feed */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
        {/* Activity header */}
        <div className="flex flex-col gap-3 border-b border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-700">
          <div>
            <h2 className="font-semibold text-slate-900 dark:text-white">Activity feed</h2>

            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Events are read from the administrator audit log.
            </p>
          </div>

          <label className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
            Severity
            <select
              value={filter}
              onChange={(event) => {
                const value = event.target.value
                setFilter(isActivityFilter(value) ? value : 'ALL')
              }}
              // className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <option value="ALL">All events</option>
              <option value="INFO">Info</option>
              <option value="WARNING">Warnings</option>
              <option value="CRITICAL">Critical</option>
            </select>
          </label>
        </div>

        {/* Error message */}
        {error && (
          <div
            role="alert"
            className="m-4 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300"
          >
            <AlertCircle size={18} className="shrink-0" />

            <span>{error}</span>

            <button
              type="button"
              onClick={() => void loadActivity()}
              className="ml-auto font-semibold underline"
            >
              Retry
            </button>
          </div>
        )}

        {/* Loading state */}
        {loading ? (
          <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400" role="status">
            Loading activity…
          </div>
        ) : error ? null : visibleActivity.length === 0 ? (
          /* Empty state */
          <div className="flex flex-col items-center px-6 py-12 text-center">
            {/* <Activity className="h-9 w-9 text-slate-300 dark:text-slate-600" /> */}
            <Activity className="h-9 w-9 text-primary" />

            <h3 className="mt-3 font-semibold text-slate-800 dark:text-slate-200">
              No activity found
            </h3>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {filter === 'ALL'
                ? 'New administrator and system events will appear here.'
                : 'No events match this severity filter.'}
            </p>
          </div>
        ) : (
          /* Activity list */
          <ul className="divide-y divide-slate-100 dark:divide-slate-700">
            {visibleActivity.map((item) => {
              const SeverityIcon = item.severity === 'INFO' ? Info : AlertTriangle

              return (
                <li
                  key={item.id}
                  className="flex gap-3 px-4 py-4 sm:px-5 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                >
                  <span
                    className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary-soft text-primary`}
                  >
                    <SeverityIcon size={17} />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-white">
                          {item.actionLabel}
                        </p>

                        <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                          {item.description}
                        </p>
                      </div>

                      <time
                        dateTime={item.timestamp}
                        className="shrink-0 text-xs text-slate-500 dark:text-slate-400"
                      >
                        {formatTimestamp(item.timestamp)}
                      </time>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        {item.entityType} #{item.entityId}
                      </span>

                      <span className="text-slate-500 dark:text-slate-400">
                        By {item.actor.name}
                      </span>

                      <span
                        className={`rounded-full px-2.5 py-1 font-semibold ${severityStyles[item.severity]}`}
                      >
                        {item.severity}
                      </span>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </section>

      <style>{`
  /* Stronger primary colour in dark mode */
  .dark .notifications-page {
    --primary-color-soft: color-mix(
      in srgb,
      var(--primary-color) 42%,
      #1e293b
    );
  }


  /* Refresh button */
  .dark .notifications-page .btn-primary {
    background-color: var(--primary-color);
    color: #ffffff;
    border-color: var(--primary-color);
  }
`}</style>
    </div>
  )
}
