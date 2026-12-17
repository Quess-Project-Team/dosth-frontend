import { useEffect, useState } from 'react'
import type { LucideIcon } from 'lucide-react'

import {
  Users,
  UserRoundCheck,
  ShieldCheck,
  Clock,
  Wifi,
  CalendarCheck,
  ClipboardList,
  BriefcaseBusiness,
  CheckCircle,
  XCircle,
  AlertCircle,
  RefreshCw,
} from 'lucide-react'

import { Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'

import { getAdminDashboard } from '../../services/dashboardService'
import { mapDashboardHelperCounts } from '../../services/helperMapper'
import type { AdminDashboardResponse } from '../../types/dashboard.types'

const STATUS_COLORS: Record<string, string> = {
  REQUESTED: '#E63946',
  PENDING: '#F4A261',
  ACCEPTED: '#2A9D8F',
  CONFIRMED: '#4361EE',
  IN_PROGRESS: '#9B5DE5',
  COMPLETED: '#52B788',
  CANCELLED: '#D63384',
  REJECTED: '#6C757D',
  EXPIRED: '#E9C46A',
  NO_HELPER: '#00B4D8',
  ASSIGNED: '#8D5524',
}

const STATUS_PALETTE = Object.values(STATUS_COLORS)

interface StatCardProps {
  title: string
  value: number | string
  icon: LucideIcon
  color: string
}

function StatCard({ title, value, icon: Icon, color }: StatCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:shadow-md dark:border-slate-700 dark:bg-slate-800 dark:hover:border-slate-600">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-300">{title}</p>

        <div className={`rounded-lg p-2 ${color}`}>
          <Icon size={17} />
        </div>
      </div>

      <h2 className="mt-3 text-2xl font-bold leading-none text-slate-900 dark:text-white">
        {value}
      </h2>
    </div>
  )
}

function formatDate(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')

  return `${y}-${m}-${d}`
}

