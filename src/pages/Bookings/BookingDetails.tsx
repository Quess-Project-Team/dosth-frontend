// // import { useEffect, useState } from 'react'
// // import { useNavigate, useParams } from 'react-router-dom'
// // import {
// //   ArrowLeft,
// //   AlertCircle,
// //   RefreshCw,
// //   Calendar,
// //   Clock,
// //   DollarSign,
// //   User,
// //   MapPin,
// // } from 'lucide-react'

// // import {
// //   getBookingDetail,
// //   mapBackendStatusToBookingStatus,
// //   type BackendBookingDetailResponse,
// // } from '../../services/bookingService'
// // import BookingStatusBadge from '../../components/bookings/BookingStatusBadge'

// // const BookingDetails = () => {
// //   const { id } = useParams<{ id: string }>()
// //   const navigate = useNavigate()

// //   const [detail, setDetail] = useState<BackendBookingDetailResponse | null>(null)
// //   const [loading, setLoading] = useState(true)
// //   const [error, setError] = useState<string | null>(null)

// //   useEffect(() => {
// //     if (!id) return
// //     const fetchDetail = async () => {
// //       setLoading(true)
// //       setError(null)
// //       try {
// //         const res = await getBookingDetail(id)
// //         setDetail(res)
// //       } catch (err: unknown) {
// //         const msg =
// //           err && typeof err === 'object' && 'message' in err
// //             ? String((err as { message: unknown }).message)
// //             : 'Failed to load booking details'
// //         setError(msg)
// //       } finally {
// //         setLoading(false)
// //       }
// //     }
// //     fetchDetail()
// //   }, [id])

// //   if (loading) {
// //     return (
// //       <div className="bg-white rounded-xl p-12 text-center border border-slate-200">
// //         <RefreshCw size={24} className="mx-auto animate-spin text-purple-600 mb-2" />
// //         <p className="text-gray-500 font-medium">Loading booking information...</p>
// //       </div>
// //     )
// //   }

// //   if (error || !detail) {
// //     return (
// //       <div className="bg-white rounded-xl p-8 text-center border border-slate-200">
// //         <AlertCircle size={32} className="mx-auto text-red-500 mb-2" />
// //         <h2 className="text-xl font-bold text-gray-800">Booking Not Found</h2>
// //         <p className="text-gray-500 text-sm mt-1">{error || `No booking found for ID #${id}`}</p>
// //         <button
// //           onClick={() => navigate('/bookings')}
// //           className="mt-4 inline-flex items-center gap-1.5 text-purple-600 font-semibold hover:underline"
// //         >
// //           <ArrowLeft size={16} />
// //           Back to Bookings
// //         </button>
// //       </div>
// //     )
// //   }

// //   const { booking, customer, helper, bill, timeline } = detail
// //   const scheduledDate = booking.scheduledAt
// //     ? new Date(booking.scheduledAt)
// //     : new Date(booking.createdAt)
// //   const dateFormatted = !isNaN(scheduledDate.getTime())
// //     ? scheduledDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
// //     : '—'
// //   const timeFormatted = !isNaN(scheduledDate.getTime())
// //     ? scheduledDate.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
// //     : '—'
// //   const bookingStatusMapped = mapBackendStatusToBookingStatus(booking.status)

// //   return (
// //     <div className="space-y-6">
// //       <button
// //         onClick={() => navigate('/bookings')}
// //         className="flex items-center gap-2 text-purple-700 font-semibold hover:text-purple-900 transition"
// //       >
// //         <ArrowLeft size={18} />
// //         Back to Bookings
// //       </button>

// //       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
// //         <div>
// //           <h1 className="text-2xl font-bold text-gray-800">Booking #{booking.id}</h1>
// //           <p className="text-gray-500 text-sm mt-0.5">
// //             Created {new Date(booking.createdAt).toLocaleString('en-IN')}
// //           </p>
// //         </div>
// //         <div className="flex items-center gap-2">
// //           <span className="text-xs font-medium text-gray-500">Status:</span>
// //           <BookingStatusBadge status={bookingStatusMapped} />
// //           <span className="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-700 font-mono">
// //             {booking.status}
// //           </span>
// //         </div>
// //       </div>

// //       <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
// //         {/* Booking & Service Information */}
// //         <div className="bg-white border rounded-xl p-6 space-y-4 shadow-sm">
// //           <h2 className="font-bold text-lg text-gray-800 flex items-center gap-2">
// //             <Calendar size={18} className="text-purple-600" />
// //             Service Details
// //           </h2>

// //           <div className="grid grid-cols-2 gap-3 text-sm">
// //             <div>
// //               <p className="text-gray-400 text-xs">Service Category</p>
// //               <p className="font-semibold text-gray-800">
// //                 {booking.category?.name || 'General Help'}
// //               </p>
// //             </div>
// //             <div>
// //               <p className="text-gray-400 text-xs">Booking Type</p>
// //               <p className="font-semibold text-gray-800">{booking.bookingType}</p>
// //             </div>
// //             <div>
// //               <p className="text-gray-400 text-xs">Scheduled Date</p>
// //               <p className="font-semibold text-gray-800 flex items-center gap-1">
// //                 <Calendar size={14} className="text-gray-400" /> {dateFormatted}
// //               </p>
// //             </div>
// //             <div>
// //               <p className="text-gray-400 text-xs">Scheduled Time</p>
// //               <p className="font-semibold text-gray-800 flex items-center gap-1">
// //                 <Clock size={14} className="text-gray-400" /> {timeFormatted}
// //               </p>
// //             </div>
// //           </div>

// //           <div className="border-t pt-3">
// //             <p className="text-gray-400 text-xs flex items-center gap-1">
// //               <MapPin size={14} /> Service Location
// //             </p>
// //             <p className="font-medium text-gray-800 mt-0.5 text-sm">
// //               {booking.addressText || 'No physical address recorded'}
// //             </p>
// //           </div>

// //           {/* Billing breakdown */}
// //           <div className="border-t pt-3 space-y-2">
// //             <h3 className="font-semibold text-sm text-gray-700 flex items-center gap-1">
// //               <DollarSign size={16} className="text-green-600" /> Financial Snapshot
// //             </h3>
// //             <div className="bg-slate-50 p-3 rounded-lg text-xs space-y-1.5">
// //               <div className="flex justify-between text-gray-600">
// //                 <span>Estimated Amount:</span>
// //                 <span className="font-medium">₹{booking.estimateAmount ?? 0}</span>
// //               </div>
// //               {bill && (
// //                 <>
// //                   <div className="flex justify-between text-gray-600">
// //                     <span>Billable Time:</span>
// //                     <span className="font-medium">{bill.billableMinutes ?? 0} mins</span>
// //                   </div>
// //                   <div className="flex justify-between text-gray-600">
// //                     <span>Commission:</span>
// //                     <span className="font-medium">₹{bill.commissionAmount ?? 0}</span>
// //                   </div>
// //                   <div className="flex justify-between text-gray-800 font-bold border-t pt-1">
// //                     <span>Total Final Amount:</span>
// //                     <span className="text-green-700">₹{bill.totalAmount ?? 0}</span>
// //                   </div>
// //                 </>
// //               )}
// //             </div>
// //           </div>
// //         </div>

