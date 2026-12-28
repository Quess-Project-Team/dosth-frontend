// import { useCallback, useEffect, useMemo, useState } from 'react'
// import {
//   ClipboardList,
//   Search,
//   Download,
//   AlertTriangle,
//   Info,
//   User,
//   Eye,
//   X,
//   Copy,
//   Check,
//   Filter,
//   Server,
//   Lock,
//   RefreshCw,
//   AlertCircle,
// } from 'lucide-react'

// import { fetchAuditLogs } from '../../services/auditLogService'
// import type {
//   AuditDateFilter,
//   AuditEntityType,
//   AuditLogItem,
//   AuditSeverity,
// } from '../../types/audit.types'

// const severityConfig: Record<
//   AuditSeverity,
//   {
//     label: string
//     bg: string
//     text: string
//     ring: string
//     icon: typeof Info
//   }
// > = {
//   INFO: {
//     label: 'Info',
//     bg: 'bg-blue-50 dark:bg-blue-950/50',
//     text: 'text-blue-700 dark:text-blue-300',
//     ring: 'ring-blue-600/20 dark:ring-blue-400/30',
//     icon: Info,
//   },
//   WARNING: {
//     label: 'Warning',
//     bg: 'bg-amber-50 dark:bg-amber-950/50',
//     text: 'text-amber-800 dark:text-amber-300',
//     ring: 'ring-amber-600/20 dark:ring-amber-400/30',
//     icon: AlertTriangle,
//   },
//   CRITICAL: {
//     label: 'Critical',
//     bg: 'bg-rose-50 dark:bg-rose-950/50',
//     text: 'text-rose-700 dark:text-rose-300',
//     ring: 'ring-rose-600/20 dark:ring-rose-400/30',
//     icon: AlertTriangle,
//   },
// }

// export default function AuditLogs() {
//   const [logs, setLogs] = useState<AuditLogItem[]>([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)

//   const [search, setSearch] = useState('')
//   const [entityFilter, setEntityFilter] = useState<'ALL' | AuditEntityType>('ALL')
//   const [severityFilter, setSeverityFilter] = useState<'ALL' | AuditSeverity>('ALL')
//   const [dateFilter, setDateFilter] = useState<AuditDateFilter>('ALL')
//   const [selectedLog, setSelectedLog] = useState<AuditLogItem | null>(null)
//   const [copiedJson, setCopiedJson] = useState(false)

//   const loadLogs = useCallback(async () => {
//     setLoading(true)
//     setError(null)

//     try {
//       const response = await fetchAuditLogs({
//         entityType: entityFilter !== 'ALL' ? entityFilter : undefined,
//         size: 100,
//       })

//       setLogs(response.logs)
//     } catch (err: unknown) {
//       const message =
//         err && typeof err === 'object' && 'message' in err
//           ? String((err as { message: unknown }).message)
//           : 'Failed to load audit logs. Please try again.'

//       setError(message)
//     } finally {
//       setLoading(false)
//     }
//   }, [entityFilter])

//   useEffect(() => {
//     void loadLogs()
//   }, [loadLogs])

//   const filteredLogs = useMemo(() => {
//     const now = Date.now()
//     const oneDay = 24 * 60 * 60 * 1000
//     const oneWeek = 7 * oneDay
//     const oneMonth = 30 * oneDay
//     const query = search.trim().toLowerCase()

//     return logs.filter((log) => {
//       const logTime = new Date(log.timestamp).getTime()

//       if (dateFilter !== 'ALL' && (!Number.isFinite(logTime) || logTime > now)) {
//         return false
//       }

//       if (dateFilter === 'TODAY' && now - logTime > oneDay) return false
//       if (dateFilter === 'WEEK' && now - logTime > oneWeek) return false
//       if (dateFilter === 'MONTH' && now - logTime > oneMonth) return false

//       if (entityFilter !== 'ALL' && log.entityType !== entityFilter) return false
//       if (severityFilter !== 'ALL' && log.severity !== severityFilter) return false

//       if (query) {
//         const searchableValues = [
//           log.actor.name,
//           log.actor.email,
//           log.actionLabel,
//           log.action,
//           log.entityName,
//           log.entityId,
//           log.ipAddress,
//           log.id,
//         ]

//         const matchesSearch = searchableValues.some((value) =>
//           String(value ?? '')
//             .toLowerCase()
//             .includes(query),
//         )

//         if (!matchesSearch) return false
//       }

//       return true
//     })
//   }, [logs, search, entityFilter, severityFilter, dateFilter])

//   const totalEvents = logs.length
//   const criticalEvents = logs.filter((log) => log.severity === 'CRITICAL').length
//   const securityEvents = logs.filter((log) => log.entityType === 'AUTH').length
//   const uniqueActors = new Set(logs.map((log) => log.actor.id)).size

//   const exportCSV = () => {
//     const headers = [
//       'Event ID',
//       'Timestamp',
//       'Actor',
//       'Role',
//       'Action',
//       'Target Entity',
//       'Severity',
//       'IP Address',
//     ]

