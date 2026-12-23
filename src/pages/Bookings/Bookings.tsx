// import { useEffect, useMemo, useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// // import { AlertCircle, RefreshCw } from 'lucide-react'
// import { AlertCircle, RefreshCw, CalendarDays } from 'lucide-react'

// import BookingStats from '../../components/bookings/BookingStats'
// import BookingFilters from '../../components/bookings/BookingFilters'
// import BookingTable from '../../components/bookings/BookingTable'

// import { getBookings } from '../../services/bookingService'
// import { fetchCategories } from '../../services/categoryService'
// import type { Booking } from '../../types/booking.types'
// import type { ServiceCategory } from '../../types/category.types'
// import { isValidCalendarDate } from '../../utils/calendarDate'
// import { matchesBookingDate, matchesBookingService } from '../../utils/bookingFilters'

// export function Bookings() {
//   const navigate = useNavigate()

//   const [bookings, setBookings] = useState<Booking[]>([])
//   const [serviceCategories, setServiceCategories] = useState<ServiceCategory[]>([])
//   const [servicesLoading, setServicesLoading] = useState(true)
//   const [servicesError, setServicesError] = useState<string | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)

//   const [search, setSearch] = useState('')
//   const [status, setStatus] = useState('All')
//   const [service, setService] = useState('All')
//   const [date, setDate] = useState('')
//   const [dateError, setDateError] = useState<string | null>(null)

//   const [appliedSearch, setAppliedSearch] = useState('')
//   const [appliedStatus, setAppliedStatus] = useState('All')
//   const [appliedService, setAppliedService] = useState('All')
//   const [appliedDate, setAppliedDate] = useState('')

//   const fetchBookingsList = async (query = appliedSearch) => {
//     setLoading(true)
//     setError(null)

//     try {
//       const res = await getBookings({
//         q: query.trim() || undefined,
//         size: 100,
//       })

//       setBookings(res.bookings)
//     } catch (err: unknown) {
//       const msg =
//         err && typeof err === 'object' && 'message' in err
//           ? String((err as { message: unknown }).message)
//           : 'Failed to load bookings'

//       setError(msg)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const fetchServiceCategories = async () => {
//     setServicesLoading(true)
//     setServicesError(null)

//     try {
//       const categories = await fetchCategories({ active: 'true' })
//       setServiceCategories(categories.filter((category) => category.active))
//     } catch (err: unknown) {
//       const message =
//         err && typeof err === 'object' && 'message' in err
//           ? String((err as { message: unknown }).message)
//           : 'Failed to load active service categories.'

//       setServicesError(message)
//     } finally {
//       setServicesLoading(false)
//     }
//   }

//   const handleDateChange = (value: string, isInvalidInput = false) => {
//     if (isInvalidInput) {
//       setDate('')
//       setDateError('Enter a valid calendar date.')
//       return
//     }

//     if (!value) {
//       setDate('')
//       setDateError(null)
//       return
//     }

//     if (!isValidCalendarDate(value)) {
//       setDate('')
//       setDateError('Enter a valid calendar date.')
//       return
//     }

//     setDate(value)
//     setDateError(null)
//   }

//   const applyFilters = () => {
//     if (dateError || (date && !isValidCalendarDate(date))) {
//       if (!dateError) setDateError('Enter a valid calendar date.')
//       return
//     }

//     setAppliedSearch(search)
//     setAppliedStatus(status)
//     setAppliedService(service)
//     setAppliedDate(date)
//   }

//   useEffect(() => {
//     void fetchBookingsList()
//     void fetchServiceCategories()
//   }, [])

//   // Search and filter bookings
//   const filteredBookings = useMemo(() => {
//     // const normalizedSearch = search.trim().toLowerCase()
//     const normalizedSearch = appliedSearch.trim().toLowerCase()

//     return bookings.filter((booking) => {
//       const matchesSearch =
//         booking.id.toLowerCase().includes(normalizedSearch) ||
//         booking.customerName.toLowerCase().includes(normalizedSearch)
//       const matchesStatus = appliedStatus === 'All' || booking.status === appliedStatus
//       const matchesService = matchesBookingService(booking.categoryId, appliedService)
//       const matchesDate = matchesBookingDate(booking.bookingDate, appliedDate)