// //         {/* Customer & Helper Parties */}
// //         <div className="space-y-5">
// //           <div className="bg-white border rounded-xl p-6 shadow-sm">
// //             <h2 className="font-bold text-lg mb-3 text-gray-800 flex items-center gap-2">
// //               <User size={18} className="text-blue-600" /> Customer Information
// //             </h2>
// //             <div className="text-sm space-y-1">
// //               <p className="text-gray-500">
// //                 Customer ID: <span className="font-mono text-gray-800">#{customer.id}</span>
// //               </p>
// //               <p className="text-gray-500">
// //                 Name: <span className="font-semibold text-gray-800">{customer.fullName}</span>
// //               </p>
// //               <p className="text-gray-500">
// //                 Phone:{' '}
// //                 <span className="font-medium text-gray-800">
// //                   {customer.maskedPhone || 'Protected'}
// //                 </span>
// //               </p>
// //             </div>
// //           </div>

// //           <div className="bg-white border rounded-xl p-6 shadow-sm">
// //             <h2 className="font-bold text-lg mb-3 text-gray-800 flex items-center gap-2">
// //               <User size={18} className="text-purple-600" /> Helper Information
// //             </h2>
// //             {helper ? (
// //               <div className="text-sm space-y-1">
// //                 <p className="text-gray-500">
// //                   Helper ID: <span className="font-mono text-gray-800">#{helper.id}</span>
// //                 </p>
// //                 <p className="text-gray-500">
// //                   Name: <span className="font-semibold text-gray-800">{helper.fullName}</span>
// //                 </p>
// //                 <p className="text-gray-500">
// //                   Phone:{' '}
// //                   <span className="font-medium text-gray-800">
// //                     {helper.maskedPhone || 'Protected'}
// //                   </span>
// //                 </p>
// //                 <p className="text-gray-500">
// //                   Approval:{' '}
// //                   <span className="text-xs px-2 py-0.5 rounded bg-green-100 text-green-700 font-medium">
// //                     {helper.approvalStatus}
// //                   </span>
// //                 </p>
// //               </div>
// //             ) : (
// //               <p className="text-gray-400 text-sm italic">
// //                 No helper has been assigned to this booking yet.
// //               </p>
// //             )}
// //           </div>

// //           {/* Timeline events */}
// //           {timeline && timeline.length > 0 && (
// //             <div className="bg-white border rounded-xl p-5 shadow-sm">
// //               <h3 className="font-bold text-sm text-gray-800 mb-2">Audit Timeline</h3>
// //               <ul className="space-y-2 text-xs">
// //                 {timeline.map((event) => (
// //                   <li
// //                     key={event.id}
// //                     className="flex items-center justify-between border-b pb-1 last:border-0"
// //                   >
// //                     <span className="font-medium text-gray-700">{event.eventType}</span>
// //                     <span className="text-gray-400">
// //                       {new Date(event.occurredAt).toLocaleTimeString()}
// //                     </span>
// //                   </li>
// //                 ))}
// //               </ul>
// //             </div>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   )
// // }

// // export default BookingDetails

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
//   CreditCard,
//   Receipt,
//   History,
//   ShieldCheck,
//   Timer,
//   Percent,
//   Info,
// } from 'lucide-react'

// import {
//   getBookingDetail,
//   mapBackendStatusToBookingStatus,
//   type BackendBookingDetailResponse,
// } from '../../services/bookingService'

// import BookingStatusBadge from '../../components/bookings/BookingStatusBadge'

// const formatDate = (value?: string | null): string => {
//   if (!value) return '—'

//   const date = new Date(value)

//   if (Number.isNaN(date.getTime())) return '—'

//   return date.toLocaleDateString('en-IN', {
//     day: '2-digit',
//     month: 'short',
//     year: 'numeric',
//   })
// }

// const formatTime = (value?: string | null): string => {
//   if (!value) return '—'

//   const date = new Date(value)

//   if (Number.isNaN(date.getTime())) return '—'

//   return date.toLocaleTimeString('en-IN', {
//     hour: '2-digit',
//     minute: '2-digit',
//     hour12: true,
//   })
// }

// const formatDateTime = (value?: string | null): string => {
//   if (!value) return '—'

//   const date = new Date(value)

//   if (Number.isNaN(date.getTime())) return '—'

//   return date.toLocaleString('en-IN', {
//     day: '2-digit',
//     month: 'short',
//     year: 'numeric',
//     hour: '2-digit',
//     minute: '2-digit',
//     hour12: true,
//   })
// }

// const formatAmount = (amount?: number | null): string => {
//   if (amount === null || amount === undefined || !Number.isFinite(amount)) {
//     return '—'
//   }

//   return `₹${new Intl.NumberFormat('en-IN', {
//     maximumFractionDigits: 2,
//   }).format(amount)}`
// }

// const formatPaymentAmount = (amount?: number | null, currency?: string | null): string => {
//   if (amount === null || amount === undefined || !Number.isFinite(amount)) {
//     return '—'
//   }

//   const currencyCode = currency?.trim().toUpperCase()

//   if (!currencyCode) {
//     return new Intl.NumberFormat('en-IN', {
//       maximumFractionDigits: 2,
//     }).format(amount)
//   }

//   try {
//     return new Intl.NumberFormat('en-IN', {
//       style: 'currency',
//       currency: currencyCode,
//       maximumFractionDigits: 2,
//     }).format(amount)
//   } catch {
//     return `${currencyCode} ${new Intl.NumberFormat('en-IN', {
//       maximumFractionDigits: 2,
//     }).format(amount)}`
//   }
// }

// const formatDuration = (minutes?: number | null): string => {
//   if (minutes === null || minutes === undefined || !Number.isFinite(minutes)) {
//     return '—'
//   }

//   const safeMinutes = Math.max(0, Math.floor(minutes))
//   const hours = Math.floor(safeMinutes / 60)
//   const remainingMinutes = safeMinutes % 60

//   if (hours === 0) {
//     return `${remainingMinutes} mins`
//   }

//   if (remainingMinutes === 0) {
//     return `${hours} hrs`
//   }

//   return `${hours} hrs ${remainingMinutes} mins`
// }

// const getErrorMessage = (error: unknown): string => {
//   if (error && typeof error === 'object' && 'response' in error) {
//     const response = (
//       error as {
//         response?: {
//           data?: {
//             message?: string
//           }
//         }
//       }
//     ).response