//     const escapeCsv = (value: unknown) => `"${String(value ?? '').replace(/"/g, '""')}"`

//     const rows = filteredLogs.map((log) => [
//       escapeCsv(log.id),
//       escapeCsv(new Date(log.timestamp).toLocaleString()),
//       escapeCsv(`${log.actor.name} (${log.actor.email})`),
//       escapeCsv(log.actor.role),
//       escapeCsv(log.actionLabel),
//       escapeCsv(`${log.entityName} (${log.entityId})`),
//       escapeCsv(log.severity),
//       escapeCsv(log.ipAddress),
//     ])

//     const csvContent = [headers.map(escapeCsv).join(','), ...rows.map((row) => row.join(','))].join(
//       '\n',
//     )

//     const blob = new Blob(['\uFEFF', csvContent], {
//       type: 'text/csv;charset=utf-8;',
//     })

//     const url = URL.createObjectURL(blob)
//     const link = document.createElement('a')

//     link.href = url
//     link.download = `dosth-audit-logs-${new Date().toISOString().slice(0, 10)}.csv`

//     document.body.appendChild(link)
//     link.click()
//     document.body.removeChild(link)

//     window.setTimeout(() => URL.revokeObjectURL(url), 1000)
//   }

//   const handleCopyJson = async () => {
//     if (!selectedLog) return

//     try {
//       await navigator.clipboard.writeText(JSON.stringify(selectedLog, null, 2))
//       setCopiedJson(true)
//       window.setTimeout(() => setCopiedJson(false), 2000)
//     } catch {
//       console.error('Unable to copy JSON')
//     }
//   }

//   const selectedSeverity = selectedLog ? severityConfig[selectedLog.severity] : null

//   return (
//     <div className="audit-logs-page space-y-6 text-slate-900 dark:text-slate-100">
//       {/* Header */}
//       <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//         <div className="flex items-center gap-3">
//           <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary shadow-sm">
//             <ClipboardList className="h-6 w-6" />
//           </div>

//           <div>
//             <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
//               Audit Logs
//             </h1>
//             <p className="text-sm text-slate-500 dark:text-slate-400">
//               Immutable historical record of administrative actions, role updates, and system
//               events.
//             </p>
//           </div>
//         </div>

//         <div className="flex items-center gap-2">
//           <button
//             type="button"
//             onClick={() => void loadLogs()}
//             disabled={loading}
//             className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold shadow-xs disabled:opacity-50"
//           >
//             <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
//             <span>Refresh</span>
//           </button>

//           <button
//             type="button"
//             onClick={exportCSV}
//             disabled={loading || filteredLogs.length === 0}
//             className="btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold shadow-xs transition disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             <Download className="h-4 w-4" />
//             Export to CSV
//           </button>
//         </div>
//       </div>

//       {/* Error Message */}
//       {error && (
//         <div
//           role="alert"
//           className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300"
//         >
//           <AlertCircle size={18} className="shrink-0" />
//           <span>{error}</span>
//           <button
//             type="button"
//             onClick={() => void loadLogs()}
//             disabled={loading}
//             className="ml-auto font-semibold underline disabled:opacity-50"
//           >
//             Retry
//           </button>
//         </div>
//       )}

//       {/* Statistics Cards */}
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
//         <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-colors dark:border-slate-700 dark:bg-slate-800">
//           <div className="flex items-center justify-between">
//             <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
//               Total Recorded Logs
//             </span>
//             <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
//               <Server className="h-4 w-4" />
//             </div>
//           </div>

//           <div className="mt-3 flex items-baseline gap-2">
//             <span className="text-2xl font-bold text-slate-900 dark:text-white">
//               {loading ? '...' : totalEvents}
//             </span>
//             <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
//               events in audit ledger
//             </span>
//           </div>
//         </div>

//         <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-colors dark:border-slate-700 dark:bg-slate-800">
//           <div className="flex items-center justify-between">
//             <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
//               Auth &amp; Security
//             </span>
//             <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
//               <Lock className="h-4 w-4" />
//             </div>
//           </div>

//           <div className="mt-3 flex items-baseline gap-2">
//             <span className="text-2xl font-bold text-slate-900 dark:text-white">
//               {loading ? '...' : securityEvents}
//             </span>
//             <span className="text-xs text-slate-500 dark:text-slate-400">
//               sign-ins &amp; 2FA checks
//             </span>
//           </div>
//         </div>

//         <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-colors dark:border-slate-700 dark:bg-slate-800">
//           <div className="flex items-center justify-between">
//             <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
//               High Severity Actions
//             </span>
//             <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400">
//               <AlertTriangle className="h-4 w-4" />
//             </div>
//           </div>

//           <div className="mt-3 flex items-baseline gap-2">
//             <span className="text-2xl font-bold text-slate-900 dark:text-white">
//               {loading ? '...' : criticalEvents}
//             </span>
//             <span className="text-xs font-medium text-rose-600 dark:text-rose-400">
//               suspensions &amp; policy changes
//             </span>
//           </div>
//         </div>

