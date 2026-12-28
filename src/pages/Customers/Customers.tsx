// import { useCallback, useEffect, useState } from 'react'
// import type { FormEvent } from 'react'
// import {
//   UsersRound,
//   UserRound,
//   UserCheck,
//   UserX,
//   RefreshCw,
//   Plus,
//   Search,
//   Mail,
//   Phone,
//   CalendarDays,
//   Eye,
//   Pencil,
//   Ban,
//   CheckCircle2,
//   X,
//   ChevronLeft,
//   ChevronRight,
//   Loader2,
// } from 'lucide-react'

// import type { Customer, CustomerStatus, CustomerSummary } from '../../types/customer.types'

// import {
//   blockCustomer,
//   fetchCustomer,
//   fetchCustomerPage,
//   fetchCustomerSummary,
//   getCustomerDuplicateField,
//   getCustomerErrorMessage,
//   getCustomerFieldErrors,
//   unblockCustomer,
//   updateCustomer,
// } from '../../services/customerService'

// import {
//   normalizeCustomerFullName,
//   validateCustomerFullName,
//   validateCustomerPhone,
// } from '../../utils/validators'

// type CustomerStatusFilter = 'ALL' | CustomerStatus

// const CUSTOMER_PAGE_SIZE = 20

// const statusClassNames: Record<CustomerStatus, string> = {
//   ACTIVE: 'customer-status-active',
//   BLOCKED: 'customer-status-blocked',
// }

// const EMPTY_SUMMARY: CustomerSummary = {
//   totalCustomers: 0,
//   activeCustomers: 0,
//   blockedCustomers: 0,
// }

// function formatDate(value: string | number | Date): string {
//   const date = new Date(value)

//   if (Number.isNaN(date.getTime())) {
//     return 'â€”'
//   }

//   return date.toLocaleDateString('en-IN', {
//     day: '2-digit',
//     month: 'short',
//     year: 'numeric',
//   })
// }

// function formatDateTime(value: string | number | Date): string {
//   const date = new Date(value)

//   if (Number.isNaN(date.getTime())) {
//     return 'â€”'
//   }

//   return date.toLocaleString('en-IN', {
//     day: '2-digit',
//     month: 'short',
//     year: 'numeric',
//     hour: '2-digit',
//     minute: '2-digit',
//   })
// }

// export default function Customers() {
//   const [customers, setCustomers] = useState<Customer[]>([])
//   const [summary, setSummary] = useState<CustomerSummary>(EMPTY_SUMMARY)

//   // Pagination
//   const [page, setPage] = useState(0)
//   const [totalElements, setTotalElements] = useState(0)
//   const [totalPages, setTotalPages] = useState(0)

//   // Loading and filters
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [search, setSearch] = useState('')
//   const [statusFilter, setStatusFilter] = useState<CustomerStatusFilter>('ALL')
//   const [notice, setNotice] = useState('')

//   // Customer details modal
//   const [selectedCustomerId, setSelectedCustomerId] = useState<string | number | null>(null)
//   const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)
//   const [detailLoading, setDetailLoading] = useState(false)

//   // Edit customer modal
//   const [editCustomer, setEditCustomer] = useState<Customer | null>(null)

//   const [editForm, setEditForm] = useState({
//     fullName: '',
//     email: '',
//     phone: '',
//   })

//   const [editSubmitting, setEditSubmitting] = useState(false)
//   const [editError, setEditError] = useState<string | null>(null)
//   const [editNameError, setEditNameError] = useState<string | null>(null)
//   const [emailError, setEmailError] = useState<string | null>(null)
//   const [editPhoneError, setEditPhoneError] = useState<string | null>(null)

//   // Add customer information modal
//   const [showAddModal, setShowAddModal] = useState(false)

//   // Load customer list and summary
//   const loadData = useCallback(async () => {
//     setLoading(true)
//     setError(null)

//     try {
//       const [list, sum] = await Promise.all([
//         fetchCustomerPage({
//           page,
//           size: CUSTOMER_PAGE_SIZE,
//           search,
//           status: statusFilter,
//         }),
//         fetchCustomerSummary(),
//       ])

//       setCustomers(list.customers)
//       setTotalElements(list.totalElements)
//       setTotalPages(list.totalPages)
//       setSummary(sum)

//       if (list.page !== page) {
//         setPage(list.page)
//       }

//       // Move to the last valid page when the current page is no longer available.
//       if (list.totalPages > 0 && page >= list.totalPages) {
//         setPage(list.totalPages - 1)
//       } else if (list.totalPages === 0 && page !== 0) {
//         setPage(0)
//       }
//     } catch (err) {
//       setError(getCustomerErrorMessage(err))
//     } finally {
//       setLoading(false)
//     }
//   }, [page, search, statusFilter])

//   useEffect(() => {
//     void loadData()
//   }, [loadData])

//   // Visible customer range
//   const firstVisibleCustomer = totalElements === 0 ? 0 : page * CUSTOMER_PAGE_SIZE + 1

//   const lastVisibleCustomer = Math.min((page + 1) * CUSTOMER_PAGE_SIZE, totalElements)

//   // Open customer details
//   const handleOpenDetails = async (customer: Customer) => {
//     setSelectedCustomer(customer)
//     setSelectedCustomerId(customer.id)
//     setDetailLoading(true)

//     try {
//       const freshCustomer = await fetchCustomer(customer.id)
//       setSelectedCustomer(freshCustomer)
//     } catch {
//       // Keep the existing customer information if the request fails.
//     } finally {
//       setDetailLoading(false)
//     }
//   }

//   // Close customer details
//   const handleCloseDetails = () => {
//     setSelectedCustomer(null)
//     setSelectedCustomerId(null)
//     setDetailLoading(false)
//   }

//   // Block or unblock customer
//   async function toggleCustomerStatus(customer: Customer) {
//     const nextStatus = customer.status === 'ACTIVE' ? 'BLOCKED' : 'ACTIVE'

//     const action = nextStatus === 'BLOCKED' ? 'block' : 'unblock'

//     const confirmed = window.confirm(`Are you sure you want to ${action} ${customer.fullName}?`)

//     if (!confirmed) return

//     try {
//       const updated =
//         nextStatus === 'BLOCKED'
//           ? await blockCustomer(customer.id)
//           : await unblockCustomer(customer.id)

//       setCustomers((previous) =>
//         previous.map((item) => (String(item.id) === String(customer.id) ? updated : item)),
//       )

//       if (selectedCustomer && String(selectedCustomer.id) === String(customer.id)) {
//         setSelectedCustomer(updated)
//       }

//       setNotice(
//         `${customer.fullName} has been ${
//           nextStatus === 'BLOCKED' ? 'blocked' : 'unblocked'
//         } successfully.`,
//       )

//       // Reload list and summary to keep counts accurate.
//       void loadData()
//     } catch (err) {
//       setNotice(getCustomerErrorMessage(err))
//     }
//   }

//   // Open edit modal
//   function handleOpenEdit(customer: Customer) {
//     setEditCustomer(customer)

//     setEditForm({
//       fullName: customer.fullName,
//       email: customer.email,
//       phone: customer.phone,
//     })

//     setEditError(null)
//     setEditNameError(null)
//     setEmailError(null)
//     setEditPhoneError(null)
//   }

//   // Close edit modal
//   function handleCloseEdit() {
//     if (editSubmitting) return

//     setEditCustomer(null)
//     setEditError(null)
//     setEditNameError(null)
//     setEmailError(null)
//     setEditPhoneError(null)
//   }

//   // Save edited customer
//   async function handleSaveEdit(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault()

//     if (!editCustomer) return

//     setEditError(null)
//     setEditNameError(null)
//     setEmailError(null)
//     setEditPhoneError(null)

//     const trimmedName = normalizeCustomerFullName(editForm.fullName)
//     const trimmedEmail = editForm.email.trim().toLowerCase()
//     const trimmedPhone = editForm.phone.trim()

//     const nameValidationError = validateCustomerFullName(editForm.fullName)
//     const phoneValidationError = validateCustomerPhone(trimmedPhone)

//     if (nameValidationError) {
//       setEditNameError(nameValidationError)
//     }

//     if (phoneValidationError) {
//       setEditPhoneError(phoneValidationError)
//     }

//     if (!trimmedEmail) {
//       setEmailError('Email address is required.')
//     }

//     if (nameValidationError || phoneValidationError || !trimmedEmail) {
//       return
//     }

//     setEditSubmitting(true)

//     try {
//       const updated = await updateCustomer(editCustomer.id, {
//         full_name: trimmedName,
//         email: trimmedEmail,
//         phone: trimmedPhone,
//       })

//       setCustomers((previous) =>
//         previous.map((customer) =>
//           String(customer.id) === String(editCustomer.id) ? updated : customer,
//         ),
//       )

//       if (selectedCustomer && String(selectedCustomer.id) === String(editCustomer.id)) {
//         setSelectedCustomer(updated)
//       }

//       setEditCustomer(null)
//       setEmailError(null)
//       setEditPhoneError(null)
//       setEditError(null)

//       setNotice(`${updated.fullName}'s profile updated successfully.`)

//       void loadData()
//     } catch (err) {
//       const fieldErrors = getCustomerFieldErrors(err)
//       const message = getCustomerErrorMessage(err)
//       const duplicateField = getCustomerDuplicateField(err)

//       if (duplicateField === 'email') {
//         setEmailError(message)
//       } else if (duplicateField === 'phone') {
//         setEditPhoneError(message)
//       } else if (fieldErrors.fullName || fieldErrors.name) {
//         setEditNameError(fieldErrors.fullName || fieldErrors.name)
//       } else if (fieldErrors.email) {
//         setEmailError(fieldErrors.email)
//       } else if (fieldErrors.phone) {
//         setEditPhoneError(fieldErrors.phone)
//       } else {
//         setEditError(message)
//       }
//     } finally {
//       setEditSubmitting(false)
//     }
//   }

//   return (
//     <section className="customer-management-page">
//       {/* Page heading */}
//       <header className="customer-page-header">
//         <div className="customer-heading-left">
//           <div className="customer-heading-icon">
//             <UsersRound size={23} strokeWidth={2} />
//           </div>

//           <div>
//             <h1 className="customer-page-title">Customer Management</h1>

//             <p className="customer-page-description">
//               Review customer accounts, manage profiles and control account access.
//             </p>
//           </div>
//         </div>

//         <div className="customer-header-actions">
//           <button
//             type="button"
//             onClick={() => void loadData()}
//             disabled={loading}
//             className="customer-button customer-button-secondary"
//           >
//             <RefreshCw size={16} className={loading ? 'customer-spin' : ''} />
//             <span>Refresh</span>
//           </button>

//           <button
//             type="button"
//             onClick={() => {
//               setNotice('')
//               setShowAddModal(true)
//             }}
//             className="customer-button customer-button-primary"
//           >
//             <Plus size={18} strokeWidth={2.5} />
//             <span>Add Customer</span>
//           </button>
//         </div>
//       </header>

//       {/* Error banner */}
//       {error && (
//         <div className="customer-error-banner" role="alert">
//           <div>
//             <p className="font-semibold">{error}</p>

//             <button type="button" onClick={() => void loadData()} className="customer-error-retry">
//               Retry loading customers
//             </button>
//           </div>

//           <button
//             type="button"
//             onClick={() => setError(null)}
//             aria-label="Dismiss error"
//             className="customer-close-button"
//           >
//             <X size={18} />
//           </button>
//         </div>
//       )}

//       {/* Customer summary cards */}
//       <div className="customer-summary-grid">
//         <article className="customer-summary-card">
//           <div className="customer-summary-content">
//             <p className="customer-summary-label">Total Customers</p>
//             <p className="customer-summary-value">{summary.totalCustomers}</p>
//             <p className="customer-summary-description">Registered customer accounts</p>
//           </div>

//           <div className="customer-summary-icon customer-icon-indigo">
//             <UsersRound size={23} />
//           </div>
//         </article>

//         <article className="customer-summary-card">
//           <div className="customer-summary-content">
//             <p className="customer-summary-label">Active Customers</p>
//             <p className="customer-summary-value">{summary.activeCustomers}</p>
//             <p className="customer-summary-description">Accounts with active access</p>
//           </div>

//           <div className="customer-summary-icon customer-icon-green">
//             <UserCheck size={23} />
//           </div>
//         </article>

//         <article className="customer-summary-card">
//           <div className="customer-summary-content">
//             <p className="customer-summary-label">Blocked Customers</p>
//             <p className="customer-summary-value">{summary.blockedCustomers}</p>
//             <p className="customer-summary-description">Accounts with restricted access</p>
//           </div>

//           <div className="customer-summary-icon customer-icon-red">
//             <UserX size={23} />
//           </div>
//         </article>
//       </div>

//       {/* Customer directory */}
//       <section aria-label="Customer list" className="customer-directory-card">
//         {/* Directory heading and filters */}
//         <div className="customer-directory-header">
//           <div className="customer-directory-title-group">
//             <div className="customer-directory-icon">
//               <UsersRound size={20} />
//             </div>

//             <div>
//               <h2 className="customer-directory-title">Customer Directory</h2>

//               <p className="customer-directory-subtitle">
//                 Showing {firstVisibleCustomer}â€“{lastVisibleCustomer} of {totalElements} customers
//               </p>
//             </div>
//           </div>

//           <div className="customer-filters">
//             <div className="customer-search-wrapper">
//               <Search size={17} />

//               <label className="sr-only" htmlFor="customer-search">
//                 Search customers
//               </label>

//               <input
//                 id="customer-search"
//                 type="search"
//                 value={search}
//                 placeholder="Search name, email or phone"
//                 onChange={(event) => {
//                   setPage(0)
//                   setSearch(event.target.value)
//                 }}
//                 className="customer-search-input"
//               />

//               {search && (
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setPage(0)
//                     setSearch('')
//                   }}
//                   aria-label="Clear search"
//                   className="customer-search-clear"
//                 >
//                   <X size={15} />
//                 </button>
//               )}
//             </div>

//             <label className="sr-only" htmlFor="customer-status">
//               Filter by customer status
//             </label>

//             <select
//               id="customer-status"
//               value={statusFilter}
//               onChange={(event) => {
//                 setPage(0)
//                 setStatusFilter(event.target.value as CustomerStatusFilter)
//               }}
//               className="customer-status-select"
//             >
//               <option value="ALL">All Statuses</option>
//               <option value="ACTIVE">Active</option>
//               <option value="BLOCKED">Blocked</option>
//             </select>
//           </div>
//         </div>

//         {/* Success or action notice */}
//         {notice && (
//           <div aria-live="polite" className="customer-notice">
//             <CheckCircle2 size={17} />

//             <p>{notice}</p>

//             <button type="button" onClick={() => setNotice('')} aria-label="Dismiss notification">
//               <X size={17} />
//             </button>
//           </div>
//         )}

//         {/* Customer table */}
//         <div className="customer-table-scroll">
//           <table className="customer-table">
//             <thead>
//               <tr>
//                 <th scope="col" className="customer-column-customer">
//                   Customer
//                 </th>

//                 <th scope="col" className="customer-column-contact">
//                   Contact Information
//                 </th>

//                 <th scope="col" className="customer-column-date">
//                   Registered
//                 </th>

//                 <th scope="col" className="customer-column-status">
//                   Status
//                 </th>

//                 <th scope="col" className="customer-column-actions">
//                   Actions
//                 </th>
//               </tr>
//             </thead>

//             <tbody>
//               {loading && customers.length === 0 ? (
//                 <tr>
//                   <td colSpan={5} className="customer-table-message">
//                     <Loader2 size={22} className="customer-spin" />
//                     <span>Loading customers...</span>
//                   </td>
//                 </tr>
//               ) : customers.length === 0 ? (
//                 <tr>
//                   <td colSpan={5} className="customer-table-message">
//                     <div className="customer-empty-icon">
//                       <UsersRound size={26} />
//                     </div>

//                     <span className="font-semibold">No customers found</span>

//                     <span className="customer-empty-description">
//                       No customers match your search or selected filter.
//                     </span>
//                   </td>
//                 </tr>
//               ) : (
//                 customers.map((customer) => (
//                   <tr key={customer.id}>
//                     <td className="customer-cell">
//                       <div className="customer-person">
//                         <div className="customer-avatar">
//                           <UserRound size={21} />
//                         </div>

//                         <div className="customer-person-info">
//                           <button
//                             type="button"
//                             onClick={() => void handleOpenDetails(customer)}
//                             className="customer-person-name"
//                           >
//                             {customer.fullName}
//                           </button>

//                           <span className="customer-person-id">ID: {customer.id}</span>
//                         </div>
//                       </div>
//                     </td>

//                     <td className="customer-cell customer-contact-cell">
//                       <div className="customer-contact-line">
//                         <Mail size={15} />
//                         <span title={customer.email}>{customer.email}</span>
//                       </div>

//                       <div className="customer-contact-line">
//                         <Phone size={15} />
//                         <span>{customer.phone}</span>
//                       </div>
//                     </td>

//                     <td className="customer-cell customer-date-cell">
//                       <div className="customer-date-content">
//                         <CalendarDays size={16} />
//                         <span>{formatDate(customer.registrationDate)}</span>
//                       </div>
//                     </td>

//                     <td className="customer-cell">
//                       <span
//                         className={`customer-status-badge ${statusClassNames[customer.status]}`}
//                       >
//                         <span className="customer-status-dot" />
//                         {customer.status === 'ACTIVE' ? 'Active' : 'Blocked'}
//                       </span>
//                     </td>

//                     <td className="customer-cell">
//                       <div className="customer-row-actions">
//                         <button
//                           type="button"
//                           onClick={() => void handleOpenDetails(customer)}
//                           className="customer-action-button"
//                           aria-label={`View ${customer.fullName}`}
//                           title="View customer"
//                         >
//                           <Eye size={17} />
//                         </button>

//                         <button
//                           type="button"
//                           onClick={() => handleOpenEdit(customer)}
//                           className="customer-action-button"
//                           aria-label={`Edit ${customer.fullName}`}
//                           title="Edit customer"
//                         >
//                           <Pencil size={16} />
//                         </button>

//                         <button
//                           type="button"
//                           onClick={() => void toggleCustomerStatus(customer)}
//                           className={`customer-action-button ${
//                             customer.status === 'ACTIVE'
//                               ? 'customer-action-block'
//                               : 'customer-action-unblock'
//                           }`}
//                           aria-label={
//                             customer.status === 'ACTIVE'
//                               ? `Block ${customer.fullName}`
//                               : `Unblock ${customer.fullName}`
//                           }
//                           title={
//                             customer.status === 'ACTIVE' ? 'Block customer' : 'Unblock customer'
//                           }
//                         >
//                           {customer.status === 'ACTIVE' ? (
//                             <Ban size={17} />
//                           ) : (
//                             <CheckCircle2 size={17} />
//                           )}
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Pagination */}
//         {totalPages > 1 && (
//           <div className="customer-pagination">
//             <p className="customer-pagination-info">
//               Showing {firstVisibleCustomer}â€“{lastVisibleCustomer} of {totalElements}
//             </p>

//             <div className="customer-pagination-controls">
//               <button
//                 type="button"
//                 onClick={() => setPage((current) => Math.max(0, current - 1))}
//                 disabled={page === 0 || loading}
//                 className="customer-pagination-button"
//               >
//                 <ChevronLeft size={16} />
//                 Previous
//               </button>

//               <span className="customer-page-number">
//                 Page {page + 1} of {totalPages}
//               </span>

//               <button
//                 type="button"
//                 onClick={() => setPage((current) => Math.min(totalPages - 1, current + 1))}
//                 disabled={page + 1 >= totalPages || loading}
//                 className="customer-pagination-button"
//               >
//                 Next
//                 <ChevronRight size={16} />
//               </button>
//             </div>
//           </div>
//         )}
//       </section>

//       {/* Edit Customer Modal */}
//       {editCustomer && (
//         <div
//           className="customer-modal-overlay"
//           onMouseDown={(event) => {
//             if (event.target === event.currentTarget) {
//               handleCloseEdit()
//             }
//           }}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="edit-customer-title"
//             className="customer-modal"
//           >
//             <div className="customer-modal-header">
//               <div className="customer-modal-heading">
//                 <div className="customer-modal-icon">
//                   <Pencil size={19} />
//                 </div>