//     if (response?.data?.message) {
//       return response.data.message
//     }
//   }

//   if (error instanceof Error && error.message) {
//     return error.message
//   }

//   return 'Failed to load booking details. Please try again.'
// }

// const getPaymentStatusStyle = (status?: string | null): string => {
//   switch (status?.toUpperCase()) {
//     case 'SUCCESS':
//     case 'SUCCEEDED':
//     case 'PAID':
//       return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'

//     case 'FAILED':
//     case 'FAILURE':
//       return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'

//     case 'REFUNDED':
//       return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300'

//     case 'PROCESSING':
//     case 'INITIATED':
//     case 'PENDING':
//       return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'

//     default:
//       return 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
//   }
// }

// const BookingDetails = () => {
//   const { id } = useParams<{ id: string }>()
//   const navigate = useNavigate()

//   const [detail, setDetail] = useState<BackendBookingDetailResponse | null>(null)

//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [retryCount, setRetryCount] = useState(0)

//   useEffect(() => {
//     let active = true

//     const loadBooking = async () => {
//       if (!id || !id.trim()) {
//         setError('Booking ID is missing.')
//         setDetail(null)
//         setLoading(false)
//         return
//       }

//       setLoading(true)
//       setError(null)

//       try {
//         const response = await getBookingDetail(id)

//         if (!active) return

//         if (!response?.booking || !response?.customer) {
//           setDetail(null)
//           setError('The booking response is incomplete.')
//           return
//         }

//         setDetail(response)
//       } catch (err: unknown) {
//         if (!active) return

//         setDetail(null)
//         setError(getErrorMessage(err))
//       } finally {
//         if (active) {
//           setLoading(false)
//         }
//       }
//     }

//     loadBooking()

//     return () => {
//       active = false
//     }
//   }, [id, retryCount])

//   const handleRetry = () => {
//     setRetryCount((previous) => previous + 1)
//   }

//   const handleBack = () => {
//     navigate('/bookings')
//   }

//   if (loading) {
//     return (
//       <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-12 text-center shadow-sm dark:border-slate-700 dark:bg-slate-800">
//         <RefreshCw size={30} className="mb-3 animate-spin text-primary" />

//         <h2 className="font-semibold text-gray-800 dark:text-white">Loading Booking Details</h2>

//         <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">
//           Please wait while we retrieve the booking information.
//         </p>
//       </div>
//     )
//   }

//   if (error || !detail) {
//     return (
//       <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-700 dark:bg-slate-800">
//         <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30">
//           <AlertCircle size={32} className="text-red-600 dark:text-red-400" />
//         </div>

//         <h2 className="text-xl font-bold text-gray-800 dark:text-white">Unable to Load Booking</h2>

//         <p className="mt-2 max-w-md text-sm text-gray-500 dark:text-slate-400">
//           {error || `No booking found for ID #${id || '—'}`}
//         </p>

//         <div className="mt-5 flex flex-wrap justify-center gap-3">
//           <button
//             type="button"
//             onClick={handleRetry}
//             className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus:ring-4 focus:ring-[var(--primary-color-soft)]"
//           >
//             <RefreshCw size={16} />
//             Retry
//           </button>

//           <button
//             type="button"
//             onClick={handleBack}
//             className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 dark:border-slate-600 dark:text-gray-200 dark:hover:bg-slate-700"
//           >
//             <ArrowLeft size={16} />
//             Back to Bookings
//           </button>
//         </div>
//       </div>
//     )
//   }

//   const { booking, customer, helper, bill, timeline, payments } = detail

//   const bookingStatus = mapBackendStatusToBookingStatus(booking.status || '')

//   const paymentList = payments ?? []
//   const timelineList = timeline ?? []

//   const hasSnapshot =
//     booking.hourlyRateSnapshot !== null && booking.hourlyRateSnapshot !== undefined

//   const cardClass =
//     'rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-colors dark:border-slate-700 dark:bg-slate-800 sm:p-6'

//   const labelClass = 'text-xs font-medium text-gray-500 dark:text-slate-400'

//   const valueClass = 'mt-1 break-words text-sm font-semibold text-gray-800 dark:text-gray-100'

//   return (
//     <div className="space-y-6 text-gray-900 dark:text-gray-100">
//       {/* Back Button */}
//       <button
//         type="button"
//         onClick={handleBack}
//         className="inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-primary transition-opacity hover:opacity-75 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color-soft)]"
//       >
//         <ArrowLeft size={18} />
//         Back to Bookings
//       </button>

//       {/* Booking Header */}
//       <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800 sm:flex-row sm:items-center sm:justify-between sm:p-6">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
//             Booking #{booking.id}
//           </h1>

//           <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">
//             Booking Type: {booking.bookingType || '—'}
//           </p>

//           <p className="mt-1 text-xs text-gray-400 dark:text-slate-500">
//             Created: {formatDateTime(booking.createdAt)}
//           </p>

//           <p className="mt-1 text-xs text-gray-400 dark:text-slate-500">
//             Last Updated: {formatDateTime(booking.updatedAt)}
//           </p>
//         </div>

//         <div className="flex flex-wrap items-center gap-2">
//           <span className="text-xs font-medium text-gray-500 dark:text-slate-400">Status:</span>

//           <BookingStatusBadge status={bookingStatus} />

//           <span className="rounded-md bg-gray-100 px-2 py-1 font-mono text-xs text-gray-700 dark:bg-slate-700 dark:text-gray-200">
//             {booking.status || 'Unknown'}
//           </span>
//         </div>
//       </div>

//       {/* Main Information */}
//       <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
//         {/* Service Details */}
//         <div className={cardClass}>
//           <h2 className="mb-5 flex items-center gap-2 text-lg font-bold text-gray-800 dark:text-white">
//             <Calendar size={19} className="text-primary" />
//             Service Details
//           </h2>

//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <div>
//               <p className={labelClass}>Service Category</p>
//               <p className={valueClass}>{booking.category?.name || '—'}</p>
//             </div>

//             <div>
//               <p className={labelClass}>Booking Type</p>
//               <p className={valueClass}>{booking.bookingType || '—'}</p>
//             </div>

//             <div>
//               <p className={labelClass}>Scheduled Date</p>
//               <p className={`${valueClass} flex items-center gap-2`}>
//                 <Calendar size={15} className="shrink-0 text-primary" />
//                 {booking.scheduledAt ? formatDate(booking.scheduledAt) : 'Not Scheduled'}
//               </p>
//             </div>

//             <div>
//               <p className={labelClass}>Scheduled Time</p>
//               <p className={`${valueClass} flex items-center gap-2`}>
//                 <Clock size={15} className="shrink-0 text-primary" />
//                 {booking.scheduledAt ? formatTime(booking.scheduledAt) : 'Not Scheduled'}
//               </p>
//             </div>