//       return matchesSearch && matchesStatus && matchesService && matchesDate
//     })
//   }, [bookings, appliedSearch, appliedStatus, appliedService, appliedDate])

//   return (
//     <div className="bookings-page min-h-full space-y-6 bg-[#f7f6ff] p-4 text-gray-800 md:p-6">
//       {/* Page Heading */}
//       <div className="flex items-center justify-between">
//         <div className="flex items-center gap-3">
//          <div className="rounded-xl bg-primary-soft p-3 flex items-center justify-center">
//   <CalendarDays
//     size={32}
//     strokeWidth={1.8}
//     className="text-primary"
//   />
// </div>

//           <div>
//             <h1 className="text-2xl font-bold text-gray-800">Booking Management</h1>
//             <p className="mt-1 text-sm text-gray-500">View and manage all customer bookings</p>
//           </div>
//         </div>

//         <button
//           type="button"
//           onClick={() => void fetchBookingsList()}
//           disabled={loading}
//           // className="flex items-center gap-1.5 rounded-lg border border-purple-200 bg-white px-3 py-2 text-xs font-semibold text-purple-700 shadow-sm hover:bg-purple-50 disabled:opacity-50"
//           className="btn-primary flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold shadow-sm disabled:opacity-50"
//         >
//           <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
//           <span>Refresh</span>
//         </button>
//       </div>

//       {/* Error Message */}
//       {error && (
//         <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
//           <AlertCircle size={18} className="shrink-0" />
//           <span>{error}</span>

//           <button
//             type="button"
//             onClick={() => void fetchBookingsList()}
//             className="ml-auto font-semibold underline"
//           >
//             Retry
//           </button>
//         </div>
//       )}

//       {/* Statistics */}
//       <BookingStats bookings={bookings} />

//       {/* Filters */}
//       <BookingFilters
//         search={search}
//         status={status}
//         service={service}
//         date={date}
//         serviceCategories={serviceCategories}
//         servicesLoading={servicesLoading}
//         servicesError={servicesError}
//         dateError={dateError}
//         onSearchChange={setSearch}
//         onStatusChange={setStatus}
//         onServiceChange={setService}
//         onDateChange={handleDateChange}
//         onApplyFilters={applyFilters}
//         onRetryServices={() => void fetchServiceCategories()}
//       />

//       {/* Booking Table */}
//       {loading ? (
//         <div className="rounded-xl border border-[#eeeafa] bg-white p-12 text-center text-gray-500">
//           {/* <RefreshCw size={24} className="mx-auto mb-2 animate-spin text-purple-600" /> */}
//           <RefreshCw size={24} className="mx-auto mb-2 animate-spin text-primary" />
//           <p className="text-sm font-medium">Loading live bookings from server...</p>
//         </div>
//       ) : (
//         <BookingTable
//           bookings={filteredBookings}
//           onView={(booking) => navigate(`/bookings/${booking.id}`)}
//         />
//       )}

//       {/* Dark Theme Styles */}
//       <style>
//         {`
//           .dark .bookings-page {
//             background: #111827 !important;
//             color: #f9fafb !important;
//           }

//           /* Main backgrounds */
//           .dark .bookings-page .bg-white {
//             background-color: #1f2937 !important;
//           }

//           .dark .bookings-page .bg-\\[\\#f7f6ff\\] {
//             background-color: #111827 !important;
//           }

//           /* Text colors */
//           .dark .bookings-page .text-gray-800,
//           .dark .bookings-page .text-gray-700 {
//             color: #f3f4f6 !important;
//           }

//           .dark .bookings-page .text-gray-600,
//           .dark .bookings-page .text-gray-500 {
//             color: #d1d5db !important;
//           }

//           /* Borders */
//           .dark .bookings-page .border-gray-100,
//           .dark .bookings-page .border-gray-200,
//           .dark .bookings-page .border-\\[\\#eeeafa\\] {
//             border-color: #374151 !important;
//           }

//           /* Purple theme */
//           .dark .bookings-page .bg-purple-100 {
//             background-color: #4c1d95 !important;
//           }

//           .dark .bookings-page .bg-purple-50 {
//             background-color: #3b0764 !important;
//           }

//           .dark .bookings-page .text-purple-700 {
//             color: #ddd6fe !important;
//           }