//                 <div>
//                   <h2 id="edit-customer-title">Edit Customer Profile</h2>

//                   <p>Update customer account information.</p>
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 onClick={handleCloseEdit}
//                 disabled={editSubmitting}
//                 className="customer-modal-close"
//                 aria-label="Close edit form"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             <form onSubmit={handleSaveEdit}>
//               <div className="customer-modal-body">
//                 {editError && (
//                   <div role="alert" className="customer-field-error-box">
//                     {editError}
//                   </div>
//                 )}

//                 <p className="customer-required-note">
//                   <span>*</span> Required fields
//                 </p>

//                 {/* Name */}
//                 <div className="customer-form-field">
//                   <label htmlFor="edit-customer-name">
//                     Full Name <span>*</span>
//                   </label>

//                   <div
//                     className={`customer-input-wrapper ${
//                       editNameError ? 'customer-input-invalid' : ''
//                     }`}
//                   >
//                     <UserRound size={17} />

//                     <input
//                       id="edit-customer-name"
//                       type="text"
//                       required
//                       aria-required="true"
//                       aria-invalid={Boolean(editNameError)}
//                       value={editForm.fullName}
//                       onChange={(event) => {
//                         setEditForm((previous) => ({
//                           ...previous,
//                           fullName: event.target.value,
//                         }))

//                         if (editNameError) {
//                           setEditNameError(null)
//                         }
//                       }}
//                       disabled={editSubmitting}
//                       placeholder="Enter customer name"
//                     />
//                   </div>

//                   {editNameError && (
//                     <p className="customer-field-error" role="alert">
//                       {editNameError}
//                     </p>
//                   )}
//                 </div>

//                 {/* Email */}
//                 <div className="customer-form-field">
//                   <label htmlFor="edit-customer-email">
//                     Email Address <span>*</span>
//                   </label>

//                   <div
//                     className={`customer-input-wrapper ${
//                       emailError ? 'customer-input-invalid' : ''
//                     }`}
//                   >
//                     <Mail size={17} />

//                     <input
//                       id="edit-customer-email"
//                       type="email"
//                       required
//                       aria-required="true"
//                       aria-invalid={Boolean(emailError)}
//                       aria-describedby={emailError ? 'customer-email-error' : undefined}
//                       value={editForm.email}
//                       onChange={(event) => {
//                         setEditForm((previous) => ({
//                           ...previous,
//                           email: event.target.value,
//                         }))

//                         setEmailError(null)
//                         setEditError(null)
//                       }}
//                       disabled={editSubmitting}
//                       placeholder="Enter email address"
//                     />
//                   </div>

//                   {emailError && (
//                     <p id="customer-email-error" role="alert" className="customer-field-error">
//                       {emailError}
//                     </p>
//                   )}
//                 </div>

//                 {/* Phone */}
//                 <div className="customer-form-field">
//                   <label htmlFor="edit-customer-phone">
//                     Mobile Number <span>*</span>
//                   </label>

//                   <div
//                     className={`customer-input-wrapper ${
//                       editPhoneError ? 'customer-input-invalid' : ''
//                     }`}
//                   >
//                     <Phone size={17} />

//                     <input
//                       id="edit-customer-phone"
//                       type="tel"
//                       required
//                       aria-required="true"
//                       aria-invalid={Boolean(editPhoneError)}
//                       value={editForm.phone}
//                       onChange={(event) => {
//                         setEditForm((previous) => ({
//                           ...previous,
//                           phone: event.target.value,
//                         }))

//                         if (editPhoneError) {
//                           setEditPhoneError(null)
//                         }
//                       }}
//                       disabled={editSubmitting}
//                       placeholder="Enter mobile number"
//                     />
//                   </div>

//                   {editPhoneError && (
//                     <p className="customer-field-error" role="alert">
//                       {editPhoneError}
//                     </p>
//                   )}
//                 </div>
//               </div>

//               <div className="customer-modal-footer">
//                 <button
//                   type="button"
//                   onClick={handleCloseEdit}
//                   disabled={editSubmitting}
//                   className="customer-button customer-button-secondary"
//                 >
//                   Cancel
//                 </button>

//                 <button
//                   type="submit"
//                   disabled={editSubmitting}
//                   className="customer-button customer-button-primary"
//                 >
//                   {editSubmitting ? (
//                     <>
//                       <Loader2 size={16} className="customer-spin" />
//                       Saving...
//                     </>
//                   ) : (
//                     <>
//                       <CheckCircle2 size={17} />
//                       Save Changes
//                     </>
//                   )}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* Add Customer Information Modal */}
//       {showAddModal && (
//         <div
//           className="customer-modal-overlay"
//           onMouseDown={(event) => {
//             if (event.target === event.currentTarget) {
//               setShowAddModal(false)
//             }
//           }}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="add-customer-title"
//             className="customer-modal"
//           >
//             <div className="customer-modal-header">
//               <div className="customer-modal-heading">
//                 <div className="customer-modal-icon">
//                   <UsersRound size={20} />
//                 </div>

//                 <div>
//                   <h2 id="add-customer-title">Customer Registration</h2>

//                   <p>Information about adding customer accounts.</p>
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 onClick={() => setShowAddModal(false)}
//                 className="customer-modal-close"
//                 aria-label="Close"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             <div className="customer-modal-body customer-information-body">
//               <div className="customer-information-icon">
//                 <UsersRound size={27} />
//               </div>

//               <p>
//                 Customer accounts are registered through the{' '}
//                 <strong>DOSTH Customer Mobile Application</strong> using phone number OTP
//                 authentication.
//               </p>

//               <p>
//                 Direct manual creation from the Admin portal is disabled to protect mobile
//                 authentication security and guarantee verified phone numbers.
//               </p>

//               <div className="customer-information-note">
//                 You can manage registered customers below: view details, update profiles, or change
//                 active/blocked account status.
//               </div>
//             </div>

//             <div className="customer-modal-footer">
//               <button
//                 type="button"
//                 onClick={() => setShowAddModal(false)}
//                 className="customer-button customer-button-primary"
//               >
//                 Understood
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Customer Details Modal */}
//       {selectedCustomerId !== null && selectedCustomer && (
//         <div
//           className="customer-modal-overlay"
//           onMouseDown={(event) => {
//             if (event.target === event.currentTarget) {
//               handleCloseDetails()
//             }
//           }}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="customer-details-title"
//             className="customer-modal"
//           >
//             <div className="customer-modal-header">
//               <div className="customer-modal-heading">
//                 <div className="customer-modal-icon">
//                   <UserRound size={20} />
//                 </div>

//                 <div>
//                   <h2 id="customer-details-title">Customer Details</h2>

//                   <p>
//                     {detailLoading
//                       ? 'Refreshing customer information...'
//                       : 'Customer account information'}
//                   </p>
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 onClick={handleCloseDetails}
//                 className="customer-modal-close"
//                 aria-label="Close details"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             <div className="customer-modal-body">
//               {detailLoading && (
//                 <div className="customer-detail-loading">
//                   <Loader2 size={16} className="customer-spin" />
//                   Refreshing details...
//                 </div>
//               )}

//               <div className="customer-details-profile">
//                 <div className="customer-details-avatar">
//                   <UserRound size={27} />
//                 </div>

//                 <div>
//                   <h3>{selectedCustomer.fullName}</h3>
//                   <p>Customer ID: {selectedCustomer.id}</p>
//                 </div>
//               </div>

//               <div className="customer-detail-list">
//                 <div className="customer-detail-item">
//                   <span className="customer-detail-icon">
//                     <Mail size={17} />
//                   </span>

//                   <div>
//                     <p>Email Address</p>
//                     <strong>{selectedCustomer.email}</strong>
//                   </div>
//                 </div>

//                 <div className="customer-detail-item">
//                   <span className="customer-detail-icon">
//                     <Phone size={17} />
//                   </span>

//                   <div>
//                     <p>Phone Number</p>
//                     <strong>{selectedCustomer.phone}</strong>
//                   </div>
//                 </div>

//                 <div className="customer-detail-item">
//                   <span className="customer-detail-icon">
//                     <CalendarDays size={17} />
//                   </span>

//                   <div>
//                     <p>Registration Date</p>
//                     <strong>{formatDateTime(selectedCustomer.registrationDate)}</strong>
//                   </div>
//                 </div>

//                 <div className="customer-detail-item">
//                   <span className="customer-detail-icon">
//                     {selectedCustomer.status === 'ACTIVE' ? (
//                       <UserCheck size={17} />
//                     ) : (
//                       <UserX size={17} />
//                     )}
//                   </span>

//                   <div>
//                     <p>Account Status</p>

//                     <span
//                       className={`customer-status-badge ${
//                         statusClassNames[selectedCustomer.status]
//                       }`}
//                     >
//                       <span className="customer-status-dot" />
//                       {selectedCustomer.status === 'ACTIVE' ? 'Active' : 'Blocked'}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="customer-modal-footer customer-details-footer">
//               <button
//                 type="button"
//                 onClick={() => {
//                   const customerToEdit = selectedCustomer
//                   handleCloseDetails()
//                   handleOpenEdit(customerToEdit)
//                 }}
//                 className="customer-button customer-button-secondary customer-edit-profile-button"
//               >
//                 <Pencil size={16} />
//                 Edit Profile
//               </button>

//               <div className="customer-details-footer-right">
//                 <button
//                   type="button"
//                   onClick={handleCloseDetails}
//                   className="customer-button customer-button-secondary"
//                 >
//                   Close
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() => void toggleCustomerStatus(selectedCustomer)}
//                   className={`customer-button ${
//                     selectedCustomer.status === 'ACTIVE'
//                       ? 'customer-button-danger'
//                       : 'customer-button-success'
//                   }`}
//                 >
//                   {selectedCustomer.status === 'ACTIVE' ? (
//                     <>
//                       <Ban size={16} />
//                       Block Customer
//                     </>
//                   ) : (
//                     <>
//                       <CheckCircle2 size={16} />
//                       Unblock Customer
//                     </>
//                   )}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Customer page styling */}
//       <style>{`
//         /* =========================================
//            CUSTOMER PAGE - GLOBAL THEME
//         ========================================= */

//         .customer-management-page {
//           --customer-bg: var(--dashboard-bg, #F6F5FA);
//           --customer-card: var(--surface-color, #FFFFFF);
//           --customer-text: var(--text-color, #25243A);
//           --customer-primary: var(--primary-color, #5145A5);
//           --customer-border: var(--border-color, #E9E5F2);
//           --customer-muted: var(--text-muted, #716D85);

//           --customer-primary-soft: color-mix(
//             in srgb,
//             var(--customer-primary) 11%,
//             var(--customer-card)
//           );

//           --customer-primary-hover: color-mix(
//             in srgb,
//             var(--customer-primary) 85%,
//             #000000
//           );

//           position: relative;
//           isolation: isolate;
//           width: 100%;
//           min-width: 0;
//           max-width: 100%;
//           min-height: 100%;
//           box-sizing: border-box;
//           padding: 20px;
//           color: var(--customer-text);
//           background: var(--customer-bg);
//           overflow-x: clip;
//           animation: customerPageEnter 0.4s ease-out;
//         }

//         .dark .customer-management-page {
//           --customer-bg: var(--dashboard-bg, #151422);
//           --customer-card: var(--surface-color, #211F32);
//           --customer-text: var(--text-color, #F2F0FA);
//           --customer-primary: var(--primary-color, #A99BF5);
//           --customer-border: var(--border-color, #39354F);
//           --customer-muted: var(--text-muted, #B2ADC5);

//           --customer-primary-soft: color-mix(
//             in srgb,
//             var(--customer-primary) 17%,
//             var(--customer-card)
//           );

//           --customer-primary-hover: color-mix(
//             in srgb,
//             var(--customer-primary) 85%,
//             #FFFFFF
//           );
//         }

//         .customer-management-page *,
//         .customer-management-page *::before,
//         .customer-management-page *::after {
//           box-sizing: border-box;
//         }

//         /* =========================================
//            ANIMATED BACKGROUND
//         ========================================= */

//         .customer-management-page::before,
//         .customer-management-page::after {
//           position: absolute;
//           z-index: -1;
//           width: 300px;
//           height: 300px;
//           border-radius: 50%;
//           content: '';
//           pointer-events: none;
//           filter: blur(75px);
//           opacity: 0.12;
//         }

//         .customer-management-page::before {
//           top: 30px;
//           right: -100px;
//           background: var(--customer-primary);
//           animation: customerAmbientOne 12s ease-in-out infinite alternate;
//         }

//         .customer-management-page::after {
//           bottom: 100px;
//           left: -130px;
//           background: color-mix(
//             in srgb,
//             var(--customer-primary) 65%,
//             #8B9CF5
//           );
//           animation: customerAmbientTwo 15s ease-in-out infinite alternate;
//         }

//         @keyframes customerPageEnter {
//           from {
//             opacity: 0;
//             transform: translateY(5px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         @keyframes customerAmbientOne {
//           from {
//             transform: translate(0, 0) scale(1);
//           }
//           to {
//             transform: translate(-45px, 35px) scale(1.2);
//           }
//         }

//         @keyframes customerAmbientTwo {
//           from {
//             transform: translate(0, 0) scale(1);
//           }
//           to {
//             transform: translate(45px, -35px) scale(1.15);
//           }
//         }

//         /* Hide scrollbars while keeping scrolling functional */
//         .customer-management-page,
//         .customer-management-page * {
//           scrollbar-width: none;
//           -ms-overflow-style: none;
//         }

//         .customer-management-page::-webkit-scrollbar,
//         .customer-management-page *::-webkit-scrollbar {
//           display: none;
//           width: 0;
//           height: 0;
//         }

//         html:has(.customer-management-page),
//         body:has(.customer-management-page),
//         #root:has(.customer-management-page),
//         .dashboard-content:has(.customer-management-page) {
//           scrollbar-width: none !important;
//           -ms-overflow-style: none !important;
//         }

//         html:has(.customer-management-page)::-webkit-scrollbar,
//         body:has(.customer-management-page)::-webkit-scrollbar,
//         #root:has(.customer-management-page)::-webkit-scrollbar,
//         .dashboard-content:has(.customer-management-page)::-webkit-scrollbar {
//           display: none !important;
//           width: 0 !important;
//           height: 0 !important;
//         }

//         /* =========================================
//            PAGE HEADER
//         ========================================= */

//         .customer-page-header {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 18px;
//           margin-bottom: 22px;
//         }

//         .customer-heading-left {
//           display: flex;
//           align-items: center;
//           min-width: 0;
//           gap: 13px;
//         }

//         .customer-heading-icon {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           flex: 0 0 48px;
//           width: 48px;
//           height: 48px;
//           border-radius: 14px;
//           color: #FFFFFF;
//           background: var(--customer-primary);
//           box-shadow: 0 5px 14px color-mix(
//             in srgb,
//             var(--customer-primary) 20%,
//             transparent
//           );
//         }

//         .dark .customer-heading-icon {
//           color: #FFFFFF;
//           background: var(--customer-primary);
//         }

//         .customer-page-title {
//           margin: 0;
//           color: var(--customer-text);
//           font-size: 24px;
//           line-height: 1.3;
//           font-weight: 750;
//           letter-spacing: -0.55px;
//         }

//         .customer-page-description {
//           margin: 5px 0 0;
//           color: var(--customer-muted);
//           font-size: 13px;
//           line-height: 1.5;
//         }

//         .customer-header-actions {
//           display: flex;
//           flex-shrink: 0;
//           align-items: center;
//           gap: 10px;
//         }

//         /* =========================================
//            BUTTONS
//         ========================================= */

//         .customer-button {
//           display: inline-flex;
//           min-height: 42px;
//           align-items: center;
//           justify-content: center;
//           gap: 8px;
//           padding: 0 16px;
//           border: 1px solid transparent;
//           border-radius: 11px;
//           font-size: 13px;
//           font-weight: 650;
//           line-height: 1;
//           cursor: pointer;
//           white-space: nowrap;
//           transition:
//             background 0.18s ease,
//             border-color 0.18s ease,
//             color 0.18s ease,
//             box-shadow 0.18s ease,
//             transform 0.18s ease;
//         }

//         .customer-button:active:not(:disabled) {
//           transform: scale(0.98);
//         }

//         .customer-button:disabled {
//           cursor: not-allowed;
//           opacity: 0.55;
//         }

//         .customer-button-primary {
//           color: #FFFFFF;
//           background: var(--customer-primary);
//           border-color: var(--customer-primary);
//           box-shadow: 0 4px 12px color-mix(
//             in srgb,
//             var(--customer-primary) 23%,
//             transparent
//           );
//         }

//         .customer-button-primary:hover:not(:disabled) {
//           color: #FFFFFF;
//           background: var(--customer-primary-hover);
//           border-color: var(--customer-primary-hover);
//           box-shadow: 0 6px 16px color-mix(
//             in srgb,
//             var(--customer-primary) 28%,
//             transparent
//           );
//         }

//         .dark .customer-button-primary {
//           color: #FFFFFF;
//           background: var(--customer-primary);
//           border-color: var(--customer-primary);
//           box-shadow: none;
//         }

//         .dark .customer-button-primary:hover:not(:disabled) {
//           color: #FFFFFF;
//           background: var(--customer-primary-hover);
//           border-color: var(--customer-primary-hover);
//         }

//         .customer-button-secondary {
//           color: var(--customer-text);
//           background: var(--customer-card);
//           border-color: var(--customer-border);
//         }

//         .customer-button-secondary:hover:not(:disabled) {
//           color: var(--customer-primary);
//           border-color: var(--customer-primary);
//           background: var(--customer-primary-soft);
//         }

//         .customer-button-danger {
//           color: #FFFFFF;
//           background: #D64545;
//           border-color: #D64545;
//         }

//         .customer-button-danger:hover:not(:disabled) {
//           background: #BD3535;
//         }

//         .customer-button-success {
//           color: #FFFFFF;
//           background: #168653;
//           border-color: #168653;
//         }

//         .customer-button-success:hover:not(:disabled) {
//           background: #116D43;
//         }

//         .customer-button:focus-visible,
//         .customer-action-button:focus-visible,
//         .customer-pagination-button:focus-visible,
//         .customer-modal-close:focus-visible {
//           outline: 3px solid color-mix(
//             in srgb,
//             var(--customer-primary) 35%,
//             transparent
//           );
//           outline-offset: 2px;
//         }

//         .customer-spin {
//           animation: customerSpin 1s linear infinite;
//         }

//         @keyframes customerSpin {
//           to {
//             transform: rotate(360deg);
//           }
//         }

//         /* =========================================
//            SUMMARY CARDS
//         ========================================= */

//         .customer-summary-grid {
//           display: grid;
//           grid-template-columns: repeat(3, minmax(0, 1fr));
//           gap: 16px;
//           margin-bottom: 22px;
//         }

//         .customer-summary-card {
//           display: flex;
//           min-width: 0;
//           min-height: 135px;
//           align-items: center;
//           justify-content: space-between;
//           gap: 15px;
//           padding: 22px;
//           border: 1px solid var(--customer-border);
//           border-radius: 17px;
//           background: var(--customer-card);
//           box-shadow: 0 2px 8px rgb(37 36 58 / 3%);
//           transition:
//             transform 0.2s ease,
//             box-shadow 0.2s ease,
//             border-color 0.2s ease;
//         }

//         .customer-summary-card:hover {
//           transform: translateY(-2px);
//           border-color: color-mix(
//             in srgb,
//             var(--customer-primary) 35%,
//             var(--customer-border)
//           );
//           box-shadow: 0 7px 18px rgb(37 36 58 / 6%);
//         }

//         .customer-summary-content {
//           min-width: 0;
//         }

//         .customer-summary-label {
//           margin: 0;
//           color: var(--customer-muted);
//           font-size: 13px;
//           font-weight: 550;
//         }

//         .customer-summary-value {
//           margin: 9px 0 4px;
//           color: var(--customer-text);
//           font-size: 30px;
//           font-weight: 750;
//           line-height: 1.1;
//           letter-spacing: -0.7px;
//         }

//         .customer-summary-description {
//           margin: 0;
//           color: var(--customer-muted);
//           font-size: 11px;
//         }