export default function DashboardOverview() {
  const [dateRangeDays, setDateRangeDays] = useState('30')
  const [data, setData] = useState<AdminDashboardResponse | null>(null)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchDashboard = async () => {
    setLoading(true)
    setError(null)

    try {
      const now = new Date()
      const days = parseInt(dateRangeDays, 10) || 30

      const past = new Date(now.getTime() - days * 24 * 60 * 60 * 1000)

      const fromStr = formatDate(past)
      const toStr = formatDate(now)

      const res = await getAdminDashboard(fromStr, toStr)

      setData(res)
    } catch (err: unknown) {
      const message =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: unknown }).message)
          : 'Could not load dashboard data'

      setError(message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDashboard()
  }, [dateRangeDays])

  // Booking status distribution
  const bookingStatusEntries: [string, number][] = data?.bookings?.byStatus
    ? Object.entries(data.bookings.byStatus)
    : [
        ['REQUESTED', 0],
        ['PENDING', 0],
        ['ACCEPTED', 0],
        ['CONFIRMED', 0],
        ['IN_PROGRESS', 0],
        ['COMPLETED', 0],
        ['CANCELLED', 0],
        ['REJECTED', 0],
        ['EXPIRED', 0],
      ]

  const reservedStatusColors = new Set(
    bookingStatusEntries
      .map(
        ([status]) =>
          STATUS_COLORS[
            status
              .trim()
              .toUpperCase()
              .replace(/[\s-]+/g, '_')
          ],
      )
      .filter((color): color is string => Boolean(color)),
  )
  const usedStatusColors = new Set<string>()
  const bookingStatusData = bookingStatusEntries.map(([status, count], index) => {
    const key = status
      .trim()
      .toUpperCase()
      .replace(/[\s-]+/g, '_')
    const color =
      STATUS_COLORS[key] ??
      STATUS_PALETTE.find(
        (candidate) => !reservedStatusColors.has(candidate) && !usedStatusColors.has(candidate),
      ) ??
      `hsl(${(index * 137.508) % 360} 65% 45%)`

    usedStatusColors.add(color)

    return {
      key,
      name: status
        .replace(/[_-]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .replace(/\b\w/g, (letter) => letter.toUpperCase()),
      value: Number(count),
      color,
    }
  })

  // Dashboard statistics
  const helperCounts = mapDashboardHelperCounts(data?.helpers, data?.kyc)
  const stats = [
    {
      title: 'Total Customers',
      value: data ? data.customers.total : 0,
      icon: Users,
      color: 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
    },
    {
      title: 'Registered Helpers',
      value: helperCounts.total,
      icon: UserRoundCheck,
      color: 'bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400',
    },
    {
      title: 'Verified Helpers',
      value: helperCounts.verified,
      icon: ShieldCheck,
      color: 'bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400',
    },
    {
      title: 'Pending KYC',
      value: helperCounts.pendingKyc,
      icon: Clock,
      color: 'bg-yellow-50 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400',
    },
    {
      title: 'Active Helpers',
      value: helperCounts.active,
      icon: Wifi,
      color: 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
    },

    {
      title: 'Active Bookings',
      value:
        (data?.bookings?.byStatus?.['CONFIRMED'] ?? 0) +
        (data?.bookings?.byStatus?.['IN_PROGRESS'] ?? 0) +
        (data?.bookings?.byStatus?.['ACCEPTED'] ?? 0),
      icon: CalendarCheck,
      color: 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
    },
    {
      title: 'Pending Assignments',
      value:
        (data?.bookings?.byStatus?.['REQUESTED'] ?? 0) +
        (data?.bookings?.byStatus?.['PENDING'] ?? 0),
      icon: ClipboardList,
      color: 'bg-yellow-50 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400',
    },
    {
      title: 'Ongoing Jobs',
      value: data?.bookings?.byStatus?.['IN_PROGRESS'] ?? 0,
      icon: BriefcaseBusiness,
      color: 'bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400',
    },
    {
      title: 'Completed Bookings',
      value: data ? data.bookings.completedInRange : 0,
      icon: CheckCircle,
      color: 'bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400',
    },
    {
      title: 'Cancelled Bookings',
      value: data?.bookings?.byStatus?.['CANCELLED'] ?? 0,
      icon: XCircle,
      color: 'bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400',
    },
  ]

  const totalRevenue = data?.payments?.grossCollectedInRange ?? 0

  const platformCommission = data?.earnings?.platformCommissionInRange ?? 0

  return (
    <div className="min-h-screen space-y-5 bg-gray-50 p-1 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-white">
      {/* Dashboard Heading and Date Filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold leading-tight text-slate-900 dark:text-white">
            Dashboard
          </h1>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Real-time marketplace overview and operational telemetry
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={dateRangeDays}
            onChange={(e) => setDateRangeDays(e.target.value)}
            aria-label="Dashboard date range"
            className="cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm outline-none transition focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="7">Last 7 Days</option>
            <option value="30">Last 30 Days</option>
            <option value="90">Last 90 Days</option>
            <option value="365">Last 1 Year</option>
          </select>

          {/* <button
            type="button"
            onClick={fetchDashboard}
            disabled={loading}
            title="Refresh"
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white p-2.5 text-slate-600 shadow-sm transition hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          </button> */}

          <button
            type="button"
            onClick={fetchDashboard}
            disabled={loading}
            title="Refresh"
            className="flex items-center gap-2 rounded-lg p-2.5 text-white shadow-sm transition duration-300 hover:brightness-110 disabled:opacity-50"
            style={{ backgroundColor: 'var(--primary-color)' }}
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
          <AlertCircle size={17} className="shrink-0" />

          <span>{error}</span>

          <button
            type="button"
            onClick={fetchDashboard}
            className="ml-auto font-semibold underline hover:no-underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
        {stats.map((item) => (
          <StatCard
            key={item.title}
            title={item.title}
            value={loading ? '...' : item.value}
            icon={item.icon}
            color={item.color}
          />
        ))}
      </div>

      {/* Revenue Section */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Total Revenue */}
        {/* <div className="rounded-xl bg-gradient-to-r from-blue-700 to-blue-900 p-6 text-white shadow-sm">*/}
        <div
          className="rounded-xl p-6 text-white shadow-sm transition-colors duration-300"
          style={{ backgroundColor: 'var(--primary-color)' }}
        >
          <p className="text-sm font-medium text-white/90">Total Revenue (Gross in Range)</p>

          <h2 className="mt-2 text-3xl font-bold leading-tight">
            {'₹'}
            {loading
              ? '...'
              : Number(totalRevenue).toLocaleString('en-IN', {
                  minimumFractionDigits: 2,
                })}
          </h2>

          <p className="mt-2 text-sm text-white/90">
            Paid bookings: {data?.payments?.paidInRangeCount ?? 0}
          </p>
        </div>

        {/* Platform Commission */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-colors dark:border-slate-700 dark:bg-slate-800">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Platform Commission (in Range)
          </p>

          <h2 className="mt-2 text-3xl font-bold leading-tight text-slate-900 dark:text-white">
            {'₹'}
            {loading
              ? '...'
              : Number(platformCommission).toLocaleString('en-IN', {
                  minimumFractionDigits: 2,
                })}
          </h2>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Helper earnings:{'₹'}
            {data
              ? Number(data.earnings.helperEarningsInRange ?? 0).toLocaleString('en-IN', {
                  minimumFractionDigits: 2,
                })
              : '0'}
          </p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
        {/* Operational Breakdown */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors dark:border-slate-700 dark:bg-slate-800 md:col-span-3">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Operational Breakdown
          </h2>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Catalog and Verification Status
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {/* Active Categories */}
            <div className="rounded-lg border border-slate-100 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900">
              <p className="text-xs text-slate-500 dark:text-slate-400">Active Categories</p>

              <p className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                {data?.catalog?.activeCategories ?? 0}
              </p>
            </div>

            {/* Inactive Categories */}
            <div className="rounded-lg border border-slate-100 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900">
              <p className="text-xs text-slate-500 dark:text-slate-400">Inactive Categories</p>

              <p className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                {data?.catalog?.inactiveCategories ?? 0}
              </p>
            </div>

            {/* Unpriced Categories */}
            <div className="rounded-lg border border-slate-100 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900">
              <p className="text-xs text-slate-500 dark:text-slate-400">Unpriced Categories</p>

              <p className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                {data?.catalog?.categoriesWithoutCurrentRate ?? 0}
              </p>
            </div>

            {/* KYC In Review */}
            <div className="rounded-lg border border-slate-100 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900">
              <p className="text-xs text-slate-500 dark:text-slate-400">KYC In Review</p>

              <p className="mt-1 text-xl font-bold text-amber-700 dark:text-amber-400">
                {data?.kyc?.inReview ?? 0}
              </p>
            </div>

            {/* KYC Approved */}
            <div className="rounded-lg border border-slate-100 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900">
              <p className="text-xs text-slate-500 dark:text-slate-400">KYC Approved</p>

              <p className="mt-1 text-xl font-bold text-green-700 dark:text-green-400">
                {data?.kyc?.approved ?? 0}
              </p>
            </div>

            {/* KYC Rejected */}
            <div className="rounded-lg border border-slate-100 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900">
              <p className="text-xs text-slate-500 dark:text-slate-400">KYC Rejected</p>

              <p className="mt-1 text-xl font-bold text-red-700 dark:text-red-400">
                {data?.kyc?.rejected ?? 0}
              </p>
            </div>
          </div>
        </div>

        {/* Booking Status Distribution */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors dark:border-slate-700 dark:bg-slate-800 md:col-span-2">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Booking Status Distribution
          </h2>

          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={bookingStatusData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={48}
                  outerRadius={78}
                  paddingAngle={3}
                  stroke="transparent"
                  strokeWidth={2}
                >
                  {bookingStatusData.map((entry) => (
                    <Cell key={entry.key} fill={entry.color} />
                  ))}
                </Pie>

                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--dashboard-tooltip-bg)',
                    border: '1px solid var(--dashboard-tooltip-border)',
                    borderRadius: '10px',
                    color: 'var(--dashboard-tooltip-text)',
                  }}
                  itemStyle={{
                    color: 'var(--dashboard-tooltip-text)',
                  }}
                />

                <Legend
                  content={() => (
                    <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-[11px] text-slate-600 dark:text-slate-300">
                      {bookingStatusData.map((entry) => (
                        <span key={entry.key} className="inline-flex items-center gap-1">
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: entry.color }}
                          />
                          {entry.name}
                        </span>
                      ))}
                    </div>
                  )}
                  wrapperStyle={{
                    fontSize: '11px',
                    color: 'var(--dashboard-legend-text)',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
