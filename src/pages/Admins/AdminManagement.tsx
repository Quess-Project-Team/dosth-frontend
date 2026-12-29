// import { useEffect, useState, type FormEvent } from 'react'
// import axios from 'axios'
// import { Check, Copy, MoreVertical, Plus, Search, UserCog, X } from 'lucide-react'

// import {
//   createAdmin,
//   deactivateAdmin,
//   deleteAdmin,
//   extractTemporaryPassword,
//   listAdmins,
//   reactivateAdmin,
//   resetAdminPassword,
// } from '../../services/adminService'

// import type { AdminAccount, AdminPage, AdminStatus } from '../../types/admin.types'
// import { getApiErrorMessage } from '../../utils/apiError'

// const PAGE_SIZE = 20

// export default function AdminManagement() {
//   const [pageData, setPageData] = useState<AdminPage>({
//     items: [],
//     page: 0,
//     size: PAGE_SIZE,
//     totalElements: 0,
//     totalPages: 0,
//   })

//   const [loading, setLoading] = useState(true)
//   const [submitting, setSubmitting] = useState(false)
//   const [error, setError] = useState('')

//   const [query, setQuery] = useState('')
//   const [status, setStatus] = useState<'ALL' | AdminStatus>('ALL')
//   const [includeDeleted, setIncludeDeleted] = useState(false)
//   const [page, setPage] = useState(0)

//   const [createOpen, setCreateOpen] = useState(false)
//   const [username, setUsername] = useState('')

//   const [actionsUserId, setActionsUserId] = useState<number | string | null>(null)

//   const [confirmation, setConfirmation] = useState<{
//     title: string
//     action: () => Promise<void>
//   } | null>(null)

//   const [temporaryPassword, setTemporaryPassword] = useState('')
//   const [successMessage, setSuccessMessage] = useState('')
//   const [copyMessage, setCopyMessage] = useState('')
//   const [details, setDetails] = useState<AdminAccount | null>(null)

//   async function loadAdmins() {
//     setLoading(true)
//     setError('')

//     try {
//       const result = await listAdmins({
//         page,
//         size: PAGE_SIZE,
//         q: query,
//         status,
//         includeDeleted,
//       })

