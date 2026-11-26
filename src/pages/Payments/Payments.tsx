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

  // Call API when page loads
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

  // Export API payment records as CSV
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

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Payment Management</h1>
          <p className="text-gray-500 mt-2">
            Track and manage all transactions and billing in the DOSTH application
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchPayments}
            disabled={loading}
            className="flex items-center gap-1.5 border border-slate-300 bg-white px-4 py-2.5 rounded-lg text-slate-700 hover:bg-slate-50 shadow-sm disabled:opacity-50 text-sm font-semibold"
          >
            <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
            <span>Refresh</span>
          </button>
          <button
            onClick={handleExport}
            className="flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 shadow-sm h-fit text-sm font-semibold"
          >
            <Download size={16} />
            Export Report
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>
          <button onClick={fetchPayments} className="ml-auto font-semibold underline">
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
        <div className="p-12 text-center text-gray-500 bg-white rounded-xl border border-gray-200">
          <RefreshCw size={24} className="mx-auto animate-spin text-blue-600 mb-2" />
          <p className="text-sm font-medium">Loading live payment records...</p>
        </div>
      ) : (
        <PaymentTable payments={currentPayments} onView={setSelectedPayment} />
      )}

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-gray-200">
        <p className="text-sm text-gray-600">
          Showing {filteredPayments.length === 0 ? 0 : startIndex + 1}
          {' - '}
          {Math.min(startIndex + pageSize, filteredPayments.length)}
          {' of '}
          {filteredPayments.length} payments
        </p>

        <div className="flex items-center gap-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((page) => page - 1)}
            className="px-3 py-2 border rounded-lg disabled:opacity-40 hover:bg-gray-100 text-xs font-semibold"
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-3.5 py-1.5 rounded-lg border text-xs font-semibold ${
                currentPage === page
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white hover:bg-gray-100'
              }`}
            >
              {page}
            </button>
          ))}

          <button
            disabled={totalPages === 0 || currentPage === totalPages}
            onClick={() => setCurrentPage((page) => page + 1)}
            className="px-3 py-2 border rounded-lg disabled:opacity-40 hover:bg-gray-100 text-xs font-semibold"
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
