import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { MessageSquareWarning, Search, Eye, AlertCircle, X, RefreshCw, Send } from 'lucide-react'

import { getDisputes, getDispute, updateDispute } from '../../services/disputeService'

import type { DisputeDetailResponse, DisputeListItem } from '../../types/dispute.types'

export default function Disputes() {
  const [disputes, setDisputes] = useState<DisputeListItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [roleFilter, setRoleFilter] = useState('ALL')

  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [detail, setDetail] = useState<DisputeDetailResponse | null>(null)
  const [detailLoading, setDetailLoading] = useState(false)

  const [nextStatus, setNextStatus] = useState('')
  const [outcome, setOutcome] = useState('')
  const [note, setNote] = useState('')
  const [submittingAction, setSubmittingAction] = useState(false)

  const fetchDisputeList = async () => {
    setLoading(true)
    setError(null)

    try {
      const res = await getDisputes({
        status: statusFilter !== 'ALL' ? [statusFilter] : undefined,
        raisedByRole: roleFilter !== 'ALL' ? roleFilter : undefined,
        size: 100,
      })

      setDisputes(res.content || [])
    } catch (err: unknown) {
      const msg =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: unknown }).message)
          : 'Failed to load disputes'

      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDisputeList()
  }, [statusFilter, roleFilter])

  const openDetail = async (id: number) => {
    setSelectedId(id)
    setDetail(null)
    setDetailLoading(true)
    setNextStatus('')
    setOutcome('')
    setNote('')

    try {
      const res = await getDispute(id)
      setDetail(res)

      if (res.allowedNextStatuses?.length) {
        setNextStatus(res.allowedNextStatuses[0])
      }
    } catch {
      setNotice('Could not load dispute details.')
    } finally {
      setDetailLoading(false)
    }
  }

  const handleResolve = async (e: FormEvent) => {
    e.preventDefault()

    if (!selectedId || !nextStatus) return

    setSubmittingAction(true)

    try {
      await updateDispute(selectedId, {
        status: nextStatus,
        outcome: outcome.trim() || undefined,
        note: note.trim() || undefined,
        expectedStatus: detail?.dispute?.status,
      })

      setNotice(`Dispute #${selectedId} status updated to ${nextStatus}.`)
      setSelectedId(null)

      await fetchDisputeList()
    } catch (err: unknown) {
      const msg =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: unknown }).message)
          : 'Failed to update dispute'

      setNotice(`Error: ${msg}`)
    } finally {
      setSubmittingAction(false)
    }
  }

  const filtered = useMemo(() => {
    return disputes.filter((d) => {
      const q = search.toLowerCase().trim()

      if (!q) return true

      return (
        String(d.id).includes(q) ||
        String(d.bookingId).includes(q) ||
        d.reasonSummary?.toLowerCase().includes(q) ||
        d.raisedBy?.fullName?.toLowerCase().includes(q)
      )
    })
  }, [disputes, search])

  const openCount = disputes.filter((d) => d.status === 'OPEN').length
  const underReviewCount = disputes.filter((d) => d.status === 'UNDER_REVIEW').length
  const resolvedCount = disputes.filter((d) => d.status === 'RESOLVED').length

  const getStatusBadge = (status: string) => {
    const s = status.toUpperCase()

    if (s === 'OPEN') return 'bg-amber-100 text-amber-800 border-amber-200'
    if (s === 'UNDER_REVIEW') return 'bg-blue-100 text-blue-800 border-blue-200'
    if (s === 'RESOLVED') return 'bg-green-100 text-green-800 border-green-200'
    if (s === 'REJECTED') return 'bg-rose-100 text-rose-800 border-rose-200'

    return 'bg-slate-100 text-slate-800 border-slate-200'
  }

  return (
    <div className="disputes-page min-h-full space-y-6 bg-slate-50 p-4 text-slate-900 md:p-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 shadow-sm">
            <MessageSquareWarning className="h-6 w-6" />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dispute Management</h1>
            <p className="text-sm text-slate-500">
              Review and resolve conflict tickets between customers and helpers.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={fetchDisputeList}
          disabled={loading}
          className="flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-50"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Notice */}
      {notice && (
        <div className="flex items-center justify-between rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800">
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="text-blue-500 hover:text-blue-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>
          <button
            type="button"
            onClick={fetchDisputeList}
            className="ml-auto font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500">Total Disputes</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{disputes.length}</p>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase text-amber-700">Open Tickets</p>
          <p className="mt-2 text-3xl font-bold text-amber-800">{openCount}</p>
        </div>

        <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase text-blue-700">Under Review</p>
          <p className="mt-2 text-3xl font-bold text-blue-800">{underReviewCount}</p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase text-emerald-700">Resolved</p>
          <p className="mt-2 text-3xl font-bold text-emerald-800">{resolvedCount}</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search dispute or booking ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-xl border border-slate-200 bg-slate-50 p-1">
            {['ALL', 'OPEN', 'UNDER_REVIEW', 'RESOLVED'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                  statusFilter === tab
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {tab === 'ALL' ? 'All' : tab.replace('_', ' ')}
              </button>
            ))}
          </div>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm outline-none"
          >
            <option value="ALL">All Roles</option>
            <option value="CUSTOMER">Customer</option>
            <option value="HELPER">Helper</option>
          </select>
        </div>
      </div>

      {/* Disputes Table */}
      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-slate-500">
          <RefreshCw size={24} className="mx-auto mb-2 animate-spin text-amber-600" />
          <p className="text-sm font-medium">Loading live dispute cases...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-500">
          <p className="text-sm font-medium">No dispute tickets match current criteria.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-5 py-3.5">Dispute ID</th>
                  <th className="px-5 py-3.5">Booking ID</th>
                  <th className="px-5 py-3.5">Service</th>
                  <th className="px-5 py-3.5">Raised By</th>
                  <th className="px-5 py-3.5">Reason Summary</th>
                  <th className="px-5 py-3.5">Created</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filtered.map((d) => (
                  <tr key={d.id} className="transition hover:bg-slate-50/80">
                    <td className="px-5 py-3.5 font-bold text-slate-900">#{d.id}</td>
                    <td className="px-5 py-3.5 font-mono text-xs">#{d.bookingId}</td>
                    <td className="px-5 py-3.5 text-xs text-slate-600">
                      {d.categoryName || 'General'}
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-slate-900">{d.raisedBy?.fullName || 'User'}</p>
                      <span className="text-[10px] font-bold uppercase text-slate-400">
                        {d.raisedBy?.role}
                      </span>
                    </td>
                    <td className="max-w-xs truncate px-5 py-3.5 text-xs text-slate-600">
                      {d.reasonSummary || 'No details specified.'}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-500">
                      {new Date(d.createdAt).toLocaleDateString('en-IN')}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getStatusBadge(d.status)}`}
                      >
                        {d.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => openDetail(d.id)}
                        className="rounded-lg border border-slate-200 p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
                        title="Inspect & Resolve"
                      >
                        <Eye size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Dispute Detail Modal */}
      {selectedId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
          <div className="dispute-modal max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <h2 className="text-lg font-bold text-slate-900">Dispute #{selectedId} Details</h2>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="rounded-lg p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {detailLoading || !detail ? (
              <div className="p-10 text-center text-slate-500">
                <RefreshCw size={24} className="mx-auto mb-2 animate-spin text-amber-600" />
                <p className="text-xs">Fetching dispute case file...</p>
              </div>
            ) : (
              <div className="space-y-5 p-6 text-sm">
                <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase text-slate-500">
                      Dispute Status:
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${getStatusBadge(detail.dispute.status)}`}
                    >
                      {detail.dispute.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2 border-t border-slate-200 pt-2 text-xs text-slate-600 sm:grid-cols-2">
                    <p>
                      <strong>Booking:</strong> #{detail.dispute.bookingId}
                    </p>
                    <p>
                      <strong>Raised By:</strong> {detail.dispute.raisedBy?.fullName} (
                      {detail.dispute.raisedBy?.role})
                    </p>
                    <p>
                      <strong>Created At:</strong>{' '}
                      {new Date(detail.dispute.createdAt).toLocaleString()}
                    </p>

                    {detail.dispute.resolvedAt && (
                      <p>
                        <strong>Resolved At:</strong>{' '}
                        {new Date(detail.dispute.resolvedAt).toLocaleString()}
                      </p>
                    )}
                  </div>

                  <div className="border-t border-slate-200 pt-2">
                    <p className="text-xs font-bold text-slate-700">Reason / Complaint:</p>
                    <p className="mt-1 rounded-lg border border-slate-200 bg-white p-2.5 text-xs text-slate-800">
                      {detail.dispute.reason}
                    </p>
                  </div>

                  {detail.dispute.resolution && (
                    <div className="border-t border-slate-200 pt-2">
                      <p className="text-xs font-bold text-green-700">Resolution Recorded:</p>
                      <p className="mt-1 rounded-lg border border-slate-200 bg-white p-2.5 text-xs text-slate-800">
                        {detail.dispute.resolution}
                      </p>
                    </div>
                  )}
                </div>

                {/* Resolution Form */}
                <form
                  onSubmit={handleResolve}
                  className="space-y-3 rounded-xl border border-amber-200 bg-amber-50/40 p-4"
                >
                  <h3 className="text-xs font-bold uppercase tracking-wider text-amber-900">
                    Administrator Action & Decision
                  </h3>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Next Status *
                      </label>
                      <select
                        value={nextStatus}
                        onChange={(e) => setNextStatus(e.target.value)}
                        required
                        className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 outline-none"
                      >
                        {detail.allowedNextStatuses?.length ? (
                          detail.allowedNextStatuses.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))
                        ) : (
                          <>
                            <option value="UNDER_REVIEW">UNDER_REVIEW</option>
                            <option value="RESOLVED">RESOLVED</option>
                            <option value="REJECTED">REJECTED</option>
                          </>
                        )}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Outcome Summary
                      </label>
                      <input
                        type="text"
                        value={outcome}
                        onChange={(e) => setOutcome(e.target.value)}
                        placeholder="e.g. Refund approved, Helper warned"
                        className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Internal Admin Note
                    </label>
                    <textarea
                      rows={2}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Add investigation findings or notes..."
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800 outline-none"
                    />
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      disabled={submittingAction}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-amber-700 disabled:opacity-50"
                    >
                      <Send size={13} />
                      <span>{submittingAction ? 'Updating...' : 'Apply Status Update'}</span>
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Global Dark Theme Support */}
      <style>{`
        .dark .disputes-page {
          background-color: #111827 !important;
          color: #f9fafb !important;
        }

        .dark .disputes-page .bg-white {
          background-color: #1f2937 !important;
        }

        .dark .disputes-page .bg-slate-50 {
          background-color: #111827 !important;
        }

        .dark .disputes-page .bg-slate-100 {
          background-color: #374151 !important;
        }

        .dark .disputes-page .text-slate-900 {
          color: #f9fafb !important;
        }

        .dark .disputes-page .text-slate-800,
        .dark .disputes-page .text-slate-700 {
          color: #e5e7eb !important;
        }

        .dark .disputes-page .text-slate-600,
        .dark .disputes-page .text-slate-500 {
          color: #d1d5db !important;
        }

        .dark .disputes-page .text-slate-400 {
          color: #9ca3af !important;
        }

        .dark .disputes-page [class*="border-slate-"] {
          border-color: #374151 !important;
        }

        .dark .disputes-page .divide-slate-100 > :not([hidden]) ~ :not([hidden]) {
          border-color: #374151 !important;
        }

        .dark .disputes-page thead {
          background-color: #1f2937 !important;
          color: #d1d5db !important;
        }

        .dark .disputes-page tbody {
          color: #e5e7eb !important;
        }

        .dark .disputes-page tbody tr:hover {
          background-color: #374151 !important;
        }

        .dark .disputes-page input,
        .dark .disputes-page select,
        .dark .disputes-page textarea {
          background-color: #111827 !important;
          color: #f9fafb !important;
          border-color: #4b5563 !important;
        }

        .dark .disputes-page input::placeholder,
        .dark .disputes-page textarea::placeholder {
          color: #9ca3af !important;
        }

        .dark .disputes-page option {
          background-color: #1f2937;
          color: #f9fafb;
        }

        .dark .disputes-page .bg-white.text-slate-900 {
          background-color: #374151 !important;
          color: #f9fafb !important;
        }

        /* Amber */
        .dark .disputes-page .bg-amber-50\\/50,
        .dark .disputes-page .bg-amber-50\\/40 {
          background-color: #422006 !important;
        }

        .dark .disputes-page .bg-amber-100 {
          background-color: #78350f !important;
        }

        .dark .disputes-page .text-amber-900,
        .dark .disputes-page .text-amber-800,
        .dark .disputes-page .text-amber-700 {
          color: #fde68a !important;
        }

        .dark .disputes-page .border-amber-200 {
          border-color: #92400e !important;
        }

        /* Blue */
        .dark .disputes-page .bg-blue-50,
        .dark .disputes-page .bg-blue-50\\/50 {
          background-color: #172554 !important;
        }

        .dark .disputes-page .bg-blue-100 {
          background-color: #1e3a8a !important;
        }

        .dark .disputes-page .text-blue-800,
        .dark .disputes-page .text-blue-700 {
          color: #bfdbfe !important;
        }

        .dark .disputes-page .text-blue-500 {
          color: #93c5fd !important;
        }

        .dark .disputes-page .border-blue-200 {
          border-color: #1e40af !important;
        }

        /* Green */
        .dark .disputes-page .bg-green-100,
        .dark .disputes-page .bg-emerald-50\\/50 {
          background-color: #064e3b !important;
        }

        .dark .disputes-page .text-green-800,
        .dark .disputes-page .text-green-700,
        .dark .disputes-page .text-emerald-800,
        .dark .disputes-page .text-emerald-700 {
          color: #a7f3d0 !important;
        }

        .dark .disputes-page .border-green-200,
        .dark .disputes-page .border-emerald-200 {
          border-color: #065f46 !important;
        }

        /* Rose */
        .dark .disputes-page .bg-rose-100 {
          background-color: #881337 !important;
        }

        .dark .disputes-page .text-rose-800 {
          color: #fecdd3 !important;
        }

        .dark .disputes-page .border-rose-200 {
          border-color: #9f1239 !important;
        }

        /* Error */
        .dark .disputes-page .bg-red-50 {
          background-color: #450a0a !important;
        }

        .dark .disputes-page .text-red-700 {
          color: #fecaca !important;
        }

        .dark .disputes-page .border-red-200 {
          border-color: #991b1b !important;
        }

        /* Modal */
        .dark .disputes-page .dispute-modal {
          background-color: #1f2937 !important;
        }

        .dark .disputes-page .dispute-modal .bg-slate-50 {
          background-color: #111827 !important;
        }

        .dark .disputes-page .dispute-modal .bg-white {
          background-color: #111827 !important;
        }

        .dark .disputes-page button:not(:disabled) {
          transition: background-color 0.2s ease;
        }
      `}</style>
    </div>
  )
}