//         .customer-summary-icon {
//           display: flex;
//           width: 48px;
//           height: 48px;
//           flex: 0 0 48px;
//           align-items: center;
//           justify-content: center;
//           border-radius: 14px;
//         }

//         .customer-icon-indigo {
//           color: var(--customer-primary);
//           background: var(--customer-primary-soft);
//         }

//         .customer-icon-green {
//           color: #168653;
//           background: #E8F7EF;
//         }

//         .dark .customer-icon-green {
//           color: #68D6A0;
//           background: #17392D;
//         }

//         .customer-icon-red {
//           color: #D64545;
//           background: #FDECEC;
//         }

//         .dark .customer-icon-red {
//           color: #FF8585;
//           background: #432323;
//         }

//         /* =========================================
//            ERROR BANNER
//         ========================================= */

//         .customer-error-banner {
//           display: flex;
//           align-items: flex-start;
//           justify-content: space-between;
//           gap: 12px;
//           margin-bottom: 17px;
//           padding: 14px 16px;
//           border: 1px solid #F2CACA;
//           border-radius: 12px;
//           color: #A52E2E;
//           background: #FDECEC;
//           font-size: 13px;
//         }

//         .dark .customer-error-banner {
//           color: #FF8585;
//           border-color: #693333;
//           background: #432323;
//         }

//         .customer-error-retry {
//           margin-top: 7px;
//           color: inherit;
//           font-size: 12px;
//           font-weight: 650;
//           text-decoration: underline;
//           cursor: pointer;
//         }

//         .customer-close-button {
//           padding: 3px;
//           color: inherit;
//           cursor: pointer;
//         }

//         /* =========================================
//            CUSTOMER DIRECTORY
//         ========================================= */

//         .customer-directory-card {
//           min-width: 0;
//           overflow: hidden;
//           border: 1px solid var(--customer-border);
//           border-radius: 17px;
//           background: var(--customer-card);
//           box-shadow: 0 2px 9px rgb(37 36 58 / 3%);
//         }

//         .customer-directory-header {
//           display: flex;
//           min-height: 88px;
//           align-items: center;
//           justify-content: space-between;
//           gap: 18px;
//           padding: 18px 21px;
//           border-bottom: 1px solid var(--customer-border);
//         }

//         .customer-directory-title-group {
//           display: flex;
//           min-width: 0;
//           align-items: center;
//           gap: 12px;
//         }

//         .customer-directory-icon {
//           display: flex;
//           width: 40px;
//           height: 40px;
//           flex: 0 0 40px;
//           align-items: center;
//           justify-content: center;
//           border-radius: 12px;
//           color: var(--customer-primary);
//           background: var(--customer-primary-soft);
//         }

//         .customer-directory-title {
//           margin: 0;
//           color: var(--customer-text);
//           font-size: 17px;
//           font-weight: 720;
//           letter-spacing: -0.2px;
//         }

//         .customer-directory-subtitle {
//           margin: 5px 0 0;
//           color: var(--customer-muted);
//           font-size: 11px;
//         }

//         .customer-filters {
//           display: flex;
//           align-items: center;
//           justify-content: flex-end;
//           gap: 10px;
//         }

//         .customer-search-wrapper {
//           display: flex;
//           width: 290px;
//           min-height: 43px;
//           align-items: center;
//           gap: 9px;
//           padding: 0 12px;
//           border: 1px solid var(--customer-border);
//           border-radius: 11px;
//           color: var(--customer-muted);
//           background: var(--customer-card);
//           transition:
//             border-color 0.18s ease,
//             box-shadow 0.18s ease;
//         }

//         .customer-search-wrapper:focus-within {
//           border-color: var(--customer-primary);
//           box-shadow: 0 0 0 3px var(--customer-primary-soft);
//         }

//         .customer-search-input {
//           width: 100%;
//           min-width: 0;
//           border: 0;
//           outline: 0;
//           color: var(--customer-text);
//           background: transparent;
//           font-size: 12px;
//         }

//         .customer-search-input::placeholder {
//           color: var(--customer-muted);
//           opacity: 0.85;
//         }

//         .customer-search-input::-webkit-search-cancel-button {
//           display: none;
//         }

//         .customer-search-clear {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           color: var(--customer-muted);
//           cursor: pointer;
//         }

//         .customer-status-select {
//           min-width: 145px;
//           min-height: 43px;
//           padding: 0 30px 0 12px;
//           border: 1px solid var(--customer-border);
//           border-radius: 11px;
//           outline: none;
//           color: var(--customer-text);
//           background: var(--customer-card);
//           font-size: 12px;
//           cursor: pointer;
//         }

//         .customer-status-select:focus {
//           border-color: var(--customer-primary);
//           box-shadow: 0 0 0 3px var(--customer-primary-soft);
//         }

//         /* =========================================
//            NOTIFICATION
//         ========================================= */

//         .customer-notice {
//           display: flex;
//           align-items: center;
//           gap: 10px;
//           padding: 12px 18px;
//           border-bottom: 1px solid #C9EBD8;
//           color: #168653;
//           background: #E8F7EF;
//           font-size: 12px;
//         }

//         .dark .customer-notice {
//           color: #68D6A0;
//           border-color: #285642;
//           background: #17392D;
//         }

//         .customer-notice p {
//           flex: 1;
//           margin: 0;
//         }

//         .customer-notice button {
//           display: flex;
//           padding: 2px;
//           color: inherit;
//           cursor: pointer;
//         }

//         /* =========================================
//            TABLE
//         ========================================= */

//         .customer-table-scroll {
//           width: 100%;
//           max-width: 100%;
//           overflow-x: auto;
//           overflow-y: hidden;
//           scrollbar-width: none;
//           -ms-overflow-style: none;
//         }

//         .customer-table-scroll::-webkit-scrollbar {
//           display: none;
//           width: 0;
//           height: 0;
//         }

//         .customer-table {
//           width: 100%;
//           min-width: 850px;
//           border-collapse: separate;
//           border-spacing: 0;
//           table-layout: fixed;
//           text-align: left;
//         }

//         .customer-table thead {
//           background: color-mix(
//             in srgb,
//             var(--customer-primary) 5%,
//             var(--customer-card)
//           );
//         }

//         .customer-table th {
//           height: 49px;
//           padding: 0 17px;
//           border-bottom: 1px solid var(--customer-border);
//           color: var(--customer-muted);
//           font-size: 10px;
//           font-weight: 750;
//           letter-spacing: 0.45px;
//           text-transform: uppercase;
//           white-space: nowrap;
//         }

//         .customer-column-customer {
//           width: 25%;
//         }

//         .customer-column-contact {
//           width: 25%;
//         }

//         .customer-column-date {
//           width: 18%;
//         }

//         .customer-column-status {
//           width: 13%;
//         }

//         .customer-column-actions {
//           width: 19%;
//           text-align: right;
//         }

//         .customer-table tbody tr {
//           background: var(--customer-card);
//           transition: background 0.16s ease;
//         }

//         .customer-table tbody tr:hover {
//           background: var(--customer-primary-soft);
//         }

//         .customer-table td {
//           height: 75px;
//           padding: 11px 17px;
//           border-bottom: 1px solid var(--customer-border);
//           color: var(--customer-text);
//           font-size: 12px;
//           vertical-align: middle;
//         }

//         .customer-table tbody tr:last-child td {
//           border-bottom: 0;
//         }

//         .customer-person {
//           display: flex;
//           min-width: 0;
//           align-items: center;
//           gap: 11px;
//         }

//         .customer-avatar {
//           display: flex;
//           width: 43px;
//           height: 43px;
//           flex: 0 0 43px;
//           align-items: center;
//           justify-content: center;
//           border: 1px solid color-mix(
//             in srgb,
//             var(--customer-primary) 25%,
//             var(--customer-border)
//           );
//           border-radius: 13px;
//           color: var(--customer-primary);
//           background: var(--customer-primary-soft);
//         }

//         .customer-person-info {
//           display: flex;
//           min-width: 0;
//           flex-direction: column;
//           gap: 5px;
//         }

//         .customer-person-name {
//           max-width: 100%;
//           overflow: hidden;
//           color: var(--customer-text);
//           font-size: 12px;
//           font-weight: 700;
//           text-align: left;
//           text-overflow: ellipsis;
//           white-space: nowrap;
//           cursor: pointer;
//         }

//         .customer-person-name:hover {
//           color: var(--customer-primary);
//           text-decoration: underline;
//         }

//         .customer-person-id {
//           color: var(--customer-muted);
//           font-size: 10px;
//         }

//         .customer-contact-cell {
//           min-width: 0;
//         }

//         .customer-contact-line {
//           display: flex;
//           min-width: 0;
//           align-items: center;
//           gap: 8px;
//           color: var(--customer-muted);
//         }

//         .customer-contact-line + .customer-contact-line {
//           margin-top: 7px;
//         }

//         .customer-contact-line svg {
//           flex: 0 0 15px;
//         }

//         .customer-contact-line span {
//           overflow: hidden;
//           color: var(--customer-text);
//           text-overflow: ellipsis;
//           white-space: nowrap;
//         }

//         .customer-date-content {
//           display: flex;
//           align-items: center;
//           gap: 8px;
//           color: var(--customer-muted);
//           white-space: nowrap;
//         }

//         .customer-date-content span {
//           color: var(--customer-text);
//         }

//         /* =========================================
//            STATUS BADGES
//         ========================================= */

//         .customer-status-badge {
//           display: inline-flex;
//           min-height: 27px;
//           align-items: center;
//           justify-content: center;
//           gap: 7px;
//           padding: 0 10px;
//           border-radius: 999px;
//           font-size: 10px;
//           font-weight: 700;
//           white-space: nowrap;
//         }

//         .customer-status-dot {
//           width: 7px;
//           height: 7px;
//           flex: 0 0 7px;
//           border-radius: 50%;
//           background: currentColor;
//         }

//         .customer-status-active {
//           color: #168653;
//           background: #E8F7EF;
//         }

//         .dark .customer-status-active {
//           color: #68D6A0;
//           background: #17392D;
//         }

//         .customer-status-blocked {
//           color: #D64545;
//           background: #FDECEC;
//         }

//         .dark .customer-status-blocked {
//           color: #FF8585;
//           background: #432323;
//         }

//         /* =========================================
//            ROW ACTION ICON BUTTONS
//         ========================================= */

//         .customer-row-actions {
//           display: flex;
//           align-items: center;
//           justify-content: flex-end;
//           gap: 7px;
//         }

//         .customer-action-button {
//           display: inline-flex;
//           width: 36px;
//           height: 36px;
//           flex: 0 0 36px;
//           align-items: center;
//           justify-content: center;
//           border: 1px solid var(--customer-border);
//           border-radius: 10px;
//           color: var(--customer-muted);
//           background: var(--customer-card);
//           cursor: pointer;
//           transition:
//             color 0.17s ease,
//             background 0.17s ease,
//             border-color 0.17s ease,
//             transform 0.17s ease;
//         }

//         .customer-action-button:hover {
//           color: var(--customer-primary);
//           border-color: var(--customer-primary);
//           background: var(--customer-primary-soft);
//           transform: translateY(-1px);
//         }

//         .customer-action-block {
//           color: #D64545;
//         }

//         .customer-action-block:hover {
//           color: #FFFFFF;
//           border-color: #D64545;
//           background: #D64545;
//         }

//         .customer-action-unblock {
//           color: #168653;
//         }

//         .customer-action-unblock:hover {
//           color: #FFFFFF;
//           border-color: #168653;
//           background: #168653;
//         }

//         /* =========================================
//            EMPTY AND LOADING STATES
//         ========================================= */

//         .customer-table-message {
//           height: 180px !important;
//           text-align: center !important;
//           color: var(--customer-muted) !important;
//         }

//         .customer-table-message > svg {
//           display: inline-block;
//           margin-right: 8px;
//           vertical-align: middle;
//           color: var(--customer-primary);
//         }

//         .customer-empty-icon {
//           display: flex;
//           width: 48px;
//           height: 48px;
//           align-items: center;
//           justify-content: center;
//           margin: 0 auto 10px;
//           border-radius: 14px;
//           color: var(--customer-primary);
//           background: var(--customer-primary-soft);
//         }

//         .customer-empty-description {
//           display: block;
//           margin-top: 6px;
//           color: var(--customer-muted);
//           font-size: 11px;
//         }

//         /* =========================================
//            PAGINATION
//         ========================================= */

//         .customer-pagination {
//           display: flex;
//           min-height: 66px;
//           align-items: center;
//           justify-content: space-between;
//           gap: 12px;
//           padding: 12px 19px;
//           border-top: 1px solid var(--customer-border);
//         }

//         .customer-pagination-info {
//           margin: 0;
//           color: var(--customer-muted);
//           font-size: 11px;
//         }

//         .customer-pagination-controls {
//           display: flex;
//           align-items: center;
//           gap: 10px;
//         }

//         .customer-pagination-button {
//           display: inline-flex;
//           min-height: 34px;
//           align-items: center;
//           justify-content: center;
//           gap: 5px;
//           padding: 0 10px;
//           border: 1px solid var(--customer-border);
//           border-radius: 9px;
//           color: var(--customer-text);
//           background: var(--customer-card);
//           font-size: 11px;
//           font-weight: 600;
//           cursor: pointer;
//           transition: all 0.18s ease;
//         }

//         .customer-pagination-button:hover:not(:disabled) {
//           color: var(--customer-primary);
//           border-color: var(--customer-primary);
//           background: var(--customer-primary-soft);
//         }

//         .customer-pagination-button:disabled {
//           opacity: 0.4;
//           cursor: not-allowed;
//         }

//         .customer-page-number {
//           color: var(--customer-muted);
//           font-size: 11px;
//           white-space: nowrap;
//         }

//         /* =========================================
//            MODALS
//         ========================================= */

//         .customer-modal-overlay {
//           position: fixed;
//           z-index: 1000;
//           inset: 0;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           padding: 18px;
//           overflow-y: auto;
//           background: rgb(21 20 34 / 55%);
//           backdrop-filter: blur(5px);
//           animation: customerOverlayEnter 0.2s ease-out;
//         }

//         @keyframes customerOverlayEnter {
//           from {
//             opacity: 0;
//           }
//           to {
//             opacity: 1;
//           }
//         }

//         .customer-modal {
//           width: 100%;
//           max-width: 490px;
//           max-height: min(90vh, 760px);
//           overflow-y: auto;
//           border: 1px solid var(--customer-border);
//           border-radius: 18px;
//           color: var(--customer-text);
//           background: var(--customer-card);
//           box-shadow: 0 20px 60px rgb(0 0 0 / 22%);
//           scrollbar-width: none;
//           animation: customerModalEnter 0.25s ease-out;
//         }

//         @keyframes customerModalEnter {
//           from {
//             opacity: 0;
//             transform: translateY(10px) scale(0.985);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0) scale(1);
//           }
//         }

//         .customer-modal::-webkit-scrollbar {
//           display: none;
//         }

//         .customer-modal-header {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 12px;
//           padding: 19px 21px;
//           border-bottom: 1px solid var(--customer-border);
//         }

//         .customer-modal-heading {
//           display: flex;
//           min-width: 0;
//           align-items: center;
//           gap: 12px;
//         }

//         .customer-modal-icon {
//           display: flex;
//           width: 42px;
//           height: 42px;
//           flex: 0 0 42px;
//           align-items: center;
//           justify-content: center;
//           border-radius: 12px;
//           color: var(--customer-primary);
//           background: var(--customer-primary-soft);
//         }

//         .customer-modal-heading h2 {
//           margin: 0;
//           color: var(--customer-text);
//           font-size: 16px;
//           font-weight: 750;
//         }

//         .customer-modal-heading p {
//           margin: 4px 0 0;
//           color: var(--customer-muted);
//           font-size: 11px;
//         }

//         .customer-modal-close {
//           display: flex;
//           width: 34px;
//           height: 34px;
//           flex: 0 0 34px;
//           align-items: center;
//           justify-content: center;
//           border-radius: 9px;
//           color: var(--customer-muted);
//           cursor: pointer;
//           transition: all 0.18s ease;
//         }

//         .customer-modal-close:hover {
//           color: var(--customer-primary);
//           background: var(--customer-primary-soft);
//         }

//         .customer-modal-close:disabled {
//           opacity: 0.5;
//           cursor: not-allowed;
//         }

//         .customer-modal-body {
//           display: flex;
//           flex-direction: column;
//           gap: 16px;
//           padding: 20px 21px;
//         }

//         .customer-required-note {
//           margin: 0;
//           color: var(--customer-muted);
//           font-size: 11px;
//         }

//         .customer-required-note span,
//         .customer-form-field label span {
//           color: #D64545;
//         }

//         .customer-form-field {
//           display: flex;
//           flex-direction: column;
//           gap: 7px;
//         }

//         .customer-form-field label {
//           color: var(--customer-text);
//           font-size: 12px;
//           font-weight: 650;
//         }

//         .customer-input-wrapper {
//           display: flex;
//           min-height: 44px;
//           align-items: center;
//           gap: 10px;
//           padding: 0 12px;
//           border: 1px solid var(--customer-border);
//           border-radius: 10px;
//           color: var(--customer-muted);
//           background: var(--customer-card);
//           transition:
//             border-color 0.18s ease,
//             box-shadow 0.18s ease;
//         }

//         .customer-input-wrapper:focus-within {
//           border-color: var(--customer-primary);
//           box-shadow: 0 0 0 3px var(--customer-primary-soft);
//         }

//         .customer-input-wrapper input {
//           width: 100%;
//           min-width: 0;
//           height: 42px;
//           border: 0;
//           outline: 0;
//           color: var(--customer-text);
//           background: transparent;
//           font-size: 12px;
//         }

//         .customer-input-wrapper input::placeholder {
//           color: var(--customer-muted);
//         }

//         .customer-input-invalid {
//           border-color: #D64545 !important;
//         }

//         .customer-input-invalid:focus-within {
//           box-shadow: 0 0 0 3px rgb(214 69 69 / 12%);
//         }

//         .customer-field-error {
//           margin: 0;
//           color: #D64545;
//           font-size: 11px;
//         }

//         .customer-field-error-box {
//           padding: 11px 12px;
//           border: 1px solid #F2CACA;
//           border-radius: 9px;
//           color: #A52E2E;
//           background: #FDECEC;
//           font-size: 12px;
//         }

//         .dark .customer-field-error-box {
//           color: #FF8585;
//           border-color: #693333;
//           background: #432323;
//         }

//         .customer-modal-footer {
//           display: flex;
//           align-items: center;
//           justify-content: flex-end;
//           gap: 9px;
//           padding: 15px 21px;
//           border-top: 1px solid var(--customer-border);
//         }

//         .customer-information-body {
//           gap: 13px;
//           color: var(--customer-muted);
//           font-size: 12px;
//           line-height: 1.7;
//         }

//         .customer-information-body p {
//           margin: 0;
//         }

//         .customer-information-body strong {
//           color: var(--customer-text);
//         }

//         .customer-information-icon {
//           display: flex;
//           width: 54px;
//           height: 54px;
//           align-items: center;
//           justify-content: center;
//           border-radius: 15px;
//           color: var(--customer-primary);
//           background: var(--customer-primary-soft);
//         }

//         .customer-information-note {
//           padding: 13px;
//           border: 1px solid var(--customer-border);
//           border-radius: 11px;
//           color: var(--customer-primary);
//           background: var(--customer-primary-soft);
//           font-size: 11px;
//           line-height: 1.6;
//         }

//         /* =========================================
//            CUSTOMER DETAILS
//         ========================================= */

//         .customer-detail-loading {
//           display: flex;
//           align-items: center;
//           gap: 8px;
//           color: var(--customer-primary);
//           font-size: 11px;
//         }

//         .customer-details-profile {
//           display: flex;
//           align-items: center;
//           gap: 13px;
//           padding-bottom: 17px;
//           border-bottom: 1px solid var(--customer-border);
//         }

//         .customer-details-avatar {
//           display: flex;
//           width: 54px;
//           height: 54px;
//           flex: 0 0 54px;
//           align-items: center;
//           justify-content: center;
//           border: 1px solid var(--customer-border);
//           border-radius: 15px;
//           color: var(--customer-primary);
//           background: var(--customer-primary-soft);
//         }