//         <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-colors dark:border-slate-700 dark:bg-slate-800">
//           <div className="flex items-center justify-between">
//             <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
//               Active Admin Actors
//             </span>
//             <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-50 text-purple-600 dark:bg-purple-950/60 dark:text-purple-400">
//               <User className="h-4 w-4" />
//             </div>
//           </div>

//           <div className="mt-3 flex items-baseline gap-2">
//             <span className="text-2xl font-bold text-slate-900 dark:text-white">
//               {loading ? '...' : uniqueActors}
//             </span>
//             <span className="text-xs text-slate-500 dark:text-slate-400">
//               administrators active
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* Search and Filters */}
//       <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition-colors dark:border-slate-700 dark:bg-slate-800">
//         <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
//           <div className="relative max-w-md flex-1">
//             <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />

//             <input
//               type="text"
//               aria-label="Search audit logs"
//               placeholder="Search by action, actor, target entity, or IP..."
//               value={search}
//               onChange={(event) => setSearch(event.target.value)}
//               className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] dark:border-slate-600 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[var(--primary-color)]"
//             />
//           </div>

//           {/* Date Filters */}
//           <div className="flex rounded-xl bg-slate-100 p-1 dark:bg-slate-900">
//             {(['ALL', 'TODAY', 'WEEK', 'MONTH'] as const).map((filter) => (
//               <button
//                 type="button"
//                 key={filter}
//                 onClick={() => setDateFilter(filter)}
//                 aria-pressed={dateFilter === filter}
//                 className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
//                   dateFilter === filter
//                     ? 'bg-primary text-white shadow-xs'
//                     : 'text-slate-600 hover:bg-primary-soft hover:text-primary dark:text-slate-400 dark:hover:text-white'
//                 }`}
//               >
//                 {filter === 'ALL'
//                   ? 'All Time'
//                   : filter === 'TODAY'
//                     ? 'Today'
//                     : filter === 'WEEK'
//                       ? '7 Days'
//                       : '30 Days'}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Secondary Filters */}
//         <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-3 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-300">
//           <div className="flex items-center gap-1.5">
//             <Filter className="h-3.5 w-3.5 text-slate-400" />
//             <label
//               htmlFor="audit-entity-filter"
//               className="font-semibold text-slate-500 dark:text-slate-400"
//             >
//               Entity:
//             </label>

//             <select
//               id="audit-entity-filter"
//               value={entityFilter}
//               onChange={(event) => setEntityFilter(event.target.value as typeof entityFilter)}
//               className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-slate-800 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
//             >
//               <option value="ALL">All Entities</option>
//               <option value="AUTH">Authentication</option>
//               <option value="CUSTOMER">Customers</option>
//               <option value="KYC">KYC Verification</option>
//               <option value="CATEGORY">Categories</option>
//               <option value="PRICING">Pricing</option>
//               <option value="BOOKING">Bookings</option>
//               <option value="SETTINGS">Settings</option>
//             </select>
//           </div>

//           <div className="flex items-center gap-1.5">
//             <label
//               htmlFor="audit-severity-filter"
//               className="font-semibold text-slate-500 dark:text-slate-400"
//             >
//               Severity:
//             </label>

//             <select
//               id="audit-severity-filter"
//               value={severityFilter}
//               onChange={(event) => setSeverityFilter(event.target.value as typeof severityFilter)}
//               className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-slate-800 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
//             >
//               <option value="ALL">All Levels</option>
//               <option value="INFO">Info</option>
//               <option value="WARNING">Warning</option>
//               <option value="CRITICAL">Critical</option>
//             </select>
//           </div>

//           <span className="ml-auto text-xs text-slate-500 dark:text-slate-400">
//             Showing{' '}
//             <strong className="font-bold text-slate-800 dark:text-slate-200">
//               {filteredLogs.length}
//             </strong>{' '}
//             matching entries
//           </span>
//         </div>
//       </div>

//       {/* Audit Logs Table */}
//       <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-colors dark:border-slate-700 dark:bg-slate-800">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left text-sm">
//             <thead className="border-b border-slate-100 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
//               <tr>
//                 <th scope="col" className="px-5 py-4">
//                   Timestamp
//                 </th>
//                 <th scope="col" className="px-5 py-4">
//                   Actor
//                 </th>
//                 <th scope="col" className="px-5 py-4">
//                   Action
//                 </th>
//                 <th scope="col" className="px-5 py-4">
//                   Target Entity
//                 </th>
//                 <th scope="col" className="px-5 py-4">
//                   Severity
//                 </th>
//                 <th scope="col" className="px-5 py-4">
//                   IP Address
//                 </th>
//                 <th scope="col" className="px-5 py-4 text-right">
//                   Details
//                 </th>
//               </tr>
//             </thead>

