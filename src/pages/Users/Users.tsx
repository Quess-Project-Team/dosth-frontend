import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Activity,
  AlertCircle,
  BriefcaseBusiness,
  ExternalLink,
  Loader2,
  RefreshCw,
  Search,
  ShieldCheck,
  UserRound,
  UsersRound,
} from 'lucide-react'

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
  const iconClass = 'h-5 w-5'

  switch (name) {
    case 'users':
      return <UsersRound className={iconClass} strokeWidth={1.9} />
    case 'customers':
      return <UserRound className={iconClass} strokeWidth={1.9} />
    case 'helpers':
      return <ShieldCheck className={iconClass} strokeWidth={1.9} />
    case 'active':
      return <Activity className={iconClass} strokeWidth={1.9} />
    default:
      return <UsersRound className={iconClass} strokeWidth={1.9} />
  }
}

function roleLabel(role: UserRole) {
  return role.charAt(0) + role.slice(1).toLowerCase()
}

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

function formatDate(date: string | undefined | null) {
  if (!date) return 'â€”'

  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) return 'â€”'

  return parsedDate.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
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

      if (profile) {
        const profileData = profile as unknown as Record<string, unknown>

        const rawId = profileData.id
        const rawUsername = profileData.username
        const rawEmail = profileData.email

        const adminId = typeof rawId === 'string' || typeof rawId === 'number' ? rawId : 1

        const adminName =
          typeof rawUsername === 'string' && rawUsername.trim()
            ? rawUsername
            : 'System Administrator'

        const adminEmail =
          typeof rawEmail === 'string' && rawEmail.trim() ? rawEmail : 'admin@dosth.com'

        aggregated.push({
          id: `ADM-${adminId}`,
          name: adminName,
          phone: adminEmail,
          role: 'ADMIN',
          status: 'ACTIVE',
          joinedAt: 'System Root',
          lastActive: 'Active Now',
        })
      }

      customers.forEach((customer) => {
        aggregated.push({
          id: `CST-${customer.id}`,
          name: customer.fullName || 'Customer',
          phone: customer.phone || 'â€”',
          role: 'CUSTOMER',
          status: customer.status === 'ACTIVE' ? 'ACTIVE' : 'SUSPENDED',
          joinedAt: formatDate(customer.registrationDate),
          lastActive: 'Registered Account',
        })
      })

      helpers.forEach((helper) => {
        aggregated.push({
          id: `HLP-${helper.id}`,
          name: helper.fullName || 'Helper',
          phone: helper.phone || 'â€”',
          role: 'HELPER',
          status:
            !helper.isDeactivated && helper.accountStatus !== 'SUSPENDED' ? 'ACTIVE' : 'SUSPENDED',
          joinedAt: formatDate(helper.createdAt),
          lastActive: helper.approvalStatus ? `KYC ${helper.approvalStatus}` : 'Active',
        })
      })

      setUsers(aggregated)
    } catch (err: unknown) {
      const message =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: unknown }).message)
          : 'Failed to load platform users.'

      setError(message)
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
    description: string
    tone: string
    icon: MetricIconName
  }[] = [
    {
      label: 'Total Users',
      value: users.length,
      description: 'All platform accounts',
      tone: 'metric-primary',
      icon: 'users',
    },
    {
      label: 'Customers',
      value: customerUsers,
      description: 'Registered customers',
      tone: 'metric-blue',
      icon: 'customers',
    },
    {
      label: 'Helpers',
      value: helperUsers,
      description: 'Platform service providers',
      tone: 'metric-green',
      icon: 'helpers',
    },
    {
      label: 'Active Accounts',
      value: activeUsers,
      description: 'Currently active accounts',
      tone: 'metric-amber',
      icon: 'active',
    },
  ]

  return (
    <section className="user-management-page">
      {/* Animated background */}
      <div className="um-background-decoration" aria-hidden="true">
        <span className="um-orb um-orb-one" />
        <span className="um-orb um-orb-two" />
        <span className="um-orb um-orb-three" />
      </div>

      {/* Page Header */}
      <header className="um-page-header">
        <div className="um-heading-content">
          <span className="um-page-heading-icon" aria-hidden="true">
            <UsersRound size={25} strokeWidth={2} />
          </span>

          <div className="um-heading-text">
            <h1>User Management</h1>
            <p>Manage the directory of customers, helpers, and administrator accounts.</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void loadData()}
          disabled={loading}
          className="um-refresh-button"
          aria-label="Refresh user directory"
        >
          <RefreshCw size={17} strokeWidth={2} className={loading ? 'animate-spin' : ''} />

          <span>{loading ? 'Refreshing...' : 'Refresh'}</span>
        </button>
      </header>

      {/* Error Message */}
      {error && (
        <div className="um-error" role="alert">
          <AlertCircle size={19} className="shrink-0" />
          <span className="um-error-message">{error}</span>

          <button type="button" onClick={() => void loadData()} className="um-retry-button">
            Retry
          </button>
        </div>
      )}

      {/* Metrics */}
      <div className="um-metrics-grid">
        {metrics.map((metric, index) => (
          <article
            className="um-metric-card"
            key={metric.label}
            style={{ animationDelay: `${index * 70}ms` }}
          >
            <div className="um-metric-content">
              <div className="um-metric-info">
                <p className="um-muted-text">{metric.label}</p>
                <p className="um-metric-value">{metric.value.toLocaleString('en-IN')}</p>
                <p className="um-metric-description">{metric.description}</p>
              </div>

              <span className={`um-metric-icon ${metric.tone}`}>
                <MetricIcon name={metric.icon} />
              </span>
            </div>

            <span className="um-metric-bottom-line" />
          </article>
        ))}
      </div>

      {/* User Directory */}
      <div className="um-directory">
        {/* Toolbar */}
        <div className="um-toolbar">
          <div className="um-directory-title">
            <div className="um-directory-heading">
              <span className="um-directory-title-icon">
                <UsersRound size={18} />
              </span>
              <h2>User Directory</h2>
            </div>

            <p>
              Showing <strong>{filteredUsers.length}</strong> of <strong>{users.length}</strong>{' '}
              platform users
            </p>
          </div>

          <div className="um-filters">
            {/* Search */}
            <div className="um-search-box">
              <Search size={17} className="um-search-icon" aria-hidden="true" />

              <input
                aria-label="Search users"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by name, ID, or phone..."
                type="search"
                value={query}
              />
            </div>

            {/* Role Filter */}
            <label className="sr-only" htmlFor="user-role-filter">
              Filter by role
            </label>

            <select
              id="user-role-filter"
              className="um-select"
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
              <option value="All">All Roles</option>
              <option value="CUSTOMER">Customer</option>
              <option value="HELPER">Helper</option>
              <option value="ADMIN">Admin</option>
            </select>

            {/* Status Filter */}
            <label className="sr-only" htmlFor="user-status-filter">
              Filter by status
            </label>

            <select
              id="user-status-filter"
              className="um-select"
              onChange={(event) => {
                const nextStatus = event.target.value

                if (nextStatus === 'All' || nextStatus === 'ACTIVE' || nextStatus === 'SUSPENDED') {
                  setStatusFilter(nextStatus)
                }
              }}
              value={statusFilter}
            >
              <option value="All">All Statuses</option>
              <option value="ACTIVE">Active</option>
              <option value="SUSPENDED">Suspended</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="um-table-scroll">
          <table className="um-table">
            <thead>
              <tr>
                <th scope="col">User</th>
                <th scope="col">Contact / ID</th>
                <th scope="col">Role</th>
                <th scope="col">Joined</th>
                <th scope="col">Activity / Status Info</th>
                <th scope="col">Status</th>
                <th scope="col" className="um-actions-heading">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {loading && users.length === 0 ? (
                <tr>
                  <td colSpan={7} className="um-empty-cell">
                    <Loader2 className="um-primary-text h-8 w-8 animate-spin" />
                    <span>Loading platform accounts from backend...</span>
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="um-empty-cell">
                    <div className="um-empty-icon">
                      <UserRound size={25} />
                    </div>
                    <span>No platform accounts found matching your filters.</span>
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user, index) => (
                  <tr key={user.id} style={{ animationDelay: `${index * 25}ms` }}>
                    <td>
                      <div className="um-user-cell">
                        <span className="um-avatar" aria-hidden="true">
                          {getInitials(user.name)}
                        </span>

                        <div className="um-user-details">
                          <span className="um-user-name">{user.name}</span>
                          <span className="um-user-id">ID: {user.id}</span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className="um-contact-value">{user.phone}</span>
                    </td>

                    <td>
                      <span className={`um-role-badge um-role-${user.role.toLowerCase()}`}>
                        {user.role === 'ADMIN' && <ShieldCheck size={14} />}
                        {user.role === 'CUSTOMER' && <UsersRound size={14} />}
                        {user.role === 'HELPER' && <BriefcaseBusiness size={14} />}
                        {roleLabel(user.role)}
                      </span>
                    </td>

                    <td>
                      <span className="um-cell-text">{user.joinedAt}</span>
                    </td>

                    <td>
                      <span className="um-cell-text">{user.lastActive}</span>
                    </td>

                    <td>
                      <span
                        className={`um-status-badge ${
                          user.status === 'ACTIVE' ? 'um-status-active' : 'um-status-suspended'
                        }`}
                      >
                        <span className="um-status-dot" />
                        {user.status === 'ACTIVE' ? 'Active' : 'Suspended'}
                      </span>
                    </td>

                    <td>
                      <div className="um-actions">
                        {user.role === 'CUSTOMER' && (
                          <Link to="/customers" className="um-manage-link">
                            Manage
                            <ExternalLink size={14} />
                          </Link>
                        )}

                        {user.role === 'HELPER' && (
                          <Link to="/helpers" className="um-manage-link">
                            Manage
                            <ExternalLink size={14} />
                          </Link>
                        )}

                        {user.role === 'ADMIN' && (
                          <Link to="/settings" className="um-manage-link">
                            Profile
                            <UserRound size={14} />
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

        {/* Table Footer */}
        <div className="um-table-footer">
          <span>
            <span className="um-footer-dot" />
            Platform user directory
          </span>

          <span>
            {filteredUsers.length} record
            {filteredUsers.length === 1 ? '' : 's'}
          </span>
        </div>
      </div>

      <style>{`
        /* ==========================================
           USER MANAGEMENT - PAGE DESIGN
        ========================================== */

        .user-management-page {
          --um-primary: var(--primary-color, #e83e8c);
          --um-primary-soft: color-mix(in srgb, var(--um-primary) 10%, white);
          --um-primary-border: color-mix(in srgb, var(--um-primary) 24%, transparent);
          --um-primary-hover: color-mix(in srgb, var(--um-primary) 86%, black);

          --um-card: #ffffff;
          --um-page: #f5f8ff;
          --um-text: #172554;
          --um-muted: #71809a;
          --um-border: #e4eaf4;
          --um-table-head: #f2f6ff;
          --um-table-hover: #f7f9ff;

          --um-green: #168653;
          --um-green-soft: #e5f7ee;
          --um-red: #d64545;
          --um-red-soft: #fdecec;
          --um-amber: #b9780b;
          --um-amber-soft: #fff5dd;
          --um-blue: #2563b9;
          --um-blue-soft: #eaf2ff;

          position: relative;
          isolation: isolate;
          display: flow-root;
          width: 100%;
          max-width: 100%;
          min-width: 0;
          min-height: 100%;
          margin: 0;
          padding: 0 0 20px;
          overflow: visible;
          color: var(--um-text);
          animation: um-page-enter .4s ease both;
        }

        .user-management-page,
        .user-management-page * {
          box-sizing: border-box;
        }

        /* Sidebar spacing: page content */
        .user-management-page {
          padding-left: 16px;
          padding-right: 12px;
        }

        /* Animated background */

        .um-background-decoration {
          position: absolute;
          z-index: -1;
          top: -25px;
          right: -10px;
          left: -10px;
          height: 350px;
          overflow: hidden;
          pointer-events: none;
          opacity: .7;
        }

        .um-orb {
          position: absolute;
          display: block;
          width: 240px;
          height: 240px;
          border-radius: 50%;
          filter: blur(65px);
          opacity: .13;
          animation: um-orb-float 14s ease-in-out infinite alternate;
        }

        .um-orb-one {
          top: -100px;
          right: 5%;
          background: var(--um-primary);
        }

        .um-orb-two {
          top: 100px;
          left: 22%;
          width: 190px;
          height: 190px;
          background: #8bbaff;
          animation-delay: -4s;
        }

        .um-orb-three {
          top: 20px;
          right: 38%;
          width: 150px;
          height: 150px;
          background: #c3d8ff;
          animation-delay: -7s;
        }

        /* Header */

        .user-management-page .um-page-header {
          display: flex;
          width: 100%;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          margin: 0 0 22px;
          padding: 0;
        }

        .user-management-page .um-heading-content {
          display: flex;
          flex: 1 1 auto;
          align-items: center;
          min-width: 0;
          margin: 0;
          padding: 0;
        }

        .user-management-page .um-page-heading-icon {
          display: grid;
          width: 48px;
          height: 48px;
          flex: 0 0 48px;
          place-items: center;
          margin-right: 14px;
          border: 1px solid var(--um-primary-border);
          border-radius: 14px;
          background: var(--um-primary-soft);
          color: var(--um-primary);
          box-shadow: 0 5px 14px var(--um-primary-border);
          transition:
            transform .25s ease,
            box-shadow .25s ease;
        }

        .user-management-page .um-page-heading-icon:hover {
          transform: translateY(-2px) scale(1.05);
          box-shadow: 0 8px 18px var(--um-primary-border);
        }

        .user-management-page .um-heading-text {
          min-width: 0;
        }

        .user-management-page .um-heading-text h1 {
          margin: 0;
          color: var(--um-text);
          font-size: 25px;
          line-height: 1.3;
          font-weight: 800;
          letter-spacing: -.04em;
        }

        .user-management-page .um-heading-text p {
          margin: 5px 0 0;
          color: var(--um-muted);
          font-size: 13px;
          line-height: 1.55;
        }

        /* Refresh button */

        .user-management-page .um-refresh-button {
          display: inline-flex;
          min-width: 112px;
          min-height: 42px;
          flex: 0 0 auto;
          align-items: center;
          justify-content: center;
          gap: 9px;
          margin: 0;
          border: 1px solid #dce4f1;
          border-radius: 10px;
          background: var(--um-card);
          padding: 0 16px;
          color: var(--um-text);
          font-family: inherit;
          font-size: 12px;
          font-weight: 750;
          box-shadow: 0 2px 6px rgba(20, 40, 80, .04);
          cursor: pointer;
          transition:
            border-color .2s ease,
            color .2s ease,
            background .2s ease,
            box-shadow .2s ease,
            transform .2s ease;
        }

        .user-management-page .um-refresh-button:hover:not(:disabled) {
          border-color: var(--um-primary);
          background: var(--um-primary-soft);
          color: var(--um-primary);
          box-shadow: 0 5px 14px var(--um-primary-border);
          transform: translateY(-1px);
        }

        .user-management-page .um-refresh-button:active:not(:disabled) {
          transform: translateY(0);
        }

        .user-management-page .um-refresh-button:disabled {
          cursor: not-allowed;
          opacity: .65;
        }

        .user-management-page .um-refresh-button:focus-visible,
        .user-management-page .um-retry-button:focus-visible,
        .user-management-page .um-manage-link:focus-visible {
          outline: 3px solid var(--um-primary-border);
          outline-offset: 3px;
        }

        /* Error */

        .user-management-page .um-error {
          display: flex;
          align-items: center;
          gap: 11px;
          margin-bottom: 17px;
          border: 1px solid #f2c5c5;
          border-radius: 11px;
          background: var(--um-red-soft);
          padding: 12px 15px;
          color: #b83232;
          font-size: 12px;
        }

        .user-management-page .um-error-message {
          min-width: 0;
          overflow-wrap: anywhere;
        }

        .user-management-page .um-retry-button {
          display: inline-flex;
          min-height: 32px;
          flex: 0 0 auto;
          align-items: center;
          justify-content: center;
          margin-left: auto;
          border: 1px solid var(--um-primary);
          border-radius: 8px;
          background: var(--um-primary);
          padding: 0 13px;
          color: white;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
          transition: background .2s ease;
        }

        .user-management-page .um-retry-button:hover {
          background: var(--um-primary-hover);
        }

        /* Metrics */

        .user-management-page .um-metrics-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 15px;
          margin-bottom: 20px;
        }

        .user-management-page .um-metric-card {
          position: relative;
          display: flex;
          min-width: 0;
          min-height: 105px;
          align-items: center;
          overflow: hidden;
          border: 1px solid var(--um-border);
          border-radius: 14px;
          background: var(--um-card);
          padding: 17px 19px;
          box-shadow: 0 2px 8px rgba(28, 52, 100, .035);
          animation: um-card-enter .45s ease both;
          transition:
            transform .22s ease,
            border-color .22s ease,
            box-shadow .22s ease;
        }

        .user-management-page .um-metric-card:hover {
          transform: translateY(-3px);
          border-color: var(--um-primary-border);
          box-shadow: 0 9px 20px rgba(28, 52, 100, .075);
        }

        .user-management-page .um-metric-content {
          display: flex;
          width: 100%;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .user-management-page .um-metric-info {
          min-width: 0;
        }

        .user-management-page .um-muted-text {
          margin: 0;
          color: var(--um-muted);
          font-size: 12px;
          font-weight: 650;
        }

        .user-management-page .um-metric-value {
          margin: 8px 0 0;
          color: var(--um-text);
          font-size: 29px;
          line-height: 1;
          font-weight: 850;
          letter-spacing: -.045em;
          font-variant-numeric: tabular-nums;
        }

        .user-management-page .um-metric-description {
          margin: 6px 0 0;
          color: var(--um-muted);
          font-size: 10px;
          font-weight: 500;
        }

        .user-management-page .um-metric-icon {
          display: grid;
          width: 43px;
          height: 43px;
          flex: 0 0 43px;
          place-items: center;
          border-radius: 11px;
          transition: transform .22s ease;
        }

        .user-management-page .um-metric-card:hover .um-metric-icon {
          transform: scale(1.07);
        }

        .user-management-page .metric-primary {
          background: var(--um-primary-soft);
          color: var(--um-primary);
        }

        .user-management-page .metric-blue {
          background: var(--um-blue-soft);
          color: var(--um-blue);
        }

        .user-management-page .metric-green {
          background: var(--um-green-soft);
          color: var(--um-green);
        }

        .user-management-page .metric-amber {
          background: var(--um-amber-soft);
          color: var(--um-amber);
        }

        .user-management-page .um-metric-bottom-line {
          position: absolute;
          right: 18px;
          bottom: 0;
          left: 18px;
          height: 2px;
          border-radius: 5px 5px 0 0;
          background: var(--um-primary);
          opacity: 0;
          transform: scaleX(.4);
          transition: opacity .2s ease, transform .2s ease;
        }

        .user-management-page .um-metric-card:hover .um-metric-bottom-line {
          opacity: .8;
          transform: scaleX(1);
        }

        /* Directory */

        .user-management-page .um-directory {
          width: 100%;
          min-width: 0;
          border: 1px solid var(--um-border);
          border-radius: 14px;
          background: var(--um-card);
          box-shadow: 0 2px 10px rgba(28, 52, 100, .04);
        }

        .user-management-page .um-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          border-bottom: 1px solid var(--um-border);
          padding: 16px 18px;
        }

        .user-management-page .um-directory-title {
          min-width: 0;
        }

        .user-management-page .um-directory-heading {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .user-management-page .um-directory-title-icon {
          display: grid;
          width: 31px;
          height: 31px;
          flex: 0 0 31px;
          place-items: center;
          border-radius: 9px;
          background: var(--um-primary-soft);
          color: var(--um-primary);
        }

        .user-management-page .um-directory-title h2 {
          margin: 0;
          color: var(--um-text);
          font-size: 16px;
          font-weight: 800;
          letter-spacing: -.02em;
        }

        .user-management-page .um-directory-title p {
          margin: 5px 0 0;
          color: var(--um-muted);
          font-size: 11px;
        }

        .user-management-page .um-directory-title p strong {
          color: var(--um-text);
          font-weight: 750;
        }

        /* Search and filters */

        .user-management-page .um-filters {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 9px;
          min-width: 0;
        }

        .user-management-page .um-search-box {
          position: relative;
          width: clamp(210px, 27vw, 310px);
          min-width: 0;
          flex: 1 1 250px;
        }

        .user-management-page .um-search-icon {
          position: absolute;
          z-index: 2;
          top: 50%;
          left: 13px;
          display: block;
          color: var(--um-muted);
          pointer-events: none;
          transform: translateY(-50%);
        }

        .user-management-page .um-search-box input,
        .user-management-page .um-select {
          display: block;
          width: 100%;
          min-height: 41px;
          border: 1px solid #dfe6f1;
          border-radius: 9px;
          outline: none;
          background: var(--um-card);
          color: var(--um-text);
          font-family: inherit;
          font-size: 12px;
          font-weight: 500;
          transition: border-color .2s ease, box-shadow .2s ease;
        }

        .user-management-page .um-search-box input {
          padding: 0 13px 0 42px !important;
          appearance: none;
          -webkit-appearance: none;
        }

        .user-management-page .um-search-box input::placeholder {
          color: var(--um-muted);
          opacity: .9;
        }

        .user-management-page .um-select {
          width: auto;
          min-width: 125px;
          padding: 0 30px 0 12px;
          cursor: pointer;
        }

        .user-management-page .um-search-box input:focus,
        .user-management-page .um-select:focus {
          border-color: var(--um-primary);
          box-shadow: 0 0 0 3px var(--um-primary-border);
        }

        /* Table scrolling */

        .user-management-page .um-table-scroll {
          display: block;
          width: 100%;
          max-width: 100%;
          overflow-x: auto;
          overflow-y: visible;
          overscroll-behavior-x: contain;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: thin;
          scrollbar-color: #c7d3e5 transparent;
        }

        .user-management-page .um-table-scroll::-webkit-scrollbar {
          height: 7px;
        }

        .user-management-page .um-table-scroll::-webkit-scrollbar-track {
          background: transparent;
        }

        .user-management-page .um-table-scroll::-webkit-scrollbar-thumb {
          border-radius: 10px;
          background: #c7d3e5;
        }

        .user-management-page .um-table {
          width: 100%;
          min-width: 920px;
          border-collapse: separate;
          border-spacing: 0;
          text-align: left;
          font-size: 12px;
        }

        .user-management-page .um-table thead {
          background: var(--um-table-head);
        }

        .user-management-page .um-table th {
          padding: 13px 15px;
          border-bottom: 1px solid var(--um-border);
          color: #52627e;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .055em;
          text-transform: uppercase;
          white-space: nowrap;
        }

        .user-management-page .um-table td {
          border-bottom: 1px solid var(--um-border);
          padding: 11px 15px;
          color: var(--um-text);
          vertical-align: middle;
        }

        .user-management-page .um-table tbody tr {
          background: var(--um-card);
          animation: um-row-enter .3s ease both;
          transition: background .18s ease;
        }

        .user-management-page .um-table tbody tr:last-child td {
          border-bottom: 0;
        }

        .user-management-page .um-table tbody tr:hover {
          background: var(--um-table-hover);
        }

        .user-management-page .um-actions-heading {
          text-align: right;
        }

        /* User information */

        .user-management-page .um-user-cell {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 170px;
        }

        .user-management-page .um-avatar {
          display: grid;
          width: 39px;
          height: 39px;
          flex: 0 0 39px;
          place-items: center;
          border: 1px solid var(--um-primary-border);
          border-radius: 50%;
          background: var(--um-primary-soft);
          color: var(--um-primary);
          font-size: 11px;
          font-weight: 850;
          transition: transform .2s ease;
        }

        .user-management-page .um-table tbody tr:hover .um-avatar {
          transform: scale(1.06);
        }

        .user-management-page .um-user-details {
          display: flex;
          min-width: 0;
          flex-direction: column;
          gap: 4px;
        }

        .user-management-page .um-user-name {
          overflow: hidden;
          color: var(--um-text);
          font-size: 12px;
          font-weight: 750;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .user-management-page .um-user-id {
          color: var(--um-muted);
          font-size: 10px;
          font-weight: 550;
        }

        .user-management-page .um-contact-value,
        .user-management-page .um-cell-text {
          display: inline-block;
          max-width: 190px;
          overflow: hidden;
          color: var(--um-text);
          font-size: 11px;
          font-weight: 550;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        /* Role badges */

        .user-management-page .um-role-badge,
        .user-management-page .um-status-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          border-radius: 30px;
          padding: 6px 10px;
          font-size: 10px;
          font-weight: 750;
          white-space: nowrap;
        }

        .user-management-page .um-role-admin {
          background: #f0eaff;
          color: #7042c8;
        }

        .user-management-page .um-role-customer {
          background: #eaf2ff;
          color: #1755a9;
        }

        .user-management-page .um-role-helper {
          background: #e8f2ff;
          color: #1760bd;
        }

        /* Status */

        .user-management-page .um-status-active {
          background: var(--um-green-soft);
          color: var(--um-green);
        }

        .user-management-page .um-status-suspended {
          background: var(--um-red-soft);
          color: var(--um-red);
        }

        .user-management-page .um-status-dot {
          width: 7px;
          height: 7px;
          flex: 0 0 7px;
          border-radius: 50%;
          background: currentColor;
        }

        /* Action links */

        .user-management-page .um-actions {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
        }

        .user-management-page a.um-manage-link {
          display: inline-flex;
          min-height: 32px;
          align-items: center;
          justify-content: center;
          gap: 6px;
          border: 1px solid transparent;
          border-radius: 8px;
          background: transparent;
          padding: 0 9px;
          color: var(--um-primary);
          font-size: 11px;
          font-weight: 750;
          text-decoration: none;
          white-space: nowrap;
          transition:
            transform .18s ease,
            background .18s ease,
            color .18s ease;
        }

        .user-management-page a.um-manage-link:hover {
          background: var(--um-primary-soft);
          color: var(--um-primary);
          transform: translateY(-1px);
        }

        /* Empty state */

        .user-management-page .um-empty-cell {
          height: 175px;
          color: var(--um-muted);
          text-align: center;
        }

        .user-management-page .um-empty-cell > svg,
        .user-management-page .um-empty-cell > .um-empty-icon {
          margin-right: auto;
          margin-left: auto;
        }

        .user-management-page .um-empty-cell > span {
          display: block;
          margin-top: 11px;
          font-size: 12px;
        }

        .user-management-page .um-empty-icon {
          display: grid;
          width: 45px;
          height: 45px;
          place-items: center;
          border-radius: 12px;
          background: var(--um-primary-soft);
          color: var(--um-primary);
        }

        .user-management-page .um-primary-text {
          color: var(--um-primary);
        }

        /* Footer */

        .user-management-page .um-table-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          border-top: 1px solid var(--um-border);
          border-radius: 0 0 14px 14px;
          background: var(--um-table-head);
          padding: 11px 17px;
          color: var(--um-muted);
          font-size: 10px;
          font-weight: 600;
        }

        .user-management-page .um-table-footer > span:first-child {
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .user-management-page .um-footer-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--um-green);
          box-shadow: 0 0 0 3px var(--um-green-soft);
        }

        /* Dark mode */

        .dark .user-management-page {
          --um-card: #211f32;
          --um-page: #171526;
          --um-text: #f2f0fa;
          --um-muted: #aaa6bd;
          --um-border: #39354f;
          --um-table-head: #29263d;
          --um-table-hover: #302c45;

          --um-green: #68d6a0;
          --um-green-soft: #17392d;
          --um-red: #ff8585;
          --um-red-soft: #432323;
          --um-amber: #f2c46d;
          --um-amber-soft: #3b3020;
          --um-blue: #90baff;
          --um-blue-soft: #25354f;

          --um-primary-soft: color-mix(in srgb, var(--um-primary) 20%, #211f32);
          --um-primary-border: color-mix(in srgb, var(--um-primary) 35%, transparent);
        }

        .dark .user-management-page .um-refresh-button {
          border-color: var(--um-border);
          background: var(--um-card);
          color: var(--um-text);
        }

        .dark .user-management-page .um-refresh-button:hover:not(:disabled) {
          border-color: var(--um-primary);
          background: var(--um-primary-soft);
          color: var(--um-primary);
        }

        .dark .user-management-page .um-metric-card,
        .dark .user-management-page .um-directory {
          border-color: var(--um-border);
          background: var(--um-card);
        }

        .dark .user-management-page .um-search-box input,
        .dark .user-management-page .um-select {
          border-color: var(--um-border);
          background: #29263d;
          color: var(--um-text);
        }

        .dark .user-management-page .um-search-box input::placeholder {
          color: var(--um-muted);
        }

        .dark .user-management-page .um-table thead,
        .dark .user-management-page .um-table-footer {
          background: var(--um-table-head);
        }

        .dark .user-management-page .um-table tbody tr {
          background: var(--um-card);
        }

        .dark .user-management-page .um-table tbody tr:hover {
          background: var(--um-table-hover);
        }

        .dark .user-management-page .um-table th {
          color: #b7c2d8;
        }

        .dark .user-management-page .um-avatar {
          border-color: var(--um-primary-border);
          background: var(--um-primary-soft);
          color: var(--um-primary);
        }

        .dark .user-management-page .um-role-admin {
          background: #382b55;
          color: #c8a9ff;
        }

        .dark .user-management-page .um-role-customer,
        .dark .user-management-page .um-role-helper {
          background: #253b60;
          color: #a9caff;
        }

        .dark .user-management-page .um-error {
          border-color: #633737;
          background: #432323;
          color: #ff8585;
        }

        /* Responsive layout */

        @media (max-width: 1100px) {
          .user-management-page .um-toolbar {
            align-items: flex-start;
            flex-direction: column;
          }

          .user-management-page .um-filters {
            width: 100%;
            justify-content: flex-start;
            flex-wrap: wrap;
          }

          .user-management-page .um-search-box {
            width: auto;
            flex: 1 1 230px;
          }
        }

        @media (max-width: 900px) {
          .user-management-page .um-metrics-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 640px) {
          .user-management-page {
            padding: 0 8px 14px;
          }

          .user-management-page .um-page-header {
            align-items: flex-start;
            flex-direction: row;
            gap: 10px;
          }

          .user-management-page .um-heading-content {
            flex: 1 1 auto;
            min-width: 0;
          }

          .user-management-page .um-page-heading-icon {
            width: 41px;
            height: 41px;
            flex-basis: 41px;
            margin-right: 10px;
            border-radius: 11px;
          }

          .user-management-page .um-heading-text h1 {
            font-size: 21px;
          }

          .user-management-page .um-heading-text p {
            font-size: 11px;
          }

          .user-management-page .um-refresh-button {
            align-self: flex-start;
            min-width: 39px;
            min-height: 39px;
            padding: 0 10px;
          }

          .user-management-page .um-metrics-grid {
            gap: 10px;
          }

          .user-management-page .um-metric-card {
            min-height: 100px;
            padding: 13px;
          }

          .user-management-page .um-metric-value {
            font-size: 26px;
          }

          .user-management-page .um-metric-description {
            font-size: 9px;
          }

          .user-management-page .um-metric-icon {
            width: 36px;
            height: 36px;
            flex-basis: 36px;
          }

          .user-management-page .um-toolbar {
            gap: 14px;
            padding: 14px;
          }

          .user-management-page .um-filters {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 9px;
          }

          .user-management-page .um-search-box {
            grid-column: 1 / -1;
            width: 100%;
            min-width: 0;
          }

          .user-management-page .um-select {
            width: 100%;
            min-width: 0;
          }

          .user-management-page .um-table-footer {
            padding: 11px 13px;
          }
        }

        @media (max-width: 380px) {
          .user-management-page .um-metrics-grid {
            grid-template-columns: 1fr;
          }

          .user-management-page .um-filters {
            grid-template-columns: 1fr;
          }

          .user-management-page .um-search-box {
            grid-column: auto;
          }

          .user-management-page .um-refresh-button span {
            display: none;
          }
        }

        /* Animations */

        @keyframes um-page-enter {
          from {
            opacity: 0;
            transform: translateY(6px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes um-card-enter {
          from {
            opacity: 0;
            transform: translateY(9px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes um-row-enter {
          from {
            opacity: 0;
            transform: translateY(4px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes um-orb-float {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
          }

          50% {
            transform: translate3d(16px, 13px, 0) scale(1.06);
          }

          100% {
            transform: translate3d(-12px, 20px, 0) scale(.96);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .user-management-page *,
          .user-management-page *::before,
          .user-management-page *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>
    </section>
  )
}