//         .customer-details-profile h3 {
//           margin: 0;
//           color: var(--customer-text);
//           font-size: 15px;
//           font-weight: 750;
//         }

//         .customer-details-profile p {
//           margin: 5px 0 0;
//           color: var(--customer-muted);
//           font-size: 11px;
//         }

//         .customer-detail-list {
//           display: flex;
//           flex-direction: column;
//           gap: 17px;
//         }

//         .customer-detail-item {
//           display: flex;
//           align-items: center;
//           gap: 12px;
//         }

//         .customer-detail-icon {
//           display: flex;
//           width: 37px;
//           height: 37px;
//           flex: 0 0 37px;
//           align-items: center;
//           justify-content: center;
//           border-radius: 11px;
//           color: var(--customer-primary);
//           background: var(--customer-primary-soft);
//         }

//         .customer-detail-item p {
//           margin: 0 0 4px;
//           color: var(--customer-muted);
//           font-size: 10px;
//         }

//         .customer-detail-item strong {
//           display: block;
//           overflow-wrap: anywhere;
//           color: var(--customer-text);
//           font-size: 12px;
//           font-weight: 650;
//         }

//         .customer-details-footer {
//           justify-content: space-between;
//           flex-wrap: wrap;
//         }

//         .customer-details-footer-right {
//           display: flex;
//           align-items: center;
//           gap: 8px;
//         }

//         .customer-edit-profile-button {
//           color: var(--customer-primary);
//           border-color: var(--customer-border);
//           background: var(--customer-primary-soft);
//         }

//         /* =========================================
//            RESPONSIVE LAYOUT
//         ========================================= */

//         @media (max-width: 1100px) {
//           .customer-management-page {
//             padding: 17px;
//           }

//           .customer-summary-grid {
//             gap: 12px;
//           }

//           .customer-summary-card {
//             padding: 17px;
//           }

//           .customer-directory-header {
//             align-items: flex-start;
//             flex-direction: column;
//           }

//           .customer-filters {
//             width: 100%;
//             justify-content: flex-start;
//           }

//           .customer-search-wrapper {
//             flex: 1;
//             width: auto;
//           }
//         }

//         @media (max-width: 700px) {
//           .customer-management-page {
//             padding: 13px;
//           }

//           .customer-page-header {
//             align-items: flex-start;
//             flex-direction: column;
//             gap: 14px;
//           }

//           .customer-page-title {
//             font-size: 20px;
//           }

//           .customer-heading-icon {
//             width: 43px;
//             height: 43px;
//             flex-basis: 43px;
//           }

//           .customer-header-actions {
//             width: 100%;
//           }

//           .customer-header-actions .customer-button {
//             flex: 1;
//           }

//           .customer-summary-grid {
//             grid-template-columns: 1fr;
//             gap: 10px;
//           }

//           .customer-summary-card {
//             min-height: 105px;
//             padding: 16px;
//           }

//           .customer-summary-value {
//             font-size: 25px;
//           }

//           .customer-directory-header {
//             padding: 15px;
//           }

//           .customer-filters {
//             align-items: stretch;
//             flex-direction: column;
//           }

//           .customer-search-wrapper,
//           .customer-status-select {
//             width: 100%;
//             min-height: 42px;
//           }

//           .customer-pagination {
//             align-items: flex-start;
//             flex-direction: column;
//           }

//           .customer-pagination-controls {
//             width: 100%;
//             justify-content: space-between;
//           }

//           .customer-modal-overlay {
//             align-items: flex-start;
//             padding: 12px;
//           }

//           .customer-modal {
//             margin: auto 0;
//           }

//           .customer-details-footer {
//             align-items: stretch;
//             flex-direction: column;
//           }

//           .customer-details-footer > button {
//             width: 100%;
//           }

//           .customer-details-footer-right {
//             width: 100%;
//           }

//           .customer-details-footer-right button {
//             flex: 1;
//           }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .customer-management-page,
//           .customer-management-page *,
//           .customer-management-page *::before,
//           .customer-management-page *::after {
//             animation: none !important;
//             scroll-behavior: auto !important;
//             transition: none !important;
//           }
//         }
//       `}</style>
//     </section>
//   )
// }

// import { useCallback, useEffect, useState } from 'react'
// import type { FormEvent } from 'react'
// import {
//   UsersRound,
//   UserRound,
//   UserCheck,
//   UserX,
//   RefreshCw,
//   Plus,
//   Search,
//   Mail,
//   Phone,
//   CalendarDays,
//   Eye,
//   Pencil,
//   Ban,
//   CheckCircle2,
//   X,
//   ChevronLeft,
//   ChevronRight,
//   Loader2,
// } from 'lucide-react'

// import type { Customer, CustomerStatus, CustomerSummary } from '../../types/customer.types'

// import {
//   blockCustomer,
//   fetchCustomer,
//   fetchCustomerPage,
//   fetchCustomerSummary,
//   getCustomerDuplicateField,
//   getCustomerErrorMessage,
//   getCustomerFieldErrors,
//   unblockCustomer,
//   updateCustomer,
// } from '../../services/customerService'

// import {
//   normalizeCustomerFullName,
//   validateCustomerFullName,
//   validateCustomerPhone,
// } from '../../utils/validators'

// type CustomerStatusFilter = 'ALL' | CustomerStatus

// const CUSTOMER_PAGE_SIZE = 20

// const statusClassNames: Record<CustomerStatus, string> = {
//   ACTIVE: 'customer-status-active',
//   BLOCKED: 'customer-status-blocked',
// }

// const EMPTY_SUMMARY: CustomerSummary = {
//   totalCustomers: 0,
//   activeCustomers: 0,
//   blockedCustomers: 0,
// }

// function formatDate(value: string | number | Date): string {
//   const date = new Date(value)

//   if (Number.isNaN(date.getTime())) {
//     return '—'
//   }

//   return date.toLocaleDateString('en-IN', {
//     day: '2-digit',
//     month: 'short',
//     year: 'numeric',
//   })
// }

// function formatDateTime(value: string | number | Date): string {
//   const date = new Date(value)

//   if (Number.isNaN(date.getTime())) {
//     return '—'
//   }

//   return date.toLocaleString('en-IN', {
//     day: '2-digit',
//     month: 'short',
//     year: 'numeric',
//     hour: '2-digit',
//     minute: '2-digit',
//   })
// }

// export default function Customers() {
//   const [customers, setCustomers] = useState<Customer[]>([])
//   const [summary, setSummary] = useState<CustomerSummary>(EMPTY_SUMMARY)

//   // Pagination
//   const [page, setPage] = useState(0)
//   const [totalElements, setTotalElements] = useState(0)
//   const [totalPages, setTotalPages] = useState(0)

//   // Loading and filters
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [search, setSearch] = useState('')
//   const [statusFilter, setStatusFilter] = useState<CustomerStatusFilter>('ALL')
//   const [notice, setNotice] = useState('')

//   // Customer details modal
//   const [selectedCustomerId, setSelectedCustomerId] = useState<string | number | null>(null)
//   const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)
//   const [detailLoading, setDetailLoading] = useState(false)

//   // Edit customer modal
//   const [editCustomer, setEditCustomer] = useState<Customer | null>(null)

//   const [editForm, setEditForm] = useState({
//     fullName: '',
//     email: '',
//     phone: '',
//   })

//   const [editSubmitting, setEditSubmitting] = useState(false)
//   const [editError, setEditError] = useState<string | null>(null)
//   const [editNameError, setEditNameError] = useState<string | null>(null)
//   const [emailError, setEmailError] = useState<string | null>(null)
//   const [editPhoneError, setEditPhoneError] = useState<string | null>(null)

//   // Add customer information modal
//   const [showAddModal, setShowAddModal] = useState(false)

//   // Load customer list and summary
//   const loadData = useCallback(async () => {
//     setLoading(true)
//     setError(null)

//     try {
//       const [list, sum] = await Promise.all([
//         fetchCustomerPage({
//           page,
//           size: CUSTOMER_PAGE_SIZE,
//           search,
//           status: statusFilter,
//         }),
//         fetchCustomerSummary(),
//       ])

//       setCustomers(list.customers)
//       setTotalElements(list.totalElements)
//       setTotalPages(list.totalPages)
//       setSummary(sum)

//       if (list.page !== page) {
//         setPage(list.page)
//       }

//       // Move to the last valid page when the current page is no longer available.
//       if (list.totalPages > 0 && page >= list.totalPages) {
//         setPage(list.totalPages - 1)
//       } else if (list.totalPages === 0 && page !== 0) {
//         setPage(0)
//       }
//     } catch (err) {
//       setError(getCustomerErrorMessage(err))
//     } finally {
//       setLoading(false)
//     }
//   }, [page, search, statusFilter])

//   useEffect(() => {
//     void loadData()
//   }, [loadData])

//   // Visible customer range
//   const firstVisibleCustomer = totalElements === 0 ? 0 : page * CUSTOMER_PAGE_SIZE + 1

//   const lastVisibleCustomer = Math.min((page + 1) * CUSTOMER_PAGE_SIZE, totalElements)

//   // Open customer details
//   const handleOpenDetails = async (customer: Customer) => {
//     setSelectedCustomer(customer)
//     setSelectedCustomerId(customer.id)
//     setDetailLoading(true)

//     try {
//       const freshCustomer = await fetchCustomer(customer.id)
//       setSelectedCustomer(freshCustomer)
//     } catch {
//       // Keep the existing customer information if the request fails.
//     } finally {
//       setDetailLoading(false)
//     }
//   }

//   // Close customer details
//   const handleCloseDetails = () => {
//     setSelectedCustomer(null)
//     setSelectedCustomerId(null)
//     setDetailLoading(false)
//   }

//   // Block or unblock customer
//   async function toggleCustomerStatus(customer: Customer) {
//     const nextStatus = customer.status === 'ACTIVE' ? 'BLOCKED' : 'ACTIVE'

//     const action = nextStatus === 'BLOCKED' ? 'block' : 'unblock'

//     const confirmed = window.confirm(`Are you sure you want to ${action} ${customer.fullName}?`)

//     if (!confirmed) return

//     try {
//       const updated =
//         nextStatus === 'BLOCKED'
//           ? await blockCustomer(customer.id)
//           : await unblockCustomer(customer.id)

//       setCustomers((previous) =>
//         previous.map((item) => (String(item.id) === String(customer.id) ? updated : item)),
//       )

//       if (selectedCustomer && String(selectedCustomer.id) === String(customer.id)) {
//         setSelectedCustomer(updated)
//       }

//       setNotice(
//         `${customer.fullName} has been ${
//           nextStatus === 'BLOCKED' ? 'blocked' : 'unblocked'
//         } successfully.`,
//       )

//       // Reload list and summary to keep counts accurate.
//       void loadData()
//     } catch (err) {
//       setNotice(getCustomerErrorMessage(err))
//     }
//   }

//   // Open edit modal
//   function handleOpenEdit(customer: Customer) {
//     setEditCustomer(customer)

//     setEditForm({
//       fullName: customer.fullName,
//       email: customer.email,
//       phone: customer.phone,
//     })

//     setEditError(null)
//     setEditNameError(null)
//     setEmailError(null)
//     setEditPhoneError(null)
//   }

//   // Close edit modal
//   function handleCloseEdit() {
//     if (editSubmitting) return

//     setEditCustomer(null)
//     setEditError(null)
//     setEditNameError(null)
//     setEmailError(null)
//     setEditPhoneError(null)
//   }

//   // Save edited customer
//   async function handleSaveEdit(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault()

//     if (!editCustomer) return

//     setEditError(null)
//     setEditNameError(null)
//     setEmailError(null)
//     setEditPhoneError(null)

//     const trimmedName = normalizeCustomerFullName(editForm.fullName)
//     const trimmedEmail = editForm.email.trim().toLowerCase()
//     const trimmedPhone = editForm.phone.trim()

//     const nameValidationError = validateCustomerFullName(editForm.fullName)
//     const phoneValidationError = validateCustomerPhone(trimmedPhone)

//     if (nameValidationError) {
//       setEditNameError(nameValidationError)
//     }

//     if (phoneValidationError) {
//       setEditPhoneError(phoneValidationError)
//     }

//     if (!trimmedEmail) {
//       setEmailError('Email address is required.')
//     }

//     if (nameValidationError || phoneValidationError || !trimmedEmail) {
//       return
//     }

//     setEditSubmitting(true)

//     try {
//       const updated = await updateCustomer(editCustomer.id, {
//         full_name: trimmedName,
//         email: trimmedEmail,
//         phone: trimmedPhone,
//       })

//       setCustomers((previous) =>
//         previous.map((customer) =>
//           String(customer.id) === String(editCustomer.id) ? updated : customer,
//         ),
//       )

//       if (selectedCustomer && String(selectedCustomer.id) === String(editCustomer.id)) {
//         setSelectedCustomer(updated)
//       }

//       setEditCustomer(null)
//       setEmailError(null)
//       setEditPhoneError(null)
//       setEditError(null)

//       setNotice(`${updated.fullName}'s profile updated successfully.`)

//       void loadData()
//     } catch (err) {
//       const fieldErrors = getCustomerFieldErrors(err)
//       const message = getCustomerErrorMessage(err)
//       const duplicateField = getCustomerDuplicateField(err)

//       if (duplicateField === 'email') {
//         setEmailError(message)
//       } else if (duplicateField === 'phone') {
//         setEditPhoneError(message)
//       } else if (fieldErrors.fullName || fieldErrors.name) {
//         setEditNameError(fieldErrors.fullName || fieldErrors.name)
//       } else if (fieldErrors.email) {
//         setEmailError(fieldErrors.email)
//       } else if (fieldErrors.phone) {
//         setEditPhoneError(fieldErrors.phone)
//       } else {
//         setEditError(message)
//       }
//     } finally {
//       setEditSubmitting(false)
//     }
//   }

//   return (
//     <section className="customer-management-page">
//       {/* Page heading */}
//       <header className="customer-page-header">
//         <div className="customer-heading-left">
//           <div className="customer-heading-icon">
//             <UsersRound size={23} strokeWidth={2} />
//           </div>

//           <div>
//             <h1 className="customer-page-title">Customer Management</h1>

//             <p className="customer-page-description">
//               Review customer accounts, manage profiles and control account access.
//             </p>
//           </div>
//         </div>

//         <div className="customer-header-actions">
//           <button
//             type="button"
//             onClick={() => void loadData()}
//             disabled={loading}
//             className="customer-button customer-button-secondary"
//           >
//             <RefreshCw size={16} className={loading ? 'customer-spin' : ''} />
//             <span>Refresh</span>
//           </button>

//           <button
//             type="button"
//             onClick={() => {
//               setNotice('')
//               setShowAddModal(true)
//             }}
//             className="customer-button customer-button-primary"
//           >
//             <Plus size={18} strokeWidth={2.5} />
//             <span>Add Customer</span>
//           </button>
//         </div>
//       </header>

//       {/* Error banner */}
//       {error && (
//         <div className="customer-error-banner" role="alert">
//           <div>
//             <p className="font-semibold">{error}</p>

//             <button type="button" onClick={() => void loadData()} className="customer-error-retry">
//               Retry loading customers
//             </button>
//           </div>

//           <button
//             type="button"
//             onClick={() => setError(null)}
//             aria-label="Dismiss error"
//             className="customer-close-button"
//           >
//             <X size={18} />
//           </button>
//         </div>
//       )}

//       {/* Customer summary cards */}
//       <div className="customer-summary-grid">
//         <article className="customer-summary-card">
//           <div className="customer-summary-content">
//             <p className="customer-summary-label">Total Customers</p>
//             <p className="customer-summary-value">{summary.totalCustomers}</p>
//             <p className="customer-summary-description">Registered customer accounts</p>
//           </div>

//           <div className="customer-summary-icon customer-icon-indigo">
//             <UsersRound size={23} />
//           </div>
//         </article>

//         <article className="customer-summary-card">
//           <div className="customer-summary-content">
//             <p className="customer-summary-label">Active Customers</p>
//             <p className="customer-summary-value">{summary.activeCustomers}</p>
//             <p className="customer-summary-description">Accounts with active access</p>
//           </div>

//           <div className="customer-summary-icon customer-icon-green">
//             <UserCheck size={23} />
//           </div>
//         </article>

//         <article className="customer-summary-card">
//           <div className="customer-summary-content">
//             <p className="customer-summary-label">Blocked Customers</p>
//             <p className="customer-summary-value">{summary.blockedCustomers}</p>
//             <p className="customer-summary-description">Accounts with restricted access</p>
//           </div>

//           <div className="customer-summary-icon customer-icon-red">
//             <UserX size={23} />
//           </div>
//         </article>
//       </div>

//       {/* Customer directory */}
//       <section aria-label="Customer list" className="customer-directory-card">
//         {/* Directory heading and filters */}
//         <div className="customer-directory-header">
//           <div className="customer-directory-title-group">
//             <div className="customer-directory-icon">
//               <UsersRound size={20} />
//             </div>

//             <div>
//               <h2 className="customer-directory-title">Customer Directory</h2>

//               <p className="customer-directory-subtitle">
//                 Showing {firstVisibleCustomer}–{lastVisibleCustomer} of {totalElements} customers
//               </p>
//             </div>
//           </div>

//           <div className="customer-filters">
//             <div className="customer-search-wrapper">
//               <Search size={17} />

//               <label className="sr-only" htmlFor="customer-search">
//                 Search customers
//               </label>

//               <input
//                 id="customer-search"
//                 type="search"
//                 value={search}
//                 placeholder="Search name, email or phone"
//                 onChange={(event) => {
//                   setPage(0)
//                   setSearch(event.target.value)
//                 }}
//                 className="customer-search-input"
//               />

//               {search && (
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setPage(0)
//                     setSearch('')
//                   }}
//                   aria-label="Clear search"
//                   className="customer-search-clear"
//                 >
//                   <X size={15} />
//                 </button>
//               )}
//             </div>

//             <label className="sr-only" htmlFor="customer-status">
//               Filter by customer status
//             </label>

//             <select
//               id="customer-status"
//               value={statusFilter}
//               onChange={(event) => {
//                 setPage(0)
//                 setStatusFilter(event.target.value as CustomerStatusFilter)
//               }}
//               className="customer-status-select"
//             >
//               <option value="ALL">All Statuses</option>
//               <option value="ACTIVE">Active</option>
//               <option value="BLOCKED">Blocked</option>
//             </select>
//           </div>
//         </div>

//         {/* Success or action notice */}
//         {notice && (
//           <div aria-live="polite" className="customer-notice">
//             <CheckCircle2 size={17} />

//             <p>{notice}</p>

//             <button type="button" onClick={() => setNotice('')} aria-label="Dismiss notification">
//               <X size={17} />
//             </button>
//           </div>
//         )}

//         {/* Customer table */}
//         <div className="customer-table-scroll">
//           <table className="customer-table">
//             <thead>
//               <tr>
//                 <th scope="col" className="customer-column-customer">
//                   Customer
//                 </th>

//                 <th scope="col" className="customer-column-contact">
//                   Contact Information
//                 </th>

//                 <th scope="col" className="customer-column-date">
//                   Registered
//                 </th>

//                 <th scope="col" className="customer-column-status">
//                   Status
//                 </th>

//                 <th scope="col" className="customer-column-actions">
//                   Actions
//                 </th>
//               </tr>
//             </thead>

//             <tbody>
//               {loading && customers.length === 0 ? (
//                 <tr>
//                   <td colSpan={5} className="customer-table-message">
//                     <Loader2 size={22} className="customer-spin" />
//                     <span>Loading customers...</span>
//                   </td>
//                 </tr>
//               ) : customers.length === 0 ? (
//                 <tr>
//                   <td colSpan={5} className="customer-table-message">
//                     <div className="customer-empty-icon">
//                       <UsersRound size={26} />
//                     </div>

//                     <span className="font-semibold">No customers found</span>

//                     <span className="customer-empty-description">
//                       No customers match your search or selected filter.
//                     </span>
//                   </td>
//                 </tr>
//               ) : (
//                 customers.map((customer) => (
//                   <tr key={customer.id}>
//                     <td className="customer-cell">
//                       <div className="customer-person">
//                         <div className="customer-avatar">
//                           <UserRound size={21} />
//                         </div>

