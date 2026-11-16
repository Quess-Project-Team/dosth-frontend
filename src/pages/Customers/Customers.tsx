
import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import type { Customer } from '../../types/customer.types'

type CustomerStatusFilter = 'ALL' | Customer['status']

const CUSTOMER_STORAGE_KEY = 'dosth_admin_customers'

const initialCustomers: Customer[] = [
  {
    id: 1001,
    fullName: 'Aarav Patel',
    email: 'aarav.patel@example.com',
    phone: '+91 90000 00001',
    registrationDate: '2025-05-12T10:42:00.000Z',
    status: 'ACTIVE',
  },
  {
    id: 1002,
    fullName: 'Diya Sharma',
    email: 'diya.sharma@example.com',
    phone: '+91 90000 00002',
    registrationDate: '2025-05-08T09:18:00.000Z',
    status: 'ACTIVE',
  },
  {
    id: 1003,
    fullName: 'Kabir Das',
    email: 'kabir.das@example.com',
    phone: '+91 90000 00003',
    registrationDate: '2025-05-02T08:05:00.000Z',
    status: 'BLOCKED',
  },
  {
    id: 1004,
    fullName: 'Anaya Nair',
    email: 'anaya.nair@example.com',
    phone: '+91 90000 00004',
    registrationDate: '2025-04-27T14:30:00.000Z',
    status: 'ACTIVE',
  },
  {
    id: 1005,
    fullName: 'Ishaan Mehta',
    email: 'ishaan.mehta@example.com',
    phone: '+91 90000 00005',
    registrationDate: '2025-04-21T11:15:00.000Z',
    status: 'ACTIVE',
  },
]

const statusClassNames: Record<Customer['status'], string> = {
  ACTIVE: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  BLOCKED: 'bg-rose-50 text-rose-700 ring-rose-600/20',
}

// Load customers from local storage
function loadCustomers(): Customer[] {
  if (typeof window === 'undefined') {
    return initialCustomers
  }

  try {
    const savedCustomers = localStorage.getItem(CUSTOMER_STORAGE_KEY)

    if (savedCustomers) {
      const parsed: unknown = JSON.parse(savedCustomers)

      if (Array.isArray(parsed)) {
        return parsed as Customer[]
      }
    }
  } catch (error) {
    console.error('Error loading customers:', error)
  }

  return initialCustomers
}

