import { useEffect, useState } from 'react'
import {
  ChartNoAxesCombined,
  Download,
  Calendar,
  Layers,
  DollarSign,
  Users,
  CreditCard,
  RefreshCw,
  AlertCircle,
  FileSpreadsheet,
} from 'lucide-react'

import { fetchJsonReport, downloadCsvReport } from '../../services/reportService'
import type { AdminReportResponse, ReportGroupBy, ReportType } from '../../types/report.types'

const REPORT_TYPES: Array<{
  id: ReportType
  label: string
  description: string
  icon: typeof DollarSign
  color: string
}> = [
  {
    id: 'REVENUE_SUMMARY',
    label: 'Revenue Summary',
    description: 'Gross revenue, platform commission, helper earnings and deductions',
    icon: DollarSign,
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    id: 'BOOKINGS_SUMMARY',
    label: 'Bookings Volume',
    description: 'Completed, cancelled, in-progress jobs and assignment fulfillment',
    icon: Calendar,
    color: 'bg-blue-50 text-blue-600',
  },
  {
    id: 'CATEGORY_PERFORMANCE',
    label: 'Category Performance',
    description: 'Service demand, hourly rates, and volume breakdown by catalog service',
    icon: Layers,
    color: 'bg-purple-50 text-purple-600',
  },
  {
    id: 'HELPER_PERFORMANCE',
    label: 'Helper Performance',
    description: 'Fulfillment counts, client ratings, active hours, and helper earnings',
    icon: Users,
    color: 'bg-amber-50 text-amber-600',
  },
  {
    id: 'PAYMENT_RECONCILIATION',
    label: 'Payment Reconciliation',
    description: 'Gateway settlements, processing fees, failed authorizations, and refunds',
    icon: CreditCard,
    color: 'bg-rose-50 text-rose-600',
  },
]

