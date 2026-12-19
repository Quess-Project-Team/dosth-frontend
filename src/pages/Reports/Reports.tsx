// import { useEffect, useState } from 'react'
// import {
//   ChartNoAxesCombined,
//   Download,
//   Calendar,
//   Layers,
//   DollarSign,
//   Users,
//   CreditCard,
//   RefreshCw,
//   AlertCircle,
//   FileSpreadsheet,
// } from 'lucide-react'

// import { fetchJsonReport, downloadCsvReport } from '../../services/reportService'
// import type { AdminReportResponse, ReportGroupBy, ReportType } from '../../types/report.types'

// const REPORT_TYPES: Array<{
//   id: ReportType
//   label: string
//   description: string
//   icon: typeof DollarSign
//   color: string
// }> = [
//   {
//     id: 'REVENUE_SUMMARY',
//     label: 'Revenue Summary',
//     description: 'Gross revenue, platform commission, helper earnings and deductions',
//     icon: DollarSign,
//     color: 'bg-emerald-50 text-emerald-600',
//   },
//   {
//     id: 'BOOKINGS_SUMMARY',
//     label: 'Bookings Volume',
//     description: 'Completed, cancelled, in-progress jobs and assignment fulfillment',
//     icon: Calendar,
//     color: 'bg-blue-50 text-blue-600',
//   },
//   {
//     id: 'CATEGORY_PERFORMANCE',
//     label: 'Category Performance',
//     description: 'Service demand, hourly rates, and volume breakdown by catalog service',
//     icon: Layers,
//     color: 'bg-purple-50 text-purple-600',
//   },
//   {
//     id: 'HELPER_PERFORMANCE',
//     label: 'Helper Performance',
//     description: 'Fulfillment counts, client ratings, active hours, and helper earnings',
//     icon: Users,
//     color: 'bg-amber-50 text-amber-600',
//   },
//   {
//     id: 'PAYMENT_RECONCILIATION',
//     label: 'Payment Reconciliation',
//     description: 'Gateway settlements, processing fees, failed authorizations, and refunds',
//     icon: CreditCard,
//     color: 'bg-rose-50 text-rose-600',
//   },
// ]

// function formatDate(date: Date): string {
//   const y = date.getFullYear()
//   const m = String(date.getMonth() + 1).padStart(2, '0')
//   const d = String(date.getDate()).padStart(2, '0')
//   return `${y}-${m}-${d}`
// }

// export default function Reports() {
//   const [selectedType, setSelectedType] = useState<ReportType>('REVENUE_SUMMARY')
//   const [groupBy, setGroupBy] = useState<ReportGroupBy>('day')

//   const now = new Date()
//   const past30 = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)

//   const [fromDate, setFromDate] = useState(formatDate(past30))
//   const [toDate, setToDate] = useState(formatDate(now))

//   const [reportData, setReportData] = useState<AdminReportResponse | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [downloadingCsv, setDownloadingCsv] = useState(false)
//   const [error, setError] = useState<string | null>(null)

//   const loadReport = async () => {
//     setLoading(true)
//     setError(null)

//     try {
//       const res = await fetchJsonReport({
//         type: selectedType,
//         from: fromDate || undefined,
//         to: toDate || undefined,
//         groupBy,
//       })

//       setReportData(res)
//     } catch (err: unknown) {
//       const msg =
//         err && typeof err === 'object' && 'message' in err
//           ? String((err as { message: unknown }).message)
//           : 'Failed to generate report'

//       setError(msg)
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => {
//     loadReport()
//   }, [selectedType, groupBy])

//   const handleExportCsv = async () => {
//     setDownloadingCsv(true)

//     try {
//       await downloadCsvReport({
//         type: selectedType,
//         from: fromDate || undefined,
//         to: toDate || undefined,
//         groupBy,
//       })
//     } catch (err: unknown) {
//       alert('Failed to download CSV: ' + (err instanceof Error ? err.message : String(err)))
//     } finally {
//       setDownloadingCsv(false)
//     }
//   }

//   const setPresetRange = (days: number) => {
//     const end = new Date()
//     const start = new Date(end.getTime() - days * 24 * 60 * 60 * 1000)

//     setFromDate(formatDate(start))
//     setToDate(formatDate(end))
//   }

//   // Parse tabular data if backend returned an array of objects
//   const rawRows = Array.isArray(reportData?.data)
//     ? (reportData.data as Array<Record<string, unknown>>)
//     : []

//   const tableHeaders = rawRows.length > 0 ? Object.keys(rawRows[0]) : []

//   return (
//     <div className="reports-page min-h-full space-y-6 bg-slate-50 p-4 md:p-6">
//       {/* Page Header */}
//       <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//         <div className="flex items-center gap-3">
//           <div className="reports-icon flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary shadow-sm">
//             <ChartNoAxesCombined className="h-6 w-6" />
//           </div>

//           <div>
//             <h1 className="text-2xl font-bold tracking-tight text-slate-900">
//               Reports & Analytics
//             </h1>

//             <p className="text-sm text-slate-500">
//               Generate detailed platform metrics and export reconciliation CSV statements.
//             </p>
//           </div>
//         </div>

//         <div className="flex items-center gap-2">
//           <button
//             onClick={loadReport}
//             disabled={loading}
//             className="btn-primary flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold shadow-sm disabled:opacity-50"
//           >
//             <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
//             <span>Generate Report</span>
//           </button>

//           <button
//             onClick={handleExportCsv}
//             disabled={downloadingCsv}
//             className="btn-primary flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold shadow-sm disabled:opacity-50"
//           >
//             <Download size={14} />
//             <span>{downloadingCsv ? 'Downloading...' : 'Export CSV'}</span>
//           </button>
//         </div>
//       </div>

//       {/* Error Message */}
//       {error && (
//         <div className="reports-error flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
//           <AlertCircle size={18} className="shrink-0" />
//           <span>{error}</span>

//           <button onClick={loadReport} className="ml-auto font-semibold underline">
//             Retry
//           </button>
//         </div>
//       )}

//       {/* Report Type Selector Cards */}
//       <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
//         {REPORT_TYPES.map((t) => {
//           const Icon = t.icon
//           const isSelected = selectedType === t.id

//           return (
//             <button
//               key={t.id}
//               onClick={() => setSelectedType(t.id)}
//               className={`reports-type-card flex flex-col justify-between rounded-2xl border p-4 text-left shadow-xs transition ${
//                 isSelected
//                   ? 'selected border-[var(--primary-color)] bg-primary-soft ring-2 ring-[var(--primary-color)]'
//                   : 'border-slate-200 bg-white hover:border-[var(--primary-color)] hover:bg-primary-soft'
//               }`}
//             >
//               <div>
//                 <div
//                   className={`reports-type-icon flex h-9 w-9 items-center justify-center rounded-xl ${t.color}`}
//                 >
//                   <Icon size={18} />
//                 </div>

//                 <h3 className="mt-3 text-sm font-bold text-slate-900">{t.label}</h3>

//                 <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
//                   {t.description}
//                 </p>
//               </div>
//             </button>
//           )
//         })}
//       </div>

//       {/* Filter Parameters */}
//       <div className="reports-filters flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
//         <div className="flex flex-wrap items-center gap-3">
//           <div className="flex items-center gap-2">
//             <span className="text-xs font-semibold text-slate-600">From:</span>

//             <input
//               type="date"
//               value={fromDate}
//               onChange={(e) => setFromDate(e.target.value)}
//               // className="reports-date-input rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-800 outline-none"
//               className="reports-date-input rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-800 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
//             />
//           </div>

//           <div className="flex items-center gap-2">
//             <span className="text-xs font-semibold text-slate-600">To:</span>

//             <input
//               type="date"
//               value={toDate}
//               onChange={(e) => setToDate(e.target.value)}
//               // className="reports-date-input rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-800 outline-none"
//               className="reports-date-input rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-800 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
//             />
//           </div>

//           {/* Quick Presets */}
//           <div className="flex items-center gap-1">
//             <button
//               onClick={() => setPresetRange(7)}
//               // className="reports-preset rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-200"
//               className="reports-preset rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-primary-soft hover:text-primary"
//             >
//               7D
//             </button>

//             <button
//               onClick={() => setPresetRange(30)}
//               // className="reports-preset rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-200"
//               className="reports-preset rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-primary-soft hover:text-primary"
//             >
//               30D
//             </button>

//             <button
//               onClick={() => setPresetRange(90)}
//               // className="reports-preset rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-200"
//               className="reports-preset rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-primary-soft hover:text-primary"
//             >
//               90D
//             </button>

//             <button
//               onClick={() => setPresetRange(365)}
//               className="reports-preset rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-200"
//             >
//               1Y
//             </button>
//           </div>
//         </div>

//         <div className="flex items-center gap-3">
//           <span className="text-xs font-semibold text-slate-600">Group By:</span>

//           <div className="reports-group-control flex rounded-xl bg-slate-100 p-1">
//             {(['day', 'week', 'month'] as ReportGroupBy[]).map((mode) => (
//               <button
//                 key={mode}
//                 onClick={() => setGroupBy(mode)}
//                 className={`reports-group-button rounded-lg px-3 py-1 text-xs font-semibold capitalize transition ${
//                   groupBy === mode
//                     ? 'active bg-primary text-white shadow-xs'
//                     : 'text-slate-500 hover:bg-primary-soft hover:text-primary'
//                 }`}
//               >
//                 {mode}
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Report Data Table */}
//       <div className="reports-table-card overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
//         {/* <div className="reports-table-header flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-6 py-4"> */}
//         <div className="reports-table-header flex items-center justify-between border-b border-slate-100 bg-primary-soft px-6 py-4">
//           <div>
//             <h2 className="text-sm font-bold text-slate-900">
//               {REPORT_TYPES.find((t) => t.id === selectedType)?.label} Data Table
//             </h2>

//             <p className="mt-0.5 text-xs text-slate-500">
//               Generated{' '}
//               {reportData?.generatedAt
//                 ? new Date(reportData.generatedAt).toLocaleString()
//                 : 'just now'}{' '}
//               • Grouped by {groupBy}
//             </p>
//           </div>

//           <span className="reports-row-count rounded-full bg-slate-200 px-2.5 py-0.5 font-mono text-[11px] text-slate-700">
//             {rawRows.length} rows
//           </span>
//         </div>

//         {loading ? (
//           <div className="reports-empty-state p-14 text-center text-slate-500">
//             {/* <RefreshCw size={24} className="mx-auto mb-2 animate-spin text-blue-600" />*/}
//             <RefreshCw size={24} className="mx-auto mb-2 animate-spin text-primary" />
//             <p className="text-sm font-medium">Aggregating telemetry from database...</p>
//           </div>
//         ) : rawRows.length === 0 ? (
//           <div className="reports-empty-state p-14 text-center text-slate-500">
//             <FileSpreadsheet size={32} className="mx-auto mb-2 text-slate-300" />

//             <p className="text-sm font-medium">No records found for the selected date range.</p>

//             <p className="mt-1 text-xs text-slate-400">
//               Try expanding the range or choosing another report type.
//             </p>
//           </div>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="reports-data-table w-full text-left text-xs">
//               {/* <thead className="border-b border-slate-100 bg-slate-50/75 font-semibold text-slate-600"> */}
//               <thead className="border-b border-slate-100 bg-primary-soft font-semibold text-slate-600">
//                 <tr>
//                   {tableHeaders.map((header) => (
//                     <th
//                       key={header}
//                       className="whitespace-nowrap px-5 py-3 font-bold uppercase tracking-wider"
//                     >
//                       {header.replace(/_/g, ' ')}
//                     </th>
//                   ))}
//                 </tr>
//               </thead>

//               <tbody className="divide-y divide-slate-100 text-slate-700">
//                 {rawRows.map((row, idx) => (
//                   // <tr key={idx} className="transition hover:bg-slate-50/80">
//                   <tr key={idx} className="transition hover:bg-[var(--primary-color-soft)]">
//                     {tableHeaders.map((header) => {
//                       const val = row[header]

//                       const displayVal =
//                         typeof val === 'number'
//                           ? Number(val).toLocaleString()
//                           : val !== null && val !== undefined
//                             ? String(val)
//                             : '—'

//                       return (
//                         <td
//                           key={header}
//                           className="whitespace-nowrap px-5 py-3 font-medium text-slate-900"
//                         >
//                           {displayVal}
//                         </td>
//                       )
//                     })}
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>

//       {/* Metric Definitions Footer */}
//       {reportData?.definitions && Object.keys(reportData.definitions).length > 0 && (
//         <div className="reports-definitions rounded-xl border border-slate-200 bg-white p-4">
//           <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
//             Field Definitions
//           </h4>

//           <div className="grid grid-cols-1 gap-3 text-xs text-slate-600 sm:grid-cols-2 md:grid-cols-3">
//             {Object.entries(reportData.definitions).map(([field, def]) => (
//               <div
//                 key={field}
//                 className="reports-definition-item rounded-lg border border-slate-100 bg-slate-50 p-2.5"
//               >
//                 <span className="block font-mono text-[11px] font-semibold text-slate-800">
//                   {field}
//                 </span>

//                 <span className="mt-0.5 block text-slate-500">{def}</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Dark Theme Styles */}
//       <style>{`
//         .dark .reports-page {
//           background-color: #0f172a;
//           color: #e2e8f0;
//         }

//         /* Page heading */
//         .dark .reports-page h1,
//         .dark .reports-page h2,
//         .dark .reports-page h3,
//         .dark .reports-page h4 {
//           color: #f1f5f9;
//         }

