// import { Search, Filter } from 'lucide-react'

// import type { KycFiltersProps } from './kyc.types'

// export default function KycFilters({
//   search,
//   status,
//   onSearchChange,
//   onStatusChange,
// }: KycFiltersProps) {
//   return (
//     <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800 md:flex-row">
//       <div className="relative flex-1">
//         <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

//         <input
//           type="text"
//           placeholder="Search helper name, email..."
//           value={search}
//           onChange={(e) => onSearchChange(e.target.value)}
//           className="w-full rounded-lg border border-gray-300 bg-transparent py-2.5 pl-10 pr-4 text-sm text-gray-900 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] focus:outline-none dark:border-gray-600 dark:text-white"
//         />
//       </div>

//       <div className="relative md:w-56">
//         <Filter size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

//         <select
//           value={status}
//           onChange={(e) => onStatusChange(e.target.value)}
//           className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] focus:outline-none  dark:border-gray-600 dark:bg-gray-800 dark:text-white"
//         >
//           // <option value="ALL">All Status</option>
//           // <option value="PENDING">Pending</option>
//           // <option value="APPROVED">Approved</option>
//           // <option value="REJECTED">Rejected</option>
//           <option value="DRAFT">Draft</option>
//           <option value="SUBMITTED">Submitted</option>
//           <option value="IN_REVIEW">In Review</option>
//           <option value="APPROVED">Approved</option>
//           <option value="REJECTED">Rejected</option>
//         </select>
//       </div>
//     </div>
//   )
// }

// import { Search, Filter, ChevronDown, X } from 'lucide-react'

// import type { KycFiltersProps } from './kyc.types'

// export default function KycFilters({
//   search,
//   status,
//   onSearchChange,
//   onStatusChange,
// }: KycFiltersProps) {
//   return (
//     <div className="flex flex-col gap-3 md:flex-row md:items-center">

//       {/* Search Input */}
//       <div className="relative min-w-0 flex-1">
//         <Search
//           size={19}
//           className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
//         />

//         <input
//           type="text"
//           placeholder="Search helper name, ID or email..."
//           value={search}
//           onChange={(e) => onSearchChange(e.target.value)}
//           className="
//             h-12 w-full rounded-xl
//             border border-slate-200
//             bg-slate-50
//             pl-11 pr-11
//             text-sm text-slate-900
//             placeholder:text-slate-400
//             outline-none
//             transition-colors duration-200
//             focus:border-[var(--primary-color)]
//             focus:ring-2
//             focus:ring-[var(--primary-color-soft)]
//             dark:border-slate-700
//             dark:bg-slate-800
//             dark:text-white
//             dark:placeholder:text-slate-500
//           "
//         />

//         {search && (
//           <button
//             type="button"
//             onClick={() => onSearchChange('')}
//             aria-label="Clear search"
//             className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-200 hover:text-slate-700 dark:hover:bg-slate-700 dark:hover:text-white"
//           >
//             <X size={16} />
//           </button>
//         )}
//       </div>

//       {/* Status Filter */}
//       <div className="relative w-full md:w-56 md:shrink-0">
//         <Filter
//           size={17}
//           className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
//         />

//         <select
//           value={status}
//           onChange={(e) => onStatusChange(e.target.value)}
//           className="
//             h-12 w-full appearance-none rounded-xl
//             border border-slate-200
//             bg-slate-50
//             pl-11 pr-10
//             text-sm font-medium text-slate-700
//             outline-none
//             transition-colors duration-200
//             focus:border-[var(--primary-color)]
//             focus:ring-2
//             focus:ring-[var(--primary-color-soft)]
//             dark:border-slate-700
//             dark:bg-slate-800
//             dark:text-slate-200
//           "
//         >
//           <option value="ALL">All Status</option>
//           <option value="DRAFT">Draft</option>
//           <option value="SUBMITTED">Submitted</option>
//           <option value="IN_REVIEW">In Review</option>
//           <option value="APPROVED">Approved</option>
//           <option value="REJECTED">Rejected</option>
//         </select>

//         <ChevronDown
//           size={17}
//           className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
//         />
//       </div>
//     </div>
//   )
// }

import { Search, Filter, ChevronDown, X } from 'lucide-react'

import type { KycFiltersProps } from './kyc.types'

export default function KycFilters({
  search,
  status,
  onSearchChange,
  onStatusChange,
}: KycFiltersProps) {
  return (
    <div className="flex w-full flex-col gap-3 md:flex-row md:items-center">
      {/* Search Input */}
      <div className="relative min-w-0 flex-1">
        <Search
          size={18}
          strokeWidth={2}
          className="
            pointer-events-none absolute left-3.5 top-1/2
            -translate-y-1/2 text-slate-400
          "
        />

        <input
          type="text"
          placeholder="Search helper name, phone, email..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search KYC applications"
          className="
            h-11 w-full rounded-xl
            border border-slate-200
            bg-slate-50 pl-10 pr-10
            text-sm text-slate-800
            placeholder:text-slate-400
            outline-none transition-all duration-200

            hover:border-[var(--primary-color)]

            focus:border-[var(--primary-color)]
            focus:ring-2
            focus:ring-[var(--primary-color-soft)]

            dark:border-slate-700
            dark:bg-slate-800
            dark:text-slate-100
            dark:placeholder:text-slate-500

            dark:hover:border-[var(--primary-color)]
            dark:focus:border-[var(--primary-color)]
            dark:focus:ring-[var(--primary-color-soft)]
          "
        />

        {/* Clear Search */}
        {search && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
            className="
              absolute right-3 top-1/2
              -translate-y-1/2 rounded-lg p-1
              text-slate-400 transition-colors
              hover:bg-slate-200 hover:text-slate-700
              dark:hover:bg-slate-700
              dark:hover:text-white
            "
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Status Filter */}
      <div className="relative w-full md:w-52 md:shrink-0">
        <Filter
          size={16}
          strokeWidth={2}
          className="
            pointer-events-none absolute left-3.5 top-1/2
            -translate-y-1/2 text-slate-400
          "
        />

        <select
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          aria-label="Filter by KYC status"
          className="
            h-11 w-full appearance-none rounded-xl
            border border-slate-200
            bg-slate-50 pl-10 pr-10
            text-sm font-medium text-slate-700
            outline-none transition-all duration-200

            hover:border-[var(--primary-color)]

            focus:border-[var(--primary-color)]
            focus:ring-2
            focus:ring-[var(--primary-color-soft)]

            dark:border-slate-700
            dark:bg-slate-800
            dark:text-slate-200

            dark:hover:border-[var(--primary-color)]
            dark:focus:border-[var(--primary-color)]
            dark:focus:ring-[var(--primary-color-soft)]
          "
        >
          <option value="ALL">All Status</option>
          <option value="DRAFT">Draft</option>
          <option value="SUBMITTED">Submitted</option>
          <option value="IN_REVIEW">In Review</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
        </select>

        <ChevronDown
          size={16}
          className="
            pointer-events-none absolute right-3.5 top-1/2
            -translate-y-1/2 text-slate-400
          "
        />
      </div>
    </div>
  )
}
