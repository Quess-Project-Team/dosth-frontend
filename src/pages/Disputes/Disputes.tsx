// import { useCallback, useEffect, useMemo, useState } from 'react'
// import type { FormEvent } from 'react'
// import { MessageSquareWarning, Search, Eye, AlertCircle, X, RefreshCw, Send } from 'lucide-react'

// import { getDisputes, getDispute, updateDispute } from '../../services/disputeService'

// import type { DisputeDetailResponse, DisputeListItem } from '../../types/dispute.types'

// // UI filter values are also the valid API status values.
// // Never send the display label "UNDER REVIEW" to the backend.
// type DisputeStatusFilter = 'ALL' | 'OPEN' | 'IN_REVIEW' | 'RESOLVED'

// type RoleFilter = 'ALL' | 'CUSTOMER' | 'HELPER'

// const DISPUTE_PAGE_SIZE = 100

// const STATUS_FILTERS: {
//   value: DisputeStatusFilter
//   label: string
// }[] = [
//   { value: 'ALL', label: 'All' },
//   { value: 'OPEN', label: 'OPEN' },
//   { value: 'IN_REVIEW', label: 'UNDER REVIEW' },
//   { value: 'RESOLVED', label: 'RESOLVED' },
// ]

// function getErrorMessage(err: unknown): string {
//   if (!err || typeof err !== 'object') {
//     return 'Something went wrong. Please try again.'
//   }

//   const error = err as {
//     message?: string
//     response?: {
//       data?: {
//         message?: string
//         detail?: string
//       }
//     }
//   }

//   return (
//     error.response?.data?.message ||
//     error.response?.data?.detail ||
//     error.message ||
//     'Something went wrong. Please try again.'
//   )
// }

// // Convert API status values into readable UI labels.
// function formatStatus(status: string): string {
//   if (status === 'IN_REVIEW') return 'UNDER REVIEW'

//   return status.replaceAll('_', ' ')
// }

// function getStatusBadge(status: string): string {
//   switch (status.toUpperCase()) {
//     case 'OPEN':
//       return 'bg-amber-100 text-amber-800 border-amber-200'

//     case 'IN_REVIEW':
//       return 'bg-blue-100 text-blue-800 border-blue-200'

//     case 'RESOLVED':
//       return 'bg-green-100 text-green-800 border-green-200'

//     case 'REJECTED':
//       return 'bg-rose-100 text-rose-800 border-rose-200'

//     default:
//       return 'bg-slate-100 text-slate-800 border-slate-200'
//   }
// }

// export default function Disputes() {
//   const [disputes, setDisputes] = useState<DisputeListItem[]>([])
//   const [allDisputes, setAllDisputes] = useState<DisputeListItem[]>([])

//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [notice, setNotice] = useState<string | null>(null)

//   // Search and filters
//   const [search, setSearch] = useState('')
//   const [statusFilter, setStatusFilter] = useState<DisputeStatusFilter>('ALL')
//   const [roleFilter, setRoleFilter] = useState<RoleFilter>('ALL')

//   // Selected dispute details
//   const [selectedId, setSelectedId] = useState<number | null>(null)
//   const [detail, setDetail] = useState<DisputeDetailResponse | null>(null)
//   const [detailLoading, setDetailLoading] = useState(false)

//   // Resolution form
//   const [nextStatus, setNextStatus] = useState('')
//   const [outcome, setOutcome] = useState('')
//   const [note, setNote] = useState('')
//   const [submittingAction, setSubmittingAction] = useState(false)

//   /**
//    * Load disputes.
//    *
//    * Request 1: Current status and role filters.
//    * Request 2: All disputes for dashboard statistics.
//    *
//    * The UNDER REVIEW button uses value IN_REVIEW.
//    */
//   const fetchDisputeList = useCallback(async () => {
//     setLoading(true)
//     setError(null)

//     try {
//       const apiStatus = statusFilter === 'ALL' ? undefined : statusFilter

//       const apiRole = roleFilter === 'ALL' ? undefined : roleFilter

//       const [filteredResponse, allResponse] = await Promise.all([
//         getDisputes({
//           status: apiStatus ? [apiStatus] : undefined,
//           raisedByRole: apiRole,
//           size: DISPUTE_PAGE_SIZE,
//         }),

//         getDisputes({
//           size: DISPUTE_PAGE_SIZE,
//         }),
//       ])

//       setDisputes(filteredResponse.content ?? [])
//       setAllDisputes(allResponse.content ?? [])
//     } catch (err: unknown) {
//       setError(getErrorMessage(err))
//     } finally {
//       setLoading(false)
//     }
//   }, [statusFilter, roleFilter])

//   useEffect(() => {
//     void fetchDisputeList()
//   }, [fetchDisputeList])

//   // Open dispute details.
//   const openDetail = async (id: number) => {
//     setSelectedId(id)
//     setDetail(null)
//     setDetailLoading(true)

//     setNextStatus('')
//     setOutcome('')
//     setNote('')

//     try {
//       const response = await getDispute(id)

//       setDetail(response)

//       if (response.allowedNextStatuses && response.allowedNextStatuses.length > 0) {
//         setNextStatus(response.allowedNextStatuses[0])
//       }
//     } catch (err: unknown) {
//       setNotice(`Could not load dispute details: ${getErrorMessage(err)}`)
//     } finally {
//       setDetailLoading(false)
//     }
//   }

//   // Close dispute details.
//   const closeDetail = () => {
//     if (submittingAction) return

//     setSelectedId(null)
//     setDetail(null)
//     setNextStatus('')
//     setOutcome('')
//     setNote('')
//   }

//   // Submit dispute status update.
//   const handleResolve = async (event: FormEvent<HTMLFormElement>) => {
//     event.preventDefault()

//     if (selectedId === null || !nextStatus) return

//     setSubmittingAction(true)
//     setNotice(null)

//     try {
//       await updateDispute(selectedId, {
//         status: nextStatus,
//         outcome: outcome.trim() || undefined,
//         note: note.trim() || undefined,
//         expectedStatus: detail?.dispute?.status,
//       })

//       setNotice(
//         `Dispute #${selectedId} status updated to ${formatStatus(nextStatus)} successfully.`,
//       )

//       setSelectedId(null)
//       setDetail(null)

//       await fetchDisputeList()
//     } catch (err: unknown) {
//       setNotice(`Error: ${getErrorMessage(err)}`)
//     } finally {
//       setSubmittingAction(false)
//     }
//   }

//   // Search disputes by dispute ID, booking ID, reason or raised-by name.
//   const filtered = useMemo(() => {
//     const query = search.toLowerCase().trim()

//     if (!query) return disputes

//     return disputes.filter((dispute) => {
//       return (
//         String(dispute.id).includes(query) ||
//         String(dispute.bookingId).includes(query) ||
//         dispute.reasonSummary?.toLowerCase().includes(query) ||
//         dispute.raisedBy?.fullName?.toLowerCase().includes(query)
//       )
//     })
//   }, [disputes, search])

//   // Statistics are calculated from the unfiltered dispute list.
//   const totalCount = allDisputes.length

//   const openCount = allDisputes.filter((dispute) => dispute.status === 'OPEN').length

//   const underReviewCount = allDisputes.filter((dispute) => dispute.status === 'IN_REVIEW').length

//   const resolvedCount = allDisputes.filter((dispute) => dispute.status === 'RESOLVED').length

//   return (
//     <div className="disputes-page min-h-full space-y-6 bg-slate-50 p-4 text-slate-900 md:p-6">
//       {/* Header */}
//       <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//         <div className="flex items-center gap-3">
//           <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary shadow-sm">
//             <MessageSquareWarning className="h-6 w-6" />
//           </div>

//           <div>
//             <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dispute Management</h1>

//             <p className="text-sm text-slate-500">
//               Review and resolve conflict tickets between customers and helpers.
//             </p>
//           </div>
//         </div>

//         <button
//           type="button"
//           onClick={() => void fetchDisputeList()}
//           disabled={loading}
//           // className="flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-50"
//           className="btn-primary flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold shadow-sm disabled:opacity-50"
//         >
//           <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
//           <span>Refresh</span>
//         </button>
//       </div>

//       {/* Success and error notice */}
//       {notice && (
//         <div
//           role="status"
//           className="flex items-center justify-between rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800"
//         >
//           <span>{notice}</span>
//           <button
//             type="button"
//             onClick={() => setNotice(null)}
//             className="text-blue-500 hover:text-blue-700"
//             aria-label="Dismiss notification"
//           >
//             <X className="h-4 w-4" />
//           </button>
//         </div>
//       )}

//       {/* Error */}
//       {error && (
//         <div
//           role="alert"
//           className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
//         >
//           <AlertCircle size={18} className="shrink-0" />

//           <span>{error}</span>
//           <button
//             type="button"
//             onClick={() => void fetchDisputeList()}
//             className="ml-auto font-semibold underline"
//           >
//             Retry
//           </button>
//         </div>
//       )}

//       {/* KPI Cards */}
//       <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
//         <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//           <p className="text-xs font-semibold uppercase text-slate-500">Total Disputes</p>
//           <p className="mt-2 text-3xl font-bold text-slate-900">{totalCount}</p>
//         </div>

//         <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5 shadow-sm">
//           <p className="text-xs font-semibold uppercase text-amber-700">Open Tickets</p>
//           <p className="mt-2 text-3xl font-bold text-amber-800">{openCount}</p>
//         </div>

//         <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-5 shadow-sm">
//           <p className="text-xs font-semibold uppercase text-blue-700">Under Review</p>
//           <p className="mt-2 text-3xl font-bold text-blue-800">{underReviewCount}</p>
//         </div>

