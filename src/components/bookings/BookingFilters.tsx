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
//     <div className="bg-white p-4 rounded-xl border border-[#eeeafa] shadow-sm">
//       <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr_1fr_auto] gap-3">
//         {/* Search */}
//         <div className="relative">
//           <Search size={19} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

//           <input
//             type="text"
//             placeholder="Search by Booking ID or Customer Name..."
//             value={search}
//             onChange={(e) => onSearchChange(e.target.value)}

//             // className="w-full border border-gray-200 rounded-lg pl-10 pr-3 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-400"
//             className="w-full border border-gray-200 rounded-lg pl-10 pr-3 py-3 text-sm outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
//           />
//         </div>

//         {/* Status */}
//         <select
//           value={status}
//           onChange={(e) => onStatusChange(e.target.value)}
//           // className="border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-200"
//           className="border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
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
//             // className="w-full border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-200"
//             className="w-full border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
//           >
//             <option value="All">All Services</option>
//             {serviceCategories.map((category) => (
//               <option key={category.id} value={category.id}>
//                 {category.name}
//               </option>
//             ))}
//           </select>
//           {servicesLoading && <p className="mt-1 text-xs text-gray-500">Loading services…</p>}
//           {!servicesLoading && !servicesError && serviceCategories.length === 0 && (
//             <p className="mt-1 text-xs text-gray-500">No active services are configured.</p>
//           )}
//           {servicesError && (
//             <p role="alert" className="mt-1 text-xs text-red-600">
//               Could not load services. {servicesError}{' '}
//               <button type="button" onClick={onRetryServices} className="font-semibold underline">
//                 Retry
//               </button>
//             </p>
//           )}
//         </div>

//         {/* Date */}
//         <div>
//           <input
//             type="date"
//             value={date}
//             onChange={(e) =>
//               onDateChange(e.target.value, e.target.validity.badInput || !e.target.validity.valid)
//             }
//             aria-label="Filter by booking date"
//             aria-invalid={Boolean(dateError)}
//             aria-describedby={dateError ? 'booking-date-error' : undefined}
//             // className="w-full border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-200"
//             className="w-full border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
//           />
//           {dateError && (
//             <p id="booking-date-error" role="alert" className="mt-1 text-xs text-red-600">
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
//           Filter
//         </button>
//       </div>
//     </div>
//   )
// }

// export default BookingFilters

import { Search, SlidersHorizontal, ChevronDown } from 'lucide-react'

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

const fieldClass = `
  h-11 w-full appearance-none rounded-xl
  border border-[#DCE5F1] bg-[#F8FAFE]
  px-4 text-sm text-[#263653]
  outline-none transition-all duration-200
  focus:border-[var(--primary-color)]
  focus:ring-4 focus:ring-[var(--primary-color-soft)]
  disabled:cursor-not-allowed disabled:opacity-60
  dark:border-[#3B4B64] dark:bg-[#1B293F]
  dark:text-[#E4EAF5]
`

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
  return (
    <div className="rounded-2xl border border-[#E2EAF5] bg-white p-4 shadow-[0_3px_12px_rgba(31,54,88,0.05)] dark:border-[#34445E] dark:bg-[#202D43] md:p-5">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr_1.1fr_auto]">
        {/* Search */}
        <div className="relative">
          <Search
            size={18}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#718097] dark:text-[#AAB8CC]"
          />

          <input
            type="text"
            placeholder="Search by Booking ID or Customer Name..."
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            aria-label="Search bookings"
            className={`${fieldClass} pl-10 pr-4`}
          />
        </div>

        {/* Status */}
        <div className="relative">
          <select
            value={status}
            onChange={(event) => onStatusChange(event.target.value)}
            aria-label="Filter by booking status"
            className={`${fieldClass} cursor-pointer pr-10`}
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
            <option value="Completed">Completed</option>
          </select>

          <ChevronDown
            size={17}
            className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
            style={{ color: 'var(--primary-color)' }}
          />
        </div>

        {/* Service */}
        <div>
          <div className="relative">
            <select
              value={service}
              onChange={(event) => onServiceChange(event.target.value)}
              aria-label="Filter by service"
              disabled={servicesLoading}
              className={`${fieldClass} cursor-pointer pr-10`}
            >
              <option value="All">All Services</option>

              {serviceCategories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>

            <ChevronDown
              size={17}
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--primary-color)' }}
            />
          </div>

          {servicesLoading && (
            <p className="mt-1.5 text-xs text-[#718097] dark:text-[#AAB8CC]">Loading services...</p>
          )}

          {!servicesLoading && !servicesError && serviceCategories.length === 0 && (
            <p className="mt-1.5 text-xs text-[#718097] dark:text-[#AAB8CC]">
              No active services are configured.
            </p>
          )}

          {servicesError && (
            <p role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
              Could not load services. {servicesError}{' '}
              <button
                type="button"
                onClick={onRetryServices}
                className="font-semibold underline underline-offset-2"
              >
                Retry
              </button>
            </p>
          )}
        </div>

        {/* Date */}
        <div>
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
            className={fieldClass}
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
          className="
            inline-flex h-11 items-center justify-center gap-2
            rounded-xl px-5 text-sm font-semibold text-white
            shadow-sm transition-all duration-200
            hover:brightness-95 active:scale-[0.98]
            disabled:cursor-not-allowed disabled:opacity-50
            focus:outline-none focus:ring-4
            focus:ring-[var(--primary-color-soft)]
          "
          style={{
            backgroundColor: 'var(--primary-color)',
          }}
        >
          <SlidersHorizontal size={17} />
          Filter
        </button>
      </div>
    </div>
  )
}

export default BookingFilters
