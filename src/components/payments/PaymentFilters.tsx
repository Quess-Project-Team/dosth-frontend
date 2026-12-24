// import { Search, CalendarDays } from 'lucide-react'

// interface Props {
//   dateRange: string
//   setDateRange: (value: string) => void
//   status: string
//   setStatus: (value: string) => void
//   method: string
//   setMethod: (value: string) => void
//   search: string
//   setSearch: (value: string) => void
// }

// const PaymentFilters = ({
//   dateRange,
//   setDateRange,
//   status,
//   setStatus,
//   method,
//   setMethod,
//   search,
//   setSearch,
// }: Props) => {
//   return (
//     <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
//       {/* Date Range Filter */}
//       <div className="relative">
//         <CalendarDays size={18} className="absolute left-3 top-3 text-gray-500" />

//         <select
//           value={dateRange}
//           onChange={(e) => setDateRange(e.target.value)}
//           // className="w-full rounded-lg border border-gray-200 bg-white py-3 pl-10 pr-3 outline-none focus:ring-2 focus:ring-blue-500"
//           className="w-full rounded-lg border border-gray-200 bg-white py-3 pl-10 pr-3 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
//         >
//           <option value="all">All Dates</option>
//           <option value="30">Last 30 Days</option>
//           <option value="7">Last 7 Days</option>
//           <option value="today">Today</option>
//         </select>
//       </div>

//       {/* Payment Status Filter */}
//       <select
//         value={status}
//         onChange={(e) => setStatus(e.target.value)}
//         // className="rounded-lg border border-gray-200 bg-white px-3 py-3 outline-none focus:ring-2 focus:ring-blue-500"
//         className="rounded-lg border border-gray-200 bg-white px-3 py-3 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
//       >
//         <option value="All">All Payment Status</option>
//         <option value="Success">Success</option>
//         <option value="Pending">Pending</option>
//         <option value="Failed">Failed</option>
//       </select>

//       {/* Payment Method Filter */}
//       <select
//         value={method}
//         onChange={(e) => setMethod(e.target.value)}
//         className="rounded-lg border border-gray-200 bg-white px-3 py-3 outline-none focus:ring-2 focus:ring-blue-500"
//       >
//         <option value="All">All Payment Methods</option>
//         <option value="UPI">UPI</option>
//         <option value="Card">Card</option>
//         <option value="Net Banking">Net Banking</option>
//         <option value="Wallet">Wallet</option>
//       </select>

//       {/* Search Filter */}
//       <div className="relative">
//         <Search size={19} className="absolute left-3 top-3 text-gray-400" />

//         <input
//           type="text"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           placeholder="Search Booking ID, Customer..."
//           // className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-3 outline-none focus:ring-2 focus:ring-blue-500"
//           className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-3 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
//         />
//       </div>
//     </div>
//   )
// }

// export default PaymentFilters

import { Search, CalendarDays, ChevronDown } from 'lucide-react'

interface Props {
  dateRange: string
  setDateRange: (value: string) => void
  status: string
  setStatus: (value: string) => void
  method: string
  setMethod: (value: string) => void
  search: string
  setSearch: (value: string) => void
}

const selectClass = `
  h-11 w-full appearance-none rounded-xl
  border border-[#DCE5F2] bg-white
  px-4 pr-10 text-sm font-medium text-[#263653]
  shadow-sm outline-none transition-all duration-200
  hover:border-[var(--primary-color)]
  focus:border-[var(--primary-color)]
  focus:ring-4 focus:ring-[var(--primary-color-soft)]
  dark:border-[#34445E] dark:bg-[#202D43]
  dark:text-[#E4EAF5]
  dark:hover:border-[var(--primary-color)]
`

const PaymentFilters = ({
  dateRange,
  setDateRange,
  status,
  setStatus,
  method,
  setMethod,
  search,
  setSearch,
}: Props) => {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {/* Date Range Filter */}
      <div className="relative">
        <CalendarDays
          size={17}
          className="pointer-events-none absolute left-3.5 top-1/2 z-10 -translate-y-1/2 text-[#718097] dark:text-[#AAB8CC]"
        />

        <select
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
          aria-label="Filter by payment date"
          className={`${selectClass} pl-10`}
        >
          <option value="all">All Dates</option>
          <option value="30">Last 30 Days</option>
          <option value="7">Last 7 Days</option>
          <option value="today">Today</option>
        </select>

        <ChevronDown
          size={16}
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#718097] dark:text-[#AAB8CC]"
        />
      </div>

      {/* Payment Status Filter */}
      <div className="relative">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          aria-label="Filter by payment status"
          className={selectClass}
        >
          <option value="All">All Payment Status</option>
          <option value="Success">Success</option>
          <option value="Pending">Pending</option>
          <option value="Failed">Failed</option>
        </select>

        <ChevronDown
          size={16}
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#718097] dark:text-[#AAB8CC]"
        />
      </div>

      {/* Payment Method Filter */}
      <div className="relative">
        <select
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          aria-label="Filter by payment method"
          className={selectClass}
        >
          <option value="All">All Payment Methods</option>
          <option value="UPI">UPI</option>
          <option value="Card">Card</option>
          <option value="Net Banking">Net Banking</option>
          <option value="Wallet">Wallet</option>
        </select>

        <ChevronDown
          size={16}
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#718097] dark:text-[#AAB8CC]"
        />
      </div>

      {/* Search Filter */}
      <div className="relative">
        <Search
          size={18}
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8291A8] dark:text-[#AAB8CC]"
        />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search Booking ID, Customer..."
          aria-label="Search payments"
          className="
            h-11 w-full rounded-xl
            border border-[#DCE5F2] bg-white
            py-2.5 pl-10 pr-4 text-sm
            text-[#263653] placeholder:text-[#8291A8]
            shadow-sm outline-none transition-all duration-200
            hover:border-[var(--primary-color)]
            focus:border-[var(--primary-color)]
            focus:ring-4 focus:ring-[var(--primary-color-soft)]
            dark:border-[#34445E] dark:bg-[#202D43]
            dark:text-[#E4EAF5] dark:placeholder:text-[#899AB2]
            dark:hover:border-[var(--primary-color)]
          "
        />
      </div>
    </div>
  )
}

export default PaymentFilters