//                         <div className="customer-person-info">
//                           <button
//                             type="button"
//                             onClick={() => void handleOpenDetails(customer)}
//                             className="customer-person-name"
//                           >
//                             {customer.fullName}
//                           </button>

//                           <span className="customer-person-id">ID: {customer.id}</span>
//                         </div>
//                       </div>
//                     </td>

//                     <td className="customer-cell customer-contact-cell">
//                       <div className="customer-contact-line">
//                         <Mail size={15} />
//                         <span title={customer.email}>{customer.email}</span>
//                       </div>

//                       <div className="customer-contact-line">
//                         <Phone size={15} />
//                         <span>{customer.phone}</span>
//                       </div>
//                     </td>

//                     <td className="customer-cell customer-date-cell">
//                       <div className="customer-date-content">
//                         <CalendarDays size={16} />
//                         <span>{formatDate(customer.registrationDate)}</span>
//                       </div>
//                     </td>

//                     <td className="customer-cell">
//                       <span
//                         className={`customer-status-badge ${statusClassNames[customer.status]}`}
//                       >
//                         <span className="customer-status-dot" />
//                         {customer.status === 'ACTIVE' ? 'Active' : 'Blocked'}
//                       </span>
//                     </td>

//                     <td className="customer-cell">
//                       <div className="customer-row-actions">
//                         <button
//                           type="button"
//                           onClick={() => void handleOpenDetails(customer)}
//                           className="customer-action-button"
//                           aria-label={`View ${customer.fullName}`}
//                           title="View customer"
//                         >
//                           <Eye size={17} />
//                         </button>

//                         <button
//                           type="button"
//                           onClick={() => handleOpenEdit(customer)}
//                           className="customer-action-button"
//                           aria-label={`Edit ${customer.fullName}`}
//                           title="Edit customer"
//                         >
//                           <Pencil size={16} />
//                         </button>

//                         <button
//                           type="button"
//                           onClick={() => void toggleCustomerStatus(customer)}
//                           className={`customer-action-button ${
//                             customer.status === 'ACTIVE'
//                               ? 'customer-action-block'
//                               : 'customer-action-unblock'
//                           }`}
//                           aria-label={
//                             customer.status === 'ACTIVE'
//                               ? `Block ${customer.fullName}`
//                               : `Unblock ${customer.fullName}`
//                           }
//                           title={
//                             customer.status === 'ACTIVE' ? 'Block customer' : 'Unblock customer'
//                           }
//                         >
//                           {customer.status === 'ACTIVE' ? (
//                             <Ban size={17} />
//                           ) : (
//                             <CheckCircle2 size={17} />
//                           )}
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Pagination */}
//         {totalPages > 1 && (
//           <div className="customer-pagination">
//             <p className="customer-pagination-info">
//               Showing {firstVisibleCustomer}–{lastVisibleCustomer} of {totalElements}
//             </p>

//             <div className="customer-pagination-controls">
//               <button
//                 type="button"
//                 onClick={() => setPage((current) => Math.max(0, current - 1))}
//                 disabled={page === 0 || loading}
//                 className="customer-pagination-button"
//               >
//                 <ChevronLeft size={16} />
//                 Previous
//               </button>

//               <span className="customer-page-number">
//                 Page {page + 1} of {totalPages}
//               </span>

//               <button
//                 type="button"
//                 onClick={() => setPage((current) => Math.min(totalPages - 1, current + 1))}
//                 disabled={page + 1 >= totalPages || loading}
//                 className="customer-pagination-button"
//               >
//                 Next
//                 <ChevronRight size={16} />
//               </button>
//             </div>
//           </div>
//         )}
//       </section>

//       {/* Edit Customer Modal */}
//       {editCustomer && (
//         <div
//           className="customer-modal-overlay"
//           onMouseDown={(event) => {
//             if (event.target === event.currentTarget) {
//               handleCloseEdit()
//             }
//           }}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="edit-customer-title"
//             className="customer-modal"
//           >
//             <div className="customer-modal-header">
//               <div className="customer-modal-heading">
//                 <div className="customer-modal-icon">
//                   <Pencil size={19} />
//                 </div>

//                 <div>
//                   <h2 id="edit-customer-title">Edit Customer Profile</h2>

//                   <p>Update customer account information.</p>
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 onClick={handleCloseEdit}
//                 disabled={editSubmitting}
//                 className="customer-modal-close"
//                 aria-label="Close edit form"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             <form onSubmit={handleSaveEdit}>
//               <div className="customer-modal-body">
//                 {editError && (
//                   <div role="alert" className="customer-field-error-box">
//                     {editError}
//                   </div>
//                 )}

//                 <p className="customer-required-note">
//                   <span>*</span> Required fields
//                 </p>

//                 {/* Name */}
//                 <div className="customer-form-field">
//                   <label htmlFor="edit-customer-name">
//                     Full Name <span>*</span>
//                   </label>

//                   <div
//                     className={`customer-input-wrapper ${
//                       editNameError ? 'customer-input-invalid' : ''
//                     }`}
//                   >
//                     <UserRound size={17} />

//                     <input
//                       id="edit-customer-name"
//                       type="text"
//                       required
//                       aria-required="true"
//                       aria-invalid={Boolean(editNameError)}
//                       value={editForm.fullName}
//                       onChange={(event) => {
//                         setEditForm((previous) => ({
//                           ...previous,
//                           fullName: event.target.value,
//                         }))

//                         if (editNameError) {
//                           setEditNameError(null)
//                         }
//                       }}
//                       disabled={editSubmitting}
//                       placeholder="Enter customer name"
//                     />
//                   </div>

//                   {editNameError && (
//                     <p className="customer-field-error" role="alert">
//                       {editNameError}
//                     </p>
//                   )}
//                 </div>

//                 {/* Email */}
//                 <div className="customer-form-field">
//                   <label htmlFor="edit-customer-email">
//                     Email Address <span>*</span>
//                   </label>

//                   <div
//                     className={`customer-input-wrapper ${
//                       emailError ? 'customer-input-invalid' : ''
//                     }`}
//                   >
//                     <Mail size={17} />

//                     <input
//                       id="edit-customer-email"
//                       type="email"
//                       required
//                       aria-required="true"
//                       aria-invalid={Boolean(emailError)}
//                       aria-describedby={emailError ? 'customer-email-error' : undefined}
//                       value={editForm.email}
//                       onChange={(event) => {
//                         setEditForm((previous) => ({
//                           ...previous,
//                           email: event.target.value,
//                         }))

//                         setEmailError(null)
//                         setEditError(null)
//                       }}
//                       disabled={editSubmitting}
//                       placeholder="Enter email address"
//                     />
//                   </div>

//                   {emailError && (
//                     <p id="customer-email-error" role="alert" className="customer-field-error">
//                       {emailError}
//                     </p>
//                   )}
//                 </div>

//                 {/* Phone */}
//                 <div className="customer-form-field">
//                   <label htmlFor="edit-customer-phone">
//                     Mobile Number <span>*</span>
//                   </label>

//                   <div
//                     className={`customer-input-wrapper ${
//                       editPhoneError ? 'customer-input-invalid' : ''
//                     }`}
//                   >
//                     <Phone size={17} />

//                     <input
//                       id="edit-customer-phone"
//                       type="tel"
//                       required
//                       aria-required="true"
//                       aria-invalid={Boolean(editPhoneError)}
//                       value={editForm.phone}
//                       onChange={(event) => {
//                         setEditForm((previous) => ({
//                           ...previous,
//                           phone: event.target.value,
//                         }))

//                         if (editPhoneError) {
//                           setEditPhoneError(null)
//                         }
//                       }}
//                       disabled={editSubmitting}
//                       placeholder="Enter mobile number"
//                     />
//                   </div>

//                   {editPhoneError && (
//                     <p className="customer-field-error" role="alert">
//                       {editPhoneError}
//                     </p>
//                   )}
//                 </div>
//               </div>

//               <div className="customer-modal-footer">
//                 <button
//                   type="button"
//                   onClick={handleCloseEdit}
//                   disabled={editSubmitting}
//                   className="customer-button customer-button-secondary"
//                 >
//                   Cancel
//                 </button>

//                 <button
//                   type="submit"
//                   disabled={editSubmitting}
//                   className="customer-button customer-button-primary"
//                 >
//                   {editSubmitting ? (
//                     <>
//                       <Loader2 size={16} className="customer-spin" />
//                       Saving...
//                     </>
//                   ) : (
//                     <>
//                       <CheckCircle2 size={17} />
//                       Save Changes
//                     </>
//                   )}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* Add Customer Information Modal */}
//       {showAddModal && (
//         <div
//           className="customer-modal-overlay"
//           onMouseDown={(event) => {
//             if (event.target === event.currentTarget) {
//               setShowAddModal(false)
//             }
//           }}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="add-customer-title"
//             className="customer-modal"
//           >
//             <div className="customer-modal-header">
//               <div className="customer-modal-heading">
//                 <div className="customer-modal-icon">
//                   <UsersRound size={20} />
//                 </div>

//                 <div>
//                   <h2 id="add-customer-title">Customer Registration</h2>

//                   <p>Information about adding customer accounts.</p>
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 onClick={() => setShowAddModal(false)}
//                 className="customer-modal-close"
//                 aria-label="Close"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             <div className="customer-modal-body customer-information-body">
//               <div className="customer-information-icon">
//                 <UsersRound size={27} />
//               </div>

//               <p>
//                 Customer accounts are registered through the{' '}
//                 <strong>DOSTH Customer Mobile Application</strong> using phone number OTP
//                 authentication.
//               </p>

//               <p>
//                 Direct manual creation from the Admin portal is disabled to protect mobile
//                 authentication security and guarantee verified phone numbers.
//               </p>

//               <div className="customer-information-note">
//                 You can manage registered customers below: view details, update profiles, or change
//                 active/blocked account status.
//               </div>
//             </div>

//             <div className="customer-modal-footer">
//               <button
//                 type="button"
//                 onClick={() => setShowAddModal(false)}
//                 className="customer-button customer-button-primary"
//               >
//                 Understood
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Customer Details Modal */}
//       {selectedCustomerId !== null && selectedCustomer && (
//         <div
//           className="customer-modal-overlay"
//           onMouseDown={(event) => {
//             if (event.target === event.currentTarget) {
//               handleCloseDetails()
//             }
//           }}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="customer-details-title"
//             className="customer-modal"
//           >
//             <div className="customer-modal-header">
//               <div className="customer-modal-heading">
//                 <div className="customer-modal-icon">
//                   <UserRound size={20} />
//                 </div>

//                 <div>
//                   <h2 id="customer-details-title">Customer Details</h2>

//                   <p>
//                     {detailLoading
//                       ? 'Refreshing customer information...'
//                       : 'Customer account information'}
//                   </p>
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 onClick={handleCloseDetails}
//                 className="customer-modal-close"
//                 aria-label="Close details"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             <div className="customer-modal-body">
//               {detailLoading && (
//                 <div className="customer-detail-loading">
//                   <Loader2 size={16} className="customer-spin" />
//                   Refreshing details...
//                 </div>
//               )}

//               <div className="customer-details-profile">
//                 <div className="customer-details-avatar">
//                   <UserRound size={27} />
//                 </div>

//                 <div>
//                   <h3>{selectedCustomer.fullName}</h3>
//                   <p>Customer ID: {selectedCustomer.id}</p>
//                 </div>
//               </div>

//               <div className="customer-detail-list">
//                 <div className="customer-detail-item">
//                   <span className="customer-detail-icon">
//                     <Mail size={17} />
//                   </span>

//                   <div>
//                     <p>Email Address</p>
//                     <strong>{selectedCustomer.email}</strong>
//                   </div>
//                 </div>

//                 <div className="customer-detail-item">
//                   <span className="customer-detail-icon">
//                     <Phone size={17} />
//                   </span>

//                   <div>
//                     <p>Phone Number</p>
//                     <strong>{selectedCustomer.phone}</strong>
//                   </div>
//                 </div>

//                 <div className="customer-detail-item">
//                   <span className="customer-detail-icon">
//                     <CalendarDays size={17} />
//                   </span>

//                   <div>
//                     <p>Registration Date</p>
//                     <strong>{formatDateTime(selectedCustomer.registrationDate)}</strong>
//                   </div>
//                 </div>

//                 <div className="customer-detail-item">
//                   <span className="customer-detail-icon">
//                     {selectedCustomer.status === 'ACTIVE' ? (
//                       <UserCheck size={17} />
//                     ) : (
//                       <UserX size={17} />
//                     )}
//                   </span>

//                   <div>
//                     <p>Account Status</p>

//                     <span
//                       className={`customer-status-badge ${
//                         statusClassNames[selectedCustomer.status]
//                       }`}
//                     >
//                       <span className="customer-status-dot" />
//                       {selectedCustomer.status === 'ACTIVE' ? 'Active' : 'Blocked'}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="customer-modal-footer customer-details-footer">
//               <button
//                 type="button"
//                 onClick={() => {
//                   const customerToEdit = selectedCustomer
//                   handleCloseDetails()
//                   handleOpenEdit(customerToEdit)
//                 }}
//                 className="customer-button customer-button-secondary customer-edit-profile-button"
//               >
//                 <Pencil size={16} />
//                 Edit Profile
//               </button>

//               <div className="customer-details-footer-right">
//                 <button
//                   type="button"
//                   onClick={handleCloseDetails}
//                   className="customer-button customer-button-secondary"
//                 >
//                   Close
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() => void toggleCustomerStatus(selectedCustomer)}
//                   className={`customer-button ${
//                     selectedCustomer.status === 'ACTIVE'
//                       ? 'customer-button-danger'
//                       : 'customer-button-success'
//                   }`}
//                 >
//                   {selectedCustomer.status === 'ACTIVE' ? (
//                     <>
//                       <Ban size={16} />
//                       Block Customer
//                     </>
//                   ) : (
//                     <>
//                       <CheckCircle2 size={16} />
//                       Unblock Customer
//                     </>
//                   )}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Customer page styling */}
//       <style>{`
//         .customer-management-page {
//           --customer-bg: var(--dashboard-bg, #F6F5FA);
//           --customer-card: var(--surface-color, #FFFFFF);
//           --customer-text: var(--text-color, #25243A);
//           --customer-primary: var(--primary-color, #5145A5);
//           --customer-border: var(--border-color, #E9E5F2);
//           --customer-muted: var(--text-muted, #716D85);

//           --customer-primary-soft: color-mix(
//             in srgb,
//             var(--customer-primary) 11%,
//             var(--customer-card)
//           );

//           --customer-primary-hover: color-mix(
//             in srgb,
//             var(--customer-primary) 85%,
//             #000000
//           );

//           position: relative;
//           isolation: isolate;
//           width: 100%;
//           min-width: 0;
//           max-width: 100%;
//           min-height: 100%;
//           box-sizing: border-box;
//           padding: 20px;
//           color: var(--customer-text);
//           background: var(--customer-bg);
//           overflow-x: clip;
//           animation: customerPageEnter 0.4s ease-out;
//         }

//         .dark .customer-management-page {
//           --customer-bg: var(--dashboard-bg, #151422);
//           --customer-card: var(--surface-color, #211F32);
//           --customer-text: var(--text-color, #F2F0FA);
//           --customer-primary: var(--primary-color, #A99BF5);
//           --customer-border: var(--border-color, #39354F);
//           --customer-muted: var(--text-muted, #B2ADC5);

//           --customer-primary-soft: color-mix(
//             in srgb,
//             var(--customer-primary) 17%,
//             var(--customer-card)
//           );

//           --customer-primary-hover: color-mix(
//             in srgb,
//             var(--customer-primary) 85%,
//             #FFFFFF
//           );
//         }

//         .customer-management-page *,
//         .customer-management-page *::before,
//         .customer-management-page *::after {
//           box-sizing: border-box;
//         }

//         .customer-management-page::before,
//         .customer-management-page::after {
//           position: absolute;
//           z-index: -1;
//           width: 300px;
//           height: 300px;
//           border-radius: 50%;
//           content: '';
//           pointer-events: none;
//           filter: blur(75px);
//           opacity: 0.12;
//         }

//         .customer-management-page::before {
//           top: 30px;
//           right: -100px;
//           background: var(--customer-primary);
//           animation: customerAmbientOne 12s ease-in-out infinite alternate;
//         }

//         .customer-management-page::after {
//           bottom: 100px;
//           left: -130px;
//           background: color-mix(
//             in srgb,
//             var(--customer-primary) 65%,
//             #8B9CF5
//           );
//           animation: customerAmbientTwo 15s ease-in-out infinite alternate;
//         }

//         @keyframes customerPageEnter {
//           from {
//             opacity: 0;
//             transform: translateY(5px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         @keyframes customerAmbientOne {
//           from {
//             transform: translate(0, 0) scale(1);
//           }
//           to {
//             transform: translate(-45px, 35px) scale(1.2);
//           }
//         }

//         @keyframes customerAmbientTwo {
//           from {
//             transform: translate(0, 0) scale(1);
//           }
//           to {
//             transform: translate(45px, -35px) scale(1.15);
//           }
//         }

//         .customer-management-page,
//         .customer-management-page * {
//           scrollbar-width: none;
//           -ms-overflow-style: none;
//         }

//         .customer-management-page::-webkit-scrollbar,
//         .customer-management-page *::-webkit-scrollbar {
//           display: none;
//           width: 0;
//           height: 0;
//         }

//         html:has(.customer-management-page),
//         body:has(.customer-management-page),
//         #root:has(.customer-management-page),
//         .dashboard-content:has(.customer-management-page) {
//           scrollbar-width: none !important;
//           -ms-overflow-style: none !important;
//         }

//         html:has(.customer-management-page)::-webkit-scrollbar,
//         body:has(.customer-management-page)::-webkit-scrollbar,
//         #root:has(.customer-management-page)::-webkit-scrollbar,
//         .dashboard-content:has(.customer-management-page)::-webkit-scrollbar {
//           display: none !important;
//           width: 0 !important;
//           height: 0 !important;
//         }

//         .customer-page-header {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 18px;
//           margin-bottom: 22px;
//         }

//         .customer-heading-left {
//           display: flex;
//           align-items: center;
//           min-width: 0;
//           gap: 13px;
//         }

//         .customer-heading-icon {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           flex: 0 0 48px;
//           width: 48px;
//           height: 48px;
//           border-radius: 14px;
//           color: #FFFFFF;
//           background: var(--customer-primary);
//           box-shadow: 0 5px 14px color-mix(
//             in srgb,
//             var(--customer-primary) 20%,
//             transparent
//           );
//         }

//         .dark .customer-heading-icon {
//           color: #FFFFFF;
//           background: var(--customer-primary);
//         }

//         .customer-page-title {
//           margin: 0;
//           color: var(--customer-text);
//           font-size: 24px;
//           line-height: 1.3;
//           font-weight: 750;
//           letter-spacing: -0.55px;
//         }

//         .customer-page-description {
//           margin: 5px 0 0;
//           color: var(--customer-muted);
//           font-size: 13px;
//           line-height: 1.5;
//         }

//         .customer-header-actions {
//           display: flex;
//           flex-shrink: 0;
//           align-items: center;
//           gap: 10px;
//         }

//         .customer-button {
//           display: inline-flex;
//           min-height: 42px;
//           align-items: center;
//           justify-content: center;
//           gap: 8px;
//           padding: 0 16px;
//           border: 1px solid transparent;
//           border-radius: 11px;
//           font-size: 13px;
//           font-weight: 650;
//           line-height: 1;
//           cursor: pointer;
//           white-space: nowrap;
//           transition:
//             background 0.18s ease,
//             border-color 0.18s ease,
//             color 0.18s ease,
//             box-shadow 0.18s ease,
//             transform 0.18s ease;
//         }

//         .customer-button:active:not(:disabled) {
//           transform: scale(0.98);
//         }

//         .customer-button:disabled {
//           cursor: not-allowed;
//           opacity: 0.55;
//         }

//         .customer-button-primary {
//           color: #FFFFFF;
//           background: var(--customer-primary);
//           border-color: var(--customer-primary);
//           box-shadow: 0 4px 12px color-mix(
//             in srgb,
//             var(--customer-primary) 23%,
//             transparent
//           );
//         }