//             <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
//               {loading ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="px-6 py-14 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     <RefreshCw size={22} className="mx-auto mb-2 animate-spin text-primary" />
//                     Loading live audit trail...
//                   </td>
//                 </tr>
//               ) : filteredLogs.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="px-6 py-14 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     <ClipboardList className="mx-auto mb-2 h-8 w-8 text-slate-300 dark:text-slate-600" />
//                     No audit records match the selected filters.
//                   </td>
//                 </tr>
//               ) : (
//                 filteredLogs.map((log) => {
//                   const severity = severityConfig[log.severity]
//                   const SeverityIcon = severity.icon

//                   return (
//                     <tr
//                       key={log.id}
//                       onClick={() => setSelectedLog(log)}
//                       className="cursor-pointer transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-700/60"
//                     >
//                       <td className="whitespace-nowrap px-5 py-3.5">
//                         <div className="font-mono text-xs font-medium text-slate-900 dark:text-slate-100">
//                           {new Date(log.timestamp).toLocaleTimeString([], {
//                             hour: '2-digit',
//                             minute: '2-digit',
//                             second: '2-digit',
//                           })}
//                         </div>
//                         <div className="text-[11px] text-slate-400 dark:text-slate-500">
//                           {new Date(log.timestamp).toLocaleDateString([], {
//                             month: 'short',
//                             day: 'numeric',
//                             year: 'numeric',
//                           })}
//                         </div>
//                       </td>

//                       <td className="px-4 py-3.5">
//                         <div className="flex items-center gap-2.5">
//                           <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-700 text-xs font-bold text-white">
//                             {log.actor.name
//                               .split(' ')
//                               .map((namePart) => namePart[0])
//                               .join('')
//                               .slice(0, 2)}
//                           </div>
//                           <div>
//                             <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
//                               {log.actor.name}
//                             </div>
//                             <div className="text-[11px] text-slate-500 dark:text-slate-400">
//                               {log.actor.role}
//                             </div>
//                           </div>
//                         </div>
//                       </td>

//                       <td className="px-4 py-3.5">
//                         <span className="block text-xs font-medium text-slate-900 dark:text-slate-100">
//                           {log.actionLabel}
//                         </span>
//                         <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
//                           {log.action}
//                         </span>
//                       </td>

//                       <td className="px-4 py-3.5">
//                         <div className="text-xs font-medium text-slate-800 dark:text-slate-200">
//                           {log.entityName}
//                         </div>
//                         <div className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
//                           {log.entityType} &bull; {log.entityId}
//                         </div>
//                       </td>

//                       <td className="whitespace-nowrap px-4 py-3.5">
//                         <span
//                           className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ring-inset ${severity.bg} ${severity.text} ${severity.ring}`}
//                         >
//                           <SeverityIcon className="h-3 w-3" />
//                           {severity.label}
//                         </span>
//                       </td>

//                       <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-slate-500 dark:text-slate-400">
//                         {log.ipAddress || '—'}
//                       </td>

//                       <td className="whitespace-nowrap px-5 py-3.5 text-right">
//                         <button
//                           type="button"
//                           onClick={(event) => {
//                             event.stopPropagation()
//                             setSelectedLog(log)
//                           }}
//                           className="inline-flex items-center gap-1 rounded-lg border border-[var(--primary-color)] bg-white px-2.5 py-1 text-xs font-semibold text-primary transition hover:bg-primary hover:text-white dark:border-[var(--primary-color)] dark:bg-slate-900 dark:text-primary dark:hover:bg-primary dark:hover:text-white"
//                         >
//                           <Eye size={13} />
//                           Inspect
//                         </button>
//                       </td>
//                     </tr>
//                   )
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Log Detail Inspector Modal */}
//       {selectedLog && selectedSeverity && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
//           onClick={() => setSelectedLog(null)}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="audit-log-dialog-title"
//             className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-800"
//             onClick={(event) => event.stopPropagation()}
//           >
//             <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-700">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft font-mono text-xs font-bold text-primary">
//                   LOG
//                 </div>

//                 <div>
//                   <div className="flex flex-wrap items-center gap-2">
//                     <h3
//                       id="audit-log-dialog-title"
//                       className="text-lg font-bold text-slate-900 dark:text-white"
//                     >
//                       {selectedLog.actionLabel}
//                     </h3>

//                     <span
//                       className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold ${selectedSeverity.bg} ${selectedSeverity.text}`}
//                     >
//                       {selectedLog.severity}
//                     </span>
//                   </div>

//                   <p className="font-mono text-xs text-slate-400 dark:text-slate-500">
//                     Event ID: {selectedLog.id} &bull;{' '}
//                     {new Date(selectedLog.timestamp).toUTCString()}
//                   </p>
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 aria-label="Close audit log details"
//                 onClick={() => setSelectedLog(null)}
//                 className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white"
//               >
//                 <X size={19} />
//               </button>
//             </div>

