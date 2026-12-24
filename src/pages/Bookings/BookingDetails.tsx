import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  AlertCircle,
  RefreshCw,
  Calendar,
  Clock,
  DollarSign,
  User,
  MapPin,
} from 'lucide-react'

import {
  getBookingDetail,
  mapBackendStatusToBookingStatus,
  type BackendBookingDetailResponse,
} from '../../services/bookingService'
import BookingStatusBadge from '../../components/bookings/BookingStatusBadge'
import { getDisputes } from '../../services/disputeService'
import type { DisputeListItem } from '../../types/dispute.types'

const BookingDetails = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const [detail, setDetail] = useState<BackendBookingDetailResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [disputes, setDisputes] = useState<DisputeListItem[]>([])
  const [disputesError, setDisputesError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return

    const fetchDetail = async () => {
      setLoading(true)
      setError(null)
      setDisputes([])
      setDisputesError(null)

      try {
        const res = await getBookingDetail(id)
        setDetail(res)

        // Fetch disputes associated with this booking.
        try {
          const disputeResponse = await getDisputes({
            bookingId: Number(id),
            page: 0,
            size: 20,
          })

          setDisputes(disputeResponse.content ?? [])
        } catch {
          setDisputesError('Unable to load dispute information.')
        }
      } catch (err: unknown) {
        const msg =
          err && typeof err === 'object' && 'message' in err
            ? String((err as { message: unknown }).message)
            : 'Failed to load booking details'

        setError(msg)
      } finally {
        setLoading(false)
      }
    }

    void fetchDetail()
  }, [id])

  // useEffect(() => {
  //   if (!id) return
  //   const fetchDetail = async () => {
  //     setLoading(true)
  //     setError(null)
  //     try {
  //       const res = await getBookingDetail(id)
  //       setDetail(res)
  //     } catch (err: unknown) {
  //       const msg =
  //         err && typeof err === 'object' && 'message' in err
  //           ? String((err as { message: unknown }).message)
  //           : 'Failed to load booking details'
  //       setError(msg)
  //     } finally {
  //       setLoading(false)
  //     }
  //   }
  //   fetchDetail()
  // }, [id])

  if (loading) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-xl p-12 text-center border border-slate-200 dark:border-slate-700">
        {/* <RefreshCw size={24} className="mx-auto animate-spin text-purple-600 mb-2" /> */}
        <RefreshCw size={24} className="mx-auto animate-spin text-primary mb-2" />
        <p className="text-gray-500 dark:text-gray-300 font-medium">
          Loading booking information...
        </p>
      </div>
    )
  }

  if (error || !detail) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-xl p-8 text-center border border-slate-200 dark:border-slate-700">
        <AlertCircle size={32} className="mx-auto text-red-500 mb-2" />
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">Booking Not Found</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
          {error || `No booking found for ID #${id}`}
        </p>
        <button
          onClick={() => navigate('/bookings')}
          className="mt-4 inline-flex items-center gap-1.5 text-primary font-semibold hover:opacity-75"
        >
          <ArrowLeft size={16} />
          Back to Bookings
        </button>
      </div>
    )
  }

  const { booking, customer, helper, bill, timeline } = detail

  const scheduledDate = booking.scheduledAt
    ? new Date(booking.scheduledAt)
    : new Date(booking.createdAt)

  const dateFormatted = !isNaN(scheduledDate.getTime())
    ? scheduledDate.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : '—'

  const timeFormatted = !isNaN(scheduledDate.getTime())
    ? scheduledDate.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      })
    : '—'

  const bookingStatusMapped = mapBackendStatusToBookingStatus(booking.status)

  const hasOpenDispute = disputes.some((dispute) =>
    ['OPEN', 'IN_REVIEW'].includes(dispute.status.toUpperCase()),
  )

  return (
    <div className="space-y-6 text-gray-900 dark:text-gray-100">
      {/* Back Button */}
      <button
        onClick={() => navigate('/bookings')}
        className="flex items-center gap-2 text-primary font-semibold hover:opacity-75 transition"
      >
        <ArrowLeft size={18} />
        Back to Bookings
      </button>

      {/* Booking Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
            Booking #{booking.id}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-0.5">
            Created {new Date(booking.createdAt).toLocaleString('en-IN')}
          </p>
        </div>

        {/* <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Status:</span>

          <BookingStatusBadge status={bookingStatusMapped} />

          <span className="text-xs px-2 py-0.5 rounded bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-200 font-mono">
            {booking.status}
          </span>
        </div> */}

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Status:</span>

          <BookingStatusBadge status={bookingStatusMapped} />

          <span className="text-xs px-2 py-0.5 rounded bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-200 font-mono">
            {booking.status}
          </span>

          {hasOpenDispute && (
            <span className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-semibold text-red-700 dark:bg-red-900/40 dark:text-red-300">
              Open Dispute
            </span>
          )}
        </div>
      </div>

      {/* Booking Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Service Details Card */}
        <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-6 space-y-4 shadow-sm">
          <h2 className="font-bold text-lg text-gray-800 dark:text-white flex items-center gap-2">
            {/* <Calendar size={18} className="text-purple-600 dark:text-purple-400" /> */}
            <Calendar size={18} className="text-primary" />
            Service Details
          </h2>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-gray-400 dark:text-gray-400 text-xs">Service Category</p>
              <p className="font-semibold text-gray-800 dark:text-gray-100">
                {booking.category?.name || 'General Help'}
              </p>
            </div>

            <div>
              <p className="text-gray-400 dark:text-gray-400 text-xs">Booking Type</p>
              <p className="font-semibold text-gray-800 dark:text-gray-100">
                {booking.bookingType}
              </p>
            </div>

            <div>
              <p className="text-gray-400 dark:text-gray-400 text-xs">Scheduled Date</p>
              <p className="font-semibold text-gray-800 dark:text-gray-100 flex items-center gap-1">
                <Calendar size={14} className="text-gray-400 dark:text-gray-500" />
                {dateFormatted}
              </p>
            </div>

            <div>
              <p className="text-gray-400 dark:text-gray-400 text-xs">Scheduled Time</p>
              <p className="font-semibold text-gray-800 dark:text-gray-100 flex items-center gap-1">
                <Clock size={14} className="text-gray-400 dark:text-gray-500" />
                {timeFormatted}
              </p>
            </div>
          </div>

          {/* Service Location */}
          <div className="border-t border-gray-200 dark:border-slate-600 pt-3">
            <p className="text-gray-400 dark:text-gray-400 text-xs flex items-center gap-1">
              <MapPin size={14} />
              Service Location
            </p>

            <p className="font-medium text-gray-800 dark:text-gray-100 mt-0.5 text-sm">
              {booking.addressText || 'No physical address recorded'}
            </p>
          </div>

          {/* Financial Snapshot */}
          <div className="border-t border-gray-200 dark:border-slate-600 pt-3 space-y-2">
            <h3 className="font-semibold text-sm text-gray-700 dark:text-gray-200 flex items-center gap-1">
              <DollarSign size={16} className="text-green-600 dark:text-green-400" />
              Financial Snapshot
            </h3>

            <div className="bg-slate-50 dark:bg-slate-700 p-3 rounded-lg text-xs space-y-1.5">
              <div className="flex justify-between text-gray-600 dark:text-gray-200">
                <span>Estimated Amount:</span>
                <span className="font-medium">₹{booking.estimateAmount ?? 0}</span>
              </div>

              {bill && (
                <>
                  <div className="flex justify-between text-gray-600 dark:text-gray-200">
                    <span>Billable Time:</span>
                    <span className="font-medium">{bill.billableMinutes ?? 0} mins</span>
                  </div>

                  <div className="flex justify-between text-gray-600 dark:text-gray-200">
                    <span>Commission:</span>
                    <span className="font-medium">₹{bill.commissionAmount ?? 0}</span>
                  </div>

                  <div className="flex justify-between text-gray-800 dark:text-white font-bold border-t border-gray-200 dark:border-slate-500 pt-1">
                    <span>Total Final Amount:</span>
                    <span className="text-green-700 dark:text-green-400">
                      ₹{bill.totalAmount ?? 0}
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Customer & Helper Information */}
        <div className="space-y-5">
          {/* Customer Information */}
          <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-6 shadow-sm">
            <h2 className="font-bold text-lg mb-3 text-gray-800 dark:text-white flex items-center gap-2">
              {/* <User size={18} className="text-blue-600 dark:text-blue-400" /> */}
              <User size={18} className="text-primary" />
              Customer Information
            </h2>

            <div className="text-sm space-y-1">
              <p className="text-gray-500 dark:text-gray-400">
                Customer ID:{' '}
                <span className="font-mono text-gray-800 dark:text-gray-100">#{customer.id}</span>
              </p>

              <p className="text-gray-500 dark:text-gray-400">
                Name:{' '}
                <span className="font-semibold text-gray-800 dark:text-gray-100">
                  {customer.fullName}
                </span>
              </p>

              <p className="text-gray-500 dark:text-gray-400">
                Phone:{' '}
                <span className="font-medium text-gray-800 dark:text-gray-100">
                  {customer.maskedPhone || 'Protected'}
                </span>
              </p>
            </div>
          </div>

          {/* Helper Information */}
          <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-6 shadow-sm">
            <h2 className="font-bold text-lg mb-3 text-gray-800 dark:text-white flex items-center gap-2">
              {/* <User size={18} className="text-purple-600 dark:text-purple-400" /> */}
              <User size={18} className="text-primary" />
              Helper Information
            </h2>

            {helper ? (
              <div className="text-sm space-y-1">
                <p className="text-gray-500 dark:text-gray-400">
                  Helper ID:{' '}
                  <span className="font-mono text-gray-800 dark:text-gray-100">#{helper.id}</span>
                </p>

                <p className="text-gray-500 dark:text-gray-400">
                  Name:{' '}
                  <span className="font-semibold text-gray-800 dark:text-gray-100">
                    {helper.fullName}
                  </span>
                </p>

                <p className="text-gray-500 dark:text-gray-400">
                  Phone:{' '}
                  <span className="font-medium text-gray-800 dark:text-gray-100">
                    {helper.maskedPhone || 'Protected'}
                  </span>
                </p>

                <p className="text-gray-500 dark:text-gray-400">
                  Approval:{' '}
                  <span className="text-xs px-2 py-0.5 rounded bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 font-medium">
                    {helper.approvalStatus}
                  </span>
                </p>
              </div>
            ) : (
              <p className="text-gray-400 dark:text-gray-400 text-sm italic">
                No helper has been assigned to this booking yet.
              </p>
            )}
          </div>

          {/* Audit Timeline */}
          {timeline && timeline.length > 0 && (
            <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-5 shadow-sm">
              <h3 className="font-bold text-sm text-gray-800 dark:text-white mb-2">
                Audit Timeline
              </h3>

              <ul className="space-y-2 text-xs">
                {timeline.map((event) => (
                  <li
                    key={event.id}
                    className="flex items-center justify-between border-b border-gray-200 dark:border-slate-700 pb-1 last:border-0"
                  >
                    <span className="font-medium text-gray-700 dark:text-gray-200">
                      {event.eventType}
                    </span>

                    <span className="text-gray-400 dark:text-gray-400">
                      {new Date(event.occurredAt).toLocaleTimeString()}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
      {/* Disputes Card */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg font-bold text-gray-800 dark:text-white">
            <AlertCircle size={19} className="text-primary" />
            Disputes
          </h2>

          <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700 dark:bg-slate-700 dark:text-gray-200">
            {disputes.length} {disputes.length === 1 ? 'Dispute' : 'Disputes'}
          </span>
        </div>

        {disputesError ? (
          <p className="text-sm text-red-600 dark:text-red-400">{disputesError}</p>
        ) : disputes.length === 0 ? (
          <p className="text-sm text-gray-500 dark:text-gray-400">
            No disputes found for this booking.
          </p>
        ) : (
          <div className="space-y-4">
            {disputes.map((dispute) => (
              <div
                key={dispute.id}
                className="rounded-lg border border-gray-200 p-4 dark:border-slate-600"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-gray-800 dark:text-white">
                    Dispute #{dispute.id}
                  </p>

                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                      dispute.status === 'OPEN'
                        ? 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300'
                        : dispute.status === 'IN_REVIEW'
                          ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300'
                          : dispute.status === 'RESOLVED'
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300'
                            : 'bg-gray-100 text-gray-700 dark:bg-slate-700 dark:text-gray-300'
                    }`}
                  >
                    {dispute.status.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="mt-3 space-y-2 text-sm">
                  <p className="text-gray-600 dark:text-gray-300">
                    <span className="font-medium">Category:</span>{' '}
                    {dispute.categoryName || dispute.category || 'Not available'}
                  </p>

                  <p className="text-gray-600 dark:text-gray-300">
                    <span className="font-medium">Reason:</span>{' '}
                    {dispute.reasonSummary || 'Not available'}
                  </p>

                  <p className="text-gray-500 dark:text-gray-400">
                    <span className="font-medium">Raised:</span>{' '}
                    {new Date(dispute.createdAt).toLocaleString('en-IN')}
                  </p>

                  {dispute.resolvedAt && (
                    <p className="text-gray-500 dark:text-gray-400">
                      <span className="font-medium">Resolved:</span>{' '}
                      {new Date(dispute.resolvedAt).toLocaleString('en-IN')}
                    </p>
                  )}

                  {dispute.bookingStatus && (
                    <p className="text-gray-500 dark:text-gray-400">
                      <span className="font-medium">Booking Status:</span> {dispute.bookingStatus}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default BookingDetails
