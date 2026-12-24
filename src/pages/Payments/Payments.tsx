// import { useEffect, useMemo, useState } from 'react'
// import { Download, RefreshCw, AlertCircle } from 'lucide-react'

// import PaymentStats from '../../components/payments/PaymentStats'
// import PaymentFilters from '../../components/payments/PaymentFilters'
// import PaymentTable from '../../components/payments/PaymentTable'
// import PaymentDetailsModal from '../../components/payments/PaymentDetailsModal'

// import { getPayments } from '../../services/paymentService'
// import type { Payment } from '../../types/payment.types'

// const Payments = () => {
//   const [payments, setPayments] = useState<Payment[]>([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState('')

//   const [dateRange, setDateRange] = useState('30')
//   const [status, setStatus] = useState('All')
//   const [method, setMethod] = useState('All')
//   const [search, setSearch] = useState('')

//   const [currentPage, setCurrentPage] = useState(1)
//   const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null)

//   const pageSize = 10

//   // Fetch payments from API091
//   const fetchPayments = async () => {
//     try {
//       setLoading(true)
//       setError('')

//       const response = await getPayments()
//       setPayments(response)
//     } catch (err: unknown) {
//       console.error('Payment API Error:', err)

//       const msg =
//         err && typeof err === 'object' && 'message' in err
//           ? String((err as { message: unknown }).message)
//           : 'Unable to fetch payment records. Please try again.'

//       setError(msg)
//     } finally {
//       setLoading(false)
//     }
//   }

//   // Call API when page loads
//   useEffect(() => {
//     fetchPayments()
//   }, [])

//   // Filter API payment records
//   const filteredPayments = useMemo(() => {
//     return payments.filter((payment) => {
//       const matchesStatus = status === 'All' || payment.status === status
//       const matchesMethod = method === 'All' || payment.paymentMethod === method

//       const searchText = search.toLowerCase().trim()

//       const matchesSearch =
//         payment.bookingId.toLowerCase().includes(searchText) ||
//         payment.customerName.toLowerCase().includes(searchText) ||
//         payment.transactionId.toLowerCase().includes(searchText)

//       let matchesDate = true

//       if (dateRange !== 'all') {
//         const paymentDate = new Date(payment.paymentDate)
//         const today = new Date()

//         if (dateRange === 'today') {
//           matchesDate = paymentDate.toDateString() === today.toDateString()
//         } else {
//           const days = Number(dateRange)
//           const startDate = new Date()

//           startDate.setDate(today.getDate() - days)

//           matchesDate = paymentDate >= startDate && paymentDate <= today
//         }
//       }

//       return matchesStatus && matchesMethod && matchesSearch && matchesDate
//     })
//   }, [payments, status, method, search, dateRange])

//   // Pagination
//   const totalPages = Math.max(1, Math.ceil(filteredPayments.length / pageSize))

//   const startIndex = (currentPage - 1) * pageSize

//   const currentPayments = filteredPayments.slice(startIndex, startIndex + pageSize)

//   // Export API payment records as CSV
//   const handleExport = () => {
//     const headers = [
//       'Booking ID',
//       'Customer Name',
//       'Amount',
//       'Payment Method',
//       'Status',
//       'Payment Date',
//       'Transaction ID',
//     ]

//     const rows = filteredPayments.map((payment) => [
//       payment.bookingId,
//       payment.customerName,
//       payment.amount,
//       payment.paymentMethod,
//       payment.status,
//       payment.paymentDate,
//       payment.transactionId,
//     ])

//     const csvContent = [headers, ...rows]
//       .map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(','))
//       .join('\n')

//     const blob = new Blob(['\uFEFF' + csvContent], {
//       type: 'text/csv;charset=utf-8;',
//     })

//     const url = URL.createObjectURL(blob)
//     const link = document.createElement('a')

//     link.href = url
//     link.download = 'DOSTH_Payment_Report.csv'
//     link.click()

//     URL.revokeObjectURL(url)
//   }

//   return (
//     <div className="payments-page min-h-screen space-y-6 bg-slate-50 p-4 text-slate-900 md:p-6">
//       {/* Page Header */}
//       <div className="flex flex-col justify-between gap-4 sm:flex-row">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-900">Payment Management</h1>

