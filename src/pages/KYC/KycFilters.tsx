import { Search, Filter } from 'lucide-react'

import type { KycFiltersProps } from './kyc.types'

export default function KycFilters({
  search,
  status,
  onSearchChange,
  onStatusChange,
}: KycFiltersProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800 md:flex-row">
      <div className="relative flex-1">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

        <input
          type="text"
          placeholder="Search helper name, email..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-transparent py-2.5 pl-10 pr-4 text-sm text-gray-900 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] focus:outline-none dark:border-gray-600 dark:text-white"
        />
      </div>

      <div className="relative md:w-56">
        <Filter size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

        <select
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] focus:outline-none  dark:border-gray-600 dark:bg-gray-800 dark:text-white"
        >
          // <option value="ALL">All Status</option>
          // <option value="PENDING">Pending</option>
          // <option value="APPROVED">Approved</option>
          // <option value="REJECTED">Rejected</option>
          <option value="DRAFT">Draft</option>
          <option value="SUBMITTED">Submitted</option>
          <option value="IN_REVIEW">In Review</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
        </select>
      </div>
    </div>
  )
}
