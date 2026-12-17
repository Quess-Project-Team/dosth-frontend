import { useCallback, useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import type { Customer, CustomerStatus, CustomerSummary } from '../../types/customer.types'
import {
  blockCustomer,
  fetchCustomer,
  fetchCustomerPage,
  fetchCustomerSummary,
  getCustomerDuplicateField,
  getCustomerErrorMessage,
  getCustomerFieldErrors,
  unblockCustomer,
  updateCustomer,
} from '../../services/customerService'
import {
  normalizeCustomerFullName,
  validateCustomerFullName,
  validateCustomerPhone,
} from '../../utils/validators'

type CustomerStatusFilter = 'ALL' | CustomerStatus

const CUSTOMER_PAGE_SIZE = 20

const statusClassNames: Record<CustomerStatus, string> = {
  ACTIVE: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  BLOCKED: 'bg-rose-50 text-rose-700 ring-rose-600/20',
}

export default function Customers() {
  const [customers, setCustomers] = useState<Customer[]>([])

  const [summary, setSummary] = useState<CustomerSummary>({
    totalCustomers: 0,
    activeCustomers: 0,
    blockedCustomers: 0,
  })

  // Pagination
  const [page, setPage] = useState(0)
  const [totalElements, setTotalElements] = useState(0)
  const [totalPages, setTotalPages] = useState(0)

  // Page loading and filtering
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<CustomerStatusFilter>('ALL')
  const [notice, setNotice] = useState('')

  // Customer details modal
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | number | null>(null)
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)
  const [detailLoading, setDetailLoading] = useState(false)

  // Edit customer modal
  const [editCustomer, setEditCustomer] = useState<Customer | null>(null)
  const [editForm, setEditForm] = useState({
    fullName: '',
    email: '',
    phone: '',
  })
  const [editSubmitting, setEditSubmitting] = useState(false)
  const [editError, setEditError] = useState<string | null>(null)
  const [editNameError, setEditNameError] = useState<string | null>(null)
  const [emailError, setEmailError] = useState<string | null>(null)
  const [editPhoneError, setEditPhoneError] = useState<string | null>(null)

  // Add customer notice modal
  const [showAddModal, setShowAddModal] = useState(false)

  // The list response controls table rows and pagination; summary only feeds the cards.
  const loadData = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const [list, sum] = await Promise.all([
        fetchCustomerPage({
          page,
          size: CUSTOMER_PAGE_SIZE,
          search,
          status: statusFilter,
        }),
        fetchCustomerSummary(),
      ])

      setCustomers(list.customers)
      setTotalElements(list.totalElements)
      setTotalPages(list.totalPages)
      setSummary(sum)

      if (list.page !== page) {
        setPage(list.page)
      }

      // If the current page no longer exists, return to the last valid page.
      if (list.totalPages > 0 && page >= list.totalPages) {
        setPage(list.totalPages - 1)
      } else if (list.totalPages === 0 && page !== 0) {
        setPage(0)
      }
    } catch (err) {
      setError(getCustomerErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [page, search, statusFilter])

  useEffect(() => {
    void loadData()
  }, [loadData])

  // Calculate visible customer range.
  const firstVisibleCustomer = totalElements === 0 ? 0 : page * CUSTOMER_PAGE_SIZE + 1

  const lastVisibleCustomer = Math.min((page + 1) * CUSTOMER_PAGE_SIZE, totalElements)

  // View customer details.
  const handleOpenDetails = async (customer: Customer) => {
    setSelectedCustomer(customer)
    setSelectedCustomerId(customer.id)
    setDetailLoading(true)

    try {
      const freshCustomer = await fetchCustomer(customer.id)
      setSelectedCustomer(freshCustomer)
    } catch {
      // Keep the existing customer information if the request fails.
    } finally {
      setDetailLoading(false)
    }
  }

  // Block or unblock customer.
  async function toggleCustomerStatus(customer: Customer) {
    const nextStatus = customer.status === 'ACTIVE' ? 'BLOCKED' : 'ACTIVE'

    const action = nextStatus === 'BLOCKED' ? 'block' : 'unblock'

    const confirmed = window.confirm(`Are you sure you want to ${action} ${customer.fullName}?`)

    if (!confirmed) return

    try {
      const updated =
        nextStatus === 'BLOCKED'
          ? await blockCustomer(customer.id)
          : await unblockCustomer(customer.id)

      setCustomers((previous) =>
        previous.map((item) => (String(item.id) === String(customer.id) ? updated : item)),
      )

      if (selectedCustomer && String(selectedCustomer.id) === String(customer.id)) {
        setSelectedCustomer(updated)
      }

      setNotice(
        `${customer.fullName} has been ${
          nextStatus === 'BLOCKED' ? 'blocked' : 'unblocked'
        } successfully.`,
      )
      // Reload the list and summary so the counts remain accurate.
      void loadData()
    } catch (err) {
      setNotice(getCustomerErrorMessage(err))
    }
  }

  // Open edit modal.
  function handleOpenEdit(customer: Customer) {
    setEditCustomer(customer)

    setEditForm({
      fullName: customer.fullName,
      email: customer.email,
      phone: customer.phone,
    })

    setEditError(null)
    setEditNameError(null)
    setEmailError(null)
    setEditPhoneError(null)
  }

  // Close edit modal.
  function handleCloseEdit() {
    if (editSubmitting) return

    setEditCustomer(null)
    setEditError(null)
    setEditNameError(null)
    setEmailError(null)
    setEditPhoneError(null)
  }

  // Save edited customer.
  async function handleSaveEdit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!editCustomer) return

    setEditError(null)
    setEditNameError(null)
    setEmailError(null)
    setEditPhoneError(null)

    const trimmedName = normalizeCustomerFullName(editForm.fullName)
    const trimmedEmail = editForm.email.trim().toLowerCase()
    const trimmedPhone = editForm.phone.trim()

    const nameValidationError = validateCustomerFullName(editForm.fullName)
    const phoneValidationError = validateCustomerPhone(trimmedPhone)

    if (nameValidationError) {
      setEditNameError(nameValidationError)
    }
    if (phoneValidationError) {
      setEditPhoneError(phoneValidationError)
    }
    if (!trimmedEmail) {
      setEditError('Email address is required.')
    }
    if (nameValidationError || phoneValidationError || !trimmedEmail) {
      return
    }

    setEditSubmitting(true)

    try {
      const updated = await updateCustomer(editCustomer.id, {
        full_name: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone,
      })

      setCustomers((previous) =>
        previous.map((customer) =>
          String(customer.id) === String(editCustomer.id) ? updated : customer,
        ),
      )

      if (selectedCustomer && String(selectedCustomer.id) === String(editCustomer.id)) {
        setSelectedCustomer(updated)
      }

      setEditCustomer(null)
      setEmailError(null)
      setEditPhoneError(null)
      setEditError(null)

      setNotice(`${updated.fullName}'s profile updated successfully.`)

      void loadData()
    } catch (err) {
      const fieldErrors = getCustomerFieldErrors(err)
      const message = getCustomerErrorMessage(err)
      const duplicateField = getCustomerDuplicateField(err)
      if (duplicateField === 'email') {
        setEmailError(message)
      } else if (duplicateField === 'phone') {
        setEditPhoneError(message)
      } else if (fieldErrors.fullName || fieldErrors.name) {
        setEditNameError(fieldErrors.fullName || fieldErrors.name)
      } else if (fieldErrors.email) {
        setEmailError(fieldErrors.email)
      } else if (fieldErrors.phone) {
        setEditPhoneError(fieldErrors.phone)
      } else {
        setEditError(message)
      }
    } finally {
      setEditSubmitting(false)
    }
  }

  return (
    <section className="customer-management-page space-y-5">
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

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void loadData()}
            disabled={loading}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-xs hover:bg-slate-50 disabled:opacity-50"
          >
            Refresh
          </button>

          <button
            type="button"
            onClick={() => {
              setNotice('')
              setShowAddModal(true)
            }}
            // className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-xs hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-100"
            className="btn-primary inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium shadow-xs"
          >
            <span className="text-lg leading-none">+</span>
            Add Customer
          </button>
        </div>
      </header>

      {/* Error banner */}
      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
          <p className="font-medium">{error}</p>
          <button
            type="button"
            onClick={() => void loadData()}
            className="mt-2 text-xs font-semibold text-rose-700 underline"
          >
            Retry loading customers
          </button>
        </div>
      )}

      {/* Customer Statistics */}
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          {
            label: 'Total customers',
            value: summary.totalCustomers,
            tone: 'text-slate-900',
          },
          {
            label: 'Active customers',
            value: summary.activeCustomers,
            tone: 'text-emerald-700',
          },
          {
            label: 'Blocked customers',
            value: summary.blockedCustomers,
            tone: 'text-rose-700',
          },
        ].map((metric) => (
          <article
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
            key={metric.label}
          >
            <p className="text-sm text-slate-500">{metric.label}</p>
            <p className={`mt-2 text-2xl font-semibold tracking-tight ${metric.tone}`}>
              {metric.value}
            </p>
          </article>
        ))}
      </div>

      {/* Customer Table */}
      <section
        aria-label="Customer list"
        className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs"
      >
        {/* Table Header and Filters */}
        <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">Customers</h2>
            <p className="mt-1 text-xs text-slate-500">
              Showing {firstVisibleCustomer}–{lastVisibleCustomer} of {totalElements} customers
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <label className="sr-only" htmlFor="customer-search">
              Search customers
            </label>

            <input
              id="customer-search"
              type="search"
              value={search}
              placeholder="Search name, email or phone"
              onChange={(event) => {
                setPage(0)
                setSearch(event.target.value)
              }}
              className="min-h-10 rounded-lg border border-slate-300 px-3 text-sm text-slate-900 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] placeholder:text-slate-400  sm:w-64"
            />

            <label className="sr-only" htmlFor="customer-status">
              Filter by customer status
            </label>

            <select
              id="customer-status"
              value={statusFilter}
              onChange={(event) => {
                setPage(0)
                setStatusFilter(event.target.value as CustomerStatusFilter)
              }}
              className="min-h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)]"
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
        <div className="overflow-x-auto scrollbar-hidden">
          <table className="w-full table-fixed text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="w-1/2 px-3 py-3 sm:px-4 md:w-[30%] lg:w-[26%]" scope="col">
                  Customer
                </th>

                <th className="hidden px-4 py-3 md:table-cell md:w-[28%] lg:w-[25%]" scope="col">
                  Contact
                </th>

                <th className="hidden px-4 py-3 lg:table-cell lg:w-[18%]" scope="col">
                  Registered
                </th>

                <th className="w-1/4 px-2 py-3 sm:px-4 md:w-[16%] lg:w-[12%]" scope="col">
                  Status
                </th>

                <th
                  className="w-1/4 px-2 py-3 text-right sm:px-4 md:w-[26%] lg:w-[19%]"
                  scope="col"
                >
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {loading && customers.length === 0 ? (
                <tr>
                  <td className="px-4 py-12 text-center text-slate-500" colSpan={5}>
                    Loading customers…
                  </td>
                </tr>
              ) : customers.length === 0 ? (
                <tr>
                  <td className="px-4 py-12 text-center text-slate-500" colSpan={5}>
                    No customers match your search or filter.
                  </td>
                </tr>
              ) : (
                customers.map((customer) => (
                  <tr className="hover:bg-slate-50/70" key={customer.id}>
                    <td className="min-w-0 px-3 py-3.5 sm:px-4">
                      <button
                        type="button"
                        onClick={() => void handleOpenDetails(customer)}
                        className="truncate text-left font-medium text-slate-900 hover:text-primary hover:underline"
                      >
                        {customer.fullName}
                      </button>

                      <div className="mt-0.5 hidden text-xs text-slate-500 sm:block">
                        ID: {customer.id}
                      </div>
                    </td>

                    <td className="hidden px-4 py-3.5 md:table-cell">
                      <div className="break-all text-slate-700">{customer.email}</div>
                      <div className="mt-0.5 text-xs text-slate-500">{customer.phone}</div>
                    </td>

                    <td className="hidden px-4 py-3.5 text-slate-600 lg:table-cell">
                      {new Date(customer.registrationDate).toLocaleDateString()}
                    </td>

                    <td className="px-2 py-3.5 sm:px-4">
                      <span
                        className={`inline-flex rounded-full px-2 py-1 text-[11px] font-medium ring-1 ring-inset sm:text-xs ${statusClassNames[customer.status]}`}
                      >
                        {customer.status === 'ACTIVE' ? 'Active' : 'Blocked'}
                      </span>
                    </td>

                    <td className="px-2 py-3.5 text-right sm:px-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(customer)}
                          className="rounded-md px-1.5 py-1 text-xs font-medium text-primary hover:underline"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => void toggleCustomerStatus(customer)}
                          className={`rounded-md px-1 py-1 text-xs font-medium hover:underline focus:outline-none focus:ring-4 sm:px-2 sm:text-sm ${
                            customer.status === 'ACTIVE'
                              ? 'text-rose-700 focus:ring-rose-100'
                              : 'text-emerald-700 focus:ring-emerald-100'
                          }`}
                        >
                          {customer.status === 'ACTIVE' ? 'Block' : 'Unblock'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-slate-200 px-4 py-3">
            <p className="text-xs text-slate-500">
              Page {page + 1} of {totalPages}
            </p>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPage((current) => Math.max(0, current - 1))}
                disabled={page === 0 || loading}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Previous
              </button>

              <button
                type="button"
                onClick={() => setPage((current) => Math.min(totalPages - 1, current + 1))}
                disabled={page + 1 >= totalPages || loading}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Edit Customer Modal */}
      {editCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-customer-title"
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 id="edit-customer-title" className="text-lg font-semibold text-slate-900">
                Edit Customer Profile
              </h2>

              <button
                type="button"
                onClick={handleCloseEdit}
                disabled={editSubmitting}
                className="rounded-md px-2 py-1 text-xl text-slate-500 hover:bg-slate-100 disabled:opacity-50"
                aria-label="Close edit form"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="mt-4 space-y-4">
              {editError && (
                <div role="alert" className="rounded-lg bg-rose-50 p-3 text-xs text-rose-800">
                  {editError}
                </div>
              )}

              <p className="text-xs text-slate-500">
                <span aria-hidden="true" className="font-semibold text-rose-600">
                  *
                </span>{' '}
                Required fields
              </p>

              <div>
                <label
                  htmlFor="edit-customer-name"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Name{' '}
                  <span aria-hidden="true" className="text-rose-600">
                    *
                  </span>
                </label>

                <input
                  id="edit-customer-name"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(editNameError)}
                  value={editForm.fullName}
                  onChange={(e) => {
                    setEditForm((previous) => ({
                      ...previous,
                      fullName: e.target.value,
                    }))
                    if (editNameError) setEditNameError(null)
                  }}
                  className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none ${
                    editNameError
                      ? 'border-red-400 focus:border-red-500'
                      : 'border-slate-300 focus:border-blue-500'
                  }`}
                  disabled={editSubmitting}
                />
                {editNameError && (
                  <p className="mt-1 text-xs text-red-600" role="alert">
                    {editNameError}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="edit-customer-email"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Email{' '}
                  <span aria-hidden="true" className="text-rose-600">
                    *
                  </span>
                </label>

                <input
                  id="edit-customer-email"
                  type="email"
                  required
                  aria-required="true"
                  value={editForm.email}
                  onChange={(event) => {
                    setEditForm((previous) => ({
                      ...previous,
                      email: event.target.value,
                    }))
                    setEmailError(null)
                    setEditError(null)
                  }}
                  aria-invalid={Boolean(emailError)}
                  aria-describedby={emailError ? 'customer-email-error' : undefined}
                  className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 ${
                    emailError
                      ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-100'
                      : ':border-slate-300 focus:border-[var(--primary-color)] focus:ring-blue-100'
                  }`}
                  disabled={editSubmitting}
                />

                {emailError && (
                  <p
                    id="customer-email-error"
                    role="alert"
                    className="mt-1 text-xs font-medium text-rose-600"
                  >
                    {emailError}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="edit-customer-phone"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Mobile Number{' '}
                  <span aria-hidden="true" className="text-rose-600">
                    *
                  </span>
                </label>
                <input
                  id="edit-customer-phone"
                  type="tel"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(editPhoneError)}
                  value={editForm.phone}
                  onChange={(event) => {
                    setEditForm((previous) => ({
                      ...previous,
                      phone: event.target.value,
                    }))
                    if (editPhoneError) setEditPhoneError(null)
                  }}
                  className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 ${
                    editPhoneError
                      ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-100'
                      : 'border-slate-300 focus:border-[var(--primary-color)] focus:ring-[var(--primary-color-soft)] '
                  }`}
                  disabled={editSubmitting}
                />
                {editPhoneError && (
                  <p className="mt-1 text-xs text-red-600" role="alert">
                    {editPhoneError}
                  </p>
                )}
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={handleCloseEdit}
                  disabled={editSubmitting}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={editSubmitting}
                  className="btn-primary rounded-lg px-4 py-2 text-sm font-medium disabled:opacity-50"
                >
                  {editSubmitting ? 'Saving…' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Customer Registration Notice */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-customer-title"
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h2 id="add-customer-title" className="text-lg font-semibold text-slate-900">
                Customer Registration Notice
              </h2>

              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="rounded-md px-2 py-1 text-xl text-slate-500 hover:bg-slate-100"
                aria-label="Close"
              >
                &times;
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <p>
                Customer accounts are registered via the{' '}
                <strong>DOSTH Customer Mobile Application</strong> using phone number OTP
                authentication.
              </p>

              <p>
                Direct manual creation from the Admin portal is disabled to protect mobile
                authentication security and guarantee verified phone numbers.
              </p>

              {/* <p className="rounded-lg bg-blue-50 p-3 text-xs text-blue-700"> */}
              <p className="rounded-lg bg-primary-soft p-3 text-xs text-primary">
                You can manage registered customers below: view details, update profiles, or toggle
                active/blocked account status.
              </p>
            </div>

            <div className="mt-6 flex justify-end border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                // className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                className="btn-primary rounded-lg px-4 py-2 text-sm font-medium"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Customer Details Modal */}
      {selectedCustomerId !== null && selectedCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="customer-details-title"
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 id="customer-details-title" className="text-lg font-semibold text-slate-900">
                  Customer Details
                </h2>

                {detailLoading && <p className="text-xs text-primary">Refreshing details…</p>}
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedCustomer(null)
                  setSelectedCustomerId(null)
                }}
                className="rounded-md px-2 py-1 text-xl text-slate-500 hover:bg-slate-100"
                aria-label="Close details"
              >
                &times;
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <p className="text-xs text-slate-500">Customer ID</p>
                <p className="font-medium text-slate-900">{selectedCustomer.id}</p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Full Name</p>
                <p className="font-medium text-slate-900">{selectedCustomer.fullName}</p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Email Address</p>
                <p className="break-all font-medium text-slate-900">{selectedCustomer.email}</p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Phone Number</p>
                <p className="font-medium text-slate-900">{selectedCustomer.phone}</p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Registration Date</p>
                <p className="font-medium text-slate-900">
                  {new Date(selectedCustomer.registrationDate).toLocaleString()}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Account Status</p>
                <span
                  className={`mt-1 inline-flex rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset ${statusClassNames[selectedCustomer.status]}`}
                >
                  {selectedCustomer.status === 'ACTIVE' ? 'Active' : 'Blocked'}
                </span>
              </div>
            </div>

            <div className="mt-6 flex justify-between border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => {
                  const customerToEdit = selectedCustomer
                  setSelectedCustomer(null)
                  setSelectedCustomerId(null)
                  handleOpenEdit(customerToEdit)
                }}
                //   className="rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-sm font-medium text-blue-700 hover:bg-blue-100"
                className="rounded-lg border border-primary bg-primary-soft px-3.5 py-2 text-sm font-medium text-primary transition-colors hover:opacity-80"
              >
                Edit Profile
              </button>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCustomer(null)
                    setSelectedCustomerId(null)
                  }}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Close
                </button>

                <button
                  type="button"
                  onClick={() => void toggleCustomerStatus(selectedCustomer)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium text-white ${
                    selectedCustomer.status === 'ACTIVE'
                      ? 'bg-rose-600 hover:bg-rose-700'
                      : 'bg-emerald-600 hover:bg-emerald-700'
                  }`}
                >
                  {selectedCustomer.status === 'ACTIVE' ? 'Block Customer' : 'Unblock Customer'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Theme styles: follow the global Settings theme */}
      <style>{`
        .dark .customer-management-page {
          color: #f9fafb;
        }

        .dark .customer-management-page .bg-white {
          background-color: #111827 !important;
          color: #f9fafb !important;
        }

        .dark .customer-management-page .bg-slate-50 {
          background-color: #1f2937 !important;
        }

        .dark .customer-management-page .bg-slate-100 {
          background-color: #374151 !important;
        }

        .dark .customer-management-page .text-slate-900,
        .dark .customer-management-page .text-slate-800 {
          color: #f9fafb !important;
        }

        .dark .customer-management-page .text-slate-700,
        .dark .customer-management-page .text-slate-600 {
          color: #d1d5db !important;
        }

        .dark .customer-management-page .text-slate-500,
        .dark .customer-management-page .text-slate-400 {
          color: #9ca3af !important;
        }

        .dark .customer-management-page .border-slate-100,
        .dark .customer-management-page .border-slate-200,
        .dark .customer-management-page .border-slate-300 {
          border-color: #374151 !important;
        }

        .dark .customer-management-page input,
        .dark .customer-management-page select {
          background-color: #1f2937 !important;
          color: #f9fafb !important;
          border-color: #4b5563 !important;
        }

        .dark .customer-management-page input::placeholder {
          color: #9ca3af !important;
        }

        .dark .customer-management-page option {
          background-color: #1f2937;
          color: #f9fafb;
        }

        .dark .customer-management-page thead,
        .dark .customer-management-page thead tr {
          background-color: #1f2937 !important;
          color: #d1d5db !important;
        }

        .dark .customer-management-page tbody tr {
          border-color: #374151 !important;
        }

        .dark .customer-management-page tbody tr:hover {
          background-color: #1f2937 !important;
        }

        .dark .customer-management-page .divide-slate-100 > :not(:first-child) {
          border-color: #374151 !important;
        }

        /* Active status */
        .dark .customer-management-page .bg-emerald-50 {
          background-color: #064e3b !important;
        }

        .dark .customer-management-page .text-emerald-700 {
          color: #a7f3d0 !important;
        }

        /* Blocked status */
        .dark .customer-management-page .bg-rose-50 {
          background-color: #4c0519 !important;
        }

        .dark .customer-management-page .text-rose-700,
        .dark .customer-management-page .text-rose-800 {
          color: #fecdd3 !important;
        }

        /* Error message */
        .dark .customer-management-page .border-rose-200 {
          border-color: #881337 !important;
        }

        /* Success notification */
        .dark .customer-management-page .bg-emerald-50 {
          background-color: #064e3b !important;
        }

        .dark .customer-management-page .border-emerald-100 {
          border-color: #065f46 !important;
        }

        .dark .customer-management-page .text-emerald-800 {
          color: #a7f3d0 !important;
        }

        /* Information notice */
        .dark .customer-management-page .bg-blue-50 {
          background-color: #172554 !important;
        }

        .dark .customer-management-page .text-blue-700 {
          color: #bfdbfe !important;
        }

        .dark .customer-management-page .border-blue-200 {
          border-color: #1d4ed8 !important;
        }

        /* Modal separators and close button hover */
        .dark .customer-management-page .hover\\:bg-slate-100:hover {
          background-color: #374151 !important;
        }

        .dark .customer-management-page .hover\\:bg-slate-50:hover {
          background-color: #374151 !important;
        }

        /* Modal overlay */
        .dark .customer-management-page .bg-slate-900\\/50 {
          background-color: rgb(0 0 0 / 70%) !important;
        }

        /* Customer page - dynamic primary colour in dark mode */
html.dark .customer-management-page input,
html.dark .customer-management-page select {
  border-color: color-mix(in srgb, var(--primary-color) 55%, #4b5563) !important;
}

html.dark .customer-management-page input:focus,
html.dark .customer-management-page select:focus {
  border-color: var(--primary-color) !important;
  box-shadow: 0 0 0 4px var(--primary-color-soft) !important;
  outline: none !important;
}

      `}</style>
    </section>
  )
}