//           .dark .bookings-page .text-purple-600 {
//             color: #c4b5fd !important;
//           }

//           .dark .bookings-page .border-purple-200 {
//             border-color: #6b21a8 !important;
//           }

//          /* Form controls */
// .dark .bookings-page input,
// .dark .bookings-page select,
// .dark .bookings-page textarea {
//   background-color: #1f2937 !important;
//   color: #f9fafb !important;
//   border-color: #4b5563 !important;
// }

// /* Primary colour focus */
// .bookings-page input:focus,
// .bookings-page select:focus,
// .bookings-page textarea:focus {
//   border-color: var(--primary-color) !important;
//   box-shadow: 0 0 0 4px var(--primary-color-soft) !important;
//   outline: none !important;
// }

// .dark .bookings-page input:focus,
// .dark .bookings-page select:focus,
// .dark .bookings-page textarea:focus {
//   border-color: var(--primary-color) !important;
//   box-shadow: 0 0 0 4px var(--primary-color-soft) !important;
// }

// .dark .bookings-page input::placeholder,
// .dark .bookings-page textarea::placeholder {
//   color: #9ca3af !important;
// }

//           /* Error message */
//           .dark .bookings-page .bg-red-50 {
//             background-color: #450a0a !important;
//           }

//           .dark .bookings-page .text-red-700 {
//             color: #fecaca !important;
//           }

//           .dark .bookings-page .border-red-200 {
//             border-color: #991b1b !important;
//           }
//         `}
//       </style>
//     </div>
//   )
// }

// export default Bookings

import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertCircle, RefreshCw, CalendarDays } from 'lucide-react'

import BookingStats from '../../components/bookings/BookingStats'
import BookingFilters from '../../components/bookings/BookingFilters'
import BookingTable from '../../components/bookings/BookingTable'

import { getBookings } from '../../services/bookingService'
import { fetchCategories } from '../../services/categoryService'

import type { Booking } from '../../types/booking.types'
import type { ServiceCategory } from '../../types/category.types'

import { isValidCalendarDate } from '../../utils/calendarDate'
import { matchesBookingDate, matchesBookingService } from '../../utils/bookingFilters'

