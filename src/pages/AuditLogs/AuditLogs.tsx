
import { useEffect, useMemo, useState } from 'react'
import {
  ClipboardList,
  Search,
  Download,
  AlertTriangle,
  Info,
  User,
  Eye,
  X,
  Copy,
  Check,
  ArrowRight,
  Filter,
  Server,
  Lock,
} from 'lucide-react'

import { initialAuditLogs } from '../../data/auditData'
import type {
  AuditDateFilter,
  AuditEntityType,
  AuditLogItem,
  AuditSeverity,
} from '../../types/audit.types'

const AUDIT_STORAGE_KEY = 'dosth_admin_audit_logs'

function loadAuditLogs(): AuditLogItem[] {
  if (typeof window === 'undefined') return initialAuditLogs

  try {
    const raw = localStorage.getItem(AUDIT_STORAGE_KEY)
    if (!raw) return initialAuditLogs

    const parsed = JSON.parse(raw) as AuditLogItem[]
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : initialAuditLogs
  } catch {
    return initialAuditLogs
  }
}

const severityConfig: Record<
  AuditSeverity,
  { label: string; bg: string; text: string; ring: string; icon: typeof Info }
> = {
  INFO: {
    label: 'Info',
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    ring: 'ring-blue-600/20',
    icon: Info,
  },
  WARNING: {
    label: 'Warning',
    bg: 'bg-amber-50',
    text: 'text-amber-800',
    ring: 'ring-amber-600/20',
    icon: AlertTriangle,
  },
  CRITICAL: {
    label: 'Critical',
    bg: 'bg-rose-50',
    text: 'text-rose-700',
    ring: 'ring-rose-600/20',
    icon: AlertTriangle,
  },
}

