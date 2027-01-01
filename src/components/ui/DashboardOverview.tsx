import { useCallback, useEffect, useState } from 'react'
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
  Layers,
  FolderCheck,
  FolderX,
  FileWarning,
} from 'lucide-react'

import { Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

import { getAdminDashboard } from '../../services/dashboardService'
import { mapDashboardHelperCounts } from '../../services/helperMapper'
import type { AdminDashboardResponse } from '../../types/dashboard.types'

/* =========================================================
   BOOKING STATUS CONFIGURATION
   Preserve the existing Booking Distribution chart.
========================================================= */

const BOOKING_STATUSES = [
  'SEARCHING',
  'ASSIGNED',
  'EN_ROUTE',
  'STARTED',
  'COMPLETED',
  'PAID',
  'CANCELLED',
  'NO_HELPER',
  'DISPUTED',
] as const

const STATUS_COLORS: Record<string, string> = {
  SEARCHING: '#E63946',
  ASSIGNED: '#F4A261',
  EN_ROUTE: '#4361EE',
  STARTED: '#9B5DE5',
  COMPLETED: '#52B788',
  PAID: '#2A9D8F',
  CANCELLED: '#D63384',
  NO_HELPER: '#00B4D8',
  DISPUTED: '#6C757D',
}

/* =========================================================
   TYPES
========================================================= */

interface StatCardProps {
  title: string
  value: number | string
  icon: LucideIcon
  color: string
  graphColor: string
  index: number
}

interface MiniMetricProps {
  title: string
  value: number
  icon: LucideIcon
  color: string
  index: number
  maxValue: number
}

/* =========================================================
   HELPERS
========================================================= */

function formatDate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function getCount(value: unknown): number {
  const count = Number(value ?? 0)

  return Number.isFinite(count) ? Math.max(0, count) : 0
}

function formatCurrency(value: number): string {
  return Number(value || 0).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

/* =========================================================
   BOOKING COUNT HELPERS
========================================================= */

function getActiveBookingCount(byStatus: Record<string, unknown> | undefined): number {
  if (!byStatus) return 0

  const hasNewStatuses =
    byStatus.ASSIGNED !== undefined ||
    byStatus.EN_ROUTE !== undefined ||
    byStatus.STARTED !== undefined

  if (hasNewStatuses) {
    return getCount(byStatus.ASSIGNED) + getCount(byStatus.EN_ROUTE) + getCount(byStatus.STARTED)
  }

  return getCount(byStatus.CONFIRMED) + getCount(byStatus.IN_PROGRESS) + getCount(byStatus.ACCEPTED)
}

function getPendingAssignmentCount(byStatus: Record<string, unknown> | undefined): number {
  if (!byStatus) return 0

  if (byStatus.SEARCHING !== undefined) {
    return getCount(byStatus.SEARCHING)
  }

  return getCount(byStatus.REQUESTED) + getCount(byStatus.PENDING)
}

function getOngoingJobCount(byStatus: Record<string, unknown> | undefined): number {
  if (!byStatus) return 0

  if (byStatus.STARTED !== undefined) {
    return getCount(byStatus.STARTED)
  }

  return getCount(byStatus.IN_PROGRESS)
}

/* =========================================================
   SPARKLINE DATA
========================================================= */

const SPARKLINE_PATHS = [
  'M2 35 C12 34 15 27 24 28 S38 34 47 23 S61 18 70 13 S84 20 94 12 S108 5 118 3',
  'M2 34 C12 31 16 24 25 27 S38 30 48 19 S63 23 72 13 S85 16 96 9 S108 12 118 2',
  'M2 36 C13 32 16 29 25 30 S39 20 48 24 S61 18 71 19 S84 7 94 11 S108 9 118 3',
  'M2 35 C12 33 18 25 27 29 S40 22 49 24 S61 13 71 16 S84 19 94 9 S107 7 118 2',
  'M2 35 C12 32 17 29 26 30 S39 17 49 21 S62 24 71 14 S85 16 94 8 S108 11 118 3',
  'M2 35 C13 31 18 33 27 24 S40 26 49 19 S61 24 71 12 S85 17 95 9 S108 10 118 3',
  'M2 35 C12 30 18 33 27 26 S40 20 49 23 S61 12 71 17 S85 9 95 13 S108 6 118 3',
  'M2 35 C12 33 18 27 27 29 S40 16 49 20 S61 23 71 12 S85 8 95 11 S108 5 118 2',
  'M2 35 C12 32 18 29 27 30 S40 22 49 24 S61 15 71 17 S85 6 95 10 S108 8 118 3',
  'M2 35 C12 32 18 26 27 29 S40 18 49 23 S61 21 71 14 S85 17 95 9 S108 5 118 2',
]

/* =========================================================
   SPARKLINE COMPONENT
========================================================= */

function Sparkline({ index, color }: { index: number; color: string }) {
  const linePath = SPARKLINE_PATHS[index % SPARKLINE_PATHS.length]
  const gradientId = `dashboard-sparkline-${index}`

  return (
    <svg
      className="dashboard-sparkline"
      viewBox="0 0 120 42"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.28" />
          <stop offset="100%" stopColor={color} stopOpacity="0.015" />
        </linearGradient>
      </defs>

      <path
        d={`${linePath} L118 42 L2 42 Z`}
        fill={`url(#${gradientId})`}
        className="dashboard-sparkline-area"
      />

      <path
        d={linePath}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="dashboard-sparkline-line"
      />

      <circle cx="118" cy="3" r="2.5" fill={color} className="dashboard-sparkline-dot" />
    </svg>
  )
}

/* =========================================================
   STATISTIC CARD
========================================================= */

function StatCard({ title, value, icon: Icon, color, graphColor, index }: StatCardProps) {
  return (
    <div
      className="dashboard-stat-card group relative min-w-0 overflow-hidden rounded-xl border p-4 shadow-sm"
      style={{ animationDelay: `${index * 75}ms` }}
    >
      <div className="relative z-10 flex items-center justify-between gap-2">
        <p className="dashboard-muted text-xs font-semibold">{title}</p>

        <div className={`dashboard-icon-wrap shrink-0 rounded-xl p-2.5 ${color}`}>
          <Icon size={22} strokeWidth={2.1} />
        </div>
      </div>

      <div className="relative mt-3 flex min-h-[48px] items-end justify-between gap-2">
        <h2 className="dashboard-number dashboard-text relative z-10 text-2xl font-bold leading-none">
          {value}
        </h2>

        <div className="dashboard-sparkline-wrap">
          <Sparkline index={index} color={graphColor} />
        </div>
      </div>
    </div>
  )
}

/* =========================================================
   OPERATIONAL METRIC CARD
========================================================= */

function MiniMetric({ title, value, icon: Icon, color, index, maxValue }: MiniMetricProps) {
  const percentage = maxValue > 0 ? Math.min((Math.max(value, 0) / maxValue) * 100, 100) : 0

  return (
    <div
      className="dashboard-mini-card min-w-0 rounded-xl border p-4"
      style={{ animationDelay: `${index * 90}ms` }}
    >
      <div className="flex items-center justify-between gap-2">
        <div className={`shrink-0 rounded-lg p-2 ${color}`}>
          <Icon size={19} strokeWidth={2} />
        </div>

        <span className="dashboard-muted text-xs font-medium">{percentage.toFixed(0)}%</span>
      </div>

      <p className="dashboard-muted mt-3 text-xs font-medium">{title}</p>

      <p className="dashboard-text mt-1 text-xl font-bold">{value}</p>

      <div className="dashboard-progress-track mt-3 h-1.5 overflow-hidden rounded-full">
        <div
          className="dashboard-progress-fill h-full rounded-full"
          style={{
            width: `${percentage}%`,
            animationDelay: `${index * 100 + 200}ms`,
          }}
        />
      </div>
    </div>
  )
}

/* =========================================================
   MAIN DASHBOARD
========================================================= */

export default function DashboardOverview() {
  const [dateRangeDays, setDateRangeDays] = useState('30')
  const [data, setData] = useState<AdminDashboardResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [dashboardTimezone, setDashboardTimezone] = useState<'Asia/Kolkata' | 'UTC'>('Asia/Kolkata')
  const [clockNow, setClockNow] = useState(() => new Date())

  /* -------------------------------------------------------
     FETCH DASHBOARD DATA
  ------------------------------------------------------- */

  const fetchDashboard = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const now = new Date()
      const days = parseInt(dateRangeDays, 10) || 30

      const past = new Date(now.getTime() - days * 24 * 60 * 60 * 1000)

      const fromStr = formatDate(past)
      const toStr = formatDate(now)

      const response = await getAdminDashboard(fromStr, toStr)

      setData(response)
    } catch (err: unknown) {
      const message =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: unknown }).message)
          : 'Could not load dashboard data'

      setError(message)
    } finally {
      setLoading(false)
    }
  }, [dateRangeDays])

  useEffect(() => {
    void fetchDashboard()
  }, [fetchDashboard])

  /* -------------------------------------------------------
     DASHBOARD CLOCK AND SETTINGS TIMEZONE
  ------------------------------------------------------- */

  useEffect(() => {
    const updateTimezone = () => {
      try {
        const savedSettings = localStorage.getItem('dosth-settings')

        if (!savedSettings) {
          setDashboardTimezone('Asia/Kolkata')
          return
        }

        const parsed = JSON.parse(savedSettings)

        setDashboardTimezone(parsed?.general?.timezone === 'UTC' ? 'UTC' : 'Asia/Kolkata')
      } catch (error) {
        console.error('Could not read dashboard timezone:', error)
        setDashboardTimezone('Asia/Kolkata')
      }
    }

    updateTimezone()

    window.addEventListener('storage', updateTimezone)
    window.addEventListener('dosth-settings-updated', updateTimezone)

    return () => {
      window.removeEventListener('storage', updateTimezone)
      window.removeEventListener('dosth-settings-updated', updateTimezone)
    }
  }, [])

  useEffect(() => {
    const interval = window.setInterval(() => {
      setClockNow(new Date())
    }, 1000)

    return () => window.clearInterval(interval)
  }, [])

  /* -------------------------------------------------------
     BOOKING STATUS DISTRIBUTION
     Keep the existing status data, colours and calculations.
  ------------------------------------------------------- */

  const bookingStatusData = BOOKING_STATUSES.map((status) => {
    const rawCount = data?.bookings?.byStatus?.[status] ?? 0
    const count = Number(rawCount)

    return {
      key: status,
      name: status.replace(/_/g, ' '),
      value: Number.isFinite(count) ? Math.max(0, count) : 0,
      color: STATUS_COLORS[status],
    }
  })

  const visibleBookingStatusData = bookingStatusData.filter((item) => item.value > 0)

  const totalBookings = bookingStatusData.reduce((sum, item) => sum + item.value, 0)

  const bookingCounts = data?.bookings?.byStatus as Record<string, unknown> | undefined

  /* -------------------------------------------------------
     HELPER STATISTICS
  ------------------------------------------------------- */

  const helperCounts = mapDashboardHelperCounts(data?.helpers, data?.kyc)

  /* -------------------------------------------------------
     MAIN STATISTICS
  ------------------------------------------------------- */

  const stats: StatCardProps[] = [
    {
      title: 'Total Customers',
      value: data ? data.customers.total : 0,
      icon: Users,
      graphColor: 'var(--primary-color, #2563EB)',
      color: 'dashboard-indigo-chip',
      index: 0,
    },
    {
      title: 'Registered Helpers',
      value: helperCounts.total,
      icon: UserRoundCheck,
      graphColor: 'var(--primary-color, #2563EB)',
      color: 'dashboard-indigo-chip',
      index: 1,
    },
    {
      title: 'Verified Helpers',
      value: helperCounts.verified,
      icon: ShieldCheck,
      graphColor: 'var(--primary-color, #2563EB)',
      color: 'dashboard-green-chip',
      index: 2,
    },
    {
      title: 'Pending KYC',
      value: helperCounts.pendingKyc,
      icon: Clock,
      graphColor: 'var(--primary-color, #2563EB)',
      color: 'dashboard-amber-chip',
      index: 3,
    },
    {
      title: 'Active Helpers',
      value: helperCounts.active,
      icon: Wifi,
      graphColor: 'var(--primary-color, #2563EB)',
      color: 'dashboard-indigo-chip',
      index: 4,
    },
    {
      title: 'Active Bookings',
      value: getActiveBookingCount(bookingCounts),
      icon: CalendarCheck,
      graphColor: 'var(--primary-color, #2563EB)',
      color: 'dashboard-indigo-chip',
      index: 5,
    },
    {
      title: 'Pending Assignments',
      value: getPendingAssignmentCount(bookingCounts),
      icon: ClipboardList,
      graphColor: 'var(--primary-color, #2563EB)',
      color: 'dashboard-amber-chip',
      index: 6,
    },
    {
      title: 'Ongoing Jobs',
      value: getOngoingJobCount(bookingCounts),
      icon: BriefcaseBusiness,
      graphColor: 'var(--primary-color, #2563EB)',
      color: 'dashboard-indigo-chip',
      index: 7,
    },
    {
      title: 'Completed Bookings',
      value: data ? data.bookings.completedInRange : 0,
      icon: CheckCircle,
      graphColor: 'var(--primary-color, #2563EB)',
      color: 'dashboard-green-chip',
      index: 8,
    },
    {
      title: 'Cancelled Bookings',
      value: getCount(bookingCounts?.CANCELLED),
      icon: XCircle,
      graphColor: 'var(--primary-color, #2563EB)',
      color: 'dashboard-red-chip',
      index: 9,
    },
  ]

  /* -------------------------------------------------------
     OPERATIONAL METRICS
  ------------------------------------------------------- */

  const miniMetrics = [
    {
      title: 'Active Categories',
      value: getCount(data?.catalog?.activeCategories),
      icon: Layers,
      color: 'dashboard-indigo-chip',
    },
    {
      title: 'Inactive Categories',
      value: getCount(data?.catalog?.inactiveCategories),
      icon: FolderX,
      color: 'dashboard-neutral-chip',
    },
    {
      title: 'Unpriced Categories',
      value: getCount(data?.catalog?.categoriesWithoutCurrentRate),
      icon: FileWarning,
      color: 'dashboard-amber-chip',
    },
    {
      title: 'KYC In Review',
      value: getCount(data?.kyc?.inReview),
      icon: Clock,
      color: 'dashboard-amber-chip',
    },
    {
      title: 'KYC Approved',
      value: getCount(data?.kyc?.approved),
      icon: FolderCheck,
      color: 'dashboard-green-chip',
    },
    {
      title: 'KYC Rejected',
      value: getCount(data?.kyc?.rejected),
      icon: AlertCircle,
      color: 'dashboard-red-chip',
    },
  ]

  const maxMiniValue = Math.max(1, ...miniMetrics.map((metric) => metric.value))

  /* -------------------------------------------------------
     REVENUE DATA
  ------------------------------------------------------- */

  const totalRevenue = data?.payments?.grossCollectedInRange ?? 0
  const platformCommission = data?.earnings?.platformCommissionInRange ?? 0
  const helperEarnings = data?.earnings?.helperEarningsInRange ?? 0

  const dashboardTime = new Intl.DateTimeFormat('en-IN', {
    timeZone: dashboardTimezone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(clockNow)

  const dashboardDate = new Intl.DateTimeFormat('en-IN', {
    timeZone: dashboardTimezone,
    weekday: 'long',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(clockNow)

  const timezoneLabel = dashboardTimezone === 'UTC' ? 'UTC' : 'IST (UTC +05:30)'

  /* =======================================================
     DASHBOARD UI AND STYLES
  ======================================================= */

  return (
    <>
      <style>{`
        .dashboard-overview {
          --dashboard-bg: #F4F7FB;
          --dashboard-card: #FFFFFF;
          --dashboard-text: #17243A;
          --dashboard-primary: var(--primary-color, #2563EB);
          --dashboard-primary-strong: color-mix(in srgb, var(--primary-color, #2563EB) 82%, #10213D);
          --dashboard-border: #E1E8F1;
          --dashboard-muted: #68778D;
          --dashboard-primary-soft: color-mix(in srgb, var(--primary-color, #2563EB) 12%, white);
          --dashboard-amber: #C58A22;
          --dashboard-amber-soft: #FFF5DF;
          --dashboard-tooltip-bg: #FFFFFF;
          --dashboard-tooltip-border: #DCE5F0;
          --dashboard-tooltip-text: #17243A;
          position: relative;
          isolation: isolate;
          box-sizing: border-box;
          width: 100%;
          max-width: 100%;
          min-width: 0;
          min-height: calc(100vh - 4rem);
          overflow-x: clip;
          color: var(--dashboard-text);
          background: var(--dashboard-bg);
        }

        .dark .dashboard-overview {
          --dashboard-bg: #0B1424;
          --dashboard-card: #111F33;
          --dashboard-text: #F1F5FB;
          --dashboard-primary: var(--primary-color, #78A8FF);
          --dashboard-primary-strong: color-mix(in srgb, var(--primary-color, #78A8FF) 82%, #071326);
          --dashboard-border: #263750;
          --dashboard-muted: #A8B7CC;
          --dashboard-primary-soft: color-mix(in srgb, var(--primary-color, #78A8FF) 20%, #111F33);
          --dashboard-amber: #F0C36A;
          --dashboard-amber-soft: #3B3020;
          --dashboard-tooltip-bg: #14243A;
          --dashboard-tooltip-border: #30445F;
          --dashboard-tooltip-text: #F1F5FB;
          background: var(--dashboard-bg);
          color: var(--dashboard-text);
        }

        .dashboard-overview .dashboard-text {
          color: var(--dashboard-text);
        }

        .dashboard-overview .dashboard-muted {
          color: var(--dashboard-muted);
        }

        .dashboard-overview .dashboard-stat-card,
        .dashboard-overview .dashboard-panel,
        .dashboard-overview .dashboard-revenue-card-light {
          background: var(--dashboard-card);
          border-color: var(--dashboard-border);
        }

        .dashboard-overview .dashboard-mini-card {
          background: color-mix(in srgb, var(--dashboard-card) 88%, var(--dashboard-primary-soft));
          border-color: var(--dashboard-border);
        }

        .dashboard-overview .dashboard-indigo-chip {
          background: var(--dashboard-primary-soft);
          color: var(--dashboard-primary-strong);
        }

        .dashboard-overview .dashboard-amber-chip {
          background: var(--dashboard-amber-soft);
          color: var(--dashboard-amber);
        }

        .dashboard-overview .dashboard-green-chip {
          background: #E8F7EF;
          color: #168653;
        }

        .dark .dashboard-overview .dashboard-green-chip {
          background: #17392D;
          color: #68D6A0;
        }

        .dashboard-overview .dashboard-red-chip {
          background: #FDECEC;
          color: #D64545;
        }

        .dark .dashboard-overview .dashboard-red-chip {
          background: #432323;
          color: #FF8585;
        }

        .dashboard-overview .dashboard-neutral-chip {
          background: #EEF1F5;
          color: #657187;
        }

        .dark .dashboard-overview .dashboard-neutral-chip {
          background: #29384D;
          color: #C6D2E2;
        }

        /* Animated ambient background */

        .dashboard-overview::before {
          content: "";
          position: absolute;
          z-index: 0;
          pointer-events: none;
          inset: -18%;
          background:
            radial-gradient(circle at 12% 14%, color-mix(in srgb, var(--primary-color, #2563EB) 15%, transparent), transparent 31%),
            radial-gradient(circle at 88% 22%, color-mix(in srgb, var(--primary-color, #2563EB) 10%, transparent), transparent 32%),
            radial-gradient(circle at 55% 88%, color-mix(in srgb, var(--primary-color, #2563EB) 8%, transparent), transparent 38%);
          filter: blur(18px);
          animation: dashboardAmbient 20s ease-in-out infinite alternate;
          will-change: transform;
        }

        .dark .dashboard-overview::before {
          background:
            radial-gradient(circle at 12% 14%, color-mix(in srgb, var(--primary-color, #78A8FF) 20%, transparent), transparent 31%),
            radial-gradient(circle at 88% 22%, color-mix(in srgb, var(--primary-color, #78A8FF) 12%, transparent), transparent 32%),
            radial-gradient(circle at 55% 88%, color-mix(in srgb, var(--primary-color, #78A8FF) 16%, transparent), transparent 38%);
        }

        .dashboard-overview::after {
          content: "";
          position: absolute;
          z-index: 0;
          pointer-events: none;
          inset: 0;
          opacity: .12;
          background-image: radial-gradient(color-mix(in srgb, var(--primary-color, #2563EB) 38%, transparent) .7px, transparent .7px);
          background-size: 27px 27px;
        }

        .dark .dashboard-overview::after {
          opacity: .08;
          background-image: radial-gradient(color-mix(in srgb, var(--primary-color, #78A8FF) 48%, transparent) .7px, transparent .7px);
        }

        .dashboard-overview > * {
          position: relative;
          z-index: 1;
        }

        /* Header */

        .dashboard-header {
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          padding: 6px 12px;
gap: 4px;

          border: 1px solid var(--dashboard-border);
          border-radius: 16px;
          background: linear-gradient(110deg, color-mix(in srgb, var(--primary-color, #2563EB) 9%, transparent), transparent 55%), var(--dashboard-card);
          box-shadow: 0 5px 18px rgba(22,45,78,.045);
          animation: dashboardEnter .55s ease both;
        }

        .dark .dashboard-header {
          background: linear-gradient(110deg, color-mix(in srgb, var(--primary-color, #78A8FF) 14%, transparent), transparent 58%), var(--dashboard-card);
          box-shadow: 0 8px 24px rgba(0,0,0,.15);
        }

        .dashboard-header::before {
          content: "";
          position: absolute;
          inset: 0 auto 0 0;
          width: 4px;
          background: var(--dashboard-primary);
        }

        .dashboard-header-title {
          color: var(--dashboard-text);
          letter-spacing: -.035em;
        }

        .dashboard-eyebrow {
          color: var(--dashboard-primary-strong);
        }

        .dashboard-live-dot {
          background: var(--dashboard-primary);
          box-shadow: 0 0 0 4px var(--dashboard-primary-soft);
        }

        .dashboard-header-description {
          max-width: 680px;
          color: var(--dashboard-muted);
          line-height: 1.6;
        }

        .dashboard-header-controls {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px;
        }

        .dashboard-overview select {
          min-height: 42px;
          background: var(--dashboard-card);
          color: var(--dashboard-text);
          border: 1px solid var(--dashboard-border);
          border-radius: 9px;
        }

        .dashboard-overview select:focus {
          border-color: var(--dashboard-primary);
          outline: 0;
          box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary-color, #2563EB) 18%, transparent);
        }

        .dashboard-refresh-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 42px;
          min-height: 42px;
          background: var(--dashboard-primary-strong);
          color: #fff;
          border: 1px solid transparent;
          transition: transform .2s ease, box-shadow .2s ease, background .2s ease;
        }

        .dashboard-refresh-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 7px 16px color-mix(in srgb, var(--primary-color, #2563EB) 25%, transparent);
          background: var(--dashboard-primary-strong);
        }

        /* KPI cards */

        .dashboard-stat-card {
          min-height: 112px;
          border-radius: 13px;
          animation: dashboardEnter .6s cubic-bezier(.2,.7,.2,1) both;
          transition: transform .24s ease, box-shadow .24s ease, border-color .24s ease;
        }

        .dashboard-stat-card:hover {
          transform: translateY(-3px);
          border-color: var(--dashboard-primary);
          box-shadow: 0 12px 26px rgba(28,69,130,.10);
        }

        .dashboard-icon-wrap {
          transition: transform .24s ease;
        }

        .dashboard-stat-card:hover .dashboard-icon-wrap {
          transform: scale(1.07);
        }

        .dashboard-sparkline-wrap {
          width: 45%;
          min-width: 64px;
          max-width: 130px;
          height: 38px;
          overflow: hidden;
          opacity: .9;
          transition: transform .25s ease;
        }

        .dashboard-sparkline {
          display: block;
          width: 100%;
          height: 100%;
          overflow: visible;
        }

        .dashboard-sparkline-line {
          stroke-dasharray: 180;
          stroke-dashoffset: 180;
          animation: sparklineDraw 1.6s ease-out forwards;
          animation-delay: 180ms;
        }

        .dashboard-sparkline-area {
          opacity: 0;
          animation: sparklineFade 1s ease-out forwards;
          animation-delay: 400ms;
        }

        .dashboard-sparkline-dot {
          opacity: 0;
          animation: sparklineDot .4s ease-out forwards;
          animation-delay: 1.5s;
        }

        .dashboard-stat-card:hover .dashboard-sparkline-wrap {
          transform: translateY(-2px);
        }

        /* Operational metrics */

        .dashboard-mini-card {
          border-radius: 11px;
          animation: miniCardEnter .55s ease both;
          transition: transform .24s ease, box-shadow .24s ease, border-color .24s ease;
        }

        .dashboard-mini-card:hover {
          transform: translateY(-3px);
          border-color: var(--dashboard-primary);
          box-shadow: 0 9px 20px rgba(28,69,130,.09);
        }

        .dashboard-progress-track {
          position: relative;
          background: var(--dashboard-border);
        }

        .dashboard-progress-fill {
          transform-origin: left;
          background: linear-gradient(90deg, var(--dashboard-primary-strong), var(--dashboard-primary));
          animation: progressGrow .9s cubic-bezier(.2,.7,.2,1) both;
          border-radius: 999px;
        }

        /* Revenue cards */

        .dashboard-revenue-card {
          position: relative;
          overflow: hidden;
          isolation: isolate;
          animation: dashboardEnter .65s ease both;
          transition: transform .25s ease, box-shadow .25s ease;
        }

        .dashboard-revenue-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 14px 28px rgba(28,69,130,.14);
        }

        .dashboard-revenue-primary {
          background: linear-gradient(112deg, #102F5F 0%, color-mix(in srgb, var(--primary-color, #2563EB) 72%, #174A91) 58%, var(--primary-color, #2563EB) 100%);
        }

        .dark .dashboard-revenue-primary {
          background: linear-gradient(112deg, #102544 0%, color-mix(in srgb, var(--primary-color, #78A8FF) 50%, #173D70) 58%, color-mix(in srgb, var(--primary-color, #78A8FF) 70%, #24569A) 100%);
        }

        .dashboard-revenue-card::after {
          content: "";
          position: absolute;
          z-index: -1;
          top: -50%;
          left: -80%;
          width: 42%;
          height: 200%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.15), transparent);
          transform: rotate(20deg);
          animation: revenueShimmer 9s ease-in-out infinite;
          pointer-events: none;
        }

        .dashboard-wallet-illustration {
          width: 160px;
          min-width: 100px;
          opacity: .95;
          transition: transform .25s ease;
        }

        .dashboard-revenue-card:hover .dashboard-wallet-illustration {
          transform: translateY(-3px) scale(1.03);
        }

        /* Panels */

        .dashboard-panel {
          border-radius: 14px;
          animation: dashboardEnter .7s ease both;
          transition: transform .24s ease, box-shadow .24s ease;
        }

        .dashboard-panel:hover {
          box-shadow: 0 12px 26px rgba(28,69,130,.07);
        }

        .dashboard-chart {
          animation: chartEnter .75s ease both;
        }

        /* Animations */

        @keyframes sparklineDraw {
          to { stroke-dashoffset: 0; }
        }

        @keyframes sparklineFade {
          to { opacity: 1; }
        }

        @keyframes sparklineDot {
          to { opacity: 1; }
        }

        @keyframes dashboardAmbient {
          0% { transform: translate3d(-1.5%,-1%,0) scale(1); }
          100% { transform: translate3d(1.5%,2%,0) scale(1.045); }
        }

        @keyframes dashboardEnter {
          from { opacity: 0; transform: translateY(13px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes miniCardEnter {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes chartEnter {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes progressGrow {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }

        @keyframes revenueShimmer {
          0%, 72% { left: -80%; }
          100% { left: 140%; }
        }

        @media (min-width: 640px) {
          .dashboard-header {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }
        }

       @media (max-width: 640px) {
  .dashboard-header {
    padding: 14px 16px;
  }

          .dashboard-header-controls {
            width: 100%;
          }

          .dashboard-header-controls select {
            flex: 1;
            min-width: 0;
          }

          .dashboard-wallet-illustration {
            width: 105px;
            min-width: 82px;
          }

          .dashboard-overview {
            min-height: 100vh;
          }

          .dashboard-stat-card {
            min-height: 105px;
            padding: 12px;
          }

          .dashboard-sparkline-wrap {
            min-width: 48px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .dashboard-overview::before,
          .dashboard-stat-card,
          .dashboard-mini-card,
          .dashboard-sparkline-line,
          .dashboard-sparkline-area,
          .dashboard-sparkline-dot,
          .dashboard-progress-fill,
          .dashboard-revenue-card,
          .dashboard-revenue-card::after,
          .dashboard-panel,
          .dashboard-chart,
          .dashboard-header {
            animation: none !important;
          }

          .dashboard-sparkline-line {
            stroke-dashoffset: 0;
          }

          .dashboard-sparkline-area,
          .dashboard-sparkline-dot {
            opacity: 1;
          }

          .dashboard-stat-card,
          .dashboard-mini-card,
          .dashboard-icon-wrap,
          .dashboard-sparkline-wrap,
          .dashboard-revenue-card,
          .dashboard-panel,
          .dashboard-wallet-illustration,
          .dashboard-refresh-button {
            transition: none !important;
          }

          .dashboard-stat-card:hover,
          .dashboard-mini-card:hover,
          .dashboard-revenue-card:hover,
          .dashboard-panel:hover,
          .dashboard-refresh-button:hover {
            transform: none !important;
          }
        }
      `}</style>

      <div className="dashboard-overview w-full min-w-0 space-y-5 p-4 sm:p-5 lg:p-6">
        {/* Dashboard header */}

        <header className="dashboard-header">
          <div className="min-w-0">
            <div className="mb-2 flex items-center gap-2">
              <span className="dashboard-live-dot h-2 w-2 rounded-full" />

              <span className="dashboard-eyebrow text-[11px] font-bold uppercase tracking-[0.16em]">
                Admin Overview
              </span>
            </div>

            {/* <h1 className="dashboard-header-title text-2xl font-bold sm:text-[28px]">Dashboard</h1> */}

            <h1 className="dashboard-header-title text-xl font-bold sm:text-2xl">Dashboard</h1>

            {/* <p className="dashboard-header-description mt-1 text-sm">
              Monitor customer activity, helper availability, booking progress, and revenue
              performance across your selected date range.
            </p> */}
            {/* <div className="dashboard-muted mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm"> */}
            <div className="dashboard-muted mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
              <div className="flex items-center gap-2">
                <Clock size={15} className="dashboard-eyebrow" />

                <span className="dashboard-text font-semibold tabular-nums">{dashboardTime}</span>

                <span className="text-xs font-medium">{timezoneLabel}</span>
              </div>

              <span className="hidden text-xs sm:inline">•</span>

              <span className="text-xs">{dashboardDate}</span>
            </div>
          </div>

          <div className="dashboard-header-controls shrink-0">
            <select
              value={dateRangeDays}
              onChange={(event) => setDateRangeDays(event.target.value)}
              aria-label="Dashboard date range"
              className="cursor-pointer rounded-lg border px-3 py-2.5 text-sm font-medium shadow-sm outline-none"
            >
              <option value="7">Last 7 Days</option>
              <option value="30">Last 30 Days</option>
              <option value="90">Last 90 Days</option>
              <option value="365">Last 1 Year</option>
            </select>

            <button
              type="button"
              onClick={() => void fetchDashboard()}
              disabled={loading}
              title="Refresh"
              aria-label="Refresh dashboard"
              className="dashboard-refresh-button rounded-lg p-2.5 shadow-sm disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RefreshCw size={19} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>
        </header>

        {/* Error message */}

        {error && (
          <div className="dashboard-panel flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
            <AlertCircle size={19} className="shrink-0" />

            <span className="min-w-0 break-words">{error}</span>

            <button
              type="button"
              onClick={() => void fetchDashboard()}
              disabled={loading}
              className="ml-auto shrink-0 font-semibold underline disabled:opacity-50"
            >
              Retry
            </button>
          </div>
        )}

        {/* Main statistic cards */}

        <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
          {stats.map((item, index) => (
            <StatCard
              key={item.title}
              title={item.title}
              value={loading ? '...' : item.value}
              icon={item.icon}
              color={item.color}
              graphColor={item.graphColor}
              index={index}
            />
          ))}
        </div>

        {/* Revenue cards */}

        <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
          {/* Total revenue */}

          <div className="dashboard-revenue-card dashboard-revenue-primary min-w-0 rounded-xl p-6 text-white shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white/90">
                  Total Revenue (Gross in Range)
                </p>

                <h2 className="mt-2 break-words text-3xl font-bold">
                  ₹{loading ? '...' : formatCurrency(Number(totalRevenue))}
                </h2>

                <p className="mt-2 text-sm text-white/90">
                  Paid bookings: {loading ? '...' : (data?.payments?.paidInRangeCount ?? 0)}
                </p>
              </div>

              <div className="shrink-0 rounded-2xl border border-white/20 bg-white/10 p-4">
                <Layers size={34} strokeWidth={1.7} />
              </div>
            </div>
          </div>

          {/* Platform commission */}

          <div className="dashboard-revenue-card dashboard-revenue-card-light relative flex min-h-[150px] min-w-0 items-center justify-between rounded-xl border p-6 shadow-sm">
            <div className="relative z-10 min-w-0">
              <div className="flex items-center gap-3">
                <div className="dashboard-indigo-chip shrink-0 rounded-lg p-2">
                  <Layers size={22} />
                </div>

                <p className="dashboard-muted text-sm font-semibold">
                  Platform Commission (in Range)
                </p>
              </div>

              <h2 className="dashboard-text mt-3 break-words text-3xl font-bold">
                ₹{loading ? '...' : formatCurrency(Number(platformCommission))}
              </h2>

              <p className="dashboard-muted mt-2 text-sm">
                Helper earnings: ₹{loading ? '...' : formatCurrency(Number(helperEarnings))}
              </p>
            </div>

            {/* Wallet illustration */}

            <div className="dashboard-wallet-illustration relative z-10 ml-3 flex shrink-0 items-center justify-center">
              <svg
                viewBox="0 0 180 140"
                width="180"
                height="140"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Wallet illustration"
              >
                <ellipse
                  cx="95"
                  cy="119"
                  rx="73"
                  ry="10"
                  fill="var(--primary-color, #2563EB)"
                  opacity=".12"
                />

                <path
                  d="M35 42L115 17C122 15 129 19 132 26L142 49"
                  stroke="var(--primary-color, #2563EB)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <path d="M44 43L111 23C117 21 123 24 126 30L133 48" fill="#DCEBFF" />

                <rect
                  x="27"
                  y="43"
                  width="121"
                  height="77"
                  rx="13"
                  fill="var(--primary-color, #2563EB)"
                />

                <path
                  d="M27 57C27 50 33 44 40 44H135C142 44 148 50 148 57V107C148 114 142 120 135 120H40C33 120 27 114 27 107V57Z"
                  fill="var(--primary-color, #2563EB)"
                />

                <path
                  d="M27 63H148V103H27V63Z"
                  fill="color-mix(in srgb, var(--primary-color, #2563EB) 35%, #102F5F)"
                  opacity=".45"
                />

                <path
                  d="M112 62H155C161 62 166 67 166 73V91C166 97 161 102 155 102H112C103 102 96 95 96 82C96 69 103 62 112 62Z"
                  fill="#F0C36A"
                />

                <path
                  d="M112 68H155C158 68 160 70 160 73V91C160 94 158 96 155 96H112C105 96 101 91 101 82C101 73 105 68 112 68Z"
                  fill="#FFF4D8"
                />

                <circle cx="119" cy="82" r="6" fill="var(--primary-color, #2563EB)" />

                <path
                  d="M48 43L117 24"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity=".45"
                />

                <path
                  d="M43 54H73"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity=".35"
                />

                <circle cx="142" cy="31" r="13" fill="#FFF4D8" />

                <path
                  d="M142 24V38M136 28H146C149 28 149 33 146 33H138C135 33 135 38 138 38H148"
                  stroke="var(--primary-color, #2563EB)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Operational breakdown and booking status */}

        <div className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-5">
          {/* Operational breakdown */}

          <div className="dashboard-panel dashboard-revenue-card-light min-w-0 rounded-xl border p-5 shadow-sm xl:col-span-3">
            <div className="mb-5 flex items-center gap-3">
              <div className="dashboard-indigo-chip shrink-0 rounded-lg p-2">
                <Layers size={21} />
              </div>

              <div className="min-w-0">
                <h2 className="dashboard-text text-base font-semibold">Operational Breakdown</h2>

                <p className="dashboard-muted text-sm">Catalog and Verification Status</p>
              </div>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-3">
              {miniMetrics.slice(0, 3).map((metric, index) => (
                <MiniMetric
                  key={metric.title}
                  title={metric.title}
                  value={loading ? 0 : metric.value}
                  icon={metric.icon}
                  color={metric.color}
                  index={index}
                  maxValue={maxMiniValue}
                />
              ))}
            </div>

            <div className="mt-3 grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-3">
              {miniMetrics.slice(3).map((metric, index) => (
                <MiniMetric
                  key={metric.title}
                  title={metric.title}
                  value={loading ? 0 : metric.value}
                  icon={metric.icon}
                  color={metric.color}
                  index={index + 3}
                  maxValue={maxMiniValue}
                />
              ))}
            </div>
          </div>

          {/* Booking status distribution */}

          <div className="dashboard-panel dashboard-chart dashboard-revenue-card-light min-w-0 rounded-xl border p-5 shadow-sm xl:col-span-2">
            <div className="mb-4 flex items-center gap-3">
              <div className="dashboard-indigo-chip shrink-0 rounded-lg p-2">
                <CalendarCheck size={21} />
              </div>

              <div className="min-w-0">
                <h2 className="dashboard-text text-base font-semibold">
                  Booking Status Distribution
                </h2>

                <p className="dashboard-muted text-sm">
                  Booking breakdown across {BOOKING_STATUSES.length} statuses
                </p>
              </div>
            </div>

            <div className="flex min-w-0 flex-col items-center justify-between gap-4 sm:flex-row xl:flex-col 2xl:flex-row">
              {/* Donut chart */}

              <div className="h-[210px] w-full min-w-0 sm:w-1/2 xl:w-full 2xl:w-1/2">
                {totalBookings > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={visibleBookingStatusData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={53}
                        outerRadius={83}
                        paddingAngle={3}
                        stroke="transparent"
                        isAnimationActive
                        animationBegin={200}
                        animationDuration={1200}
                        animationEasing="ease-out"
                      >
                        {visibleBookingStatusData.map((entry) => (
                          <Cell key={entry.key} fill={entry.color} />
                        ))}
                      </Pie>

                      <Tooltip
                        formatter={(value, name) => [
                          Number(value ?? 0).toLocaleString('en-IN'),
                          String(name),
                        ]}
                        contentStyle={{
                          backgroundColor: 'var(--dashboard-tooltip-bg)',
                          border: '1px solid var(--dashboard-tooltip-border)',
                          borderRadius: '10px',
                          color: 'var(--dashboard-tooltip-text)',
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <div className="text-center">
                      <div
                        className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border-[15px]"
                        style={{ borderColor: 'var(--dashboard-border)' }}
                      >
                        <span className="dashboard-muted text-xl font-bold">0</span>
                      </div>

                      <p className="dashboard-muted mt-3 text-xs">No booking data</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Status legend */}

              <div className="flex w-full min-w-0 flex-col gap-3 sm:w-1/2 xl:w-full 2xl:w-1/2">
                {bookingStatusData.map((item) => {
                  const percentage =
                    totalBookings > 0 ? Math.round((item.value / totalBookings) * 100) : 0

                  return (
                    <div key={item.key} className="flex min-w-0 items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          className="h-3 w-3 shrink-0 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />

                        <span className="dashboard-muted truncate text-sm">{item.name}</span>
                      </div>

                      <span className="dashboard-text shrink-0 text-sm font-bold">
                        {percentage}%
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
