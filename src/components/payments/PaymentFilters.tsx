// import { Search, CalendarDays } from 'lucide-react'
// import type { PaymentStatus, PaymentMethod } from '../../types/payment.types'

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
//     <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
//       <div className="relative">
//         <CalendarDays size={18} className="absolute left-3 top-3 text-gray-500" />

//         <select
//           value={dateRange}
//           onChange={(e) => setDateRange(e.target.value)}
//           className="w-full border border-gray-200 rounded-lg py-3 pl-10 pr-3 bg-white outline-none focus:ring-2 focus:ring-blue-500"
//         >
//           <option value="all">All Dates</option>
//           <option value="30">Last 30 Days</option>
//           <option value="7">Last 7 Days</option>
//           <option value="today">Today</option>
//         </select>
//       </div>

//       <select
//         value={status}
//         onChange={(e) => setStatus(e.target.value)}
//         className="border border-gray-200 rounded-lg px-3 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-500"
//       >
//         <option value="All">All Payment Status</option>
//         <option value="Success">Success</option>
//         <option value="Pending">Pending</option>
//         <option value="Failed">Failed</option>
//       </select>

//       <select
//         value={method}
//         onChange={(e) => setMethod(e.target.value)}
//         className="border border-gray-200 rounded-lg px-3 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-500"
//       >
//         <option value="All">All Payment Methods</option>
//         <option value="UPI">UPI</option>
//         <option value="Card">Card</option>
//         <option value="Net Banking">Net Banking</option>
//         <option value="Wallet">Wallet</option>
//       </select>

//       <div className="relative">
//         <Search size={19} className="absolute left-3 top-3 text-gray-400" />

//         <input
//           type="text"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           placeholder="Search Booking ID, Customer..."
//           className="w-full border border-gray-200 rounded-lg py-3 pl-10 pr-3 outline-none focus:ring-2 focus:ring-blue-500"
//         />
//       </div>
//     </div>
//   )
// }

// export default PaymentFilters

import { Search, CalendarDays } from 'lucide-react'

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
        <CalendarDays size={18} className="absolute left-3 top-3 text-gray-500" />

        <select
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
          // className="w-full rounded-lg border border-gray-200 bg-white py-3 pl-10 pr-3 outline-none focus:ring-2 focus:ring-blue-500"
          className="w-full rounded-lg border border-gray-200 bg-white py-3 pl-10 pr-3 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
        >
          <option value="all">All Dates</option>
          <option value="30">Last 30 Days</option>
          <option value="7">Last 7 Days</option>
          <option value="today">Today</option>
        </select>
      </div>

      {/* Payment Status Filter */}
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        // className="rounded-lg border border-gray-200 bg-white px-3 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        className="rounded-lg border border-gray-200 bg-white px-3 py-3 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
      >
        <option value="All">All Payment Status</option>
        <option value="Success">Success</option>
        <option value="Pending">Pending</option>
        <option value="Failed">Failed</option>
      </select>

      {/* Payment Method Filter */}
      <select
        value={method}
        onChange={(e) => setMethod(e.target.value)}
        className="rounded-lg border border-gray-200 bg-white px-3 py-3 outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="All">All Payment Methods</option>
        <option value="UPI">UPI</option>
        <option value="Card">Card</option>
        <option value="Net Banking">Net Banking</option>
        <option value="Wallet">Wallet</option>
      </select>

      {/* Search Filter */}
      <div className="relative">
        <Search size={19} className="absolute left-3 top-3 text-gray-400" />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search Booking ID, Customer..."
          // className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-3 outline-none focus:ring-2 focus:ring-blue-500"
          className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-3 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
        />
      </div>
    </div>
  )
}

export default PaymentFilters
