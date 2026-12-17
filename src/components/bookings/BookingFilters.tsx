import { Search, SlidersHorizontal } from 'lucide-react'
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
  return (
    <div className="bg-white p-4 rounded-xl border border-[#eeeafa] shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr_1fr_auto] gap-3">
        {/* Search */}
        <div className="relative">
          <Search size={19} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

          <input
            type="text"
            placeholder="Search by Booking ID or Customer Name..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}

            // className="w-full border border-gray-200 rounded-lg pl-10 pr-3 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-400"
            className="w-full border border-gray-200 rounded-lg pl-10 pr-3 py-3 text-sm outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
          />
        </div>

        {/* Status */}
        <select
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          // className="border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-200"
          className="border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
          <option value="Completed">Completed</option>
        </select>

        {/* Service */}
        <div>
          <select
            value={service}
            onChange={(e) => onServiceChange(e.target.value)}
            aria-label="Filter by service"
            // className="w-full border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-200"
            className="w-full border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
          >
            <option value="All">All Services</option>
            {serviceCategories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          {servicesLoading && <p className="mt-1 text-xs text-gray-500">Loading services…</p>}
          {!servicesLoading && !servicesError && serviceCategories.length === 0 && (
            <p className="mt-1 text-xs text-gray-500">No active services are configured.</p>
          )}
          {servicesError && (
            <p role="alert" className="mt-1 text-xs text-red-600">
              Could not load services. {servicesError}{' '}
              <button type="button" onClick={onRetryServices} className="font-semibold underline">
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
            onChange={(e) =>
              onDateChange(e.target.value, e.target.validity.badInput || !e.target.validity.valid)
            }
            aria-label="Filter by booking date"
            aria-invalid={Boolean(dateError)}
            aria-describedby={dateError ? 'booking-date-error' : undefined}
            // className="w-full border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-200"
            className="w-full border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
          />
          {dateError && (
            <p id="booking-date-error" role="alert" className="mt-1 text-xs text-red-600">
              {dateError}
            </p>
          )}
        </div>

        {/* Apply Filters */}
        <button
          type="button"
          onClick={onApplyFilters}
          className="btn-primary rounded-lg px-5 py-3 flex items-center justify-center gap-2 text-sm font-medium cursor-pointer focus:outline-none focus:ring-4 focus:ring-[var(--primary-color-soft)]"
        >
          <SlidersHorizontal size={17} />
          Filter
        </button>
      </div>
    </div>
  )
}

export default BookingFilters
