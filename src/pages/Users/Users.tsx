import { useMemo, useState, type FormEvent } from 'react'

type UserRole = 'CUSTOMER' | 'HELPER' | 'ADMIN'
type UserStatus = 'ACTIVE' | 'SUSPENDED'
type MetricIconName = 'users' | 'customers' | 'helpers' | 'active'
type PlatformUser = {
  id: string
  name: string
  phone: string
  role: UserRole
  status: UserStatus
  joinedAt: string
  lastActive: string
}

const initialUsers: PlatformUser[] = [
  {
    id: 'USR-10482',
    name: 'Priya Sharma',
    phone: '+91 98765 43210',
    role: 'CUSTOMER',
    status: 'ACTIVE',
    joinedAt: '12 May 2025',
    lastActive: 'Today, 10:42 AM',
  },
  {
    id: 'USR-10481',
    name: 'Rohan Das',
    phone: '+91 98765 12340',
    role: 'HELPER',
    status: 'ACTIVE',
    joinedAt: '08 May 2025',
    lastActive: 'Today, 9:18 AM',
  },
  {
    id: 'USR-10480',
    name: 'Ananya Patel',
    phone: '+91 98123 45670',
    role: 'CUSTOMER',
    status: 'ACTIVE',
    joinedAt: '02 May 2025',
    lastActive: 'Yesterday',
  },
  {
    id: 'USR-10479',
    name: 'Arjun Nair',
    phone: '+91 91234 56780',
    role: 'HELPER',
    status: 'SUSPENDED',
    joinedAt: '27 Apr 2025',
    lastActive: '18 May 2025',
  },
  {
    id: 'USR-10478',
    name: 'Meera Iyer',
    phone: '+91 99887 76655',
    role: 'ADMIN',
    status: 'ACTIVE',
    joinedAt: '21 Apr 2025',
    lastActive: 'Today, 8:05 AM',
  },
]

