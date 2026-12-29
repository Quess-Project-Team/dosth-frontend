// import { Search, SlidersHorizontal } from 'lucide-react'
// import type { ServiceCategory } from '../../types/category.types'

// interface Props {
//   search: string
//   status: string
//   service: string
//   date: string
//   serviceCategories: ServiceCategory[]
//   servicesLoading: boolean
//   servicesError: string | null
//   dateError: string | null
//   onSearchChange: (value: string) => void
//   onStatusChange: (value: string) => void
//   onServiceChange: (value: string) => void
//   onDateChange: (value: string, isInvalidInput?: boolean) => void
//   onApplyFilters: () => void
//   onRetryServices: () => void
// }

// const BookingFilters = ({
//   search,
//   status,
//   service,
//   date,
//   serviceCategories,
//   servicesLoading,
//   servicesError,
//   dateError,
//   onSearchChange,
//   onStatusChange,
//   onServiceChange,
//   onDateChange,
//   onApplyFilters,
//   onRetryServices,
// }: Props) => {
//   return (
//     <div className="bg-white p-4 rounded-xl border border-[#eeeafa] shadow-sm dark:bg-slate-900 dark:border-slate-700">
//       <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr_1fr_auto] gap-3">
//         {/* Search */}
//         <div className="relative">
//           <Search
//             size={19}
//             className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//           />

//           <input
//             type="search"
//             placeholder="Search by Booking ID or Customer Name..."
//             value={search}
//             onChange={(e) => onSearchChange(e.target.value)}
//             className="w-full border border-gray-200 rounded-lg pl-10 pr-3 py-3 text-sm outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
//           />
//         </div>

//         {/* Status */}
//         <select
//           value={status}
//           onChange={(e) => onStatusChange(e.target.value)}
//           className="border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
//         >
//           <option value="All">All Status</option>
//           <option value="Pending">Pending</option>
//           <option value="Approved">Approved</option>
//           <option value="Rejected">Rejected</option>
//           <option value="Completed">Completed</option>
//         </select>

//         {/* Service */}
//         <div>
//           <select
//             value={service}
//             onChange={(e) => onServiceChange(e.target.value)}
//             aria-label="Filter by service"
//             className="w-full border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
//           >
//             <option value="All">All Services</option>
//             {serviceCategories.map((category) => (
//               <option key={category.id} value={category.id}>
//                 {category.name}
//               </option>
//             ))}
//           </select>

//           {servicesLoading && (
//             <p className="mt-1 text-xs text-gray-500">Loading services…</p>
//           )}

//           {!servicesLoading &&
//             !servicesError &&
//             serviceCategories.length === 0 && (
//               <p className="mt-1 text-xs text-gray-500">
//                 No active services are configured.
//               </p>
//             )}

//           {servicesError && (
//             <p role="alert" className="mt-1 text-xs text-red-600">
//               Could not load services. {servicesError}{' '}
//               <button
//                 type="button"
//                 onClick={onRetryServices}
//                 className="font-semibold underline"
//               >
//                 Retry
//               </button>
//             </p>
//           )}
//         </div>

//         {/* Date */}
//         <div className="min-w-0">
//           <input
//             type="date"
//             value={date}
//             onChange={(event) =>
//               onDateChange(
//                 event.target.value,
//                 event.target.validity.badInput ||
//                   !event.target.validity.valid,
//               )
//             }
//             aria-label="Filter by booking date"
//             aria-invalid={Boolean(dateError)}
//             aria-describedby={
//               dateError ? 'booking-date-error' : undefined
//             }
//             className="w-full border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
//           />

//           {dateError && (
//             <p
//               id="booking-date-error"
//               role="alert"
//               className="mt-1.5 text-xs text-red-600 dark:text-red-400"
//             >
//               {dateError}
//             </p>
//           )}
//         </div>

//         {/* Apply Filters */}
//         <button
//           type="button"
//           onClick={onApplyFilters}
//           className="btn-primary rounded-lg px-5 py-3 flex items-center justify-center gap-2 text-sm font-medium cursor-pointer focus:outline-none focus:ring-4 focus:ring-[var(--primary-color-soft)]"
//         >
//           <SlidersHorizontal size={17} />
//           Apply Filters
//         </button>
//       </div>
//     </div>
//   )
// }

// export default BookingFilters

import { Search, SlidersHorizontal, X } from 'lucide-react'
import type { ServiceCategory } from '../../types/category.types'