//         .customer-button-primary:hover:not(:disabled) {
//           color: #FFFFFF;
//           background: var(--customer-primary-hover);
//           border-color: var(--customer-primary-hover);
//           box-shadow: 0 6px 16px color-mix(
//             in srgb,
//             var(--customer-primary) 28%,
//             transparent
//           );
//         }

//         .dark .customer-button-primary {
//           color: #FFFFFF;
//           background: var(--customer-primary);
//           border-color: var(--customer-primary);
//           box-shadow: none;
//         }

//         .dark .customer-button-primary:hover:not(:disabled) {
//           color: #FFFFFF;
//           background: var(--customer-primary-hover);
//           border-color: var(--customer-primary-hover);
//         }

//         .customer-button-secondary {
//           color: var(--customer-text);
//           background: var(--customer-card);
//           border-color: var(--customer-border);
//         }

//         .customer-button-secondary:hover:not(:disabled) {
//           color: var(--customer-primary);
//           border-color: var(--customer-primary);
//           background: var(--customer-primary-soft);
//         }

//         .customer-button-danger {
//           color: #FFFFFF;
//           background: #D64545;
//           border-color: #D64545;
//         }

//         .customer-button-danger:hover:not(:disabled) {
//           background: #BD3535;
//         }

//         .customer-button-success {
//           color: #FFFFFF;
//           background: #168653;
//           border-color: #168653;
//         }

//         .customer-button-success:hover:not(:disabled) {
//           background: #116D43;
//         }

//         .customer-button:focus-visible,
//         .customer-action-button:focus-visible,
//         .customer-pagination-button:focus-visible,
//         .customer-modal-close:focus-visible {
//           outline: 3px solid color-mix(
//             in srgb,
//             var(--customer-primary) 35%,
//             transparent
//           );
//           outline-offset: 2px;
//         }

//         .customer-spin {
//           animation: customerSpin 1s linear infinite;
//         }

//         @keyframes customerSpin {
//           to {
//             transform: rotate(360deg);
//           }
//         }

//         .customer-summary-grid {
//           display: grid;
//           grid-template-columns: repeat(3, minmax(0, 1fr));
//           gap: 16px;
//           margin-bottom: 22px;
//         }

//         .customer-summary-card {
//           display: flex;
//           min-width: 0;
//           min-height: 135px;
//           align-items: center;
//           justify-content: space-between;
//           gap: 15px;
//           padding: 22px;
//           border: 1px solid var(--customer-border);
//           border-radius: 17px;
//           background: var(--customer-card);
//           box-shadow: 0 2px 8px rgb(37 36 58 / 3%);
//           transition:
//             transform 0.2s ease,
//             box-shadow 0.2s ease,
//             border-color 0.2s ease;
//         }

//         .customer-summary-card:hover {
//           transform: translateY(-2px);
//           border-color: color-mix(
//             in srgb,
//             var(--customer-primary) 35%,
//             var(--customer-border)
//           );
//           box-shadow: 0 7px 18px rgb(37 36 58 / 6%);
//         }

//         .customer-summary-content {
//           min-width: 0;
//         }

//         .customer-summary-label {
//           margin: 0;
//           color: var(--customer-muted);
//           font-size: 13px;
//           font-weight: 550;
//         }

//         .customer-summary-value {
//           margin: 9px 0 4px;
//           color: var(--customer-text);
//           font-size: 30px;
//           font-weight: 750;
//           line-height: 1.1;
//           letter-spacing: -0.7px;
//         }

//         .customer-summary-description {
//           margin: 0;
//           color: var(--customer-muted);
//           font-size: 11px;
//         }

//         .customer-summary-icon {
//           display: flex;
//           width: 48px;
//           height: 48px;
//           flex: 0 0 48px;
//           align-items: center;
//           justify-content: center;
//           border-radius: 14px;
//         }

//         .customer-icon-indigo {
//           color: var(--customer-primary);
//           background: var(--customer-primary-soft);
//         }

//         .customer-icon-green {
//           color: #168653;
//           background: #E8F7EF;
//         }

//         .dark .customer-icon-green {
//           color: #68D6A0;
//           background: #17392D;
//         }

//         .customer-icon-red {
//           color: #D64545;
//           background: #FDECEC;
//         }

//         .dark .customer-icon-red {
//           color: #FF8585;
//           background: #432323;
//         }

//         .customer-error-banner {
//           display: flex;
//           align-items: flex-start;
//           justify-content: space-between;
//           gap: 12px;
//           margin-bottom: 17px;
//           padding: 14px 16px;
//           border: 1px solid #F2CACA;
//           border-radius: 12px;
//           color: #A52E2E;
//           background: #FDECEC;
//           font-size: 13px;
//         }

//         .dark .customer-error-banner {
//           color: #FF8585;
//           border-color: #693333;
//           background: #432323;
//         }

//         .customer-error-retry {
//           margin-top: 7px;
//           color: inherit;
//           font-size: 12px;
//           font-weight: 650;
//           text-decoration: underline;
//           cursor: pointer;
//         }

//         .customer-close-button {
//           padding: 3px;
//           color: inherit;
//           cursor: pointer;
//         }

//         .customer-directory-card {
//           min-width: 0;
//           overflow: hidden;
//           border: 1px solid var(--customer-border);
//           border-radius: 17px;
//           background: var(--customer-card);
//           box-shadow: 0 2px 9px rgb(37 36 58 / 3%);
//         }

//         .customer-directory-header {
//           display: flex;
//           min-height: 88px;
//           align-items: center;
//           justify-content: space-between;
//           gap: 18px;
//           padding: 18px 21px;
//           border-bottom: 1px solid var(--customer-border);
//         }

//         .customer-directory-title-group {
//           display: flex;
//           min-width: 0;
//           align-items: center;
//           gap: 12px;
//         }

//         .customer-directory-icon {
//           display: flex;
//           width: 40px;
//           height: 40px;
//           flex: 0 0 40px;
//           align-items: center;
//           justify-content: center;
//           border-radius: 12px;
//           color: var(--customer-primary);
//           background: var(--customer-primary-soft);
//         }

//         .customer-directory-title {
//           margin: 0;
//           color: var(--customer-text);
//           font-size: 17px;
//           font-weight: 720;
//           letter-spacing: -0.2px;
//         }

//         .customer-directory-subtitle {
//           margin: 5px 0 0;
//           color: var(--customer-muted);
//           font-size: 11px;
//         }

//         .customer-filters {
//           display: flex;
//           align-items: center;
//           justify-content: flex-end;
//           gap: 10px;
//         }

//         .customer-search-wrapper {
//           display: flex;
//           width: 290px;
//           min-height: 43px;
//           align-items: center;
//           gap: 9px;
//           padding: 0 12px;
//           border: 1px solid var(--customer-border);
//           border-radius: 11px;
//           color: var(--customer-muted);
//           background: var(--customer-card);
//           transition:
//             border-color 0.18s ease,
//             box-shadow 0.18s ease;
//         }

//         .customer-search-wrapper:focus-within {
//           border-color: var(--customer-primary);
//           box-shadow: 0 0 0 3px var(--customer-primary-soft);
//         }

//         .customer-search-input {
//           width: 100%;
//           min-width: 0;
//           border: 0;
//           outline: 0;
//           color: var(--customer-text);
//           background: transparent;
//           font-size: 12px;
//         }

//         .customer-search-input::placeholder {
//           color: var(--customer-muted);
//           opacity: 0.85;
//         }

//         .customer-search-input::-webkit-search-cancel-button {
//           display: none;
//         }

//         .customer-search-clear {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           color: var(--customer-muted);
//           cursor: pointer;
//         }

//         .customer-status-select {
//           min-width: 145px;
//           min-height: 43px;
//           padding: 0 30px 0 12px;
//           border: 1px solid var(--customer-border);
//           border-radius: 11px;
//           outline: none;
//           color: var(--customer-text);
//           background: var(--customer-card);
//           font-size: 12px;
//           cursor: pointer;
//         }

//         .customer-status-select:focus {
//           border-color: var(--customer-primary);
//           box-shadow: 0 0 0 3px var(--customer-primary-soft);
//         }

//         .customer-notice {
//           display: flex;
//           align-items: center;
//           gap: 10px;
//           padding: 12px 18px;
//           border-bottom: 1px solid #C9EBD8;
//           color: #168653;
//           background: #E8F7EF;
//           font-size: 12px;
//         }

//         .dark .customer-notice {
//           color: #68D6A0;
//           border-color: #285642;
//           background: #17392D;
//         }

//         .customer-notice p {
//           flex: 1;
//           margin: 0;
//         }

//         .customer-notice button {
//           display: flex;
//           padding: 2px;
//           color: inherit;
//           cursor: pointer;
//         }

//         .customer-table-scroll {
//           width: 100%;
//           max-width: 100%;
//           overflow-x: auto;
//           overflow-y: hidden;
//           scrollbar-width: none;
//           -ms-overflow-style: none;
//         }

//         .customer-table-scroll::-webkit-scrollbar {
//           display: none;
//           width: 0;
//           height: 0;
//         }

//         .customer-table {
//           width: 100%;
//           min-width: 850px;
//           border-collapse: separate;
//           border-spacing: 0;
//           table-layout: fixed;
//           text-align: left;
//         }

//         .customer-table thead {
//           background: color-mix(
//             in srgb,
//             var(--customer-primary) 5%,
//             var(--customer-card)
//           );
//         }

//         .customer-table th {
//           height: 49px;
//           padding: 0 17px;
//           border-bottom: 1px solid var(--customer-border);
//           color: var(--customer-muted);
//           font-size: 10px;
//           font-weight: 750;
//           letter-spacing: 0.45px;
//           text-transform: uppercase;
//           white-space: nowrap;
//         }

//         .customer-column-customer {
//           width: 25%;
//         }

//         .customer-column-contact {
//           width: 25%;
//         }

//         .customer-column-date {
//           width: 18%;
//         }

//         .customer-column-status {
//           width: 13%;
//         }

//         .customer-column-actions {
//           width: 19%;
//           text-align: right;
//         }

//         .customer-table tbody tr {
//           background: var(--customer-card);
//           transition: background 0.16s ease;
//         }

//         .customer-table tbody tr:hover {
//           background: var(--customer-primary-soft);
//         }

//         .customer-table td {
//           height: 75px;
//           padding: 11px 17px;
//           border-bottom: 1px solid var(--customer-border);
//           color: var(--customer-text);
//           font-size: 12px;
//           vertical-align: middle;
//         }

//         .customer-table tbody tr:last-child td {
//           border-bottom: 0;
//         }

//         .customer-person {
//           display: flex;
//           min-width: 0;
//           align-items: center;
//           gap: 11px;
//         }

//         .customer-avatar {
//           display: flex;
//           width: 43px;
//           height: 43px;
//           flex: 0 0 43px;
//           align-items: center;
//           justify-content: center;
//           border: 1px solid color-mix(
//             in srgb,
//             var(--customer-primary) 25%,
//             var(--customer-border)
//           );
//           border-radius: 13px;
//           color: var(--customer-primary);
//           background: var(--customer-primary-soft);
//         }

//         .customer-person-info {
//           display: flex;
//           min-width: 0;
//           flex-direction: column;
//           gap: 5px;
//         }

//         .customer-person-name {
//           max-width: 100%;
//           overflow: hidden;
//           color: var(--customer-text);
//           font-size: 12px;
//           font-weight: 700;
//           text-align: left;
//           text-overflow: ellipsis;
//           white-space: nowrap;
//           cursor: pointer;
//         }

//         .customer-person-name:hover {
//           color: var(--customer-primary);
//           text-decoration: underline;
//         }

//         .customer-person-id {
//           color: var(--customer-muted);
//           font-size: 10px;
//         }

//         .customer-contact-cell {
//           min-width: 0;
//         }

//         .customer-contact-line {
//           display: flex;
//           min-width: 0;
//           align-items: center;
//           gap: 8px;
//           color: var(--customer-muted);
//         }

//         .customer-contact-line + .customer-contact-line {
//           margin-top: 7px;
//         }

//         .customer-contact-line svg {
//           flex: 0 0 15px;
//         }

//         .customer-contact-line span {
//           overflow: hidden;
//           color: var(--customer-text);
//           text-overflow: ellipsis;
//           white-space: nowrap;
//         }

//         .customer-date-content {
//           display: flex;
//           align-items: center;
//           gap: 8px;
//           color: var(--customer-muted);
//           white-space: nowrap;
//         }

//         .customer-date-content span {
//           color: var(--customer-text);
//         }

//         .customer-status-badge {
//           display: inline-flex;
//           min-height: 27px;
//           align-items: center;
//           justify-content: center;
//           gap: 7px;
//           padding: 0 10px;
//           border-radius: 999px;
//           font-size: 10px;
//           font-weight: 700;
//           white-space: nowrap;
//         }

//         .customer-status-dot {
//           width: 7px;
//           height: 7px;
//           flex: 0 0 7px;
//           border-radius: 50%;
//           background: currentColor;
//         }

//         .customer-status-active {
//           color: #168653;
//           background: #E8F7EF;
//         }

//         .dark .customer-status-active {
//           color: #68D6A0;
//           background: #17392D;
//         }

//         .customer-status-blocked {
//           color: #D64545;
//           background: #FDECEC;
//         }

//         .dark .customer-status-blocked {
//           color: #FF8585;
//           background: #432323;
//         }

//         .customer-row-actions {
//           display: flex;
//           align-items: center;
//           justify-content: flex-end;
//           gap: 7px;
//         }

//         .customer-action-button {
//           display: inline-flex;
//           width: 36px;
//           height: 36px;
//           flex: 0 0 36px;
//           align-items: center;
//           justify-content: center;
//           border: 1px solid var(--customer-border);
//           border-radius: 10px;
//           color: var(--customer-muted);
//           background: var(--customer-card);
//           cursor: pointer;
//           transition:
//             color 0.17s ease,
//             background 0.17s ease,
//             border-color 0.17s ease,
//             transform 0.17s ease;
//         }

//         .customer-action-button:hover {
//           color: var(--customer-primary);
//           border-color: var(--customer-primary);
//           background: var(--customer-primary-soft);
//           transform: translateY(-1px);
//         }

//         .customer-action-block {
//           color: #D64545;
//         }

//         .customer-action-block:hover {
//           color: #FFFFFF;
//           border-color: #D64545;
//           background: #D64545;
//         }

//         .customer-action-unblock {
//           color: #168653;
//         }

//         .customer-action-unblock:hover {
//           color: #FFFFFF;
//           border-color: #168653;
//           background: #168653;
//         }

//         .customer-table-message {
//           height: 180px !important;
//           text-align: center !important;
//           color: var(--customer-muted) !important;
//         }

//         .customer-table-message > svg {
//           display: inline-block;
//           margin-right: 8px;
//           vertical-align: middle;
//           color: var(--customer-primary);
//         }

//         .customer-empty-icon {
//           display: flex;
//           width: 48px;
//           height: 48px;
//           align-items: center;
//           justify-content: center;
//           margin: 0 auto 10px;
//           border-radius: 14px;
//           color: var(--customer-primary);
//           background: var(--customer-primary-soft);
//         }

//         .customer-empty-description {
//           display: block;
//           margin-top: 6px;
//           color: var(--customer-muted);
//           font-size: 11px;
//         }

//         .customer-pagination {
//           display: flex;
//           min-height: 66px;
//           align-items: center;
//           justify-content: space-between;
//           gap: 12px;
//           padding: 12px 19px;
//           border-top: 1px solid var(--customer-border);
//         }

//         .customer-pagination-info {
//           margin: 0;
//           color: var(--customer-muted);
//           font-size: 11px;
//         }

//         .customer-pagination-controls {
//           display: flex;
//           align-items: center;
//           gap: 10px;
//         }

//         .customer-pagination-button {
//           display: inline-flex;
//           min-height: 34px;
//           align-items: center;
//           justify-content: center;
//           gap: 5px;
//           padding: 0 10px;
//           border: 1px solid var(--customer-border);
//           border-radius: 9px;
//           color: var(--customer-text);
//           background: var(--customer-card);
//           font-size: 11px;
//           font-weight: 600;
//           cursor: pointer;
//           transition: all 0.18s ease;
//         }

//         .customer-pagination-button:hover:not(:disabled) {
//           color: var(--customer-primary);
//           border-color: var(--customer-primary);
//           background: var(--customer-primary-soft);
//         }

//         .customer-pagination-button:disabled {
//           opacity: 0.4;
//           cursor: not-allowed;
//         }

//         .customer-page-number {
//           color: var(--customer-muted);
//           font-size: 11px;
//           white-space: nowrap;
//         }

//         .customer-modal-overlay {
//           position: fixed;
//           z-index: 1000;
//           inset: 0;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           padding: 18px;
//           overflow-y: auto;
//           background: rgb(21 20 34 / 55%);
//           backdrop-filter: blur(5px);
//           animation: customerOverlayEnter 0.2s ease-out;
//         }

//         @keyframes customerOverlayEnter {
//           from {
//             opacity: 0;
//           }
//           to {
//             opacity: 1;
//           }
//         }

//         .customer-modal {
//           width: 100%;
//           max-width: 490px;
//           max-height: min(90vh, 760px);
//           overflow-y: auto;
//           border: 1px solid var(--customer-border);
//           border-radius: 18px;
//           color: var(--customer-text);
//           background: var(--customer-card);
//           box-shadow: 0 20px 60px rgb(0 0 0 / 22%);
//           scrollbar-width: none;
//           animation: customerModalEnter 0.25s ease-out;
//         }

//         @keyframes customerModalEnter {
//           from {
//             opacity: 0;
//             transform: translateY(10px) scale(0.985);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0) scale(1);
//           }
//         }

//         .customer-modal::-webkit-scrollbar {
//           display: none;
//         }

//         .customer-modal-header {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 12px;
//           padding: 19px 21px;
//           border-bottom: 1px solid var(--customer-border);
//         }

//         .customer-modal-heading {
//           display: flex;
//           min-width: 0;
//           align-items: center;
//           gap: 12px;
//         }

//         .customer-modal-icon {
//           display: flex;
//           width: 42px;
//           height: 42px;
//           flex: 0 0 42px;
//           align-items: center;
//           justify-content: center;
//           border-radius: 12px;
//           color: var(--customer-primary);
//           background: var(--customer-primary-soft);
//         }

//         .customer-modal-heading h2 {
//           margin: 0;
//           color: var(--customer-text);
//           font-size: 16px;
//           font-weight: 750;
//         }

//         .customer-modal-heading p {
//           margin: 4px 0 0;
//           color: var(--customer-muted);
//           font-size: 11px;
//         }

//         .customer-modal-close {
//           display: flex;
//           width: 34px;
//           height: 34px;
//           flex: 0 0 34px;
//           align-items: center;
//           justify-content: center;
//           border-radius: 9px;
//           color: var(--customer-muted);
//           cursor: pointer;
//           transition: all 0.18s ease;
//         }

//         .customer-modal-close:hover {
//           color: var(--customer-primary);
//           background: var(--customer-primary-soft);
//         }

//         .customer-modal-close:disabled {
//           opacity: 0.5;
//           cursor: not-allowed;
//         }

//         .customer-modal-body {
//           display: flex;
//           flex-direction: column;
//           gap: 16px;
//           padding: 20px 21px;
//         }

//         .customer-required-note {
//           margin: 0;
//           color: var(--customer-muted);
//           font-size: 11px;
//         }

//         .customer-required-note span,
//         .customer-form-field label span {
//           color: #D64545;
//         }

//         .customer-form-field {
//           display: flex;
//           flex-direction: column;
//           gap: 7px;
//         }

//         .customer-form-field label {
//           color: var(--customer-text);
//           font-size: 12px;
//           font-weight: 650;
//         }

//         .customer-input-wrapper {
//           display: flex;
//           min-height: 44px;
//           align-items: center;
//           gap: 10px;
//           padding: 0 12px;
//           border: 1px solid var(--customer-border);
//           border-radius: 10px;
//           color: var(--customer-muted);
//           background: var(--customer-card);
//           transition:
//             border-color 0.18s ease,
//             box-shadow 0.18s ease;
//         }

//         .customer-input-wrapper:focus-within {
//           border-color: var(--customer-primary);
//           box-shadow: 0 0 0 3px var(--customer-primary-soft);
//         }