//         .dark .reports-page p,
//         .dark .reports-page span {
//           color: #94a3b8;
//         }
// .dark .reports-icon {
//   background-color: var(--primary-color-soft);
//   color: var(--primary-color);
// }

//        .dark .reports-page button:not(.btn-primary) {
//   border-color: #334155;
// }

// .dark .reports-page button:not(.btn-primary):not(.selected):not(.active) {
//   color: #cbd5e1;
// }

// .dark .reports-page button:not(.btn-primary):not(.selected):not(.active):hover {
//   background-color: #334155;
// }

//         /* Report type cards */
//         .dark .reports-type-card {
//           background-color: #1e293b;
//           border-color: #334155;
//         }

//         .dark .reports-type-card:hover {
//           background-color: #273449;
//           border-color: #475569;
//         }

//        .dark .reports-type-card.selected {
//   background-color: var(--primary-color-soft);
//   border-color: var(--primary-color);
//   color: var(--primary-color);
// }

// .dark .reports-type-card.selected h3 {
//   color: var(--primary-color);
// }

// .dark .reports-type-card.selected p {
//   color: #cbd5e1;
// }

//         /* Icon backgrounds */
//         .dark .reports-type-icon.bg-emerald-50 {
//           background-color: #064e3b;
//           color: #6ee7b7;
//         }

//         .dark .reports-type-icon.bg-blue-50 {
//           background-color: #1e3a8a;
//           color: #93c5fd;
//         }

//         .dark .reports-type-icon.bg-purple-50 {
//           background-color: #581c87;
//           color: #d8b4fe;
//         }

//         .dark .reports-type-icon.bg-amber-50 {
//           background-color: #78350f;
//           color: #fcd34d;
//         }

//         .dark .reports-type-icon.bg-rose-50 {
//           background-color: #881337;
//           color: #fda4af;
//         }

//         /* Filters */
//         .dark .reports-filters {
//           background-color: #1e293b;
//           border-color: #334155;
//         }

//         .dark .reports-date-input {
//           background-color: #0f172a;
//           border-color: #475569;
//           color: #e2e8f0;
//           color-scheme: dark;
//         }
// .dark .reports-date-input:focus {
//   border-color: var(--primary-color);
//   outline: none;
//   box-shadow: 0 0 0 4px var(--primary-color-soft);
// }

//         .dark .reports-preset,
//         .dark .reports-group-control {
//           background-color: #334155;
//         }

//        .dark .reports-group-button.active {
//   background-color: var(--primary-color);
//   color: #ffffff;
//   border-color: var(--primary-color);
// }

//         /* Table */
//         .dark .reports-table-card {
//           background-color: #1e293b;
//           border-color: #334155;
//         }

//         .dark .reports-table-header {
//           background-color: #273449;
//           border-color: #334155;
//         }

//         .dark .reports-row-count {
//           background-color: #334155;
//           color: #cbd5e1;
//         }

//         .dark .reports-data-table thead {
//           background-color: #273449;
//           border-color: #334155;
//           color: #cbd5e1;
//         }

//         .dark .reports-data-table tbody {
//           color: #cbd5e1;
//         }

//         .dark .reports-data-table tbody tr {
//           border-color: #334155;
//         }

//       .dark .reports-data-table tbody tr:hover {
//   background-color: var(--primary-color-soft);
// }

//         .dark .reports-data-table tbody td {
//           color: #e2e8f0;
//         }

//         /* Loading and empty states */
//         .dark .reports-empty-state {
//           background-color: #1e293b;
//           color: #94a3b8;
//         }

//         .dark .reports-empty-state svg.text-slate-300 {
//           color: #64748b;
//         }

//         /* Field definitions */
//         .dark .reports-definitions {
//           background-color: #1e293b;
//           border-color: #334155;
//         }

//         .dark .reports-definition-item {
//           background-color: #273449;
//           border-color: #334155;
//         }

//         .dark .reports-definition-item span:first-child {
//           color: #e2e8f0;
//         }

//         .dark .reports-definition-item span:last-child {
//           color: #94a3b8;
//         }

//         /* Error message */
//         .dark .reports-error {
//           background-color: #450a0a;
//           border-color: #7f1d1d;
//           color: #fecaca;
//         }

//         .dark .reports-error span {
//           color: #fecaca;
//         }

//        /* Primary buttons in dark mode */
// .dark .reports-page button.btn-primary {
//   background-color: var(--primary-color);
//   color: #ffffff;
//   border-color: var(--primary-color);
// }

// .dark .reports-page button.btn-primary:hover {
//   background-color: var(--primary-color);
//   filter: brightness(0.9);
// }
//   /* Dynamic primary colour focus */
// .reports-page input:focus,
// .reports-page select:focus,
// .reports-page textarea:focus {
//   border-color: var(--primary-color) !important;
//   box-shadow: 0 0 0 4px var(--primary-color-soft) !important;
//   outline: none !important;
// }

// .dark .reports-page input:focus,
// .dark .reports-page select:focus,
// .dark .reports-page textarea:focus {
//   border-color: var(--primary-color) !important;
//   box-shadow: 0 0 0 4px var(--primary-color-soft) !important;
// }
//       `}</style>
//     </div>
//   )
// }

// import { useCallback, useEffect, useState } from 'react'
// import {
//   ChartNoAxesCombined,
//   Download,
//   Calendar,
//   Layers,
//   DollarSign,
//   Users,
//   CreditCard,
//   RefreshCw,
//   AlertCircle,
//   FileSpreadsheet,
//   Wallet,
//   TrendingUp,
//   Receipt,
// } from 'lucide-react'

// import { fetchJsonReport, downloadCsvReport } from '../../services/reportService'
// import type {
//   AdminReportResponse,
//   ReportGroupBy,
//   ReportType,
// } from '../../types/report.types'

// interface RevenueSummaryPeriod {
//   period: string
//   paymentsSucceeded: number
//   grossCollected: number
//   platformCommission: number
//   gatewayFees: number
//   helperEarnings: number
//   averageBookingValue: number
// }

// interface RevenueSummaryTotals {
//   paymentsSucceeded: number
//   grossCollected: number
//   platformCommission: number
//   gatewayFees: number
//   helperEarnings: number
//   averageBookingValue: number
// }

// interface RevenueSummaryData {
//   periods: RevenueSummaryPeriod[]
//   totals: RevenueSummaryTotals
// }

// type ReportRow = Record<string, unknown>

// const REPORT_TYPES: Array<{
//   id: ReportType
//   label: string
//   description: string
//   icon: typeof DollarSign
//   color: string
// }> = [
//   {
//     id: 'REVENUE_SUMMARY',
//     label: 'Revenue Summary',
//     description: 'Gross revenue, platform commission, helper earnings and deductions',
//     icon: DollarSign,
//     color: 'bg-emerald-50 text-emerald-600',
//   },
//   {
//     id: 'BOOKINGS_SUMMARY',
//     label: 'Bookings Volume',
//     description: 'Completed, cancelled, in-progress jobs and assignment fulfillment',
//     icon: Calendar,
//     color: 'bg-blue-50 text-blue-600',
//   },
//   {
//     id: 'CATEGORY_PERFORMANCE',
//     label: 'Category Performance',
//     description: 'Service demand, hourly rates, and volume breakdown by catalog service',
//     icon: Layers,
//     color: 'bg-purple-50 text-purple-600',
//   },
//   {
//     id: 'HELPER_PERFORMANCE',
//     label: 'Helper Performance',
//     description: 'Fulfillment counts, client ratings, active hours, and helper earnings',
//     icon: Users,
//     color: 'bg-amber-50 text-amber-600',
//   },
//   {
//     id: 'PAYMENT_RECONCILIATION',
//     label: 'Payment Reconciliation',
//     description: 'Gateway settlements, processing fees, failed authorizations, and refunds',
//     icon: CreditCard,
//     color: 'bg-rose-50 text-rose-600',
//   },
// ]

// const REVENUE_FIELDS: Array<{
//   key: keyof RevenueSummaryTotals
//   label: string
//   icon: typeof DollarSign
//   currency: boolean
// }> = [
//   {
//     key: 'paymentsSucceeded',
//     label: 'Successful Payments',
//     icon: CreditCard,
//     currency: false,
//   },
//   {
//     key: 'grossCollected',
//     label: 'Gross Collected',
//     icon: Wallet,
//     currency: true,
//   },
//   {
//     key: 'platformCommission',
//     label: 'Platform Commission',
//     icon: TrendingUp,
//     currency: true,
//   },
//   {
//     key: 'helperEarnings',
//     label: 'Helper Earnings',
//     icon: Users,
//     currency: true,
//   },
//   {
//     key: 'gatewayFees',
//     label: 'Gateway Fees',
//     icon: Receipt,
//     currency: true,
//   },
//   {
//     key: 'averageBookingValue',
//     label: 'Average Booking Value',
//     icon: DollarSign,
//     currency: true,
//   },
// ]

// function formatDate(date: Date): string {
//   const y = date.getFullYear()
//   const m = String(date.getMonth() + 1).padStart(2, '0')
//   const d = String(date.getDate()).padStart(2, '0')

//   return `${y}-${m}-${d}`
// }

// function formatCurrency(value: unknown): string {
//   const amount = Number(value)

//   if (!Number.isFinite(amount)) {
//     return '—'
//   }

//   return new Intl.NumberFormat('en-IN', {
//     style: 'currency',
//     currency: 'INR',
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   }).format(amount)
// }

// function formatNumber(value: unknown): string {
//   const number = Number(value)

//   if (!Number.isFinite(number)) {
//     return '—'
//   }

//   return number.toLocaleString('en-IN')
// }

// function formatHeader(header: string): string {
//   return header
//     .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
//     .replace(/_/g, ' ')
//     .replace(/\b\w/g, (char) => char.toUpperCase())
// }

// function isObject(value: unknown): value is Record<string, unknown> {
//   return typeof value === 'object' && value !== null && !Array.isArray(value)
// }

// function getRevenueData(data: unknown): RevenueSummaryData | null {
//   if (!isObject(data)) {
//     return null
//   }

//   const totals = data.totals
//   const periods = data.periods

//   if (!isObject(totals) || !Array.isArray(periods)) {
//     return null
//   }

//   return {
//     totals: totals as unknown as RevenueSummaryTotals,
//     periods: periods as RevenueSummaryPeriod[],
//   }
// }

// function getGenericRows(data: unknown): ReportRow[] {
//   if (Array.isArray(data)) {
//     return data.filter(isObject)
//   }

//   if (!isObject(data)) {
//     return []
//   }

//   const possibleKeys = [
//     'periods',
//     'categories',
//     'helpers',
//     'items',
//     'records',
//     'rows',
//   ]

//   for (const key of possibleKeys) {
//     const value = data[key]

//     if (Array.isArray(value)) {
//       return value.filter(isObject)
//     }
//   }

//   return []
// }

// function getDisplayValue(value: unknown): string {
//   if (value === null || value === undefined || value === '') {
//     return '—'
//   }

//   if (typeof value === 'number') {
//     return value.toLocaleString('en-IN')
//   }

//   if (typeof value === 'boolean') {
//     return value ? 'Yes' : 'No'
//   }

//   if (typeof value === 'object') {
//     return JSON.stringify(value)
//   }

//   return String(value)
// }

// export default function Reports() {
//   const [selectedType, setSelectedType] = useState<ReportType>('REVENUE_SUMMARY')
//   const [groupBy, setGroupBy] = useState<ReportGroupBy>('day')

//   const now = new Date()
//   const past30 = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)

//   const [fromDate, setFromDate] = useState(formatDate(past30))
//   const [toDate, setToDate] = useState(formatDate(now))

//   const [reportData, setReportData] = useState<AdminReportResponse | null>(null)
//   const [loading, setLoading] = useState(false)
//   const [downloadingCsv, setDownloadingCsv] = useState(false)
//   const [error, setError] = useState<string | null>(null)

//   const loadReport = useCallback(async () => {
//     if (fromDate && toDate && fromDate > toDate) {
//       setError('The From date cannot be later than the To date.')
//       return
//     }

//     setLoading(true)
//     setError(null)

//     try {
//       const response = await fetchJsonReport({
//         type: selectedType,
//         from: fromDate || undefined,
//         to: toDate || undefined,
//         groupBy,
//       })

//       setReportData(response)
//     } catch (err: unknown) {
//       const message =
//         err && typeof err === 'object' && 'message' in err
//           ? String((err as { message: unknown }).message)
//           : 'Failed to generate report. Please try again.'

//       setError(message)
//       setReportData(null)
//     } finally {
//       setLoading(false)
//     }
//   }, [selectedType, fromDate, toDate, groupBy])

//   useEffect(() => {
//     loadReport()
//   }, [loadReport])

//   const handleExportCsv = async () => {
//     if (fromDate && toDate && fromDate > toDate) {
//       setError('The From date cannot be later than the To date.')
//       return
//     }

//     setDownloadingCsv(true)
//     setError(null)

//     try {
//       await downloadCsvReport({
//         type: selectedType,
//         from: fromDate || undefined,
//         to: toDate || undefined,
//         groupBy,
//       })
//     } catch (err: unknown) {
//       const message =
//         err instanceof Error ? err.message : 'Unable to download CSV.'

//       setError(`Failed to download CSV: ${message}`)
//     } finally {
//       setDownloadingCsv(false)
//     }
//   }

//   const setPresetRange = (days: number) => {
//     const end = new Date()
//     const start = new Date(end.getTime() - days * 24 * 60 * 60 * 1000)

