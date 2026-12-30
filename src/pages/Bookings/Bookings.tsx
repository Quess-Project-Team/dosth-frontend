// import { useCallback, useEffect, useMemo, useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { AlertCircle, RefreshCw } from 'lucide-react'

// import BookingStats from '../../components/bookings/BookingStats'
// import BookingFilters from '../../components/bookings/BookingFilters'
// import BookingTable from '../../components/bookings/BookingTable'

// import { getBookings } from '../../services/bookingService'
// import { fetchCategories } from '../../services/categoryService'

// import type { Booking } from '../../types/booking.types'
// import type { ServiceCategory } from '../../types/category.types'

// import { isValidCalendarDate } from '../../utils/calendarDate'
// import { matchesBookingDate, matchesBookingService } from '../../utils/bookingFilters'

// const BOOKING_PAGE_SIZE = 100

// export function Bookings() {
//   const navigate = useNavigate()

//   // --------------------------------------------------
//   // Booking data
//   // --------------------------------------------------

//   const [bookings, setBookings] = useState<Booking[]>([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)

//   // --------------------------------------------------
//   // Service categories
//   // --------------------------------------------------

//   const [serviceCategories, setServiceCategories] = useState<ServiceCategory[]>([])
//   const [servicesLoading, setServicesLoading] = useState(true)
//   const [servicesError, setServicesError] = useState<string | null>(null)

//   // --------------------------------------------------
//   // Filter input state
//   // --------------------------------------------------

//   const [search, setSearch] = useState('')
//   const [status, setStatus] = useState('All')
//   const [service, setService] = useState('All')
//   const [date, setDate] = useState('')
//   const [dateError, setDateError] = useState<string | null>(null)

//   // --------------------------------------------------
//   // Applied filter state
//   // --------------------------------------------------

//   const [appliedSearch, setAppliedSearch] = useState('')
//   const [appliedStatus, setAppliedStatus] = useState('All')
//   const [appliedService, setAppliedService] = useState('All')
//   const [appliedDate, setAppliedDate] = useState('')

//   // --------------------------------------------------
//   // Fetch bookings
//   // --------------------------------------------------

//   const fetchBookingsList = useCallback(async (query = '') => {
//     setLoading(true)
//     setError(null)

//     try {
//       const response = await getBookings({
//         page: 0,
//         size: BOOKING_PAGE_SIZE,
//         q: query.trim() || undefined,
//       })

//       setBookings(response.bookings)
//     } catch (err: unknown) {
//       const message =
//         err && typeof err === 'object' && 'message' in err
//           ? String((err as { message: unknown }).message)
//           : 'Failed to load bookings. Please try again.'

//       setError(message)
//     } finally {
//       setLoading(false)
//     }
//   }, [])

//   // --------------------------------------------------
//   // Fetch active service categories
//   // --------------------------------------------------

//   const fetchServiceCategories = useCallback(async () => {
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
//   }, [])

//   // --------------------------------------------------
//   // Initial loading
//   // --------------------------------------------------

//   useEffect(() => {
//     void fetchBookingsList()
//     void fetchServiceCategories()
//   }, [fetchBookingsList, fetchServiceCategories])

//   // --------------------------------------------------
//   // Refresh
//   // --------------------------------------------------

//   const handleRefresh = useCallback(() => {
//     void fetchBookingsList(appliedSearch)
//     void fetchServiceCategories()
//   }, [fetchBookingsList, fetchServiceCategories, appliedSearch])

//   // --------------------------------------------------
//   // Date validation
//   // --------------------------------------------------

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

//   // --------------------------------------------------
//   // Apply filters
//   // --------------------------------------------------

//   const applyFilters = () => {
//     if (dateError || (date && !isValidCalendarDate(date))) {
//       if (!dateError) {
//         setDateError('Enter a valid calendar date.')
//       }
//       return
//     }

//     const normalizedSearch = search.trim()

