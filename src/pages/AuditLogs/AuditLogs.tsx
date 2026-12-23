// import { useEffect, useMemo, useState } from 'react'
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
//     bg: 'bg-blue-50 dark:bg-blue-950/60',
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

//   const loadLogs = async () => {
//     setLoading(true)
//     setError(null)

//     try {
//       const res = await fetchAuditLogs({
//         entityType: entityFilter !== 'ALL' ? entityFilter : undefined,
//         size: 100,
//       })

//       setLogs(res.logs)
//     } catch (err: unknown) {
//       const msg =
//         err && typeof err === 'object' && 'message' in err
//           ? String((err as { message: unknown }).message)
//           : 'Failed to load audit logs'

//       setError(msg)
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => {
//     loadLogs()
//   }, [entityFilter])

//   const filteredLogs = useMemo(() => {
//     const now = Date.now()
//     const oneDay = 24 * 60 * 60 * 1000
//     const oneWeek = 7 * oneDay
//     const oneMonth = 30 * oneDay

//     return logs.filter((log) => {
//       const logTime = new Date(log.timestamp).getTime()

//       if (dateFilter === 'TODAY' && now - logTime > oneDay) return false
//       if (dateFilter === 'WEEK' && now - logTime > oneWeek) return false
//       if (dateFilter === 'MONTH' && now - logTime > oneMonth) return false

//       if (entityFilter !== 'ALL' && log.entityType !== entityFilter) return false
//       if (severityFilter !== 'ALL' && log.severity !== severityFilter) return false

//       if (search.trim()) {
//         const query = search.toLowerCase()

//         const matchSearch =
//           log.actor.name.toLowerCase().includes(query) ||
//           log.actor.email.toLowerCase().includes(query) ||
//           log.actionLabel.toLowerCase().includes(query) ||
//           log.entityName.toLowerCase().includes(query) ||
//           log.entityId.toLowerCase().includes(query) ||
//           log.ipAddress.includes(query) ||
//           log.id.toLowerCase().includes(query)

//         if (!matchSearch) return false
//       }

//       return true
//     })
//   }, [logs, search, entityFilter, severityFilter, dateFilter])

//   const totalEvents = logs.length
//   const criticalEvents = logs.filter((l) => l.severity === 'CRITICAL').length
//   const securityEvents = logs.filter((l) => l.entityType === 'AUTH').length
//   const uniqueActors = new Set(logs.map((l) => l.actor.id)).size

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

//     const rows = filteredLogs.map((l) => [
//       l.id,
//       new Date(l.timestamp).toLocaleString(),
//       `"${l.actor.name} (${l.actor.email})"`,
//       l.actor.role,
//       `"${l.actionLabel}"`,
//       `"${l.entityName} (${l.entityId})"`,
//       l.severity,
//       l.ipAddress,
//     ])

//     const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')

//     const blob = new Blob([csvContent], {
//       type: 'text/csv;charset=utf-8;',
//     })

//     const url = URL.createObjectURL(blob)
//     const link = document.createElement('a')

//     link.href = url
//     link.download = `dosth-audit-logs-${new Date().toISOString().slice(0, 10)}.csv`
//     link.click()

//     URL.revokeObjectURL(url)
//   }

//   const handleCopyJson = async () => {
//     if (!selectedLog) return

//     try {
//       await navigator.clipboard.writeText(JSON.stringify(selectedLog, null, 2))

//       setCopiedJson(true)
//       setTimeout(() => setCopiedJson(false), 2000)
//     } catch {
//       console.error('Unable to copy JSON')
//     }
//   }

//   return (
//     <div className="audit-logs-page space-y-6 text-slate-900 dark:text-slate-100">
//       {/* Header */}
//       <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//         <div className="flex items-center gap-3">
//           {/* <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700 shadow-sm dark:bg-indigo-950 dark:text-indigo-300"> */}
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
//             onClick={loadLogs}
//             disabled={loading}
//             // className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-xs hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
//             className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold shadow-xs disabled:opacity-50"
//           >
//             <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
//             <span>Refresh</span>
//           </button>

//           <button
//             onClick={exportCSV}
//             // className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-indigo-400"
//             className="btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold shadow-xs transition"
//           >
//             <Download className="h-4 w-4" />
//             Export to CSV
//           </button>
//         </div>
//       </div>

//       {/* Error Message */}
//       {error && (
//         <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300">
//           <AlertCircle size={18} className="shrink-0" />
//           <span>{error}</span>
//           <button onClick={loadLogs} className="ml-auto font-semibold underline">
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
//             {/* <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400"> */}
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
//               Auth & Security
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
//               sign-ins & 2FA checks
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
//               suspensions & policy changes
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
//           {/* Search */}
//           <div className="relative max-w-md flex-1">
//             <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />

//             <input
//               type="text"
//               placeholder="Search by actor, action, target entity, or IP..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               // className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100 dark:border-slate-600 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:bg-slate-900 dark:focus:ring-indigo-950"
//               className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] dark:border-slate-600 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[var(--primary-color)]"
//             />
//           </div>

//           {/* Date Filters */}
//           <div className="flex rounded-xl bg-slate-100 p-1 dark:bg-slate-900">
//             {(['ALL', 'TODAY', 'WEEK', 'MONTH'] as const).map((filter) => (
//               <button
//                 key={filter}
//                 onClick={() => setDateFilter(filter)}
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
//             <span className="font-semibold text-slate-500 dark:text-slate-400">Entity:</span>

//             <select
//               value={entityFilter}
//               onChange={(e) => setEntityFilter(e.target.value as typeof entityFilter)}
//               // className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:focus:border-indigo-400"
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
//             <span className="font-semibold text-slate-500 dark:text-slate-400">Severity:</span>

//             <select
//               value={severityFilter}
//               onChange={(e) => setSeverityFilter(e.target.value as typeof severityFilter)}
//               // className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:focus:border-indigo-400"
//               className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-slate-800 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
//             >
//               <option value="ALL">All Levels</option>
//               <option value="INFO">Info</option>
//               <option value="WARNING">Warning</option>
//               <option value="CRITICAL">Critical</option>
//             </select>
//           </div>

//           <span className="ml-auto text-slate-400 dark:text-slate-500">
//             Showing{' '}
//             <strong className="text-slate-700 dark:text-slate-200">{filteredLogs.length}</strong>{' '}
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
//                 <th className="px-5 py-3.5">Timestamp</th>
//                 <th className="px-4 py-3.5">Actor</th>
//                 <th className="px-4 py-3.5">Action</th>
//                 <th className="px-4 py-3.5">Target Entity</th>
//                 <th className="px-4 py-3.5">Severity</th>
//                 <th className="px-4 py-3.5">IP Address</th>
//                 <th className="px-5 py-3.5 text-right">Details</th>
//               </tr>
//             </thead>

//             <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
//               {loading ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="px-6 py-12 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     <RefreshCw
//                       size={22}
//                       // className="mx-auto mb-2 animate-spin text-indigo-600 dark:text-indigo-400"
//                       className="mx-auto mb-2 animate-spin text-primary"
//                     />
//                     Loading live audit trail...
//                   </td>
//                 </tr>
//               ) : filteredLogs.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="px-6 py-12 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     No audit records match the selected filters.
//                   </td>
//                 </tr>
//               ) : (
//                 filteredLogs.map((log) => {
//                   const sev = severityConfig[log.severity]
//                   const SevIcon = sev.icon

//                   return (
//                     <tr
//                       key={log.id}
//                       onClick={() => setSelectedLog(log)}
//                       className="cursor-pointer transition hover:bg-slate-50/70 dark:hover:bg-slate-700/60"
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
//                               .map((n) => n[0])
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
//                           {log.entityType} • {log.entityId}
//                         </div>
//                       </td>

//                       <td className="whitespace-nowrap px-4 py-3.5">
//                         <span
//                           className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ring-inset ${sev.bg} ${sev.text} ${sev.ring}`}
//                         >
//                           <SevIcon className="h-3 w-3" />
//                           {sev.label}
//                         </span>
//                       </td>

//                       <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-slate-500 dark:text-slate-400">
//                         {log.ipAddress}
//                       </td>

//                       <td className="whitespace-nowrap px-5 py-3.5 text-right">
//                         <button
//                           type="button"
//                           onClick={(e) => {
//                             e.stopPropagation()
//                             setSelectedLog(log)
//                           }}
//                           // className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-indigo-600 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-indigo-300"
//                           className="inline-flex items-center gap-1 rounded-lg border border-[var(--primary-color)] bg-white px-2.5 py-1 text-xs font-semibold text-primary transition hover:bg-primary hover:text-white dark:border-[var(--primary-color)] dark:bg-slate-900 dark:text-primary dark:hover:bg-primary dark:hover:text-white"
//                         >
//                           <Eye className="h-3.5 w-3.5" />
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
//       {selectedLog && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
//           <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-800">
//             <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-700">
//               <div className="flex items-center gap-3">
//                 {/* <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 font-mono text-xs font-bold text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300"> */}
//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft font-mono text-xs font-bold text-primary">
//                   LOG
//                 </div>

//                 <div>
//                   <div className="flex items-center gap-2">
//                     <h3 className="text-lg font-bold text-slate-900 dark:text-white">
//                       {selectedLog.actionLabel}
//                     </h3>

//                     <span
//                       className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold ${
//                         severityConfig[selectedLog.severity].bg
//                       } ${severityConfig[selectedLog.severity].text}`}
//                     >
//                       {selectedLog.severity}
//                     </span>
//                   </div>

//                   <p className="font-mono text-xs text-slate-400 dark:text-slate-500">
//                     Event ID: {selectedLog.id} • {new Date(selectedLog.timestamp).toUTCString()}
//                   </p>
//                 </div>
//               </div>

//               <button
//                 onClick={() => setSelectedLog(null)}
//                 className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white"
//               >
//                 <X className="h-5 w-5" />
//               </button>
//             </div>

//             <div className="mt-5 space-y-5 text-sm">
//               {/* Actor and Entity Information */}
//               <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-100 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-slate-900 sm:grid-cols-2">
//                 <div>
//                   <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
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
//                   <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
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
//                   <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
//                     Client IP Address
//                   </span>
//                   <div className="mt-1 font-mono text-xs font-medium text-slate-800 dark:text-slate-200">
//                     {selectedLog.ipAddress}
//                   </div>
//                 </div>

//                 <div>
//                   <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
//                     User Agent
//                   </span>
//                   <div
//                     className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400"
//                     title={selectedLog.userAgent}
//                   >
//                     {selectedLog.userAgent}
//                   </div>
//                 </div>
//               </div>

//               {/* Event Description */}
//               <div>
//                 <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
//                   Event Description
//                 </h4>
//                 <p className="mt-1.5 rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
//                   {selectedLog.description}
//                 </p>
//               </div>

//               {/* JSON Payload */}
//               <div>
//                 <div className="mb-1.5 flex items-center justify-between">
//                   <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
//                     Raw Event Payload (JSON)
//                   </h4>

//                   <button
//                     onClick={handleCopyJson}
//                     // className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300"
//                     className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:opacity-80"
//                   >
//                     {copiedJson ? (
//                       <>
//                         <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
//                         <span>Copied!</span>
//                       </>
//                     ) : (
//                       <>
//                         <Copy className="h-3.5 w-3.5" />
//                         <span>Copy JSON</span>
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
//                 onClick={() => setSelectedLog(null)}
//                 // className="rounded-xl bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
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

import { useEffect, useMemo, useState } from 'react'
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
    bg: 'bg-blue-50 dark:bg-blue-950/50',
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

const cardClass =
  'rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-colors dark:border-[#34445E] dark:bg-[#202D43]'

const inputClass =
  'rounded-xl border border-slate-200 bg-slate-50 text-slate-800 outline-none transition focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] dark:border-[#40516C] dark:bg-[#17243A] dark:text-slate-100 dark:placeholder:text-slate-500'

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

  const loadLogs = async () => {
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
  }

  useEffect(() => {
    loadLogs()
  }, [entityFilter])

  const filteredLogs = useMemo(() => {
    const now = Date.now()
    const oneDay = 24 * 60 * 60 * 1000
    const oneWeek = 7 * oneDay
    const oneMonth = 30 * oneDay

    return logs.filter((log) => {
      const logTime = new Date(log.timestamp).getTime()

      if (dateFilter === 'TODAY' && (now - logTime > oneDay || logTime > now)) {
        return false
      }

      if (dateFilter === 'WEEK' && (now - logTime > oneWeek || logTime > now)) {
        return false
      }

      if (dateFilter === 'MONTH' && (now - logTime > oneMonth || logTime > now)) {
        return false
      }

      if (entityFilter !== 'ALL' && log.entityType !== entityFilter) return false
      if (severityFilter !== 'ALL' && log.severity !== severityFilter) return false

      if (search.trim()) {
        const query = search.toLowerCase()

        const matchSearch =
          log.actor.name.toLowerCase().includes(query) ||
          log.actor.email.toLowerCase().includes(query) ||
          log.actionLabel.toLowerCase().includes(query) ||
          log.entityName.toLowerCase().includes(query) ||
          log.entityId.toLowerCase().includes(query) ||
          log.ipAddress.includes(query) ||
          log.id.toLowerCase().includes(query)

        if (!matchSearch) return false
      }

      return true
    })
  }, [logs, search, entityFilter, severityFilter, dateFilter])

  const totalEvents = logs.length
  const criticalEvents = logs.filter((l) => l.severity === 'CRITICAL').length
  const securityEvents = logs.filter((l) => l.entityType === 'AUTH').length
  const uniqueActors = new Set(logs.map((l) => l.actor.id)).size

  const exportCSV = () => {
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

    const rows = filteredLogs.map((l) => [
      l.id,
      new Date(l.timestamp).toLocaleString(),
      `"${l.actor.name} (${l.actor.email})"`,
      l.actor.role,
      `"${l.actionLabel}"`,
      `"${l.entityName} (${l.entityId})"`,
      l.severity,
      l.ipAddress,
    ])

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')

    const blob = new Blob([csvContent], {
      type: 'text/csv;charset=utf-8;',
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = `dosth-audit-logs-${new Date().toISOString().slice(0, 10)}.csv`
    link.click()

    URL.revokeObjectURL(url)
  }

  const handleCopyJson = async () => {
    if (!selectedLog) return

    try {
      await navigator.clipboard.writeText(JSON.stringify(selectedLog, null, 2))

      setCopiedJson(true)
      setTimeout(() => setCopiedJson(false), 2000)
    } catch {
      console.error('Unable to copy JSON')
    }
  }

  return (
    //   <div className="audit-logs-page space-y-5 text-slate-900 dark:text-slate-100">
    // return (
    <div className="admin-page-background min-h-screen p-4 sm:p-6">
      {/* Page Header */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-200/70 bg-gradient-to-r from-[#F2F6FF] via-white to-[#EDF3FF] p-4 shadow-sm dark:border-[#34445E] dark:from-[#202D43] dark:via-[#202D43] dark:to-[#263852]">
        <div className="pointer-events-none absolute -right-10 -top-20 h-48 w-48 rounded-full bg-blue-200/30 blur-3xl dark:bg-blue-500/10" />

        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <ClipboardList className="h-6 w-6" />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Audit Logs
              </h1>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                Immutable historical record of administrative actions, role updates, and system
                events.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={loadLogs}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-[var(--primary-color)] hover:text-primary disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#40516C] dark:bg-[#17243A] dark:text-slate-200"
            >
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
              Refresh
            </button>

            <button
              type="button"
              onClick={exportCSV}
              disabled={filteredLogs.length === 0}
              style={{ backgroundColor: 'var(--primary-color)' }}
              className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Download size={15} />
              Export to CSV
            </button>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300">
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>

          <button type="button" onClick={loadLogs} className="ml-auto font-semibold underline">
            Retry
          </button>
        </div>
      )}

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {/* Total Logs */}
        <div
          className={`${cardClass} bg-gradient-to-br from-white to-blue-50/70 dark:from-[#202D43] dark:to-[#223651]`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Total Recorded Logs
            </span>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <Server size={19} />
            </div>
          </div>

          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              {loading ? '...' : totalEvents}
            </span>
          </div>

          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            events in audit ledger
          </p>
        </div>

        {/* Auth and Security */}
        <div
          className={`${cardClass} bg-gradient-to-br from-white to-emerald-50/70 dark:from-[#202D43] dark:to-[#203B3A]`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Auth &amp; Security
            </span>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
              <Lock size={19} />
            </div>
          </div>

          <div className="mt-2">
            <span className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              {loading ? '...' : securityEvents}
            </span>
          </div>

          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            sign-ins &amp; 2FA checks
          </p>
        </div>

        {/* High Severity */}
        <div
          className={`${cardClass} bg-gradient-to-br from-white to-rose-50/70 dark:from-[#202D43] dark:to-[#3A2938]`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              High Severity Actions
            </span>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400">
              <AlertTriangle size={19} />
            </div>
          </div>

          <div className="mt-2">
            <span className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              {loading ? '...' : criticalEvents}
            </span>
          </div>

          <p className="mt-0.5 text-xs text-rose-600 dark:text-rose-400">
            suspensions &amp; policy changes
          </p>
        </div>

        {/* Active Actors */}
        <div
          className={`${cardClass} bg-gradient-to-br from-white to-violet-50/70 dark:from-[#202D43] dark:to-[#342C49]`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Active Admin Actors
            </span>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-950/60 dark:text-violet-400">
              <User size={19} />
            </div>
          </div>

          <div className="mt-2">
            <span className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              {loading ? '...' : uniqueActors}
            </span>
          </div>

          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">administrators active</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className={cardClass}>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Search */}
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

            <input
              type="text"
              placeholder="Search by action, actor, target entity, or IP..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={`${inputClass} w-full py-2.5 pl-10 pr-4 text-xs`}
            />
          </div>

          {/* Date Filters */}
          <div className="flex w-full items-center gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1 dark:bg-[#17243A] lg:w-auto">
            {(['ALL', 'TODAY', 'WEEK', 'MONTH'] as const).map((filter) => {
              const active = dateFilter === filter

              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setDateFilter(filter)}
                  style={active ? { backgroundColor: 'var(--primary-color)' } : undefined}
                  className={`shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                    active
                      ? 'text-white shadow-sm'
                      : 'text-slate-600 hover:bg-white hover:text-primary dark:text-slate-400 dark:hover:bg-[#263852] dark:hover:text-white'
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
              )
            })}
          </div>
        </div>

        {/* Secondary Filters */}
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-slate-100 pt-3 text-xs dark:border-[#34445E]">
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-slate-400" />

            <label
              htmlFor="audit-entity-filter"
              className="font-semibold text-slate-500 dark:text-slate-400"
            >
              Entity:
            </label>

            <select
              id="audit-entity-filter"
              value={entityFilter}
              onChange={(e) => setEntityFilter(e.target.value as typeof entityFilter)}
              className={`${inputClass} cursor-pointer px-3 py-2 text-xs`}
            >
              <option value="ALL">All Entities</option>
              <option value="AUTH">Authentication</option>
              <option value="CUSTOMER">Customers</option>
              <option value="KYC">KYC Verification</option>
              <option value="CATEGORY">Categories</option>
              <option value="PRICING">Pricing</option>
              <option value="BOOKING">Bookings</option>
              <option value="SETTINGS">Settings</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="audit-severity-filter"
              className="font-semibold text-slate-500 dark:text-slate-400"
            >
              Severity:
            </label>

            <select
              id="audit-severity-filter"
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value as typeof severityFilter)}
              className={`${inputClass} cursor-pointer px-3 py-2 text-xs`}
            >
              <option value="ALL">All Levels</option>
              <option value="INFO">Info</option>
              <option value="WARNING">Warning</option>
              <option value="CRITICAL">Critical</option>
            </select>
          </div>

          <span className="ml-auto text-xs text-slate-500 dark:text-slate-400">
            Showing{' '}
            <strong className="font-bold text-slate-800 dark:text-slate-200">
              {filteredLogs.length}
            </strong>{' '}
            matching entries
          </span>
        </div>
      </div>

      {/* Audit Logs Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-[#34445E] dark:bg-[#202D43]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-[10px] font-bold uppercase tracking-wide text-slate-600 dark:border-[#34445E] dark:bg-[#17243A] dark:text-slate-400">
              <tr>
                <th className="px-5 py-3.5">Timestamp</th>
                <th className="px-4 py-3.5">Actor</th>
                <th className="px-4 py-3.5">Action</th>
                <th className="px-4 py-3.5">Target Entity</th>
                <th className="px-4 py-3.5">Severity</th>
                <th className="px-4 py-3.5">IP Address</th>
                <th className="px-5 py-3.5 text-right">Details</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 dark:divide-[#34445E]">
              {loading ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-14 text-center text-slate-500 dark:text-slate-400"
                  >
                    <RefreshCw size={22} className="mx-auto mb-2 animate-spin text-primary" />
                    Loading live audit trail...
                  </td>
                </tr>
              ) : filteredLogs.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-14 text-center text-slate-500 dark:text-slate-400"
                  >
                    <ClipboardList className="mx-auto mb-2 h-8 w-8 text-slate-300 dark:text-slate-600" />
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
                      className="cursor-pointer transition-colors hover:bg-slate-50/80 dark:hover:bg-[#263852]"
                    >
                      {/* Timestamp */}
                      <td className="whitespace-nowrap px-5 py-3">
                        <div className="font-mono text-[11px] font-semibold text-slate-800 dark:text-slate-100">
                          {new Date(log.timestamp).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                            second: '2-digit',
                          })}
                        </div>

                        <div className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                          {new Date(log.timestamp).toLocaleDateString([], {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </div>
                      </td>

                      {/* Actor */}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#263D5C] text-[11px] font-bold text-white dark:bg-[#3B5275]">
                            {log.actor.name
                              .split(' ')
                              .map((n) => n[0])
                              .join('')
                              .slice(0, 2)}
                          </div>

                          <div className="min-w-0">
                            <div className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                              {log.actor.name}
                            </div>

                            <div className="text-[10px] uppercase text-slate-500 dark:text-slate-400">
                              {log.actor.role}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Action */}
                      <td className="px-4 py-3">
                        <span className="block text-xs font-semibold text-slate-800 dark:text-slate-100">
                          {log.actionLabel}
                        </span>

                        <span className="mt-0.5 block font-mono text-[10px] text-slate-500 dark:text-slate-400">
                          {log.action}
                        </span>
                      </td>

                      {/* Entity */}
                      <td className="px-4 py-3">
                        <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                          {log.entityName}
                        </div>

                        <div className="mt-0.5 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                          {log.entityType} • {log.entityId}
                        </div>
                      </td>

                      {/* Severity */}
                      <td className="whitespace-nowrap px-4 py-3">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ring-1 ring-inset ${sev.bg} ${sev.text} ${sev.ring}`}
                        >
                          <SevIcon className="h-3 w-3" />
                          {sev.label}
                        </span>
                      </td>

                      {/* IP Address */}
                      <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-400">
                        {log.ipAddress || '—'}
                      </td>

                      {/* Details */}
                      <td className="whitespace-nowrap px-5 py-3 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            setSelectedLog(log)
                          }}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-700 shadow-sm transition hover:border-[var(--primary-color)] hover:bg-primary-soft hover:text-primary dark:border-[#40516C] dark:bg-[#17243A] dark:text-slate-200 dark:hover:border-[var(--primary-color)] dark:hover:bg-[#263852] dark:hover:text-white"
                        >
                          <Eye size={13} />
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
            aria-labelledby="audit-detail-title"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-[#40516C] dark:bg-[#202D43] sm:p-6"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-[#34445E]">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft font-mono text-xs font-bold text-primary">
                  LOG
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3
                      id="audit-detail-title"
                      className="text-base font-bold text-slate-900 dark:text-white sm:text-lg"
                    >
                      {selectedLog.actionLabel}
                    </h3>

                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold ${severityConfig[selectedLog.severity].bg} ${severityConfig[selectedLog.severity].text}`}
                    >
                      {selectedLog.severity}
                    </span>
                  </div>

                  <p className="mt-1 break-all font-mono text-[10px] text-slate-500 dark:text-slate-400 sm:text-xs">
                    Event ID: {selectedLog.id} • {new Date(selectedLog.timestamp).toUTCString()}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedLog(null)}
                aria-label="Close audit log details"
                className="shrink-0 rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-[#34445E] dark:hover:text-white"
              >
                <X size={19} />
              </button>
            </div>

            <div className="mt-5 space-y-5 text-sm">
              {/* Actor and Entity Information */}
              <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-100 bg-slate-50/80 p-4 dark:border-[#34445E] dark:bg-[#17243A] sm:grid-cols-2">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Administrator Actor
                  </span>

                  <div className="mt-1 font-semibold text-slate-900 dark:text-white">
                    {selectedLog.actor.name}
                  </div>

                  <div className="break-all text-xs text-slate-500 dark:text-slate-400">
                    {selectedLog.actor.role} ({selectedLog.actor.email})
                  </div>
                </div>

                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Affected Entity
                  </span>

                  <div className="mt-1 font-semibold text-slate-900 dark:text-white">
                    {selectedLog.entityName}
                  </div>

                  <div className="break-all font-mono text-xs text-slate-500 dark:text-slate-400">
                    Type: {selectedLog.entityType} | ID: {selectedLog.entityId}
                  </div>
                </div>

                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Client IP Address
                  </span>

                  <div className="mt-1 font-mono text-xs font-medium text-slate-800 dark:text-slate-200">
                    {selectedLog.ipAddress || '—'}
                  </div>
                </div>

                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    User Agent
                  </span>

                  <div
                    className="mt-1 break-all text-xs text-slate-600 dark:text-slate-400"
                    title={selectedLog.userAgent}
                  >
                    {selectedLog.userAgent || '—'}
                  </div>
                </div>
              </div>

              {/* Event Description */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Event Description
                </h4>

                <p className="mt-2 rounded-xl border border-slate-200 bg-white p-3 text-sm leading-relaxed text-slate-700 dark:border-[#40516C] dark:bg-[#17243A] dark:text-slate-200">
                  {selectedLog.description || 'No description available.'}
                </p>
              </div>

              {/* JSON Payload */}
              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Raw Event Payload (JSON)
                  </h4>

                  <button
                    type="button"
                    onClick={handleCopyJson}
                    className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-primary transition hover:opacity-75"
                  >
                    {copiedJson ? (
                      <>
                        <Check size={14} className="text-emerald-600 dark:text-emerald-400" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        Copy JSON
                      </>
                    )}
                  </button>
                </div>

                <pre className="max-h-56 overflow-auto rounded-xl border border-slate-700 bg-[#111C2E] p-4 font-mono text-xs leading-relaxed text-slate-200">
                  {JSON.stringify(selectedLog, null, 2)}
                </pre>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="mt-6 flex justify-end border-t border-slate-100 pt-4 dark:border-[#34445E]">
              <button
                type="button"
                onClick={() => setSelectedLog(null)}
                style={{ backgroundColor: 'var(--primary-color)' }}
                className="rounded-xl px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:opacity-90"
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
