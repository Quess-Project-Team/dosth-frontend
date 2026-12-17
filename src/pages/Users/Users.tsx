import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink, Loader2, RefreshCw, AlertCircle, Users as UsersIcon } from 'lucide-react'

import { fetchCustomers } from '../../services/customerService'
import { fetchHelpers } from '../../services/helperService'
import { getAdminProfile } from '../../services/profileService'

type UserRole = 'CUSTOMER' | 'HELPER' | 'ADMIN'
type UserStatus = 'ACTIVE' | 'SUSPENDED'
type MetricIconName = 'users' | 'customers' | 'helpers' | 'active'

export type PlatformUser = {
  id: string
  name: string
  phone: string
  role: UserRole
  status: UserStatus
  joinedAt: string
  lastActive: string
}

function MetricIcon({ name }: { name: MetricIconName }) {
  const iconProps = {
    className: 'h-4 w-4',
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  }

  switch (name) {
    case 'users':
      return (
        <svg {...iconProps}>
          <circle cx="9" cy="8" r="3" />
          <path d="M3.5 20v-1.5A4.5 4.5 0 0 1 8 14h2a4.5 4.5 0 0 1 4.5 4.5V20M16 5.5a3 3 0 0 1 0 5.8M17 14.5a4 4 0 0 1 3.5 4V20" />
        </svg>
      )
    case 'customers':
      return (
        <svg {...iconProps}>
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5 20a7 7 0 0 1 14 0" />
        </svg>
      )
    case 'helpers':
      return (
        <svg {...iconProps}>
          <path d="M12 3 19 6v5c0 4.3-2.8 7.6-7 9.5C7.8 18.6 5 15.3 5 11V6l7-3Z" />
          <path d="m9.5 12 1.7 1.7 3.6-3.8" />
        </svg>
      )
    case 'active':
      return (
        <svg {...iconProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="m8 12 2.5 2.5L16 9" />
        </svg>
      )
  }
}

function roleLabel(role: UserRole) {
  return role.charAt(0) + role.slice(1).toLowerCase()
}

export default function Users() {
  const [users, setUsers] = useState<PlatformUser[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [query, setQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState<'All' | UserRole>('All')
  const [statusFilter, setStatusFilter] = useState<'All' | UserStatus>('All')

  const loadData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [customers, helpers, profile] = await Promise.all([
        fetchCustomers({}),
        fetchHelpers(),
        getAdminProfile().catch(() => null),
      ])

      const aggregated: PlatformUser[] = []

      // 1. Current Administrator
      if (profile) {
        aggregated.push({
          id: `ADM-${profile.id || 1}`,
          name: profile.username || 'System Administrator',
          phone: profile.email || 'admin@dosth.com',
          role: 'ADMIN',
          status: 'ACTIVE',
          joinedAt: 'System Root',
          lastActive: 'Active Now',
        })
      }

      // 2. Real Registered Customers
      customers.forEach((c) => {
        aggregated.push({
          id: `CST-${c.id}`,
          name: c.fullName || 'Customer',
          phone: c.phone || '—',
          role: 'CUSTOMER',
          status: c.status === 'ACTIVE' ? 'ACTIVE' : 'SUSPENDED',
          joinedAt: c.registrationDate
            ? new Date(c.registrationDate).toLocaleDateString('en-IN', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
              })
            : '—',
          lastActive: 'Registered Account',
        })
      })

      // 3. Real Registered Helpers
      helpers.forEach((h) => {
        aggregated.push({
          id: `HLP-${h.id}`,
          name: h.fullName || 'Helper',
          phone: h.phone || '—',
          role: 'HELPER',
          status: !h.isDeactivated && h.accountStatus !== 'SUSPENDED' ? 'ACTIVE' : 'SUSPENDED',
          joinedAt: h.createdAt
            ? new Date(h.createdAt).toLocaleDateString('en-IN', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
              })
            : '—',
          lastActive: h.approvalStatus ? `KYC ${h.approvalStatus}` : 'Active',
        })
      })

      setUsers(aggregated)
    } catch (err: unknown) {
      const msg =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: unknown }).message)
          : 'Failed to load platform users.'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadData()
  }, [loadData])

  const filteredUsers = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()

    return users.filter((user) => {
      const matchesSearch =
        !searchTerm ||
        user.name.toLowerCase().includes(searchTerm) ||
        user.phone.toLowerCase().includes(searchTerm) ||
        user.id.toLowerCase().includes(searchTerm)
      const matchesRole = roleFilter === 'All' || user.role === roleFilter
      const matchesStatus = statusFilter === 'All' || user.status === statusFilter
      return matchesSearch && matchesRole && matchesStatus
    })
  }, [query, roleFilter, statusFilter, users])

  const activeUsers = users.filter((user) => user.status === 'ACTIVE').length
  const customerUsers = users.filter((user) => user.role === 'CUSTOMER').length
  const helperUsers = users.filter((user) => user.role === 'HELPER').length

  const metrics: {
    label: string
    value: number
    tone: string
    icon: MetricIconName
  }[] = [
    {
      label: 'Total users',
      value: users.length,
      tone: 'bg-blue-50 text-blue-600',
      icon: 'users',
    },
    {
      label: 'Customers',
      value: customerUsers,
      tone: 'bg-violet-50 text-violet-600',
      icon: 'customers',
    },
    {
      label: 'Helpers',
      value: helperUsers,
      tone: 'bg-emerald-50 text-emerald-600',
      icon: 'helpers',
    },
    {
      label: 'Active accounts',
      value: activeUsers,
      tone: 'bg-amber-50 text-amber-600',
      icon: 'active',
    },
  ]

  return (
    <section className="user-management-page space-y-5">
      {/* Page Header */}
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-3">
          {/* <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-blue-100 text-blue-600"> */}
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
            <UsersIcon size={26} />
          </div>
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-slate-900">User Management</h1>
            <p className="mt-1 text-sm text-slate-500">
              Aggregated live directory of customer, helper, and administrator accounts.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void loadData()}
          disabled={loading}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-xs hover:bg-slate-50 disabled:opacity-50"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          <span>Refresh</span>
        </button>
      </header>

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>
          <button
            type="button"
            onClick={() => void loadData()}
            className="ml-auto font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Statistics Cards */}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <article
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            key={metric.label}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-500">{metric.label}</p>
                <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
                  {metric.value}
                </p>
              </div>
              <span
                aria-hidden="true"
                className={`grid h-9 w-9 place-items-center rounded-lg ${metric.tone}`}
              >
                <MetricIcon name={metric.icon} />
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* User Table Container */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        {/* Search and Filters */}
        <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-xs">
            <input
              aria-label="Search users"
              className="min-h-9 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
              // className="min-h-9 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[color-mix(in_srgb,var(--primary-color)_50%,transparent)]"

              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name, ID, or phone..."
              type="search"
              value={query}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label className="sr-only" htmlFor="user-role-filter">
              Filter by role
            </label>
            <select
              className="min-h-9 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[color-mix(in_srgb,var(--primary-color)_50%,transparent)]  focus:outline-none"
              // className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[color-mix(in_srgb,var(--primary-color)_65%,transparent)] focus:outline-none"
              //  className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[color-mix(in_srgb,var(--primary-color)_50%,transparent)] focus:outline-none dark:bg-gray-800 dark:text-white"
              id="user-role-filter"
              onChange={(event) => {
                const nextRole = event.target.value
                if (
                  nextRole === 'All' ||
                  nextRole === 'CUSTOMER' ||
                  nextRole === 'HELPER' ||
                  nextRole === 'ADMIN'
                ) {
                  setRoleFilter(nextRole)
                }
              }}
              value={roleFilter}
            >
              <option value="All">All roles</option>
              <option value="CUSTOMER">Customer</option>
              <option value="HELPER">Helper</option>
              <option value="ADMIN">Admin</option>
            </select>

            <label className="sr-only" htmlFor="user-status-filter">
              Filter by status
            </label>
            <select
              className="min-h-9 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none  focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[color-mix(in_srgb,var(--primary-color)_50%,transparent)] focus:outline-none focus:outline-none"
              id="user-status-filter"
              onChange={(event) => {
                const nextStatus = event.target.value
                if (nextStatus === 'All' || nextStatus === 'ACTIVE' || nextStatus === 'SUSPENDED') {
                  setStatusFilter(nextStatus)
                }
              }}
              value={statusFilter}
            >
              <option value="All">All statuses</option>
              <option value="ACTIVE">Active</option>
              <option value="SUSPENDED">Suspended</option>
            </select>
          </div>
        </div>

        {/* User Table */}
        <div className="scrollbar-hidden overflow-x-auto">
          <table className="w-full min-w-225 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3" scope="col">
                  User
                </th>
                <th className="px-4 py-3" scope="col">
                  Contact / ID
                </th>
                <th className="px-4 py-3" scope="col">
                  Role
                </th>
                <th className="px-4 py-3" scope="col">
                  Joined
                </th>
                <th className="px-4 py-3" scope="col">
                  Activity / Status Info
                </th>
                <th className="px-4 py-3" scope="col">
                  Status
                </th>
                <th className="px-4 py-3 text-right" scope="col">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {loading && users.length === 0 ? (
                <tr>
                  <td className="px-4 py-12 text-center text-sm text-slate-500" colSpan={7}>
                    <div className="flex flex-col items-center justify-center gap-2">
                      {/* <Loader2 className="h-6 w-6 animate-spin text-blue-600" /> */}
                      <Loader2 className="h-6 w-6 animate-spin text-primary" />
                      <span>Loading real platform accounts from backend...</span>
                    </div>
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td className="px-4 py-12 text-center text-sm text-slate-500" colSpan={7}>
                    No platform accounts found matching your filters.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr className="transition-colors hover:bg-slate-50/70" key={user.id}>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          // className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-blue-50 text-sm font-semibold text-blue-700"
                          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary-soft text-sm font-semibold text-primary"
                        >
                          {user.name
                            .split(/\s+/)
                            .map((part) => part[0])
                            .slice(0, 2)
                            .join('')
                            .toUpperCase()}
                        </span>
                        <div>
                          <span className="block font-medium text-slate-900">{user.name}</span>
                          <span className="mt-0.5 block text-xs text-slate-400">{user.id}</span>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3.5 text-slate-600">{user.phone}</td>

                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                          user.role === 'ADMIN'
                            ? 'bg-violet-50 text-violet-700'
                            : user.role === 'HELPER'
                              ? 'bg-blue-50 text-blue-700'
                              : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {roleLabel(user.role)}
                      </span>
                    </td>

                    <td className="px-4 py-3.5 text-slate-600">{user.joinedAt}</td>
                    <td className="px-4 py-3.5 text-slate-600">{user.lastActive}</td>

                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                          user.status === 'ACTIVE'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {user.status === 'ACTIVE' ? 'Active' : 'Suspended'}
                      </span>
                    </td>

                    <td className="px-4 py-3.5">
                      <div className="flex justify-end gap-2">
                        {user.role === 'CUSTOMER' && (
                          <Link
                            to="/customers"
                            // className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-900"
                            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:opacity-75"
                          >
                            Manage <ExternalLink className="h-3 w-3" />
                          </Link>
                        )}

                        {user.role === 'HELPER' && (
                          <Link
                            to="/helpers"
                            // className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-900"
                            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:opacity-75"
                          >
                            Manage <ExternalLink className="h-3 w-3" />
                          </Link>
                        )}

                        {user.role === 'ADMIN' && (
                          <Link
                            to="/settings"
                            // className="inline-flex items-center gap-1 text-xs font-medium text-violet-700 hover:text-violet-900"
                            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:opacity-75"
                          >
                            Profile <ExternalLink className="h-3 w-3" />
                          </Link>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dark Theme Styles - controlled by Settings */}
      <style>{`
        .dark .user-management-page {
          color: #f9fafb;
        }

        /* Main cards and table container */
        .dark .user-management-page .bg-white {
          background-color: #111827 !important;
          color: #f9fafb !important;
        }

        /* Light backgrounds */
        .dark .user-management-page .bg-slate-50,
        .dark .user-management-page .bg-slate-100 {
          background-color: #1f2937 !important;
        }

        /* Main text */
        .dark .user-management-page .text-slate-900 {
          color: #f9fafb !important;
        }

        .dark .user-management-page .text-slate-700,
        .dark .user-management-page .text-slate-600 {
          color: #d1d5db !important;
        }

        .dark .user-management-page .text-slate-500,
        .dark .user-management-page .text-slate-400 {
          color: #9ca3af !important;
        }

        /* Borders */
        .dark .user-management-page .border-slate-200,
        .dark .user-management-page .border-slate-300,
        .dark .user-management-page .border-slate-100 {
          border-color: #374151 !important;
        }

        .dark .user-management-page .divide-slate-100 > :not(:first-child) {
          border-color: #374151 !important;
        }
/* Search input and filters */
.dark .user-management-page input,
.dark .user-management-page select {
  background-color: #1f2937 !important;
  color: #f9fafb !important;
  border-color: #4b5563 !important;
}
.dark .user-management-page input:focus,
.dark .user-management-page select:focus {
  border-color: color-mix(in srgb, var(--primary-color) 90%, #000000) !important;
  box-shadow: 0 0 0 3px
    color-mix(in srgb, var(--primary-color) 35%, transparent) !important;
  outline: none !important;
}

.dark .user-management-page select option:checked {
  background-color: var(--primary-color);
  color: #ffffff;
}

.dark .user-management-page input::placeholder {
  color: #9ca3af !important;
}

.dark .user-management-page option {
  background-color: #1f2937;
  color: #f9fafb;
}


        /* Table header */
        .dark .user-management-page thead,
        .dark .user-management-page thead tr {
          background-color: #1f2937 !important;
          color: #d1d5db !important;
        }

        /* Table rows */
        .dark .user-management-page tbody tr {
          background-color: #111827;
          border-color: #374151 !important;
        }

        .dark .user-management-page tbody tr:hover {
          background-color: #1f2937 !important;
        }


.dark .user-management-page .bg-primary-soft {
  background-color: color-mix(in srgb, var(--primary-color) 20%, transparent) !important;
}

.dark .user-management-page .text-primary {
  color: var(--primary-color) !important;
}



        .dark .user-management-page .bg-violet-50 {
          background-color: #4c1d95 !important;
        }

        .dark .user-management-page .text-violet-600,
        .dark .user-management-page .text-violet-700 {
          color: #ddd6fe !important;
        }

        .dark .user-management-page .bg-emerald-50 {
          background-color: #064e3b !important;
        }

        .dark .user-management-page .text-emerald-600,
        .dark .user-management-page .text-emerald-700 {
          color: #a7f3d0 !important;
        }

        .dark .user-management-page .bg-amber-50 {
          background-color: #78350f !important;
        }

        .dark .user-management-page .text-amber-600 {
          color: #fde68a !important;
        }

        /* Error message */
        .dark .user-management-page .bg-rose-50 {
          background-color: #4c0519 !important;
        }

        .dark .user-management-page .border-rose-200 {
          border-color: #881337 !important;
        }

        .dark .user-management-page .text-rose-700 {
          color: #fecdd3 !important;
        }

        /* Hover effects */
        .dark .user-management-page .hover\\:bg-slate-50\\/70:hover,
        .dark .user-management-page .hover\\:bg-slate-50:hover {
          background-color: #1f2937 !important;
        }

        .dark .user-management-page .hover\\:text-blue-900:hover {
          color: #93c5fd !important;
        }

        .dark .user-management-page .hover\\:text-violet-900:hover {
          color: #c4b5fd !important;
        }
      `}</style>
    </section>
  )
}