//             <div>
//               <p className={labelClass}>Estimated Hours</p>
//               <p className={valueClass}>
//                 {booking.estimatedHours ?? '—'}
//                 {booking.estimatedHours != null ? ' hrs' : ''}
//               </p>
//             </div>

//             <div>
//               <p className={labelClass}>Assigned Date</p>
//               <p className={valueClass}>{formatDateTime(booking.assignedAt)}</p>
//             </div>
//           </div>

//           {/* Service Location */}
//           <div className="mt-5 border-t border-gray-200 pt-4 dark:border-slate-700">
//             <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-200">
//               <MapPin size={16} className="text-primary" />
//               Service Location
//             </h3>

//             <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
//               {booking.addressText || 'No physical address recorded'}
//             </p>
//           </div>

//           {/* Pricing Snapshot */}
//           <div className="mt-5 border-t border-gray-200 pt-4 dark:border-slate-700">
//             <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-800 dark:text-white">
//               <Receipt size={17} className="text-primary" />
//               Pricing Snapshot
//             </h3>

//             <div className="space-y-3 rounded-lg bg-slate-50 p-4 dark:bg-slate-700/60">
//               <div className="flex items-center justify-between gap-3 text-sm">
//                 <span className="text-gray-600 dark:text-gray-300">Estimated Amount</span>

//                 <span className="font-semibold text-gray-800 dark:text-white">
//                   {formatAmount(booking.estimateAmount)}
//                 </span>
//               </div>

//               {hasSnapshot && (
//                 <div className="flex items-center justify-between gap-3 text-sm">
//                   <span className="text-gray-600 dark:text-gray-300">Hourly Rate Snapshot</span>

//                   <span className="font-semibold text-gray-800 dark:text-white">
//                     {formatAmount(booking.hourlyRateSnapshot)}
//                   </span>
//                 </div>
//               )}

//               {booking.minimumHoursSnapshot != null && (
//                 <div className="flex items-center justify-between gap-3 text-sm">
//                   <span className="text-gray-600 dark:text-gray-300">Minimum Hours Snapshot</span>

//                   <span className="font-semibold text-gray-800 dark:text-white">
//                     {booking.minimumHoursSnapshot} hrs
//                   </span>
//                 </div>
//               )}

//               {booking.commissionPercentSnapshot != null && (
//                 <div className="flex items-center justify-between gap-3 text-sm">
//                   <span className="flex items-center gap-1.5 text-gray-600 dark:text-gray-300">
//                     <Percent size={14} />
//                     Commission Snapshot
//                   </span>

//                   <span className="font-semibold text-gray-800 dark:text-white">
//                     {booking.commissionPercentSnapshot}%
//                   </span>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Final Bill */}
//           <div className="mt-5 border-t border-gray-200 pt-4 dark:border-slate-700">
//             <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-800 dark:text-white">
//               <DollarSign size={17} className="text-green-600 dark:text-green-400" />
//               Final Bill
//             </h3>

//             {bill ? (
//               <div className="space-y-3 rounded-lg bg-slate-50 p-4 dark:bg-slate-700/60">
//                 <div className="flex items-center justify-between gap-3 text-sm">
//                   <span className="text-gray-600 dark:text-gray-300">Actual Time</span>

//                   <span className="font-medium text-gray-800 dark:text-white">
//                     {formatDuration(bill.actualMinutes)}
//                   </span>
//                 </div>

//                 <div className="flex items-center justify-between gap-3 text-sm">
//                   <span className="text-gray-600 dark:text-gray-300">Billable Time</span>

//                   <span className="font-medium text-gray-800 dark:text-white">
//                     {formatDuration(bill.billableMinutes)}
//                   </span>
//                 </div>

//                 <div className="flex items-center justify-between gap-3 text-sm">
//                   <span className="text-gray-600 dark:text-gray-300">Subtotal</span>

//                   <span className="font-medium text-gray-800 dark:text-white">
//                     {formatAmount(bill.subtotalAmount)}
//                   </span>
//                 </div>

//                 <div className="flex items-center justify-between gap-3 text-sm">
//                   <span className="text-gray-600 dark:text-gray-300">Commission Amount</span>

//                   <span className="font-medium text-gray-800 dark:text-white">
//                     {formatAmount(bill.commissionAmount)}
//                   </span>
//                 </div>

//                 <div className="flex items-center justify-between gap-3 border-t border-gray-200 pt-3 text-sm dark:border-slate-500">
//                   <span className="font-bold text-gray-800 dark:text-white">
//                     Total Final Amount
//                   </span>

//                   <span className="text-base font-bold text-green-700 dark:text-green-400">
//                     {formatAmount(bill.totalAmount)}
//                   </span>
//                 </div>
//               </div>
//             ) : (
//               <div className="rounded-lg bg-slate-50 p-4 text-sm text-gray-500 dark:bg-slate-700/60 dark:text-slate-400">
//                 Final bill has not been generated yet.
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Customer and Helper Information */}
//         <div className="space-y-5">
//           {/* Customer Information */}
//           <div className={cardClass}>
//             <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-800 dark:text-white">
//               <User size={19} className="text-primary" />
//               Customer Information
//             </h2>

//             <div className="space-y-3">
//               <div>
//                 <p className={labelClass}>Customer ID</p>
//                 <p className={valueClass}>#{customer.id}</p>
//               </div>

//               <div>
//                 <p className={labelClass}>Full Name</p>
//                 <p className={valueClass}>{customer.fullName || '—'}</p>
//               </div>

//               <div>
//                 <p className={labelClass}>Phone Number</p>
//                 <p className={valueClass}>{customer.maskedPhone || 'Protected'}</p>
//               </div>
//             </div>
//           </div>

//           {/* Helper Information */}
//           <div className={cardClass}>
//             <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-800 dark:text-white">
//               <User size={19} className="text-primary" />
//               Helper Information
//             </h2>

//             {helper ? (
//               <div className="space-y-3">
//                 <div>
//                   <p className={labelClass}>Helper ID</p>
//                   <p className={valueClass}>#{helper.id}</p>
//                 </div>

//                 <div>
//                   <p className={labelClass}>Full Name</p>
//                   <p className={valueClass}>{helper.fullName || '—'}</p>
//                 </div>

//                 <div>
//                   <p className={labelClass}>Phone Number</p>
//                   <p className={valueClass}>{helper.maskedPhone || 'Protected'}</p>
//                 </div>

//                 <div>
//                   <p className={labelClass}>Approval Status</p>

//                   <span className="mt-1 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
//                     {helper.approvalStatus || 'Unknown'}
//                   </span>
//                 </div>
//               </div>
//             ) : (
//               <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-4 dark:bg-slate-700/60">
//                 <Info size={20} className="shrink-0 text-gray-400" />

//                 <p className="text-sm text-gray-500 dark:text-slate-400">
//                   No helper has been assigned to this booking yet.
//                 </p>
//               </div>
//             )}
//           </div>