//     setFromDate(formatDate(start))
//     setToDate(formatDate(end))
//   }

//   const revenueData =
//     selectedType === 'REVENUE_SUMMARY'
//       ? getRevenueData(reportData?.data)
//       : null

//   const rawRows: ReportRow[] =
//     selectedType === 'REVENUE_SUMMARY'
//       ? (revenueData?.periods ?? []) as unknown as ReportRow[]
//       : getGenericRows(reportData?.data)

//   const tableHeaders =
//     rawRows.length > 0 ? Object.keys(rawRows[0]) : []

//   const selectedReportLabel =
//     REPORT_TYPES.find((item) => item.id === selectedType)?.label ??
//     'Report'

//   const getRevenueCellValue = (
//     header: string,
//     value: unknown,
//   ): string => {
//     const currencyFields = [
//       'grossCollected',
//       'platformCommission',
//       'gatewayFees',
//       'helperEarnings',
//       'averageBookingValue',
//     ]

//     if (currencyFields.includes(header)) {
//       return formatCurrency(value)
//     }

//     if (typeof value === 'number') {
//       return formatNumber(value)
//     }

//     return getDisplayValue(value)
//   }

//   return (
//     <div className="reports-page min-h-full space-y-6 bg-slate-50 p-4 md:p-6">
//       {/* Page Header */}
//       <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//         <div className="flex items-center gap-3">
//           <div className="reports-icon flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary shadow-sm">
//             <ChartNoAxesCombined className="h-6 w-6" />
//           </div>

//           <div>
//             <h1 className="text-2xl font-bold tracking-tight text-slate-900">
//               Reports & Analytics
//             </h1>

//             <p className="text-sm text-slate-500">
//               Generate detailed platform metrics and export reconciliation CSV statements.
//             </p>
//           </div>
//         </div>

//         <div className="flex items-center gap-2">
//           <button
//             onClick={loadReport}
//             disabled={loading}
//             className="btn-primary flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold shadow-sm disabled:opacity-50"
//           >
//             <RefreshCw
//               size={14}
//               className={loading ? 'animate-spin' : ''}
//             />
//             <span>{loading ? 'Generating...' : 'Generate Report'}</span>
//           </button>

//           <button
//             onClick={handleExportCsv}
//             disabled={downloadingCsv || loading}
//             className="btn-primary flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold shadow-sm disabled:opacity-50"
//           >
//             <Download size={14} />
//             <span>
//               {downloadingCsv ? 'Downloading...' : 'Export CSV'}
//             </span>
//           </button>
//         </div>
//       </div>

//       {/* Error Message */}
//       {error && (
//         <div className="reports-error flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
//           <AlertCircle size={18} className="shrink-0" />

//           <span>{error}</span>

//           <button
//             onClick={loadReport}
//             className="ml-auto font-semibold underline"
//           >
//             Retry
//           </button>
//         </div>
//       )}

//       {/* Report Type Selector Cards */}
//       <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
//         {REPORT_TYPES.map((report) => {
//           const Icon = report.icon
//           const isSelected = selectedType === report.id

//           return (
//             <button
//               key={report.id}
//               onClick={() => setSelectedType(report.id)}
//               className={`reports-type-card flex flex-col justify-between rounded-2xl border p-4 text-left shadow-xs transition ${
//                 isSelected
//                   ? 'selected border-[var(--primary-color)] bg-primary-soft ring-2 ring-[var(--primary-color)]'
//                   : 'border-slate-200 bg-white hover:border-[var(--primary-color)] hover:bg-primary-soft'
//               }`}
//             >
//               <div>
//                 <div
//                   className={`reports-type-icon flex h-9 w-9 items-center justify-center rounded-xl ${report.color}`}
//                 >
//                   <Icon size={18} />
//                 </div>

//                 <h3 className="mt-3 text-sm font-bold text-slate-900">
//                   {report.label}
//                 </h3>

//                 <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
//                   {report.description}
//                 </p>
//               </div>
//             </button>
//           )
//         })}
//       </div>

//       {/* Filter Parameters */}
//       <div className="reports-filters flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
//         <div className="flex flex-wrap items-center gap-3">
//           <div className="flex items-center gap-2">
//             <span className="text-xs font-semibold text-slate-600">
//               From:
//             </span>

//             <input
//               type="date"
//               value={fromDate}
//               max={toDate || undefined}
//               onChange={(event) => setFromDate(event.target.value)}
//               className="reports-date-input rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-800 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
//             />
//           </div>

//           <div className="flex items-center gap-2">
//             <span className="text-xs font-semibold text-slate-600">
//               To:
//             </span>

//             <input
//               type="date"
//               value={toDate}
//               min={fromDate || undefined}
//               onChange={(event) => setToDate(event.target.value)}
//               className="reports-date-input rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-800 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
//             />
//           </div>

//           {/* Quick Presets */}
//           <div className="flex items-center gap-1">
//             {[7, 30, 90, 365].map((days) => (
//               <button
//                 key={days}
//                 onClick={() => setPresetRange(days)}
//                 className="reports-preset rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-primary-soft hover:text-primary"
//               >
//                 {days === 365 ? '1Y' : `${days}D`}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div className="flex items-center gap-3">
//           <span className="text-xs font-semibold text-slate-600">
//             Group By:
//           </span>

//           <div className="reports-group-control flex rounded-xl bg-slate-100 p-1">
//             {(['day', 'week', 'month'] as ReportGroupBy[]).map(
//               (mode) => (
//                 <button
//                   key={mode}
//                   onClick={() => setGroupBy(mode)}
//                   className={`reports-group-button rounded-lg px-3 py-1 text-xs font-semibold capitalize transition ${
//                     groupBy === mode
//                       ? 'active bg-primary text-white shadow-xs'
//                       : 'text-slate-500 hover:bg-primary-soft hover:text-primary'
//                   }`}
//                 >
//                   {mode}
//                 </button>
//               ),
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Revenue Summary KPI Cards */}
//       {selectedType === 'REVENUE_SUMMARY' && (
//         <div>
//           <div className="mb-3 flex items-center justify-between">
//             <h2 className="text-sm font-bold text-slate-900">
//               Revenue Overview
//             </h2>

//             <span className="text-xs text-slate-500">
//               Selected date range
//             </span>
//           </div>

//           {loading ? (
//             <div className="reports-kpi-loading grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
//               {REVENUE_FIELDS.map((field) => (
//                 <div
//                   key={field.key}
//                   className="h-28 animate-pulse rounded-2xl border border-slate-200 bg-white"
//                 />
//               ))}
//             </div>
//           ) : revenueData ? (
//             <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
//               {REVENUE_FIELDS.map((field) => {
//                 const Icon = field.icon
//                 const value = revenueData.totals[field.key]

//                 return (
//                   <div
//                     key={field.key}
//                     className="reports-kpi-card rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
//                   >
//                     <div className="flex items-center justify-between">
//                       <p className="text-xs font-semibold text-slate-500">
//                         {field.label}
//                       </p>

//                       <div className="reports-kpi-icon flex h-9 w-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
//                         <Icon size={18} />
//                       </div>
//                     </div>

//                     <p className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
//                       {field.currency
//                         ? formatCurrency(value)
//                         : formatNumber(value)}
//                     </p>
//                   </div>
//                 )
//               })}
//             </div>
//           ) : !loading ? (
//             <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
//               Revenue summary totals are not available in the response.
//               Check the API response in your browser's Network tab.
//             </div>
//           ) : null}
//         </div>
//       )}

//       {/* Report Data Table */}
//       <div className="reports-table-card overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
//         <div className="reports-table-header flex items-center justify-between border-b border-slate-100 bg-primary-soft px-6 py-4">
//           <div>
//             <h2 className="text-sm font-bold text-slate-900">
//               {selectedReportLabel} Data Table
//             </h2>

//             <p className="mt-0.5 text-xs text-slate-500">
//               Generated{' '}
//               {reportData?.generatedAt
//                 ? new Date(reportData.generatedAt).toLocaleString()
//                 : '—'}{' '}
//               • Grouped by {groupBy}
//             </p>
//           </div>

//           <span className="reports-row-count rounded-full bg-slate-200 px-2.5 py-0.5 font-mono text-[11px] text-slate-700">
//             {rawRows.length} rows
//           </span>
//         </div>

//         {loading ? (
//           <div className="reports-empty-state p-14 text-center text-slate-500">
//             <RefreshCw
//               size={24}
//               className="mx-auto mb-2 animate-spin text-primary"
//             />

//             <p className="text-sm font-medium">
//               Aggregating telemetry from database...
//             </p>
//           </div>
//         ) : rawRows.length === 0 ? (
//           <div className="reports-empty-state p-14 text-center text-slate-500">
//             <FileSpreadsheet
//               size={32}
//               className="mx-auto mb-2 text-slate-300"
//             />

//             <p className="text-sm font-medium">
//               No records found for the selected date range.
//             </p>

//             <p className="mt-1 text-xs text-slate-400">
//               Try expanding the range or choosing another report type.
//             </p>
//           </div>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="reports-data-table w-full text-left text-xs">
//               <thead className="border-b border-slate-100 bg-primary-soft font-semibold text-slate-600">
//                 <tr>
//                   {tableHeaders.map((header) => (
//                     <th
//                       key={header}
//                       className="whitespace-nowrap px-5 py-3 font-bold uppercase tracking-wider"
//                     >
//                       {formatHeader(header)}
//                     </th>
//                   ))}
//                 </tr>
//               </thead>

//               <tbody className="divide-y divide-slate-100 text-slate-700">
//                 {rawRows.map((row, index) => (
//                   <tr
//                     key={index}
//                     className="transition hover:bg-[var(--primary-color-soft)]"
//                   >
//                     {tableHeaders.map((header) => {
//                       const value = row[header]

//                       const displayValue =
//                         selectedType === 'REVENUE_SUMMARY'
//                           ? getRevenueCellValue(header, value)
//                           : getDisplayValue(value)

//                       return (
//                         <td
//                           key={header}
//                           className="whitespace-nowrap px-5 py-3 font-medium text-slate-900"
//                         >
//                           {displayValue}
//                         </td>
//                       )
//                     })}
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>

//       {/* Metric Definitions Footer */}
//       {reportData?.definitions &&
//         Object.keys(reportData.definitions).length > 0 && (
//           <div className="reports-definitions rounded-xl border border-slate-200 bg-white p-4">
//             <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
//               Field Definitions
//             </h4>

//             <div className="grid grid-cols-1 gap-3 text-xs text-slate-600 sm:grid-cols-2 md:grid-cols-3">
//               {Object.entries(reportData.definitions).map(
//                 ([field, definition]) => (
//                   <div
//                     key={field}
//                     className="reports-definition-item rounded-lg border border-slate-100 bg-slate-50 p-2.5"
//                   >
//                     <span className="block font-mono text-[11px] font-semibold text-slate-800">
//                       {formatHeader(field)}
//                     </span>

//                     <span className="mt-0.5 block text-slate-500">
//                       {definition}
//                     </span>
//                   </div>
//                 ),
//               )}
//             </div>
//           </div>
//         )}

//       {/* Dark Theme Styles */}
//       <style>{`
//         .dark .reports-page {
//           background-color: #0f172a;
//           color: #e2e8f0;
//         }

//         .dark .reports-page h1,
//         .dark .reports-page h2,
//         .dark .reports-page h3,
//         .dark .reports-page h4 {
//           color: #f1f5f9;
//         }

//         .dark .reports-page p,
//         .dark .reports-page span {
//           color: #94a3b8;
//         }

//         .dark .reports-icon {
//           background-color: var(--primary-color-soft);
//           color: var(--primary-color);
//         }

//         .dark .reports-page button:not(.btn-primary) {
//           border-color: #334155;
//         }

//         .dark .reports-page button:not(.btn-primary):not(.selected):not(.active) {
//           color: #cbd5e1;
//         }

//         .dark .reports-page button:not(.btn-primary):not(.selected):not(.active):hover {
//           background-color: #334155;
//         }

//         .dark .reports-type-card {
//           background-color: #1e293b;
//           border-color: #334155;
//         }

//         .dark .reports-type-card:hover {
//           background-color: #273449;
//           border-color: #475569;
//         }

//         .dark .reports-type-card.selected {
//           background-color: var(--primary-color-soft);
//           border-color: var(--primary-color);
//           color: var(--primary-color);
//         }

//         .dark .reports-type-card.selected h3 {
//           color: var(--primary-color);
//         }

//         .dark .reports-type-card.selected p {
//           color: #cbd5e1;
//         }

//         .dark .reports-type-icon.bg-emerald-50 {
//           background-color: #064e3b;
//           color: #6ee7b7;
//         }

//         .dark .reports-type-icon.bg-blue-50 {
//           background-color: #1e3a8a;
//           color: #93c5fd;
//         }

//         .dark .reports-type-icon.bg-purple-50 {
//           background-color: #581c87;
//           color: #d8b4fe;
//         }

//         .dark .reports-type-icon.bg-amber-50 {
//           background-color: #78350f;
//           color: #fcd34d;
//         }

//         .dark .reports-type-icon.bg-rose-50 {
//           background-color: #881337;
//           color: #fda4af;
//         }

//         .dark .reports-filters {
//           background-color: #1e293b;
//           border-color: #334155;
//         }

//         .dark .reports-date-input {
//           background-color: #0f172a;
//           border-color: #475569;
//           color: #e2e8f0;
//           color-scheme: dark;
//         }

