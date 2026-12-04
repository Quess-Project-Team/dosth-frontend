import { Search, Filter } from 'lucide-react'
import type { KycStatusFilter } from './kyc.types'

interface KycFiltersProps {
  search: string
  onSearchChange: (value: string) => void
  status: KycStatusFilter
  onStatusChange: (value: KycStatusFilter) => void
}

const KycFilters = ({ search, onSearchChange, status, onStatusChange }: KycFiltersProps) => {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800 md:flex-row md:items-center md:justify-between">
      {/* Search */}
      <div className="relative w-full md:max-w-md">
        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

        <input
          type="text"
          placeholder="Search by helper name, email or phone..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-600 dark:bg-gray-900 dark:text-white dark:focus:ring-blue-900"
        />
      </div>

      {/* Status Filter */}
      <div className="flex w-full items-center gap-3 md:w-auto">
        <Filter className="h-5 w-5 text-gray-500 dark:text-gray-400" />

        <select
          value={status}
          onChange={(e) => onStatusChange(e.target.value as KycStatusFilter)}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-500 dark:border-gray-600 dark:bg-gray-900 dark:text-white md:w-48"
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>
    </div>
  )
}

export default KycFilters