//           <p className="mt-2 text-gray-500">
//             Track and manage all transactions and billing in the DOSTH application
//           </p>
//         </div>

//         <div className="flex items-center gap-2">
//           <button
//             type="button"
//             onClick={fetchPayments}
//             disabled={loading}
//             // className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-50"
//             className="btn-primary flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-semibold shadow-sm disabled:opacity-50"
//           >
//             <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
//             <span>Refresh</span>
//           </button>

//           <button
//             type="button"
//             onClick={handleExport}
//             // className="flex h-fit items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
//             className="btn-primary flex h-fit items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold shadow-sm"
//           >
//             <Download size={16} />
//             Export Report
//           </button>
//         </div>
//       </div>

//       {/* Error Message */}
//       {error && (
//         <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
//           <AlertCircle size={18} className="shrink-0" />
//           <span>{error}</span>

//           <button type="button" onClick={fetchPayments} className="ml-auto font-semibold underline">
//             Retry
//           </button>
//         </div>
//       )}

//       {/* Payment Statistics */}
//       <PaymentStats payments={payments} />

//       {/* Payment Filters */}
//       <PaymentFilters
//         dateRange={dateRange}
//         setDateRange={(value) => {
//           setDateRange(value)
//           setCurrentPage(1)
//         }}
//         status={status}
//         setStatus={(value) => {
//           setStatus(value)
//           setCurrentPage(1)
//         }}
//         method={method}
//         setMethod={(value) => {
//           setMethod(value)
//           setCurrentPage(1)
//         }}
//         search={search}
//         setSearch={(value) => {
//           setSearch(value)
//           setCurrentPage(1)
//         }}
//       />

//       {/* Payments Table */}
//       {loading ? (
//         <div className="rounded-xl border border-gray-200 bg-white p-12 text-center text-gray-500">
//           {/* <RefreshCw size={24} className="mx-auto mb-2 animate-spin text-blue-600" /> */}
//           <RefreshCw size={24} className="mx-auto mb-2 animate-spin text-primary" />

//           <p className="text-sm font-medium">Loading live payment records...</p>
//         </div>
//       ) : (
//         <PaymentTable payments={currentPayments} onView={setSelectedPayment} />
//       )}

//       {/* Pagination */}
//       <div className="flex flex-col items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row">
//         <p className="text-sm text-gray-600">
//           Showing {filteredPayments.length === 0 ? 0 : startIndex + 1}
//           {' - '}
//           {Math.min(startIndex + pageSize, filteredPayments.length)}
//           {' of '}
//           {filteredPayments.length} payments
//         </p>

//         <div className="flex items-center gap-2">
//           <button
//             type="button"
//             disabled={currentPage === 1}
//             onClick={() => setCurrentPage((page) => page - 1)}
//             className="rounded-lg border px-3 py-2 text-xs font-semibold hover:bg-gray-100 disabled:opacity-40"
//           >
//             Previous
//           </button>

//           {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
//             <button
//               type="button"
//               key={page}
//               onClick={() => setCurrentPage(page)}
//               className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold ${
//                 currentPage === page
//                   ? 'border-[var(--primary-color)] bg-primary text-white'
//                   : 'bg-white hover:bg-primary-soft hover:text-primary'
//               }`}
//             >
//               {page}
//             </button>
//           ))}

//           <button
//             type="button"
//             disabled={currentPage === totalPages}
//             onClick={() => setCurrentPage((page) => page + 1)}
//             className="rounded-lg border px-3 py-2 text-xs font-semibold hover:bg-gray-100 disabled:opacity-40"
//           >
//             Next
//           </button>
//         </div>
//       </div>

//       {/* Payment Details Modal */}
//       <PaymentDetailsModal payment={selectedPayment} onClose={() => setSelectedPayment(null)} />

//       {/* Dark Theme Styles */}
//       <style>
//         {`
//           /* Main page */
//           .dark .payments-page {
//             background-color: #111827 !important;
//             color: #f9fafb !important;
//           }

//           /* White and light backgrounds */
//           .dark .payments-page .bg-white {
//             background-color: #1f2937 !important;
//           }

//           .dark .payments-page .bg-slate-50,
//           .dark .payments-page .bg-gray-50 {
//             background-color: #111827 !important;
//           }

