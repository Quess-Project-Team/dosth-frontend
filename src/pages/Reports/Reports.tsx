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
    <div className="reports-page min-h-full space-y-6 bg-slate-50 p-4 md:p-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="reports-icon flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary shadow-sm">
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
            className="btn-primary flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold shadow-sm disabled:opacity-50"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            <span>Generate Report</span>
          </button>

          <button
            onClick={handleExportCsv}
            disabled={downloadingCsv}
            className="btn-primary flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold shadow-sm disabled:opacity-50"
          >
            <Download size={14} />
            <span>{downloadingCsv ? 'Downloading...' : 'Export CSV'}</span>
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="reports-error flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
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
              className={`reports-type-card flex flex-col justify-between rounded-2xl border p-4 text-left shadow-xs transition ${
                isSelected
                  ? 'selected border-[var(--primary-color)] bg-primary-soft ring-2 ring-[var(--primary-color)]'
                  : 'border-slate-200 bg-white hover:border-[var(--primary-color)] hover:bg-primary-soft'
              }`}
            >
              <div>
                <div
                  className={`reports-type-icon flex h-9 w-9 items-center justify-center rounded-xl ${t.color}`}
                >
                  <Icon size={18} />
                </div>

                <h3 className="mt-3 text-sm font-bold text-slate-900">{t.label}</h3>

                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
                  {t.description}
                </p>
              </div>
            </button>
          )
        })}
      </div>

      {/* Filter Parameters */}
      <div className="reports-filters flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-600">From:</span>

            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              // className="reports-date-input rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-800 outline-none"
              className="reports-date-input rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-800 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-600">To:</span>

            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              // className="reports-date-input rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-800 outline-none"
              className="reports-date-input rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-800 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
            />
          </div>

          {/* Quick Presets */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPresetRange(7)}
              // className="reports-preset rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-200"
              className="reports-preset rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-primary-soft hover:text-primary"
            >
              7D
            </button>

            <button
              onClick={() => setPresetRange(30)}
              // className="reports-preset rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-200"
              className="reports-preset rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-primary-soft hover:text-primary"
            >
              30D
            </button>

            <button
              onClick={() => setPresetRange(90)}
              // className="reports-preset rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-200"
              className="reports-preset rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-primary-soft hover:text-primary"
            >
              90D
            </button>

            <button
              onClick={() => setPresetRange(365)}
              className="reports-preset rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-200"
            >
              1Y
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-slate-600">Group By:</span>

          <div className="reports-group-control flex rounded-xl bg-slate-100 p-1">
            {(['day', 'week', 'month'] as ReportGroupBy[]).map((mode) => (
              <button
                key={mode}
                onClick={() => setGroupBy(mode)}
                className={`reports-group-button rounded-lg px-3 py-1 text-xs font-semibold capitalize transition ${
                  groupBy === mode
                    ? 'active bg-primary text-white shadow-xs'
                    : 'text-slate-500 hover:bg-primary-soft hover:text-primary'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Report Data Table */}
      <div className="reports-table-card overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        {/* <div className="reports-table-header flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-6 py-4"> */}
        <div className="reports-table-header flex items-center justify-between border-b border-slate-100 bg-primary-soft px-6 py-4">
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              {REPORT_TYPES.find((t) => t.id === selectedType)?.label} Data Table
            </h2>

            <p className="mt-0.5 text-xs text-slate-500">
              Generated{' '}
              {reportData?.generatedAt
                ? new Date(reportData.generatedAt).toLocaleString()
                : 'just now'}{' '}
              • Grouped by {groupBy}
            </p>
          </div>

          <span className="reports-row-count rounded-full bg-slate-200 px-2.5 py-0.5 font-mono text-[11px] text-slate-700">
            {rawRows.length} rows
          </span>
        </div>

        {loading ? (
          <div className="reports-empty-state p-14 text-center text-slate-500">
            {/* <RefreshCw size={24} className="mx-auto mb-2 animate-spin text-blue-600" />*/}
            <RefreshCw size={24} className="mx-auto mb-2 animate-spin text-primary" />
            <p className="text-sm font-medium">Aggregating telemetry from database...</p>
          </div>
        ) : rawRows.length === 0 ? (
          <div className="reports-empty-state p-14 text-center text-slate-500">
            <FileSpreadsheet size={32} className="mx-auto mb-2 text-slate-300" />

            <p className="text-sm font-medium">No records found for the selected date range.</p>

            <p className="mt-1 text-xs text-slate-400">
              Try expanding the range or choosing another report type.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="reports-data-table w-full text-left text-xs">
              {/* <thead className="border-b border-slate-100 bg-slate-50/75 font-semibold text-slate-600"> */}
              <thead className="border-b border-slate-100 bg-primary-soft font-semibold text-slate-600">
                <tr>
                  {tableHeaders.map((header) => (
                    <th
                      key={header}
                      className="whitespace-nowrap px-5 py-3 font-bold uppercase tracking-wider"
                    >
                      {header.replace(/_/g, ' ')}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 text-slate-700">
                {rawRows.map((row, idx) => (
                  // <tr key={idx} className="transition hover:bg-slate-50/80">
                  <tr key={idx} className="transition hover:bg-[var(--primary-color-soft)]">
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
                          className="whitespace-nowrap px-5 py-3 font-medium text-slate-900"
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
        <div className="reports-definitions rounded-xl border border-slate-200 bg-white p-4">
          <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            Field Definitions
          </h4>

          <div className="grid grid-cols-1 gap-3 text-xs text-slate-600 sm:grid-cols-2 md:grid-cols-3">
            {Object.entries(reportData.definitions).map(([field, def]) => (
              <div
                key={field}
                className="reports-definition-item rounded-lg border border-slate-100 bg-slate-50 p-2.5"
              >
                <span className="block font-mono text-[11px] font-semibold text-slate-800">
                  {field}
                </span>

                <span className="mt-0.5 block text-slate-500">{def}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Dark Theme Styles */}
      <style>{`
        .dark .reports-page {
          background-color: #0f172a;
          color: #e2e8f0;
        }

        /* Page heading */
        .dark .reports-page h1,
        .dark .reports-page h2,
        .dark .reports-page h3,
        .dark .reports-page h4 {
          color: #f1f5f9;
        }

        .dark .reports-page p,
        .dark .reports-page span {
          color: #94a3b8;
        }
.dark .reports-icon {
  background-color: var(--primary-color-soft);
  color: var(--primary-color);
}

       .dark .reports-page button:not(.btn-primary) {
  border-color: #334155;
}

.dark .reports-page button:not(.btn-primary):not(.selected):not(.active) {
  color: #cbd5e1;
}

.dark .reports-page button:not(.btn-primary):not(.selected):not(.active):hover {
  background-color: #334155;
}

        /* Report type cards */
        .dark .reports-type-card {
          background-color: #1e293b;
          border-color: #334155;
        }

        .dark .reports-type-card:hover {
          background-color: #273449;
          border-color: #475569;
        }

       .dark .reports-type-card.selected {
  background-color: var(--primary-color-soft);
  border-color: var(--primary-color);
  color: var(--primary-color);
}

.dark .reports-type-card.selected h3 {
  color: var(--primary-color);
}

.dark .reports-type-card.selected p {
  color: #cbd5e1;
}

        /* Icon backgrounds */
        .dark .reports-type-icon.bg-emerald-50 {
          background-color: #064e3b;
          color: #6ee7b7;
        }

        .dark .reports-type-icon.bg-blue-50 {
          background-color: #1e3a8a;
          color: #93c5fd;
        }

        .dark .reports-type-icon.bg-purple-50 {
          background-color: #581c87;
          color: #d8b4fe;
        }

        .dark .reports-type-icon.bg-amber-50 {
          background-color: #78350f;
          color: #fcd34d;
        }

        .dark .reports-type-icon.bg-rose-50 {
          background-color: #881337;
          color: #fda4af;
        }

        /* Filters */
        .dark .reports-filters {
          background-color: #1e293b;
          border-color: #334155;
        }

        .dark .reports-date-input {
          background-color: #0f172a;
          border-color: #475569;
          color: #e2e8f0;
          color-scheme: dark;
        }
.dark .reports-date-input:focus {
  border-color: var(--primary-color);
  outline: none;
  box-shadow: 0 0 0 4px var(--primary-color-soft);
}

        .dark .reports-preset,
        .dark .reports-group-control {
          background-color: #334155;
        }

       .dark .reports-group-button.active {
  background-color: var(--primary-color);
  color: #ffffff;
  border-color: var(--primary-color);
}

        /* Table */
        .dark .reports-table-card {
          background-color: #1e293b;
          border-color: #334155;
        }

        .dark .reports-table-header {
          background-color: #273449;
          border-color: #334155;
        }

        .dark .reports-row-count {
          background-color: #334155;
          color: #cbd5e1;
        }

        .dark .reports-data-table thead {
          background-color: #273449;
          border-color: #334155;
          color: #cbd5e1;
        }

        .dark .reports-data-table tbody {
          color: #cbd5e1;
        }

        .dark .reports-data-table tbody tr {
          border-color: #334155;
        }

      .dark .reports-data-table tbody tr:hover {
  background-color: var(--primary-color-soft);
}

        .dark .reports-data-table tbody td {
          color: #e2e8f0;
        }

        /* Loading and empty states */
        .dark .reports-empty-state {
          background-color: #1e293b;
          color: #94a3b8;
        }

        .dark .reports-empty-state svg.text-slate-300 {
          color: #64748b;
        }

        /* Field definitions */
        .dark .reports-definitions {
          background-color: #1e293b;
          border-color: #334155;
        }

        .dark .reports-definition-item {
          background-color: #273449;
          border-color: #334155;
        }

        .dark .reports-definition-item span:first-child {
          color: #e2e8f0;
        }

        .dark .reports-definition-item span:last-child {
          color: #94a3b8;
        }

        /* Error message */
        .dark .reports-error {
          background-color: #450a0a;
          border-color: #7f1d1d;
          color: #fecaca;
        }

        .dark .reports-error span {
          color: #fecaca;
        }

       /* Primary buttons in dark mode */
.dark .reports-page button.btn-primary {
  background-color: var(--primary-color);
  color: #ffffff;
  border-color: var(--primary-color);
}

.dark .reports-page button.btn-primary:hover {
  background-color: var(--primary-color);
  filter: brightness(0.9);
}
  /* Dynamic primary colour focus */
.reports-page input:focus,
.reports-page select:focus,
.reports-page textarea:focus {
  border-color: var(--primary-color) !important;
  box-shadow: 0 0 0 4px var(--primary-color-soft) !important;
  outline: none !important;
}

.dark .reports-page input:focus,
.dark .reports-page select:focus,
.dark .reports-page textarea:focus {
  border-color: var(--primary-color) !important;
  box-shadow: 0 0 0 4px var(--primary-color-soft) !important;
}
      `}</style>
    </div>
  )
}