//         .dark .reports-date-input:focus {
//           border-color: var(--primary-color);
//           outline: none;
//           box-shadow: 0 0 0 4px var(--primary-color-soft);
//         }

//         .dark .reports-preset,
//         .dark .reports-group-control {
//           background-color: #334155;
//         }

//         .dark .reports-group-button.active {
//           background-color: var(--primary-color);
//           color: #ffffff;
//           border-color: var(--primary-color);
//         }

//         .dark .reports-kpi-card {
//           background-color: #1e293b;
//           border-color: #334155;
//         }

//         .dark .reports-kpi-card p {
//           color: #e2e8f0;
//         }

//         .dark .reports-kpi-card p:first-child {
//           color: #94a3b8;
//         }

//         .dark .reports-kpi-icon {
//           background-color: var(--primary-color-soft);
//           color: var(--primary-color);
//         }

//         .dark .reports-kpi-loading > div {
//           background-color: #1e293b;
//           border-color: #334155;
//         }

//         .dark .reports-table-card {
//           background-color: #1e293b;
//           border-color: #334155;
//         }

//         .dark .reports-table-header {
//           background-color: #273449;
//           border-color: #334155;
//         }

//         .dark .reports-row-count {
//           background-color: #334155;
//           color: #cbd5e1;
//         }

//         .dark .reports-data-table thead {
//           background-color: #273449;
//           border-color: #334155;
//           color: #cbd5e1;
//         }

//         .dark .reports-data-table tbody {
//           color: #cbd5e1;
//         }

//         .dark .reports-data-table tbody tr {
//           border-color: #334155;
//         }

//         .dark .reports-data-table tbody tr:hover {
//           background-color: var(--primary-color-soft);
//         }

//         .dark .reports-data-table tbody td {
//           color: #e2e8f0;
//         }

//         .dark .reports-empty-state {
//           background-color: #1e293b;
//           color: #94a3b8;
//         }

//         .dark .reports-empty-state svg.text-slate-300 {
//           color: #64748b;
//         }

//         .dark .reports-definitions {
//           background-color: #1e293b;
//           border-color: #334155;
//         }

//         .dark .reports-definition-item {
//           background-color: #273449;
//           border-color: #334155;
//         }

//         .dark .reports-definition-item span:first-child {
//           color: #e2e8f0;
//         }

//         .dark .reports-definition-item span:last-child {
//           color: #94a3b8;
//         }

//         .dark .reports-error {
//           background-color: #450a0a;
//           border-color: #7f1d1d;
//           color: #fecaca;
//         }

//         .dark .reports-error span {
//           color: #fecaca;
//         }

//         .dark .reports-page button.btn-primary {
//           background-color: var(--primary-color);
//           color: #ffffff;
//           border-color: var(--primary-color);
//         }

//         .dark .reports-page button.btn-primary:hover {
//           background-color: var(--primary-color);
//           filter: brightness(0.9);
//         }

//         .reports-page input:focus,
//         .reports-page select:focus,
//         .reports-page textarea:focus {
//           border-color: var(--primary-color) !important;
//           box-shadow: 0 0 0 4px var(--primary-color-soft) !important;
//           outline: none !important;
//         }

//         .dark .reports-page input:focus,
//         .dark .reports-page select:focus,
//         .dark .reports-page textarea:focus {
//           border-color: var(--primary-color) !important;
//           box-shadow: 0 0 0 4px var(--primary-color-soft) !important;
//         }
//       `}</style>
//     </div>
//   )
// }

// import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

// import {
//   ChartNoAxesCombined,
//   Download,
//   Calendar,
//   Layers,
//   DollarSign,
//   Users,
//   CreditCard,
//   RefreshCw,
//   AlertCircle,
//   FileSpreadsheet,
//   Wallet,
//   TrendingUp,
//   Receipt,
// } from 'lucide-react'

// import { fetchJsonReport, downloadCsvReport } from '../../services/reportService'

// import type { AdminReportResponse, ReportGroupBy, ReportType } from '../../types/report.types'

// type ReportRow = Record<string, unknown>

// interface Metric {
//   key: string
//   label: string
//   value: unknown
//   currency?: boolean
// }

// interface RevenueTotals {
//   paymentsSucceeded: number
//   grossCollected: number
//   platformCommission: number
//   gatewayFees: number
//   helperEarnings: number
//   averageBookingValue: number
// }

// interface RevenueSummaryData {
//   totals: RevenueTotals
//   periods: ReportRow[]
// }

// interface BookingPeriod extends ReportRow {
//   period?: string
//   created: number
//   completed: number
//   completionRate: number
//   byStatus: ReportRow
// }

// const REPORT_TYPES: Array<{
//   id: ReportType
//   label: string
//   description: string
//   icon: typeof DollarSign
//   color: string
// }> = [
//   {
//     id: 'REVENUE_SUMMARY',
//     label: 'Revenue Summary',
//     description: 'Gross revenue, platform commission, helper earnings and deductions',
//     icon: DollarSign,
//     color: 'bg-emerald-50 text-emerald-600',
//   },
//   {
//     id: 'BOOKINGS_SUMMARY',
//     label: 'Bookings Volume',
//     description: 'Completed, cancelled, in-progress jobs and assignment fulfillment',
//     icon: Calendar,
//     color: 'bg-blue-50 text-blue-600',
//   },
//   {
//     id: 'CATEGORY_PERFORMANCE',
//     label: 'Category Performance',
//     description: 'Service demand, hourly rates, and volume breakdown by category',
//     icon: Layers,
//     color: 'bg-purple-50 text-purple-600',
//   },
//   {
//     id: 'HELPER_PERFORMANCE',
//     label: 'Helper Performance',
//     description: 'Fulfillment counts, client ratings, active hours, and earnings',
//     icon: Users,
//     color: 'bg-amber-50 text-amber-600',
//   },
//   {
//     id: 'PAYMENT_RECONCILIATION',
//     label: 'Payment Reconciliation',
//     description: 'Successful payments, processing fees, failed payments, and refunds',
//     icon: CreditCard,
//     color: 'bg-rose-50 text-rose-600',
//   },
// ]

// const REVENUE_FIELDS = [
//   {
//     key: 'paymentsSucceeded',
//     label: 'Successful Payments',
//     icon: CreditCard,
//     currency: false,
//   },
//   {
//     key: 'grossCollected',
//     label: 'Gross Collected',
//     icon: Wallet,
//     currency: true,
//   },
//   {
//     key: 'platformCommission',
//     label: 'Platform Commission',
//     icon: TrendingUp,
//     currency: true,
//   },
//   {
//     key: 'helperEarnings',
//     label: 'Helper Earnings',
//     icon: Users,
//     currency: true,
//   },
//   {
//     key: 'gatewayFees',
//     label: 'Gateway Fees',
//     icon: Receipt,
//     currency: true,
//   },
//   {
//     key: 'averageBookingValue',
//     label: 'Average Booking Value',
//     icon: DollarSign,
//     currency: true,
//   },
// ] as const

// const EMPTY_BOOKING_TOTALS = {
//   created: 0,
//   completed: 0,
//   cancelled: 0,
//   noHelper: 0,
//   searching: 0,
//   assigned: 0,
//   enRoute: 0,
//   started: 0,
// }

// const BOOKING_STATUS_FIELDS = [
//   'SEARCHING',
//   'ASSIGNED',
//   'EN_ROUTE',
//   'STARTED',
//   'COMPLETED',
//   'PAID',
//   'CANCELLED',
//   'NO_HELPER',
//   'DISPUTED',
// ]

// function formatDate(date: Date): string {
//   const year = date.getFullYear()
//   const month = String(date.getMonth() + 1).padStart(2, '0')
//   const day = String(date.getDate()).padStart(2, '0')

//   return `${year}-${month}-${day}`
// }

// function formatCurrency(value: unknown): string {
//   const amount = Number(value)

//   if (!Number.isFinite(amount)) {
//     return '—'
//   }

//   return new Intl.NumberFormat('en-IN', {
//     style: 'currency',
//     currency: 'INR',
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   }).format(amount)
// }

// function formatNumber(value: unknown): string {
//   const number = Number(value)

//   if (!Number.isFinite(number)) {
//     return '—'
//   }

//   return number.toLocaleString('en-IN')
// }

// function formatHeader(header: string): string {
//   return header
//     .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
//     .replace(/_/g, ' ')
//     .replace(/\b\w/g, (char) => char.toUpperCase())
// }

// function isObject(value: unknown): value is ReportRow {
//   return typeof value === 'object' && value !== null && !Array.isArray(value)
// }

// function getArray(data: unknown, keys: string[]): ReportRow[] {
//   if (Array.isArray(data)) {
//     return data.filter(isObject)
//   }

//   if (!isObject(data)) {
//     return []
//   }

//   for (const key of keys) {
//     const value = data[key]

//     if (Array.isArray(value)) {
//       return value.filter(isObject)
//     }
//   }

//   return []
// }

// function getDisplayValue(value: unknown): string {
//   if (value === null || value === undefined || value === '') {
//     return '—'
//   }

//   if (typeof value === 'boolean') {
//     return value ? 'Yes' : 'No'
//   }

//   if (typeof value === 'number') {
//     return formatNumber(value)
//   }

//   if (typeof value === 'object') {
//     return JSON.stringify(value) ?? '—'
//   }

//   return String(value)
// }

// function isCurrencyField(key: string): boolean {
//   const normalizedKey = key.toLowerCase()

//   if (
//     /count|percentage|percent|completionrate|successrate|ratio|quantity|rating|hour|duration/.test(
//       normalizedKey,
//     )
//   ) {
//     return false
//   }

//   return /amount|revenue|earning|commission|fee|collected|price|refund|gross|net|hourlyrate|averagebookingvalue/.test(
//     normalizedKey,
//   )
// }

// function getCellValue(key: string, value: unknown): string {
//   if (value === null || value === undefined || value === '') {
//     return '—'
//   }

//   if (typeof value === 'object') {
//     return JSON.stringify(value) ?? '—'
//   }

//   if (typeof value === 'number') {
//     return isCurrencyField(key) ? formatCurrency(value) : formatNumber(value)
//   }

//   if (typeof value === 'boolean') {
//     return value ? 'Yes' : 'No'
//   }

//   return String(value)
// }

// /* Revenue data validation */

// function getRevenueData(data: unknown): RevenueSummaryData | null {
//   if (!isObject(data)) {
//     return null
//   }

//   const totals = data.totals
//   const periods = data.periods

//   if (!isObject(totals) || !Array.isArray(periods)) {
//     return null
//   }

//   const numericFields = [
//     'paymentsSucceeded',
//     'grossCollected',
//     'platformCommission',
//     'gatewayFees',
//     'helperEarnings',
//     'averageBookingValue',
//   ] as const

//   for (const field of numericFields) {
//     const value = totals[field]

//     if (value !== undefined && value !== null && !Number.isFinite(Number(value))) {
//       return null
//     }
//   }

//   return {
//     totals: {
//       paymentsSucceeded: Number(totals.paymentsSucceeded ?? 0),
//       grossCollected: Number(totals.grossCollected ?? 0),
//       platformCommission: Number(totals.platformCommission ?? 0),
//       gatewayFees: Number(totals.gatewayFees ?? 0),
//       helperEarnings: Number(totals.helperEarnings ?? 0),
//       averageBookingValue: Number(totals.averageBookingValue ?? 0),
//     },
//     periods: periods.filter(isObject),
//   }
// }

// /* Booking data validation */

// function getBookingPeriods(data: unknown): BookingPeriod[] {
//   if (!isObject(data) || !Array.isArray(data.periods)) {
//     return []
//   }

//   return data.periods.filter(isObject).map((period) => {
//     const status = isObject(period.byStatus) ? period.byStatus : {}

//     return {
//       ...period,
//       created: Number(period.created ?? 0),
//       completed: Number(period.completed ?? 0),
//       completionRate: Number(period.completionRate ?? 0),
//       byStatus: status,
//     }
//   })
// }

// /* Booking metrics */

// function getBookingMetrics(periods: BookingPeriod[]): Metric[] {
//   const totals = periods.reduce(
//     (result, period) => {
//       const status = period.byStatus

//       result.created += period.created
//       result.completed += period.completed

//       result.cancelled += Number(status.CANCELLED ?? 0)

//       result.noHelper += Number(status.NO_HELPER ?? 0)

//       result.searching += Number(status.SEARCHING ?? 0)

//       result.assigned += Number(status.ASSIGNED ?? 0)

//       result.enRoute += Number(status.EN_ROUTE ?? 0)

//       result.started += Number(status.STARTED ?? 0)

//       return result
//     },
//     { ...EMPTY_BOOKING_TOTALS },
//   )

//   const effectiveCreated = Math.max(0, totals.created - totals.cancelled - totals.noHelper)

//   const completionRate = effectiveCreated > 0 ? (totals.completed / effectiveCreated) * 100 : 0

//   const inProgress = totals.assigned + totals.enRoute + totals.started

//   return [
//     {
//       key: 'created',
//       label: 'Total Bookings Created',
//       value: totals.created,
//     },
//     {
//       key: 'completed',
//       label: 'Completed Bookings',
//       value: totals.completed,
//     },
//     {
//       key: 'cancelled',
//       label: 'Cancelled Bookings',
//       value: totals.cancelled,
//     },
//     {
//       key: 'completionRate',
//       label: 'Completion Rate',
//       value: `${completionRate.toFixed(2)}%`,
//     },
//     {
//       key: 'inProgress',
//       label: 'In Progress',
//       value: inProgress,
//     },
//     {
//       key: 'searching',
//       label: 'Searching for Helper',
//       value: totals.searching,
//     },
//   ]
// }