//     setAppliedSearch(normalizedSearch)
//     setAppliedStatus(status)
//     setAppliedService(service)
//     setAppliedDate(date)

//     void fetchBookingsList(normalizedSearch)
//   }

//   // --------------------------------------------------
//   // Search and filter bookings
//   // --------------------------------------------------

//   const filteredBookings = useMemo(() => {
//     const normalizedSearch = appliedSearch.trim().toLowerCase()

//     return bookings.filter((booking) => {
//       const matchesSearch =
//         !normalizedSearch ||
//         booking.id.toLowerCase().includes(normalizedSearch) ||
//         booking.customerName.toLowerCase().includes(normalizedSearch)

//       const matchesStatus = appliedStatus === 'All' || booking.status === appliedStatus

//       const matchesService = matchesBookingService(booking.categoryId, appliedService)

//       const matchesDate = matchesBookingDate(booking.bookingDate, appliedDate)

//       return matchesSearch && matchesStatus && matchesService && matchesDate
//     })
//   }, [bookings, appliedSearch, appliedStatus, appliedService, appliedDate])

//   // --------------------------------------------------
//   // Active filter count
//   // --------------------------------------------------

//   const activeFilterCount = [
//     appliedStatus !== 'All',
//     appliedService !== 'All',
//     Boolean(appliedDate),
//     Boolean(appliedSearch),
//   ].filter(Boolean).length

//   // --------------------------------------------------
//   // Clear filters
//   // --------------------------------------------------

//   const handleClearFilters = () => {
//     setSearch('')
//     setStatus('All')
//     setService('All')
//     setDate('')
//     setDateError(null)

//     setAppliedSearch('')
//     setAppliedStatus('All')
//     setAppliedService('All')
//     setAppliedDate('')

//     void fetchBookingsList('')
//   }

//   // --------------------------------------------------
//   // Page UI
//   // --------------------------------------------------

//   return (
//     <div className="bookings-page min-h-full space-y-6 bg-[#f7f6ff] p-4 text-gray-800 md:p-6">
//       {/* Page Heading */}

//       <div className="flex items-center justify-between">
//         <div className="flex items-center gap-3">
//           <div className="rounded-xl bg-primary-soft p-3">
//             <span className="text-2xl text-primary">📅</span>
//           </div>

//           <div>
//             <h1 className="text-2xl font-bold text-gray-800">Booking Management</h1>

//             <p className="mt-1 text-sm text-gray-500">View and manage all customer bookings</p>
//           </div>
//         </div>

//         {/* Refresh Button */}

//         <button
//           type="button"
//           onClick={handleRefresh}
//           disabled={loading}
//           className="btn-primary flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold shadow-sm disabled:opacity-50"
//         >
//           <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
//           Refresh
//         </button>
//       </div>

//       {/* Error Message */}

//       {error && (
//         <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
//           <AlertCircle size={18} className="shrink-0" />

//           <span>{error}</span>

//           <button
//             type="button"
//             onClick={() => void fetchBookingsList(appliedSearch)}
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
//           <RefreshCw size={24} className="mx-auto mb-2 animate-spin text-primary" />

//           <p className="text-sm font-medium">Loading live bookings from server...</p>
//         </div>
//       ) : (
//         <BookingTable
//           bookings={filteredBookings}
//           onView={(booking) => navigate(`/bookings/${booking.id}`)}
//         />
//       )}

//       {/* Active filter information */}

//       {activeFilterCount > 0 && (
//         <div className="flex items-center justify-between text-sm text-gray-500">
//           <span>
//             {activeFilterCount} active filter
//             {activeFilterCount !== 1 ? 's' : ''}
//           </span>

//           <button
//             type="button"
//             onClick={handleClearFilters}
//             className="font-semibold text-primary hover:underline"
//           >
//             Clear all filters
//           </button>
//         </div>
//       )}

//       {/* Dark Theme Styles */}

//       <style>
//         {`
//           .dark .bookings-page {
//             background: #111827 !important;
//             color: #f9fafb !important;
//           }

