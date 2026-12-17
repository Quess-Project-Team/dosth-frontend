// import { useEffect, useState } from 'react'
// import { useNavigate, useParams } from 'react-router-dom'
// import {
//   ArrowLeft,
//   AlertCircle,
//   RefreshCw,
//   Calendar,
//   Clock,
//   DollarSign,
//   User,
//   MapPin,
// } from 'lucide-react'

// import {
//   getBookingDetail,
//   mapBackendStatusToBookingStatus,
//   type BackendBookingDetailResponse,
// } from '../../services/bookingService'
// import BookingStatusBadge from '../../components/bookings/BookingStatusBadge'

// const BookingDetails = () => {
//   const { id } = useParams<{ id: string }>()
//   const navigate = useNavigate()

//   const [detail, setDetail] = useState<BackendBookingDetailResponse | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)

//   useEffect(() => {
//     if (!id) return
//     const fetchDetail = async () => {
//       setLoading(true)
//       setError(null)
//       try {
//         const res = await getBookingDetail(id)
//         setDetail(res)
//       } catch (err: unknown) {
//         const msg =
//           err && typeof err === 'object' && 'message' in err
//             ? String((err as { message: unknown }).message)
//             : 'Failed to load booking details'
//         setError(msg)
//       } finally {
//         setLoading(false)
//       }
//     }
//     fetchDetail()
//   }, [id])

//   if (loading) {
//     return (
//       <div className="bg-white rounded-xl p-12 text-center border border-slate-200">
//         <RefreshCw size={24} className="mx-auto animate-spin text-purple-600 mb-2" />
//         <p className="text-gray-500 font-medium">Loading booking information...</p>
//       </div>
//     )
//   }

//   if (error || !detail) {
//     return (
//       <div className="bg-white rounded-xl p-8 text-center border border-slate-200">
//         <AlertCircle size={32} className="mx-auto text-red-500 mb-2" />
//         <h2 className="text-xl font-bold text-gray-800">Booking Not Found</h2>
//         <p className="text-gray-500 text-sm mt-1">{error || `No booking found for ID #${id}`}</p>
//         <button
//           onClick={() => navigate('/bookings')}
//           className="mt-4 inline-flex items-center gap-1.5 text-purple-600 font-semibold hover:underline"
//         >
//           <ArrowLeft size={16} />
//           Back to Bookings
//         </button>
//       </div>
//     )
//   }

//   const { booking, customer, helper, bill, timeline } = detail
//   const scheduledDate = booking.scheduledAt
//     ? new Date(booking.scheduledAt)
//     : new Date(booking.createdAt)
//   const dateFormatted = !isNaN(scheduledDate.getTime())
//     ? scheduledDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
//     : '—'
//   const timeFormatted = !isNaN(scheduledDate.getTime())
//     ? scheduledDate.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
//     : '—'
//   const bookingStatusMapped = mapBackendStatusToBookingStatus(booking.status)

//   return (
//     <div className="space-y-6">
//       <button
//         onClick={() => navigate('/bookings')}
//         className="flex items-center gap-2 text-purple-700 font-semibold hover:text-purple-900 transition"
//       >
//         <ArrowLeft size={18} />
//         Back to Bookings
//       </button>

//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-800">Booking #{booking.id}</h1>
//           <p className="text-gray-500 text-sm mt-0.5">
//             Created {new Date(booking.createdAt).toLocaleString('en-IN')}
//           </p>
//         </div>
//         <div className="flex items-center gap-2">
//           <span className="text-xs font-medium text-gray-500">Status:</span>
//           <BookingStatusBadge status={bookingStatusMapped} />
//           <span className="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-700 font-mono">
//             {booking.status}
//           </span>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
//         {/* Booking & Service Information */}
//         <div className="bg-white border rounded-xl p-6 space-y-4 shadow-sm">
//           <h2 className="font-bold text-lg text-gray-800 flex items-center gap-2">
//             <Calendar size={18} className="text-purple-600" />
//             Service Details
//           </h2>

//           <div className="grid grid-cols-2 gap-3 text-sm">
//             <div>
//               <p className="text-gray-400 text-xs">Service Category</p>
//               <p className="font-semibold text-gray-800">
//                 {booking.category?.name || 'General Help'}
//               </p>
//             </div>
//             <div>
//               <p className="text-gray-400 text-xs">Booking Type</p>
//               <p className="font-semibold text-gray-800">{booking.bookingType}</p>
//             </div>
//             <div>
//               <p className="text-gray-400 text-xs">Scheduled Date</p>
//               <p className="font-semibold text-gray-800 flex items-center gap-1">
//                 <Calendar size={14} className="text-gray-400" /> {dateFormatted}
//               </p>
//             </div>
//             <div>
//               <p className="text-gray-400 text-xs">Scheduled Time</p>
//               <p className="font-semibold text-gray-800 flex items-center gap-1">
//                 <Clock size={14} className="text-gray-400" /> {timeFormatted}
//               </p>
//             </div>
//           </div>