function formatDate(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export default function Reports() {
  const [selectedType, setSelectedType] = useState<ReportType>('REVENUE_SUMMARY')
  const [groupBy, setGroupBy] = useState<ReportGroupBy>('day')

  const now = new Date()
  const past30 = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)

  const [fromDate, setFromDate] = useState(formatDate(past30))
  const [toDate, setToDate] = useState(formatDate(now))

  const [reportData, setReportData] = useState<AdminReportResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [downloadingCsv, setDownloadingCsv] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadReport = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetchJsonReport({
        type: selectedType,
        from: fromDate || undefined,
        to: toDate || undefined,
        groupBy,
      })
      setReportData(res)
    } catch (err: unknown) {
      const msg =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: unknown }).message)
          : 'Failed to generate report'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadReport()
  }, [selectedType, groupBy])

  const handleExportCsv = async () => {
    setDownloadingCsv(true)
    try {
      await downloadCsvReport({
        type: selectedType,
        from: fromDate || undefined,
        to: toDate || undefined,
        groupBy,
      })
    } catch (err: unknown) {
      alert('Failed to download CSV: ' + (err instanceof Error ? err.message : String(err)))
    } finally {
      setDownloadingCsv(false)
    }
  }

  const setPresetRange = (days: number) => {
    const end = new Date()
    const start = new Date(end.getTime() - days * 24 * 60 * 60 * 1000)
    setFromDate(formatDate(start))
    setToDate(formatDate(end))
  }

  // Parse tabular data if backend returned an array of objects
  const rawRows = Array.isArray(reportData?.data)
    ? (reportData.data as Array<Record<string, unknown>>)
    : []

  const tableHeaders = rawRows.length > 0 ? Object.keys(rawRows[0]) : []

  return (
    <div className="min-h-full space-y-6 bg-slate-50 p-4 md:p-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 shadow-sm">
            <ChartNoAxesCombined className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Reports & Analytics
            </h1>
            <p className="text-sm text-slate-500">
              Generate detailed platform metrics and export reconciliation CSV statements.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={loadReport}
            disabled={loading}
            className="flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 shadow-sm disabled:opacity-50"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            <span>Generate Report</span>
          </button>
          <button
            onClick={handleExportCsv}
            disabled={downloadingCsv}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-700 shadow-sm disabled:opacity-50"
          >
            <Download size={14} />
            <span>{downloadingCsv ? 'Downloading...' : 'Export CSV'}</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>
          <button onClick={loadReport} className="ml-auto font-semibold underline">
            Retry
          </button>
        </div>
      )}

      {/* Report Type Selector Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {REPORT_TYPES.map((t) => {
          const Icon = t.icon
          const isSelected = selectedType === t.id
          return (
            <button
              key={t.id}
              onClick={() => setSelectedType(t.id)}
              className={`flex flex-col justify-between rounded-2xl p-4 text-left transition border shadow-xs ${
                isSelected
                  ? 'border-blue-600 bg-blue-50/50 ring-2 ring-blue-600'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
              }`}
            >
              <div>
                <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${t.color}`}>
                  <Icon size={18} />
                </div>
                <h3 className="mt-3 font-bold text-sm text-slate-900">{t.label}</h3>
                <p className="mt-1 text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  {t.description}
                </p>
              </div>
            </button>
          )
        })}
      </div>

      {/* Filter Parameters */}
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-600">From:</span>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-800 outline-none"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-600">To:</span>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-800 outline-none"
            />
          </div>

          {/* Quick presets */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPresetRange(7)}
              className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-200"
            >
              7D
            </button>
            <button
              onClick={() => setPresetRange(30)}
              className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-200"
            >
              30D
            </button>
            <button
              onClick={() => setPresetRange(90)}
              className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-200"
            >
              90D
            </button>
            <button
              onClick={() => setPresetRange(365)}
              className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-200"
            >
              1Y
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-slate-600">Group By:</span>
          <div className="flex rounded-xl bg-slate-100 p-1">
            {(['day', 'week', 'month'] as ReportGroupBy[]).map((mode) => (
              <button
                key={mode}
                onClick={() => setGroupBy(mode)}
                className={`rounded-lg px-3 py-1 text-xs font-semibold capitalize transition ${
                  groupBy === mode
                    ? 'bg-white text-blue-700 shadow-xs'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Report Data Table / Preview */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="border-b border-slate-100 bg-slate-50/80 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-sm text-slate-900">
              {REPORT_TYPES.find((t) => t.id === selectedType)?.label} Data Table
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Generated{' '}
              {reportData?.generatedAt
                ? new Date(reportData.generatedAt).toLocaleString()
                : 'just now'}{' '}
              • Grouped by {groupBy}
            </p>
          </div>
          <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-[11px] font-mono text-slate-700">
            {rawRows.length} rows
          </span>
        </div>

        {loading ? (
          <div className="p-14 text-center text-slate-500">
            <RefreshCw size={24} className="mx-auto animate-spin text-blue-600 mb-2" />
            <p className="text-sm font-medium">Aggregating telemetry from database...</p>
          </div>
        ) : rawRows.length === 0 ? (
          <div className="p-14 text-center text-slate-500">
            <FileSpreadsheet size={32} className="mx-auto text-slate-300 mb-2" />
            <p className="text-sm font-medium">No records found for the selected date range.</p>
            <p className="text-xs text-slate-400 mt-1">
              Try expanding the range or choosing another report type.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50/75 font-semibold text-slate-600 border-b border-slate-100">
                <tr>
                  {tableHeaders.map((header) => (
                    <th
                      key={header}
                      className="px-5 py-3 whitespace-nowrap uppercase tracking-wider font-bold"
                    >
                      {header.replace(/_/g, ' ')}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {rawRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/80 transition">
                    {tableHeaders.map((header) => {
                      const val = row[header]
                      const displayVal =
                        typeof val === 'number'
                          ? Number(val).toLocaleString()
                          : val !== null && val !== undefined
                            ? String(val)
                            : '—'
                      return (
                        <td
                          key={header}
                          className="px-5 py-3 whitespace-nowrap font-medium text-slate-900"
                        >
                          {displayVal}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Metric Definitions Footer */}
      {reportData?.definitions && Object.keys(reportData.definitions).length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            Field Definitions
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs text-slate-600">
            {Object.entries(reportData.definitions).map(([field, def]) => (
              <div key={field} className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                <span className="font-semibold text-slate-800 font-mono text-[11px] block">
                  {field}
                </span>
                <span className="text-slate-500 mt-0.5 block">{def}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
