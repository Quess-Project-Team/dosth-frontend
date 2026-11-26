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
import type { AdminDashboardResponse } from '../../types/dashboard.types'

const COLORS = ['#F59E0B', '#2563EB', '#8B5CF6', '#16A34A', '#DC2626', '#64748B']

interface StatCardProps {
  title: string
  value: number | string
  icon: LucideIcon
  color: string
}

function StatCard({ title, value, icon: Icon, color }: StatCardProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium text-slate-500">{title}</p>
        <div className={`rounded-md p-1.5 ${color}`}>
          <Icon size={15} />
        </div>
      </div>
      <h2 className="mt-2 text-xl font-bold leading-none text-slate-800">{value}</h2>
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

  // Derive status distribution from backend
  const bookingStatusData = data?.bookings?.byStatus
    ? Object.entries(data.bookings.byStatus).map(([status, count]) => ({
        name: status.replace(/_/g, ' '),
        value: Number(count),
      }))
    : [
        { name: 'Pending', value: 0 },
        { name: 'Confirmed', value: 0 },
        { name: 'Ongoing', value: 0 },
        { name: 'Completed', value: 0 },
        { name: 'Cancelled', value: 0 },
      ]

  // Stats array based on real backend response
  const stats = [
    {
      title: 'Total Customers',
      value: data ? data.customers.total : 0,
      icon: Users,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      title: 'Registered Helpers',
      value: data ? data.helpers.total : 0,
      icon: UserRoundCheck,
      color: 'bg-purple-50 text-purple-600',
    },
    {
      title: 'Verified Helpers',
      value: data?.helpers?.byApprovalStatus?.['APPROVED'] ?? 0,
      icon: ShieldCheck,
      color: 'bg-green-50 text-green-600',
    },
    {
      title: 'Pending KYC',
      value: data ? data.kyc.pendingReview + data.kyc.inReview : 0,
      icon: Clock,
      color: 'bg-yellow-50 text-yellow-600',
    },
    {
      title: 'Active Helpers',
      value: data ? data.helpers.activeAccounts : 0,
      icon: Wifi,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      title: 'Active Bookings',
      value:
        (data?.bookings?.byStatus?.['CONFIRMED'] ?? 0) +
        (data?.bookings?.byStatus?.['IN_PROGRESS'] ?? 0) +
        (data?.bookings?.byStatus?.['ACCEPTED'] ?? 0),
      icon: CalendarCheck,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      title: 'Pending Assignments',
      value:
        (data?.bookings?.byStatus?.['REQUESTED'] ?? 0) +
        (data?.bookings?.byStatus?.['PENDING'] ?? 0),
      icon: ClipboardList,
      color: 'bg-yellow-50 text-yellow-600',
    },
    {
      title: 'Ongoing Jobs',
      value: data?.bookings?.byStatus?.['IN_PROGRESS'] ?? 0,
      icon: BriefcaseBusiness,
      color: 'bg-purple-50 text-purple-600',
    },
    {
      title: 'Completed Bookings',
      value: data ? data.bookings.completedInRange : 0,
      icon: CheckCircle,
      color: 'bg-green-50 text-green-600',
    },
    {
      title: 'Cancelled Bookings',
      value: data?.bookings?.byStatus?.['CANCELLED'] ?? 0,
      icon: XCircle,
      color: 'bg-red-50 text-red-600',
    },
  ]

  const totalRevenue = data?.payments?.grossCollectedInRange ?? 0
  const platformCommission = data?.earnings?.platformCommissionInRange ?? 0

  return (
    <div className="space-y-4">
      {/* Dashboard Heading and Date Filter */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold leading-tight text-slate-800">Dashboard</h1>
          <p className="mt-0.5 text-xs text-slate-500">
            Real-time marketplace overview and operational telemetry
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={dateRangeDays}
            onChange={(e) => setDateRangeDays(e.target.value)}
            aria-label="Dashboard date range"
            className="cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm outline-none focus:border-blue-500"
          >
            <option value="7">Last 7 Days</option>
            <option value="30">Last 30 Days</option>
            <option value="90">Last 90 Days</option>
            <option value="365">Last 1 Year</option>
          </select>
          <button
            type="button"
            onClick={fetchDashboard}
            disabled={loading}
            title="Refresh"
            className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-2 text-xs font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50 shadow-sm"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
          <AlertCircle size={16} className="shrink-0" />
          <span>{error}</span>
          <button
            type="button"
            onClick={fetchDashboard}
            className="ml-auto underline font-semibold"
          >
            Retry
          </button>
        </div>
      )}

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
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
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div className="rounded-xl bg-gradient-to-r from-blue-700 to-blue-900 p-5 text-white shadow-sm">
          <p className="text-xs font-medium text-blue-100">Total Revenue (Gross in Range)</p>
          <h2 className="mt-1.5 text-3xl font-bold leading-tight">
            ₹
            {loading
              ? '...'
              : Number(totalRevenue).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </h2>
          <p className="mt-1 text-xs text-blue-100">
            Paid bookings: {data?.payments?.paidInRangeCount ?? 0}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Platform Commission (in Range)</p>
          <h2 className="mt-1.5 text-3xl font-bold leading-tight text-slate-800">
            ₹
            {loading
              ? '...'
              : Number(platformCommission).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Helper earnings: ₹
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
        {/* Catalog & Operations Breakdown */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:col-span-3">
          <h2 className="text-sm font-semibold text-slate-800">Operational Breakdown</h2>
          <p className="mt-0.5 text-xs text-slate-500">Catalog and Verification Status</p>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="rounded-lg bg-slate-50 p-3 border border-slate-100">
              <p className="text-xs text-slate-500">Active Categories</p>
              <p className="text-lg font-bold text-slate-800">
                {data?.catalog?.activeCategories ?? 0}
              </p>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 border border-slate-100">
              <p className="text-xs text-slate-500">Inactive Categories</p>
              <p className="text-lg font-bold text-slate-800">
                {data?.catalog?.inactiveCategories ?? 0}
              </p>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 border border-slate-100">
              <p className="text-xs text-slate-500">Unpriced Categories</p>
              <p className="text-lg font-bold text-slate-800">
                {data?.catalog?.categoriesWithoutCurrentRate ?? 0}
              </p>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 border border-slate-100">
              <p className="text-xs text-slate-500">KYC In Review</p>
              <p className="text-lg font-bold text-amber-700">{data?.kyc?.inReview ?? 0}</p>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 border border-slate-100">
              <p className="text-xs text-slate-500">KYC Approved</p>
              <p className="text-lg font-bold text-green-700">{data?.kyc?.approved ?? 0}</p>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 border border-slate-100">
              <p className="text-xs text-slate-500">KYC Rejected</p>
              <p className="text-lg font-bold text-red-700">{data?.kyc?.rejected ?? 0}</p>
            </div>
          </div>
        </div>

        {/* Booking Status Distribution */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:col-span-2">
          <h2 className="text-sm font-semibold text-slate-800">Booking Status Distribution</h2>
          <div className="mt-2 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={bookingStatusData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={48}
                  outerRadius={74}
                  paddingAngle={3}
                  stroke="white"
                  strokeWidth={2}
                >
                  {bookingStatusData.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