//         <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 shadow-sm">
//           <p className="text-xs font-semibold uppercase text-emerald-700">Resolved</p>
//           <p className="mt-2 text-3xl font-bold text-emerald-800">{resolvedCount}</p>
//         </div>
//       </div>

//       {/* Search and Filters */}
//       <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
//         <div className="relative flex-1 sm:max-w-xs">
//           <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

//           <input
//             type="search"
//             placeholder="Search dispute or booking ID..."
//             value={search}
//             onChange={(event) => setSearch(event.target.value)}
//             aria-label="Search disputes"
//             // className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
//             className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-[var(--primary-color)] focus:bg-white focus:ring-4 focus:ring-[var(--primary-color-soft)]"
//           />
//         </div>

//         <div className="flex flex-wrap items-center gap-2">
//           {/* Status filters */}
//           <div className="flex flex-wrap rounded-xl border border-slate-200 bg-slate-50 p-1">
//             {STATUS_FILTERS.map((filter) => (
//               <button
//                 key={filter.value}
//                 type="button"
//                 onClick={() => setStatusFilter(filter.value)}
//                 aria-pressed={statusFilter === filter.value}
//                 className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
//                   statusFilter === filter.value
//                     ? 'bg-primary text-white shadow-sm'
//                     : 'text-slate-500 hover:bg-primary-soft hover:text-primary'
//                 }`}
//               >
//                 {filter.label}
//               </button>
//             ))}
//           </div>

//           {/* Raised by role filter */}
//           <select
//             value={roleFilter}
//             onChange={(event) => setRoleFilter(event.target.value as RoleFilter)}
//             aria-label="Filter disputes by role"
//             // className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm outline-none"
//             className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
//           >
//             <option value="ALL">All Roles</option>
//             <option value="CUSTOMER">Customer</option>
//             <option value="HELPER">Helper</option>
//           </select>
//         </div>
//       </div>

//       {/* Disputes Table */}
//       {loading ? (
//         <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-slate-500">
//           {/* <RefreshCw size={24} className="mx-auto mb-2 animate-spin text-amber-600" /> */}
//           <RefreshCw size={24} className="mx-auto mb-2 animate-spin text-primary" />
//           <p className="text-sm font-medium">Loading live dispute cases...</p>
//         </div>
//       ) : filtered.length === 0 ? (
//         <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-500">
//           <p className="text-sm font-medium">No dispute tickets match current criteria.</p>
//         </div>
//       ) : (
//         <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//           <div className="overflow-x-auto">
//             <table className="w-full min-w-[900px] border-collapse text-left text-sm">
//               <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
//                 <tr>
//                   <th className="px-5 py-3.5">Dispute ID</th>
//                   <th className="px-5 py-3.5">Booking ID</th>
//                   <th className="px-5 py-3.5">Service</th>
//                   <th className="px-5 py-3.5">Raised By</th>
//                   <th className="px-5 py-3.5">Reason Summary</th>
//                   <th className="px-5 py-3.5">Created</th>
//                   <th className="px-5 py-3.5">Status</th>
//                   <th className="px-5 py-3.5 text-right">Action</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-slate-100 text-slate-700">
//                 {filtered.map((dispute) => (
//                   <tr key={dispute.id} className="transition hover:bg-slate-50/80">
//                     <td className="px-5 py-3.5 font-bold text-slate-900">#{dispute.id}</td>
//                     <td className="px-5 py-3.5 font-mono text-xs">#{dispute.bookingId}</td>
//                     <td className="px-5 py-3.5 text-xs text-slate-600">
//                       {dispute.categoryName || 'General'}
//                     </td>
//                     <td className="px-5 py-3.5">
//                       <p className="font-medium text-slate-900">
//                         {dispute.raisedBy?.fullName || 'User'}
//                       </p>
//                       <span className="text-[10px] font-bold uppercase text-slate-400">
//                         {dispute.raisedBy?.role || 'Unknown'}
//                       </span>
//                     </td>
//                     <td className="max-w-xs truncate px-5 py-3.5 text-xs text-slate-600">
//                       {dispute.reasonSummary || 'No details specified.'}
//                     </td>
//                     <td className="px-5 py-3.5 text-xs text-slate-500">
//                       {new Date(dispute.createdAt).toLocaleDateString('en-IN')}
//                     </td>
//                     <td className="px-5 py-3.5">
//                       <span
//                         className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getStatusBadge(dispute.status)}`}
//                       >
//                         {formatStatus(dispute.status)}
//                       </span>
//                     </td>
//                     <td className="px-5 py-3.5 text-right">
//                       <button
//                         type="button"
//                         onClick={() => void openDetail(dispute.id)}
//                         // className="rounded-lg border border-slate-200 p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
//                         className="rounded-lg border border-[var(--primary-color)] p-1.5 text-primary transition hover:bg-primary-soft hover:text-primary"
//                         title="Inspect and resolve"
//                         aria-label={`View dispute ${dispute.id}`}
//                       >
//                         <Eye size={16} />
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}

//       {/* Dispute Detail and Resolution Modal */}
//       {selectedId !== null && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
//           <div className="dispute-modal max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
//             {/* Modal Header */}
//             <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
//               <h2 className="text-lg font-bold text-slate-900">Dispute #{selectedId} Details</h2>

//               <button
//                 type="button"
//                 onClick={closeDetail}
//                 disabled={submittingAction}
//                 className="rounded-lg p-1 text-slate-400 hover:text-slate-600 disabled:opacity-50"
//                 aria-label="Close dispute details"
//               >
//                 <X className="h-5 w-5" />
//               </button>
//             </div>

//             {detailLoading || !detail ? (
//               <div className="p-10 text-center text-slate-500">
//                 <RefreshCw size={24} className="mx-auto mb-2 animate-spin text-amber-600" />
//                 <p className="text-xs">Fetching dispute case file...</p>
//               </div>
//             ) : (
//               <div className="space-y-5 p-6 text-sm">
//                 {/* Case Information */}
//                 <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4">
//                   <div className="flex items-center justify-between">
//                     <span className="text-xs font-semibold uppercase text-slate-500">
//                       Dispute Status:
//                     </span>

//                     <span
//                       className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${getStatusBadge(detail.dispute.status)}`}
//                     >
//                       {formatStatus(detail.dispute.status)}
//                     </span>
//                   </div>

//                   <div className="grid grid-cols-1 gap-2 border-t border-slate-200 pt-2 text-xs text-slate-600 sm:grid-cols-2">
//                     <p>
//                       <strong>Booking:</strong> #{detail.dispute.bookingId}
//                     </p>

//                     <p>
//                       <strong>Raised By:</strong> {detail.dispute.raisedBy?.fullName || 'Unknown'} (
//                       {detail.dispute.raisedBy?.role || 'Unknown'})
//                     </p>

//                     <p>
//                       <strong>Created At:</strong>{' '}
//                       {new Date(detail.dispute.createdAt).toLocaleString()}
//                     </p>

//                     {detail.dispute.resolvedAt && (
//                       <p>
//                         <strong>Resolved At:</strong>{' '}
//                         {new Date(detail.dispute.resolvedAt).toLocaleString()}
//                       </p>
//                     )}
//                   </div>

//                   <div className="border-t border-slate-200 pt-2">
//                     <p className="text-xs font-bold text-slate-700">Reason / Complaint:</p>
//                     <p className="mt-1 rounded-lg border border-slate-200 bg-white p-2.5 text-xs text-slate-800">
//                       {detail.dispute.reason}
//                     </p>
//                   </div>

//                   {detail.dispute.resolution && (
//                     <div className="border-t border-slate-200 pt-2">
//                       <p className="text-xs font-bold text-green-700">Resolution Recorded:</p>
//                       <p className="mt-1 rounded-lg border border-slate-200 bg-white p-2.5 text-xs text-slate-800">
//                         {detail.dispute.resolution}
//                       </p>
//                     </div>
//                   )}
//                 </div>

//                 {/* Resolution Form */}
//                 <form
//                   onSubmit={handleResolve}
//                   className="space-y-3 rounded-xl border border-amber-200 bg-amber-50/40 p-4"
//                 >
//                   <h3 className="text-xs font-bold uppercase tracking-wider text-amber-900">
//                     Administrator Action & Decision
//                   </h3>

//                   <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//                     <div>
//                       <label
//                         htmlFor="dispute-next-status"
//                         className="block text-xs font-semibold text-slate-700"
//                       >
//                         Next Status *
//                       </label>

//                       <select
//                         id="dispute-next-status"
//                         value={nextStatus}
//                         onChange={(event) => setNextStatus(event.target.value)}
//                         required
//                         disabled={submittingAction || !detail.allowedNextStatuses?.length}
//                         // className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 outline-none disabled:opacity-60"
//                         className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] disabled:opacity-60"
//                       >
//                         {detail.allowedNextStatuses?.map((status) => (
//                           <option key={status} value={status}>
//                             {formatStatus(status)}
//                           </option>
//                         ))}
//                       </select>

//                       {!detail.allowedNextStatuses?.length && (
//                         <p className="mt-1 text-xs text-slate-500">
//                           No status transitions are currently allowed.
//                         </p>
//                       )}
//                     </div>

//                     <div>
//                       <label
//                         htmlFor="dispute-outcome"
//                         className="block text-xs font-semibold text-slate-700"
//                       >
//                         Outcome Summary
//                       </label>