interface Props {
  search: string
  status: string
  service: string
  date: string
  serviceCategories: ServiceCategory[]
  servicesLoading: boolean
  servicesError: string | null
  dateError: string | null
  onSearchChange: (value: string) => void
  onStatusChange: (value: string) => void
  onServiceChange: (value: string) => void
  onDateChange: (value: string, isInvalidInput?: boolean) => void
  onApplyFilters: () => void
  onRetryServices: () => void
}

const BookingFilters = ({
  search,
  status,
  service,
  date,
  serviceCategories,
  servicesLoading,
  servicesError,
  dateError,
  onSearchChange,
  onStatusChange,
  onServiceChange,
  onDateChange,
  onApplyFilters,
  onRetryServices,
}: Props) => {
  const hasActiveFilters =
    search.trim() !== '' || status !== 'All' || service !== 'All' || date !== ''

  const handleClearFilters = () => {
    onSearchChange('')
    onStatusChange('All')
    onServiceChange('All')
    onDateChange('')
    onApplyFilters()
  }

  const inputClassName =
    'w-full min-w-0 rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm text-gray-800 outline-none transition-colors placeholder:text-gray-400 focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500'

  return (
    <div className="rounded-xl border border-[#eeeafa] bg-white p-4 shadow-sm transition-colors dark:border-slate-700 dark:bg-slate-800 sm:p-5">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        {/* <div>
          <h3 className="text-sm font-semibold text-gray-800 dark:text-white">Filter Bookings</h3>
          <p className="mt-1 text-xs text-gray-500 dark:text-slate-400">
            Search and narrow bookings by status, service, or date.
          </p>
        </div> */}

        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleClearFilters}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color-soft)] dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
          >
            <X size={14} />
            Clear filters
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-[minmax(220px,2fr)_minmax(140px,1fr)_minmax(160px,1fr)_minmax(150px,1fr)_auto]">
        {/* Search */}
        <div className="relative min-w-0">
          <Search
            size={19}
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500"
          />

          <input
            type="search"
            placeholder="Search by Booking ID or Customer Name..."
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            aria-label="Search bookings"
            className={`${inputClassName} pl-10`}
          />
        </div>

        {/* Status */}
        <select
          value={status}
          onChange={(event) => onStatusChange(event.target.value)}
          aria-label="Filter by booking status"
          className={inputClassName}
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
          <option value="Completed">Completed</option>
          <option value="Unknown">Unknown</option>
        </select>

        {/* Service */}
        <div className="min-w-0">
          <select
            value={service}
            onChange={(event) => onServiceChange(event.target.value)}
            aria-label="Filter by service"
            className={inputClassName}
            disabled={servicesLoading && serviceCategories.length === 0}
          >
            <option value="All">All Services</option>

            {serviceCategories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          {servicesLoading && (
            <p className="mt-1.5 text-xs text-gray-500 dark:text-slate-400">Loading services...</p>
          )}

          {!servicesLoading && !servicesError && serviceCategories.length === 0 && (
            <p className="mt-1.5 text-xs text-gray-500 dark:text-slate-400">
              No active services are configured.
            </p>
          )}

          {servicesError && (
            <p
              role="alert"
              className="mt-1.5 text-xs leading-relaxed text-red-600 dark:text-red-400"
            >
              Could not load services.{' '}
              <button
                type="button"
                onClick={onRetryServices}
                className="font-semibold underline underline-offset-2 hover:no-underline"
              >
                Retry
              </button>
            </p>
          )}
        </div>

        {/* Date */}
        <div className="min-w-0">
          <input
            type="date"
            value={date}
            onChange={(event) =>
              onDateChange(
                event.target.value,
                event.target.validity.badInput || !event.target.validity.valid,
              )
            }
            aria-label="Filter by booking date"
            aria-invalid={Boolean(dateError)}
            aria-describedby={dateError ? 'booking-date-error' : undefined}
            className={`${inputClassName} ${
              dateError
                ? 'border-red-400 focus:border-red-500 focus:ring-red-100 dark:border-red-500'
                : ''
            }`}
          />

          {dateError && (
            <p
              id="booking-date-error"
              role="alert"
              className="mt-1.5 text-xs text-red-600 dark:text-red-400"
            >
              {dateError}
            </p>
          )}
        </div>

        {/* Apply Filters */}
        <button
          type="button"
          onClick={onApplyFilters}
          className="btn-primary flex min-h-[46px] items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-90 focus:outline-none focus:ring-4 focus:ring-[var(--primary-color-soft)]"
        >
          <SlidersHorizontal size={17} />
          Apply Filters
        </button>
      </div>
    </div>
  )
}

export default BookingFilters