//             <div className="mt-6 space-y-6 text-sm">
//               {/* Actor and Entity Information */}
//               <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-100 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-slate-900 sm:grid-cols-2">
//                 <div>
//                   <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
//                     Administrator Actor
//                   </span>
//                   <div className="mt-1 font-semibold text-slate-900 dark:text-white">
//                     {selectedLog.actor.name}
//                   </div>
//                   <div className="text-xs text-slate-500 dark:text-slate-400">
//                     {selectedLog.actor.role} ({selectedLog.actor.email})
//                   </div>
//                 </div>

//                 <div>
//                   <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
//                     Affected Entity
//                   </span>
//                   <div className="mt-1 font-semibold text-slate-900 dark:text-white">
//                     {selectedLog.entityName}
//                   </div>
//                   <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
//                     Type: {selectedLog.entityType} | ID: {selectedLog.entityId}
//                   </div>
//                 </div>

//                 <div>
//                   <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
//                     Client IP Address
//                   </span>
//                   <div className="mt-1 font-mono text-xs font-medium text-slate-800 dark:text-slate-200">
//                     {selectedLog.ipAddress || '—'}
//                   </div>
//                 </div>

//                 <div>
//                   <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
//                     User Agent
//                   </span>
//                   <div
//                     className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400"
//                     title={selectedLog.userAgent || 'Not available'}
//                   >
//                     {selectedLog.userAgent || 'Not available'}
//                   </div>
//                 </div>
//               </div>

//               {/* Event Description */}
//               <div>
//                 <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
//                   Event Description
//                 </h4>
//                 <p className="mt-1.5 whitespace-pre-wrap rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
//                   {selectedLog.description || 'No description available.'}
//                 </p>
//               </div>

//               {/* JSON Payload */}
//               <div>
//                 <div className="mb-1.5 flex items-center justify-between">
//                   <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
//                     Raw Event Payload (JSON)
//                   </h4>

//                   <button
//                     type="button"
//                     onClick={() => void handleCopyJson()}
//                     className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:opacity-80"
//                   >
//                     {copiedJson ? (
//                       <>
//                         <Check size={14} className="text-emerald-600 dark:text-emerald-400" />
//                         Copied!
//                       </>
//                     ) : (
//                       <>
//                         <Copy size={14} />
//                         Copy JSON
//                       </>
//                     )}
//                   </button>
//                 </div>

//                 <pre className="max-h-48 overflow-auto rounded-xl bg-slate-900 p-3.5 font-mono text-xs text-slate-100">
//                   {JSON.stringify(selectedLog, null, 2)}
//                 </pre>
//               </div>
//             </div>

//             {/* Modal Footer */}
//             <div className="mt-6 flex justify-end border-t border-slate-100 pt-3 dark:border-slate-700">
//               <button
//                 type="button"
//                 onClick={() => setSelectedLog(null)}
//                 className="btn-primary rounded-xl px-5 py-2 text-xs font-semibold transition"
//               >
//                 Close Inspector
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  ClipboardList,
  Search,
  Download,
  AlertTriangle,
  Info,
  User,
  Eye,
  X,
  Copy,
  Check,
  Filter,
  Server,
  Lock,
  RefreshCw,
  AlertCircle,
} from 'lucide-react'

import { fetchAuditLogs } from '../../services/auditLogService'
import type {
  AuditDateFilter,
  AuditEntityType,
  AuditLogItem,
  AuditSeverity,
} from '../../types/audit.types'

const severityConfig: Record<
  AuditSeverity,
  {
    label: string
    bg: string
    text: string
    ring: string
    icon: typeof Info
  }
> = {
  INFO: {
    label: 'Info',
    bg: 'bg-blue-50 dark:bg-blue-950/60',
    text: 'text-blue-700 dark:text-blue-300',
    ring: 'ring-blue-600/20 dark:ring-blue-400/30',
    icon: Info,
  },
  WARNING: {
    label: 'Warning',
    bg: 'bg-amber-50 dark:bg-amber-950/50',
    text: 'text-amber-800 dark:text-amber-300',
    ring: 'ring-amber-600/20 dark:ring-amber-400/30',
    icon: AlertTriangle,
  },
  CRITICAL: {
    label: 'Critical',
    bg: 'bg-rose-50 dark:bg-rose-950/50',
    text: 'text-rose-700 dark:text-rose-300',
    ring: 'ring-rose-600/20 dark:ring-rose-400/30',
    icon: AlertTriangle,
  },
}