//           .dark .payments-page .bg-gray-100 {
//             background-color: #374151 !important;
//           }

//           /* Text colors */
//           .dark .payments-page .text-slate-900,
//           .dark .payments-page .text-gray-900 {
//             color: #f9fafb !important;
//           }

//           .dark .payments-page .text-slate-800,
//           .dark .payments-page .text-slate-700,
//           .dark .payments-page .text-gray-800,
//           .dark .payments-page .text-gray-700 {
//             color: #e5e7eb !important;
//           }

//           .dark .payments-page .text-slate-600,
//           .dark .payments-page .text-slate-500,
//           .dark .payments-page .text-gray-600,
//           .dark .payments-page .text-gray-500 {
//             color: #d1d5db !important;
//           }

//           .dark .payments-page .text-slate-400,
//           .dark .payments-page .text-gray-400 {
//             color: #9ca3af !important;
//           }

//           /* Borders */
//           .dark .payments-page .border-slate-200,
//           .dark .payments-page .border-slate-300,
//           .dark .payments-page .border-gray-100,
//           .dark .payments-page .border-gray-200,
//           .dark .payments-page .border-gray-300 {
//             border-color: #374151 !important;
//           }

//           /* Tables */
//           .dark .payments-page thead {
//             background-color: #1f2937 !important;
//             color: #d1d5db !important;
//           }

//           .dark .payments-page tbody {
//             color: #e5e7eb !important;
//           }

//           .dark .payments-page tbody tr:hover {
//             background-color: #374151 !important;
//           }

//           /* Inputs and dropdowns */
//           .dark .payments-page input,
//           .dark .payments-page select,
//           .dark .payments-page textarea {
//             background-color: #111827 !important;
//             color: #f9fafb !important;
//             border-color: #4b5563 !important;
//           }

//           .dark .payments-page input::placeholder,
//           .dark .payments-page textarea::placeholder {
//             color: #9ca3af !important;
//           }

//           .dark .payments-page option {
//             background-color: #1f2937 !important;
//             color: #f9fafb !important;
//           }
// /* Hover states */
// .dark .payments-page .hover\\:bg-gray-100:hover,
// .dark .payments-page .hover\\:bg-slate-50:hover {
//   background-color: #374151 !important;
// }

// /* Dynamic primary colour focus */
// .payments-page input:focus,
// .payments-page select:focus,
// .payments-page textarea:focus {
//   border-color: var(--primary-color) !important;
//   box-shadow: 0 0 0 4px var(--primary-color-soft) !important;
//   outline: none !important;
// }

// .dark .payments-page input:focus,
// .dark .payments-page select:focus,
// .dark .payments-page textarea:focus {
//   border-color: var(--primary-color) !important;
//   box-shadow: 0 0 0 4px var(--primary-color-soft) !important;
// }

//           /* Error message */
//           .dark .payments-page .bg-red-50 {
//             background-color: #450a0a !important;
//           }

//           .dark .payments-page .text-red-700 {
//             color: #fecaca !important;
//           }

//           .dark .payments-page .border-red-200 {
//             border-color: #991b1b !important;
//           }

//           /* Pagination active page uses selected primary colour */
// .dark .payments-page button.bg-primary {
//   background-color: var(--primary-color) !important;
//   color: #ffffff !important;
// }
//         `}
//       </style>
//     </div>
//   )
// }

// export default Payments

import { useEffect, useMemo, useState } from 'react'
import { Download, RefreshCw, AlertCircle } from 'lucide-react'

import PaymentStats from '../../components/payments/PaymentStats'
import PaymentFilters from '../../components/payments/PaymentFilters'
import PaymentTable from '../../components/payments/PaymentTable'
import PaymentDetailsModal from '../../components/payments/PaymentDetailsModal'

import { getPayments } from '../../services/paymentService'
import type { Payment } from '../../types/payment.types'