//           .dark .bookings-page .bg-white {
//             background-color: #1f2937 !important;
//           }

//           .dark .bookings-page .bg-\\[\\#f7f6ff\\] {
//             background-color: #111827 !important;
//           }

//           .dark .bookings-page .text-gray-800,
//           .dark .bookings-page .text-gray-700 {
//             color: #f3f4f6 !important;
//           }

//           .dark .bookings-page .text-gray-600,
//           .dark .bookings-page .text-gray-500 {
//             color: #d1d5db !important;
//           }

//           .dark .bookings-page .border-gray-100,
//           .dark .bookings-page .border-gray-200,
//           .dark .bookings-page .border-\\[\\#eeeafa\\] {
//             border-color: #374151 !important;
//           }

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

//           .dark .bookings-page input,
//           .dark .bookings-page select,
//           .dark .bookings-page textarea {
//             background-color: #1f2937 !important;
//             color: #f9fafb !important;
//             border-color: #4b5563 !important;
//           }

//           .bookings-page input:focus,
//           .bookings-page select:focus,
//           .bookings-page textarea:focus,
//           .dark .bookings-page input:focus,
//           .dark .bookings-page select:focus,
//           .dark .bookings-page textarea:focus {
//             border-color: var(--primary-color) !important;
//             box-shadow: 0 0 0 4px var(--primary-color-soft) !important;
//             outline: none !important;
//           }

//           .dark .bookings-page input::placeholder,
//           .dark .bookings-page textarea::placeholder {
//             color: #9ca3af !important;
//           }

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

import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertCircle, CalendarDays, RefreshCw } from 'lucide-react'

import BookingStats from '../../components/bookings/BookingStats'
import BookingFilters from '../../components/bookings/BookingFilters'
import BookingTable from '../../components/bookings/BookingTable'

import { getBookings } from '../../services/bookingService'
import { fetchCategories } from '../../services/categoryService'

import type { Booking } from '../../types/booking.types'
import type { ServiceCategory } from '../../types/category.types'

import { isValidCalendarDate } from '../../utils/calendarDate'
import { matchesBookingDate, matchesBookingService } from '../../utils/bookingFilters'

const BOOKING_PAGE_SIZE = 100