// /* Generic metrics */

// function getGenericMetrics(data: unknown): Metric[] {
//   if (!isObject(data)) {
//     return []
//   }

//   const summary = isObject(data.summary) ? data.summary : {}

//   const totals = isObject(data.totals) ? data.totals : {}

//   const source = Object.keys(summary).length > 0 ? summary : totals

//   return Object.entries(source)
//     .filter(([, value]) => typeof value === 'number' || typeof value === 'string')
//     .map(([key, value]) => ({
//       key,
//       label: formatHeader(key),
//       value,
//       currency: isCurrencyField(key),
//     }))
// }

// /* Booking table rows */

// function getBookingTableRows(periods: BookingPeriod[]): ReportRow[] {
//   return periods.map((period) => {
//     const row: ReportRow = {
//       period: period.period ?? '—',
//       created: period.created,
//       completed: period.completed,
//       completionRate: `${(period.completionRate * 100).toFixed(2)}%`,
//     }

//     BOOKING_STATUS_FIELDS.forEach((status) => {
//       row[status] = Number(period.byStatus[status] ?? 0)
//     })

//     return row
//   })
// }

// /* Report table rows */

// function getReportRows(type: ReportType, data: unknown): ReportRow[] {
//   switch (type) {
//     case 'REVENUE_SUMMARY':
//       return getRevenueData(data)?.periods ?? []

//     case 'BOOKINGS_SUMMARY':
//       return getBookingTableRows(getBookingPeriods(data))

//     case 'CATEGORY_PERFORMANCE':
//       return getArray(data, ['categories', 'items', 'periods', 'records', 'rows'])

//     case 'HELPER_PERFORMANCE':
//       return getArray(data, ['helpers', 'items', 'periods', 'records', 'rows'])

//     case 'PAYMENT_RECONCILIATION':
//       return getArray(data, ['items', 'records', 'rows', 'payments', 'periods'])

//     default:
//       return []
//   }
// }

// /* Report KPI metrics */

// function getReportMetrics(type: ReportType, data: unknown): Metric[] {
//   if (type === 'REVENUE_SUMMARY') {
//     const revenue = getRevenueData(data)

//     if (!revenue) {
//       return []
//     }

//     return REVENUE_FIELDS.map((field) => ({
//       key: field.key,
//       label: field.label,
//       value: revenue.totals[field.key],
//       currency: field.currency,
//     }))
//   }

//   if (type === 'BOOKINGS_SUMMARY') {
//     return getBookingMetrics(getBookingPeriods(data))
//   }

//   return getGenericMetrics(data)
// }

// /* Table headers */

// function getRowHeaders(rows: ReportRow[]): string[] {
//   const headers = new Set<string>()

//   rows.forEach((row) => {
//     Object.keys(row).forEach((key) => {
//       headers.add(key)
//     })
//   })

//   return Array.from(headers)
// }

// export default function Reports() {
//   const initialNow = new Date()
//   const initialPast30 = new Date(initialNow)

//   initialPast30.setDate(initialPast30.getDate() - 30)

//   const [selectedType, setSelectedType] = useState<ReportType>('REVENUE_SUMMARY')

//   const [groupBy, setGroupBy] = useState<ReportGroupBy>('day')

//   const [fromDate, setFromDate] = useState(formatDate(initialPast30))

//   const [toDate, setToDate] = useState(formatDate(initialNow))

//   const [reportData, setReportData] = useState<AdminReportResponse | null>(null)

//   const [loading, setLoading] = useState(false)
//   const [downloadingCsv, setDownloadingCsv] = useState(false)

//   const [error, setError] = useState<string | null>(null)

//   const requestIdRef = useRef(0)

//   /* Fetch report */

//   const loadReport = useCallback(async () => {
//     const requestId = ++requestIdRef.current

//     if (fromDate && toDate && fromDate > toDate) {
//       setError('The From date cannot be later than the To date.')
//       setReportData(null)
//       setLoading(false)
//       return
//     }

//     setLoading(true)
//     setError(null)

//     try {
//       const response = await fetchJsonReport({
//         type: selectedType,
//         from: fromDate || undefined,
//         to: toDate || undefined,
//         groupBy,
//       })

//       if (requestId !== requestIdRef.current) {
//         return
//       }

//       setReportData(response)
//     } catch (err: unknown) {
//       if (requestId !== requestIdRef.current) {
//         return
//       }

//       const message =
//         err instanceof Error ? err.message : 'Failed to generate report. Please try again.'

//       setError(message)
//       setReportData(null)
//     } finally {
//       if (requestId === requestIdRef.current) {
//         setLoading(false)
//       }
//     }
//   }, [selectedType, fromDate, toDate, groupBy])

//   useEffect(() => {
//     void loadReport()

//     return () => {
//       requestIdRef.current += 1
//     }
//   }, [loadReport])

//   /* CSV export */

//   const handleExportCsv = async () => {
//     if (fromDate && toDate && fromDate > toDate) {
//       setError('The From date cannot be later than the To date.')
//       return
//     }

//     setDownloadingCsv(true)
//     setError(null)

//     try {
//       await downloadCsvReport({
//         type: selectedType,
//         from: fromDate || undefined,
//         to: toDate || undefined,
//         groupBy,
//       })
//     } catch (err: unknown) {
//       const message = err instanceof Error ? err.message : 'Unable to download CSV.'

//       setError(`Failed to download CSV: ${message}`)
//     } finally {
//       setDownloadingCsv(false)
//     }
//   }

//   /* Date presets */

//   const setPresetRange = (days: number) => {
//     const end = new Date()
//     const start = new Date(end)

//     if (days === 365) {
//       start.setFullYear(start.getFullYear() - 1)
//     } else {
//       start.setDate(start.getDate() - days)
//     }

//     setFromDate(formatDate(start))
//     setToDate(formatDate(end))
//   }

//   /* Report calculations */

//   const rows = useMemo(
//     () => getReportRows(selectedType, reportData?.data),
//     [selectedType, reportData],
//   )

//   const metrics = useMemo(
//     () => getReportMetrics(selectedType, reportData?.data),
//     [selectedType, reportData],
//   )

//   const headers = useMemo(() => getRowHeaders(rows), [rows])

//   const selectedReportLabel =
//     REPORT_TYPES.find((item) => item.id === selectedType)?.label ?? 'Report'

//   return (
//     <div className="reports-page min-h-full space-y-6 bg-slate-50 p-4 md:p-6">
//       {/* Page Header */}

//       <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//         <div className="flex items-center gap-3">
//           <div className="reports-icon flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary shadow-sm">
//             <ChartNoAxesCombined className="h-6 w-6" />
//           </div>

//           <div>
//             <h1 className="text-2xl font-bold tracking-tight text-slate-900">
//               Reports & Analytics
//             </h1>

//             <p className="text-sm text-slate-500">
//               Generate detailed platform metrics and export CSV statements.
//             </p>
//           </div>
//         </div>

//         <div className="flex items-center gap-2">
//           <button
//             onClick={() => void loadReport()}
//             disabled={loading}
//             className="btn-primary flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold shadow-sm disabled:opacity-50"
//           >
//             <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />

//             {loading ? 'Generating...' : 'Generate Report'}
//           </button>

//           <button
//             onClick={() => void handleExportCsv()}
//             disabled={downloadingCsv || loading}
//             className="btn-primary flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold shadow-sm disabled:opacity-50"
//           >
//             <Download size={14} />

//             {downloadingCsv ? 'Downloading...' : 'Export CSV'}
//           </button>
//         </div>
//       </div>

//       {/* Error */}

//       {error && (
//         <div className="reports-error flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
//           <AlertCircle size={18} className="shrink-0" />

//           <span>{error}</span>

//           <button onClick={() => void loadReport()} className="ml-auto font-semibold underline">
//             Retry
//           </button>
//         </div>
//       )}

//       {/* Report Type Cards */}

//       <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
//         {REPORT_TYPES.map((report) => {
//           const Icon = report.icon
//           const isSelected = selectedType === report.id

//           return (
//             <button
//               key={report.id}
//               onClick={() => setSelectedType(report.id)}
//               className={`reports-type-card flex flex-col justify-between rounded-2xl border p-4 text-left shadow-xs transition ${
//                 isSelected
//                   ? 'selected border-[var(--primary-color)] bg-primary-soft ring-2 ring-[var(--primary-color)]'
//                   : 'border-slate-200 bg-white hover:border-[var(--primary-color)] hover:bg-primary-soft'
//               }`}
//             >
//               <div>
//                 <div
//                   className={`reports-type-icon flex h-9 w-9 items-center justify-center rounded-xl ${report.color}`}
//                 >
//                   <Icon size={18} />
//                 </div>

//                 <h3 className="mt-3 text-sm font-bold text-slate-900">{report.label}</h3>

//                 <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
//                   {report.description}
//                 </p>
//               </div>
//             </button>
//           )
//         })}
//       </div>

//       {/* Filters */}

//       <div className="reports-filters flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
//         <div className="flex flex-wrap items-center gap-3">
//           <div className="flex items-center gap-2">
//             <span className="text-xs font-semibold text-slate-600">From:</span>

//             <input
//               type="date"
//               value={fromDate}
//               max={toDate || undefined}
//               onChange={(event) => setFromDate(event.target.value)}
//               className="reports-date-input rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-800 outline-none"
//             />
//           </div>

//           <div className="flex items-center gap-2">
//             <span className="text-xs font-semibold text-slate-600">To:</span>

//             <input
//               type="date"
//               value={toDate}
//               min={fromDate || undefined}
//               onChange={(event) => setToDate(event.target.value)}
//               className="reports-date-input rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-800 outline-none"
//             />
//           </div>

//           <div className="flex items-center gap-1">
//             {[7, 30, 90, 365].map((days) => (
//               <button
//                 key={days}
//                 onClick={() => setPresetRange(days)}
//                 className="reports-preset rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-primary-soft hover:text-primary"
//               >
//                 {days === 365 ? '1Y' : `${days}D`}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div className="flex items-center gap-3">
//           <span className="text-xs font-semibold text-slate-600">Group By:</span>

//           <div className="reports-group-control flex rounded-xl bg-slate-100 p-1">
//             {(['day', 'week', 'month'] as ReportGroupBy[]).map((mode) => (
//               <button
//                 key={mode}
//                 onClick={() => setGroupBy(mode)}
//                 className={`reports-group-button rounded-lg px-3 py-1 text-xs font-semibold capitalize transition ${
//                   groupBy === mode
//                     ? 'active bg-primary text-white shadow-xs'
//                     : 'text-slate-500 hover:bg-primary-soft hover:text-primary'
//                 }`}
//               >
//                 {mode}
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Report Metrics */}

//       <div>
//         <div className="mb-3 flex items-center justify-between">
//           <h2 className="text-sm font-bold text-slate-900">{selectedReportLabel} Overview</h2>

//           <span className="text-xs text-slate-500">Selected date range</span>
//         </div>

//         {loading ? (
//           <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
//             {Array.from({ length: 6 }).map((_, index) => (
//               <div
//                 key={index}
//                 className="h-28 animate-pulse rounded-2xl border border-slate-200 bg-white"
//               />
//             ))}
//           </div>
//         ) : metrics.length > 0 ? (
//           <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
//             {metrics.map((metric) => {
//               const revenueField = REVENUE_FIELDS.find((field) => field.key === metric.key)

//               const Icon =
//                 revenueField?.icon ??
//                 (selectedType === 'CATEGORY_PERFORMANCE'
//                   ? Layers
//                   : selectedType === 'HELPER_PERFORMANCE'
//                     ? Users
//                     : selectedType === 'PAYMENT_RECONCILIATION'
//                       ? CreditCard
//                       : Calendar)

//               return (
//                 <div
//                   key={metric.key}
//                   className="reports-kpi-card rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
//                 >
//                   <div className="flex items-center justify-between">
//                     <p className="text-xs font-semibold text-slate-500">{metric.label}</p>

//                     <div className="reports-kpi-icon flex h-9 w-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
//                       <Icon size={18} />
//                     </div>
//                   </div>

//                   <p className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
//                     {metric.currency ? formatCurrency(metric.value) : getDisplayValue(metric.value)}
//                   </p>
//                 </div>
//               )
//             })}
//           </div>
//         ) : (
//           <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-500">
//             No summary metrics were provided for this report.
//           </div>
//         )}
//       </div>

//       {/* Payment Settlement Notice */}

//       {selectedType === 'PAYMENT_RECONCILIATION' && (
//         <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
//           Gateway settlement tracking is not currently persisted by the backend. Payment report data
//           should not be interpreted as gateway settlement reconciliation.
//         </div>
//       )}

//       {/* Data Table */}

//       <div className="reports-table-card overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
//         <div className="reports-table-header flex items-center justify-between border-b border-slate-100 bg-primary-soft px-6 py-4">
//           <div>
//             <h2 className="text-sm font-bold text-slate-900">{selectedReportLabel} Data Table</h2>

//             <p className="mt-0.5 text-xs text-slate-500">
//               Generated{' '}
//               {reportData?.generatedAt && !Number.isNaN(new Date(reportData.generatedAt).getTime())
//                 ? new Date(reportData.generatedAt).toLocaleString()
//                 : '—'}{' '}
//               • Grouped by {groupBy}
//             </p>
//           </div>

//           <span className="reports-row-count rounded-full bg-slate-200 px-2.5 py-0.5 font-mono text-[11px] text-slate-700">
//             {rows.length} rows
//           </span>
//         </div>