//         .customer-input-wrapper input {
//           width: 100%;
//           min-width: 0;
//           height: 42px;
//           border: 0;
//           outline: 0;
//           color: var(--customer-text);
//           background: transparent;
//           font-size: 12px;
//         }

//         .customer-input-wrapper input::placeholder {
//           color: var(--customer-muted);
//         }

//         .customer-input-invalid {
//           border-color: #D64545 !important;
//         }

//         .customer-input-invalid:focus-within {
//           box-shadow: 0 0 0 3px rgb(214 69 69 / 12%);
//         }

//         .customer-field-error {
//           margin: 0;
//           color: #D64545;
//           font-size: 11px;
//         }

//         .customer-field-error-box {
//           padding: 11px 12px;
//           border: 1px solid #F2CACA;
//           border-radius: 9px;
//           color: #A52E2E;
//           background: #FDECEC;
//           font-size: 12px;
//         }

//         .dark .customer-field-error-box {
//           color: #FF8585;
//           border-color: #693333;
//           background: #432323;
//         }

//         .customer-modal-footer {
//           display: flex;
//           align-items: center;
//           justify-content: flex-end;
//           gap: 9px;
//           padding: 15px 21px;
//           border-top: 1px solid var(--customer-border);
//         }

//         .customer-information-body {
//           gap: 13px;
//           color: var(--customer-muted);
//           font-size: 12px;
//           line-height: 1.7;
//         }

//         .customer-information-body p {
//           margin: 0;
//         }

//         .customer-information-body strong {
//           color: var(--customer-text);
//         }

//         .customer-information-icon {
//           display: flex;
//           width: 54px;
//           height: 54px;
//           align-items: center;
//           justify-content: center;
//           border-radius: 15px;
//           color: var(--customer-primary);
//           background: var(--customer-primary-soft);
//         }

//         .customer-information-note {
//           padding: 13px;
//           border: 1px solid var(--customer-border);
//           border-radius: 11px;
//           color: var(--customer-primary);
//           background: var(--customer-primary-soft);
//           font-size: 11px;
//           line-height: 1.6;
//         }

//         .customer-detail-loading {
//           display: flex;
//           align-items: center;
//           gap: 8px;
//           color: var(--customer-primary);
//           font-size: 11px;
//         }

//         .customer-details-profile {
//           display: flex;
//           align-items: center;
//           gap: 13px;
//           padding-bottom: 17px;
//           border-bottom: 1px solid var(--customer-border);
//         }

//         .customer-details-avatar {
//           display: flex;
//           width: 54px;
//           height: 54px;
//           flex: 0 0 54px;
//           align-items: center;
//           justify-content: center;
//           border: 1px solid var(--customer-border);
//           border-radius: 15px;
//           color: var(--customer-primary);
//           background: var(--customer-primary-soft);
//         }

//         .customer-details-profile h3 {
//           margin: 0;
//           color: var(--customer-text);
//           font-size: 15px;
//           font-weight: 750;
//         }

//         .customer-details-profile p {
//           margin: 5px 0 0;
//           color: var(--customer-muted);
//           font-size: 11px;
//         }

//         .customer-detail-list {
//           display: flex;
//           flex-direction: column;
//           gap: 17px;
//         }

//         .customer-detail-item {
//           display: flex;
//           align-items: center;
//           gap: 12px;
//         }

//         .customer-detail-icon {
//           display: flex;
//           width: 37px;
//           height: 37px;
//           flex: 0 0 37px;
//           align-items: center;
//           justify-content: center;
//           border-radius: 11px;
//           color: var(--customer-primary);
//           background: var(--customer-primary-soft);
//         }

//         .customer-detail-item p {
//           margin: 0 0 4px;
//           color: var(--customer-muted);
//           font-size: 10px;
//         }

//         .customer-detail-item strong {
//           display: block;
//           overflow-wrap: anywhere;
//           color: var(--customer-text);
//           font-size: 12px;
//           font-weight: 650;
//         }

//         .customer-details-footer {
//           justify-content: space-between;
//           flex-wrap: wrap;
//         }

//         .customer-details-footer-right {
//           display: flex;
//           align-items: center;
//           gap: 8px;
//         }

//         .customer-edit-profile-button {
//           color: var(--customer-primary);
//           border-color: var(--customer-border);
//           background: var(--customer-primary-soft);
//         }

//         @media (max-width: 1100px) {
//           .customer-management-page {
//             padding: 17px;
//           }

//           .customer-summary-grid {
//             gap: 12px;
//           }

//           .customer-summary-card {
//             padding: 17px;
//           }

//           .customer-directory-header {
//             align-items: flex-start;
//             flex-direction: column;
//           }

//           .customer-filters {
//             width: 100%;
//             justify-content: flex-start;
//           }

//           .customer-search-wrapper {
//             flex: 1;
//             width: auto;
//           }
//         }

//         @media (max-width: 700px) {
//           .customer-management-page {
//             padding: 13px;
//           }

//           .customer-page-header {
//             align-items: flex-start;
//             flex-direction: column;
//             gap: 14px;
//           }

//           .customer-page-title {
//             font-size: 20px;
//           }

//           .customer-heading-icon {
//             width: 43px;
//             height: 43px;
//             flex-basis: 43px;
//           }

//           .customer-header-actions {
//             width: 100%;
//           }

//           .customer-header-actions .customer-button {
//             flex: 1;
//           }

//           .customer-summary-grid {
//             grid-template-columns: 1fr;
//             gap: 10px;
//           }

//           .customer-summary-card {
//             min-height: 105px;
//             padding: 16px;
//           }

//           .customer-summary-value {
//             font-size: 25px;
//           }

//           .customer-directory-header {
//             padding: 15px;
//           }

//           .customer-filters {
//             align-items: stretch;
//             flex-direction: column;
//           }

//           .customer-search-wrapper,
//           .customer-status-select {
//             width: 100%;
//             min-height: 42px;
//           }

//           .customer-pagination {
//             align-items: flex-start;
//             flex-direction: column;
//           }

//           .customer-pagination-controls {
//             width: 100%;
//             justify-content: space-between;
//           }

//           .customer-modal-overlay {
//             align-items: flex-start;
//             padding: 12px;
//           }

//           .customer-modal {
//             margin: auto 0;
//           }

//           .customer-details-footer {
//             align-items: stretch;
//             flex-direction: column;
//           }

//           .customer-details-footer > button {
//             width: 100%;
//           }

//           .customer-details-footer-right {
//             width: 100%;
//           }

//           .customer-details-footer-right button {
//             flex: 1;
//           }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .customer-management-page,
//           .customer-management-page *,
//           .customer-management-page *::before,
//           .customer-management-page *::after {
//             animation: none !important;
//             scroll-behavior: auto !important;
//             transition: none !important;
//           }
//         }
//       `}</style>
//     </section>
//   )
// }


import { useCallback, useEffect, useState } from 'react'
import {
  UsersRound,
  UserRound,
  UserCheck,
  UserX,
  RefreshCw,
  Plus,
  Search,
  Mail,
  Phone,
  CalendarDays,
  Eye,
  Ban,
  CheckCircle2,
  X,
  ChevronLeft,
  ChevronRight,
  Loader2,
} from 'lucide-react'

import type {
  Customer,
  CustomerStatus,
  CustomerSummary,
} from '../../types/customer.types'

import {
  blockCustomer,
  fetchCustomer,
  fetchCustomerPage,
  fetchCustomerSummary,
  getCustomerErrorMessage,
  unblockCustomer,
} from '../../services/customerService'

type CustomerStatusFilter = 'ALL' | CustomerStatus

const CUSTOMER_PAGE_SIZE = 20

const EMPTY_SUMMARY: CustomerSummary = {
  totalCustomers: 0,
  activeCustomers: 0,
  blockedCustomers: 0,
}

const statusClassNames: Record<CustomerStatus, string> = {
  ACTIVE: 'customer-status-active',
  BLOCKED: 'customer-status-blocked',
}