export function Bookings() {
  const navigate = useNavigate()

  const [bookings, setBookings] = useState<Booking[]>([])
  const [serviceCategories, setServiceCategories] = useState<ServiceCategory[]>([])

  const [servicesLoading, setServicesLoading] = useState(true)
  const [servicesError, setServicesError] = useState<string | null>(null)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')
  const [service, setService] = useState('All')
  const [date, setDate] = useState('')
  const [dateError, setDateError] = useState<string | null>(null)

  const [appliedSearch, setAppliedSearch] = useState('')
  const [appliedStatus, setAppliedStatus] = useState('All')
  const [appliedService, setAppliedService] = useState('All')
  const [appliedDate, setAppliedDate] = useState('')

  // Fetch bookings
  const fetchBookingsList = async (query = appliedSearch) => {
    setLoading(true)
    setError(null)

    try {
      const res = await getBookings({
        q: query.trim() || undefined,
        size: 100,
      })

      setBookings(res.bookings)
    } catch (err: unknown) {
      const msg =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: unknown }).message)
          : 'Failed to load bookings'

      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  // Fetch active service categories
  const fetchServiceCategories = async () => {
    setServicesLoading(true)
    setServicesError(null)

    try {
      const categories = await fetchCategories({ active: 'true' })

      setServiceCategories(categories.filter((category) => category.active))
    } catch (err: unknown) {
      const message =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: unknown }).message)
          : 'Failed to load active service categories.'

      setServicesError(message)
    } finally {
      setServicesLoading(false)
    }
  }

  // Validate booking date
  const handleDateChange = (value: string, isInvalidInput = false) => {
    if (isInvalidInput) {
      setDate('')
      setDateError('Enter a valid calendar date.')
      return
    }

    if (!value) {
      setDate('')
      setDateError(null)
      return
    }

    if (!isValidCalendarDate(value)) {
      setDate('')
      setDateError('Enter a valid calendar date.')
      return
    }

    setDate(value)
    setDateError(null)
  }

  // Apply filters
  const applyFilters = () => {
    if (dateError || (date && !isValidCalendarDate(date))) {
      if (!dateError) {
        setDateError('Enter a valid calendar date.')
      }
      return
    }

    setAppliedSearch(search)
    setAppliedStatus(status)
    setAppliedService(service)
    setAppliedDate(date)
  }

  // Initial API calls
  useEffect(() => {
    void fetchBookingsList()
    void fetchServiceCategories()
  }, [])

  // Search and filter bookings
  const filteredBookings = useMemo(() => {
    const normalizedSearch = appliedSearch.trim().toLowerCase()

    return bookings.filter((booking) => {
      const matchesSearch =
        booking.id.toLowerCase().includes(normalizedSearch) ||
        booking.customerName.toLowerCase().includes(normalizedSearch)

      const matchesStatus = appliedStatus === 'All' || booking.status === appliedStatus

      const matchesService = matchesBookingService(booking.categoryId, appliedService)

      const matchesDate = matchesBookingDate(booking.bookingDate, appliedDate)

      return matchesSearch && matchesStatus && matchesService && matchesDate
    })
  }, [bookings, appliedSearch, appliedStatus, appliedService, appliedDate])

  return (
    <div
      className="
        bookings-page min-h-full space-y-6
        bg-[#F2F6FC] p-4 text-[#263653]
        dark:bg-[#17243A] dark:text-[#E4EAF5]
        md:p-6
      "
    >
      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div
            className="
              flex h-12 w-12 shrink-0 items-center justify-center
              rounded-xl bg-primary-soft
            "
          >
            <CalendarDays size={26} strokeWidth={1.8} className="text-primary" />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#17243D] dark:text-white md:text-2xl">
              Booking Management
            </h1>

            <p className="mt-1 text-sm text-[#718097] dark:text-[#AAB8CC]">
              View and manage all customer bookings
            </p>
          </div>
        </div>

        {/* Refresh Button */}
        <button
          type="button"
          onClick={() => void fetchBookingsList()}
          disabled={loading}
          className="
            inline-flex items-center justify-center gap-2
            self-start rounded-xl px-4 py-2.5
            text-sm font-semibold text-white
            shadow-sm transition-all duration-200
            hover:brightness-95 active:scale-[0.98]
            disabled:cursor-not-allowed disabled:opacity-50
            focus:outline-none focus:ring-4
            focus:ring-[var(--primary-color-soft)]
            sm:self-auto
          "
          style={{
            backgroundColor: 'var(--primary-color)',
          }}
        >
          <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div
          role="alert"
          className="
            flex flex-col gap-3 rounded-xl
            border border-red-200 bg-red-50 p-4
            text-sm text-red-700
            dark:border-red-500/30 dark:bg-red-500/10
            dark:text-red-300
            sm:flex-row sm:items-center
          "
        >
          <div className="flex items-center gap-2">
            <AlertCircle size={18} className="shrink-0" />
            <span>{error}</span>
          </div>

          <button
            type="button"
            onClick={() => void fetchBookingsList()}
            className="font-semibold underline underline-offset-2 sm:ml-auto"
          >
            Retry
          </button>
        </div>
      )}

      {/* Booking Statistics */}
      <BookingStats bookings={bookings} />

      {/* Booking Filters */}
      <BookingFilters
        search={search}
        status={status}
        service={service}
        date={date}
        serviceCategories={serviceCategories}
        servicesLoading={servicesLoading}
        servicesError={servicesError}
        dateError={dateError}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
        onServiceChange={setService}
        onDateChange={handleDateChange}
        onApplyFilters={applyFilters}
        onRetryServices={() => void fetchServiceCategories()}
      />

      {/* Booking Table */}
      {loading ? (
        <div
          className="
            rounded-2xl border border-[#E2EAF5]
            bg-white p-12 text-center
            dark:border-[#34445E] dark:bg-[#202D43]
          "
        >
          <RefreshCw size={27} className="mx-auto mb-3 animate-spin text-primary" />

          <p className="text-sm font-medium text-[#718097] dark:text-[#AAB8CC]">
            Loading live bookings from server...
          </p>
        </div>
      ) : (
        <BookingTable
          bookings={filteredBookings}
          onView={(booking) => navigate(`/bookings/${booking.id}`)}
        />
      )}
    </div>
  )
}

export default Bookings