//           {/* Payment History */}
//           <div className={cardClass}>
//             <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-800 dark:text-white">
//               <CreditCard size={19} className="text-primary" />
//               Payment History
//             </h2>

//             {paymentList.length > 0 ? (
//               <div className="space-y-4">
//                 {paymentList.map((payment) => (
//                   <div
//                     key={payment.id}
//                     className="rounded-lg border border-gray-100 bg-slate-50 p-4 dark:border-slate-600 dark:bg-slate-700/60"
//                   >
//                     <div className="flex flex-wrap items-center justify-between gap-2">
//                       <span className="text-sm font-semibold text-gray-800 dark:text-white">
//                         Payment #{payment.id}
//                       </span>

//                       <span
//                         className={`rounded-full px-2.5 py-1 text-xs font-semibold ${getPaymentStatusStyle(payment.status)}`}
//                       >
//                         {payment.status || 'Unknown'}
//                       </span>
//                     </div>

//                     <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
//                       <div>
//                         <p className={labelClass}>Payment Amount</p>

//                         <p className={valueClass}>
//                           {formatPaymentAmount(payment.amount, payment.currency)}
//                         </p>
//                       </div>

//                       <div>
//                         <p className={labelClass}>Payment Provider</p>

//                         <p className={valueClass}>{payment.provider || '—'}</p>
//                       </div>

//                       <div>
//                         <p className={labelClass}>Paid At</p>

//                         <p className={valueClass}>{formatDateTime(payment.paidAt)}</p>
//                       </div>

//                       <div>
//                         <p className={labelClass}>Payment ID</p>

//                         <p className={valueClass}>#{payment.id}</p>
//                       </div>
//                     </div>

//                     {payment.failureReason && (
//                       <div className="mt-3 rounded-lg bg-red-50 p-3 dark:bg-red-900/20">
//                         <p className="text-xs font-semibold text-red-700 dark:text-red-300">
//                           Failure Reason
//                         </p>

//                         <p className="mt-1 text-sm text-red-600 dark:text-red-300">
//                           {payment.failureReason}
//                         </p>
//                       </div>
//                     )}
//                   </div>
//                 ))}
//               </div>
//             ) : (
//               <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-4 dark:bg-slate-700/60">
//                 <CreditCard size={20} className="shrink-0 text-gray-400" />

//                 <p className="text-sm text-gray-500 dark:text-slate-400">
//                   No payment records are available for this booking.
//                 </p>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Audit Timeline */}
//       <div className={cardClass}>
//         <h2 className="mb-5 flex items-center gap-2 text-lg font-bold text-gray-800 dark:text-white">
//           <History size={19} className="text-primary" />
//           Booking Audit Timeline
//         </h2>

//         {timelineList.length > 0 ? (
//           <div className="relative space-y-5">
//             {timelineList.map((event, index) => (
//               <div key={event.id} className="relative flex gap-4">
//                 <div className="relative flex flex-col items-center">
//                   <div className="z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-soft dark:bg-slate-700">
//                     <History size={16} className="text-primary dark:text-slate-200" />
//                   </div>

//                   {index !== timelineList.length - 1 && (
//                     <div className="absolute top-9 h-full w-px bg-gray-200 dark:bg-slate-600" />
//                   )}
//                 </div>

//                 <div className="min-w-0 flex-1 rounded-lg border border-gray-100 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-700/50">
//                   <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
//                     <p className="break-words text-sm font-semibold text-gray-800 dark:text-white">
//                       {event.eventType || 'Booking Event'}
//                     </p>

//                     <span className="text-xs text-gray-500 dark:text-slate-400">
//                       {formatDateTime(event.occurredAt)}
//                     </span>
//                   </div>

//                   {event.actor && (
//                     <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-gray-500 dark:text-slate-400">
//                       <ShieldCheck size={14} />

//                       <span>Actor ID: #{event.actor.userId}</span>

//                       <span className="rounded bg-gray-200 px-2 py-0.5 font-medium text-gray-700 dark:bg-slate-600 dark:text-gray-200">
//                         {event.actor.role || 'Unknown'}
//                       </span>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-4 dark:bg-slate-700/60">
//             <Timer size={20} className="shrink-0 text-gray-400" />

//             <p className="text-sm text-gray-500 dark:text-slate-400">
//               No audit timeline events are available for this booking.
//             </p>
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }

// export default BookingDetails

import { useCallback, useEffect, useState } from 'react'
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
  CreditCard,
  Receipt,
  History,
  ShieldCheck,
  Timer,
  Percent,
  Info,
} from 'lucide-react'

// import {
//   getBookingDetail,
//   mapBackendStatusToBookingStatus,
//   type BackendBookingDetailResponse,
// } from '../../services/bookingService'

import {
  getBookingDetail,
  createCancellationWaiver,
  mapBackendStatusToBookingStatus,
  type BackendBookingDetailResponse,
  type CancellationWaiverRequest,
} from '../../services/bookingService'

// import BookingStatusBadge from '../../components/bookings/BookingStatusBadge'

// import CancellationWaiverModal from '../../components/bookings/CancellationWaiverModal'

import CancellationWaiverModal from '../../components/bookings/CancellationWaiverModal'
// import BookingStatusBadge from '../../components/bookings/BookingStatusBadge'

import { getDisputes } from '../../services/disputeService'
import type { DisputeListItem } from '../../types/dispute.types'

import BookingStatusBadge from '../../components/bookings/BookingStatusBadge'

const valueClass = 'mt-1 break-words text-sm font-semibold text-gray-800 dark:text-gray-100'

const labelClass = 'text-xs font-medium text-gray-500 dark:text-slate-400'

const cardClass =
  'rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-colors dark:border-slate-700 dark:bg-slate-800 sm:p-6'

const formatDateTime = (value: unknown): string => {
  if (value === null || value === undefined || value === '') return '—'

  const date = new Date(String(value))

  if (Number.isNaN(date.getTime())) return '—'

  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const formatDate = (value: unknown): string => {
  if (value === null || value === undefined || value === '') return '—'

  const date = new Date(String(value))

  if (Number.isNaN(date.getTime())) return '—'

  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

const formatTime = (value: unknown): string => {
  if (value === null || value === undefined || value === '') return '—'

  const date = new Date(String(value))

  if (Number.isNaN(date.getTime())) return '—'

  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

const formatAmount = (value: unknown): string => {
  if (value === null || value === undefined || value === '') return '—'

  const amount = Number(value)

  if (!Number.isFinite(amount)) return '—'

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount)
}

const formatPaymentAmount = (value: unknown, currency?: string | null): string => {
  if (value === null || value === undefined || value === '') return '—'

  const amount = Number(value)

  if (!Number.isFinite(amount)) return '—'

  const currencyCode = currency?.trim().toUpperCase() || 'INR'

  try {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: currencyCode,
      maximumFractionDigits: 2,
    }).format(amount)
  } catch {
    return `${currencyCode} ${amount.toLocaleString('en-IN')}`
  }
}