//           <div className="border-t pt-3">
//             <p className="text-gray-400 text-xs flex items-center gap-1">
//               <MapPin size={14} /> Service Location
//             </p>
//             <p className="font-medium text-gray-800 mt-0.5 text-sm">
//               {booking.addressText || 'No physical address recorded'}
//             </p>
//           </div>

//           {/* Billing breakdown */}
//           <div className="border-t pt-3 space-y-2">
//             <h3 className="font-semibold text-sm text-gray-700 flex items-center gap-1">
//               <DollarSign size={16} className="text-green-600" /> Financial Snapshot
//             </h3>
//             <div className="bg-slate-50 p-3 rounded-lg text-xs space-y-1.5">
//               <div className="flex justify-between text-gray-600">
//                 <span>Estimated Amount:</span>
//                 <span className="font-medium">₹{booking.estimateAmount ?? 0}</span>
//               </div>
//               {bill && (
//                 <>
//                   <div className="flex justify-between text-gray-600">
//                     <span>Billable Time:</span>
//                     <span className="font-medium">{bill.billableMinutes ?? 0} mins</span>
//                   </div>
//                   <div className="flex justify-between text-gray-600">
//                     <span>Commission:</span>
//                     <span className="font-medium">₹{bill.commissionAmount ?? 0}</span>
//                   </div>
//                   <div className="flex justify-between text-gray-800 font-bold border-t pt-1">
//                     <span>Total Final Amount:</span>
//                     <span className="text-green-700">₹{bill.totalAmount ?? 0}</span>
//                   </div>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Customer & Helper Parties */}
//         <div className="space-y-5">
//           <div className="bg-white border rounded-xl p-6 shadow-sm">
//             <h2 className="font-bold text-lg mb-3 text-gray-800 flex items-center gap-2">
//               <User size={18} className="text-blue-600" /> Customer Information
//             </h2>
//             <div className="text-sm space-y-1">
//               <p className="text-gray-500">
//                 Customer ID: <span className="font-mono text-gray-800">#{customer.id}</span>
//               </p>
//               <p className="text-gray-500">
//                 Name: <span className="font-semibold text-gray-800">{customer.fullName}</span>
//               </p>
//               <p className="text-gray-500">
//                 Phone:{' '}
//                 <span className="font-medium text-gray-800">
//                   {customer.maskedPhone || 'Protected'}
//                 </span>
//               </p>
//             </div>
//           </div>

//           <div className="bg-white border rounded-xl p-6 shadow-sm">
//             <h2 className="font-bold text-lg mb-3 text-gray-800 flex items-center gap-2">
//               <User size={18} className="text-purple-600" /> Helper Information
//             </h2>
//             {helper ? (
//               <div className="text-sm space-y-1">
//                 <p className="text-gray-500">
//                   Helper ID: <span className="font-mono text-gray-800">#{helper.id}</span>
//                 </p>
//                 <p className="text-gray-500">
//                   Name: <span className="font-semibold text-gray-800">{helper.fullName}</span>
//                 </p>
//                 <p className="text-gray-500">
//                   Phone:{' '}
//                   <span className="font-medium text-gray-800">
//                     {helper.maskedPhone || 'Protected'}
//                   </span>
//                 </p>
//                 <p className="text-gray-500">
//                   Approval:{' '}
//                   <span className="text-xs px-2 py-0.5 rounded bg-green-100 text-green-700 font-medium">
//                     {helper.approvalStatus}
//                   </span>
//                 </p>
//               </div>
//             ) : (
//               <p className="text-gray-400 text-sm italic">
//                 No helper has been assigned to this booking yet.
//               </p>
//             )}
//           </div>

//           {/* Timeline events */}
//           {timeline && timeline.length > 0 && (
//             <div className="bg-white border rounded-xl p-5 shadow-sm">
//               <h3 className="font-bold text-sm text-gray-800 mb-2">Audit Timeline</h3>
//               <ul className="space-y-2 text-xs">
//                 {timeline.map((event) => (
//                   <li
//                     key={event.id}
//                     className="flex items-center justify-between border-b pb-1 last:border-0"
//                   >
//                     <span className="font-medium text-gray-700">{event.eventType}</span>
//                     <span className="text-gray-400">
//                       {new Date(event.occurredAt).toLocaleTimeString()}
//                     </span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }

// export default BookingDetails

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

const BookingDetails = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const [detail, setDetail] = useState<BackendBookingDetailResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    const fetchDetail = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await getBookingDetail(id)
        setDetail(res)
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
    fetchDetail()
  }, [id])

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

        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Status:</span>

          <BookingStatusBadge status={bookingStatusMapped} />

          <span className="text-xs px-2 py-0.5 rounded bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-200 font-mono">
            {booking.status}
          </span>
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
    </div>
  )
}

export default BookingDetails