const inputClassName =
  'mt-1.5 block min-h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100'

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
  const [users, setUsers] = useState<PlatformUser[]>(initialUsers)
  const [query, setQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState<'All' | UserRole>('All')
  const [statusFilter, setStatusFilter] = useState<'All' | UserStatus>('All')
  const [formOpen, setFormOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [role, setRole] = useState<UserRole>('CUSTOMER')
  const [formError, setFormError] = useState('')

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

  function resetForm() {
    setFormOpen(false)
    setEditingId(null)
    setName('')
    setPhone('')
    setRole('CUSTOMER')
    setFormError('')
  }

  function startCreate() {
    resetForm()
    setFormOpen(true)
  }

  function startEdit(user: PlatformUser) {
    setEditingId(user.id)
    setName(user.name)
    setPhone(user.phone)
    setRole(user.role)
    setFormError('')
    setFormOpen(true)
  }

  function saveUser(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleanName = name.trim()
    const cleanPhone = phone.trim()

    if (!cleanName || !cleanPhone) {
      setFormError('Enter both a name and a phone number.')
      return
    }

    if (editingId) {
      setUsers((current) =>
        current.map((user) =>
          user.id === editingId ? { ...user, name: cleanName, phone: cleanPhone, role } : user,
        ),
      )
    } else {
      setUsers((current) => [
        {
          id: `USR-${Date.now()}`,
          name: cleanName,
          phone: cleanPhone,
          role,
          status: 'ACTIVE',
          joinedAt: new Date().toLocaleDateString(undefined, {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          }),
          lastActive: 'Never',
        },
        ...current,
      ])
    }

    resetForm()
  }

  function toggleStatus(id: string) {
    setUsers((current) =>
      current.map((user) =>
        user.id === id
          ? { ...user, status: user.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE' }
          : user,
      ),
    )
  }

  return (
    <section className="space-y-5">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-3">
          <img
            alt="Dosth"
            className="h-12 w-12 shrink-0 rounded-lg border border-slate-200 bg-white object-contain"
            height={48}
            src="/dosth-logo.png"
            width={48}
          />
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-slate-900">User Management</h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage customer, helper, and administrator accounts.
            </p>
          </div>
        </div>
        <button
          className="inline-flex min-h-10 items-center justify-center gap-2 self-start rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-200 sm:self-auto"
          onClick={startCreate}
          type="button"
        >
          <span aria-hidden="true" className="text-lg leading-none">
            +
          </span>
          Add user
        </button>
      </header>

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

      {formOpen && (
        <form
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          onSubmit={saveUser}
        >
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <h2 className="font-semibold text-slate-900">
                {editingId ? 'Edit user' : 'Add user'}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Add profile details and choose the account role.
              </p>
            </div>
            <button
              aria-label="Close user form"
              className="rounded-md px-2 py-1 text-sm text-slate-500 hover:bg-slate-100 hover:text-slate-800"
              onClick={resetForm}
              type="button"
            >
              Close
            </button>
          </div>

          {formError && (
            <p
              className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700"
              role="alert"
            >
              {formError}
            </p>
          )}

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="text-sm font-medium text-slate-700" htmlFor="user-name">
              Full name
              <input
                autoFocus
                className={inputClassName}
                id="user-name"
                maxLength={150}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter full name"
                required
                value={name}
              />
            </label>
            <label className="text-sm font-medium text-slate-700" htmlFor="user-phone">
              Phone number
              <input
                className={inputClassName}
                id="user-phone"
                maxLength={20}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="+91 98765 43210"
                required
                type="tel"
                value={phone}
              />
            </label>
            <label className="text-sm font-medium text-slate-700" htmlFor="user-role">
              Role
              <select
                className={inputClassName}
                id="user-role"
                onChange={(event) => {
                  const nextRole = event.target.value
                  if (nextRole === 'CUSTOMER' || nextRole === 'HELPER' || nextRole === 'ADMIN') {
                    setRole(nextRole)
                  }
                }}
                value={role}
              >
                <option value="CUSTOMER">Customer</option>
                <option value="HELPER">Helper</option>
                <option value="ADMIN">Admin</option>
              </select>
            </label>
          </div>

          <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button
              className="min-h-10 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              onClick={resetForm}
              type="button"
            >
              Cancel
            </button>
            <button
              className="min-h-10 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-200"
              type="submit"
            >
              {editingId ? 'Save changes' : 'Add user'}
            </button>
          </div>
        </form>
      )}

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-slate-200 p-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">Platform users</h2>
            <p className="mt-1 text-xs text-slate-500">
              Showing {filteredUsers.length} of {users.length} accounts
            </p>
          </div>
          <div className="grid gap-2 sm:grid-cols-3">
            <label className="sr-only" htmlFor="user-search">
              Search users
            </label>
            <input
              className="min-h-9 rounded-lg border border-slate-300 px-3 text-sm outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              id="user-search"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search name, phone, or ID"
              type="search"
              value={query}
            />
            <label className="sr-only" htmlFor="user-role-filter">
              Filter by role
            </label>
            <select
              className="min-h-9 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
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
              className="min-h-9 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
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

        <div className="scrollbar-hidden overflow-x-auto">
          <table className="w-full min-w-225 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3" scope="col">
                  User
                </th>
                <th className="px-4 py-3" scope="col">
                  Phone
                </th>
                <th className="px-4 py-3" scope="col">
                  Role
                </th>
                <th className="px-4 py-3" scope="col">
                  Joined
                </th>
                <th className="px-4 py-3" scope="col">
                  Last active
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
              {filteredUsers.map((user) => (
                <tr className="transition-colors hover:bg-slate-50/70" key={user.id}>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-blue-50 text-sm font-semibold text-blue-700"
                      >
                        {user.name
                          .split(/\s+/)
                          .map((part) => part[0])
                          .slice(0, 2)
                          .join('')
                          .toUpperCase()}
                      </span>
                      <span>
                        <span className="block font-medium text-slate-900">{user.name}</span>
                        <span className="mt-0.5 block text-xs text-slate-400">{user.id}</span>
                      </span>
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
                    <div className="flex justify-end gap-3">
                      <button
                        className="text-xs font-medium text-blue-700 hover:text-blue-900"
                        onClick={() => startEdit(user)}
                        type="button"
                      >
                        Edit
                      </button>
                      <button
                        className="text-xs font-medium text-slate-600 hover:text-slate-900"
                        onClick={() => toggleStatus(user.id)}
                        type="button"
                      >
                        {user.status === 'ACTIVE' ? 'Suspend' : 'Activate'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr>
                  <td className="px-4 py-12 text-center text-sm text-slate-500" colSpan={7}>
                    No users match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs text-slate-400">
        Preview data only. Changes stay on this page and are not saved to the backend.
      </p>
    </section>
  )
}