//                       <input
//                         id="dispute-outcome"
//                         type="text"
//                         value={outcome}
//                         onChange={(event) => setOutcome(event.target.value)}
//                         placeholder="e.g. Refund approved, Helper warned"
//                         disabled={submittingAction}
//                         // className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800 outline-none"
//                         className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label
//                       htmlFor="dispute-note"
//                       className="block text-xs font-semibold text-slate-700"
//                     >
//                       Internal Admin Note
//                     </label>

//                     <textarea
//                       id="dispute-note"
//                       rows={2}
//                       value={note}
//                       onChange={(event) => setNote(event.target.value)}
//                       placeholder="Add investigation findings or notes..."
//                       disabled={submittingAction}
//                       // className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800 outline-none"
//                       className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
//                     />
//                   </div>

//                   <div className="flex justify-end pt-2">
//                     <button
//                       type="submit"
//                       disabled={
//                         submittingAction || !nextStatus || !detail.allowedNextStatuses?.length
//                       }
//                       // className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-50"
//                       className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white shadow-sm disabled:cursor-not-allowed disabled:opacity-50"
//                     >
//                       <Send size={13} />

//                       <span>{submittingAction ? 'Updating...' : 'Apply Status Update'}</span>
//                     </button>
//                   </div>
//                 </form>
//               </div>
//             )}
//           </div>
//         </div>
//       )}

//       {/* Global Dark Theme Support */}
//       <style>{`
//         .dark .disputes-page {
//           background-color: #111827 !important;
//           color: #f9fafb !important;
//         }

//         .dark .disputes-page .bg-white {
//           background-color: #1f2937 !important;
//         }

//         .dark .disputes-page .bg-slate-50 {
//           background-color: #111827 !important;
//         }

//         .dark .disputes-page .bg-slate-100 {
//           background-color: #374151 !important;
//         }

//         .dark .disputes-page .text-slate-900 {
//           color: #f9fafb !important;
//         }

//         .dark .disputes-page .text-slate-800,
//         .dark .disputes-page .text-slate-700 {
//           color: #e5e7eb !important;
//         }

//         .dark .disputes-page .text-slate-600,
//         .dark .disputes-page .text-slate-500 {
//           color: #d1d5db !important;
//         }

//         .dark .disputes-page .text-slate-400 {
//           color: #9ca3af !important;
//         }

//         .dark .disputes-page [class*="border-slate-"] {
//           border-color: #374151 !important;
//         }

//         .dark .disputes-page .divide-slate-100 > :not([hidden]) ~ :not([hidden]) {
//           border-color: #374151 !important;
//         }

//         .dark .disputes-page thead {
//           background-color: #1f2937 !important;
//           color: #d1d5db !important;
//         }

//         .dark .disputes-page tbody {
//           color: #e5e7eb !important;
//         }

//         .dark .disputes-page tbody tr:hover {
//           background-color: #374151 !important;
//         }

//         .dark .disputes-page input,
//         .dark .disputes-page select,
//         .dark .disputes-page textarea {
//           background-color: #111827 !important;
//           color: #f9fafb !important;
//           border-color: #4b5563 !important;
//         }

//         .dark .disputes-page input::placeholder,
//         .dark .disputes-page textarea::placeholder {
//           color: #9ca3af !important;
//         }

//         .dark .disputes-page option {
//           background-color: #1f2937;
//           color: #f9fafb;
//         }

//         .dark .disputes-page .bg-white.text-slate-900 {
//           background-color: #374151 !important;
//           color: #f9fafb !important;
//         }

//         /* Amber */
//         .dark .disputes-page .bg-amber-50\\/50,
//         .dark .disputes-page .bg-amber-50\\/40 {
//           background-color: #422006 !important;
//         }

//         .dark .disputes-page .bg-amber-100 {
//           background-color: #78350f !important;
//         }

//         .dark .disputes-page .text-amber-900,
//         .dark .disputes-page .text-amber-800,
//         .dark .disputes-page .text-amber-700 {
//           color: #fde68a !important;
//         }

//         .dark .disputes-page .border-amber-200 {
//           border-color: #92400e !important;
//         }

//         /* Blue */
//         .dark .disputes-page .bg-blue-50,
//         .dark .disputes-page .bg-blue-50\\/50 {
//           background-color: #172554 !important;
//         }

//         .dark .disputes-page .bg-blue-100 {
//           background-color: #1e3a8a !important;
//         }

//         .dark .disputes-page .text-blue-800,
//         .dark .disputes-page .text-blue-700 {
//           color: #bfdbfe !important;
//         }

//         .dark .disputes-page .text-blue-500 {
//           color: #93c5fd !important;
//         }

//         .dark .disputes-page .border-blue-200 {
//           border-color: #1e40af !important;
//         }

//         /* Green */
//         .dark .disputes-page .bg-green-100,
//         .dark .disputes-page .bg-emerald-50\\/50 {
//           background-color: #064e3b !important;
//         }

//         .dark .disputes-page .text-green-800,
//         .dark .disputes-page .text-green-700,
//         .dark .disputes-page .text-emerald-800,
//         .dark .disputes-page .text-emerald-700 {
//           color: #a7f3d0 !important;
//         }

//         .dark .disputes-page .border-green-200,
//         .dark .disputes-page .border-emerald-200 {
//           border-color: #065f46 !important;
//         }

//         /* Rose */
//         .dark .disputes-page .bg-rose-100 {
//           background-color: #881337 !important;
//         }

//         .dark .disputes-page .text-rose-800 {
//           color: #fecdd3 !important;
//         }

//         .dark .disputes-page .border-rose-200 {
//           border-color: #9f1239 !important;
//         }

//         /* Error */
//         .dark .disputes-page .bg-red-50 {
//           background-color: #450a0a !important;
//         }

//         .dark .disputes-page .text-red-700 {
//           color: #fecaca !important;
//         }

//         .dark .disputes-page .border-red-200 {
//           border-color: #991b1b !important;
//         }

//         /* Modal */
//         .dark .disputes-page .dispute-modal {
//           background-color: #1f2937 !important;
//         }

//         .dark .disputes-page .dispute-modal .bg-slate-50 {
//           background-color: #111827 !important;
//         }

//         .dark .disputes-page .dispute-modal .bg-white {
//           background-color: #111827 !important;
//         }

//         .dark .disputes-page button:not(:disabled) {
//           transition: background-color 0.2s ease;
//         }
//           /* Primary colour support in both themes */
// .disputes-page input:focus,
// .disputes-page select:focus,
// .disputes-page textarea:focus {
//   border-color: var(--primary-color) !important;
//   box-shadow: 0 0 0 4px var(--primary-color-soft) !important;
//   outline: none !important;
// }

// .dark .disputes-page input:focus,
// .dark .disputes-page select:focus,
// .dark .disputes-page textarea:focus {
//   border-color: var(--primary-color) !important;
//   box-shadow: 0 0 0 4px var(--primary-color-soft) !important;
// }
//       `}</style>
//     </div>
//   )
// }

import { getApiErrorMessage } from '../../utils/apiError'

import { useCallback, useEffect, useMemo, useState } from 'react'

import { useNavigate } from 'react-router-dom'
import type { FormEvent } from 'react'
import {
  MessageSquareWarning,
  Search,
  Eye,
  AlertCircle,
  X,
  RefreshCw,
  Send,
  Scale,
  Ticket,
  Clock,
  CheckCircle2,
} from 'lucide-react'

import { getDisputes, getDispute, updateDispute } from '../../services/disputeService'
import { getBookingDetail } from '../../services/bookingService'

import type { DisputeDetailResponse, DisputeListItem } from '../../types/dispute.types'

// type DisputeStatusFilter = 'ALL' | 'OPEN' | 'IN_REVIEW' | 'RESOLVED'
type DisputeStatusFilter = 'ALL' | 'OPEN' | 'IN_REVIEW' | 'RESOLVED' | 'REJECTED'

type RoleFilter = 'ALL' | 'CUSTOMER' | 'HELPER'

const DISPUTE_PAGE_SIZE = 20

const STATUS_FILTERS: {
  value: DisputeStatusFilter
  label: string
}[] = [
  { value: 'ALL', label: 'All' },
  { value: 'OPEN', label: 'Open' },
  { value: 'IN_REVIEW', label: 'Under Review' },
  { value: 'RESOLVED', label: 'Resolved' },
  { value: 'REJECTED', label: 'Rejected' },
]

function formatStatus(status: string): string {
  if (status === 'IN_REVIEW') return 'UNDER REVIEW'
  return status.replaceAll('_', ' ')
}

function getStatusBadge(status: string): string {
  switch (status.toUpperCase()) {
    case 'OPEN':
      return 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-300'

    case 'IN_REVIEW':
      return 'border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300'

    case 'RESOLVED':
      return 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300'

    case 'REJECTED':
      return 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-300'

    default:
      return 'border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
  }
}

