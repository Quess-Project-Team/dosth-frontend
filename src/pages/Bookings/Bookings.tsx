import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertCircle, RefreshCw } from 'lucide-react'

import BookingStats from '../../components/bookings/BookingStats'
import BookingFilters from '../../components/bookings/BookingFilters'
import BookingTable from '../../components/bookings/BookingTable'

import { getBookings } from '../../services/bookingService'
import type { Booking } from '../../types/booking.types'

export function Bookings() {
  const navigate = useNavigate()

  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')
  const [service, setService] = useState('All')
  const [date, setDate] = useState('')

  const fetchBookingsList = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await getBookings({
        q: search.trim() || undefined,
        size: 100,
      })
      setBookings(res.bookings)
    } catch (err: unknown) {
      const msg =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: unknown }).message)
          : 'Failed to load bookings'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBookingsList()
  }, [])

  // Search and filter bookings
  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const matchesSearch =
        booking.id.toLowerCase().includes(search.toLowerCase()) ||
        booking.customerName.toLowerCase().includes(search.toLowerCase())

      const matchesStatus = status === 'All' || booking.status === status
      const matchesService = service === 'All' || booking.service === service
      const matchesDate = !date || booking.bookingDate === date

      return matchesSearch && matchesStatus && matchesService && matchesDate
    })
  }, [bookings, search, status, service, date])

  return (
    <div className="min-h-full space-y-6 bg-[#f7f6ff] p-4 md:p-6">
      {/* Page Heading */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-purple-100 p-3 rounded-xl">
            <span className="text-purple-700 text-2xl">📅</span>
          </div>

          <div>
            <h1 className="text-2xl font-bold text-gray-800">Booking Management</h1>
            <p className="text-sm text-gray-500 mt-1">View and manage all customer bookings</p>
          </div>
        </div>

        <button
          type="button"
          onClick={fetchBookingsList}
          disabled={loading}
          className="flex items-center gap-1.5 rounded-lg border border-purple-200 bg-white px-3 py-2 text-xs font-semibold text-purple-700 hover:bg-purple-50 shadow-sm disabled:opacity-50"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          <span>Refresh</span>
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>
          <button
            type="button"
            onClick={fetchBookingsList}
            className="ml-auto font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Statistics */}
      <BookingStats bookings={bookings} />

      {/* Filters */}
      <BookingFilters
        search={search}
        status={status}
        service={service}
        date={date}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
        onServiceChange={setService}
        onDateChange={setDate}
      />

      {/* Booking Table */}
      {loading ? (
        <div className="rounded-xl border border-[#eeeafa] bg-white p-12 text-center text-gray-500">
          <RefreshCw size={24} className="mx-auto animate-spin text-purple-600 mb-2" />
          <p className="text-sm font-medium">Loading live bookings from server...</p>
        </div>
      ) : (
        <BookingTable
          bookings={filteredBookings}
          onView={(booking) => navigate(`/bookings/${booking.id}`)}
        />
      )}
    </div>
  )
}

export default Bookings