function formatDate(value: string | number | Date | null | undefined): string {
  if (!value) return '—'

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return '—'

  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

function formatDateTime(value: string | number | Date | null | undefined): string {
  if (!value) return '—'

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return '—'

  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function Customers() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [summary, setSummary] = useState<CustomerSummary>(EMPTY_SUMMARY)

  const [page, setPage] = useState(0)
  const [totalElements, setTotalElements] = useState(0)
  const [totalPages, setTotalPages] = useState(0)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] =
    useState<CustomerStatusFilter>('ALL')
  const [notice, setNotice] = useState('')

  const [selectedCustomerId, setSelectedCustomerId] =
    useState<string | number | null>(null)
  const [selectedCustomer, setSelectedCustomer] =
    useState<Customer | null>(null)
  const [detailLoading, setDetailLoading] = useState(false)

  const [showAddModal, setShowAddModal] = useState(false)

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

  const firstVisibleCustomer =
    totalElements === 0 ? 0 : page * CUSTOMER_PAGE_SIZE + 1

  const lastVisibleCustomer = Math.min(
    (page + 1) * CUSTOMER_PAGE_SIZE,
    totalElements,
  )

  const handleOpenDetails = async (customer: Customer) => {
    setSelectedCustomer(customer)
    setSelectedCustomerId(customer.id)
    setDetailLoading(true)

    try {
      const freshCustomer = await fetchCustomer(customer.id)
      setSelectedCustomer(freshCustomer)
    } catch {
      // Keep the existing customer information if refresh fails.
    } finally {
      setDetailLoading(false)
    }
  }

  const handleCloseDetails = () => {
    setSelectedCustomer(null)
    setSelectedCustomerId(null)
    setDetailLoading(false)
  }

  async function toggleCustomerStatus(customer: Customer) {
    const nextStatus =
      customer.status === 'ACTIVE' ? 'BLOCKED' : 'ACTIVE'

    const action = nextStatus === 'BLOCKED' ? 'block' : 'unblock'

    const confirmed = window.confirm(
      `Are you sure you want to ${action} ${customer.fullName}?`,
    )

    if (!confirmed) return

    try {
      const updated =
        nextStatus === 'BLOCKED'
          ? await blockCustomer(customer.id)
          : await unblockCustomer(customer.id)

      setCustomers((previous) =>
        previous.map((item) =>
          String(item.id) === String(customer.id) ? updated : item,
        ),
      )

      if (
        selectedCustomer &&
        String(selectedCustomer.id) === String(customer.id)
      ) {
        setSelectedCustomer(updated)
      }

      setNotice(
        `${customer.fullName} has been ${
          nextStatus === 'BLOCKED' ? 'blocked' : 'unblocked'
        } successfully.`,
      )

      await loadData()
    } catch (err) {
      setNotice(getCustomerErrorMessage(err))
    }
  }

  return (
    <section className="customer-management-page">
      <header className="customer-page-header">
        <div className="customer-heading-left">
          <div className="customer-heading-icon">
            <UsersRound size={23} />
          </div>

          <div>
            <h1 className="customer-page-title">
              Customer Management
            </h1>

            <p className="customer-page-description">
              Review customer accounts and control account access.
            </p>
          </div>
        </div>

        <div className="customer-header-actions">
          <button
            type="button"
            onClick={() => void loadData()}
            disabled={loading}
            className="customer-button customer-button-secondary"
          >
            <RefreshCw
              size={16}
              className={loading ? 'customer-spin' : ''}
            />
            Refresh
          </button>

          <button
            type="button"
            onClick={() => {
              setNotice('')
              setShowAddModal(true)
            }}
            className="customer-button customer-button-primary"
          >
            <Plus size={18} />
            Add Customer
          </button>
        </div>
      </header>

      {error && (
        <div className="customer-error-banner" role="alert">
          <div>
            <p>{error}</p>

            <button
              type="button"
              onClick={() => void loadData()}
              className="customer-error-retry"
            >
              Retry loading customers
            </button>
          </div>

          <button
            type="button"
            onClick={() => setError(null)}
            aria-label="Dismiss error"
            className="customer-close-button"
          >
            <X size={18} />
          </button>
        </div>
      )}

      <div className="customer-summary-grid">
        <article className="customer-summary-card">
          <div>
            <p className="customer-summary-label">Total Customers</p>
            <p className="customer-summary-value">
              {summary.totalCustomers}
            </p>
            <p className="customer-summary-description">
              Registered customer accounts
            </p>
          </div>

          <div className="customer-summary-icon customer-icon-indigo">
            <UsersRound size={23} />
          </div>
        </article>

        <article className="customer-summary-card">
          <div>
            <p className="customer-summary-label">Active Customers</p>
            <p className="customer-summary-value">
              {summary.activeCustomers}
            </p>
            <p className="customer-summary-description">
              Accounts with active access
            </p>
          </div>

          <div className="customer-summary-icon customer-icon-green">
            <UserCheck size={23} />
          </div>
        </article>

        <article className="customer-summary-card">
          <div>
            <p className="customer-summary-label">Blocked Customers</p>
            <p className="customer-summary-value">
              {summary.blockedCustomers}
            </p>
            <p className="customer-summary-description">
              Accounts with restricted access
            </p>
          </div>

          <div className="customer-summary-icon customer-icon-red">
            <UserX size={23} />
          </div>
        </article>
      </div>

      <section
        aria-label="Customer list"
        className="customer-directory-card"
      >
        <div className="customer-directory-header">
          <div className="customer-directory-title-group">
            <div className="customer-directory-icon">
              <UsersRound size={20} />
            </div>

            <div>
              <h2 className="customer-directory-title">
                Customer Directory
              </h2>

              <p className="customer-directory-subtitle">
                Showing {firstVisibleCustomer}–{lastVisibleCustomer} of{' '}
                {totalElements} customers
              </p>
            </div>
          </div>

          <div className="customer-filters">
            <div className="customer-search-wrapper">
              <Search size={17} />

              <label
                className="sr-only"
                htmlFor="customer-search"
              >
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
                className="customer-search-input"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => {
                    setPage(0)
                    setSearch('')
                  }}
                  aria-label="Clear search"
                  className="customer-search-clear"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <label
              className="sr-only"
              htmlFor="customer-status"
            >
              Filter by customer status
            </label>

            <select
              id="customer-status"
              value={statusFilter}
              onChange={(event) => {
                setPage(0)
                setStatusFilter(
                  event.target.value as CustomerStatusFilter,
                )
              }}
              className="customer-status-select"
            >
              <option value="ALL">All Statuses</option>
              <option value="ACTIVE">Active</option>
              <option value="BLOCKED">Blocked</option>
            </select>
          </div>
        </div>

        {notice && (
          <div aria-live="polite" className="customer-notice">
            <CheckCircle2 size={17} />
            <p>{notice}</p>

            <button
              type="button"
              onClick={() => setNotice('')}
              aria-label="Dismiss notification"
            >
              <X size={17} />
            </button>
          </div>
        )}

        <div className="customer-table-scroll">
          <table className="customer-table">
            <thead>
              <tr>
                <th className="customer-column-customer">Customer</th>
                <th className="customer-column-contact">
                  Contact Information
                </th>
                <th className="customer-column-date">Registered</th>
                <th className="customer-column-status">Status</th>
                <th className="customer-column-actions">Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading && customers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="customer-table-message">
                    <Loader2
                      size={22}
                      className="customer-spin"
                    />
                    Loading customers...
                  </td>
                </tr>
              ) : customers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="customer-table-message">
                    <div className="customer-empty-icon">
                      <UsersRound size={26} />
                    </div>

                    <strong>No customers found</strong>

                    <span className="customer-empty-description">
                      No customers match your search or selected filter.
                    </span>
                  </td>
                </tr>
              ) : (
                customers.map((customer) => (
                  <tr key={customer.id}>
                    <td>
                      <div className="customer-person">
                        <div className="customer-avatar">
                          <UserRound size={21} />
                        </div>

                        <div className="customer-person-info">
                          <button
                            type="button"
                            onClick={() =>
                              void handleOpenDetails(customer)
                            }
                            className="customer-person-name"
                          >
                            {customer.fullName}
                          </button>

                          <span className="customer-person-id">
                            ID: {customer.id}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="customer-contact-cell">
                      <div className="customer-contact-line">
                        <Mail size={15} />
                        <span title={customer.email}>
                          {customer.email || '—'}
                        </span>
                      </div>

                      <div className="customer-contact-line">
                        <Phone size={15} />
                        <span>{customer.phone || '—'}</span>
                      </div>
                    </td>

                    <td>
                      <div className="customer-date-content">
                        <CalendarDays size={16} />
                        <span>
                          {formatDate(customer.registrationDate)}
                        </span>
                      </div>
                    </td>

                    <td>
                      <span
                        className={`customer-status-badge ${
                          statusClassNames[customer.status]
                        }`}
                      >
                        <span className="customer-status-dot" />
                        {customer.status === 'ACTIVE'
                          ? 'Active'
                          : 'Blocked'}
                      </span>
                    </td>

                    <td>
                      <div className="customer-row-actions">
                        <button
                          type="button"
                          onClick={() =>
                            void handleOpenDetails(customer)
                          }
                          className="customer-action-button"
                          aria-label={`View ${customer.fullName}`}
                          title="View customer"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            void toggleCustomerStatus(customer)
                          }
                          className={`customer-action-button ${
                            customer.status === 'ACTIVE'
                              ? 'customer-action-block'
                              : 'customer-action-unblock'
                          }`}
                          aria-label={
                            customer.status === 'ACTIVE'
                              ? `Block ${customer.fullName}`
                              : `Unblock ${customer.fullName}`
                          }
                          title={
                            customer.status === 'ACTIVE'
                              ? 'Block customer'
                              : 'Unblock customer'
                          }
                        >
                          {customer.status === 'ACTIVE' ? (
                            <Ban size={17} />
                          ) : (
                            <CheckCircle2 size={17} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="customer-pagination">
            <p className="customer-pagination-info">
              Showing {firstVisibleCustomer}–{lastVisibleCustomer} of{' '}
              {totalElements}
            </p>

            <div className="customer-pagination-controls">
              <button
                type="button"
                onClick={() =>
                  setPage((current) => Math.max(0, current - 1))
                }
                disabled={page === 0 || loading}
                className="customer-pagination-button"
              >
                <ChevronLeft size={16} />
                Previous
              </button>

              <span className="customer-page-number">
                Page {page + 1} of {totalPages}
              </span>

              <button
                type="button"
                onClick={() =>
                  setPage((current) =>
                    Math.min(totalPages - 1, current + 1),
                  )
                }
                disabled={page + 1 >= totalPages || loading}
                className="customer-pagination-button"
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </section>

      {showAddModal && (
        <div
          className="customer-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setShowAddModal(false)
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-customer-title"
            className="customer-modal"
          >
            <div className="customer-modal-header">
              <div className="customer-modal-heading">
                <div className="customer-modal-icon">
                  <UsersRound size={20} />
                </div>

                <div>
                  <h2 id="add-customer-title">
                    Customer Registration
                  </h2>
                  <p>Information about adding customer accounts.</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="customer-modal-close"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <div className="customer-modal-body customer-information-body">
              <div className="customer-information-icon">
                <UsersRound size={27} />
              </div>

              <p>
                Customer accounts are registered through the{' '}
                <strong>DOSTH Customer Mobile Application</strong> using
                phone number OTP authentication.
              </p>

              <p>
                Direct manual creation from the Admin portal is disabled
                to protect mobile authentication security and guarantee
                verified phone numbers.
              </p>

              <div className="customer-information-note">
                You can manage registered customers below: view details
                or change active/blocked account status.
              </div>
            </div>

            <div className="customer-modal-footer">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="customer-button customer-button-primary"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedCustomerId !== null && selectedCustomer && (
        <div
          className="customer-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              handleCloseDetails()
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="customer-details-title"
            className="customer-modal"
          >
            <div className="customer-modal-header">
              <div className="customer-modal-heading">
                <div className="customer-modal-icon">
                  <UserRound size={20} />
                </div>

                <div>
                  <h2 id="customer-details-title">
                    Customer Details
                  </h2>

                  <p>
                    {detailLoading
                      ? 'Refreshing customer information...'
                      : 'Customer account information'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCloseDetails}
                className="customer-modal-close"
                aria-label="Close details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="customer-modal-body">
              {detailLoading && (
                <div className="customer-detail-loading">
                  <Loader2
                    size={16}
                    className="customer-spin"
                  />
                  Refreshing details...
                </div>
              )}

              <div className="customer-details-profile">
                <div className="customer-details-avatar">
                  <UserRound size={27} />
                </div>

                <div>
                  <h3>{selectedCustomer.fullName}</h3>
                  <p>Customer ID: {selectedCustomer.id}</p>
                </div>
              </div>

              <div className="customer-detail-list">
                <div className="customer-detail-item">
                  <span className="customer-detail-icon">
                    <Mail size={17} />
                  </span>

                  <div>
                    <p>Email Address</p>
                    <strong>
                      {selectedCustomer.email || '—'}
                    </strong>
                  </div>
                </div>

                <div className="customer-detail-item">
                  <span className="customer-detail-icon">
                    <Phone size={17} />
                  </span>

                  <div>
                    <p>Phone Number</p>
                    <strong>
                      {selectedCustomer.phone || '—'}
                    </strong>
                  </div>
                </div>

                <div className="customer-detail-item">
                  <span className="customer-detail-icon">
                    <CalendarDays size={17} />
                  </span>

                  <div>
                    <p>Registration Date</p>
                    <strong>
                      {formatDateTime(
                        selectedCustomer.registrationDate,
                      )}
                    </strong>
                  </div>
                </div>

                <div className="customer-detail-item">
                  <span className="customer-detail-icon">
                    {selectedCustomer.status === 'ACTIVE' ? (
                      <UserCheck size={17} />
                    ) : (
                      <UserX size={17} />
                    )}
                  </span>

                  <div>
                    <p>Account Status</p>

                    <span
                      className={`customer-status-badge ${
                        statusClassNames[selectedCustomer.status]
                      }`}
                    >
                      <span className="customer-status-dot" />
                      {selectedCustomer.status === 'ACTIVE'
                        ? 'Active'
                        : 'Blocked'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="customer-modal-footer customer-details-footer">
              <button
                type="button"
                onClick={handleCloseDetails}
                className="customer-button customer-button-secondary"
              >
                Close
              </button>

              <button
                type="button"
                onClick={() =>
                  void toggleCustomerStatus(selectedCustomer)
                }
                className={`customer-button ${
                  selectedCustomer.status === 'ACTIVE'
                    ? 'customer-button-danger'
                    : 'customer-button-success'
                }`}
              >
                {selectedCustomer.status === 'ACTIVE' ? (
                  <>
                    <Ban size={16} />
                    Block Customer
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={16} />
                    Unblock Customer
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .customer-management-page {
          --customer-bg: var(--dashboard-bg, #F6F5FA);
          --customer-card: var(--surface-color, #FFFFFF);
          --customer-text: var(--text-color, #25243A);
          --customer-primary: var(--primary-color, #5145A5);
          --customer-border: var(--border-color, #E9E5F2);
          --customer-muted: var(--text-muted, #716D85);
          --customer-primary-soft: color-mix(in srgb, var(--customer-primary) 11%, var(--customer-card));
          --customer-primary-hover: color-mix(in srgb, var(--customer-primary) 85%, #000000);

          width: 100%;
          min-width: 0;
          min-height: 100%;
          padding: 20px;
          box-sizing: border-box;
          color: var(--customer-text);
          background: var(--customer-bg);
          overflow-x: hidden;
        }

        .dark .customer-management-page {
          --customer-bg: var(--dashboard-bg, #151422);
          --customer-card: var(--surface-color, #211F32);
          --customer-text: var(--text-color, #F2F0FA);
          --customer-primary: var(--primary-color, #A99BF5);
          --customer-border: var(--border-color, #39354F);
          --customer-muted: var(--text-muted, #B2ADC5);
          --customer-primary-soft: color-mix(in srgb, var(--customer-primary) 17%, var(--customer-card));
          --customer-primary-hover: color-mix(in srgb, var(--customer-primary) 85%, #FFFFFF);
        }

        .customer-management-page *,
        .customer-management-page *::before,
        .customer-management-page *::after {
          box-sizing: border-box;
        }

        .customer-page-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          margin-bottom: 22px;
        }

        .customer-heading-left,
        .customer-header-actions,
        .customer-directory-title-group,
        .customer-filters,
        .customer-person,
        .customer-row-actions,
        .customer-pagination-controls {
          display: flex;
          align-items: center;
        }

        .customer-heading-left {
          min-width: 0;
          gap: 13px;
        }

        .customer-heading-icon {
          display: flex;
          width: 48px;
          height: 48px;
          flex: 0 0 48px;
          align-items: center;
          justify-content: center;
          border-radius: 14px;
          color: #FFFFFF;
          background: var(--customer-primary);
        }

        .customer-page-title {
          margin: 0;
          color: var(--customer-text);
          font-size: 24px;
          font-weight: 750;
        }

        .customer-page-description {
          margin: 5px 0 0;
          color: var(--customer-muted);
          font-size: 13px;
        }

        .customer-header-actions {
          gap: 10px;
        }

        .customer-button {
          display: inline-flex;
          min-height: 40px;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 0 15px;
          border: 1px solid transparent;
          border-radius: 10px;
          font-size: 12px;
          font-weight: 650;
          cursor: pointer;
          transition: 0.18s ease;
        }

        .customer-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .customer-button-primary {
          color: #FFFFFF;
          background: var(--customer-primary);
        }

        .customer-button-primary:hover:not(:disabled) {
          background: var(--customer-primary-hover);
        }

        .customer-button-secondary {
          color: var(--customer-text);
          border-color: var(--customer-border);
          background: var(--customer-card);
        }

        .customer-button-secondary:hover:not(:disabled) {
          color: var(--customer-primary);
          border-color: var(--customer-primary);
          background: var(--customer-primary-soft);
        }

        .customer-button-danger {
          color: #FFFFFF;
          background: #D64545;
        }

        .customer-button-success {
          color: #FFFFFF;
          background: #168653;
        }

        .customer-spin {
          animation: customerSpin 1s linear infinite;
        }

        @keyframes customerSpin {
          to { transform: rotate(360deg); }
        }

        .customer-summary-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
          margin-bottom: 22px;
        }

        .customer-summary-card {
          display: flex;
          min-width: 0;
          min-height: 125px;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 20px;
          border: 1px solid var(--customer-border);
          border-radius: 16px;
          background: var(--customer-card);
          box-shadow: 0 2px 8px rgb(37 36 58 / 4%);
        }

        .customer-summary-label {
          margin: 0;
          color: var(--customer-muted);
          font-size: 12px;
        }

        .customer-summary-value {
          margin: 9px 0 4px;
          color: var(--customer-text);
          font-size: 29px;
          font-weight: 750;
        }

        .customer-summary-description {
          margin: 0;
          color: var(--customer-muted);
          font-size: 11px;
        }

        .customer-summary-icon,
        .customer-directory-icon,
        .customer-avatar,
        .customer-modal-icon,
        .customer-details-avatar,
        .customer-detail-icon,
        .customer-information-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          border-radius: 12px;
        }

        .customer-summary-icon {
          width: 47px;
          height: 47px;
        }

        .customer-icon-indigo {
          color: var(--customer-primary);
          background: var(--customer-primary-soft);
        }

        .customer-icon-green {
          color: #168653;
          background: #E8F7EF;
        }

        .customer-icon-red {
          color: #D64545;
          background: #FDECEC;
        }

        .dark .customer-icon-green {
          color: #68D6A0;
          background: #17392D;
        }

        .dark .customer-icon-red {
          color: #FF8585;
          background: #432323;
        }

        .customer-error-banner {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 17px;
          padding: 14px;
          border: 1px solid #F2CACA;
          border-radius: 11px;
          color: #A52E2E;
          background: #FDECEC;
          font-size: 12px;
        }

        .customer-error-banner p {
          margin: 0;
        }

        .dark .customer-error-banner {
          color: #FF8585;
          border-color: #693333;
          background: #432323;
        }

        .customer-error-retry {
          margin-top: 7px;
          color: inherit;
          font-size: 11px;
          text-decoration: underline;
          cursor: pointer;
        }

        .customer-close-button {
          color: inherit;
          cursor: pointer;
        }

        .customer-directory-card {
          min-width: 0;
          overflow: hidden;
          border: 1px solid var(--customer-border);
          border-radius: 16px;
          background: var(--customer-card);
        }

        .customer-directory-header {
          display: flex;
          min-height: 85px;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 17px 20px;
          border-bottom: 1px solid var(--customer-border);
        }

        .customer-directory-title-group {
          min-width: 0;
          gap: 12px;
        }

        .customer-directory-icon {
          width: 40px;
          height: 40px;
          color: var(--customer-primary);
          background: var(--customer-primary-soft);
        }

        .customer-directory-title {
          margin: 0;
          color: var(--customer-text);
          font-size: 16px;
          font-weight: 720;
        }

        .customer-directory-subtitle {
          margin: 5px 0 0;
          color: var(--customer-muted);
          font-size: 11px;
        }

        .customer-filters {
          justify-content: flex-end;
          gap: 10px;
        }

        .customer-search-wrapper {
          display: flex;
          width: 280px;
          min-height: 42px;
          align-items: center;
          gap: 9px;
          padding: 0 12px;
          border: 1px solid var(--customer-border);
          border-radius: 10px;
          color: var(--customer-muted);
          background: var(--customer-card);
        }

        .customer-search-wrapper:focus-within {
          border-color: var(--customer-primary);
        }

        .customer-search-input {
          width: 100%;
          min-width: 0;
          border: 0;
          outline: 0;
          color: var(--customer-text);
          background: transparent;
          font-size: 12px;
        }

        .customer-search-input::placeholder {
          color: var(--customer-muted);
        }

        .customer-search-clear {
          display: flex;
          color: var(--customer-muted);
          cursor: pointer;
        }

        .customer-status-select {
          min-width: 140px;
          min-height: 42px;
          padding: 0 10px;
          border: 1px solid var(--customer-border);
          border-radius: 10px;
          outline: none;
          color: var(--customer-text);
          background: var(--customer-card);
          font-size: 12px;
          cursor: pointer;
        }

        .customer-notice {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 18px;
          border-bottom: 1px solid #C9EBD8;
          color: #168653;
          background: #E8F7EF;
          font-size: 12px;
        }

        .dark .customer-notice {
          color: #68D6A0;
          border-color: #285642;
          background: #17392D;
        }

        .customer-notice p {
          flex: 1;
          margin: 0;
        }

        .customer-notice button {
          display: flex;
          color: inherit;
          cursor: pointer;
        }

        .customer-table-scroll {
          width: 100%;
          overflow-x: auto;
        }

        .customer-table {
          width: 100%;
          min-width: 850px;
          border-collapse: collapse;
          table-layout: fixed;
          text-align: left;
        }

        .customer-table thead {
          background: var(--customer-primary-soft);
        }

        .customer-table th {
          height: 48px;
          padding: 0 16px;
          border-bottom: 1px solid var(--customer-border);
          color: var(--customer-muted);
          font-size: 10px;
          font-weight: 750;
          text-transform: uppercase;
        }

        .customer-column-customer { width: 25%; }
        .customer-column-contact { width: 25%; }
        .customer-column-date { width: 18%; }
        .customer-column-status { width: 13%; }
        .customer-column-actions {
          width: 19%;
          text-align: right;
        }

        .customer-table td {
          height: 72px;
          padding: 10px 16px;
          border-bottom: 1px solid var(--customer-border);
          color: var(--customer-text);
          font-size: 12px;
          vertical-align: middle;
        }

        .customer-table tbody tr:hover {
          background: var(--customer-primary-soft);
        }

        .customer-table tbody tr:last-child td {
          border-bottom: 0;
        }

        .customer-person {
          min-width: 0;
          gap: 10px;
        }

        .customer-avatar {
          width: 42px;
          height: 42px;
          color: var(--customer-primary);
          background: var(--customer-primary-soft);
        }

        .customer-person-info {
          display: flex;
          min-width: 0;
          flex-direction: column;
          gap: 5px;
        }

        .customer-person-name {
          overflow: hidden;
          color: var(--customer-text);
          font-size: 12px;
          font-weight: 700;
          text-align: left;
          text-overflow: ellipsis;
          white-space: nowrap;
          cursor: pointer;
        }

        .customer-person-name:hover {
          color: var(--customer-primary);
        }

        .customer-person-id {
          color: var(--customer-muted);
          font-size: 10px;
        }

        .customer-contact-line {
          display: flex;
          min-width: 0;
          align-items: center;
          gap: 8px;
          color: var(--customer-muted);
        }

        .customer-contact-line + .customer-contact-line {
          margin-top: 7px;
        }

        .customer-contact-line span {
          overflow: hidden;
          color: var(--customer-text);
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .customer-date-content {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--customer-muted);
          white-space: nowrap;
        }

        .customer-date-content span {
          color: var(--customer-text);
        }

        .customer-status-badge {
          display: inline-flex;
          min-height: 26px;
          align-items: center;
          gap: 7px;
          padding: 0 10px;
          border-radius: 999px;
          font-size: 10px;
          font-weight: 700;
          white-space: nowrap;
        }

        .customer-status-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: currentColor;
        }

        .customer-status-active {
          color: #168653;
          background: #E8F7EF;
        }

        .customer-status-blocked {
          color: #D64545;
          background: #FDECEC;
        }

        .dark .customer-status-active {
          color: #68D6A0;
          background: #17392D;
        }

        .dark .customer-status-blocked {
          color: #FF8585;
          background: #432323;
        }

        .customer-row-actions {
          justify-content: flex-end;
          gap: 7px;
        }

        .customer-action-button {
          display: inline-flex;
          width: 36px;
          height: 36px;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--customer-border);
          border-radius: 9px;
          color: var(--customer-muted);
          background: var(--customer-card);
          cursor: pointer;
          transition: 0.18s ease;
        }

        .customer-action-button:hover {
          color: var(--customer-primary);
          border-color: var(--customer-primary);
          background: var(--customer-primary-soft);
        }

        .customer-action-block {
          color: #D64545;
        }

        .customer-action-unblock {
          color: #168653;
        }

        .customer-table-message {
          height: 170px;
          text-align: center;
          color: var(--customer-muted);
        }

        .customer-table-message > svg {
          display: inline-block;
          margin-right: 8px;
          vertical-align: middle;
        }

        .customer-empty-icon {
          display: flex;
          width: 48px;
          height: 48px;
          align-items: center;
          justify-content: center;
          margin: 0 auto 10px;
          border-radius: 13px;
          color: var(--customer-primary);
          background: var(--customer-primary-soft);
        }

        .customer-empty-description {
          display: block;
          margin-top: 6px;
          color: var(--customer-muted);
          font-size: 11px;
        }

        .customer-pagination {
          display: flex;
          min-height: 64px;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 12px 18px;
          border-top: 1px solid var(--customer-border);
        }

        .customer-pagination-info,
        .customer-page-number {
          margin: 0;
          color: var(--customer-muted);
          font-size: 11px;
        }

        .customer-pagination-controls {
          gap: 10px;
        }

        .customer-pagination-button {
          display: inline-flex;
          min-height: 34px;
          align-items: center;
          gap: 5px;
          padding: 0 10px;
          border: 1px solid var(--customer-border);
          border-radius: 9px;
          color: var(--customer-text);
          background: var(--customer-card);
          font-size: 11px;
          cursor: pointer;
        }

        .customer-pagination-button:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .customer-modal-overlay {
          position: fixed;
          z-index: 1000;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 18px;
          overflow-y: auto;
          background: rgb(21 20 34 / 60%);
          backdrop-filter: blur(4px);
        }

        .customer-modal {
          width: 100%;
          max-width: 490px;
          max-height: 90vh;
          overflow-y: auto;
          border: 1px solid var(--customer-border);
          border-radius: 17px;
          color: var(--customer-text);
          background: var(--customer-card);
          box-shadow: 0 20px 60px rgb(0 0 0 / 22%);
        }

        .customer-modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 18px 20px;
          border-bottom: 1px solid var(--customer-border);
        }

        .customer-modal-heading {
          display: flex;
          min-width: 0;
          align-items: center;
          gap: 12px;
        }

        .customer-modal-icon {
          width: 42px;
          height: 42px;
          color: var(--customer-primary);
          background: var(--customer-primary-soft);
        }

        .customer-modal-heading h2 {
          margin: 0;
          color: var(--customer-text);
          font-size: 16px;
          font-weight: 750;
        }

        .customer-modal-heading p {
          margin: 4px 0 0;
          color: var(--customer-muted);
          font-size: 11px;
        }

        .customer-modal-close {
          display: flex;
          width: 34px;
          height: 34px;
          align-items: center;
          justify-content: center;
          border-radius: 9px;
          color: var(--customer-muted);
          cursor: pointer;
        }

        .customer-modal-close:hover {
          color: var(--customer-primary);
          background: var(--customer-primary-soft);
        }

        .customer-modal-body {
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding: 20px;
        }

        .customer-information-body {
          color: var(--customer-muted);
          font-size: 12px;
          line-height: 1.7;
        }

        .customer-information-body p {
          margin: 0;
        }

        .customer-information-body strong {
          color: var(--customer-text);
        }

        .customer-information-icon {
          width: 54px;
          height: 54px;
          color: var(--customer-primary);
          background: var(--customer-primary-soft);
        }

        .customer-information-note {
          padding: 13px;
          border: 1px solid var(--customer-border);
          border-radius: 10px;
          color: var(--customer-primary);
          background: var(--customer-primary-soft);
          font-size: 11px;
        }

        .customer-detail-loading {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--customer-primary);
          font-size: 11px;
        }

        .customer-details-profile {
          display: flex;
          align-items: center;
          gap: 13px;
          padding-bottom: 17px;
          border-bottom: 1px solid var(--customer-border);
        }

        .customer-details-avatar {
          width: 54px;
          height: 54px;
          color: var(--customer-primary);
          background: var(--customer-primary-soft);
        }

        .customer-details-profile h3 {
          margin: 0;
          color: var(--customer-text);
          font-size: 15px;
          font-weight: 750;
        }

        .customer-details-profile p {
          margin: 5px 0 0;
          color: var(--customer-muted);
          font-size: 11px;
        }

        .customer-detail-list {
          display: flex;
          flex-direction: column;
          gap: 17px;
        }

        .customer-detail-item {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .customer-detail-icon {
          width: 37px;
          height: 37px;
          color: var(--customer-primary);
          background: var(--customer-primary-soft);
        }

        .customer-detail-item p {
          margin: 0 0 4px;
          color: var(--customer-muted);
          font-size: 10px;
        }

        .customer-detail-item strong {
          display: block;
          overflow-wrap: anywhere;
          color: var(--customer-text);
          font-size: 12px;
        }

        .customer-modal-footer {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 9px;
          padding: 15px 20px;
          border-top: 1px solid var(--customer-border);
        }

        @media (max-width: 1000px) {
          .customer-directory-header {
            align-items: flex-start;
            flex-direction: column;
          }

          .customer-filters {
            width: 100%;
          }

          .customer-search-wrapper {
            flex: 1;
            width: auto;
          }
        }

        @media (max-width: 700px) {
          .customer-management-page {
            padding: 13px;
          }

          .customer-page-header {
            align-items: flex-start;
            flex-direction: column;
          }

          .customer-header-actions {
            width: 100%;
          }

          .customer-header-actions button {
            flex: 1;
          }

          .customer-summary-grid {
            grid-template-columns: 1fr;
            gap: 10px;
          }

          .customer-summary-card {
            min-height: 100px;
            padding: 16px;
          }

          .customer-directory-header {
            padding: 14px;
          }

          .customer-filters {
            align-items: stretch;
            flex-direction: column;
          }

          .customer-search-wrapper,
          .customer-status-select {
            width: 100%;
          }

          .customer-pagination {
            align-items: flex-start;
            flex-direction: column;
          }

          .customer-pagination-controls {
            width: 100%;
            justify-content: space-between;
          }

          .customer-modal-overlay {
            align-items: flex-start;
            padding: 12px;
          }

          .customer-modal {
            margin: auto 0;
          }

          .customer-modal-footer {
            flex-wrap: wrap;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .customer-management-page *,
          .customer-management-page *::before,
          .customer-management-page *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  )
}