export default function Customers() {
  const [customers, setCustomers] = useState<Customer[]>(loadCustomers)

  const [search, setSearch] = useState('')

  const [statusFilter, setStatusFilter] =
    useState<CustomerStatusFilter>('ALL')

  const [notice, setNotice] = useState('')

  const [showAddModal, setShowAddModal] = useState(false)

  const [selectedCustomer, setSelectedCustomer] =
    useState<Customer | null>(null)

  const [newCustomer, setNewCustomer] = useState({
    fullName: '',
    email: '',
    phone: '',
  })

  // Save customers whenever the list changes
  useEffect(() => {
    try {
      localStorage.setItem(
        CUSTOMER_STORAGE_KEY,
        JSON.stringify(customers),
      )
    } catch (error) {
      console.error('Error saving customers:', error)
      setNotice('Unable to save customer data.')
    }
  }, [customers])

  // Search and filter customers
  const filteredCustomers = useMemo(() => {
    const query = search.trim().toLowerCase()

    return customers.filter((customer) => {
      const matchesSearch =
        !query ||
        customer.fullName.toLowerCase().includes(query) ||
        customer.email.toLowerCase().includes(query) ||
        customer.phone.toLowerCase().includes(query)

      const matchesStatus =
        statusFilter === 'ALL' ||
        customer.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [customers, search, statusFilter])

  // Dynamic customer statistics
  const activeCount = customers.filter(
    (customer) => customer.status === 'ACTIVE',
  ).length

  const blockedCount = customers.filter(
    (customer) => customer.status === 'BLOCKED',
  ).length

  // Add new customer
  function handleAddCustomer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const fullName = newCustomer.fullName.trim()
    const email = newCustomer.email.trim().toLowerCase()
    const phone = newCustomer.phone.trim()

    if (!fullName || !email || !phone) {
      setNotice('Please fill in all customer details.')
      return
    }

    // Validate name
    if (fullName.length < 2) {
      setNotice('Customer name must contain at least 2 characters.')
      return
    }

    // Validate phone format
    const phonePattern = /^\+?[0-9\s-]{10,16}$/

    if (!phonePattern.test(phone)) {
      setNotice('Please enter a valid phone number.')
      return
    }

    // Check duplicate email
    const emailExists = customers.some(
      (customer) => customer.email.toLowerCase() === email,
    )

    if (emailExists) {
      setNotice('This email address already exists.')
      return
    }

    // Check duplicate phone
    const phoneExists = customers.some(
      (customer) => customer.phone === phone,
    )

    if (phoneExists) {
      setNotice('This phone number already exists.')
      return
    }

    // Generate customer ID
    const nextId =
      Math.max(
        1000,
        ...customers.map((customer) => Number(customer.id)),
      ) + 1

    const customer: Customer = {
      id: nextId,
      fullName,
      email,
      phone,
      registrationDate: new Date().toISOString(),
      status: 'ACTIVE',
    }

    // Update customer list
    setCustomers((previousCustomers) => [
      ...previousCustomers,
      customer,
    ])

    // Reset form
    setNewCustomer({
      fullName: '',
      email: '',
      phone: '',
    })

    // Close modal
    setShowAddModal(false)

    // Reset search and filter
    setSearch('')
    setStatusFilter('ALL')

    setNotice(`${fullName} added successfully.`)
  }

  // Block and unblock customer
  function toggleCustomerStatus(customer: Customer) {
    const nextStatus =
      customer.status === 'ACTIVE' ? 'BLOCKED' : 'ACTIVE'

    const action =
      nextStatus === 'BLOCKED' ? 'block' : 'unblock'

    const confirmed = window.confirm(
      `Are you sure you want to ${action} ${customer.fullName}?`,
    )

    if (!confirmed) return

    setCustomers((currentCustomers) =>
      currentCustomers.map((currentCustomer) =>
        currentCustomer.id === customer.id
          ? { ...currentCustomer, status: nextStatus }
          : currentCustomer,
      ),
    )

    // Update selected customer details if modal is open
    setSelectedCustomer((current) =>
      current?.id === customer.id
        ? { ...current, status: nextStatus }
        : current,
    )

    setNotice(
      `${customer.fullName} has been ${
        nextStatus === 'BLOCKED' ? 'blocked' : 'unblocked'
      } successfully.`,
    )
  }

  return (
    <section className="space-y-5">

      {/* Page Header */}
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900">
            Customer Management
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Review customer accounts and manage their access.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setNotice('')
            setShowAddModal(true)
          }}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-100"
        >
          <span className="text-lg">+</span>
          Add Customer
        </button>
      </header>

      {/* Customer Statistics */}
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          {
            label: 'Total customers',
            value: customers.length,
            tone: 'text-slate-900',
          },
          {
            label: 'Active customers',
            value: activeCount,
            tone: 'text-emerald-700',
          },
          {
            label: 'Blocked customers',
            value: blockedCount,
            tone: 'text-rose-700',
          },
        ].map((metric) => (
          <article
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            key={metric.label}
          >
            <p className="text-sm text-slate-500">
              {metric.label}
            </p>

            <p className={`mt-2 text-2xl font-semibold tracking-tight ${metric.tone}`}>
              {metric.value}
            </p>
          </article>
        ))}
      </div>

      {/* Customer Table */}
      <section
        aria-label="Customer list"
        className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
      >
        {/* Table Header and Search */}
        <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">
              Customers
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Showing {filteredCustomers.length} of {customers.length} customers
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <label className="sr-only" htmlFor="customer-search">
              Search customers
            </label>

            <input
              className="min-h-10 rounded-lg border border-slate-300 px-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 sm:w-64"
              id="customer-search"
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, email or phone"
              type="search"
              value={search}
            />

            <label className="sr-only" htmlFor="customer-status">
              Filter by customer status
            </label>

            <select
              className="min-h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              id="customer-status"
              onChange={(event) =>
                setStatusFilter(
                  event.target.value as CustomerStatusFilter,
                )
              }
              value={statusFilter}
            >
              <option value="ALL">All statuses</option>
              <option value="ACTIVE">Active</option>
              <option value="BLOCKED">Blocked</option>
            </select>
          </div>
        </div>

        {/* Notification */}
        {notice && (
          <div
            aria-live="polite"
            className="flex items-center justify-between border-b border-emerald-100 bg-emerald-50 px-4 py-2 text-sm text-emerald-800"
          >
            <p>{notice}</p>

            <button
              type="button"
              onClick={() => setNotice('')}
              className="ml-3 font-medium hover:underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Customer Table */}
        <div className="overflow-x-auto">
          <table className="w-full table-fixed text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th
                  className="w-1/2 px-3 py-3 sm:px-4 md:w-[32%] lg:w-[28%]"
                  scope="col"
                >
                  Customer
                </th>

                <th
                  className="hidden px-4 py-3 md:table-cell md:w-[28%] lg:w-[25%]"
                  scope="col"
                >
                  Contact
                </th>

                <th
                  className="hidden px-4 py-3 lg:table-cell lg:w-[18%]"
                  scope="col"
                >
                  Registered
                </th>

                <th
                  className="w-1/4 px-2 py-3 sm:px-4 md:w-[18%] lg:w-[12%]"
                  scope="col"
                >
                  Status
                </th>

                <th
                  className="w-1/4 px-2 py-3 text-right sm:px-4 md:w-[22%] lg:w-[17%]"
                  scope="col"
                >
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredCustomers.length === 0 ? (
                <tr>
                  <td
                    className="px-4 py-12 text-center text-slate-500"
                    colSpan={5}
                  >
                    No customers match your search or filter.
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((customer) => (
                  <tr
                    className="hover:bg-slate-50/70"
                    key={customer.id}
                  >
                    <td className="min-w-0 px-3 py-3.5 sm:px-4">
                      <button
                        type="button"
                        onClick={() => setSelectedCustomer(customer)}
                        className="truncate text-left font-medium text-slate-900 hover:text-blue-600 hover:underline"
                      >
                        {customer.fullName}
                      </button>

                      <div className="mt-0.5 hidden text-xs text-slate-500 sm:block">
                        ID: {customer.id}
                      </div>
                    </td>

                    <td className="hidden px-4 py-3.5 md:table-cell">
                      <div className="break-all text-slate-700">
                        {customer.email}
                      </div>

                      <div className="mt-0.5 text-xs text-slate-500">
                        {customer.phone}
                      </div>
                    </td>

                    <td className="hidden px-4 py-3.5 text-slate-600 lg:table-cell">
                      {new Date(
                        customer.registrationDate,
                      ).toLocaleDateString()}
                    </td>

                    <td className="px-2 py-3.5 sm:px-4">
                      <span
                        className={`inline-flex rounded-full px-2 py-1 text-[11px] font-medium ring-1 ring-inset sm:text-xs ${statusClassNames[customer.status]}`}
                      >
                        {customer.status === 'ACTIVE'
                          ? 'Active'
                          : 'Blocked'}
                      </span>
                    </td>

                    <td className="px-2 py-3.5 text-right sm:px-4">
                      <button
                        className={`rounded-md px-1 py-1 text-xs font-medium hover:underline focus:outline-none focus:ring-4 sm:px-2 sm:text-sm ${
                          customer.status === 'ACTIVE'
                            ? 'text-rose-700 focus:ring-rose-100'
                            : 'text-emerald-700 focus:ring-emerald-100'
                        }`}
                        onClick={() =>
                          toggleCustomerStatus(customer)
                        }
                        type="button"
                      >
                        {customer.status === 'ACTIVE'
                          ? 'Block'
                          : 'Unblock'}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Add Customer Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-customer-title"
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h2
                id="add-customer-title"
                className="text-lg font-semibold text-slate-900"
              >
                Add New Customer
              </h2>

              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="rounded-md px-2 py-1 text-xl text-slate-500 hover:bg-slate-100"
                aria-label="Close form"
              >
                &times;
              </button>
            </div>

            <form
              onSubmit={handleAddCustomer}
              className="mt-5 space-y-4"
            >
              <div>
                <label
                  htmlFor="new-customer-name"
                  className="mb-1 block text-sm font-medium text-slate-700"
                >
                  Full Name
                </label>

                <input
                  id="new-customer-name"
                  required
                  minLength={2}
                  maxLength={100}
                  type="text"
                  placeholder="Enter customer name"
                  value={newCustomer.fullName}
                  onChange={(event) =>
                    setNewCustomer({
                      ...newCustomer,
                      fullName: event.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="new-customer-email"
                  className="mb-1 block text-sm font-medium text-slate-700"
                >
                  Email Address
                </label>

                <input
                  id="new-customer-email"
                  required
                  type="email"
                  placeholder="Enter email address"
                  value={newCustomer.email}
                  onChange={(event) =>
                    setNewCustomer({
                      ...newCustomer,
                      email: event.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="new-customer-phone"
                  className="mb-1 block text-sm font-medium text-slate-700"
                >
                  Phone Number
                </label>

                <input
                  id="new-customer-phone"
                  required
                  type="tel"
                  minLength={10}
                  maxLength={16}
                  placeholder="Enter phone number"
                  value={newCustomer.phone}
                  onChange={(event) =>
                    setNewCustomer({
                      ...newCustomer,
                      phone: event.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-100"
                >
                  Save Customer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Customer Details Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="customer-details-title"
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h2
                id="customer-details-title"
                className="text-lg font-semibold text-slate-900"
              >
                Customer Details
              </h2>

              <button
                type="button"
                onClick={() => setSelectedCustomer(null)}
                className="rounded-md px-2 py-1 text-xl text-slate-500 hover:bg-slate-100"
                aria-label="Close details"
              >
                &times;
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <p className="text-xs text-slate-500">Customer ID</p>
                <p className="font-medium text-slate-900">
                  {selectedCustomer.id}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Full Name</p>
                <p className="font-medium text-slate-900">
                  {selectedCustomer.fullName}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Email Address</p>
                <p className="break-all font-medium text-slate-900">
                  {selectedCustomer.email}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Phone Number</p>
                <p className="font-medium text-slate-900">
                  {selectedCustomer.phone}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Registration Date</p>
                <p className="font-medium text-slate-900">
                  {new Date(
                    selectedCustomer.registrationDate,
                  ).toLocaleString()}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Account Status</p>

                <span
                  className={`mt-1 inline-flex rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset ${statusClassNames[selectedCustomer.status]}`}
                >
                  {selectedCustomer.status === 'ACTIVE'
                    ? 'Active'
                    : 'Blocked'}
                </span>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedCustomer(null)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => toggleCustomerStatus(selectedCustomer)}
                className={`rounded-lg px-4 py-2 text-sm font-medium text-white ${
                  selectedCustomer.status === 'ACTIVE'
                    ? 'bg-rose-600 hover:bg-rose-700'
                    : 'bg-emerald-600 hover:bg-emerald-700'
                }`}
              >
                {selectedCustomer.status === 'ACTIVE'
                  ? 'Block Customer'
                  : 'Unblock Customer'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