export default function AuditLogs() {
  const [logs, setLogs] = useState<AuditLogItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [search, setSearch] = useState('')
  const [entityFilter, setEntityFilter] = useState<'ALL' | AuditEntityType>('ALL')
  const [severityFilter, setSeverityFilter] = useState<'ALL' | AuditSeverity>('ALL')
  const [dateFilter, setDateFilter] = useState<AuditDateFilter>('ALL')
  const [selectedLog, setSelectedLog] = useState<AuditLogItem | null>(null)
  const [copiedJson, setCopiedJson] = useState(false)

  const loadLogs = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const res = await fetchAuditLogs({
        entityType: entityFilter !== 'ALL' ? entityFilter : undefined,
        size: 100,
      })

      setLogs(res.logs)
    } catch (err: unknown) {
      const msg =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: unknown }).message)
          : 'Failed to load audit logs'

      setError(msg)
    } finally {
      setLoading(false)
    }
  }, [entityFilter])

  useEffect(() => {
    void loadLogs()
  }, [loadLogs])

  const filteredLogs = useMemo(() => {
    const now = Date.now()
    const oneDay = 24 * 60 * 60 * 1000
    const oneWeek = 7 * oneDay
    const oneMonth = 30 * oneDay

    return logs.filter((log) => {
      const logTime = new Date(log.timestamp).getTime()

      if (!Number.isFinite(logTime)) return false

      const age = now - logTime

      if (dateFilter === 'TODAY' && (age < 0 || age > oneDay)) return false
      if (dateFilter === 'WEEK' && (age < 0 || age > oneWeek)) return false
      if (dateFilter === 'MONTH' && (age < 0 || age > oneMonth)) return false

      if (entityFilter !== 'ALL' && log.entityType !== entityFilter) {
        return false
      }

      if (severityFilter !== 'ALL' && log.severity !== severityFilter) {
        return false
      }

      if (search.trim()) {
        const query = search.trim().toLowerCase()

        const matchSearch =
          log.actor.name.toLowerCase().includes(query) ||
          log.actor.email.toLowerCase().includes(query) ||
          log.actionLabel.toLowerCase().includes(query) ||
          log.entityName.toLowerCase().includes(query) ||
          log.entityId.toLowerCase().includes(query) ||
          log.ipAddress.toLowerCase().includes(query) ||
          log.id.toLowerCase().includes(query)

        if (!matchSearch) return false
      }

      return true
    })
  }, [logs, search, entityFilter, severityFilter, dateFilter])

  const totalEvents = logs.length
  const criticalEvents = logs.filter((log) => log.severity === 'CRITICAL').length
  const securityEvents = logs.filter((log) => log.entityType === 'AUTH').length
  const uniqueActors = new Set(logs.map((log) => log.actor.id)).size

  const exportCSV = () => {
    if (filteredLogs.length === 0) return

    const headers = [
      'Event ID',
      'Timestamp',
      'Actor',
      'Role',
      'Action',
      'Target Entity',
      'Severity',
      'IP Address',
    ]

    const escapeCsv = (value: string | number) => `"${String(value).replace(/"/g, '""')}"`

    const rows = filteredLogs.map((log) => [
      escapeCsv(log.id),
      escapeCsv(new Date(log.timestamp).toLocaleString()),
      escapeCsv(`${log.actor.name} (${log.actor.email})`),
      escapeCsv(log.actor.role),
      escapeCsv(log.actionLabel),
      escapeCsv(`${log.entityName} (${log.entityId})`),
      escapeCsv(log.severity),
      escapeCsv(log.ipAddress),
    ])

    const csvContent = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n')

    const blob = new Blob([csvContent], {
      type: 'text/csv;charset=utf-8;',
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = `dosth-audit-logs-${new Date().toISOString().slice(0, 10)}.csv`

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    URL.revokeObjectURL(url)
  }

  const handleCopyJson = async () => {
    if (!selectedLog) return

    try {
      await navigator.clipboard.writeText(JSON.stringify(selectedLog, null, 2))

      setCopiedJson(true)
      window.setTimeout(() => setCopiedJson(false), 2000)
    } catch {
      setCopiedJson(false)
      console.error('Unable to copy JSON')
    }
  }

  return (
    <div className="admin-page-background min-h-screen p-4 sm:p-6">
      {/* Page Header */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-200/70 bg-gradient-to-r from-[#F2F6FF] via-white to-[#EDF3FF] p-4 shadow-sm dark:border-[#34445E] dark:from-[#202D43] dark:via-[#202D43] dark:to-[#263852]">
        <div className="pointer-events-none absolute -right-10 -top-20 h-48 w-48 rounded-full bg-blue-200/30 blur-3xl dark:bg-blue-500/10" />

        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <ClipboardList className="h-6 w-6" />
            </div>

            <div className="min-w-0">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Audit Logs
              </h1>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Immutable historical record of administrative actions, role updates, and system
                events.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void loadLogs()}
              disabled={loading}
              className="btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-sm transition disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
              <span>Refresh</span>
            </button>

            <button
              type="button"
              onClick={exportCSV}
              disabled={filteredLogs.length === 0}
              className="btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-sm transition disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Download className="h-4 w-4" />
              Export to CSV
            </button>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mt-5 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300">
          <AlertCircle size={18} className="shrink-0" />

          <span>{error}</span>

          <button
            type="button"
            onClick={() => void loadLogs()}
            className="ml-auto shrink-0 font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Statistics Cards */}
      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {/* Total Logs */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors dark:border-slate-700 dark:bg-slate-800">
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Total Recorded Logs
            </span>

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <Server className="h-5 w-5" />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-3xl font-bold text-slate-900 dark:text-white">
              {loading ? '...' : totalEvents}
            </span>

            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              events in audit ledger
            </span>
          </div>
        </div>

        {/* Auth & Security */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors dark:border-slate-700 dark:bg-slate-800">
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Auth &amp; Security
            </span>

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
              <Lock className="h-5 w-5" />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-3xl font-bold text-slate-900 dark:text-white">
              {loading ? '...' : securityEvents}
            </span>

            <span className="text-xs text-slate-500 dark:text-slate-400">
              sign-ins &amp; 2FA checks
            </span>
          </div>
        </div>

        {/* High Severity */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors dark:border-slate-700 dark:bg-slate-800">
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              High Severity Actions
            </span>

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400">
              <AlertTriangle className="h-5 w-5" />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-3xl font-bold text-slate-900 dark:text-white">
              {loading ? '...' : criticalEvents}
            </span>

            <span className="text-xs font-medium text-rose-600 dark:text-rose-400">
              suspensions &amp; policy changes
            </span>
          </div>
        </div>

        {/* Active Admin Actors */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors dark:border-slate-700 dark:bg-slate-800">
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Active Admin Actors
            </span>

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600 dark:bg-purple-950/60 dark:text-purple-400">
              <User className="h-5 w-5" />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-3xl font-bold text-slate-900 dark:text-white">
              {loading ? '...' : uniqueActors}
            </span>

            <span className="text-xs text-slate-500 dark:text-slate-400">
              administrators active
            </span>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mt-5 space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors dark:border-slate-700 dark:bg-slate-800">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Search */}
          <div className="relative w-full max-w-xl flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />

            <input
              type="text"
              placeholder="Search by actor, action, target entity, or IP..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] dark:border-slate-600 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[var(--primary-color)]"
            />
          </div>

          {/* Date Filters */}
          <div className="flex w-fit max-w-full flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-900">
            {(['ALL', 'TODAY', 'WEEK', 'MONTH'] as const).map((filter) => (
              <button
                type="button"
                key={filter}
                onClick={() => setDateFilter(filter)}
                className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium transition ${
                  dateFilter === filter
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-slate-600 hover:bg-primary-soft hover:text-primary dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {filter === 'ALL'
                  ? 'All Time'
                  : filter === 'TODAY'
                    ? 'Today'
                    : filter === 'WEEK'
                      ? '7 Days'
                      : '30 Days'}
              </button>
            ))}
          </div>
        </div>

        {/* Secondary Filters */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-slate-100 pt-4 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-300">
          <div className="flex items-center gap-2">
            <Filter className="h-3.5 w-3.5 text-slate-400" />

            <span className="font-semibold text-slate-500 dark:text-slate-400">Entity:</span>

            <select
              value={entityFilter}
              onChange={(event) => setEntityFilter(event.target.value as typeof entityFilter)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-800 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
            >
              <option value="ALL">All Entities</option>
              <option value="AUTH">Authentication</option>
              <option value="CUSTOMER">Customers</option>
              <option value="HELPER">Helpers</option>
              <option value="KYC">KYC Verification</option>
              <option value="CATEGORY">Categories</option>
              <option value="PRICING">Pricing</option>
              <option value="BOOKING">Bookings</option>
              <option value="SETTINGS">Settings</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-500 dark:text-slate-400">Severity:</span>

            <select
              value={severityFilter}
              onChange={(event) => setSeverityFilter(event.target.value as typeof severityFilter)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-800 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
            >
              <option value="ALL">All Levels</option>
              <option value="INFO">Info</option>
              <option value="WARNING">Warning</option>
              <option value="CRITICAL">Critical</option>
            </select>
          </div>

          <span className="ml-auto text-slate-400 dark:text-slate-500">
            Showing{' '}
            <strong className="text-slate-700 dark:text-slate-200">{filteredLogs.length}</strong>{' '}
            matching entries
          </span>
        </div>
      </div>

      {/* Audit Logs Table */}
      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-colors dark:border-slate-700 dark:bg-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="border-b border-slate-100 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
              <tr>
                <th className="px-5 py-4">Timestamp</th>
                <th className="px-5 py-4">Actor</th>
                <th className="px-5 py-4">Action</th>
                <th className="px-5 py-4">Target Entity</th>
                <th className="px-5 py-4">Severity</th>
                <th className="px-5 py-4">IP Address</th>
                <th className="px-5 py-4 text-right">Details</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {loading ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-14 text-center text-slate-500 dark:text-slate-400"
                  >
                    <RefreshCw size={22} className="mx-auto mb-3 animate-spin text-primary" />
                    Loading live audit trail...
                  </td>
                </tr>
              ) : filteredLogs.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-14 text-center text-slate-500 dark:text-slate-400"
                  >
                    No audit records match the selected filters.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => {
                  const sev = severityConfig[log.severity]
                  const SevIcon = sev.icon

                  return (
                    <tr
                      key={log.id}
                      onClick={() => setSelectedLog(log)}
                      className="cursor-pointer transition hover:bg-slate-50/70 dark:hover:bg-slate-700/60"
                    >
                      <td className="whitespace-nowrap px-5 py-4">
                        <div className="font-mono text-xs font-medium text-slate-900 dark:text-slate-100">
                          {new Date(log.timestamp).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                            second: '2-digit',
                          })}
                        </div>

                        <div className="mt-1 text-[11px] text-slate-400 dark:text-slate-500">
                          {new Date(log.timestamp).toLocaleDateString([], {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-700 text-xs font-bold text-white">
                            {log.actor.name
                              .split(' ')
                              .map((name) => name[0])
                              .join('')
                              .slice(0, 2)}
                          </div>

                          <div>
                            <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                              {log.actor.name}
                            </div>

                            <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                              {log.actor.role}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span className="block text-xs font-medium text-slate-900 dark:text-slate-100">
                          {log.actionLabel}
                        </span>

                        <span className="mt-1 block font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          {log.action}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="text-xs font-medium text-slate-800 dark:text-slate-200">
                          {log.entityName}
                        </div>

                        <div className="mt-1 font-mono text-[11px] text-slate-400 dark:text-slate-500">
                          {log.entityType} • {log.entityId}
                        </div>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ring-1 ring-inset ${sev.bg} ${sev.text} ${sev.ring}`}
                        >
                          <SevIcon className="h-3 w-3" />
                          {sev.label}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 font-mono text-xs text-slate-500 dark:text-slate-400">
                        {log.ipAddress}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation()
                            setSelectedLog(log)
                          }}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--primary-color)] bg-white px-3 py-2 text-xs font-semibold text-primary transition hover:bg-primary hover:text-white dark:border-[var(--primary-color)] dark:bg-slate-900 dark:text-primary dark:hover:bg-primary dark:hover:text-white"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Inspect
                        </button>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Log Detail Inspector Modal */}
      {selectedLog && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedLog(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="audit-log-modal-title"
            onClick={(event) => event.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-800"
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-700">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft font-mono text-xs font-bold text-primary">
                  LOG
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3
                      id="audit-log-modal-title"
                      className="text-lg font-bold text-slate-900 dark:text-white"
                    >
                      {selectedLog.actionLabel}
                    </h3>

                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold ${
                        severityConfig[selectedLog.severity].bg
                      } ${severityConfig[selectedLog.severity].text}`}
                    >
                      {selectedLog.severity}
                    </span>
                  </div>

                  <p className="mt-1 break-all font-mono text-xs text-slate-400 dark:text-slate-500">
                    Event ID: {selectedLog.id} • {new Date(selectedLog.timestamp).toUTCString()}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedLog(null)}
                aria-label="Close inspector"
                className="shrink-0 rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6 text-sm">
              {/* Actor and Entity Information */}
              <div className="grid grid-cols-1 gap-5 rounded-xl border border-slate-100 bg-slate-50/80 p-5 dark:border-slate-700 dark:bg-slate-900 sm:grid-cols-2">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Administrator Actor
                  </span>

                  <div className="mt-2 font-semibold text-slate-900 dark:text-white">
                    {selectedLog.actor.name}
                  </div>

                  <div className="mt-1 break-all text-xs text-slate-500 dark:text-slate-400">
                    {selectedLog.actor.role} ({selectedLog.actor.email})
                  </div>
                </div>

                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Affected Entity
                  </span>

                  <div className="mt-2 font-semibold text-slate-900 dark:text-white">
                    {selectedLog.entityName}
                  </div>

                  <div className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                    Type: {selectedLog.entityType} | ID: {selectedLog.entityId}
                  </div>
                </div>

                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Client IP Address
                  </span>

                  <div className="mt-2 break-all font-mono text-xs font-medium text-slate-800 dark:text-slate-200">
                    {selectedLog.ipAddress}
                  </div>
                </div>

                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    User Agent
                  </span>

                  <div
                    className="mt-2 break-words text-xs text-slate-500 dark:text-slate-400"
                    title={selectedLog.userAgent}
                  >
                    {selectedLog.userAgent}
                  </div>
                </div>
              </div>

              {/* Event Description */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Event Description
                </h4>

                <p className="mt-2 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
                  {selectedLog.description}
                </p>
              </div>

              {/* JSON Payload */}
              <div>
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Raw Event Payload (JSON)
                  </h4>

                  <button
                    type="button"
                    onClick={() => void handleCopyJson()}
                    className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-primary transition hover:opacity-80"
                  >
                    {copiedJson ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy JSON</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="max-h-56 overflow-auto rounded-xl bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
                  {JSON.stringify(selectedLog, null, 2)}
                </pre>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="mt-6 flex justify-end border-t border-slate-100 pt-4 dark:border-slate-700">
              <button
                type="button"
                onClick={() => setSelectedLog(null)}
                className="btn-primary rounded-xl px-5 py-2.5 text-sm font-semibold transition"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