export default function AuditLogs() {
  const [logs] = useState<AuditLogItem[]>(loadAuditLogs)
  const [search, setSearch] = useState('')
  const [entityFilter, setEntityFilter] = useState<'ALL' | AuditEntityType>('ALL')
  const [severityFilter, setSeverityFilter] = useState<'ALL' | AuditSeverity>('ALL')
  const [dateFilter, setDateFilter] = useState<AuditDateFilter>('ALL')
  const [selectedLog, setSelectedLog] = useState<AuditLogItem | null>(null)
  const [copiedJson, setCopiedJson] = useState(false)

  useEffect(() => {
    localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(logs))
  }, [logs])

  const filteredLogs = useMemo(() => {
    const now = Date.now()
    const oneDay = 24 * 60 * 60 * 1000
    const oneWeek = 7 * oneDay
    const oneMonth = 30 * oneDay

    return logs.filter((log) => {
      const logTime = new Date(log.timestamp).getTime()

      if (dateFilter === 'TODAY' && now - logTime > oneDay) return false
      if (dateFilter === 'WEEK' && now - logTime > oneWeek) return false
      if (dateFilter === 'MONTH' && now - logTime > oneMonth) return false

      if (entityFilter !== 'ALL' && log.entityType !== entityFilter) return false
      if (severityFilter !== 'ALL' && log.severity !== severityFilter) return false

      if (search.trim()) {
        const query = search.toLowerCase()

        const matchSearch =
          log.actor.name.toLowerCase().includes(query) ||
          log.actor.email.toLowerCase().includes(query) ||
          log.actionLabel.toLowerCase().includes(query) ||
          log.entityName.toLowerCase().includes(query) ||
          log.entityId.toLowerCase().includes(query) ||
          log.ipAddress.includes(query) ||
          log.id.toLowerCase().includes(query)

        if (!matchSearch) return false
      }

      return true
    })
  }, [logs, search, entityFilter, severityFilter, dateFilter])

  const totalEvents = logs.length
  const criticalEvents = logs.filter((l) => l.severity === 'CRITICAL').length
  const securityEvents = logs.filter((l) => l.entityType === 'AUTH').length
  const uniqueActors = new Set(logs.map((l) => l.actor.id)).size

  const exportCSV = () => {
    const headers = [
      'Event ID',
      'Timestamp',
      'Actor',
      'Role',
      'Action',
      'Target Entity',
      'Severity',
      'IP Address',
    ]

    const rows = filteredLogs.map((l) => [
      l.id,
      new Date(l.timestamp).toLocaleString(),
      `"${l.actor.name} (${l.actor.email})"`,
      l.actor.role,
      `"${l.actionLabel}"`,
      `"${l.entityName} (${l.entityId})"`,
      l.severity,
      l.ipAddress,
    ])

    const csvContent = [
      headers.join(','),
      ...rows.map((r) => r.join(',')),
    ].join('\n')

    const blob = new Blob([csvContent], {
      type: 'text/csv;charset=utf-8;',
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = `dosth-audit-logs-${new Date().toISOString().slice(0, 10)}.csv`
    link.click()

    URL.revokeObjectURL(url)
  }

  const handleCopyJson = async () => {
    if (!selectedLog) return

    try {
      await navigator.clipboard.writeText(
        JSON.stringify(selectedLog, null, 2)
      )

      setCopiedJson(true)
      setTimeout(() => setCopiedJson(false), 2000)
    } catch {
      console.error('Unable to copy JSON')
    }
  }

  return (
    <>
      {/* Hide all scrollbars without disabling scrolling */}
      <style>{`
        html,
        body,
        #root {
          scrollbar-width: none !important;
          -ms-overflow-style: none !important;
        }

        html::-webkit-scrollbar,
        body::-webkit-scrollbar,
        #root::-webkit-scrollbar {
          display: none !important;
          width: 0 !important;
          height: 0 !important;
        }

        .audit-logs-page,
        .audit-logs-page * {
          scrollbar-width: none !important;
          -ms-overflow-style: none !important;
        }

        .audit-logs-page::-webkit-scrollbar,
        .audit-logs-page *::-webkit-scrollbar {
          display: none !important;
          width: 0 !important;
          height: 0 !important;
        }
      `}</style>

      <div className="audit-logs-page space-y-6">

        {/* Header Banner */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700 shadow-sm">
              <ClipboardList className="h-6 w-6" />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Audit Logs
              </h1>

              <p className="text-sm text-slate-500">
                Immutable historical record of administrative actions, role updates, and system events.
              </p>
            </div>
          </div>

          <button
            onClick={exportCSV}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-xs hover:bg-slate-50 hover:text-indigo-600 transition focus:outline-none focus:ring-4 focus:ring-indigo-100"
          >
            <Download className="h-4 w-4" />
            Export to CSV
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Total Recorded Logs
              </span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Server className="h-4 w-4" />
              </div>
            </div>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-slate-900">
                {totalEvents}
              </span>
              <span className="text-xs text-slate-500 font-medium">
                events in audit ledger
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Auth & Security
              </span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Lock className="h-4 w-4" />
              </div>
            </div>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-slate-900">
                {securityEvents}
              </span>
              <span className="text-xs text-slate-500">
                sign-ins & 2FA checks
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                High Severity Actions
              </span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                <AlertTriangle className="h-4 w-4" />
              </div>
            </div>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-slate-900">
                {criticalEvents}
              </span>
              <span className="text-xs text-rose-600 font-medium">
                suspensions & policy changes
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Active Admin Actors
              </span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                <User className="h-4 w-4" />
              </div>
            </div>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-slate-900">
                {uniqueActors}
              </span>
              <span className="text-xs text-slate-500">
                administrators active
              </span>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">

          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">

            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <input
                type="text"
                placeholder="Search by actor, action, target entity, or IP..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
              />
            </div>

            {/* Date Filters */}
            <div className="flex rounded-xl bg-slate-100 p-1">
              {(['ALL', 'TODAY', 'WEEK', 'MONTH'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setDateFilter(filter)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    dateFilter === filter
                      ? 'bg-white text-indigo-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {filter === 'ALL'
                    ? 'All Time'
                    : filter === 'TODAY'
                      ? 'Today'
                      : filter === 'WEEK'
                        ? '7 Days'
                        : '30 Days'}
                </button>
              ))}
            </div>
          </div>

          {/* Secondary Filters */}
          <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-3 text-xs text-slate-600">

            <div className="flex items-center gap-1.5">
              <Filter className="h-3.5 w-3.5 text-slate-400" />

              <span className="font-semibold text-slate-500">
                Entity:
              </span>

              <select
                value={entityFilter}
                onChange={(e) =>
                  setEntityFilter(e.target.value as typeof entityFilter)
                }
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-slate-800 focus:border-indigo-500 focus:outline-none"
              >
                <option value="ALL">All Entities</option>
                <option value="AUTH">Authentication</option>
                <option value="CUSTOMER">Customers</option>
                <option value="KYC">KYC Verification</option>
                <option value="CATEGORY">Categories</option>
                <option value="PRICING">Pricing</option>
                <option value="BOOKING">Bookings</option>
                <option value="SETTINGS">Settings</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-500">
                Severity:
              </span>

              <select
                value={severityFilter}
                onChange={(e) =>
                  setSeverityFilter(e.target.value as typeof severityFilter)
                }
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-slate-800 focus:border-indigo-500 focus:outline-none"
              >
                <option value="ALL">All Levels</option>
                <option value="INFO">Info</option>
                <option value="WARNING">Warning</option>
                <option value="CRITICAL">Critical</option>
              </select>
            </div>

            <span className="ml-auto text-slate-400">
              Showing{' '}
              <strong className="text-slate-700">
                {filteredLogs.length}
              </strong>{' '}
              matching entries
            </span>
          </div>
        </div>

        {/* Audit Logs Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">

              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-100">
                <tr>
                  <th className="px-5 py-3.5">Timestamp</th>
                  <th className="px-4 py-3.5">Actor</th>
                  <th className="px-4 py-3.5">Action</th>
                  <th className="px-4 py-3.5">Target Entity</th>
                  <th className="px-4 py-3.5">Severity</th>
                  <th className="px-4 py-3.5">IP Address</th>
                  <th className="px-5 py-3.5 text-right">Details</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredLogs.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-12 text-center text-slate-500"
                    >
                      No audit records match the selected filters.
                    </td>
                  </tr>
                ) : (
                  filteredLogs.map((log) => {
                    const sev = severityConfig[log.severity]
                    const SevIcon = sev.icon

                    return (
                      <tr
                        key={log.id}
                        onClick={() => setSelectedLog(log)}
                        className="hover:bg-slate-50/70 transition cursor-pointer"
                      >
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <div className="font-mono text-xs font-medium text-slate-900">
                            {new Date(log.timestamp).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                              second: '2-digit',
                            })}
                          </div>

                          <div className="text-[11px] text-slate-400">
                            {new Date(log.timestamp).toLocaleDateString([], {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </div>
                        </td>

                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-2.5">
                            <div
                              className={`flex h-8 w-8 items-center justify-center rounded-full text-white text-xs font-bold ${
                                log.actor.avatarColor || 'bg-slate-700'
                              }`}
                            >
                              {log.actor.name
                                .split(' ')
                                .map((n) => n[0])
                                .join('')
                                .slice(0, 2)}
                            </div>

                            <div>
                              <div className="font-semibold text-slate-900 text-xs">
                                {log.actor.name}
                              </div>

                              <div className="text-[11px] text-slate-500">
                                {log.actor.role}
                              </div>
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-3.5">
                          <span className="font-medium text-slate-900 text-xs block">
                            {log.actionLabel}
                          </span>

                          <span className="text-[11px] text-slate-500 font-mono">
                            {log.action}
                          </span>
                        </td>

                        <td className="px-4 py-3.5">
                          <div className="text-xs font-medium text-slate-800">
                            {log.entityName}
                          </div>

                          <div className="text-[11px] text-slate-400 font-mono">
                            {log.entityType} • {log.entityId}
                          </div>
                        </td>

                        <td className="px-4 py-3.5 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ring-inset ${sev.bg} ${sev.text} ${sev.ring}`}
                          >
                            <SevIcon className="h-3 w-3" />
                            {sev.label}
                          </span>
                        </td>

                        <td className="px-4 py-3.5 whitespace-nowrap font-mono text-xs text-slate-500">
                          {log.ipAddress}
                        </td>

                        <td className="px-5 py-3.5 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation()
                              setSelectedLog(log)
                            }}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-indigo-600 transition"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            Inspect
                          </button>
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Log Detail Inspector Modal */}
        {selectedLog && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">

            <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">

              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 font-mono font-bold text-xs">
                    LOG
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold text-slate-900">
                        {selectedLog.actionLabel}
                      </h3>

                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          severityConfig[selectedLog.severity].bg
                        } ${severityConfig[selectedLog.severity].text}`}
                      >
                        {selectedLog.severity}
                      </span>
                    </div>

                    <p className="font-mono text-xs text-slate-400">
                      Event ID: {selectedLog.id} •{' '}
                      {new Date(selectedLog.timestamp).toUTCString()}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedLog(null)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="mt-5 space-y-5 text-sm">

                {/* Actor and Entity Information */}
                <div className="grid grid-cols-2 gap-4 rounded-xl border border-slate-100 bg-slate-50/80 p-4">

                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Administrator Actor
                    </span>

                    <div className="mt-1 font-semibold text-slate-900">
                      {selectedLog.actor.name}
                    </div>

                    <div className="text-xs text-slate-500">
                      {selectedLog.actor.role} ({selectedLog.actor.email})
                    </div>
                  </div>

                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Affected Entity
                    </span>

                    <div className="mt-1 font-semibold text-slate-900">
                      {selectedLog.entityName}
                    </div>

                    <div className="text-xs text-slate-500 font-mono">
                      Type: {selectedLog.entityType} | ID: {selectedLog.entityId}
                    </div>
                  </div>

                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Client IP Address
                    </span>

                    <div className="mt-1 font-mono text-xs font-medium text-slate-800">
                      {selectedLog.ipAddress}
                    </div>
                  </div>

                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      User Agent
                    </span>

                    <div
                      className="mt-1 truncate text-xs text-slate-500"
                      title={selectedLog.userAgent}
                    >
                      {selectedLog.userAgent}
                    </div>
                  </div>
                </div>

                {/* Event Description */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Event Description
                  </h4>

                  <p className="mt-1.5 rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-800">
                    {selectedLog.description}
                  </p>
                </div>

                {/* State Changes */}
                {selectedLog.diff && selectedLog.diff.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      State Changes (Diff)
                    </h4>

                    <div className="overflow-hidden rounded-xl border border-slate-200">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-100 font-semibold text-slate-600">
                          <tr>
                            <th className="px-3.5 py-2">Field</th>
                            <th className="px-3.5 py-2">Before Value</th>
                            <th className="px-3.5 py-2"></th>
                            <th className="px-3.5 py-2">After Value</th>
                          </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100 bg-white">
                          {selectedLog.diff.map((d) => (
                            <tr key={d.field}>
                              <td className="px-3.5 py-2 font-medium text-slate-800">
                                {d.label}
                              </td>

                              <td className="px-3.5 py-2 font-mono text-rose-700 bg-rose-50/40">
                                {String(d.oldValue)}
                              </td>

                              <td className="px-2 py-2 text-center text-slate-400">
                                <ArrowRight className="h-3 w-3 inline" />
                              </td>

                              <td className="px-3.5 py-2 font-mono text-emerald-700 bg-emerald-50/40 font-semibold">
                                {String(d.newValue)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Raw JSON Payload */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Raw Event Payload (JSON)
                    </h4>

                    <button
                      onClick={handleCopyJson}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                    >
                      {copiedJson ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy JSON</span>
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="max-h-48 overflow-auto rounded-xl bg-slate-900 p-3.5 font-mono text-xs text-slate-100">
                    {JSON.stringify(selectedLog, null, 2)}
                  </pre>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="mt-6 flex justify-end border-t border-slate-100 pt-3">
                <button
                  onClick={() => setSelectedLog(null)}
                  className="rounded-xl bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  Close Inspector
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