const Payments = () => {
  const [payments, setPayments] = useState<Payment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [dateRange, setDateRange] = useState('30')
  const [status, setStatus] = useState('All')
  const [method, setMethod] = useState('All')
  const [search, setSearch] = useState('')

  const [currentPage, setCurrentPage] = useState(1)
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null)

  const pageSize = 10

  // Fetch payments from API091
  const fetchPayments = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await getPayments()
      setPayments(response)
    } catch (err: unknown) {
      console.error('Payment API Error:', err)

      const msg =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: unknown }).message)
          : 'Unable to fetch payment records. Please try again.'

      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  // Fetch payments when page loads
  useEffect(() => {
    fetchPayments()
  }, [])

  // Filter API payment records
  const filteredPayments = useMemo(() => {
    return payments.filter((payment) => {
      const matchesStatus = status === 'All' || payment.status === status
      const matchesMethod = method === 'All' || payment.paymentMethod === method

      const searchText = search.toLowerCase().trim()

      const matchesSearch =
        payment.bookingId.toLowerCase().includes(searchText) ||
        payment.customerName.toLowerCase().includes(searchText) ||
        payment.transactionId.toLowerCase().includes(searchText)

      let matchesDate = true

      if (dateRange !== 'all') {
        const paymentDate = new Date(payment.paymentDate)
        const today = new Date()

        if (dateRange === 'today') {
          matchesDate = paymentDate.toDateString() === today.toDateString()
        } else {
          const days = Number(dateRange)
          const startDate = new Date()

          startDate.setDate(today.getDate() - days)

          matchesDate = paymentDate >= startDate && paymentDate <= today
        }
      }

      return matchesStatus && matchesMethod && matchesSearch && matchesDate
    })
  }, [payments, status, method, search, dateRange])

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filteredPayments.length / pageSize))

  const startIndex = (currentPage - 1) * pageSize

  const currentPayments = filteredPayments.slice(startIndex, startIndex + pageSize)

  // Export filtered payment records as CSV
  const handleExport = () => {
    const headers = [
      'Booking ID',
      'Customer Name',
      'Amount',
      'Payment Method',
      'Status',
      'Payment Date',
      'Transaction ID',
    ]

    const rows = filteredPayments.map((payment) => [
      payment.bookingId,
      payment.customerName,
      payment.amount,
      payment.paymentMethod,
      payment.status,
      payment.paymentDate,
      payment.transactionId,
    ])

    const csvContent = [headers, ...rows]
      .map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(','))
      .join('\n')

    const blob = new Blob(['\uFEFF' + csvContent], {
      type: 'text/csv;charset=utf-8;',
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = 'DOSTH_Payment_Report.csv'
    link.click()

    URL.revokeObjectURL(url)
  }

  const primaryButtonStyle = {
    backgroundColor: 'var(--primary-color)',
  }

  return (
    <div
      className="
        min-h-screen space-y-6
        bg-[#F4F7FB] p-4 text-[#172B4D]
        md:p-6
        dark:bg-[#111D31] dark:text-slate-100
      "
    >
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#172B4D] sm:text-3xl dark:text-white">
            Payment Management
          </h1>

          <p className="mt-2 text-sm text-[#718096] dark:text-slate-400">
            Track and manage all transactions and billing in the DOSTH application.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={fetchPayments}
            disabled={loading}
            style={primaryButtonStyle}
            className="
              flex items-center justify-center gap-2 rounded-lg
              px-4 py-2.5 text-sm font-semibold text-white
              shadow-sm transition-all duration-200
              hover:opacity-90 active:scale-[0.98]
              disabled:cursor-not-allowed disabled:opacity-50
              focus:outline-none focus:ring-2
              focus:ring-[var(--primary-color)]
              focus:ring-offset-2 dark:focus:ring-offset-[#111D31]
            "
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>

          <button
            type="button"
            onClick={handleExport}
            style={primaryButtonStyle}
            className="
              flex items-center justify-center gap-2 rounded-lg
              px-4 py-2.5 text-sm font-semibold text-white
              shadow-sm transition-all duration-200
              hover:opacity-90 active:scale-[0.98]
              focus:outline-none focus:ring-2
              focus:ring-[var(--primary-color)]
              focus:ring-offset-2 dark:focus:ring-offset-[#111D31]
            "
          >
            <Download size={16} />
            Export Report
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div
          className="
            flex flex-wrap items-center gap-3 rounded-xl
            border border-red-200 bg-red-50 p-4
            text-sm text-red-700
            dark:border-red-900/60 dark:bg-red-950/30
            dark:text-red-300
          "
        >
          <AlertCircle size={19} className="shrink-0" />

          <span className="flex-1">{error}</span>

          <button
            type="button"
            onClick={fetchPayments}
            disabled={loading}
            className="
              font-semibold underline underline-offset-4
              hover:text-red-900 disabled:opacity-50
              dark:hover:text-red-200
            "
          >
            Retry
          </button>
        </div>
      )}

      {/* Payment Statistics */}
      <PaymentStats payments={payments} />

      {/* Payment Filters */}
      <PaymentFilters
        dateRange={dateRange}
        setDateRange={(value) => {
          setDateRange(value)
          setCurrentPage(1)
        }}
        status={status}
        setStatus={(value) => {
          setStatus(value)
          setCurrentPage(1)
        }}
        method={method}
        setMethod={(value) => {
          setMethod(value)
          setCurrentPage(1)
        }}
        search={search}
        setSearch={(value) => {
          setSearch(value)
          setCurrentPage(1)
        }}
      />

      {/* Payments Table */}
      {loading ? (
        <div
          className="
            rounded-xl border border-[#E2EAF5]
            bg-white p-12 text-center shadow-sm
            dark:border-[#34445E] dark:bg-[#202D43]
          "
        >
          <RefreshCw size={26} className="mx-auto mb-3 animate-spin text-primary" />

          <p className="text-sm font-medium text-[#64748B] dark:text-slate-300">
            Loading live payment records...
          </p>
        </div>
      ) : (
        <PaymentTable payments={currentPayments} onView={setSelectedPayment} />
      )}

      {/* Pagination */}
      <div
        className="
          flex flex-col items-center justify-between gap-4
          rounded-xl border border-[#E2EAF5]
          bg-white p-4 shadow-sm
          sm:flex-row
          dark:border-[#34445E] dark:bg-[#202D43]
        "
      >
        <p className="text-sm text-[#64748B] dark:text-slate-400">
          Showing {filteredPayments.length === 0 ? 0 : startIndex + 1}
          {' - '}
          {Math.min(startIndex + pageSize, filteredPayments.length)}
          {' of '}
          {filteredPayments.length} payments
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((page) => page - 1)}
            className="
              rounded-lg border border-[#DCE4EF]
              bg-white px-3 py-2 text-xs font-semibold
              text-[#475569] transition-colors
              hover:bg-[#F1F5F9]
              disabled:cursor-not-allowed disabled:opacity-40
              dark:border-[#40516C] dark:bg-[#17243A]
              dark:text-slate-300 dark:hover:bg-[#2A3B55]
            "
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
            <button
              type="button"
              key={page}
              onClick={() => setCurrentPage(page)}
              aria-current={currentPage === page ? 'page' : undefined}
              style={currentPage === page ? primaryButtonStyle : undefined}
              className={`
                  rounded-lg border px-3.5 py-2 text-xs font-semibold
                  transition-all duration-200
                  focus:outline-none focus:ring-2
                  focus:ring-[var(--primary-color)]
                  focus:ring-offset-2 dark:focus:ring-offset-[#202D43]
                  ${
                    currentPage === page
                      ? 'border-transparent text-white shadow-sm'
                      : `
                        border-[#DCE4EF] bg-white text-[#475569]
                        hover:border-[var(--primary-color)]
                        hover:bg-primary-soft hover:text-primary
                        dark:border-[#40516C] dark:bg-[#17243A]
                        dark:text-slate-300
                        dark:hover:bg-[#2A3B55]
                      `
                  }
                `}
            >
              {page}
            </button>
          ))}

          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((page) => page + 1)}
            className="
              rounded-lg border border-[#DCE4EF]
              bg-white px-3 py-2 text-xs font-semibold
              text-[#475569] transition-colors
              hover:bg-[#F1F5F9]
              disabled:cursor-not-allowed disabled:opacity-40
              dark:border-[#40516C] dark:bg-[#17243A]
              dark:text-slate-300 dark:hover:bg-[#2A3B55]
            "
          >
            Next
          </button>
        </div>
      </div>

      {/* Payment Details Modal */}
      <PaymentDetailsModal payment={selectedPayment} onClose={() => setSelectedPayment(null)} />
    </div>
  )
}

export default Payments