const formatDuration = (value: unknown): string => {
  if (value === null || value === undefined || value === '') return '—'

  const minutes = Number(value)

  if (!Number.isFinite(minutes) || minutes < 0) return '—'

  const hours = Math.floor(minutes / 60)
  const remainingMinutes = Math.round(minutes % 60)

  if (hours === 0) return `${remainingMinutes} min`

  if (remainingMinutes === 0) return `${hours} hr`

  return `${hours} hr ${remainingMinutes} min`
}

const getPaymentStatusStyle = (status: string | null | undefined): string => {
  const normalizedStatus = (status || '').toUpperCase()

  if (['SUCCESS', 'PAID', 'COMPLETED', 'CAPTURED'].includes(normalizedStatus)) {
    return 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300'
  }

  if (['PENDING', 'PROCESSING', 'INITIATED'].includes(normalizedStatus)) {
    return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300'
  }

  if (['FAILED', 'REJECTED', 'CANCELLED', 'REFUNDED'].includes(normalizedStatus)) {
    return 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300'
  }

  return 'bg-gray-100 text-gray-700 dark:bg-slate-700 dark:text-gray-300'
}

const BookingDetails = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const [detail, setDetail] = useState<BackendBookingDetailResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [disputes, setDisputes] = useState<DisputeListItem[]>([])
  const [disputesError, setDisputesError] = useState<string | null>(null)

  const [isWaiverModalOpen, setIsWaiverModalOpen] = useState(false)
  const [waiverSuccess, setWaiverSuccess] = useState('')
  const [waiverError, setWaiverError] = useState('')

  const handleBack = useCallback(() => {
    navigate('/bookings')
  }, [navigate])

  const fetchBooking = useCallback(async () => {
    if (!id) {
      setError('Booking ID is missing.')
      setDetail(null)
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await getBookingDetail(id)
      setDetail(response)
    } catch (err: unknown) {
      const message =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: unknown }).message)
          : 'Failed to load booking details.'

      setError(message)
      setDetail(null)
    } finally {
      setLoading(false)
    }
  }, [id])

  const handleRetry = useCallback(() => {
    void fetchBooking()
  }, [fetchBooking])

  useEffect(() => {
    void fetchBooking()
  }, [fetchBooking])

  // Load disputes belonging to this booking.
  useEffect(() => {
    let isMounted = true

    const fetchBookingDisputes = async () => {
      setDisputesError(null)
      setDisputes([])

      if (!id || !Number.isFinite(Number(id))) {
        return
      }

      try {
        const response = await getDisputes({
          bookingId: Number(id),
          page: 0,
          size: 50,
        })

        if (isMounted) {
          setDisputes(response.content ?? [])
        }
      } catch {
        if (isMounted) {
          setDisputesError('Unable to load disputes for this booking.')
        }
      }
    }

    void fetchBookingDisputes()

    return () => {
      isMounted = false
    }
  }, [id])

  if (loading) {
    return (
      <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-12 text-center shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <RefreshCw size={30} className="mb-3 animate-spin text-primary" />

        <h2 className="font-semibold text-gray-800 dark:text-white">Loading Booking Details</h2>

        <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">
          Please wait while we retrieve the booking information.
        </p>
      </div>
    )
  }

  if (error || !detail) {
    return (
      <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30">
          <AlertCircle size={32} className="text-red-600 dark:text-red-400" />
        </div>

        <h2 className="text-xl font-bold text-gray-800 dark:text-white">Unable to Load Booking</h2>

        <p className="mt-2 max-w-md text-sm text-gray-500 dark:text-slate-400">
          {error || `No booking found for ID #${id || '—'}`}
        </p>

        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={handleRetry}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus:ring-4 focus:ring-[var(--primary-color-soft)]"
          >
            <RefreshCw size={16} />
            Retry
          </button>

          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 dark:border-slate-600 dark:text-gray-200 dark:hover:bg-slate-700"
          >
            <ArrowLeft size={16} />
            Back to Bookings
          </button>
        </div>
      </div>
    )
  }

  const { booking, customer, helper, bill, timeline, payments } = detail

  const bookingStatus = mapBackendStatusToBookingStatus(booking.status || '')
  const paymentList = payments ?? []
  const timelineList = timeline ?? []

  const hasSnapshot =
    booking.hourlyRateSnapshot !== null && booking.hourlyRateSnapshot !== undefined

  const canCreateWaiver = true

  const handleCreateWaiver = async (data: {
    reason: 'PLATFORM_FAILURE' | 'HELPER_UNAVAILABLE'
    justification: string
  }) => {
    try {
      setWaiverError('')
      setWaiverSuccess('')

      // 1. Check booking status
      const allowedStatuses = ['SEARCHING', 'ASSIGNED', 'EN_ROUTE']

      if (!allowedStatuses.includes((booking.status || '').toUpperCase())) {
        throw new Error(`Cancellation waiver is not allowed for booking status: ${booking.status}`)
      }

      // 2. Get actual booking generation
      const generation = booking.generation

      if (typeof generation !== 'number' || !Number.isInteger(generation) || generation < 0) {
        throw new Error('Booking generation is unavailable. Please check the Admin booking API.')
      }

      // 3. Validate justification
      const justification = data.justification.trim()

      if (!justification || justification.length > 500) {
        throw new Error('Justification is required and must not exceed 500 characters.')
      }

      // 4. Prepare backend request
      const payload: CancellationWaiverRequest = {
        expected_generation: generation,
        reason: data.reason,
        justification,
      }

      // 5. Submit waiver
      await createCancellationWaiver(booking.id, payload)

      // 6. Show success
      setWaiverSuccess('Cancellation waiver created successfully.')
      setIsWaiverModalOpen(false)
    } catch (err) {
      console.error('Cancellation waiver error:', err)

      const message = err instanceof Error ? err.message : 'Failed to create cancellation waiver.'

      setWaiverError(message)
      throw err
    }
  }

  const hasOpenDispute = disputes.some((dispute) =>
    ['OPEN', 'IN_REVIEW'].includes(String(dispute.status || '').toUpperCase()),
  )

  return (
    // <div className="space-y-4 text-gray-900 dark:text-gray-100">
    <div className="space-y-4 px-4 py-3 text-gray-900 dark:text-gray-100">
      {waiverSuccess && (
        <p className="rounded-lg bg-green-100 p-3 text-sm text-green-700">{waiverSuccess}</p>
      )}

      {waiverError && (
        <p className="rounded-lg bg-red-100 p-3 text-sm text-red-700">{waiverError}</p>
      )}

      {/* Back Button */}
      <button
        type="button"
        onClick={handleBack}
        className="inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-primary transition-opacity hover:opacity-75 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color-soft)]"
      >
        <ArrowLeft size={18} />
        Back to Bookings
      </button>

      {/* Booking Header */}
      <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <h1 className="text-xl font-bold text-gray-800 dark:text-white">Booking #{booking.id}</h1>

          <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">
            Booking Type: {booking.bookingType || '—'}
          </p>

          <p className="mt-1 text-xs text-gray-400 dark:text-slate-500">
            Created: {formatDateTime(booking.createdAt)}
          </p>

          <p className="mt-1 text-xs text-gray-400 dark:text-slate-500">
            Last Updated: {formatDateTime(booking.updatedAt)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Status:</span>

          <BookingStatusBadge status={bookingStatus} />

          <span className="rounded-md bg-gray-100 px-2 py-1 font-mono text-xs text-gray-700 dark:bg-slate-700 dark:text-gray-200">
            {booking.status || 'Unknown'}
          </span>

          {hasOpenDispute && (
            <span className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-semibold text-red-700 dark:bg-red-900/40 dark:text-red-300">
              Open Dispute
            </span>
          )}
          {/* {canCreateWaiver && (
  <button
    type="button"
    onClick={() => setIsWaiverModalOpen(true)}
    className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:opacity-90 transition"
  >
    Create Cancellation Waiver
  </button>
          )} */}

          {canCreateWaiver && (
            <button
              type="button"
              onClick={() => {
                setWaiverError('')
                setWaiverSuccess('')
                setIsWaiverModalOpen(true)
              }}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:opacity-90 transition"
            >
              Create Cancellation Waiver
            </button>
          )}
        </div>
      </div>

      {/* Main Information */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Service Details */}
        <div className={cardClass}>
          <h2 className="mb-5 flex items-center gap-2 text-lg font-bold text-gray-800 dark:text-white">
            <Calendar size={19} className="text-primary" />
            Service Details
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className={labelClass}>Service Category</p>
              <p className={valueClass}>{booking.category?.name || '—'}</p>
            </div>

            <div>
              <p className={labelClass}>Booking Type</p>
              <p className={valueClass}>{booking.bookingType || '—'}</p>
            </div>

            <div>
              <p className={labelClass}>Scheduled Date</p>
              <p className={`${valueClass} flex items-center gap-2`}>
                <Calendar size={15} className="shrink-0 text-primary" />
                {booking.scheduledAt ? formatDate(booking.scheduledAt) : 'Not Scheduled'}
              </p>
            </div>

            <div>
              <p className={labelClass}>Scheduled Time</p>
              <p className={`${valueClass} flex items-center gap-2`}>
                <Clock size={15} className="shrink-0 text-primary" />
                {booking.scheduledAt ? formatTime(booking.scheduledAt) : 'Not Scheduled'}
              </p>
            </div>

            <div>
              <p className={labelClass}>Estimated Hours</p>
              <p className={valueClass}>
                {booking.estimatedHours ?? '—'}
                {booking.estimatedHours != null ? ' hrs' : ''}
              </p>
            </div>

            <div>
              <p className={labelClass}>Assigned Date</p>
              <p className={valueClass}>{formatDateTime(booking.assignedAt)}</p>
            </div>
          </div>

          {/* Service Location */}
          <div className="mt-5 border-t border-gray-200 pt-4 dark:border-slate-700">
            <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-200">
              <MapPin size={16} className="text-primary" />
              Service Location
            </h3>

            <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
              {booking.addressText || 'No physical address recorded'}
            </p>
          </div>

          {/* Pricing Snapshot */}
          <div className="mt-5 border-t border-gray-200 pt-4 dark:border-slate-700">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-800 dark:text-white">
              <Receipt size={17} className="text-primary" />
              Pricing Snapshot
            </h3>

            <div className="space-y-3 rounded-lg bg-slate-50 p-4 dark:bg-slate-700/60">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="text-gray-600 dark:text-gray-300">Estimated Amount</span>

                <span className="font-semibold text-gray-800 dark:text-white">
                  {formatAmount(booking.estimateAmount)}
                </span>
              </div>

              {hasSnapshot && (
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-gray-600 dark:text-gray-300">Hourly Rate Snapshot</span>

                  <span className="font-semibold text-gray-800 dark:text-white">
                    {formatAmount(booking.hourlyRateSnapshot)}
                  </span>
                </div>
              )}

              {booking.minimumHoursSnapshot != null && (
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-gray-600 dark:text-gray-300">Minimum Hours Snapshot</span>

                  <span className="font-semibold text-gray-800 dark:text-white">
                    {booking.minimumHoursSnapshot} hrs
                  </span>
                </div>
              )}

              {booking.commissionPercentSnapshot != null && (
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="flex items-center gap-1.5 text-gray-600 dark:text-gray-300">
                    <Percent size={14} />
                    Commission Snapshot
                  </span>

                  <span className="font-semibold text-gray-800 dark:text-white">
                    {booking.commissionPercentSnapshot}%
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Final Bill */}
          <div className="mt-5 border-t border-gray-200 pt-4 dark:border-slate-700">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-800 dark:text-white">
              <DollarSign size={17} className="text-green-600 dark:text-green-400" />
              Final Bill
            </h3>

            {bill ? (
              <div className="space-y-3 rounded-lg bg-slate-50 p-4 dark:bg-slate-700/60">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-gray-600 dark:text-gray-300">Actual Time</span>

                  <span className="font-medium text-gray-800 dark:text-white">
                    {formatDuration(bill.actualMinutes)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-gray-600 dark:text-gray-300">Billable Time</span>

                  <span className="font-medium text-gray-800 dark:text-white">
                    {formatDuration(bill.billableMinutes)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-gray-600 dark:text-gray-300">Subtotal</span>

                  <span className="font-medium text-gray-800 dark:text-white">
                    {formatAmount(bill.subtotalAmount)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-gray-600 dark:text-gray-300">Commission Amount</span>

                  <span className="font-medium text-gray-800 dark:text-white">
                    {formatAmount(bill.commissionAmount)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-gray-200 pt-3 text-sm dark:border-slate-500">
                  <span className="font-bold text-gray-800 dark:text-white">
                    Total Final Amount
                  </span>

                  <span className="text-base font-bold text-green-700 dark:text-green-400">
                    {formatAmount(bill.totalAmount)}
                  </span>
                </div>
              </div>
            ) : (
              <div className="rounded-lg bg-slate-50 p-4 text-sm text-gray-500 dark:bg-slate-700/60 dark:text-slate-400">
                Final bill has not been generated yet.
              </div>
            )}
          </div>
        </div>

        {/* Customer and Helper Information */}
        <div className="space-y-5">
          {/* Customer Information */}
          <div className={cardClass}>
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-800 dark:text-white">
              <User size={19} className="text-primary" />
              Customer Information
            </h2>

            <div className="space-y-3">
              <div>
                <p className={labelClass}>Customer ID</p>
                <p className={valueClass}>#{customer.id}</p>
              </div>

              <div>
                <p className={labelClass}>Full Name</p>
                <p className={valueClass}>{customer.fullName || '—'}</p>
              </div>

              <div>
                <p className={labelClass}>Phone Number</p>
                <p className={valueClass}>{customer.maskedPhone || 'Protected'}</p>
              </div>
            </div>
          </div>

          {/* Helper Information */}
          <div className={cardClass}>
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-800 dark:text-white">
              <User size={19} className="text-primary" />
              Helper Information
            </h2>

            {helper ? (
              <div className="space-y-3">
                <div>
                  <p className={labelClass}>Helper ID</p>
                  <p className={valueClass}>#{helper.id}</p>
                </div>

                <div>
                  <p className={labelClass}>Full Name</p>
                  <p className={valueClass}>{helper.fullName || '—'}</p>
                </div>

                <div>
                  <p className={labelClass}>Phone Number</p>
                  <p className={valueClass}>{helper.maskedPhone || 'Protected'}</p>
                </div>

                <div>
                  <p className={labelClass}>Approval Status</p>

                  <span className="mt-1 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                    {helper.approvalStatus || 'Unknown'}
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-4 dark:bg-slate-700/60">
                <Info size={20} className="shrink-0 text-gray-400" />

                <p className="text-sm text-gray-500 dark:text-slate-400">
                  No helper has been assigned to this booking yet.
                </p>
              </div>
            )}
          </div>

          {/* Payment History */}
          <div className={cardClass}>
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-800 dark:text-white">
              <CreditCard size={19} className="text-primary" />
              Payment History
            </h2>

            {paymentList.length > 0 ? (
              <div className="space-y-4">
                {paymentList.map((payment) => (
                  <div
                    key={payment.id}
                    className="rounded-lg border border-gray-100 bg-slate-50 p-4 dark:border-slate-600 dark:bg-slate-700/60"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-gray-800 dark:text-white">
                        Payment #{payment.id}
                      </span>

                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${getPaymentStatusStyle(payment.status)}`}
                      >
                        {payment.status || 'Unknown'}
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <p className={labelClass}>Payment Amount</p>

                        <p className={valueClass}>
                          {formatPaymentAmount(payment.amount, payment.currency)}
                        </p>
                      </div>

                      <div>
                        <p className={labelClass}>Payment Provider</p>

                        <p className={valueClass}>{payment.provider || '—'}</p>
                      </div>

                      <div>
                        <p className={labelClass}>Paid At</p>

                        <p className={valueClass}>{formatDateTime(payment.paidAt)}</p>
                      </div>

                      <div>
                        <p className={labelClass}>Payment ID</p>

                        <p className={valueClass}>#{payment.id}</p>
                      </div>
                    </div>

                    {payment.failureReason && (
                      <div className="mt-3 rounded-lg bg-red-50 p-3 dark:bg-red-900/20">
                        <p className="text-xs font-semibold text-red-700 dark:text-red-300">
                          Failure Reason
                        </p>

                        <p className="mt-1 text-sm text-red-600 dark:text-red-300">
                          {payment.failureReason}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-4 dark:bg-slate-700/60">
                <CreditCard size={20} className="shrink-0 text-gray-400" />

                <p className="text-sm text-gray-500 dark:text-slate-400">
                  No payment records are available for this booking.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Audit Timeline */}
      <div className={cardClass}>
        <h2 className="mb-5 flex items-center gap-2 text-lg font-bold text-gray-800 dark:text-white">
          <History size={19} className="text-primary" />
          Booking Audit Timeline
        </h2>

        {timelineList.length > 0 ? (
          <div className="relative space-y-5">
            {timelineList.map((event, index) => (
              <div key={event.id} className="relative flex gap-4">
                <div className="relative flex flex-col items-center">
                  <div className="z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-soft dark:bg-slate-700">
                    <History size={16} className="text-primary dark:text-slate-200" />
                  </div>

                  {index !== timelineList.length - 1 && (
                    <div className="absolute top-9 h-full w-px bg-gray-200 dark:bg-slate-600" />
                  )}
                </div>

                <div className="min-w-0 flex-1 rounded-lg border border-gray-100 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-700/50">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="break-words text-sm font-semibold text-gray-800 dark:text-white">
                      {event.eventType || 'Booking Event'}
                    </p>

                    <span className="text-xs text-gray-500 dark:text-slate-400">
                      {formatDateTime(event.occurredAt)}
                    </span>
                  </div>

                  {event.actor && (
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-gray-500 dark:text-slate-400">
                      <ShieldCheck size={14} />

                      <span>Actor ID: #{event.actor.userId}</span>

                      <span className="rounded bg-gray-200 px-2 py-0.5 font-medium text-gray-700 dark:bg-slate-600 dark:text-gray-200">
                        {event.actor.role || 'Unknown'}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-4 dark:bg-slate-700/60">
            <Timer size={20} className="shrink-0 text-gray-400" />

            <p className="text-sm text-gray-500 dark:text-slate-400">
              No audit timeline events are available for this booking.
            </p>
          </div>
        )}
      </div>

      {/* Disputes Card */}
      <div className={cardClass}>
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
            {disputes.map((dispute) => {
              const disputeStatus = String(dispute.status || 'UNKNOWN').toUpperCase()

              return (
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
                        disputeStatus === 'OPEN'
                          ? 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300'
                          : disputeStatus === 'IN_REVIEW'
                            ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300'
                            : disputeStatus === 'RESOLVED'
                              ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300'
                              : 'bg-gray-100 text-gray-700 dark:bg-slate-700 dark:text-gray-300'
                      }`}
                    >
                      {disputeStatus.replace(/_/g, ' ')}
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
                      {formatDateTime(dispute.createdAt)}
                    </p>

                    {dispute.resolvedAt && (
                      <p className="text-gray-500 dark:text-gray-400">
                        <span className="font-medium">Resolved:</span>{' '}
                        {formatDateTime(dispute.resolvedAt)}
                      </p>
                    )}

                    {dispute.bookingStatus && (
                      <p className="text-gray-500 dark:text-gray-400">
                        <span className="font-medium">Booking Status:</span> {dispute.bookingStatus}
                      </p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
      {/* <CancellationWaiverModal
        isOpen={isWaiverModalOpen}
        onClose={() => setIsWaiverModalOpen(false)}
        onSubmit={async (data) => {
          console.log('Cancellation waiver data:', data)
        }}
      /> */}

      <CancellationWaiverModal
        isOpen={isWaiverModalOpen}
        onClose={() => setIsWaiverModalOpen(false)}

        onSubmit={handleCreateWaiver}
      />
    </div>
  )
}

export default BookingDetails