export function Bookings() {
  const navigate = useNavigate()

  // --------------------------------------------------
  // Booking data
  // --------------------------------------------------

  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // --------------------------------------------------
  // Service categories
  // --------------------------------------------------

  const [serviceCategories, setServiceCategories] = useState<ServiceCategory[]>([])
  const [servicesLoading, setServicesLoading] = useState(true)
  const [servicesError, setServicesError] = useState<string | null>(null)

  // --------------------------------------------------
  // Filter input state
  // --------------------------------------------------

  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')
  const [service, setService] = useState('All')
  const [date, setDate] = useState('')
  const [dateError, setDateError] = useState<string | null>(null)

  // --------------------------------------------------
  // Applied filter state
  // --------------------------------------------------

  const [appliedSearch, setAppliedSearch] = useState('')
  const [appliedStatus, setAppliedStatus] = useState('All')
  const [appliedService, setAppliedService] = useState('All')
  const [appliedDate, setAppliedDate] = useState('')

  // --------------------------------------------------
  // Booking request
  // --------------------------------------------------

  const fetchBookingsList = useCallback(
    async (query = appliedSearch) => {
      setLoading(true)
      setError(null)

      try {
        const response = await getBookings({
          page: 0,
          size: BOOKING_PAGE_SIZE,
          q: query.trim() || undefined,
        })

        setBookings(response.bookings)
      } catch (err: unknown) {
        const message =
          err && typeof err === 'object' && 'message' in err
            ? String((err as { message: unknown }).message)
            : 'Failed to load bookings. Please try again.'

        setError(message)
      } finally {
        setLoading(false)
      }
    },
    [appliedSearch],
  )

  // --------------------------------------------------
  // Fetch active service categories
  // --------------------------------------------------

  const fetchServiceCategories = useCallback(async () => {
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
  }, [])

  // --------------------------------------------------
  // Initial loading
  // --------------------------------------------------

  useEffect(() => {
    void fetchBookingsList()
    void fetchServiceCategories()
  }, [fetchBookingsList, fetchServiceCategories])

  // --------------------------------------------------
  // Date validation
  // --------------------------------------------------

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

  // --------------------------------------------------
  // Apply filters
  // --------------------------------------------------

  const applyFilters = () => {
    if (dateError || (date && !isValidCalendarDate(date))) {
      if (!dateError) {
        setDateError('Enter a valid calendar date.')
      }

      return
    }

    const normalizedSearch = search.trim()

    setAppliedSearch(normalizedSearch)
    setAppliedStatus(status)
    setAppliedService(service)
    setAppliedDate(date)

    // Search is sent to the existing backend list endpoint.
    // Status, category and scheduled date remain locally filtered
    // because their exact backend query semantics are not confirmed.
    if (normalizedSearch !== appliedSearch) {
      void fetchBookingsList(normalizedSearch)
    }
  }

  // --------------------------------------------------
  // Reset filters
  // --------------------------------------------------

  const resetFilters = () => {
    setSearch('')
    setStatus('All')
    setService('All')
    setDate('')
    setDateError(null)

    setAppliedSearch('')
    setAppliedStatus('All')
    setAppliedService('All')
    setAppliedDate('')

    void fetchBookingsList('')
  }

  // --------------------------------------------------
  // Refresh
  // --------------------------------------------------

  const handleRefresh = () => {
    void fetchBookingsList(appliedSearch)
    void fetchServiceCategories()
  }

  // --------------------------------------------------
  // Filter loaded bookings
  // --------------------------------------------------

  const filteredBookings = useMemo(() => {
    const normalizedSearch = appliedSearch.trim().toLowerCase()

    return bookings.filter((booking) => {
      const matchesSearch =
        !normalizedSearch ||
        booking.id.toLowerCase().includes(normalizedSearch) ||
        booking.customerName.toLowerCase().includes(normalizedSearch) ||
        booking.helperName.toLowerCase().includes(normalizedSearch)

      const matchesStatus = appliedStatus === 'All' || booking.status === appliedStatus

      const matchesService = matchesBookingService(booking.categoryId, appliedService)

      const matchesDate = matchesBookingDate(booking.bookingDate, appliedDate)

      return matchesSearch && matchesStatus && matchesService && matchesDate
    })
  }, [bookings, appliedSearch, appliedStatus, appliedService, appliedDate])

  // --------------------------------------------------
  // Active filter count
  // --------------------------------------------------

  const activeFilterCount = [
    appliedStatus !== 'All',
    appliedService !== 'All',
    Boolean(appliedDate),
    Boolean(appliedSearch),
  ].filter(Boolean).length

  // --------------------------------------------------
  // Page UI
  // --------------------------------------------------

  return (
    // <div className="bookings-page min-h-full space-y-6 bg-gray-50 p-4 text-gray-800 dark:bg-gray-900 dark:text-gray-100 md:p-6">
    <div className="bookings-page admin-page-background min-h-full space-y-6 bg-gray-50 p-4 text-gray-800 dark:bg-gray-900 dark:text-gray-100 md:p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
            <CalendarDays size={25} />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-2xl">
              Booking Management
            </h1>

            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              View and manage all customer bookings.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={loading}
          className="btn-primary inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold shadow-sm transition disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {/* --------------------------------------------- */}
      {/* Error message */}
      {/* --------------------------------------------- */}

      {error && (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300 sm:flex-row sm:items-center"
        >
          <div className="flex min-w-0 flex-1 items-start gap-2">
            <AlertCircle size={19} className="mt-0.5 shrink-0" />

            <span className="break-words">{error}</span>
          </div>

          <button
            type="button"
            onClick={() => void fetchBookingsList(appliedSearch)}
            disabled={loading}
            className="self-start font-semibold underline underline-offset-2 hover:no-underline disabled:opacity-50 sm:self-center"
          >
            Retry
          </button>
        </div>
      )}

      {/* --------------------------------------------- */}
      {/* Statistics */}
      {/* --------------------------------------------- */}

      <section aria-label="Booking statistics">
        <BookingStats bookings={bookings} />
      </section>

      {/* --------------------------------------------- */}
      {/* Filters */}
      {/* --------------------------------------------- */}

      <section aria-label="Booking filters">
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

        {/* Filter information */}

        <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          {/* <p className="text-xs text-gray-500 dark:text-gray-400">
            {activeFilterCount > 0
              ? `${activeFilterCount} active filter${activeFilterCount > 1 ? 's' : ''}`
              : 'Showing all available bookings'}
          </p> */}
          {activeFilterCount > 0 && (
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {`${activeFilterCount} active filter${activeFilterCount > 1 ? 's' : ''}`}
            </p>
          )}

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={resetFilters}
              className="self-start text-xs font-semibold text-primary underline underline-offset-2 hover:no-underline"
            >
              Clear all filters
            </button>
          )}
        </div>
      </section>

      {/* --------------------------------------------- */}
      {/* Booking results */}
      {/* --------------------------------------------- */}

      <section aria-label="Booking results">
        {loading ? (
          <div className="rounded-xl border border-gray-200 bg-white p-12 text-center shadow-sm dark:border-gray-700 dark:bg-gray-800">
            <RefreshCw size={27} className="mx-auto mb-3 animate-spin text-primary" />

            <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">
              Loading bookings...
            </p>

            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Please wait while we retrieve booking information.
            </p>
          </div>
        ) : error ? (
          <div className="rounded-xl border border-gray-200 bg-white p-10 text-center shadow-sm dark:border-gray-700 dark:bg-gray-800">
            <AlertCircle size={30} className="mx-auto mb-3 text-red-500" />

            <h3 className="text-sm font-semibold text-gray-800 dark:text-white">
              Unable to load bookings
            </h3>

            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Please retry to retrieve the latest booking information.
            </p>

            <button
              type="button"
              onClick={() => void fetchBookingsList(appliedSearch)}
              className="btn-primary mt-4 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold"
            >
              <RefreshCw size={14} />
              Try again
            </button>
          </div>
        ) : (
          <BookingTable
            bookings={filteredBookings}
            onView={(booking) => {
              navigate(`/bookings/${booking.id}`)
            }}
          />
        )}
      </section>

      {/* --------------------------------------------- */}
      {/* Theme styles */}
      {/* --------------------------------------------- */}

      <style>{`
        .bookings-page {
          color: var(--text-primary, inherit);
        }

        .bookings-page input,
        .bookings-page select,
        .bookings-page textarea {
          transition:
            border-color 150ms ease,
            box-shadow 150ms ease,
            background-color 150ms ease;
        }

        .bookings-page input:focus,
        .bookings-page select:focus,
        .bookings-page textarea:focus {
          border-color: var(--primary-color, var(--color-primary, #2563eb));
          box-shadow: 0 0 0 3px var(--primary-color-soft, rgba(37, 99, 235, 0.12));
          outline: none;
        }

        .bookings-page button:focus-visible {
          outline: 2px solid var(--primary-color, var(--color-primary, #2563eb));
          outline-offset: 3px;
        }

        .dark .bookings-page input::placeholder,
        .dark .bookings-page textarea::placeholder {
          color: #9ca3af;
        }

        .bookings-page .text-primary {
          color: var(--primary-color, var(--color-primary, #2563eb));
        }

        .bookings-page .bg-primary-soft {
          background-color: var(--primary-color-soft, rgba(37, 99, 235, 0.10));
        }
      `}</style>
    </div>
  )
}

export default Bookings