//       setPageData(result)
//     } catch (caught) {
//       setError(getApiErrorMessage(caught, 'Could not load admin accounts.'))
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => {
//     void loadAdmins()
//   }, [page, query, status, includeDeleted])

//   async function submitCreate(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault()

//     const normalizedUsername = username.trim().toLowerCase()

//     if (!normalizedUsername) {
//       setError('Username is required.')
//       return
//     }

//     setSubmitting(true)
//     setError('')

//     try {
//       const response = await createAdmin({
//         username: normalizedUsername,
//       })

//       setTemporaryPassword(extractTemporaryPassword(response))
//       setSuccessMessage('Admin created successfully.')
//       setUsername('')
//       setCreateOpen(false)

//       await loadAdmins()
//     } catch (caught) {
//       if (axios.isAxiosError(caught) && caught.response?.status === 409) {
//         await loadAdmins()
//       }

//       setError(getApiErrorMessage(caught, 'Could not create the admin account.'))
//     } finally {
//       setSubmitting(false)
//     }
//   }

//   function askDelete(admin: AdminAccount) {
//     if (admin.isCurrent) {
//       setError('You cannot delete your own admin account.')
//       return
//     }

//     setConfirmation({
//       title: `Delete ${admin.username}? The account will be soft-deleted.`,
//       action: async () => {
//         await deleteAdmin(admin.userId)
//         await loadAdmins()
//       },
//     })
//   }

//   function askDeactivate(admin: AdminAccount) {
//     if (admin.isCurrent) {
//       setError('You cannot deactivate your own admin account.')
//       return
//     }

//     setConfirmation({
//       title: `Deactivate ${admin.username}?`,
//       action: async () => {
//         await deactivateAdmin(admin.userId)
//         await loadAdmins()
//       },
//     })
//   }

//   function askReactivate(admin: AdminAccount) {
//     setConfirmation({
//       title: `Reactivate ${admin.username}?`,
//       action: async () => {
//         await reactivateAdmin(admin.userId)
//         await loadAdmins()
//       },
//     })
//   }

//   function askResetPassword(admin: AdminAccount) {
//     setConfirmation({
//       title: `Reset the temporary password for ${admin.username}?`,
//       action: async () => {
//         const response = await resetAdminPassword(admin.userId)

//         setTemporaryPassword(extractTemporaryPassword(response))
//         setSuccessMessage('Password reset successfully.')

//         await loadAdmins()
//       },
//     })
//   }

//   async function copyTemporaryPassword() {
//     if (!temporaryPassword) return

//     try {
//       if (navigator.clipboard?.writeText) {
//         await navigator.clipboard.writeText(temporaryPassword)
//       } else {
//         const input = document.createElement('textarea')

//         input.value = temporaryPassword
//         input.style.position = 'fixed'
//         input.style.opacity = '0'

//         document.body.appendChild(input)
//         input.select()

//         const copied = document.execCommand('copy')

//         document.body.removeChild(input)

//         if (!copied) {
//           throw new Error('Clipboard copy was rejected.')
//         }
//       }

//       setCopyMessage('Copied successfully')
//     } catch {
//       setCopyMessage('Could not copy. Please select and copy the password.')
//     }
//   }

//   function closePasswordPopup() {
//     setTemporaryPassword('')
//     setSuccessMessage('')
//     setCopyMessage('')
//   }

//   const pageItems = pageData.items

//   return (
//     <div className="space-y-4">
//       {/* Page Header */}
//       <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//         <div>
//           <h1 className="text-xl font-bold text-slate-900 dark:text-white">
//             Admin Management
//           </h1>
//           <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
//             Manage admin accounts and access.
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={() => {
//             setError('')
//             setUsername('')
//             setCreateOpen(true)
//           }}
//           className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--primary-color)] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
//         >
//           <Plus size={17} />
//           Create Admin
//         </button>
//       </header>

//       {/* Admin Table */}
//       <section className="rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
//         {/* Filters */}
//         <div className="flex flex-col gap-3 border-b border-slate-200 p-4 dark:border-slate-700 sm:flex-row sm:items-center">
//           <label className="relative min-w-0 flex-1">
//             <Search
//               className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//               size={17}
//             />

//             <input
//               value={query}
//               onChange={(event) => {
//                 setPage(0)
//                 setQuery(event.target.value)
//               }}
//               placeholder="Search username"
//               aria-label="Search admin username"
//               className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] dark:border-slate-700 dark:bg-slate-950 dark:text-white"
//             />
//           </label>

//           <select
//             value={status}
//             aria-label="Filter by admin status"
//             onChange={(event) => {
//               setPage(0)
//               setStatus(event.target.value as 'ALL' | AdminStatus)
//             }}
//             className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-[var(--primary-color)] dark:border-slate-700 dark:bg-slate-950 dark:text-white"
//           >
//             <option value="ALL">All statuses</option>
//             <option value="ACTIVE">Active</option>
//             <option value="DEACTIVATED">Deactivated</option>
//           </select>

//           <label className="flex items-center gap-2 whitespace-nowrap text-sm text-slate-600 dark:text-slate-300">
//             <input
//               type="checkbox"
//               checked={includeDeleted}
//               onChange={(event) => {
//                 setPage(0)
//                 setIncludeDeleted(event.target.checked)
//               }}
//               className="accent-[var(--primary-color)]"
//             />
//             Show deleted
//           </label>
//         </div>

//         {/* Error Message */}
//         {error && (
//           <p
//             role="alert"
//             className="mx-4 mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-300"
//           >
//             {error}
//           </p>
//         )}

//         {/* Loading */}
//         {loading ? (
//           <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
//             Loading admins...
//           </div>
//         ) : pageItems.length === 0 ? (
//           <div className="p-10 text-center">
//             <UserCog className="mx-auto text-slate-300 dark:text-slate-600" size={34} />
//             <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
//               No admin accounts found.
//             </p>
//           </div>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full min-w-[980px] text-left text-sm">
//               <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-950 dark:text-slate-400">
//                 <tr>
//                   <th className="px-4 py-3">Username</th>
//                   <th className="px-4 py-3">Status</th>
//                   <th className="px-4 py-3">Password Change</th>
//                   <th className="px-4 py-3">TOTP</th>
//                   <th className="px-4 py-3">Created</th>
//                   <th className="px-4 py-3">Created By</th>
//                   <th className="px-4 py-3">Last Login</th>
//                   <th className="px-4 py-3 text-right">Actions</th>
//                 </tr>
//               </thead>

//               <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
//                 {pageItems.map((admin) => (
//                   <tr
//                     key={admin.userId}
//                     className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/60"
//                   >
//                     <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">
//                       {admin.username}
//                       {admin.isCurrent && (
//                         <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">
//                           (You)
//                         </span>
//                       )}
//                     </td>

//                     <td className="px-4 py-3">
//                       <span
//                         className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
//                           admin.deletedAt
//                             ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300'
//                             : admin.status === 'ACTIVE'
//                               ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
//                               : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
//                         }`}
//                       >
//                         {admin.deletedAt ? 'DELETED' : admin.status}
//                       </span>
//                     </td>

//                     <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
//                       {admin.mustChangePassword ? 'Required' : 'Complete'}
//                     </td>

//                     <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
//                       {admin.totpEnabled ? 'Enabled' : 'Not enabled'}
//                     </td>

//                     <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
//                       {new Date(admin.createdAt).toLocaleString()}
//                     </td>

//                     <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
//                       {admin.createdBy?.username ?? '—'}
//                     </td>

//                     <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
//                       {admin.lastLoginAt
//                         ? new Date(admin.lastLoginAt).toLocaleString()
//                         : '—'}
//                     </td>

//                     <td className="relative px-4 py-3 text-right">
//                       <button
//                         type="button"
//                         aria-label={`Actions for ${admin.username}`}
//                         aria-expanded={actionsUserId === admin.userId}
//                         onClick={() =>
//                           setActionsUserId(
//                             actionsUserId === admin.userId ? null : admin.userId,
//                           )
//                         }
//                         className="rounded-md p-2 text-slate-500 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-700"
//                       >
//                         <MoreVertical size={18} />
//                       </button>

//                       {actionsUserId === admin.userId && (
//                         <div className="absolute right-4 top-11 z-10 w-48 rounded-lg border border-slate-200 bg-white p-1 text-left shadow-lg dark:border-slate-700 dark:bg-slate-900">
//                           <button
//                             type="button"
//                             onClick={() => {
//                               setDetails(admin)
//                               setActionsUserId(null)
//                             }}
//                             className="block w-full rounded px-3 py-2 text-left text-xs text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
//                           >
//                             View Details
//                           </button>

//                           {!admin.deletedAt && !admin.isCurrent && (
//                             <>
//                               <button
//                                 type="button"
//                                 onClick={() => {
//                                   if (admin.status === 'ACTIVE') {
//                                     askDeactivate(admin)
//                                   } else {
//                                     askReactivate(admin)
//                                   }

//                                   setActionsUserId(null)
//                                 }}
//                                 className="block w-full rounded px-3 py-2 text-left text-xs text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
//                               >
//                                 {admin.status === 'ACTIVE' ? 'Deactivate' : 'Reactivate'}
//                               </button>

//                               <button
//                                 type="button"
//                                 onClick={() => {
//                                   askResetPassword(admin)
//                                   setActionsUserId(null)
//                                 }}
//                                 className="block w-full rounded px-3 py-2 text-left text-xs text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
//                               >
//                                 Reset Password
//                               </button>

//                               <button
//                                 type="button"
//                                 onClick={() => {
//                                   askDelete(admin)
//                                   setActionsUserId(null)
//                                 }}
//                                 className="block w-full rounded px-3 py-2 text-left text-xs text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"
//                               >
//                                 Delete
//                               </button>
//                             </>
//                           )}
//                         </div>
//                       )}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}

//         {/* Pagination */}
//         <footer className="flex items-center justify-between border-t border-slate-200 px-4 py-3 text-sm dark:border-slate-700">
//           <span className="text-slate-500 dark:text-slate-400">
//             {pageData.totalElements} admin
//             {pageData.totalElements === 1 ? '' : 's'}
//           </span>

//           <div className="flex items-center gap-3">
//             <button
//               type="button"
//               disabled={page <= 0 || loading}
//               onClick={() => setPage((current) => Math.max(0, current - 1))}
//               className="rounded-lg border border-slate-300 px-3 py-1.5 text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
//             >
//               Previous
//             </button>

//             <span className="text-slate-500 dark:text-slate-400">
//               {pageData.totalPages ? page + 1 : 0} / {pageData.totalPages}
//             </span>

//             <button
//               type="button"
//               disabled={page + 1 >= pageData.totalPages || loading}
//               onClick={() => setPage((current) => current + 1)}
//               className="rounded-lg border border-slate-300 px-3 py-1.5 text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
//             >
//               Next
//             </button>
//           </div>
//         </footer>
//       </section>

//       {/* Create Admin Modal */}
//       {createOpen && (
//         <div
//           role="dialog"
//           aria-modal="true"
//           aria-labelledby="create-admin-title"
//           className="fixed inset-0 z-50 grid place-items-center bg-slate-950/50 p-4 backdrop-blur-sm"
//         >
//           <form
//             onSubmit={submitCreate}
//             className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
//           >
//             <div className="flex items-center justify-between">
//               <h2
//                 id="create-admin-title"
//                 className="text-lg font-bold text-slate-900 dark:text-white"
//               >
//                 Create Admin
//               </h2>

//               <button
//                 type="button"
//                 onClick={() => setCreateOpen(false)}
//                 aria-label="Close"
//                 className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             {error && (
//               <p
//                 role="alert"
//                 className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-300"
//               >
//                 {error}
//               </p>
//             )}

//             <label className="mt-5 block text-sm font-medium text-slate-700 dark:text-slate-200">
//               Username

//               <input
//                 autoFocus
//                 required
//                 value={username}
//                 onChange={(event) => setUsername(event.target.value)}
//                 autoComplete="off"
//                 className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none transition focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] dark:border-slate-700 dark:bg-slate-950 dark:text-white"
//               />
//             </label>

//             <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
//               A temporary password is generated by the backend and shown once after creation.
//             </p>

//             <div className="mt-5 flex gap-3">
//               <button
//                 type="button"
//                 onClick={() => setCreateOpen(false)}
//                 className="flex-1 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
//               >
//                 Cancel
//               </button>

//               <button
//                 type="submit"
//                 disabled={submitting}
//                 className="flex-1 rounded-lg bg-[var(--primary-color)] px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
//               >
//                 {submitting ? 'Creating...' : 'Create Admin'}
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       {/* Confirmation Modal */}
//       {confirmation && (
//         <div
//           role="dialog"
//           aria-modal="true"
//           aria-labelledby="confirmation-title"
//           className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/50 p-4 backdrop-blur-sm"
//         >
//           <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
//             <h2
//               id="confirmation-title"
//               className="font-bold text-slate-900 dark:text-white"
//             >
//               Confirm action
//             </h2>

//             <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
//               {confirmation.title}
//             </p>

//             <div className="mt-5 flex gap-3">
//               <button
//                 type="button"
//                 onClick={() => setConfirmation(null)}
//                 className="flex-1 rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-slate-700 dark:border-slate-700 dark:text-slate-200"
//               >
//                 Cancel
//               </button>

//               <button
//                 type="button"
//                 onClick={async () => {
//                   try {
//                     await confirmation.action()
//                     setError('')
//                   } catch (caught) {
//                     if (axios.isAxiosError(caught) && caught.response?.status === 409) {
//                       await loadAdmins()
//                     }

//                     setError(
//                       getApiErrorMessage(
//                         caught,
//                         'The admin action could not be completed.',
//                       ),
//                     )
//                   } finally {
//                     setConfirmation(null)
//                   }
//                 }}
//                 className="flex-1 rounded-lg bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-700"
//               >
//                 Confirm
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Admin Details Modal */}
//       {details && (
//         <div
//           role="dialog"
//           aria-modal="true"
//           aria-labelledby="admin-details-title"
//           className="fixed inset-0 z-[65] grid place-items-center bg-slate-950/50 p-4 backdrop-blur-sm"
//         >
//           <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
//             <div className="flex items-center justify-between">
//               <h2
//                 id="admin-details-title"
//                 className="text-lg font-bold text-slate-900 dark:text-white"
//               >
//                 Admin Details
//               </h2>

//               <button
//                 type="button"
//                 onClick={() => setDetails(null)}
//                 aria-label="Close"
//                 className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             <dl className="mt-4 space-y-3 text-sm">
//               <Detail label="Username" value={details.username} />

//               <Detail
//                 label="Status"
//                 value={details.deletedAt ? 'DELETED' : details.status || 'UNKNOWN'}
//               />

//               <Detail
//                 label="Must change password"
//                 value={details.mustChangePassword ? 'Yes' : 'No'}
//               />

//               <Detail
//                 label="TOTP enabled"
//                 value={details.totpEnabled ? 'Yes' : 'No'}
//               />

//               <Detail
//                 label="Created at"
//                 value={new Date(details.createdAt).toLocaleString()}
//               />

//               <Detail
//                 label="Created by"
//                 value={details.createdBy?.username ?? '—'}
//               />

//               <Detail
//                 label="Last login"
//                 value={
//                   details.lastLoginAt
//                     ? new Date(details.lastLoginAt).toLocaleString()
//                     : '—'
//                 }
//               />

//               <Detail
//                 label="Deleted at"
//                 value={details.deletedAt ?? '—'}
//               />
//             </dl>
//           </div>
//         </div>
//       )}

//       {/* Temporary Password Modal */}
//       {(temporaryPassword || successMessage) && (
//         <div
//           role="dialog"
//           aria-modal="true"
//           aria-labelledby="password-success-title"
//           className="fixed inset-0 z-[70] grid place-items-center bg-slate-950/50 p-4 backdrop-blur-sm"
//         >
//           <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-2xl dark:border-slate-700 dark:bg-slate-900">
//             <h2
//               id="password-success-title"
//               className="text-lg font-bold text-slate-900 dark:text-white"
//             >
//               {successMessage}
//             </h2>

//             {temporaryPassword ? (
//               <>
//                 <p className="mt-2 text-sm text-rose-600 dark:text-rose-400">
//                   This password is shown only once. Share it securely with the new admin.
//                 </p>

//                 <div className="mt-4 flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-950">
//                   <code className="min-w-0 flex-1 break-all text-sm font-semibold text-slate-900 dark:text-white">
//                     {temporaryPassword}
//                   </code>

//                   <button
//                     type="button"
//                     onClick={() => void copyTemporaryPassword()}
//                     className="inline-flex items-center gap-1 rounded-md bg-[var(--primary-color)] px-3 py-2 text-xs font-semibold text-white transition hover:opacity-90"
//                   >
//                     {copyMessage === 'Copied successfully' ? (
//                       <Check size={14} />
//                     ) : (
//                       <Copy size={14} />
//                     )}

//                     {copyMessage === 'Copied successfully' ? 'Copied' : 'Copy'}
//                   </button>
//                 </div>

//                 {copyMessage && (
//                   <p
//                     role="status"
//                     className={`mt-2 text-sm ${
//                       copyMessage === 'Copied successfully'
//                         ? 'text-emerald-700 dark:text-emerald-400'
//                         : 'text-rose-600 dark:text-rose-400'
//                     }`}
//                   >
//                     {copyMessage}
//                   </p>
//                 )}
//               </>
//             ) : (
//               <p className="mt-2 text-sm text-amber-700 dark:text-amber-400">
//                 The backend did not include a temporary password in this response.
//               </p>
//             )}

//             <button
//               type="button"
//               onClick={closePasswordPopup}
//               className="mt-5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

// function Detail({ label, value }: { label: string; value: string }) {
//   return (
//     <div className="flex justify-between gap-4 border-b border-slate-100 pb-2 dark:border-slate-800">
//       <dt className="text-slate-500 dark:text-slate-400">{label}</dt>
//       <dd className="text-right font-medium text-slate-900 dark:text-white">
//         {value}
//       </dd>
//     </div>
//   )
// }

import { useEffect, useState, type FormEvent } from 'react'
import axios from 'axios'
import { Check, Copy, MoreVertical, Plus, Search, UserCog, X } from 'lucide-react'

import {
  createAdmin,
  deactivateAdmin,
  deleteAdmin,
  extractTemporaryPassword,
  listAdmins,
  reactivateAdmin,
  resetAdminPassword,
} from '../../services/adminService'

import type { AdminAccount, AdminPage, AdminStatus } from '../../types/admin.types'

import { getApiErrorMessage } from '../../utils/apiError'

const PAGE_SIZE = 20

export default function AdminManagement() {
  const [pageData, setPageData] = useState<AdminPage>({
    items: [],
    page: 0,
    size: PAGE_SIZE,
    totalElements: 0,
    totalPages: 0,
  })

  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<'ALL' | AdminStatus>('ALL')
  const [includeDeleted, setIncludeDeleted] = useState(false)
  const [page, setPage] = useState(0)

  const [createOpen, setCreateOpen] = useState(false)
  const [username, setUsername] = useState('')
  const [actionsUserId, setActionsUserId] = useState<number | string | null>(null)

  const [confirmation, setConfirmation] = useState<{
    title: string
    action: () => Promise<void>
  } | null>(null)

  const [temporaryPassword, setTemporaryPassword] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [copyMessage, setCopyMessage] = useState('')
  const [details, setDetails] = useState<AdminAccount | null>(null)

  async function loadAdmins() {
    setLoading(true)
    setError('')

    try {
      const result = await listAdmins({
        page,
        size: PAGE_SIZE,
        q: query,
        status,
        includeDeleted,
      })

      setPageData(result)
    } catch (caught) {
      setError(getApiErrorMessage(caught, 'Could not load admin accounts.'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadAdmins()
  }, [page, query, status, includeDeleted])

  async function submitCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const normalizedUsername = username.trim().toLowerCase()

    if (!normalizedUsername) {
      setError('Username is required.')
      return
    }

    setSubmitting(true)
    setError('')

    try {
      const response = await createAdmin({
        username: normalizedUsername,
      })

      setTemporaryPassword(extractTemporaryPassword(response))
      setSuccessMessage('Admin created successfully.')
      setUsername('')
      setCreateOpen(false)

      await loadAdmins()
    } catch (caught) {
      if (axios.isAxiosError(caught) && caught.response?.status === 409) {
        await loadAdmins()
      }

      setError(getApiErrorMessage(caught, 'Could not create the admin account.'))
    } finally {
      setSubmitting(false)
    }
  }

  function askDelete(admin: AdminAccount) {
    if (admin.isCurrent) {
      setError('You cannot delete your own admin account.')
      return
    }

    setConfirmation({
      title: `Delete ${admin.username}? The account will be soft-deleted.`,
      action: async () => {
        await deleteAdmin(admin.userId)
        await loadAdmins()
      },
    })
  }

  function askDeactivate(admin: AdminAccount) {
    if (admin.isCurrent) {
      setError('You cannot deactivate your own admin account.')
      return
    }

    setConfirmation({
      title: `Deactivate ${admin.username}?`,
      action: async () => {
        await deactivateAdmin(admin.userId)
        await loadAdmins()
      },
    })
  }

  function askReactivate(admin: AdminAccount) {
    setConfirmation({
      title: `Reactivate ${admin.username}?`,
      action: async () => {
        await reactivateAdmin(admin.userId)
        await loadAdmins()
      },
    })
  }

  function askResetPassword(admin: AdminAccount) {
    setConfirmation({
      title: `Reset the temporary password for ${admin.username}?`,
      action: async () => {
        const response = await resetAdminPassword(admin.userId)

        setTemporaryPassword(extractTemporaryPassword(response))
        setSuccessMessage('Password reset successfully.')

        await loadAdmins()
      },
    })
  }

  async function copyTemporaryPassword() {
    if (!temporaryPassword) return

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(temporaryPassword)
      } else {
        const input = document.createElement('textarea')

        input.value = temporaryPassword
        input.style.position = 'fixed'
        input.style.opacity = '0'

        document.body.appendChild(input)
        input.select()

        const copied = document.execCommand('copy')

        document.body.removeChild(input)

        if (!copied) {
          throw new Error('Clipboard copy was rejected.')
        }
      }

      setCopyMessage('Copied successfully')
    } catch {
      setCopyMessage('Could not copy. Please select and copy the password.')
    }
  }

  function closePasswordPopup() {
    setTemporaryPassword('')
    setSuccessMessage('')
    setCopyMessage('')
  }

  const pageItems = pageData.items

  return (
    <div className="w-full min-w-0 space-y-6 px-5 py-6 sm:px-7 sm:py-7 lg:px-8 lg:py-8">
      {/* PAGE HEADER */}
      <header className="flex flex-col gap-5 border-b border-slate-200 pb-6 dark:border-slate-700 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          {/* SAME ICON STYLE AS SIDEBAR */}
          {/* <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-pink-100 text-pink-600 shadow-sm dark:bg-pink-500/10 dark:text-pink-400">
            <UserCog size={25} strokeWidth={2} />
          </div> */}

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-[var(--primary-color)] shadow-sm">
            <UserCog size={25} strokeWidth={2} />
          </div>

          <div className="min-w-0">
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
              Admin Management
            </h1>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Manage admin accounts and access.
            </p>
          </div>
        </div>

        {/* CREATE ADMIN BUTTON */}
        <button
          type="button"
          onClick={() => {
            setError('')
            setUsername('')
            setCreateOpen(true)
          }}
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[var(--primary-color)] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-95 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
        >
          <Plus size={18} strokeWidth={2.5} />
          Create Admin
        </button>
      </header>

      {/* ADMIN TABLE CONTAINER */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
        {/* SEARCH AND FILTERS */}
        <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:p-5 dark:border-slate-700">
          <label className="relative min-w-0 flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />

            <input
              value={query}
              onChange={(event) => {
                setPage(0)
                setQuery(event.target.value)
              }}
              placeholder="Search username"
              className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[var(--primary-color)] focus:ring-2 focus:ring-pink-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:ring-pink-900/30"
            />
          </label>

          <select
            value={status}
            onChange={(event) => {
              setPage(0)
              setStatus(event.target.value as 'ALL' | AdminStatus)
            }}
            className="min-h-10 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-[var(--primary-color)] dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          >
            <option value="ALL">All statuses</option>
            <option value="ACTIVE">Active</option>
            <option value="DEACTIVATED">Deactivated</option>
          </select>

          <label className="flex min-h-10 cursor-pointer items-center gap-2 whitespace-nowrap text-sm text-slate-600 dark:text-slate-300">
            <input
              type="checkbox"
              checked={includeDeleted}
              onChange={(event) => {
                setPage(0)
                setIncludeDeleted(event.target.checked)
              }}
              className="h-4 w-4 rounded border-slate-300 accent-pink-500"
            />
            Show deleted
          </label>
        </div>

        {/* ERROR MESSAGE */}
        {error && (
          <p
            role="alert"
            className="mx-4 mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-300"
          >
            {error}
          </p>
        )}

        {/* LOADING */}
        {loading ? (
          <div className="flex min-h-64 flex-col items-center justify-center gap-3 p-8 text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-pink-500" />
            <p className="text-sm text-slate-500 dark:text-slate-400">Loading admins...</p>
          </div>
        ) : pageItems.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center p-10 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
              <UserCog className="text-slate-400" size={28} />
            </div>

            <p className="mt-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
              No admin accounts found.
            </p>

            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Try changing your search or filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-950 dark:text-slate-400">
                <tr>
                  <th className="px-5 py-4 font-semibold">Username</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 font-semibold">Password Change</th>
                  <th className="px-5 py-4 font-semibold">TOTP</th>
                  <th className="px-5 py-4 font-semibold">Created</th>
                  <th className="px-5 py-4 font-semibold">Created By</th>
                  <th className="px-5 py-4 font-semibold">Last Login</th>
                  <th className="px-5 py-4 text-right font-semibold">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {pageItems.map((admin) => (
                  <tr
                    key={admin.userId}
                    className="transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-5 py-4 font-semibold text-slate-900 dark:text-white">
                      {admin.username}

                      {admin.isCurrent && (
                        <span className="ml-2 text-xs font-normal text-slate-500">(You)</span>
                      )}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                          admin.deletedAt
                            ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300'
                            : admin.status === 'ACTIVE'
                              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                              : admin.status === 'DEACTIVATED'
                                ? 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                                : 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
                        }`}
                      >
                        {admin.deletedAt ? 'DELETED' : admin.status || 'UNKNOWN'}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-slate-600 dark:text-slate-300">
                      {admin.mustChangePassword ? 'Required' : 'Complete'}
                    </td>

                    <td className="px-5 py-4 text-slate-600 dark:text-slate-300">
                      {admin.totpEnabled ? 'Enabled' : 'Not enabled'}
                    </td>

                    <td className="px-5 py-4 whitespace-nowrap text-slate-600 dark:text-slate-300">
                      {new Date(admin.createdAt).toLocaleString()}
                    </td>

                    <td className="px-5 py-4 text-slate-600 dark:text-slate-300">
                      {admin.createdBy?.username ?? '—'}
                    </td>

                    <td className="px-5 py-4 whitespace-nowrap text-slate-600 dark:text-slate-300">
                      {admin.lastLoginAt ? new Date(admin.lastLoginAt).toLocaleString() : '—'}
                    </td>

                    <td className="relative px-5 py-4 text-right">
                      <button
                        type="button"
                        aria-label={`Actions for ${admin.username}`}
                        aria-expanded={actionsUserId === admin.userId}
                        onClick={() =>
                          setActionsUserId(actionsUserId === admin.userId ? null : admin.userId)
                        }
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:hover:bg-slate-800 dark:hover:text-white"
                      >
                        <MoreVertical size={18} />
                      </button>

                      {actionsUserId === admin.userId && (
                        <div className="absolute right-4 top-12 z-20 w-48 rounded-lg border border-slate-200 bg-white p-1 text-left shadow-xl dark:border-slate-700 dark:bg-slate-900">
                          <button
                            type="button"
                            onClick={() => {
                              setDetails(admin)
                              setActionsUserId(null)
                            }}
                            className="block w-full rounded-md px-3 py-2.5 text-left text-xs text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
                          >
                            View Details
                          </button>

                          {!admin.deletedAt && !admin.isCurrent && (
                            <>
                              <button
                                type="button"
                                onClick={() => {
                                  if (admin.status === 'ACTIVE') {
                                    askDeactivate(admin)
                                  } else {
                                    askReactivate(admin)
                                  }

                                  setActionsUserId(null)
                                }}
                                className="block w-full rounded-md px-3 py-2.5 text-left text-xs text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
                              >
                                {admin.status === 'ACTIVE' ? 'Deactivate' : 'Reactivate'}
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  askResetPassword(admin)
                                  setActionsUserId(null)
                                }}
                                className="block w-full rounded-md px-3 py-2.5 text-left text-xs text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
                              >
                                Reset Password
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  askDelete(admin)
                                  setActionsUserId(null)
                                }}
                                className="block w-full rounded-md px-3 py-2.5 text-left text-xs text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                              >
                                Delete
                              </button>
                            </>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* PAGINATION */}
        <footer className="flex flex-col gap-3 border-t border-slate-200 px-4 py-4 dark:border-slate-700 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <span className="text-sm text-slate-500 dark:text-slate-400">
            {pageData.totalElements} admin
            {pageData.totalElements === 1 ? '' : 's'}
          </span>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <button
              type="button"
              disabled={page <= 0 || loading}
              onClick={() => setPage((current) => Math.max(0, current - 1))}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Previous
            </button>

            <span className="min-w-12 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
              {pageData.totalPages ? page + 1 : 0} / {pageData.totalPages}
            </span>

            <button
              type="button"
              disabled={page + 1 >= pageData.totalPages || loading}
              onClick={() => setPage((current) => current + 1)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Next
            </button>
          </div>
        </footer>
      </section>

      {/* CREATE ADMIN MODAL */}
      {createOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="create-admin-title"
          className="fixed inset-0 z-50 grid place-items-center bg-slate-950/50 p-4 backdrop-blur-sm"
        >
          <form
            onSubmit={submitCreate}
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2
                  id="create-admin-title"
                  className="text-lg font-bold text-slate-900 dark:text-white"
                >
                  Create Admin
                </h2>

                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Add a new administrator account.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                aria-label="Close"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X size={20} />
              </button>
            </div>

            {error && (
              <p
                role="alert"
                className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-300"
              >
                {error}
              </p>
            )}

            <label className="mt-5 block text-sm font-medium text-slate-700 dark:text-slate-200">
              Username
              <input
                autoFocus
                required
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                autoComplete="off"
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-[var(--primary-color)] focus:ring-2 focus:ring-pink-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </label>

            <p className="mt-3 text-xs leading-5 text-slate-500 dark:text-slate-400">
              A temporary password is generated by the backend and shown once after creation.
            </p>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                className="flex-1 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={submitting}
                className="flex-1 rounded-lg bg-[var(--primary-color)] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? 'Creating...' : 'Create Admin'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* CONFIRMATION MODAL */}
      {confirmation && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirmation-title"
          className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/50 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
            <h2 id="confirmation-title" className="font-bold text-slate-900 dark:text-white">
              Confirm action
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {confirmation.title}
            </p>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setConfirmation(null)}
                className="flex-1 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={async () => {
                  try {
                    await confirmation.action()
                    setError('')
                  } catch (caught) {
                    if (axios.isAxiosError(caught) && caught.response?.status === 409) {
                      await loadAdmins()
                    }

                    setError(getApiErrorMessage(caught, 'The admin action could not be completed.'))
                  } finally {
                    setConfirmation(null)
                  }
                }}
                className="flex-1 rounded-lg bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-700"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADMIN DETAILS MODAL */}
      {details && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-details-title"
          className="fixed inset-0 z-[65] grid place-items-center bg-slate-950/50 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <div>
                <h2
                  id="admin-details-title"
                  className="text-lg font-bold text-slate-900 dark:text-white"
                >
                  Admin Details
                </h2>

                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Account information and security settings.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setDetails(null)}
                aria-label="Close"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X size={20} />
              </button>
            </div>

            <dl className="mt-5 space-y-3 text-sm">
              <Detail label="Username" value={details.username} />

              <Detail
                label="Status"
                value={details.deletedAt ? 'DELETED' : details.status || 'UNKNOWN'}
              />

              <Detail
                label="Must change password"
                value={details.mustChangePassword ? 'Yes' : 'No'}
              />

              <Detail label="TOTP enabled" value={details.totpEnabled ? 'Yes' : 'No'} />

              <Detail label="Created at" value={new Date(details.createdAt).toLocaleString()} />

              <Detail label="Created by" value={details.createdBy?.username ?? '—'} />

              <Detail
                label="Last login"
                value={details.lastLoginAt ? new Date(details.lastLoginAt).toLocaleString() : '—'}
              />

              <Detail label="Deleted at" value={details.deletedAt ?? '—'} />
            </dl>
          </div>
        </div>
      )}

      {/* TEMPORARY PASSWORD MODAL */}
      {(temporaryPassword || successMessage) && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="password-success-title"
          className="fixed inset-0 z-[70] grid place-items-center bg-slate-950/50 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-2xl dark:border-slate-700 dark:bg-slate-900">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400">
              <Check size={27} />
            </div>

            <h2
              id="password-success-title"
              className="mt-4 text-lg font-bold text-slate-900 dark:text-white"
            >
              {successMessage}
            </h2>

            {temporaryPassword ? (
              <>
                <p className="mt-2 text-sm leading-6 text-rose-600 dark:text-rose-400">
                  This password is shown only once. Share it securely with the new admin.
                </p>

                <div className="mt-5 flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-950">
                  <code className="min-w-0 flex-1 break-all text-left text-sm font-semibold text-slate-900 dark:text-white">
                    {temporaryPassword}
                  </code>

                  <button
                    type="button"
                    onClick={() => void copyTemporaryPassword()}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[var(--primary-color)] px-3 py-2 text-xs font-semibold text-white transition hover:brightness-95"
                  >
                    {copyMessage === 'Copied successfully' ? (
                      <Check size={14} />
                    ) : (
                      <Copy size={14} />
                    )}

                    {copyMessage === 'Copied successfully' ? 'Copied' : 'Copy'}
                  </button>
                </div>

                {copyMessage && (
                  <p
                    role="status"
                    className={`mt-2 text-sm ${
                      copyMessage === 'Copied successfully'
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-rose-600'
                    }`}
                  >
                    {copyMessage}
                  </p>
                )}
              </>
            ) : (
              <p className="mt-2 text-sm text-amber-700 dark:text-amber-400">
                The backend did not include a temporary password in this response.
              </p>
            )}

            <button
              type="button"
              onClick={closePasswordPopup}
              className="mt-6 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-slate-100 pb-3 dark:border-slate-800">
      <dt className="text-slate-500 dark:text-slate-400">{label}</dt>

      <dd className="break-words text-right font-medium text-slate-900 dark:text-white">{value}</dd>
    </div>
  )
}
