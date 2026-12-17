import { useCallback, useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { MessageSquareWarning, Search, Eye, AlertCircle, X, RefreshCw, Send } from 'lucide-react'

import { getDisputes, getDispute, updateDispute } from '../../services/disputeService'

import type { DisputeDetailResponse, DisputeListItem } from '../../types/dispute.types'

// UI filter values are also the valid API status values.
// Never send the display label "UNDER REVIEW" to the backend.
type DisputeStatusFilter = 'ALL' | 'OPEN' | 'IN_REVIEW' | 'RESOLVED'

type RoleFilter = 'ALL' | 'CUSTOMER' | 'HELPER'

const DISPUTE_PAGE_SIZE = 100

const STATUS_FILTERS: {
  value: DisputeStatusFilter
  label: string
}[] = [
  { value: 'ALL', label: 'All' },
  { value: 'OPEN', label: 'OPEN' },
  { value: 'IN_REVIEW', label: 'UNDER REVIEW' },
  { value: 'RESOLVED', label: 'RESOLVED' },
]

function getErrorMessage(err: unknown): string {
  if (!err || typeof err !== 'object') {
    return 'Something went wrong. Please try again.'
  }

  const error = err as {
    message?: string
    response?: {
      data?: {
        message?: string
        detail?: string
      }
    }
  }

  return (
    error.response?.data?.message ||
    error.response?.data?.detail ||
    error.message ||
    'Something went wrong. Please try again.'
  )
}

// Convert API status values into readable UI labels.
function formatStatus(status: string): string {
  if (status === 'IN_REVIEW') return 'UNDER REVIEW'

  return status.replaceAll('_', ' ')
}

function getStatusBadge(status: string): string {
  switch (status.toUpperCase()) {
    case 'OPEN':
      return 'bg-amber-100 text-amber-800 border-amber-200'

    case 'IN_REVIEW':
      return 'bg-blue-100 text-blue-800 border-blue-200'

    case 'RESOLVED':
      return 'bg-green-100 text-green-800 border-green-200'

    case 'REJECTED':
      return 'bg-rose-100 text-rose-800 border-rose-200'

    default:
      return 'bg-slate-100 text-slate-800 border-slate-200'
  }
}

export default function Disputes() {
  const [disputes, setDisputes] = useState<DisputeListItem[]>([])
  const [allDisputes, setAllDisputes] = useState<DisputeListItem[]>([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  // Search and filters
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<DisputeStatusFilter>('ALL')
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('ALL')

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
   * Load disputes.
   *
   * Request 1: Current status and role filters.
   * Request 2: All disputes for dashboard statistics.
   *
   * The UNDER REVIEW button uses value IN_REVIEW.
   */
  const fetchDisputeList = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const apiStatus = statusFilter === 'ALL' ? undefined : statusFilter

      const apiRole = roleFilter === 'ALL' ? undefined : roleFilter

      const [filteredResponse, allResponse] = await Promise.all([
        getDisputes({
          status: apiStatus ? [apiStatus] : undefined,
          raisedByRole: apiRole,
          size: DISPUTE_PAGE_SIZE,
        }),

        getDisputes({
          size: DISPUTE_PAGE_SIZE,
        }),
      ])

      setDisputes(filteredResponse.content ?? [])
      setAllDisputes(allResponse.content ?? [])
    } catch (err: unknown) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [statusFilter, roleFilter])

  useEffect(() => {
    void fetchDisputeList()
  }, [fetchDisputeList])

  // Open dispute details.
  const openDetail = async (id: number) => {
    setSelectedId(id)
    setDetail(null)
    setDetailLoading(true)

    setNextStatus('')
    setOutcome('')
    setNote('')

    try {
      const response = await getDispute(id)

      setDetail(response)

      if (response.allowedNextStatuses && response.allowedNextStatuses.length > 0) {
        setNextStatus(response.allowedNextStatuses[0])
      }
    } catch (err: unknown) {
      setNotice(`Could not load dispute details: ${getErrorMessage(err)}`)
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
      setNotice(`Error: ${getErrorMessage(err)}`)
    } finally {
      setSubmittingAction(false)
    }
  }

  // Search disputes by dispute ID, booking ID, reason or raised-by name.
  const filtered = useMemo(() => {
    const query = search.toLowerCase().trim()

    if (!query) return disputes

    return disputes.filter((dispute) => {
      return (
        String(dispute.id).includes(query) ||
        String(dispute.bookingId).includes(query) ||
        dispute.reasonSummary?.toLowerCase().includes(query) ||
        dispute.raisedBy?.fullName?.toLowerCase().includes(query)
      )
    })
  }, [disputes, search])

  // Statistics are calculated from the unfiltered dispute list.
  const totalCount = allDisputes.length

  const openCount = allDisputes.filter((dispute) => dispute.status === 'OPEN').length

  const underReviewCount = allDisputes.filter((dispute) => dispute.status === 'IN_REVIEW').length

  const resolvedCount = allDisputes.filter((dispute) => dispute.status === 'RESOLVED').length

  return (
    <div className="disputes-page min-h-full space-y-6 bg-slate-50 p-4 text-slate-900 md:p-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary shadow-sm">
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
          onClick={() => void fetchDisputeList()}
          disabled={loading}
          // className="flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-50"
          className="btn-primary flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold shadow-sm disabled:opacity-50"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Success and error notice */}
      {notice && (
        <div
          role="status"
          className="flex items-center justify-between rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800"
        >
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="text-blue-500 hover:text-blue-700"
            aria-label="Dismiss notification"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Error */}
      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle size={18} className="shrink-0" />

          <span>{error}</span>
          <button
            type="button"
            onClick={() => void fetchDisputeList()}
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
          <p className="mt-2 text-3xl font-bold text-slate-900">{totalCount}</p>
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
            type="search"
            placeholder="Search dispute or booking ID..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search disputes"
            // className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-[var(--primary-color)] focus:bg-white focus:ring-4 focus:ring-[var(--primary-color-soft)]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Status filters */}
          <div className="flex flex-wrap rounded-xl border border-slate-200 bg-slate-50 p-1">
            {STATUS_FILTERS.map((filter) => (
              <button
                key={filter.value}
                type="button"
                onClick={() => setStatusFilter(filter.value)}
                aria-pressed={statusFilter === filter.value}
                className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                  statusFilter === filter.value
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-slate-500 hover:bg-primary-soft hover:text-primary'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Raised by role filter */}
          <select
            value={roleFilter}
            onChange={(event) => setRoleFilter(event.target.value as RoleFilter)}
            aria-label="Filter disputes by role"
            // className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm outline-none"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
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
          {/* <RefreshCw size={24} className="mx-auto mb-2 animate-spin text-amber-600" /> */}
          <RefreshCw size={24} className="mx-auto mb-2 animate-spin text-primary" />
          <p className="text-sm font-medium">Loading live dispute cases...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-500">
          <p className="text-sm font-medium">No dispute tickets match current criteria.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse text-left text-sm">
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
                {filtered.map((dispute) => (
                  <tr key={dispute.id} className="transition hover:bg-slate-50/80">
                    <td className="px-5 py-3.5 font-bold text-slate-900">#{dispute.id}</td>
                    <td className="px-5 py-3.5 font-mono text-xs">#{dispute.bookingId}</td>
                    <td className="px-5 py-3.5 text-xs text-slate-600">
                      {dispute.categoryName || 'General'}
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-slate-900">
                        {dispute.raisedBy?.fullName || 'User'}
                      </p>
                      <span className="text-[10px] font-bold uppercase text-slate-400">
                        {dispute.raisedBy?.role || 'Unknown'}
                      </span>
                    </td>
                    <td className="max-w-xs truncate px-5 py-3.5 text-xs text-slate-600">
                      {dispute.reasonSummary || 'No details specified.'}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-500">
                      {new Date(dispute.createdAt).toLocaleDateString('en-IN')}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getStatusBadge(dispute.status)}`}
                      >
                        {formatStatus(dispute.status)}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => void openDetail(dispute.id)}
                        // className="rounded-lg border border-slate-200 p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
                        className="rounded-lg border border-[var(--primary-color)] p-1.5 text-primary transition hover:bg-primary-soft hover:text-primary"
                        title="Inspect and resolve"
                        aria-label={`View dispute ${dispute.id}`}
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

      {/* Dispute Detail and Resolution Modal */}
      {selectedId !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
          <div className="dispute-modal max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <h2 className="text-lg font-bold text-slate-900">Dispute #{selectedId} Details</h2>

              <button
                type="button"
                onClick={closeDetail}
                disabled={submittingAction}
                className="rounded-lg p-1 text-slate-400 hover:text-slate-600 disabled:opacity-50"
                aria-label="Close dispute details"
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
                {/* Case Information */}
                <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase text-slate-500">
                      Dispute Status:
                    </span>

                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${getStatusBadge(detail.dispute.status)}`}
                    >
                      {formatStatus(detail.dispute.status)}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2 border-t border-slate-200 pt-2 text-xs text-slate-600 sm:grid-cols-2">
                    <p>
                      <strong>Booking:</strong> #{detail.dispute.bookingId}
                    </p>

                    <p>
                      <strong>Raised By:</strong> {detail.dispute.raisedBy?.fullName || 'Unknown'} (
                      {detail.dispute.raisedBy?.role || 'Unknown'})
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
                      <label
                        htmlFor="dispute-next-status"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Next Status *
                      </label>

                      <select
                        id="dispute-next-status"
                        value={nextStatus}
                        onChange={(event) => setNextStatus(event.target.value)}
                        required
                        disabled={submittingAction || !detail.allowedNextStatuses?.length}
                        // className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 outline-none disabled:opacity-60"
                        className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] disabled:opacity-60"
                      >
                        {detail.allowedNextStatuses?.map((status) => (
                          <option key={status} value={status}>
                            {formatStatus(status)}
                          </option>
                        ))}
                      </select>

                      {!detail.allowedNextStatuses?.length && (
                        <p className="mt-1 text-xs text-slate-500">
                          No status transitions are currently allowed.
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="dispute-outcome"
                        className="block text-xs font-semibold text-slate-700"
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
                        // className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800 outline-none"
                        className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="dispute-note"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Internal Admin Note
                    </label>

                    <textarea
                      id="dispute-note"
                      rows={2}
                      value={note}
                      onChange={(event) => setNote(event.target.value)}
                      placeholder="Add investigation findings or notes..."
                      disabled={submittingAction}
                      // className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800 outline-none"
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
                    />
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      disabled={
                        submittingAction || !nextStatus || !detail.allowedNextStatuses?.length
                      }
                      // className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-50"
                      className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white shadow-sm disabled:cursor-not-allowed disabled:opacity-50"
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
          /* Primary colour support in both themes */
.disputes-page input:focus,
.disputes-page select:focus,
.disputes-page textarea:focus {
  border-color: var(--primary-color) !important;
  box-shadow: 0 0 0 4px var(--primary-color-soft) !important;
  outline: none !important;
}

.dark .disputes-page input:focus,
.dark .disputes-page select:focus,
.dark .disputes-page textarea:focus {
  border-color: var(--primary-color) !important;
  box-shadow: 0 0 0 4px var(--primary-color-soft) !important;
}
      `}</style>
    </div>
  )
}