//         {loading ? (
//           <div className="reports-empty-state p-14 text-center text-slate-500">
//             <RefreshCw size={24} className="mx-auto mb-2 animate-spin text-primary" />

//             <p className="text-sm font-medium">Generating report...</p>
//           </div>
//         ) : rows.length === 0 ? (
//           <div className="reports-empty-state p-14 text-center text-slate-500">
//             <FileSpreadsheet size={32} className="mx-auto mb-2 text-slate-300" />

//             <p className="text-sm font-medium">No records found for the selected date range.</p>

//             <p className="mt-1 text-xs text-slate-400">
//               Try expanding the date range or selecting another report.
//             </p>
//           </div>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="reports-data-table w-full text-left text-xs">
//               <thead className="border-b border-slate-100 bg-primary-soft font-semibold text-slate-600">
//                 <tr>
//                   {headers.map((header) => (
//                     <th
//                       key={header}
//                       className="whitespace-nowrap px-5 py-3 font-bold uppercase tracking-wider"
//                     >
//                       {formatHeader(header)}
//                     </th>
//                   ))}
//                 </tr>
//               </thead>

//               <tbody className="divide-y divide-slate-100 text-slate-700">
//                 {rows.map((row, index) => (
//                   <tr
//                     key={String(row.id ?? row.period ?? index)}
//                     className="transition hover:bg-[var(--primary-color-soft)]"
//                   >
//                     {headers.map((header) => (
//                       <td
//                         key={header}
//                         className="whitespace-nowrap px-5 py-3 font-medium text-slate-900"
//                       >
//                         {getCellValue(header, row[header])}
//                       </td>
//                     ))}
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>

//       {/* Field Definitions */}

//       {reportData?.definitions && Object.keys(reportData.definitions).length > 0 && (
//         <div className="reports-definitions rounded-xl border border-slate-200 bg-white p-4">
//           <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
//             Field Definitions
//           </h4>

//           <div className="grid grid-cols-1 gap-3 text-xs text-slate-600 sm:grid-cols-2 md:grid-cols-3">
//             {Object.entries(reportData.definitions).map(([field, definition]) => (
//               <div
//                 key={field}
//                 className="reports-definition-item rounded-lg border border-slate-100 bg-slate-50 p-2.5"
//               >
//                 <span className="block font-mono text-[11px] font-semibold text-slate-800">
//                   {formatHeader(field)}
//                 </span>

//                 <span className="mt-0.5 block text-slate-500">{String(definition ?? '')}</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Dark Theme Styles */}

//       <style>{`
//         .dark .reports-page {
//           background-color: #0f172a;
//           color: #e2e8f0;
//         }

//         .dark .reports-page h1,
//         .dark .reports-page h2,
//         .dark .reports-page h3,
//         .dark .reports-page h4 {
//           color: #f1f5f9;
//         }

//         .dark .reports-page p,
//         .dark .reports-page span {
//           color: #94a3b8;
//         }

//         .dark .reports-icon {
//           background-color: var(--primary-color-soft);
//           color: var(--primary-color);
//         }

//         .dark .reports-page button:not(.btn-primary) {
//           border-color: #334155;
//         }

//         .dark .reports-page button:not(.btn-primary):not(.selected):not(.active) {
//           color: #cbd5e1;
//         }

//         .dark .reports-page button:not(.btn-primary):not(.selected):not(.active):hover {
//           background-color: #334155;
//         }

//         .dark .reports-type-card {
//           background-color: #1e293b;
//           border-color: #334155;
//         }

//         .dark .reports-type-card:hover {
//           background-color: #273449;
//           border-color: #475569;
//         }

//         .dark .reports-type-card.selected {
//           background-color: var(--primary-color-soft);
//           border-color: var(--primary-color);
//           color: var(--primary-color);
//         }

//         .dark .reports-type-card.selected h3 {
//           color: var(--primary-color);
//         }

//         .dark .reports-type-card.selected p {
//           color: #cbd5e1;
//         }

//         .dark .reports-type-icon.bg-emerald-50 {
//           background-color: #064e3b;
//           color: #6ee7b7;
//         }

//         .dark .reports-type-icon.bg-blue-50 {
//           background-color: #1e3a8a;
//           color: #93c5fd;
//         }

//         .dark .reports-type-icon.bg-purple-50 {
//           background-color: #581c87;
//           color: #d8b4fe;
//         }

//         .dark .reports-type-icon.bg-amber-50 {
//           background-color: #78350f;
//           color: #fcd34d;
//         }

//         .dark .reports-type-icon.bg-rose-50 {
//           background-color: #881337;
//           color: #fda4af;
//         }

//         .dark .reports-filters {
//           background-color: #1e293b;
//           border-color: #334155;
//         }

//         .dark .reports-date-input {
//           background-color: #0f172a;
//           border-color: #475569;
//           color: #e2e8f0;
//           color-scheme: dark;
//         }

//         .dark .reports-preset,
//         .dark .reports-group-control {
//           background-color: #334155;
//         }

//         .dark .reports-group-button.active {
//           background-color: var(--primary-color);
//           color: #ffffff;
//           border-color: var(--primary-color);
//         }

//         .dark .reports-kpi-card {
//           background-color: #1e293b;
//           border-color: #334155;
//         }

//         .dark .reports-kpi-card p {
//           color: #e2e8f0;
//         }

//         .dark .reports-kpi-card p:first-child {
//           color: #94a3b8;
//         }

//         .dark .reports-kpi-icon {
//           background-color: var(--primary-color-soft);
//           color: var(--primary-color);
//         }

//         .dark .reports-table-card {
//           background-color: #1e293b;
//           border-color: #334155;
//         }

//         .dark .reports-table-header {
//           background-color: #273449;
//           border-color: #334155;
//         }

//         .dark .reports-row-count {
//           background-color: #334155;
//           color: #cbd5e1;
//         }

//         .dark .reports-data-table thead {
//           background-color: #273449;
//           border-color: #334155;
//           color: #cbd5e1;
//         }

//         .dark .reports-data-table tbody tr {
//           border-color: #334155;
//         }

//         .dark .reports-data-table tbody tr:hover {
//           background-color: var(--primary-color-soft);
//         }

//         .dark .reports-data-table tbody td {
//           color: #e2e8f0;
//         }

//         .dark .reports-empty-state {
//           background-color: #1e293b;
//           color: #94a3b8;
//         }

//         .dark .reports-definitions {
//           background-color: #1e293b;
//           border-color: #334155;
//         }

//         .dark .reports-definition-item {
//           background-color: #273449;
//           border-color: #334155;
//         }

//         .dark .reports-definition-item span:first-child {
//           color: #e2e8f0;
//         }

//         .dark .reports-definition-item span:last-child {
//           color: #94a3b8;
//         }

//         .dark .reports-error {
//           background-color: #450a0a;
//           border-color: #7f1d1d;
//           color: #fecaca;
//         }

//         .dark .reports-error span {
//           color: #fecaca;
//         }

//         .dark .reports-page button.btn-primary {
//           background-color: var(--primary-color);
//           color: #ffffff;
//           border-color: var(--primary-color);
//         }

//         .reports-page input:focus {
//           border-color: var(--primary-color) !important;
//           box-shadow: 0 0 0 4px var(--primary-color-soft) !important;
//           outline: none !important;
//         }
//       `}</style>
//     </div>
//   )
// }

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import {
  ChartNoAxesCombined,
  Download,
  Calendar,
  Layers,
  DollarSign,
  Users,
  CreditCard,
  RefreshCw,
  AlertCircle,
  FileSpreadsheet,
  Wallet,
  TrendingUp,
  Receipt,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
} from 'lucide-react'

import { fetchJsonReport, downloadCsvReport } from '../../services/reportService'

import type {
  AdminReportResponse,
  ReportGroupBy,
  ReportType,
  PaymentReconciliationItem,
} from '../../types/report.types'

type ReportRow = Record<string, unknown>

interface Metric {
  key: string
  label: string
  value: unknown
  currency?: boolean
}

interface RevenueTotals {
  paymentsSucceeded: number
  grossCollected: number
  platformCommission: number
  gatewayFees: number
  helperEarnings: number
  averageBookingValue: number
}

interface RevenueSummaryData {
  totals: RevenueTotals
  periods: ReportRow[]
}

interface BookingPeriod extends ReportRow {
  period?: string
  created: number
  completed: number
  completionRate: number
  byStatus: ReportRow
}

interface PaymentPagination {
  page: number
  size: number
  totalElements?: number
  totalPages?: number
  hasNext?: boolean
  hasPrevious?: boolean
}

const DEFAULT_PAGE_SIZE = 20

const PAYMENT_ISSUE_LABELS: Record<string, string> = {
  STUCK_PAYMENT: 'Stuck Payment',
  BOOKING_NOT_PAID: 'Booking Not Paid',
  UNPAID_PAID_BOOKING: 'Unpaid Paid Booking',
  LEDGER_AMOUNT_MISMATCH: 'Ledger Amount Mismatch',
  MISSING_LEDGER_ENTRIES: 'Missing Ledger Entries',
}

const REPORT_TYPES: Array<{
  id: ReportType
  label: string
  description: string
  icon: typeof DollarSign
  color: string
}> = [
  {
    id: 'REVENUE_SUMMARY',
    label: 'Revenue Summary',
    description: 'Gross revenue, platform commission, helper earnings and deductions',
    icon: DollarSign,
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    id: 'BOOKINGS_SUMMARY',
    label: 'Bookings Volume',
    description: 'Completed, cancelled, in-progress jobs and assignment fulfillment',
    icon: Calendar,
    color: 'bg-blue-50 text-blue-600',
  },
  {
    id: 'CATEGORY_PERFORMANCE',
    label: 'Category Performance',
    description: 'Service demand, hourly rates, and volume breakdown by category',
    icon: Layers,
    color: 'bg-purple-50 text-purple-600',
  },
  {
    id: 'HELPER_PERFORMANCE',
    label: 'Helper Performance',
    description: 'Fulfillment counts, client ratings, active hours, and earnings',
    icon: Users,
    color: 'bg-amber-50 text-amber-600',
  },
  {
    id: 'PAYMENT_RECONCILIATION',
    label: 'Payment Reconciliation',
    description: 'Payment discrepancies and ledger validation issues',
    icon: CreditCard,
    color: 'bg-rose-50 text-rose-600',
  },
]

const REVENUE_FIELDS = [
  {
    key: 'paymentsSucceeded',
    label: 'Successful Payments',
    icon: CreditCard,
    currency: false,
  },
  {
    key: 'grossCollected',
    label: 'Gross Collected',
    icon: Wallet,
    currency: true,
  },
  {
    key: 'platformCommission',
    label: 'Platform Commission',
    icon: TrendingUp,
    currency: true,
  },
  {
    key: 'helperEarnings',
    label: 'Helper Earnings',
    icon: Users,
    currency: true,
  },
  {
    key: 'gatewayFees',
    label: 'Gateway Fees',
    icon: Receipt,
    currency: true,
  },
  {
    key: 'averageBookingValue',
    label: 'Average Booking Value',
    icon: DollarSign,
    currency: true,
  },
] as const

const EMPTY_BOOKING_TOTALS = {
  created: 0,
  completed: 0,
  cancelled: 0,
  noHelper: 0,
  searching: 0,
  assigned: 0,
  enRoute: 0,
  started: 0,
}

const BOOKING_STATUS_FIELDS = [
  'SEARCHING',
  'ASSIGNED',
  'EN_ROUTE',
  'STARTED',
  'COMPLETED',
  'PAID',
  'CANCELLED',
  'NO_HELPER',
  'DISPUTED',
]

function formatDate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function formatCurrency(value: unknown): string {
  const amount = Number(value)

  if (!Number.isFinite(amount)) {
    return '—'
  }

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

function formatNumber(value: unknown): string {
  const number = Number(value)

  if (!Number.isFinite(number)) {
    return '—'
  }

  return number.toLocaleString('en-IN')
}

function formatHeader(header: string): string {
  return header
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase())
}