function formatCategory(category?: string | null): string {
  if (!category) return 'General'

  return category
    .toLowerCase()
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

function getCategoryBadge(category?: string | null): string {
  switch (category?.toUpperCase()) {
    case 'SAFETY':
      return 'border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/60 dark:text-red-300'
    case 'BEHAVIOR':
      return 'border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-900 dark:bg-orange-950/60 dark:text-orange-300'
    case 'SERVICE_QUALITY':
      return 'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300'
    case 'BILLING_OVERTIME':
      return 'border-purple-200 bg-purple-50 text-purple-700 dark:border-purple-900 dark:bg-purple-950/60 dark:text-purple-300'
    case 'DAMAGE':
      return 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-300'
    case 'GENERAL':
      return 'border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
    default:
      return 'border-gray-200 bg-gray-100 text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300'
  }
}

function isSafetyDispute(category?: string | null): boolean {
  return category?.toUpperCase() === 'SAFETY'
}

function isRaisedDuringJob(status?: string | null): boolean {
  return status?.toUpperCase() === 'STARTED'
}

const inputClassName =
  'w-full rounded-xl border border-[#DCE5F1] bg-white px-3 py-2.5 text-sm text-[#24344D] outline-none transition placeholder:text-[#94A3B8] focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] dark:border-[#3A4A63] dark:bg-[#19283F] dark:text-[#E7EDF7] dark:placeholder:text-[#8291A8]'

const cardClassName =
  'rounded-2xl border border-[#E1E9F3] bg-white shadow-sm dark:border-[#34445D] dark:bg-[#202F47]'

// export default function Disputes() {
//   const [disputes, setDisputes] = useState<DisputeListItem[]>([])

export default function Disputes() {
  const navigate = useNavigate()

  const [disputes, setDisputes] = useState<DisputeListItem[]>([])

  const [allDisputes, setAllDisputes] = useState<DisputeListItem[]>([])

  const [currentPage, setCurrentPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [totalElements, setTotalElements] = useState(0)

  const startItem = totalElements === 0 ? 0 : currentPage * DISPUTE_PAGE_SIZE + 1

  const endItem = Math.min((currentPage + 1) * DISPUTE_PAGE_SIZE, totalElements)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  // Search and filters
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<DisputeStatusFilter>('ALL')
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('ALL')

  const [categoryFilter, setCategoryFilter] = useState('ALL')

  // Available dispute categories
  const categoryOptions = useMemo(() => {
    // const categories = disputes
    const categories = allDisputes

      .map((dispute) => dispute.category || dispute.categoryName || 'GENERAL')
      .filter(Boolean)

    return [...new Set(categories)].sort()
  }, [allDisputes])

  // Selected dispute details
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [detail, setDetail] = useState<DisputeDetailResponse | null>(null)
  const [detailLoading, setDetailLoading] = useState(false)

  // Resolution form
  const [nextStatus, setNextStatus] = useState('')
  const [outcome, setOutcome] = useState('')
  const [note, setNote] = useState('')
  const [submittingAction, setSubmittingAction] = useState(false)

  /**
   * Load the selected status/role list and the complete list
   * used for dashboard statistics.
   */
  // const fetchDisputeList = useCallback(async () => {
  //   setLoading(true)
  //   setError(null)

  //   try {
  //     const apiStatus =
  //       statusFilter === 'ALL' ? undefined : statusFilter

  //     const apiRole =
  //       roleFilter === 'ALL' ? undefined : roleFilter

  //     const [filteredResponse, allResponse] = await Promise.all([
  //       getDisputes({
  //         status: apiStatus ? [apiStatus] : undefined,
  //         raisedByRole: apiRole,
  //         size: DISPUTE_PAGE_SIZE,
  //       }),
  //       getDisputes({
  //         size: DISPUTE_PAGE_SIZE,
  //       }),
  //     ])

  //     setDisputes(filteredResponse.content ?? [])
  //     setAllDisputes(allResponse.content ?? [])
  //   } catch (err: unknown) {
  //     setError(getErrorMessage(err))
  //   } finally {
  //     setLoading(false)
  //   }
  // }, [statusFilter, roleFilter])

  const fetchDisputeList = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const apiStatus = statusFilter === 'ALL' ? undefined : statusFilter

      const apiRole = roleFilter === 'ALL' ? undefined : roleFilter

      const [filteredResponse, allResponse] = await Promise.all([
        // getDisputes({
        //   page: currentPage,
        //   size: DISPUTE_PAGE_SIZE,
        //   status: apiStatus ? [apiStatus] : undefined,
        //   raisedByRole: apiRole,
        // }),

        getDisputes({
          page: currentPage,
          size: DISPUTE_PAGE_SIZE,
          status: apiStatus ? [apiStatus] : undefined,
          raisedByRole: apiRole,
          category: categoryFilter === 'ALL' ? undefined : categoryFilter,
        }),

        getDisputes({
          page: 0,
          size: 100,
        }),
      ])

      setDisputes(filteredResponse.content ?? [])
      // setTotalPages(filteredResponse.totalPages ?? 0)
      setTotalPages(Math.ceil(filteredResponse.totalElements / DISPUTE_PAGE_SIZE))
      setTotalElements(filteredResponse.totalElements ?? 0)

      setAllDisputes(allResponse.content ?? [])
    } catch (err: unknown) {
      setError(getApiErrorMessage(err))
    } finally {
      setLoading(false)
    }
    // }, [statusFilter, roleFilter, currentPage])
  }, [statusFilter, roleFilter, categoryFilter, currentPage])

  useEffect(() => {
    void fetchDisputeList()
  }, [fetchDisputeList])

  useEffect(() => {
    setCurrentPage(0)
  }, [statusFilter, roleFilter, search, categoryFilter])

  // Open dispute details.
  const openDetail = async (id: number) => {
    setSelectedId(id)
    setDetail(null)
    setDetailLoading(true)

    setNextStatus('')
    setOutcome('')
    setNote('')

    try {
      // Step 1: Fetch dispute details.
      const response = await getDispute(id)

      // Step 2: Fetch customer and helper details using booking ID.
      let enrichedResponse: DisputeDetailResponse = response

      try {
        const bookingResponse = await getBookingDetail(response.dispute.bookingId)

        // Step 3: Add customer and helper information.
        enrichedResponse = {
          ...response,
          customer: bookingResponse.customer,
          helper: bookingResponse.helper ?? null,
        }
      } catch {
        // Keep dispute details available even if booking details fail.
        setNotice('Dispute loaded, but customer and helper information could not be loaded.')
      }

      // Step 4: Display the enriched dispute details.
      setDetail(enrichedResponse)

      if (response.allowedNextStatuses && response.allowedNextStatuses.length > 0) {
        setNextStatus(response.allowedNextStatuses[0])
      }
    } catch (err: unknown) {
      setNotice(`Could not load dispute details: ${getApiErrorMessage(err)}`)
    } finally {
      setDetailLoading(false)
    }
  }

  // Close dispute details.
  const closeDetail = () => {
    if (submittingAction) return

    setSelectedId(null)
    setDetail(null)
    setNextStatus('')
    setOutcome('')
    setNote('')
  }

  // Submit dispute status update.
  const handleResolve = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (selectedId === null || !nextStatus) return

    setSubmittingAction(true)
    setNotice(null)

    try {
      await updateDispute(selectedId, {
        status: nextStatus,
        outcome: outcome.trim() || undefined,
        note: note.trim() || undefined,
        expectedStatus: detail?.dispute?.status,
      })

      setNotice(
        `Dispute #${selectedId} status updated to ${formatStatus(nextStatus)} successfully.`,
      )

      setSelectedId(null)
      setDetail(null)

      await fetchDisputeList()
    } catch (err: unknown) {
      setNotice(`Error: ${getApiErrorMessage(err)}`)
    } finally {
      setSubmittingAction(false)
    }
  }

  // Search disputes by ID, booking ID, reason or raised-by name.
  // const filtered = useMemo(() => {
  //   const query = search.toLowerCase().trim()

  //   if (!query) return disputes

  //   return disputes.filter((dispute) => {
  //     return (
  //       String(dispute.id).includes(query) ||
  //       String(dispute.bookingId).includes(query) ||
  //       dispute.reasonSummary?.toLowerCase().includes(query) ||
  //       dispute.raisedBy?.fullName?.toLowerCase().includes(query)
  //     )
  //   })
  // }, [disputes, search])

  // Search and filter disputes by ID, category and raised-by details.
  // const filtered = useMemo(() => {
  //   const query = search.toLowerCase().trim()

  //   return disputes.filter((dispute) => {
  //     const matchesSearch =
  //       !query ||
  //       String(dispute.id).includes(query) ||
  //       String(dispute.bookingId).includes(query) ||
  //       dispute.reasonSummary?.toLowerCase().includes(query) ||
  //       dispute.raisedBy?.fullName?.toLowerCase().includes(query)

  //     const disputeCategory = dispute.category || dispute.categoryName || 'GENERAL'

  //     const matchesCategory = categoryFilter === 'ALL' || disputeCategory === categoryFilter

  //     return matchesSearch && matchesCategory
  //   })
  // }, [disputes, search, categoryFilter])

  const filtered = useMemo(() => {
    const query = search.toLowerCase().trim()

    return disputes.filter((dispute) => {
      return (
        !query ||
        String(dispute.id).includes(query) ||
        String(dispute.bookingId).includes(query) ||
        dispute.reasonSummary?.toLowerCase().includes(query) ||
        dispute.raisedBy?.fullName?.toLowerCase().includes(query)
      )
    })
  }, [disputes, search])

  // Statistics use the complete dispute list.
  const totalCount = allDisputes.length

  const openCount = allDisputes.filter((dispute) => dispute.status === 'OPEN').length

  const underReviewCount = allDisputes.filter((dispute) => dispute.status === 'IN_REVIEW').length

  // const resolvedCount = allDisputes.filter(
  //   (dispute) => dispute.status === 'RESOLVED',
  // ).length

  // return (
  //   <div className="min-h-full space-y-6 bg-[#F2F6FC] p-4 text-[#17243D] transition-colors duration-200 dark:bg-[#17243A] dark:text-[#E7EDF7] md:p-6">
  //

  const resolvedCount = allDisputes.filter((dispute) => dispute.status === 'RESOLVED').length
  const rejectedCount = allDisputes.filter((dispute) => dispute.status === 'REJECTED').length

  return (
    <div className="min-h-full space-y-6 bg-[#F2F6FC] p-4 text-[#17243D] transition-colors duration-200 dark:bg-[#17243A] dark:text-[#E7EDF7] md:p-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl shadow-sm"
            style={{
              backgroundColor: 'var(--primary-color-soft)',
              color: 'var(--primary-color)',
            }}
          >
            <MessageSquareWarning className="h-7 w-7" />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#17243D] dark:text-white md:text-[28px]">
              Dispute Management
            </h1>

            <p className="mt-1 text-sm text-[#718097] dark:text-[#AAB8CC]">
              Review and resolve conflict tickets between customers and helpers.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void fetchDisputeList()}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 self-start rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:self-auto"
          style={{ backgroundColor: 'var(--primary-color)' }}
        >
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {/* Success / Error Notice */}
      {notice && (
        <div
          role="status"
          className="flex items-start justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-200"
        >
          <span>{notice}</span>

          <button
            type="button"
            onClick={() => setNotice(null)}
            className="shrink-0 rounded-md p-0.5 text-blue-600 transition hover:bg-blue-100 dark:text-blue-300 dark:hover:bg-blue-900"
            aria-label="Dismiss notification"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-200"
        >
          <AlertCircle size={18} className="shrink-0" />
          <span className="flex-1">{error}</span>

          <button
            type="button"
            onClick={() => void fetchDisputeList()}
            className="font-semibold underline underline-offset-2"
          >
            Retry
          </button>
        </div>
      )}

      {/* Statistics */}
      {/* <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"> */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {/* Total Disputes */}
        <div className={`${cardClassName} p-5`}>
          <div className="flex items-center gap-4">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
              style={{
                backgroundColor: 'var(--primary-color-soft)',
                color: 'var(--primary-color)',
              }}
            >
              <Scale className="h-7 w-7" />
            </div>

            <div>
              <p className="text-sm font-medium text-[#718097] dark:text-[#AAB8CC]">
                Total Disputes
              </p>
              <p className="mt-1 text-3xl font-bold text-[#17243D] dark:text-white">{totalCount}</p>
            </div>
          </div>
        </div>

        {/* Open Tickets */}
        <div className={`${cardClassName} p-5`}>
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-300">
              <Ticket className="h-7 w-7" />
            </div>

            <div>
              <p className="text-sm font-medium text-[#718097] dark:text-[#AAB8CC]">Open Tickets</p>
              <p className="mt-1 text-3xl font-bold text-amber-700 dark:text-amber-300">
                {openCount}
              </p>
            </div>
          </div>
        </div>

        {/* Under Review */}
        <div className={`${cardClassName} p-5`}>
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-300">
              <Clock className="h-7 w-7" />
            </div>

            <div>
              <p className="text-sm font-medium text-[#718097] dark:text-[#AAB8CC]">Under Review</p>
              <p className="mt-1 text-3xl font-bold text-blue-700 dark:text-blue-300">
                {underReviewCount}
              </p>
            </div>
          </div>
        </div>

        {/* Resolved */}
        <div className={`${cardClassName} p-5`}>
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300">
              <CheckCircle2 className="h-7 w-7" />
            </div>

            <div>
              <p className="text-sm font-medium text-[#718097] dark:text-[#AAB8CC]">Resolved</p>
              <p className="mt-1 text-3xl font-bold text-emerald-700 dark:text-emerald-300">
                {resolvedCount}
              </p>
            </div>
          </div>
        </div>

        {/* Rejected */}
        <div className={`${cardClassName} p-5`}>
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-300">
              <AlertCircle className="h-7 w-7" />
            </div>

            <div>
              <p className="text-sm font-medium text-[#718097] dark:text-[#AAB8CC]">Rejected</p>
              <p className="mt-1 text-3xl font-bold text-rose-700 dark:text-rose-300">
                {rejectedCount}
              </p>
            </div>
          </div>
        </div>

        {/* Rejected
        <div className={`${cardClassName} p-5`}>
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-300">
              <AlertCircle className="h-7 w-7" />
            </div>

            <div>
              <p className="text-sm font-medium text-[#718097] dark:text-[#AAB8CC]">
                Rejected
              </p>
              <p className="mt-1 text-3xl font-bold text-rose-700 dark:text-rose-300">
                {rejectedCount}
              </p>
            </div>
          </div>
        </div> */}

        {/* <div className="flex items-center gap-4">
    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-300">
      <AlertCircle className="h-7 w-7" />
    </div>

    <div>
      <p className="text-sm font-medium text-[#718097] dark:text-[#AAB8CC]">
        Rejected
      </p>
      <p className="mt-1 text-3xl font-bold text-rose-700 dark:text-rose-300">
        {rejectedCount}
      </p>
    </div> 
  </div>*/}
      </div>

      {/* Search and Filters */}
      <div
        className={`${cardClassName} grid grid-cols-1 items-center gap-4 p-4 xl:grid-cols-[minmax(260px,1fr)_auto_180px_180px] xl:gap-5`}
      >
        {/* Search */}
        <div className="relative w-full min-w-0">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8492A8] dark:text-[#9AAAC0]" />

          <input
            type="search"
            placeholder="Search dispute or booking ID..."
            value={search}
            onChange={(event) => {
              setSearch(event.target.value)
              setCurrentPage(0)
            }}
            aria-label="Search disputes"
            className={`${inputClassName} py-3 pl-10`}
          />
        </div>

        {/* Status Filters */}
        <div className="w-full min-w-0 overflow-x-auto xl:w-auto">
          <div className="flex w-max min-w-full items-center gap-1 rounded-xl border border-[#E1E9F3] bg-[#F5F8FC] p-1 dark:border-[#3A4A63] dark:bg-[#19283F] xl:min-w-0">
            {STATUS_FILTERS.map((filter) => {
              const isActive = statusFilter === filter.value

              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => {
                    setStatusFilter(filter.value)
                    setCurrentPage(0)
                  }}
                  aria-pressed={isActive}
                  className={`whitespace-nowrap rounded-lg px-4 py-2.5 text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'text-white shadow-sm'
                      : 'text-[#65748B] hover:bg-white hover:text-[#24344D] dark:text-[#B4C0D1] dark:hover:bg-[#2A3A53] dark:hover:text-white'
                  }`}
                  style={isActive ? { backgroundColor: 'var(--primary-color)' } : undefined}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Role Filter */}
        <div className="w-full min-w-0">
          <select
            value={roleFilter}
            onChange={(event) => {
              setRoleFilter(event.target.value as RoleFilter)
              setCurrentPage(0)
            }}
            aria-label="Filter disputes by role"
            className={`${inputClassName} cursor-pointer py-3`}
          >
            <option value="ALL">All Roles</option>
            <option value="CUSTOMER">Customer</option>
            <option value="HELPER">Helper</option>
          </select>
        </div>

        {/* Category Filter */}
        <div className="w-full min-w-0">
          <select
            value={categoryFilter}
            onChange={(event) => {
              setCategoryFilter(event.target.value)
              setCurrentPage(0)
            }}
            aria-label="Filter disputes by category"
            className={`${inputClassName} cursor-pointer py-3`}
          >
            <option value="ALL">All Categories</option>
            {categoryOptions.map((category) => (
              <option key={category} value={category}>
                {formatCategory(category)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Disputes Table */}

      {/* Disputes Table */}
      {loading ? (
        <div className={`${cardClassName} p-12 text-center`}>
          <RefreshCw size={26} className="mx-auto mb-3 animate-spin text-primary" />
          <p className="text-sm font-medium text-[#718097] dark:text-[#AAB8CC]">
            Loading live dispute cases...
          </p>
        </div>
      ) : filtered.length === 0 ? (
        <div className={`${cardClassName} border-dashed p-12 text-center`}>
          <div
            className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full"
            style={{
              backgroundColor: 'var(--primary-color-soft)',
              color: 'var(--primary-color)',
            }}
          >
            <MessageSquareWarning size={22} />
          </div>

          <p className="text-sm font-semibold text-[#34445D] dark:text-[#DCE5F1]">
            No dispute tickets found
          </p>
          <p className="mt-1 text-xs text-[#8492A8] dark:text-[#9AAAC0]">
            Try changing your search or filter criteria.
          </p>
        </div>
      ) : (
        <div className={`${cardClassName} overflow-hidden`}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] border-collapse text-left text-sm">
              <thead className="border-b border-[#E1E9F3] bg-[#EDF3FB] text-xs font-bold uppercase tracking-wide text-[#42536D] dark:border-[#3A4A63] dark:bg-[#263750] dark:text-[#D5DFED]">
                <tr>
                  <th className="px-5 py-4">Dispute ID</th>
                  <th className="px-5 py-4">Booking ID</th>
                  <th className="px-5 py-4">Service</th>
                  <th className="px-5 py-4">Raised By</th>
                  <th className="px-5 py-4">Reason Summary</th>
                  <th className="px-5 py-4">Created</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#EAF0F7] text-[#34445D] dark:divide-[#34445D] dark:text-[#DCE5F1]">
                {filtered.map((dispute) => (
                  // <tr
                  //   key={dispute.id}
                  //   className="transition-colors hover:bg-[#F6F9FD] dark:hover:bg-[#263750]/70"
                  // >

                  <tr
                    key={dispute.id}
                    className={`transition-colors hover:bg-[#F6F9FD] dark:hover:bg-[#263750]/70 ${
                      isSafetyDispute(dispute.category) ? 'bg-red-50/50 dark:bg-red-950/20' : ''
                    }`}
                  >
                    <td className="px-5 py-4 font-bold text-[#17243D] dark:text-white">
                      #{dispute.id}
                    </td>

                    <td className="px-5 py-4 font-mono text-xs text-[#53647D] dark:text-[#C1CCDA]">
                      #{dispute.bookingId}
                    </td>

                    {/* <td className="px-5 py-4 text-sm text-[#53647D] dark:text-[#C1CCDA]">
                      {dispute.categoryName || 'General'}
                    </td> */}

                    <td className="px-5 py-4">
                      <div className="flex flex-col items-start gap-1.5">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-bold ${getCategoryBadge(dispute.category)}`}
                        >
                          {formatCategory(dispute.category || dispute.categoryName)}
                        </span>

                        {isSafetyDispute(dispute.category) && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-red-600 dark:text-red-300">
                            <AlertCircle size={12} />
                            Priority
                          </span>
                        )}

                        {isRaisedDuringJob(dispute.raisedAtBookingStatus) && (
                          <span className="inline-flex items-center rounded-md border border-amber-200 bg-amber-50 px-2 py-1 text-[10px] font-semibold text-amber-800 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-300">
                            Raised during job
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-semibold text-[#263653] dark:text-[#F0F4FA]">
                        {dispute.raisedBy?.fullName || 'User'}
                      </p>
                      <span className="mt-1 inline-flex rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-bold uppercase text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                        {dispute.raisedBy?.role || 'Unknown'}
                      </span>
                    </td>

                    <td className="max-w-[220px] truncate px-5 py-4 text-xs text-[#65748B] dark:text-[#B4C0D1]">
                      {dispute.reasonSummary || 'No details specified.'}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-xs text-[#65748B] dark:text-[#B4C0D1]">
                      {new Date(dispute.createdAt).toLocaleDateString('en-IN')}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex whitespace-nowrap rounded-full border px-3 py-1 text-[11px] font-bold ${getStatusBadge(dispute.status)}`}
                      >
                        {formatStatus(dispute.status)}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => void openDetail(dispute.id)}
                        className="inline-flex h-9 w-10 items-center justify-center rounded-lg border transition hover:bg-primary-soft hover:text-primary"
                        style={{
                          borderColor: 'var(--primary-color)',
                          color: 'var(--primary-color)',
                        }}
                        title="Inspect and resolve"
                        aria-label={`View dispute ${dispute.id}`}
                      >
                        <Eye size={17} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pagination */}
      {!loading && totalPages > 0 && (
        <div
          className={`${cardClassName} mt-4 flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between`}
        >
          {/* Pagination Information */}
          {/* <div className="text-sm text-[#718097] dark:text-[#AAB8CC]">
            <p>
              Page{' '}
              <span className="font-semibold text-[#263653] dark:text-[#E7EDF7]">
                {currentPage + 1}
              </span>{' '}
              of{' '}
              <span className="font-semibold text-[#263653] dark:text-[#E7EDF7]">{totalPages}</span>
            </p>

            <p className="mt-1">Total disputes: {totalElements}</p>
          </div> */}
          <div className="text-sm text-[#718097] dark:text-[#AAB8CC]">
            <p>
              Showing{' '}
              <span className="font-semibold text-[#263653] dark:text-[#E7EDF7]">
                {startItem}–{endItem}
              </span>{' '}
              of{' '}
              <span className="font-semibold text-[#263653] dark:text-[#E7EDF7]">
                {totalElements}
              </span>{' '}
              disputes
            </p>

            <p className="mt-1">
              Page {currentPage + 1} of {totalPages}
            </p>
          </div>

          {/* Pagination Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Previous Button */}
            <button
              type="button"
              onClick={() => setCurrentPage((page) => Math.max(page - 1, 0))}
              disabled={currentPage === 0}
              className="rounded-lg border border-[#DCE4EF] px-3 py-2 text-sm font-medium text-[#34445E] transition hover:bg-[#F1F5F9] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#3A4A63] dark:text-[#DCE5F2] dark:hover:bg-[#263751]"
            >
              Previous
            </button>

            {/* Page Number Buttons */}
            {Array.from({ length: totalPages }, (_, index) => index).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                aria-current={currentPage === page ? 'page' : undefined}
                className={`min-w-9 rounded-lg border px-3 py-2 text-sm font-medium transition ${
                  currentPage === page
                    ? 'border-primary bg-primary text-white'
                    : 'border-[#DCE4EF] text-[#34445E] hover:bg-[#F1F5F9] dark:border-[#3A4A63] dark:text-[#DCE5F2] dark:hover:bg-[#263751]'
                }`}
              >
                {page + 1}
              </button>
            ))}

            {/* Next Button */}
            <button
              type="button"
              onClick={() => setCurrentPage((page) => Math.min(page + 1, totalPages - 1))}
              disabled={currentPage >= totalPages - 1}
              className="rounded-lg border border-[#DCE4EF] px-3 py-2 text-sm font-medium text-[#34445E] transition hover:bg-[#F1F5F9] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#3A4A63] dark:text-[#DCE5F2] dark:hover:bg-[#263751]"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Dispute Details Modal */}
      {selectedId !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1729]/60 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeDetail()
          }}
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E1E9F3] bg-white shadow-2xl dark:border-[#3A4A63] dark:bg-[#202F47]">
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E7EDF5] bg-white px-5 py-4 dark:border-[#3A4A63] dark:bg-[#202F47] sm:px-6">
              <div>
                <h2 className="text-lg font-bold text-[#17243D] dark:text-white">
                  Dispute #{selectedId} Details
                </h2>
                <p className="mt-0.5 text-xs text-[#8492A8] dark:text-[#AAB8CC]">
                  Review case information and update its status.
                </p>
              </div>

              <button
                type="button"
                onClick={closeDetail}
                disabled={submittingAction}
                className="rounded-lg p-2 text-[#718097] transition hover:bg-[#F0F4F9] hover:text-[#17243D] disabled:opacity-50 dark:text-[#AAB8CC] dark:hover:bg-[#2A3A53] dark:hover:text-white"
                aria-label="Close dispute details"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {detailLoading || !detail ? (
              <div className="p-12 text-center">
                <RefreshCw size={26} className="mx-auto mb-3 animate-spin text-primary" />
                <p className="text-sm text-[#718097] dark:text-[#AAB8CC]">
                  Fetching dispute case details...
                </p>
              </div>
            ) : (
              <div className="space-y-5 p-5 sm:p-6">
                {/* Case Information */}
                <section className="rounded-xl border border-[#E1E9F3] bg-[#F6F9FD] p-4 dark:border-[#3A4A63] dark:bg-[#19283F]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#263653] dark:text-[#E7EDF7]">
                      Case Information
                    </h3>

                    <span
                      className={`inline-flex rounded-full border px-3 py-1 text-[11px] font-bold ${getStatusBadge(detail.dispute.status)}`}
                    >
                      {formatStatus(detail.dispute.status)}
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[#E1E9F3] pt-4 text-xs dark:border-[#3A4A63] sm:grid-cols-2">
                    <div>
                      <p className="text-[#8492A8] dark:text-[#9AAAC0]">Dispute Category</p>

                      <div className="mt-1 flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-bold ${getCategoryBadge(detail.dispute.category || detail.dispute.categoryName)}`}
                        >
                          {formatCategory(detail.dispute.category || detail.dispute.categoryName)}
                        </span>

                        {isSafetyDispute(detail.dispute.category) && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase text-red-600 dark:text-red-300">
                            <AlertCircle size={12} />
                            Priority
                          </span>
                        )}
                      </div>
                    </div>

                    <div>
                      <p className="text-[#8492A8] dark:text-[#9AAAC0]">
                        Booking Status When Raised
                      </p>

                      <div className="mt-1">
                        {isRaisedDuringJob(detail.dispute.raisedAtBookingStatus) ? (
                          <span className="inline-flex rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-800 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-300">
                            STARTED · Raised during job
                          </span>
                        ) : (
                          <span className="font-semibold text-[#263653] dark:text-[#E7EDF7]">
                            {detail.dispute.raisedAtBookingStatus
                              ? formatCategory(detail.dispute.raisedAtBookingStatus)
                              : 'Not available'}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* <div>
                      <p className="text-[#8492A8] dark:text-[#9AAAC0]">
                        Booking ID
                      </p>
                      <p className="mt-1 font-semibold text-[#263653] dark:text-[#E7EDF7]">
                        #{detail.dispute.bookingId}
                      </p>
                    </div> */}
                    <div>
                      <p className="text-[#8492A8] dark:text-[#9AAAC0]">Booking ID</p>

                      <button
                        type="button"
                        onClick={() =>
                          navigate(`/bookings/${detail.booking?.id ?? detail.dispute.bookingId}`)
                        }
                        className="mt-1 font-semibold text-primary underline underline-offset-2 hover:opacity-75"
                      >
                        #{detail.booking?.id ?? detail.dispute.bookingId}
                      </button>
                    </div>

                    <div>
                      <p className="text-[#8492A8] dark:text-[#9AAAC0]">Raised By</p>
                      <p className="mt-1 font-semibold text-[#263653] dark:text-[#E7EDF7]">
                        {detail.dispute.raisedBy?.fullName || 'Unknown'} (
                        {detail.dispute.raisedBy?.role || 'Unknown'})
                      </p>
                    </div>

                    <div>
                      <p className="text-[#8492A8] dark:text-[#9AAAC0]">Created At</p>
                      <p className="mt-1 font-semibold text-[#263653] dark:text-[#E7EDF7]">
                        {new Date(detail.dispute.createdAt).toLocaleString()}
                      </p>
                    </div>

                    {detail.dispute.resolvedAt && (
                      <div>
                        <p className="text-[#8492A8] dark:text-[#9AAAC0]">Resolved At</p>
                        <p className="mt-1 font-semibold text-[#263653] dark:text-[#E7EDF7]">
                          {new Date(detail.dispute.resolvedAt).toLocaleString()}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 border-t border-[#E1E9F3] pt-4 dark:border-[#3A4A63]">
                    <p className="text-xs font-bold text-[#42536D] dark:text-[#D5DFED]">
                      Reason / Complaint
                    </p>
                    <p className="mt-2 rounded-lg border border-[#E1E9F3] bg-white p-3 text-xs leading-5 text-[#53647D] dark:border-[#3A4A63] dark:bg-[#202F47] dark:text-[#C1CCDA]">
                      {detail.dispute.reason}
                    </p>
                  </div>

                  {detail.dispute.resolution && (
                    <div className="mt-4 border-t border-[#E1E9F3] pt-4 dark:border-[#3A4A63]">
                      <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                        Resolution Recorded
                      </p>
                      <p className="mt-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs leading-5 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
                        {detail.dispute.resolution}
                      </p>
                    </div>
                  )}
                </section>
                {/* Customer Information */}
                <section className="rounded-xl border border-[#E1E9F3] bg-[#F6F9FD] p-4 dark:border-[#3A4A63] dark:bg-[#19283F]">
                  <h3 className="text-sm font-bold text-[#263653] dark:text-[#E7EDF7]">
                    Customer Information
                  </h3>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">Customer Name</p>
                      <p className="mt-1 text-sm font-semibold text-[#263653] dark:text-white">
                        {detail.customer?.fullName ||
                          (detail.dispute.raisedBy.role.toUpperCase() === 'CUSTOMER'
                            ? detail.dispute.raisedBy.fullName
                            : 'Not provided by API')}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">Customer ID</p>
                      <p className="mt-1 text-sm font-semibold text-[#263653] dark:text-white">
                        {detail.customer?.id ??
                          (detail.dispute.raisedBy.role.toUpperCase() === 'CUSTOMER'
                            ? detail.dispute.raisedBy.userId
                            : 'Not provided by API')}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">Phone Number</p>
                      <p className="mt-1 text-sm text-[#263653] dark:text-white">
                        {detail.customer?.maskedPhone || 'Not provided by API'}
                      </p>
                    </div>
                  </div>
                </section>
                {/* Helper Information */}
                <section className="rounded-xl border border-[#E1E9F3] bg-[#F6F9FD] p-4 dark:border-[#3A4A63] dark:bg-[#19283F]">
                  <h3 className="text-sm font-bold text-[#263653] dark:text-[#E7EDF7]">
                    Helper Information
                  </h3>

                  {detail.helper ? (
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">Helper Name</p>
                        <p className="mt-1 text-sm font-semibold text-[#263653] dark:text-white">
                          {detail.helper.fullName}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">Helper ID</p>
                        <p className="mt-1 text-sm font-semibold text-[#263653] dark:text-white">
                          #{detail.helper.id}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">Phone Number</p>
                        <p className="mt-1 text-sm text-[#263653] dark:text-white">
                          {detail.helper.maskedPhone || 'Not provided by API'}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                          Approval Status
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#263653] dark:text-white">
                          {detail.helper.approvalStatus || 'Not available'}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-3 text-sm text-[#8492A8] dark:text-[#9AAAC0]">
                      Helper information is not provided by the dispute detail API.
                    </p>
                  )}
                </section>
                {/* Booking Details */}
                <section className={`${cardClassName} p-4`}>
                  <h3 className="text-sm font-bold text-[#263653] dark:text-[#E7EDF7]">
                    Booking Details
                  </h3>

                  {detail.booking ? (
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">Booking Status</p>
                        <p className="mt-1 text-sm font-semibold text-[#263653] dark:text-white">
                          {detail.booking.status}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">Booking Type</p>
                        <p className="mt-1 text-sm font-semibold text-[#263653] dark:text-white">
                          {detail.booking.bookingType}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                          Service Category
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#263653] dark:text-white">
                          {detail.booking.category?.name || 'Not available'}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">Scheduled At</p>
                        <p className="mt-1 text-sm font-semibold text-[#263653] dark:text-white">
                          {detail.booking.scheduledAt
                            ? new Date(detail.booking.scheduledAt).toLocaleString('en-IN')
                            : 'Not scheduled'}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                          Estimated Hours
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#263653] dark:text-white">
                          {detail.booking.estimatedHours ?? 'Not available'}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                          Estimated Amount
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#263653] dark:text-white">
                          {detail.booking.estimateAmount != null
                            ? `₹${detail.booking.estimateAmount.toLocaleString('en-IN')}`
                            : 'Not available'}
                        </p>
                      </div>

                      <div className="sm:col-span-2">
                        <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                          Service Address
                        </p>
                        <p className="mt-1 text-sm text-[#263653] dark:text-white">
                          {detail.booking.addressText || 'Not available'}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-3 text-sm text-[#8492A8] dark:text-[#9AAAC0]">
                      Booking information is not available.
                    </p>
                  )}
                </section>

                {/* Dispute Timeline */}
                <section className={`${cardClassName} p-4`}>
                  <h3 className="text-sm font-bold text-[#263653] dark:text-[#E7EDF7]">
                    Dispute Timeline
                  </h3>

                  <div className="mt-4 space-y-4">
                    {detail.evidence?.timeline?.length ? (
                      detail.evidence.timeline.map((event) => (
                        <div key={event.id} className="flex gap-3">
                          <div className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />

                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#263653] dark:text-white">
                              {formatCategory(event.eventType)}
                            </p>

                            <p className="mt-1 text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                              Actor: {event.actor?.role || 'Unknown'} (ID:{' '}
                              {event.actor?.userId ?? 'N/A'})
                            </p>

                            <p className="mt-1 text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                              {new Date(event.occurredAt).toLocaleString('en-IN')}
                            </p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-[#8492A8] dark:text-[#9AAAC0]">
                        No timeline events available.
                      </p>
                    )}
                  </div>
                </section>

                {/* Job Session */}
                <section className={`${cardClassName} p-4`}>
                  <h3 className="text-sm font-bold text-[#263653] dark:text-[#E7EDF7]">
                    Job Session
                  </h3>

                  {detail.evidence?.jobSession ? (
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">Job Started At</p>
                        <p className="mt-1 text-sm font-semibold text-[#263653] dark:text-white">
                          {detail.evidence.jobSession.startedAt
                            ? new Date(detail.evidence.jobSession.startedAt).toLocaleString('en-IN')
                            : 'Not available'}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">Job Ended At</p>
                        <p className="mt-1 text-sm font-semibold text-[#263653] dark:text-white">
                          {detail.evidence.jobSession.endedAt
                            ? new Date(detail.evidence.jobSession.endedAt).toLocaleString('en-IN')
                            : 'Not available'}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                          OTP Verification
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#263653] dark:text-white">
                          {detail.evidence.jobSession.otpVerified ? 'Verified' : 'Not verified'}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">Job Duration</p>
                        <p className="mt-1 text-sm font-semibold text-[#263653] dark:text-white">
                          {detail.evidence.jobSession.durationMinutes != null
                            ? `${detail.evidence.jobSession.durationMinutes} minutes`
                            : 'Not available'}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-3 text-sm text-[#8492A8] dark:text-[#9AAAC0]">
                      Job session information is not available.
                    </p>
                  )}
                </section>

                {/* Bill Details */}
                <section className={`${cardClassName} p-4`}>
                  <h3 className="text-sm font-bold text-[#263653] dark:text-[#E7EDF7]">
                    Bill Details
                  </h3>

                  {detail.evidence?.bill ? (
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                          Actual Duration
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#263653] dark:text-white">
                          {detail.evidence.bill.actualMinutes != null
                            ? `${detail.evidence.bill.actualMinutes} minutes`
                            : 'Not available'}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                          Billable Duration
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#263653] dark:text-white">
                          {detail.evidence.bill.billableMinutes != null
                            ? `${detail.evidence.bill.billableMinutes} minutes`
                            : 'Not available'}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">Hourly Rate</p>
                        <p className="mt-1 text-sm font-semibold text-[#263653] dark:text-white">
                          {detail.evidence.bill.hourlyRateSnapshot != null
                            ? `₹${detail.evidence.bill.hourlyRateSnapshot.toLocaleString('en-IN')}`
                            : 'Not available'}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">Minimum Hours</p>
                        <p className="mt-1 text-sm font-semibold text-[#263653] dark:text-white">
                          {detail.evidence.bill.minimumHoursSnapshot != null
                            ? detail.evidence.bill.minimumHoursSnapshot
                            : 'Not available'}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                          Subtotal Amount
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#263653] dark:text-white">
                          {detail.evidence.bill.subtotalAmount != null
                            ? `₹${detail.evidence.bill.subtotalAmount.toLocaleString('en-IN')}`
                            : 'Not available'}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                          Commission Percentage
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#263653] dark:text-white">
                          {detail.evidence.bill.commissionPercentSnapshot != null
                            ? `${detail.evidence.bill.commissionPercentSnapshot}%`
                            : 'Not available'}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                          Commission Amount
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#263653] dark:text-white">
                          {detail.evidence.bill.commissionAmount != null
                            ? `₹${detail.evidence.bill.commissionAmount.toLocaleString('en-IN')}`
                            : 'Not available'}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">Total Amount</p>
                        <p className="mt-1 text-sm font-bold text-primary">
                          {detail.evidence.bill.totalAmount != null
                            ? `₹${detail.evidence.bill.totalAmount.toLocaleString('en-IN')}`
                            : 'Not available'}
                        </p>
                      </div>

                      <div className="sm:col-span-2">
                        <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                          Bill Calculated At
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#263653] dark:text-white">
                          {detail.evidence.bill.calculatedAt
                            ? new Date(detail.evidence.bill.calculatedAt).toLocaleString('en-IN')
                            : 'Not available'}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-3 text-sm text-[#8492A8] dark:text-[#9AAAC0]">
                      Bill information is not available.
                    </p>
                  )}
                </section>

                {/* Payment Details */}
                <section className={`${cardClassName} p-4`}>
                  <h3 className="text-sm font-bold text-[#263653] dark:text-[#E7EDF7]">
                    Payment Details
                  </h3>

                  <div className="mt-4 space-y-4">
                    {detail.evidence?.payments?.length ? (
                      detail.evidence.payments.map((payment) => (
                        <div
                          key={payment.id}
                          className="rounded-xl border border-[#E1E9F3] bg-white p-4 dark:border-[#3A4A63] dark:bg-[#19283F]"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                                Payment ID
                              </p>
                              <p className="mt-1 text-sm font-semibold text-[#263653] dark:text-white">
                                #{payment.id}
                              </p>
                            </div>

                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                payment.status?.toUpperCase() === 'SUCCESS'
                                  ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                  : payment.status?.toUpperCase() === 'FAILED'
                                    ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                    : 'bg-[#EEF2F7] text-[#64748B] dark:bg-[#34445D] dark:text-[#CBD5E1]'
                              }`}
                            >
                              {payment.status || 'Unknown'}
                            </span>
                          </div>

                          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                              <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">Amount</p>
                              <p className="mt-1 text-sm font-semibold text-[#263653] dark:text-white">
                                {payment.amount != null
                                  ? `${payment.currency || 'INR'} ${payment.amount.toLocaleString('en-IN')}`
                                  : 'Not available'}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                                Payment Method
                              </p>
                              <p className="mt-1 text-sm text-[#263653] dark:text-white">
                                {payment.method || 'Not available'}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">Provider</p>
                              <p className="mt-1 text-sm text-[#263653] dark:text-white">
                                {payment.provider || 'Not available'}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">Paid At</p>
                              <p className="mt-1 text-sm text-[#263653] dark:text-white">
                                {payment.paidAt
                                  ? new Date(payment.paidAt).toLocaleString('en-IN')
                                  : 'Not available'}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                                Gateway Order ID
                              </p>
                              <p className="mt-1 break-all text-sm text-[#263653] dark:text-white">
                                {payment.gatewayOrderId || 'Not available'}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                                Gateway Payment ID
                              </p>
                              <p className="mt-1 break-all text-sm text-[#263653] dark:text-white">
                                {payment.gatewayPaymentId || 'Not available'}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                                Payment Fee
                              </p>
                              <p className="mt-1 text-sm text-[#263653] dark:text-white">
                                {payment.feeAmount != null
                                  ? `₹${payment.feeAmount.toLocaleString('en-IN')}`
                                  : 'Not available'}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">Fee Tax</p>
                              <p className="mt-1 text-sm text-[#263653] dark:text-white">
                                {payment.feeTaxAmount != null
                                  ? `₹${payment.feeTaxAmount.toLocaleString('en-IN')}`
                                  : 'Not available'}
                              </p>
                            </div>

                            {payment.failureReason && (
                              <div className="sm:col-span-2">
                                <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                                  Failure Reason
                                </p>
                                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                                  {payment.failureReason}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-[#8492A8] dark:text-[#9AAAC0]">
                        No payment information available.
                      </p>
                    )}
                  </div>
                </section>

                {/* Rating Details */}
                <section className={`${cardClassName} p-4`}>
                  <h3 className="text-sm font-bold text-[#263653] dark:text-[#E7EDF7]">
                    Rating Details
                  </h3>

                  <div className="mt-4 space-y-4">
                    {detail.evidence?.ratings?.length ? (
                      detail.evidence.ratings.map((rating) => (
                        <div
                          key={rating.id}
                          className="rounded-xl border border-[#E1E9F3] bg-white p-4 dark:border-[#3A4A63] dark:bg-[#19283F]"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                                Rating ID
                              </p>
                              <p className="mt-1 text-sm font-semibold text-[#263653] dark:text-white">
                                #{rating.id}
                              </p>
                            </div>

                            <div className="flex items-center gap-1">
                              {Array.from({ length: 5 }, (_, index) => (
                                <span
                                  key={index}
                                  className={
                                    index < rating.score
                                      ? 'text-amber-400'
                                      : 'text-[#CBD5E1] dark:text-[#475569]'
                                  }
                                >
                                  ★
                                </span>
                              ))}
                              <span className="ml-1 text-sm font-semibold text-[#263653] dark:text-white">
                                {rating.score}/5
                              </span>
                            </div>
                          </div>

                          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                              <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                                From User ID
                              </p>
                              <p className="mt-1 text-sm text-[#263653] dark:text-white">
                                #{rating.fromUserId}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                                To User ID
                              </p>
                              <p className="mt-1 text-sm text-[#263653] dark:text-white">
                                #{rating.toUserId}
                              </p>
                            </div>

                            <div className="sm:col-span-2">
                              <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                                Customer Comment
                              </p>
                              <p className="mt-1 text-sm text-[#263653] dark:text-white">
                                {rating.comment || 'No comment provided.'}
                              </p>
                            </div>

                            <div className="sm:col-span-2">
                              <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                                Helper Reply
                              </p>
                              <p className="mt-1 text-sm text-[#263653] dark:text-white">
                                {rating.helperReply || 'No helper reply.'}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                                Rating Created At
                              </p>
                              <p className="mt-1 text-sm text-[#263653] dark:text-white">
                                {rating.createdAt
                                  ? new Date(rating.createdAt).toLocaleString('en-IN')
                                  : 'Not available'}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                                Helper Replied At
                              </p>
                              <p className="mt-1 text-sm text-[#263653] dark:text-white">
                                {rating.helperRepliedAt
                                  ? new Date(rating.helperRepliedAt).toLocaleString('en-IN')
                                  : 'No reply date'}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-[#8492A8] dark:text-[#9AAAC0]">
                        No rating information available.
                      </p>
                    )}
                  </div>
                </section>

                {/* Resolution Form */}
                <form
                  onSubmit={handleResolve}
                  className="space-y-4 rounded-xl border border-[#E1E9F3] bg-white p-4 dark:border-[#3A4A63] dark:bg-[#202F47]"
                >
                  <div>
                    <h3 className="text-sm font-bold text-[#263653] dark:text-[#E7EDF7]">
                      Administrator Action & Decision
                    </h3>
                    <p className="mt-1 text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                      Select the next status and record the decision.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="dispute-next-status"
                        className="mb-1.5 block text-xs font-semibold text-[#42536D] dark:text-[#D5DFED]"
                      >
                        Next Status <span className="text-red-500">*</span>
                      </label>

                      <select
                        id="dispute-next-status"
                        value={nextStatus}
                        onChange={(event) => setNextStatus(event.target.value)}
                        required
                        disabled={submittingAction || !detail.allowedNextStatuses?.length}
                        className={inputClassName}
                      >
                        {detail.allowedNextStatuses?.map((status) => (
                          <option key={status} value={status}>
                            {formatStatus(status)}
                          </option>
                        ))}
                      </select>

                      {!detail.allowedNextStatuses?.length && (
                        <p className="mt-1.5 text-xs text-[#8492A8] dark:text-[#9AAAC0]">
                          No status transitions are currently allowed.
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="dispute-outcome"
                        className="mb-1.5 block text-xs font-semibold text-[#42536D] dark:text-[#D5DFED]"
                      >
                        Outcome Summary
                      </label>

                      <input
                        id="dispute-outcome"
                        type="text"
                        value={outcome}
                        onChange={(event) => setOutcome(event.target.value)}
                        placeholder="e.g. Refund approved, Helper warned"
                        disabled={submittingAction}
                        className={inputClassName}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="dispute-note"
                      className="mb-1.5 block text-xs font-semibold text-[#42536D] dark:text-[#D5DFED]"
                    >
                      Internal Admin Note
                    </label>

                    <textarea
                      id="dispute-note"
                      rows={3}
                      value={note}
                      onChange={(event) => setNote(event.target.value)}
                      placeholder="Add investigation findings or notes..."
                      disabled={submittingAction}
                      className={`${inputClassName} resize-y`}
                    />
                  </div>

                  <div className="flex flex-col-reverse gap-2 border-t border-[#EAF0F7] pt-4 dark:border-[#3A4A63] sm:flex-row sm:justify-end">
                    <button
                      type="button"
                      onClick={closeDetail}
                      disabled={submittingAction}
                      className="rounded-xl border border-[#DCE5F1] px-4 py-2.5 text-xs font-semibold text-[#53647D] transition hover:bg-[#F5F8FC] disabled:opacity-50 dark:border-[#465771] dark:text-[#C1CCDA] dark:hover:bg-[#263750]"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={
                        submittingAction || !nextStatus || !detail.allowedNextStatuses?.length
                      }
                      className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                      style={{
                        backgroundColor: 'var(--primary-color)',
                      }}
                    >
                      {submittingAction ? (
                        <RefreshCw size={14} className="animate-spin" />
                      ) : (
                        <Send size={14} />
                      )}

                      {submittingAction ? 'Updating...' : 'Apply Status Update'}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