function isObject(value: unknown): value is ReportRow {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function getArray(data: unknown, keys: string[]): ReportRow[] {
  if (Array.isArray(data)) {
    return data.filter(isObject)
  }

  if (!isObject(data)) {
    return []
  }

  for (const key of keys) {
    const value = data[key]

    if (Array.isArray(value)) {
      return value.filter(isObject)
    }
  }

  return []
}

function getDisplayValue(value: unknown): string {
  if (value === null || value === undefined || value === '') {
    return '—'
  }

  if (typeof value === 'boolean') {
    return value ? 'Yes' : 'No'
  }

  if (typeof value === 'number') {
    return formatNumber(value)
  }

  if (typeof value === 'object') {
    return JSON.stringify(value) ?? '—'
  }

  return String(value)
}

function isCurrencyField(key: string): boolean {
  const normalizedKey = key.toLowerCase()

  if (
    /count|percentage|percent|completionrate|successrate|ratio|quantity|rating|hour|duration/.test(
      normalizedKey,
    )
  ) {
    return false
  }

  return /amount|revenue|earning|commission|fee|collected|price|refund|gross|net|hourlyrate|averagebookingvalue/.test(
    normalizedKey,
  )
}

function getCellValue(key: string, value: unknown): string {
  if (value === null || value === undefined || value === '') {
    return '—'
  }

  if (key === 'issueCode') {
    const code = String(value)

    return PAYMENT_ISSUE_LABELS[code] ?? formatHeader(code)
  }

  if (typeof value === 'object') {
    return JSON.stringify(value) ?? '—'
  }

  if (typeof value === 'number') {
    return isCurrencyField(key) ? formatCurrency(value) : formatNumber(value)
  }

  if (typeof value === 'boolean') {
    return value ? 'Yes' : 'No'
  }

  return String(value)
}

/* Revenue data validation */

function getRevenueData(data: unknown): RevenueSummaryData | null {
  if (!isObject(data)) {
    return null
  }

  const totals = data.totals
  const periods = data.periods

  if (!isObject(totals) || !Array.isArray(periods)) {
    return null
  }

  const numericFields = [
    'paymentsSucceeded',
    'grossCollected',
    'platformCommission',
    'gatewayFees',
    'helperEarnings',
    'averageBookingValue',
  ] as const

  for (const field of numericFields) {
    const value = totals[field]

    if (value !== undefined && value !== null && !Number.isFinite(Number(value))) {
      return null
    }
  }

  return {
    totals: {
      paymentsSucceeded: Number(totals.paymentsSucceeded ?? 0),
      grossCollected: Number(totals.grossCollected ?? 0),
      platformCommission: Number(totals.platformCommission ?? 0),
      gatewayFees: Number(totals.gatewayFees ?? 0),
      helperEarnings: Number(totals.helperEarnings ?? 0),
      averageBookingValue: Number(totals.averageBookingValue ?? 0),
    },
    periods: periods.filter(isObject),
  }
}

/* Booking data validation */

function getBookingPeriods(data: unknown): BookingPeriod[] {
  if (!isObject(data) || !Array.isArray(data.periods)) {
    return []
  }

  return data.periods.filter(isObject).map((period) => {
    const status = isObject(period.byStatus) ? period.byStatus : {}

    return {
      ...period,
      created: Number(period.created ?? 0),
      completed: Number(period.completed ?? 0),
      completionRate: Number(period.completionRate ?? 0),
      byStatus: status,
    }
  })
}

/* Booking metrics */

function getBookingMetrics(periods: BookingPeriod[]): Metric[] {
  const totals = periods.reduce(
    (result, period) => {
      const status = period.byStatus

      result.created += period.created
      result.completed += period.completed
      result.cancelled += Number(status.CANCELLED ?? 0)
      result.noHelper += Number(status.NO_HELPER ?? 0)
      result.searching += Number(status.SEARCHING ?? 0)
      result.assigned += Number(status.ASSIGNED ?? 0)
      result.enRoute += Number(status.EN_ROUTE ?? 0)
      result.started += Number(status.STARTED ?? 0)

      return result
    },
    { ...EMPTY_BOOKING_TOTALS },
  )

  const effectiveCreated = Math.max(0, totals.created - totals.cancelled - totals.noHelper)

  const completionRate = effectiveCreated > 0 ? (totals.completed / effectiveCreated) * 100 : 0

  const inProgress = totals.assigned + totals.enRoute + totals.started

  return [
    {
      key: 'created',
      label: 'Total Bookings Created',
      value: totals.created,
    },
    {
      key: 'completed',
      label: 'Completed Bookings',
      value: totals.completed,
    },
    {
      key: 'cancelled',
      label: 'Cancelled Bookings',
      value: totals.cancelled,
    },
    {
      key: 'completionRate',
      label: 'Completion Rate',
      value: `${completionRate.toFixed(2)}%`,
    },
    {
      key: 'inProgress',
      label: 'In Progress',
      value: inProgress,
    },
    {
      key: 'searching',
      label: 'Searching for Helper',
      value: totals.searching,
    },
  ]
}

/* Generic metrics */

function getGenericMetrics(data: unknown): Metric[] {
  if (!isObject(data)) {
    return []
  }

  const summary = isObject(data.summary) ? data.summary : {}
  const totals = isObject(data.totals) ? data.totals : {}

  const source = Object.keys(summary).length > 0 ? summary : totals

  return Object.entries(source)
    .filter(([, value]) => typeof value === 'number' || typeof value === 'string')
    .map(([key, value]) => ({
      key,
      label: formatHeader(key),
      value,
      currency: isCurrencyField(key),
    }))
}

/* Payment data */

function getPaymentItems(data: unknown): PaymentReconciliationItem[] {
  if (!isObject(data)) {
    return []
  }

  const items = data.items ?? data.records ?? data.rows ?? data.periods

  if (!Array.isArray(items)) {
    return []
  }

  return items.filter(isObject) as PaymentReconciliationItem[]
}

function getPaymentPagination(
  data: unknown,
  fallbackPage: number,
  fallbackSize: number,
): PaymentPagination {
  if (!isObject(data)) {
    return {
      page: fallbackPage,
      size: fallbackSize,
    }
  }

  return {
    page: Number.isFinite(Number(data.page)) ? Number(data.page) : fallbackPage,

    size:
      Number.isFinite(Number(data.size)) && Number(data.size) > 0
        ? Number(data.size)
        : fallbackSize,

    totalElements: Number.isFinite(Number(data.totalElements))
      ? Number(data.totalElements)
      : undefined,

    totalPages: Number.isFinite(Number(data.totalPages)) ? Number(data.totalPages) : undefined,

    hasNext: typeof data.hasNext === 'boolean' ? data.hasNext : undefined,

    hasPrevious: typeof data.hasPrevious === 'boolean' ? data.hasPrevious : undefined,
  }
}

function getPaymentIssueSummary(items: PaymentReconciliationItem[]) {
  const counts: Record<string, number> = {}

  items.forEach((item) => {
    const code = String(item.issueCode ?? 'UNKNOWN')

    counts[code] = (counts[code] ?? 0) + 1
  })

  return Object.entries(counts).sort((a, b) => b[1] - a[1])
}

/* Booking table rows */

function getBookingTableRows(periods: BookingPeriod[]): ReportRow[] {
  return periods.map((period) => {
    const row: ReportRow = {
      period: period.period ?? '—',
      created: period.created,
      completed: period.completed,
      completionRate: `${(period.completionRate * 100).toFixed(2)}%`,
    }

    BOOKING_STATUS_FIELDS.forEach((status) => {
      row[status] = Number(period.byStatus[status] ?? 0)
    })

    return row
  })
}

/* Report table rows */

function getReportRows(type: ReportType, data: unknown): ReportRow[] {
  switch (type) {
    case 'REVENUE_SUMMARY':
      return getRevenueData(data)?.periods ?? []

    case 'BOOKINGS_SUMMARY':
      return getBookingTableRows(getBookingPeriods(data))

    case 'CATEGORY_PERFORMANCE':
      return getArray(data, ['categories', 'items', 'periods', 'records', 'rows'])

    case 'HELPER_PERFORMANCE':
      return getArray(data, ['helpers', 'items', 'periods', 'records', 'rows'])

    case 'PAYMENT_RECONCILIATION':
      return getPaymentItems(data) as ReportRow[]

    default:
      return []
  }
}

/* Report KPI metrics */

function getReportMetrics(type: ReportType, data: unknown): Metric[] {
  if (type === 'REVENUE_SUMMARY') {
    const revenue = getRevenueData(data)

    if (!revenue) {
      return []
    }

    return REVENUE_FIELDS.map((field) => ({
      key: field.key,
      label: field.label,
      value: revenue.totals[field.key],
      currency: field.currency,
    }))
  }

  if (type === 'BOOKINGS_SUMMARY') {
    return getBookingMetrics(getBookingPeriods(data))
  }

  return getGenericMetrics(data)
}

/* Table headers */

function getRowHeaders(rows: ReportRow[]): string[] {
  const headers = new Set<string>()

  rows.forEach((row) => {
    Object.keys(row).forEach((key) => {
      headers.add(key)
    })
  })

  return Array.from(headers)
}

export default function Reports() {
  const initialNow = new Date()
  const initialPast30 = new Date(initialNow)

  initialPast30.setDate(initialPast30.getDate() - 30)

  const [selectedType, setSelectedType] = useState<ReportType>('REVENUE_SUMMARY')
  const [groupBy, setGroupBy] = useState<ReportGroupBy>('day')
  const [fromDate, setFromDate] = useState(formatDate(initialPast30))
  const [toDate, setToDate] = useState(formatDate(initialNow))

  const [reportData, setReportData] = useState<AdminReportResponse | null>(null)

  const [loading, setLoading] = useState(false)
  const [downloadingCsv, setDownloadingCsv] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [page, setPage] = useState(0)
  const [pageSize] = useState(DEFAULT_PAGE_SIZE)

  const requestIdRef = useRef(0)

  /* Fetch report */

  const loadReport = useCallback(async () => {
    const requestId = ++requestIdRef.current

    if (fromDate && toDate && fromDate > toDate) {
      setError('The From date cannot be later than the To date.')
      setReportData(null)
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await fetchJsonReport({
        type: selectedType,
        from: fromDate || undefined,
        to: toDate || undefined,
        groupBy,
        ...(selectedType === 'PAYMENT_RECONCILIATION' ? { page, size: pageSize } : {}),
      })

      if (requestId !== requestIdRef.current) {
        return
      }

      setReportData(response)
    } catch (err: unknown) {
      if (requestId !== requestIdRef.current) {
        return
      }

      const message =
        err instanceof Error ? err.message : 'Failed to generate report. Please try again.'

      setError(message)
      setReportData(null)
    } finally {
      if (requestId === requestIdRef.current) {
        setLoading(false)
      }
    }
  }, [selectedType, fromDate, toDate, groupBy, page, pageSize])

  useEffect(() => {
    void loadReport()

    return () => {
      requestIdRef.current += 1
    }
  }, [loadReport])

  /* CSV export */

  const handleExportCsv = async () => {
    if (fromDate && toDate && fromDate > toDate) {
      setError('The From date cannot be later than the To date.')
      return
    }

    setDownloadingCsv(true)
    setError(null)

    try {
      await downloadCsvReport({
        type: selectedType,
        from: fromDate || undefined,
        to: toDate || undefined,
        groupBy,
      })
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unable to download CSV.'

      setError(`Failed to download CSV: ${message}`)
    } finally {
      setDownloadingCsv(false)
    }
  }

  /* Date presets */

  const setPresetRange = (days: number) => {
    const end = new Date()
    const start = new Date(end)

    if (days === 365) {
      start.setFullYear(start.getFullYear() - 1)
    } else {
      start.setDate(start.getDate() - days)
    }

    setPage(0)
    setFromDate(formatDate(start))
    setToDate(formatDate(end))
  }

  /* Report calculations */

  const rows = useMemo(
    () => getReportRows(selectedType, reportData?.data),
    [selectedType, reportData],
  )

  const metrics = useMemo(
    () => getReportMetrics(selectedType, reportData?.data),
    [selectedType, reportData],
  )

  const paymentItems = useMemo(() => getPaymentItems(reportData?.data), [reportData])

  const paymentPagination = useMemo(
    () => getPaymentPagination(reportData?.data, page, pageSize),
    [reportData, page, pageSize],
  )

  const paymentIssueSummary = useMemo(() => getPaymentIssueSummary(paymentItems), [paymentItems])

  const headers = useMemo(() => {
    if (selectedType === 'PAYMENT_RECONCILIATION') {
      return ['paymentId', 'bookingId', 'issueCode', 'expected', 'actual']
    }

    return getRowHeaders(rows)
  }, [rows, selectedType])

  const selectedReportLabel =
    REPORT_TYPES.find((item) => item.id === selectedType)?.label ?? 'Report'

  const isPaymentReport = selectedType === 'PAYMENT_RECONCILIATION'

  const currentPage = paymentPagination.page
  const currentPageSize = paymentPagination.size

  const canGoPrevious = paymentPagination.hasPrevious ?? currentPage > 0

  const canGoNext =
    paymentPagination.hasNext ??
    (paymentPagination.totalPages !== undefined
      ? currentPage + 1 < paymentPagination.totalPages
      : paymentPagination.totalElements !== undefined
        ? (currentPage + 1) * currentPageSize < paymentPagination.totalElements
        : rows.length >= currentPageSize)

  const goToPreviousPage = () => {
    if (canGoPrevious && !loading) {
      setPage(Math.max(0, currentPage - 1))
    }
  }

  const goToNextPage = () => {
    if (canGoNext && !loading) {
      setPage(currentPage + 1)
    }
  }

  return (
    <div className="reports-page min-h-full space-y-6 bg-slate-50 p-4 md:p-6">
      {/* Page Header */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="reports-icon flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary shadow-sm">
            <ChartNoAxesCombined className="h-6 w-6" />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Reports & Analytics
            </h1>

            <p className="text-sm text-slate-500">
              Generate detailed platform metrics and export CSV statements.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => void loadReport()}
            disabled={loading}
            className="btn-primary flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold shadow-sm disabled:opacity-50"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />

            {loading ? 'Generating...' : 'Generate Report'}
          </button>

          <button
            onClick={() => void handleExportCsv()}
            disabled={downloadingCsv || loading}
            className="btn-primary flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold shadow-sm disabled:opacity-50"
          >
            <Download size={14} />

            {downloadingCsv ? 'Downloading...' : 'Export CSV'}
          </button>
        </div>
      </div>

      {/* Error */}

      {error && (
        <div className="reports-error flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={18} className="shrink-0" />

          <span>{error}</span>

          <button onClick={() => void loadReport()} className="ml-auto font-semibold underline">
            Retry
          </button>
        </div>
      )}

      {/* Report Type Cards */}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {REPORT_TYPES.map((report) => {
          const Icon = report.icon
          const isSelected = selectedType === report.id

          return (
            <button
              key={report.id}
              onClick={() => {
                setPage(0)
                setSelectedType(report.id)
              }}
              className={`reports-type-card flex flex-col justify-between rounded-2xl border p-4 text-left shadow-xs transition ${
                isSelected
                  ? 'selected border-[var(--primary-color)] bg-primary-soft ring-2 ring-[var(--primary-color)]'
                  : 'border-slate-200 bg-white hover:border-[var(--primary-color)] hover:bg-primary-soft'
              }`}
            >
              <div>
                <div
                  className={`reports-type-icon flex h-9 w-9 items-center justify-center rounded-xl ${report.color}`}
                >
                  <Icon size={18} />
                </div>

                <h3 className="mt-3 text-sm font-bold text-slate-900">{report.label}</h3>

                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
                  {report.description}
                </p>
              </div>
            </button>
          )
        })}
      </div>

      {/* Filters */}

      <div className="reports-filters flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-600">From:</span>

            <input
              type="date"
              value={fromDate}
              max={toDate || undefined}
              onChange={(event) => {
                setPage(0)
                setFromDate(event.target.value)
              }}
              className="reports-date-input rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-800 outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-600">To:</span>

            <input
              type="date"
              value={toDate}
              min={fromDate || undefined}
              onChange={(event) => {
                setPage(0)
                setToDate(event.target.value)
              }}
              className="reports-date-input rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-800 outline-none"
            />
          </div>

          <div className="flex items-center gap-1">
            {[7, 30, 90, 365].map((days) => (
              <button
                key={days}
                onClick={() => setPresetRange(days)}
                className="reports-preset rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-primary-soft hover:text-primary"
              >
                {days === 365 ? '1Y' : `${days}D`}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-slate-600">Group By:</span>

          <div className="reports-group-control flex rounded-xl bg-slate-100 p-1">
            {(['day', 'week', 'month'] as ReportGroupBy[]).map((mode) => (
              <button
                key={mode}
                onClick={() => {
                  setPage(0)
                  setGroupBy(mode)
                }}
                className={`reports-group-button rounded-lg px-3 py-1 text-xs font-semibold capitalize transition ${
                  groupBy === mode
                    ? 'active bg-primary text-white shadow-xs'
                    : 'text-slate-500 hover:bg-primary-soft hover:text-primary'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Report Metrics */}

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900">{selectedReportLabel} Overview</h2>

          <span className="text-xs text-slate-500">Selected date range</span>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-28 animate-pulse rounded-2xl border border-slate-200 bg-white"
              />
            ))}
          </div>
        ) : metrics.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {metrics.map((metric) => {
              const revenueField = REVENUE_FIELDS.find((field) => field.key === metric.key)

              const Icon =
                revenueField?.icon ??
                (selectedType === 'CATEGORY_PERFORMANCE'
                  ? Layers
                  : selectedType === 'HELPER_PERFORMANCE'
                    ? Users
                    : selectedType === 'PAYMENT_RECONCILIATION'
                      ? CreditCard
                      : Calendar)

              return (
                <div
                  key={metric.key}
                  className="reports-kpi-card rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-slate-500">{metric.label}</p>

                    <div className="reports-kpi-icon flex h-9 w-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
                      <Icon size={18} />
                    </div>
                  </div>

                  <p className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
                    {metric.currency ? formatCurrency(metric.value) : getDisplayValue(metric.value)}
                  </p>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-500">
            No summary metrics were provided for this report.
          </div>
        )}
      </div>

      {/* Payment Settlement Notice */}

      {isPaymentReport && (
        <>
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            Gateway settlement tracking is not currently persisted by the backend. Payment report
            data should not be interpreted as gateway settlement reconciliation.
          </div>

          {/* Payment Discrepancy Summary */}

          <div className="reports-discrepancy-card rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                <AlertTriangle size={18} />
              </div>

              <div>
                <h2 className="text-sm font-bold text-slate-900">Payment Discrepancy Summary</h2>

                <p className="text-xs text-slate-500">Issue breakdown for the current page only</p>
              </div>
            </div>

            <div className="mb-4 rounded-xl bg-rose-50 p-4">
              <p className="text-xs font-semibold text-rose-700">
                Total Discrepancies on Current Page
              </p>

              <p className="mt-1 text-2xl font-bold text-rose-700">
                {formatNumber(paymentItems.length)}
              </p>
            </div>

            {paymentIssueSummary.length > 0 ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {paymentIssueSummary.map(([code, count]) => (
                  <div key={code} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <p className="text-xs font-semibold text-slate-600">
                      {PAYMENT_ISSUE_LABELS[code] ?? formatHeader(code)}
                    </p>

                    <p className="mt-1 text-xl font-bold text-slate-900">{formatNumber(count)}</p>

                    <p className="mt-0.5 text-[11px] text-slate-400">{code}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">No payment discrepancies found on this page.</p>
            )}
          </div>
        </>
      )}

      {/* Data Table */}

      <div className="reports-table-card overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="reports-table-header flex items-center justify-between border-b border-slate-100 bg-primary-soft px-6 py-4">
          <div>
            <h2 className="text-sm font-bold text-slate-900">{selectedReportLabel} Data Table</h2>

            <p className="mt-0.5 text-xs text-slate-500">
              Generated{' '}
              {reportData?.generatedAt && !Number.isNaN(new Date(reportData.generatedAt).getTime())
                ? new Date(reportData.generatedAt).toLocaleString()
                : '—'}{' '}
              • Grouped by {groupBy}
            </p>
          </div>

          <span className="reports-row-count rounded-full bg-slate-200 px-2.5 py-0.5 font-mono text-[11px] text-slate-700">
            {rows.length} rows
          </span>
        </div>

        {loading ? (
          <div className="reports-empty-state p-14 text-center text-slate-500">
            <RefreshCw size={24} className="mx-auto mb-2 animate-spin text-primary" />

            <p className="text-sm font-medium">Generating report...</p>
          </div>
        ) : rows.length === 0 ? (
          <div className="reports-empty-state p-14 text-center text-slate-500">
            <FileSpreadsheet size={32} className="mx-auto mb-2 text-slate-300" />

            <p className="text-sm font-medium">No records found for the selected date range.</p>

            <p className="mt-1 text-xs text-slate-400">
              Try expanding the date range or selecting another report.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="reports-data-table w-full text-left text-xs">
              <thead className="border-b border-slate-100 bg-primary-soft font-semibold text-slate-600">
                <tr>
                  {headers.map((header) => (
                    <th
                      key={header}
                      className="whitespace-nowrap px-5 py-3 font-bold uppercase tracking-wider"
                    >
                      {header === 'issueCode' ? 'Issue Description' : formatHeader(header)}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 text-slate-700">
                {rows.map((row, index) => (
                  <tr
                    key={String(row.id ?? row.paymentId ?? row.period ?? index)}
                    className="transition hover:bg-[var(--primary-color-soft)]"
                  >
                    {headers.map((header) => (
                      <td
                        key={header}
                        className="whitespace-nowrap px-5 py-3 font-medium text-slate-900"
                      >
                        {getCellValue(header, row[header])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Payment Pagination */}

        {isPaymentReport && (
          <div className="reports-pagination flex flex-col gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-700">
                Page {currentPage + 1}
                <span className="mx-2 text-slate-300">|</span>
                Page size: {currentPageSize}
              </p>

              <p className="mt-1 text-[11px] text-slate-500">
                {paymentPagination.totalElements !== undefined
                  ? `Total records: ${formatNumber(paymentPagination.totalElements)}`
                  : 'Showing records returned for this page.'}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={goToPreviousPage}
                disabled={!canGoPrevious || loading}
                className="reports-pagination-button flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={15} />
                Previous
              </button>

              <button
                onClick={goToNextPage}
                disabled={!canGoNext || loading}
                className="reports-pagination-button flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Field Definitions */}

      {reportData?.definitions && Object.keys(reportData.definitions).length > 0 && (
        <div className="reports-definitions rounded-xl border border-slate-200 bg-white p-4">
          <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            Field Definitions
          </h4>

          <div className="grid grid-cols-1 gap-3 text-xs text-slate-600 sm:grid-cols-2 md:grid-cols-3">
            {Object.entries(reportData.definitions).map(([field, definition]) => (
              <div
                key={field}
                className="reports-definition-item rounded-lg border border-slate-100 bg-slate-50 p-2.5"
              >
                <span className="block font-mono text-[11px] font-semibold text-slate-800">
                  {PAYMENT_ISSUE_LABELS[field] ?? formatHeader(field)}
                </span>

                <span className="mt-0.5 block text-slate-500">{String(definition ?? '')}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Dark Theme Styles */}

      <style>{`
        .dark .reports-page {
          background-color: #0f172a;
          color: #e2e8f0;
        }

        .dark .reports-page h1,
        .dark .reports-page h2,
        .dark .reports-page h3,
        .dark .reports-page h4 {
          color: #f1f5f9;
        }

        .dark .reports-page p,
        .dark .reports-page span {
          color: #94a3b8;
        }

        .dark .reports-icon {
          background-color: var(--primary-color-soft);
          color: var(--primary-color);
        }

        .dark .reports-page button:not(.btn-primary) {
          border-color: #334155;
        }

        .dark .reports-page button:not(.btn-primary):not(.selected):not(.active) {
          color: #cbd5e1;
        }

        .dark .reports-page button:not(.btn-primary):not(.selected):not(.active):hover {
          background-color: #334155;
        }

        .dark .reports-type-card {
          background-color: #1e293b;
          border-color: #334155;
        }

        .dark .reports-type-card:hover {
          background-color: #273449;
          border-color: #475569;
        }

        .dark .reports-type-card.selected {
          background-color: var(--primary-color-soft);
          border-color: var(--primary-color);
          color: var(--primary-color);
        }

        .dark .reports-type-card.selected h3 {
          color: var(--primary-color);
        }

        .dark .reports-type-card.selected p {
          color: #cbd5e1;
        }

        .dark .reports-type-icon.bg-emerald-50 {
          background-color: #064e3b;
          color: #6ee7b7;
        }

        .dark .reports-type-icon.bg-blue-50 {
          background-color: #1e3a8a;
          color: #93c5fd;
        }

        .dark .reports-type-icon.bg-purple-50 {
          background-color: #581c87;
          color: #d8b4fe;
        }

        .dark .reports-type-icon.bg-amber-50 {
          background-color: #78350f;
          color: #fcd34d;
        }

        .dark .reports-type-icon.bg-rose-50 {
          background-color: #881337;
          color: #fda4af;
        }

        .dark .reports-filters {
          background-color: #1e293b;
          border-color: #334155;
        }

        .dark .reports-date-input {
          background-color: #0f172a;
          border-color: #475569;
          color: #e2e8f0;
          color-scheme: dark;
        }

        .dark .reports-preset,
        .dark .reports-group-control {
          background-color: #334155;
        }

        .dark .reports-group-button.active {
          background-color: var(--primary-color);
          color: #ffffff;
          border-color: var(--primary-color);
        }

        .dark .reports-kpi-card {
          background-color: #1e293b;
          border-color: #334155;
        }

        .dark .reports-kpi-card p {
          color: #e2e8f0;
        }

        .dark .reports-kpi-card p:first-child {
          color: #94a3b8;
        }

        .dark .reports-kpi-icon {
          background-color: var(--primary-color-soft);
          color: var(--primary-color);
        }

        .dark .reports-table-card {
          background-color: #1e293b;
          border-color: #334155;
        }

        .dark .reports-table-header {
          background-color: #273449;
          border-color: #334155;
        }

        .dark .reports-row-count {
          background-color: #334155;
          color: #cbd5e1;
        }

        .dark .reports-data-table thead {
          background-color: #273449;
          border-color: #334155;
          color: #cbd5e1;
        }

        .dark .reports-data-table tbody tr {
          border-color: #334155;
        }

        .dark .reports-data-table tbody tr:hover {
          background-color: var(--primary-color-soft);
        }

        .dark .reports-data-table tbody td {
          color: #e2e8f0;
        }

        .dark .reports-empty-state {
          background-color: #1e293b;
          color: #94a3b8;
        }

        .dark .reports-definitions {
          background-color: #1e293b;
          border-color: #334155;
        }

        .dark .reports-definition-item {
          background-color: #273449;
          border-color: #334155;
        }

        .dark .reports-definition-item span:first-child {
          color: #e2e8f0;
        }

        .dark .reports-definition-item span:last-child {
          color: #94a3b8;
        }

        .dark .reports-error {
          background-color: #450a0a;
          border-color: #7f1d1d;
          color: #fecaca;
        }

        .dark .reports-error span {
          color: #fecaca;
        }

        .dark .reports-discrepancy-card {
          background-color: #1e293b;
          border-color: #334155;
        }

        .dark .reports-discrepancy-card > div > div {
          border-color: #334155;
        }

        .dark .reports-discrepancy-card .bg-rose-50 {
          background-color: #4c0519;
        }

        .dark .reports-pagination {
          border-color: #334155;
        }

        .dark .reports-pagination-button {
          background-color: #1e293b;
          border-color: #475569;
          color: #e2e8f0;
        }

        .dark .reports-pagination-button:disabled {
          opacity: 0.4;
        }

        .dark .reports-page button.btn-primary {
          background-color: var(--primary-color);
          color: #ffffff;
          border-color: var(--primary-color);
        }

        .reports-page input:focus {
          border-color: var(--primary-color) !important;
          box-shadow: 0 0 0 4px var(--primary-color-soft) !important;
          outline: none !important;
        }
      `}</style>
    </div>
  )
}
