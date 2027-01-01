// import { useCallback, useEffect, useMemo, useState } from 'react'
// import type { ReactNode } from 'react'
// import { createPortal } from 'react-dom'

// import {
//   Users,
//   Search,
//   Star,
//   ShieldCheck,
//   Eye,
//   UserX,
//   AlertCircle,
//   RefreshCw,
//   X,
//   ChevronDown,
//   Phone,
//   Mail,
//   MapPin,
//   Briefcase,
//   Calendar,
//   Clock,
//   Image as ImageIcon,
//   Loader2,
// } from 'lucide-react'

// import type {
//   AdminHelper,
//   HelperApprovalStatus,
//   HelperStatusFilter,
// } from '../../types/helper.types'

// import {
//   deactivateHelper,
//   fetchHelper,
//   fetchHelpers,
//   getHelperErrorMessage,
// } from '../../services/helperService'

// import { isActiveApprovedHelper, mapHelperSummary } from '../../services/helperMapper'

// import { getAdminDashboard } from '../../services/dashboardService'
// import type { HelperMetrics } from '../../types/dashboard.types'

// /* -------------------------------------------------------------------------- */
// /* Helpers                                                                     */
// /* -------------------------------------------------------------------------- */

// const AVATAR_COLORS = [
//   'bg-blue-500',
//   'bg-violet-500',
//   'bg-emerald-500',
//   'bg-amber-500',
//   'bg-rose-500',
//   'bg-cyan-500',
//   'bg-indigo-500',
//   'bg-teal-500',
// ]

// function getAvatarColor(idOrName: string): string {
//   let hash = 0

//   for (let i = 0; i < idOrName.length; i++) {
//     hash = (hash << 5) - hash + idOrName.charCodeAt(i)
//     hash |= 0
//   }

//   return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length]
// }

// function getInitials(name?: string): string {
//   const safeName = (name || '').trim()
//   if (!safeName) return 'H'

//   const parts = safeName.split(/\s+/)

//   if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()

//   return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
// }

// function isImageUri(keyOrUrl?: string): boolean {
//   if (!keyOrUrl) return false

//   return (
//     keyOrUrl.startsWith('http://') ||
//     keyOrUrl.startsWith('https://') ||
//     keyOrUrl.startsWith('data:image/')
//   )
// }

// function formatDate(dateStr?: string): string {
//   if (!dateStr) return '—'

//   const date = new Date(dateStr)
//   if (Number.isNaN(date.getTime())) return dateStr

//   return date.toLocaleDateString('en-IN', {
//     day: '2-digit',
//     month: 'short',
//     year: 'numeric',
//   })
// }

// function isHelperDeactivated(helper: AdminHelper): boolean {
//   return Boolean(helper.isDeactivated) || helper.accountStatus?.toUpperCase() === 'DEACTIVATED'
// }

// /* -------------------------------------------------------------------------- */
// /* Avatar                                                                      */
// /* -------------------------------------------------------------------------- */

// function HelperAvatar({
//   helper,
//   size = 'md',
// }: {
//   helper: {
//     fullName: string
//     id: string
//     photoObjectKey?: string
//   }
//   size?: 'md' | 'lg'
// }) {
//   const [imgError, setImgError] = useState(false)

//   const sizeClasses = size === 'lg' ? 'h-14 w-14 text-lg' : 'h-10 w-10 text-xs'

//   const fullName = helper.fullName || 'Helper'
//   const avatarSeed = helper.id || fullName

//   if (helper.photoObjectKey && isImageUri(helper.photoObjectKey) && !imgError) {
//     return (
//       <img
//         src={helper.photoObjectKey}
//         alt={fullName}
//         onError={() => setImgError(true)}
//         className={`${sizeClasses} shrink-0 rounded-full object-cover`}
//       />
//     )
//   }

//   return (
//     <div
//       className={`${sizeClasses} ${getAvatarColor(
//         avatarSeed,
//       )} flex shrink-0 items-center justify-center rounded-full font-bold text-white shadow-sm`}
//     >
//       {getInitials(fullName)}
//     </div>
//   )
// }

// /* -------------------------------------------------------------------------- */
// /* Status badge                                                                */
// /* -------------------------------------------------------------------------- */

// function ApprovalStatusBadge({ status }: { status: HelperApprovalStatus }) {
//   const normalized = String(status || '').toUpperCase()

//   let statusClass = 'hm-status-neutral'
//   let label = status || 'Unknown'

//   if (normalized === 'APPROVED') {
//     statusClass = 'hm-status-approved'
//     label = 'Approved'
//   } else if (normalized === 'PENDING' || normalized === 'PENDING_APPROVAL') {
//     statusClass = 'hm-status-pending'
//     label = 'Pending Approval'
//   } else if (normalized === 'REJECTED' || normalized === 'SUSPENDED') {
//     statusClass = 'hm-status-rejected'
//     label = normalized === 'REJECTED' ? 'Rejected' : 'Suspended'
//   } else if (normalized === 'DEACTIVATED') {
//     label = 'Deactivated'
//   }

//   return <span className={`hm-status ${statusClass}`}>{label}</span>
// }

// /* -------------------------------------------------------------------------- */
// /* Modal wrapper                                                               */
// /* -------------------------------------------------------------------------- */

// function ModalBackdrop({ children }: { children: ReactNode }) {
//   if (typeof document === 'undefined') return null

//   return createPortal(<div className="hm-modal-backdrop">{children}</div>, document.body)
// }

// /* -------------------------------------------------------------------------- */
// /* Detail modal                                                                */
// /* -------------------------------------------------------------------------- */

// interface DetailModalProps {
//   helperId: string
//   initialData?: AdminHelper
//   onClose: () => void
// }

// function DetailModal({ helperId, initialData, onClose }: DetailModalProps) {
//   const [helper, setHelper] = useState<AdminHelper | null>(initialData || null)
//   const [loading, setLoading] = useState(!initialData)
//   const [error, setError] = useState<string | null>(null)

//   const loadDetail = useCallback(async () => {
//     setLoading(true)
//     setError(null)

//     try {
//       const data = await fetchHelper(helperId)
//       setHelper(data)
//     } catch (err) {
//       setError(getHelperErrorMessage(err))
//     } finally {
//       setLoading(false)
//     }
//   }, [helperId])

//   useEffect(() => {
//     if (!initialData) void loadDetail()
//   }, [initialData, loadDetail])

//   const categories = helper?.categories ?? []

//   return (
//     <ModalBackdrop>
//       <div
//         className="hm-modal hm-detail-modal"
//         role="dialog"
//         aria-modal="true"
//         aria-labelledby="helper-detail-title"
//       >
//         <div className="hm-modal-header">
//           {helper ? (
//             <div className="flex min-w-0 items-center gap-4">
//               <HelperAvatar helper={helper} size="lg" />

//               <div className="min-w-0">
//                 <h2 id="helper-detail-title" className="truncate text-lg font-bold">
//                   {helper.fullName || '—'}
//                 </h2>

//                 <p className="hm-muted text-sm">ID: {helper.id || '—'}</p>

//                 <div className="mt-2 flex flex-wrap gap-2">
//                   <ApprovalStatusBadge status={helper.approvalStatus} />

//                   {isHelperDeactivated(helper) && (
//                     <span className="hm-status hm-status-neutral">Deactivated</span>
//                   )}
//                 </div>
//               </div>
//             </div>
//           ) : (
//             <div>
//               <h2 id="helper-detail-title" className="text-lg font-bold">
//                 Helper Details
//               </h2>
//               <p className="hm-muted text-sm">ID: {helperId}</p>
//             </div>
//           )}

//           <button
//             type="button"
//             onClick={onClose}
//             aria-label="Close details"
//             className="hm-icon-button"
//           >
//             <X className="h-5 w-5" />
//           </button>
//         </div>

//         <div className="hm-modal-content">
//           {loading && !helper && (
//             <div className="flex flex-col items-center py-14">
//               <Loader2 className="h-8 w-8 animate-spin text-[var(--hm-primary)]" />
//               <p className="hm-muted mt-3 text-sm">Loading helper details…</p>
//             </div>
//           )}

//           {error && (
//             <div className="hm-error-banner">
//               <AlertCircle className="h-5 w-5 shrink-0" />
//               <div>
//                 <p>{error}</p>
//                 <button
//                   type="button"
//                   onClick={() => void loadDetail()}
//                   className="mt-2 text-xs font-semibold underline"
//                 >
//                   Try again
//                 </button>
//               </div>
//             </div>
//           )}

//           {helper && (
//             <div className="space-y-6">
//               <section>
//                 <h3 className="hm-section-heading">Contact information</h3>

//                 <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                   <div className="hm-detail-item">
//                     <Phone />
//                     <span>{helper.phone || '—'}</span>
//                   </div>

//                   <div className="hm-detail-item">
//                     <Mail />
//                     <span className="break-all">{helper.email || '—'}</span>
//                   </div>

//                   <div className="hm-detail-item">
//                     <MapPin />
//                     <span>{helper.city || '—'}</span>
//                   </div>

//                   <div className="hm-detail-item">
//                     <Briefcase />
//                     <span>{helper.experience || '—'}</span>
//                   </div>

//                   <div className="hm-detail-item">
//                     <Calendar />
//                     <span>Joined: {formatDate(helper.createdAt)}</span>
//                   </div>

//                   <div className="hm-detail-item">
//                     <Clock />
//                     <span>Last active: {formatDate(helper.lastActive)}</span>
//                   </div>
//                 </div>
//               </section>

//               <section className="hm-photo-key">
//                 <div className="flex items-center gap-2 font-semibold">
//                   <ImageIcon className="h-4 w-4" />
//                   Photo Object Key
//                 </div>

//                 <p className="mt-2 break-all font-mono text-xs">{helper.photoObjectKey || '—'}</p>
//               </section>

//               <section>
//                 <h3 className="hm-section-heading">Performance overview</h3>

//                 <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
//                   <div className="hm-metric-card">
//                     <p className="hm-muted text-xs">Rating</p>
//                     <div className="mt-2 flex items-center gap-1">
//                       <Star className="hm-star-icon h-4 w-4" />
//                       <span className="font-bold">
//                         {helper.ratingAverage != null
//                           ? Number(helper.ratingAverage).toFixed(1)
//                           : '—'}
//                       </span>
//                     </div>
//                     <p className="hm-muted text-xs">{helper.ratingCount ?? 0} reviews</p>
//                   </div>

//                   <div className="hm-metric-card">
//                     <p className="hm-muted text-xs">Acceptance</p>
//                     <p className="mt-2 font-bold">
//                       {helper.acceptanceRate != null ? `${helper.acceptanceRate}%` : '—'}
//                     </p>
//                     <p className="hm-muted text-xs">Job offers</p>
//                   </div>

//                   <div className="hm-metric-card">
//                     <p className="hm-muted text-xs">Bookings</p>
//                     <p className="mt-2 font-bold">{helper.totalBookings ?? '—'}</p>
//                     <p className="hm-muted text-xs">Fulfilled</p>
//                   </div>

//                   <div className="hm-metric-card">
//                     <p className="hm-muted text-xs">Account</p>
//                     <p className="mt-2 font-bold">
//                       {isHelperDeactivated(helper) ? 'Inactive' : 'Active'}
//                     </p>
//                     <p className="hm-muted text-xs">Account standing</p>
//                   </div>
//                 </div>
//               </section>

//               <section>
//                 <h3 className="hm-section-heading">Service categories</h3>

//                 {categories.length > 0 ? (
//                   <div className="flex flex-wrap gap-2">
//                     {categories.map((category, index) => (
//                       <span key={`${category}-${index}`} className="hm-category-chip">
//                         {category}
//                       </span>
//                     ))}
//                   </div>
//                 ) : (
//                   <p className="hm-muted text-sm">No service categories available.</p>
//                 )}
//               </section>

//               <section>
//                 <h3 className="hm-section-heading">About</h3>
//                 <p className="hm-muted text-sm">{helper.bio || '—'}</p>
//               </section>
//             </div>
//           )}
//         </div>

//         <div className="hm-modal-footer hm-view-footer">
//           <button type="button" onClick={onClose} className="hm-secondary-button">
//             Close
//           </button>
//         </div>
//       </div>
//     </ModalBackdrop>
//   )
// }

// /* -------------------------------------------------------------------------- */
// /* Deactivate modal                                                            */
// /* -------------------------------------------------------------------------- */

// interface DeactivateModalProps {
//   helper: AdminHelper
//   onClose: () => void
//   onSuccess: () => void
// }

// function DeactivateModal({ helper, onClose, onSuccess }: DeactivateModalProps) {
//   const [submitting, setSubmitting] = useState(false)
//   const [error, setError] = useState<string | null>(null)

//   const handleDeactivate = async () => {
//     if (submitting) return

//     setError(null)
//     setSubmitting(true)

//     try {
//       await deactivateHelper(helper.id)
//       onSuccess()
//     } catch (err) {
//       setError(getHelperErrorMessage(err))
//     } finally {
//       setSubmitting(false)
//     }
//   }

//   return (
//     <ModalBackdrop>
//       <div
//         className="hm-modal max-w-md"
//         role="dialog"
//         aria-modal="true"
//         aria-labelledby="deactivate-helper-title"
//       >
//         <div className="hm-modal-content">
//           <div className="flex items-start gap-4">
//             <div className="hm-deactivate-icon">
//               <UserX className="h-5 w-5" />
//             </div>

//             <div className="flex-1">
//               <h3 id="deactivate-helper-title" className="text-base font-bold">
//                 Deactivate Helper Account
//               </h3>

//               <p className="hm-muted mt-2 text-sm">
//                 Are you sure you want to deactivate{' '}
//                 <span className="font-semibold">{helper.fullName}</span> (ID: {helper.id})?
//               </p>

//               <p className="hm-muted mt-2 text-xs leading-5">
//                 This action will soft-deactivate the account, preventing future bookings while
//                 preserving historical bookings, ratings, and KYC records.
//               </p>
//             </div>
//           </div>

//           {error && <div className="hm-error-banner mt-5">{error}</div>}
//         </div>

//         <div className="hm-modal-footer hm-deactivate-footer">
//           <button
//             type="button"
//             onClick={onClose}
//             disabled={submitting}
//             className="hm-secondary-button"
//           >
//             Cancel
//           </button>

//           <button
//             type="button"
//             onClick={() => void handleDeactivate()}
//             disabled={submitting}
//             className="hm-danger-solid-button"
//           >
//             {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
//             Deactivate Account
//           </button>
//         </div>
//       </div>
//     </ModalBackdrop>
//   )
// }

// /* -------------------------------------------------------------------------- */
// /* Sparkline                                                                   */
// /* -------------------------------------------------------------------------- */

// const HELPER_SPARKLINE_PATHS = [
//   'M2 35 C12 34 15 27 24 28 S38 34 47 23 S61 18 70 13 S84 20 94 12 S108 5 118 3',
//   'M2 34 C12 31 16 24 25 27 S38 30 48 19 S63 23 72 13 S85 16 96 9 S108 12 118 2',
//   'M2 36 C13 32 16 29 25 30 S39 20 48 24 S61 18 71 19 S84 7 94 11 S108 9 118 3',
//   'M2 35 C12 33 18 25 27 29 S40 22 49 24 S61 13 71 16 S84 19 94 9 S107 7 118 2',
// ]

// function HelperSparkline({ index, color }: { index: number; color: string }) {
//   const linePath = HELPER_SPARKLINE_PATHS[index % HELPER_SPARKLINE_PATHS.length]

//   const gradientId = `helper-sparkline-${index}`

//   return (
//     <svg
//       className="hm-sparkline"
//       viewBox="0 0 120 42"
//       preserveAspectRatio="none"
//       aria-hidden="true"
//     >
//       <defs>
//         <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
//           <stop offset="0%" stopColor={color} stopOpacity="0.28" />
//           <stop offset="100%" stopColor={color} stopOpacity="0.015" />
//         </linearGradient>
//       </defs>

//       <path d={`${linePath} L118 42 L2 42 Z`} fill={`url(#${gradientId})`} />

//       <path
//         d={linePath}
//         fill="none"
//         stroke={color}
//         strokeWidth="2"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//       />

//       <circle cx="118" cy="3" r="2.5" fill={color} />
//     </svg>
//   )
// }

// /* -------------------------------------------------------------------------- */
// /* Main page                                                                   */
// /* -------------------------------------------------------------------------- */

// export default function HelperManagement() {
//   const [helpers, setHelpers] = useState<AdminHelper[]>([])
//   const [helperMetrics, setHelperMetrics] = useState<HelperMetrics | null>(null)

//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [search, setSearch] = useState('')

//   const [statusFilter, setStatusFilter] = useState<HelperStatusFilter>('ALL')

//   const [sortBy, setSortBy] = useState<'name' | 'rating'>('name')

//   const [detailHelperId, setDetailHelperId] = useState<string | null>(null)
//   const [detailHelperInitial, setDetailHelperInitial] = useState<AdminHelper | undefined>()

//   const [deactivateTarget, setDeactivateTarget] = useState<AdminHelper | null>(null)

//   const loadData = useCallback(async () => {
//     setLoading(true)
//     setError(null)

//     try {
//       const [directory, dashboard] = await Promise.allSettled([fetchHelpers(), getAdminDashboard()])

//       const errors: string[] = []

//       if (directory.status === 'fulfilled') {
//         setHelpers(directory.value)
//       } else {
//         errors.push(getHelperErrorMessage(directory.reason))
//       }

//       if (dashboard.status === 'fulfilled') {
//         setHelperMetrics(dashboard.value.helpers)
//       } else {
//         setHelperMetrics(null)
//         errors.push(`Helper counts are unavailable. ${getHelperErrorMessage(dashboard.reason)}`)
//       }

//       if (errors.length > 0) setError(errors.join(' '))
//     } catch (err) {
//       setError(getHelperErrorMessage(err))
//     } finally {
//       setLoading(false)
//     }
//   }, [])

//   useEffect(() => {
//     void loadData()
//   }, [loadData])

//   /* Statistics */

//   const stats = useMemo(() => {
//     const dashboardStats = mapHelperSummary(helperMetrics)
//     const total = helpers.length || dashboardStats.total

//     const approvedFromDirectory = helpers.filter(
//       (helper) => isActiveApprovedHelper(helper) && !isHelperDeactivated(helper),
//     ).length

//     const deactivatedFromDirectory = helpers.filter(isHelperDeactivated).length

//     const approved = helpers.length ? approvedFromDirectory : dashboardStats.approved

//     const deactivated = helpers.length ? deactivatedFromDirectory : dashboardStats.deactivated

//     const rated = helpers.filter(
//       (helper) => Number(helper.ratingAverage || 0) > 0 || Number(helper.ratingCount || 0) > 0,
//     )

//     const avgRating =
//       rated.length > 0
//         ? rated.reduce((sum, helper) => sum + Number(helper.ratingAverage || 0), 0) / rated.length
//         : 0

//     return { total, approved, deactivated, avgRating }
//   }, [helpers, helperMetrics])

//   /* Search, filter and sorting */

//   const filtered = useMemo(() => {
//     let list = [...helpers]

//     if (search.trim()) {
//       const query = search.toLowerCase().trim()

//       list = list.filter((helper) => {
//         const nameMatch = (helper.fullName || '').toLowerCase().includes(query)

//         const idMatch = (helper.id || '').toLowerCase().includes(query)

//         const phoneMatch = helper.phone ? helper.phone.includes(query) : false

//         const emailMatch = helper.email ? helper.email.toLowerCase().includes(query) : false

//         return nameMatch || idMatch || phoneMatch || emailMatch
//       })
//     }

//     if (statusFilter !== 'ALL') {
//       if (statusFilter === 'DEACTIVATED') {
//         list = list.filter(isHelperDeactivated)
//       } else if (statusFilter === 'APPROVED') {
//         list = list.filter(
//           (helper) => isActiveApprovedHelper(helper) && !isHelperDeactivated(helper),
//         )
//       } else if (statusFilter === 'PENDING') {
//         list = list.filter(
//           (helper) =>
//             ['PENDING', 'PENDING_APPROVAL'].includes(helper.approvalStatus?.toUpperCase() || '') &&
//             !isHelperDeactivated(helper),
//         )
//       } else {
//         list = list.filter(
//           (helper) =>
//             helper.approvalStatus?.toUpperCase() === statusFilter && !isHelperDeactivated(helper),
//         )
//       }
//     }

//     list.sort((a, b) => {
//       if (sortBy === 'rating') {
//         return Number(b.ratingAverage || 0) - Number(a.ratingAverage || 0)
//       }

//       return (a.fullName || '').localeCompare(b.fullName || '')
//     })

//     return list
//   }, [helpers, search, statusFilter, sortBy])

//   /* Status counts */

//   const statusCounts = useMemo(
//     () => ({
//       ALL: stats.total,

//       APPROVED: helpers.filter(
//         (helper) => isActiveApprovedHelper(helper) && !isHelperDeactivated(helper),
//       ).length,

//       PENDING: helpers.filter(
//         (helper) =>
//           ['PENDING', 'PENDING_APPROVAL'].includes(helper.approvalStatus?.toUpperCase() || '') &&
//           !isHelperDeactivated(helper),
//       ).length,

//       DEACTIVATED: stats.deactivated,
//     }),
//     [helpers, stats],
//   )

//   /* Actions */

//   const openDetail = (helper: AdminHelper) => {
//     setDeactivateTarget(null)
//     setDetailHelperInitial(helper)
//     setDetailHelperId(helper.id)
//   }

//   const closeDetail = () => {
//     setDetailHelperId(null)
//     setDetailHelperInitial(undefined)
//   }

//   const openDeactivate = (helper: AdminHelper) => {
//     if (isHelperDeactivated(helper)) return

//     setDetailHelperId(null)
//     setDetailHelperInitial(undefined)
//     setDeactivateTarget(helper)
//   }

//   const handleDeactivateSuccess = () => {
//     setDeactivateTarget(null)
//     void loadData()
//   }

//   const tabs = [
//     { key: 'ALL', label: 'All' },
//     { key: 'APPROVED', label: 'Approved' },
//     { key: 'PENDING', label: 'Pending' },
//     { key: 'DEACTIVATED', label: 'Deactivated' },
//   ] as const

//   return (
//     <div className="helper-management-page">
//       <style>{`
//         :root {
//           --hm-primary: #2563EB;
//           --hm-primary-hover: #1D4ED8;
//           --hm-primary-button-text: #FFFFFF;
//           --hm-primary-soft: #EFF6FF;
//           --hm-focus-ring: rgba(37,99,235,.18);
//           --hm-accent: #F59E0B;
//           --hm-surface: #FFFFFF;
//           --hm-surface-soft: #F8FAFC;
//           --hm-text: #172033;
//           --hm-muted: #64748B;
//           --hm-border: #E2E8F0;
//         }

//         .dark {
//           --hm-primary: #60A5FA;
//           --hm-primary-hover: #3B82F6;
//           --hm-primary-button-text: #0B1729;
//           --hm-primary-soft: #172C4B;
//           --hm-focus-ring: rgba(96,165,250,.2);
//           --hm-accent: #FBBF24;
//           --hm-surface: #172334;
//           --hm-surface-soft: #1E2D40;
//           --hm-text: #F1F5F9;
//           --hm-muted: #A3B2C5;
//           --hm-border: #34445A;
//         }

//         /* Main page spacing:
//            Keeps the content away from the fixed sidebar and viewport edge.
//            Does not create or modify the dashboard navbar. */
//         .helper-management-page {
//           position: relative;
//           display: block;
//           width: 100%;
//           max-width: 100%;
//           min-width: 0;
//           min-height: 100%;
//           box-sizing: border-box;
//           padding: 18px 24px 32px;
//           overflow: visible;
//           color: var(--hm-text);
//         }

//         .helper-management-page *,
//         .helper-management-page *::before,
//         .helper-management-page *::after {
//           box-sizing: border-box;
//         }

//         .helper-management-page > * {
//           min-width: 0;
//         }

//         .hm-muted { color: var(--hm-muted); }

//         /* Header */

//         .hm-page-header {
//           display: flex;
//           width: 100%;
//           min-width: 0;
//           align-items: center;
//           justify-content: space-between;
//           gap: 20px;
//           margin-bottom: 24px;
//         }

//         .hm-page-heading {
//           display: flex;
//           min-width: 0;
//           align-items: center;
//           gap: 16px;
//         }

//         .hm-page-icon {
//           display: inline-flex;
//           width: 54px;
//           height: 54px;
//           min-width: 54px;
//           flex-shrink: 0;
//           align-items: center;
//           justify-content: center;
//           border: 1px solid #DBEAFE;
//           border-radius: 16px;
//           background: #EFF6FF;
//           color: #2563EB;
//           box-shadow: 0 5px 14px rgba(37,99,235,.10);
//         }

//         .dark .hm-page-icon {
//           border-color: #29466F;
//           background: #172C4B;
//           color: #60A5FA;
//         }

//         .hm-page-icon svg {
//           width: 26px;
//           height: 26px;
//         }

//         .hm-page-heading-text {
//           min-width: 0;
//         }

//         .hm-page-heading-text h1 {
//           margin: 0;
//           color: var(--hm-text);
//           font-size: 25px;
//           line-height: 1.25;
//           font-weight: 800;
//           letter-spacing: -.035em;
//         }

//         .hm-page-heading-text p {
//           margin: 6px 0 0;
//           color: var(--hm-muted);
//           font-size: 13px;
//           line-height: 1.5;
//         }

//         /* Cards */

//         .hm-panel,
//         .hm-stat-card {
//           min-width: 0;
//           border: 1px solid var(--hm-border);
//           border-radius: 16px;
//           background: var(--hm-surface);
//           color: var(--hm-text);
//           box-shadow: 0 5px 20px rgba(15,23,42,.035);
//         }

//         .hm-panel {
//           transition: border-color .2s ease, box-shadow .2s ease;
//         }

//         .hm-panel:hover {
//           border-color: color-mix(in srgb, var(--hm-primary) 24%, var(--hm-border));
//           box-shadow: 0 9px 24px rgba(15,23,42,.065);
//         }

//         .dark .hm-panel,
//         .dark .hm-stat-card {
//           box-shadow: 0 3px 14px rgba(0,0,0,.12);
//         }

//         .hm-stat-card {
//           position: relative;
//           min-height: 132px;
//           overflow: hidden;
//           padding: 18px;
//           transition: border-color .2s ease, transform .2s ease, box-shadow .2s ease;
//         }

//         .hm-stat-card:hover {
//           transform: translateY(-3px);
//           border-color: color-mix(in srgb, var(--hm-primary) 34%, var(--hm-border));
//           box-shadow: 0 12px 28px rgba(15,23,42,.075);
//         }

//         .hm-stat-icon {
//           display: flex;
//           width: 40px;
//           height: 40px;
//           align-items: center;
//           justify-content: center;
//           border-radius: 12px;
//           background: var(--hm-primary-soft);
//           color: var(--hm-primary);
//         }

//         .hm-stat-value {
//           margin-top: 12px;
//           color: var(--hm-text);
//           font-size: 28px;
//           line-height: 1.1;
//           font-weight: 750;
//           letter-spacing: -.04em;
//         }

//         .hm-stat-label {
//           color: var(--hm-muted);
//           font-size: 12px;
//           font-weight: 600;
//         }

//         .hm-stat-caption {
//           margin-top: 4px;
//           color: var(--hm-muted);
//           font-size: 11px;
//         }

//         .hm-sparkline-wrap {
//           width: 46%;
//           min-width: 60px;
//           max-width: 136px;
//           height: 42px;
//           overflow: hidden;
//         }

//         .hm-sparkline {
//           display: block;
//           width: 100%;
//           height: 100%;
//         }

//         .hm-star-icon {
//           fill: var(--hm-accent);
//           color: var(--hm-accent);
//         }

//         .hm-chip-green { background: #E8F7EF; color: #168653; }
//         .hm-chip-amber { background: #FFF5DD; color: #A66F0B; }
//         .hm-chip-red { background: #FDECEC; color: #D64545; }

//         .dark .hm-chip-green { background: #17392D; color: #68D6A0; }
//         .dark .hm-chip-amber { background: #3B3020; color: #F2C46D; }
//         .dark .hm-chip-red { background: #432323; color: #FF8585; }

//         /* Search and sorting */

//         .hm-filter-input,
//         .hm-filter-select {
//           width: 100%;
//           min-height: 44px;
//           border: 1px solid var(--hm-border);
//           border-radius: 11px;
//           background: var(--hm-surface);
//           color: var(--hm-text);
//           font-size: 13px;
//           outline: none;
//           transition: border-color .2s ease, box-shadow .2s ease;
//         }

//         .hm-filter-input {
//           padding: 10px 40px;
//         }

//         .hm-filter-select {
//           appearance: none;
//           min-width: 210px;
//           padding: 10px 38px 10px 13px;
//           cursor: pointer;
//         }

//         .hm-filter-input::placeholder {
//           color: var(--hm-muted);
//           opacity: .85;
//         }

//         .hm-filter-select option {
//           background: var(--hm-surface);
//           color: var(--hm-text);
//         }

//         .hm-filter-input:hover,
//         .hm-filter-select:hover {
//           border-color: var(--hm-primary);
//         }

//         .hm-filter-input:focus,
//         .hm-filter-select:focus,
//         .hm-form-input:focus {
//           border-color: var(--hm-primary);
//           box-shadow: 0 0 0 3px var(--hm-focus-ring);
//         }

//         /* Buttons */

//         .hm-primary-button,
//         .hm-secondary-button,
//         .hm-danger-button,
//         .hm-danger-solid-button,
//         .hm-refresh-button {
//           display: inline-flex;
//           min-height: 38px;
//           align-items: center;
//           justify-content: center;
//           gap: 8px;
//           border-radius: 11px;
//           padding: 9px 14px;
//           font-size: 12px;
//           font-weight: 700;
//           cursor: pointer;
//           pointer-events: auto;
//           transition: background .18s ease, transform .18s ease, filter .18s ease;
//         }

//         .hm-primary-button,
//         .hm-refresh-button {
//           border: 1px solid var(--hm-primary);
//           background: var(--hm-primary);
//           color: var(--hm-primary-button-text);
//         }

//         .hm-refresh-button {
//           min-width: 112px;
//           min-height: 42px;
//           flex: 0 0 auto;
//           gap: 9px;
//           padding: 10px 18px;
//           border-radius: 12px;
//           font-size: 13px;
//           font-weight: 750;
//           white-space: nowrap;
//           box-shadow: 0 3px 8px rgba(37,99,235,.16);
//         }

//         .hm-primary-button:hover:not(:disabled),
//         .hm-refresh-button:hover:not(:disabled) {
//           background: var(--hm-primary-hover);
//           border-color: var(--hm-primary-hover);
//           filter: brightness(1.04);
//           transform: translateY(-1px);
//         }

//         .hm-secondary-button {
//           border: 1px solid var(--hm-border);
//           background: var(--hm-surface);
//           color: var(--hm-text);
//         }

//         .hm-secondary-button:hover:not(:disabled) {
//           border-color: var(--hm-primary);
//           background: var(--hm-primary-soft);
//           color: var(--hm-primary);
//         }

//         .hm-danger-button {
//           border: 1px solid #FECDD3;
//           background: transparent;
//           color: #E11D48;
//         }

//         .hm-danger-button:hover:not(:disabled) {
//           background: #FFF1F2;
//         }

//         .dark .hm-danger-button:hover:not(:disabled) {
//           background: #432323;
//         }

//         .hm-danger-solid-button {
//           border: 1px solid #E11D48;
//           background: #E11D48;
//           color: #FFFFFF;
//         }

//         .hm-danger-solid-button:hover:not(:disabled) {
//           background: #BE123C;
//         }

//         .hm-icon-button {
//           display: inline-flex;
//           width: 36px;
//           height: 36px;
//           flex-shrink: 0;
//           align-items: center;
//           justify-content: center;
//           border-radius: 10px;
//           color: var(--hm-muted);
//           cursor: pointer;
//           pointer-events: auto;
//         }

//         .hm-icon-button:hover {
//           background: var(--hm-primary-soft);
//           color: var(--hm-primary);
//         }

//         .hm-deactivate-icon {
//           display: flex;
//           width: 42px;
//           height: 42px;
//           flex-shrink: 0;
//           align-items: center;
//           justify-content: center;
//           border-radius: 13px;
//           background: #FDECEC;
//           color: #D64545;
//         }

//         .dark .hm-deactivate-icon {
//           background: #432323;
//           color: #FF8585;
//         }

//         /* Status */

//         .hm-status {
//           display: inline-flex;
//           width: fit-content;
//           align-items: center;
//           border: 1px solid transparent;
//           border-radius: 999px;
//           padding: 4px 9px;
//           font-size: 10px;
//           font-weight: 750;
//           line-height: 1.2;
//           white-space: nowrap;
//         }

//         .hm-status-approved {
//           border-color: #A7F3D0;
//           background: #ECFDF5;
//           color: #047857;
//         }

//         .hm-status-pending {
//           border-color: #FDE68A;
//           background: #FFFBEB;
//           color: #B45309;
//         }

//         .hm-status-rejected {
//           border-color: #FECDD3;
//           background: #FFF1F2;
//           color: #BE123C;
//         }

//         .hm-status-neutral {
//           border-color: var(--hm-border);
//           background: var(--hm-surface-soft);
//           color: var(--hm-muted);
//         }

//         .dark .hm-status-approved {
//           border-color: #236B4B;
//           background: #17392D;
//           color: #68D6A0;
//         }

//         .dark .hm-status-pending {
//           border-color: #80602A;
//           background: #3B3020;
//           color: #F2C46D;
//         }

//         .dark .hm-status-rejected {
//           border-color: #883A48;
//           background: #432323;
//           color: #FF8585;
//         }

//         /* Categories and errors */

//         .hm-category-chip {
//           display: inline-flex;
//           align-items: center;
//           border: 1px solid color-mix(in srgb, var(--hm-primary) 24%, transparent);
//           border-radius: 999px;
//           padding: 4px 10px;
//           background: var(--hm-primary-soft);
//           color: var(--hm-primary);
//           font-size: 11px;
//           font-weight: 650;
//         }

//         .hm-error-banner {
//           display: flex;
//           align-items: flex-start;
//           gap: 10px;
//           border: 1px solid #FECDD3;
//           border-radius: 12px;
//           padding: 12px;
//           background: #FFF1F2;
//           color: #BE123C;
//           font-size: 12px;
//         }

//         .dark .hm-error-banner {
//           border-color: #881337;
//           background: rgba(136,19,55,.22);
//           color: #FDA4AF;
//         }

//         /* Modal and modal scrolling */

//         .hm-modal-backdrop {
//           position: fixed;
//           z-index: 999999;
//           inset: 0;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           overflow-x: hidden;
//           overflow-y: auto;
//           padding: 16px;
//           background: rgba(12,10,25,.68);
//           backdrop-filter: blur(8px);
//           overscroll-behavior: contain;
//         }

//         .hm-modal {
//           display: flex;
//           width: 100%;
//           max-width: 560px;
//           max-height: calc(100dvh - 32px);
//           min-height: 0;
//           flex: 0 1 auto;
//           flex-direction: column;
//           margin: auto;
//           overflow: hidden;
//           border: 1px solid var(--hm-border);
//           border-radius: 20px;
//           background: var(--hm-surface);
//           color: var(--hm-text);
//           box-shadow: 0 24px 70px rgba(0,0,0,.3);
//         }

//         .hm-detail-modal {
//           max-width: 680px;
//         }

//         .hm-modal-header {
//           display: flex;
//           flex-shrink: 0;
//           align-items: flex-start;
//           justify-content: space-between;
//           gap: 16px;
//           padding: 20px 24px;
//           border-bottom: 1px solid var(--hm-border);
//           background: var(--hm-surface);
//         }

//         .hm-modal-content {
//           flex: 1 1 auto;
//           min-height: 0;
//           overflow-x: hidden;
//           overflow-y: auto;
//           overscroll-behavior: contain;
//           -webkit-overflow-scrolling: touch;
//           padding: 24px;
//           background: var(--hm-surface);
//           color: var(--hm-text);
//         }

//         .hm-modal-footer {
//           display: flex;
//           flex-shrink: 0;
//           align-items: center;
//           justify-content: flex-end;
//           gap: 12px;
//           padding: 16px 24px;
//           border-top: 1px solid var(--hm-border);
//           background: var(--hm-surface-soft);
//         }

//         .hm-view-footer,
//         .hm-deactivate-footer {
//           justify-content: flex-end;
//         }

//         .hm-section-heading {
//           margin-bottom: 12px;
//           color: var(--hm-muted);
//           font-size: 11px;
//           font-weight: 800;
//           letter-spacing: .1em;
//           text-transform: uppercase;
//         }

//         .hm-detail-item {
//           display: flex;
//           min-width: 0;
//           align-items: center;
//           gap: 10px;
//           color: var(--hm-text);
//           font-size: 13px;
//         }

//         .hm-detail-item svg {
//           width: 16px;
//           height: 16px;
//           flex-shrink: 0;
//           color: var(--hm-primary);
//         }

//         .hm-photo-key,
//         .hm-metric-card {
//           padding: 14px;
//           border: 1px solid var(--hm-border);
//           border-radius: 13px;
//           background: var(--hm-surface-soft);
//           color: var(--hm-text);
//         }

//         /* Table */

//         .hm-table-wrap {
//           position: relative;
//           width: 100%;
//           max-width: 100%;
//           overflow-x: auto;
//           overflow-y: hidden;
//           -webkit-overflow-scrolling: touch;
//           overscroll-behavior-x: contain;
//         }

//         .hm-table {
//           width: 100%;
//           min-width: 900px;
//           border-collapse: separate;
//           border-spacing: 0;
//           color: var(--hm-text);
//         }

//         .hm-table thead {
//           background: var(--hm-surface-soft);
//         }

//         .hm-table th {
//           padding: 13px 18px;
//           border-bottom: 1px solid var(--hm-border);
//           background: var(--hm-surface-soft);
//           color: var(--hm-muted);
//           text-align: left;
//           font-size: 10px;
//           font-weight: 800;
//           letter-spacing: .08em;
//           text-transform: uppercase;
//           white-space: nowrap;
//         }

//         .hm-table td {
//           padding: 15px 18px;
//           border-bottom: 1px solid var(--hm-border);
//           vertical-align: middle;
//         }

//         .hm-table tbody tr {
//           background: var(--hm-surface);
//           transition: background .18s ease;
//         }

//         .hm-table tbody tr:hover {
//           background: color-mix(in srgb, var(--hm-primary) 5%, var(--hm-surface));
//         }

//         .hm-table tbody tr:last-child td {
//           border-bottom: 0;
//         }

//         .hm-table tbody tr:focus-visible {
//           outline: 2px solid var(--hm-primary);
//           outline-offset: -2px;
//         }

//         /* Filter tabs */

//         .hm-tab {
//           display: inline-flex;
//           align-items: center;
//           gap: 7px;
//           border-radius: 10px;
//           padding: 8px 12px;
//           color: var(--hm-muted);
//           font-size: 12px;
//           font-weight: 700;
//           transition: background .18s ease, color .18s ease;
//           cursor: pointer;
//         }

//         .hm-tab:hover {
//           background: var(--hm-primary-soft);
//           color: var(--hm-primary);
//         }

//         .hm-tab-active,
//         .hm-tab-active:hover {
//           background: var(--hm-primary);
//           color: #FFFFFF;
//         }

//         .hm-tab-count {
//           border-radius: 999px;
//           padding: 2px 7px;
//           background: var(--hm-surface-soft);
//           color: var(--hm-muted);
//           font-size: 10px;
//           font-weight: 800;
//         }

//         .hm-tab-active .hm-tab-count {
//           background: rgba(255,255,255,.22);
//           color: inherit;
//         }

//         /* Row actions */

//         .hm-action-cell {
//           position: relative;
//           z-index: 2;
//           pointer-events: auto;
//         }

//         .hm-action-group {
//           position: relative;
//           z-index: 3;
//           display: flex;
//           align-items: center;
//           justify-content: flex-end;
//           gap: 7px;
//           pointer-events: auto;
//         }

//         .hm-action-button {
//           position: relative;
//           z-index: 4;
//           display: inline-flex;
//           width: 36px;
//           height: 36px;
//           flex: 0 0 36px;
//           align-items: center;
//           justify-content: center;
//           border: 1px solid transparent;
//           border-radius: 9px;
//           background: transparent;
//           color: var(--hm-primary);
//           cursor: pointer;
//           pointer-events: auto;
//           touch-action: manipulation;
//           transition: background .18s ease, color .18s ease;
//         }

//         .hm-action-button:hover {
//           border-color: color-mix(in srgb, var(--hm-primary) 20%, transparent);
//           background: var(--hm-primary-soft);
//         }

//         .hm-action-danger {
//           color: #E11D48;
//         }

//         .hm-action-danger:hover {
//           background: rgba(225,29,72,.12);
//         }

//         .helper-management-page button:focus-visible,
//         .hm-modal-backdrop button:focus-visible {
//           outline: 2px solid var(--hm-primary);
//           outline-offset: 2px;
//         }

//         .helper-management-page button:disabled,
//         .hm-modal-backdrop button:disabled {
//           cursor: not-allowed;
//           opacity: .55;
//         }

//         /* Responsive layout */

//         @media (max-width: 1024px) {
//           .helper-management-page {
//             padding-right: 20px;
//             padding-left: 20px;
//           }
//         }

//         @media (max-width: 640px) {
//           .helper-management-page {
//             padding: 14px 14px 24px;
//           }

//           .hm-page-header {
//             align-items: flex-start;
//             flex-wrap: wrap;
//             gap: 14px;
//             margin-bottom: 20px;
//           }

//           .hm-page-heading {
//             gap: 12px;
//           }

//           .hm-page-icon {
//             width: 46px;
//             height: 46px;
//             min-width: 46px;
//             border-radius: 13px;
//           }

//           .hm-page-heading-text h1 {
//             font-size: 21px;
//           }

//           .hm-page-heading-text p {
//             font-size: 12px;
//           }

//           .hm-refresh-button {
//             margin-left: auto;
//           }

//           .hm-filter-select {
//             min-width: 0;
//             width: 100%;
//           }

//           .hm-modal-backdrop {
//             align-items: flex-start;
//             padding: 10px;
//           }

//           .hm-modal {
//             max-height: calc(100dvh - 20px);
//             margin-top: auto;
//             margin-bottom: auto;
//             border-radius: 16px;
//           }

//           .hm-modal-header,
//           .hm-modal-content {
//             padding: 16px;
//           }

//           .hm-modal-footer {
//             padding: 14px 16px;
//           }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .helper-management-page *,
//           .hm-modal-backdrop * {
//             animation-duration: .01ms !important;
//             animation-iteration-count: 1 !important;
//             transition-duration: .01ms !important;
//           }
//         }
//       `}</style>

//       {/* Page heading */}
//       <div className="hm-page-header">
//         <div className="hm-page-heading">
//           <div className="hm-page-icon">
//             <Users />
//           </div>

//           <div className="hm-page-heading-text">
//             <h1>Helper Management</h1>
//             <p>Manage, monitor, and moderate all registered service helpers.</p>
//           </div>
//         </div>

//         <button
//           type="button"
//           onClick={() => void loadData()}
//           disabled={loading}
//           className="hm-refresh-button"
//           style={{
//             backgroundColor: 'var(--hm-primary)',
//             color: 'var(--hm-primary-button-text, #FFFFFF)',
//             border: '1px solid var(--hm-primary)',
//             opacity: loading ? 0.7 : 1,
//             cursor: loading ? 'wait' : 'pointer',
//             pointerEvents: 'auto',
//           }}
//         >
//           <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
//           {loading ? 'Refreshing…' : 'Refresh'}
//         </button>
//       </div>

//       {/* Statistics */}
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
//         <div className="hm-stat-card">
//           <div className="flex items-center justify-between gap-2">
//             <p className="hm-stat-label">Total Helpers</p>
//             <div className="hm-stat-icon">
//               <Users className="h-5 w-5" />
//             </div>
//           </div>

//           <div className="mt-2 flex min-h-[54px] items-end justify-between gap-2">
//             <div>
//               <p className="hm-stat-value">{stats.total}</p>
//               <p className="hm-stat-caption">Registered on platform</p>
//             </div>
//             <div className="hm-sparkline-wrap">
//               <HelperSparkline index={0} color="var(--hm-primary)" />
//             </div>
//           </div>
//         </div>

//         <div className="hm-stat-card">
//           <div className="flex items-center justify-between gap-2">
//             <p className="hm-stat-label">Approved</p>
//             <div className="hm-stat-icon hm-chip-green">
//               <ShieldCheck className="h-5 w-5" />
//             </div>
//           </div>

//           <div className="mt-2 flex min-h-[54px] items-end justify-between gap-2">
//             <div>
//               <p className="hm-stat-value">{stats.approved}</p>
//               <p className="hm-stat-caption">Active approved helpers</p>
//             </div>
//             <div className="hm-sparkline-wrap">
//               <HelperSparkline index={1} color="#10B981" />
//             </div>
//           </div>
//         </div>

//         <div className="hm-stat-card">
//           <div className="flex items-center justify-between gap-2">
//             <p className="hm-stat-label">Average Rating</p>
//             <div className="hm-stat-icon hm-chip-amber">
//               <Star className="hm-star-icon h-5 w-5" />
//             </div>
//           </div>

//           <div className="mt-2 flex min-h-[54px] items-end justify-between gap-2">
//             <div>
//               <p className="hm-stat-value">
//                 {stats.avgRating > 0 ? stats.avgRating.toFixed(1) : '—'}
//               </p>
//               <p className="hm-stat-caption">Across rated helpers</p>
//             </div>
//             <div className="hm-sparkline-wrap">
//               <HelperSparkline index={2} color="var(--hm-accent)" />
//             </div>
//           </div>
//         </div>

//         <div className="hm-stat-card">
//           <div className="flex items-center justify-between gap-2">
//             <p className="hm-stat-label">Deactivated</p>
//             <div className="hm-stat-icon hm-chip-red">
//               <UserX className="h-5 w-5" />
//             </div>
//           </div>

//           <div className="mt-2 flex min-h-[54px] items-end justify-between gap-2">
//             <div>
//               <p className="hm-stat-value">{stats.deactivated}</p>
//               <p className="hm-stat-caption">Soft-deactivated accounts</p>
//             </div>
//             <div className="hm-sparkline-wrap">
//               <HelperSparkline index={3} color="#E63946" />
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Search, sort and filters */}
//       <div className="hm-panel p-4">
//         <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//           <div className="relative w-full sm:max-w-md">
//             <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--hm-muted)]" />

//             <input
//               type="search"
//               placeholder="Search by name, ID, phone, email…"
//               value={search}
//               onChange={(event) => setSearch(event.target.value)}
//               className="hm-filter-input"
//             />

//             {search && (
//               <button
//                 type="button"
//                 onClick={() => setSearch('')}
//                 aria-label="Clear search"
//                 className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[var(--hm-muted)] hover:text-[var(--hm-primary)]"
//               >
//                 <X className="h-3.5 w-3.5" />
//               </button>
//             )}
//           </div>

//           <div className="relative w-full sm:w-auto sm:min-w-[210px]">
//             <select
//               value={sortBy}
//               onChange={(event) => setSortBy(event.target.value as 'name' | 'rating')}
//               className="hm-filter-select"
//               aria-label="Sort helpers"
//             >
//               <option value="name">Sort: Name (A-Z)</option>
//               <option value="rating">Sort: Rating (High to Low)</option>
//             </select>

//             <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--hm-muted)]" />
//           </div>
//         </div>

//         <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--hm-border)] pt-4">
//           {tabs.map((tab) => {
//             const isActive = statusFilter === tab.key

//             return (
//               <button
//                 key={tab.key}
//                 type="button"
//                 onClick={() => setStatusFilter(tab.key)}
//                 className={`hm-tab ${isActive ? 'hm-tab-active' : ''}`}
//               >
//                 {tab.label}
//                 <span className="hm-tab-count">{statusCounts[tab.key]}</span>
//               </button>
//             )
//           })}
//         </div>
//       </div>

//       {/* Error banner */}
//       {error && (
//         <div className="hm-error-banner">
//           <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />

//           <div className="flex-1">
//             <p className="font-semibold">{error}</p>

//             <button
//               type="button"
//               onClick={() => void loadData()}
//               className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold hover:underline"
//             >
//               <RefreshCw className="h-3.5 w-3.5" />
//               Retry loading helpers
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Helpers table */}
//       <div className="hm-panel min-w-0 overflow-hidden">
//         <div className="hm-table-wrap">
//           <table className="hm-table">
//             <thead>
//               <tr>
//                 <th>Helper</th>
//                 <th>Contact</th>
//                 <th>Categories</th>
//                 <th>Rating</th>
//                 <th>Acceptance</th>
//                 <th>Bookings</th>
//                 <th>Status</th>
//                 <th className="text-right">Actions</th>
//               </tr>
//             </thead>

//             <tbody>
//               {loading && helpers.length === 0 ? (
//                 <tr>
//                   <td colSpan={8}>
//                     <div className="flex flex-col items-center justify-center gap-3 py-14 text-center">
//                       <Loader2 className="h-7 w-7 animate-spin text-[var(--hm-primary)]" />
//                       <span className="hm-muted text-sm">Loading helper directory…</span>
//                     </div>
//                   </td>
//                 </tr>
//               ) : filtered.length === 0 ? (
//                 <tr>
//                   <td colSpan={8}>
//                     <div className="flex flex-col items-center justify-center py-14 text-center">
//                       <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--hm-primary-soft)] text-[var(--hm-primary)]">
//                         <Users className="h-6 w-6" />
//                       </div>

//                       <p className="text-sm font-semibold">No helpers found</p>

//                       <p className="hm-muted mt-1 text-xs">
//                         Try changing your search or selected status filter.
//                       </p>

//                       {(search || statusFilter !== 'ALL') && (
//                         <button
//                           type="button"
//                           onClick={() => {
//                             setSearch('')
//                             setStatusFilter('ALL')
//                           }}
//                           className="mt-3 text-xs font-bold text-[var(--hm-primary)] hover:underline"
//                         >
//                           Clear filters
//                         </button>
//                       )}
//                     </div>
//                   </td>
//                 </tr>
//               ) : (
//                 filtered.map((helper) => {
//                   const categories = helper.categories ?? []

//                   return (
//                     <tr
//                       key={helper.id}
//                       onClick={() => openDetail(helper)}
//                       onKeyDown={(event) => {
//                         if (
//                           event.target === event.currentTarget &&
//                           (event.key === 'Enter' || event.key === ' ')
//                         ) {
//                           event.preventDefault()
//                           openDetail(helper)
//                         }
//                       }}
//                       tabIndex={0}
//                       aria-label={`View details for ${helper.fullName || 'helper'}`}
//                       className="cursor-pointer"
//                     >
//                       <td>
//                         <div className="flex items-center gap-3">
//                           <HelperAvatar helper={helper} />
//                           <div className="min-w-0">
//                             <p className="truncate text-sm font-bold">{helper.fullName || '—'}</p>
//                             <p className="hm-muted mt-0.5 text-xs">
//                               ID: {helper.id || '—'}
//                               {helper.city ? ` · ${helper.city}` : ''}
//                             </p>
//                           </div>
//                         </div>
//                       </td>

//                       <td>
//                         <div className="max-w-[180px]">
//                           <p className="truncate text-sm">{helper.phone || '—'}</p>
//                           {helper.email && (
//                             <p className="hm-muted mt-0.5 truncate text-xs">{helper.email}</p>
//                           )}
//                         </div>
//                       </td>

//                       <td>
//                         {categories.length > 0 ? (
//                           <div className="flex max-w-[180px] flex-wrap gap-1.5">
//                             {categories.slice(0, 2).map((category, index) => (
//                               <span key={`${category}-${index}`} className="hm-category-chip">
//                                 {category}
//                               </span>
//                             ))}
//                             {categories.length > 2 && (
//                               <span className="hm-category-chip">+{categories.length - 2}</span>
//                             )}
//                           </div>
//                         ) : (
//                           <span className="hm-muted text-xs">—</span>
//                         )}
//                       </td>

//                       <td>
//                         {helper.ratingAverage != null ? (
//                           <div className="flex items-center gap-1.5">
//                             <Star className="hm-star-icon h-3.5 w-3.5" />
//                             <span className="text-sm font-bold">
//                               {Number(helper.ratingAverage).toFixed(1)}
//                             </span>
//                             <span className="hm-muted text-xs">({helper.ratingCount ?? 0})</span>
//                           </div>
//                         ) : (
//                           <span className="hm-muted text-xs">—</span>
//                         )}
//                       </td>

//                       <td>
//                         <span className="text-sm">
//                           {helper.acceptanceRate != null ? `${helper.acceptanceRate}%` : '—'}
//                         </span>
//                       </td>

//                       <td>
//                         <span className="text-sm font-bold">{helper.totalBookings ?? '—'}</span>
//                       </td>

//                       <td>
//                         <div className="flex flex-col items-start gap-1.5">
//                           <ApprovalStatusBadge status={helper.approvalStatus} />
//                           {isHelperDeactivated(helper) && (
//                             <span className="hm-status hm-status-neutral">Deactivated</span>
//                           )}
//                         </div>
//                       </td>

//                       <td
//                         className="hm-action-cell"
//                         onClick={(event) => event.stopPropagation()}
//                         onPointerDown={(event) => event.stopPropagation()}
//                       >
//                         <div
//                           className="hm-action-group"
//                           onClick={(event) => event.stopPropagation()}
//                           onPointerDown={(event) => event.stopPropagation()}
//                         >
//                           <button
//                             type="button"
//                             onPointerDown={(event) => event.stopPropagation()}
//                             onClick={(event) => {
//                               event.preventDefault()
//                               event.stopPropagation()
//                               openDetail(helper)
//                             }}
//                             title="View Details"
//                             aria-label={`View ${helper.fullName || 'helper'}`}
//                             className="hm-action-button"
//                           >
//                             <Eye className="h-4 w-4" />
//                           </button>

//                           {!isHelperDeactivated(helper) ? (
//                             <button
//                               type="button"
//                               onPointerDown={(event) => event.stopPropagation()}
//                               onClick={(event) => {
//                                 event.preventDefault()
//                                 event.stopPropagation()
//                                 openDeactivate(helper)
//                               }}
//                               title="Deactivate Helper"
//                               aria-label={`Deactivate ${helper.fullName || 'helper'}`}
//                               className="hm-action-button hm-action-danger"
//                             >
//                               <UserX className="h-4 w-4" />
//                             </button>
//                           ) : (
//                             <span
//                               title="Account Deactivated"
//                               className="inline-flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-lg opacity-50"
//                             >
//                               <UserX className="h-4 w-4" />
//                             </span>
//                           )}
//                         </div>
//                       </td>
//                     </tr>
//                   )
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>

//         {filtered.length > 0 && (
//           <div className="flex flex-col gap-1 border-t border-[var(--hm-border)] px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
//             <p className="hm-muted text-xs">
//               Showing <span className="font-bold text-[var(--hm-text)]">{filtered.length}</span> of{' '}
//               <span className="font-bold text-[var(--hm-text)]">{helpers.length}</span> helpers
//             </p>

//             {loading && (
//               <span className="hm-muted inline-flex items-center gap-1.5 text-xs">
//                 <Loader2 className="h-3.5 w-3.5 animate-spin" />
//                 Updating…
//               </span>
//             )}
//           </div>
//         )}
//       </div>

//       {/* Detail modal */}
//       {detailHelperId && (
//         <DetailModal
//           helperId={detailHelperId}
//           initialData={detailHelperInitial}
//           onClose={closeDetail}
//         />
//       )}

//       {/* Deactivate modal */}
//       {deactivateTarget && (
//         <DeactivateModal
//           helper={deactivateTarget}
//           onClose={() => setDeactivateTarget(null)}
//           onSuccess={handleDeactivateSuccess}
//         />
//       )}
//     </div>
//   )
// }

// import { useCallback, useEffect, useMemo, useState } from 'react'
// import type { ReactNode } from 'react'
// import { createPortal } from 'react-dom'

// import {
//   Users,
//   Search,
//   Star,
//   ShieldCheck,
//   Eye,
//   UserX,
//   AlertCircle,
//   RefreshCw,
//   X,
//   ChevronDown,
//   Phone,
//   Mail,
//   MapPin,
//   Briefcase,
//   Calendar,
//   Clock,
//   Image as ImageIcon,
//   Loader2,
// } from 'lucide-react'

// import type {
//   AdminHelper,
//   HelperApprovalStatus,
//   HelperStatusFilter,
// } from '../../types/helper.types'

// import {
//   deactivateHelper,
//   fetchHelper,
//   fetchHelpers,
//   getHelperErrorMessage,
// } from '../../services/helperService'

// import {
//   isActiveApprovedHelper,
//   mapHelperSummary,
// } from '../../services/helperMapper'

// import { getAdminDashboard } from '../../services/dashboardService'
// import type { HelperMetrics } from '../../types/dashboard.types'

// /* -------------------------------------------------------------------------- */
// /* Constants and utilities                                                    */
// /* -------------------------------------------------------------------------- */

// const EMPTY_VALUE = '�'

// const AVATAR_COLORS = [
//   'bg-blue-500',
//   'bg-violet-500',
//   'bg-emerald-500',
//   'bg-amber-500',
//   'bg-rose-500',
//   'bg-cyan-500',
//   'bg-indigo-500',
//   'bg-teal-500',
// ]

// function getAvatarColor(idOrName: string): string {
//   let hash = 0

//   for (let i = 0; i < idOrName.length; i++) {
//     hash = (hash << 5) - hash + idOrName.charCodeAt(i)
//     hash |= 0
//   }

//   return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length]
// }

// function getInitials(name?: string): string {
//   const safeName = (name || '').trim()

//   if (!safeName) return 'H'

//   const parts = safeName.split(/\s+/)

//   if (parts.length === 1) {
//     return parts[0].slice(0, 2).toUpperCase()
//   }

//   return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
// }

// function isImageUri(keyOrUrl?: string): boolean {
//   if (!keyOrUrl) return false

//   return (
//     keyOrUrl.startsWith('http://') ||
//     keyOrUrl.startsWith('https://') ||
//     keyOrUrl.startsWith('data:image/')
//   )
// }

// function formatDate(dateStr?: string): string {
//   if (!dateStr) return EMPTY_VALUE

//   const date = new Date(dateStr)

//   if (Number.isNaN(date.getTime())) return dateStr

//   return date.toLocaleDateString('en-IN', {
//     day: '2-digit',
//     month: 'short',
//     year: 'numeric',
//   })
// }

// function isHelperDeactivated(helper: AdminHelper): boolean {
//   return (
//     Boolean(helper.isDeactivated) ||
//     helper.accountStatus?.toUpperCase() === 'DEACTIVATED'
//   )
// }

// function isPendingApproval(helper: AdminHelper): boolean {
//   const status = helper.approvalStatus?.toUpperCase()

//   return status === 'PENDING' || status === 'PENDING_APPROVAL'
// }

// function getAccountStatus(helper: AdminHelper): string {
//   if (isHelperDeactivated(helper)) return 'Inactive'

//   return helper.accountStatus?.toUpperCase() === 'ACTIVE'
//     ? 'Active'
//     : helper.accountStatus || 'Unknown'
// }

// /* -------------------------------------------------------------------------- */
// /* Avatar                                                                     */
// /* -------------------------------------------------------------------------- */

// function HelperAvatar({
//   helper,
//   size = 'md',
// }: {
//   helper: {
//     fullName: string
//     id: string
//     photoObjectKey?: string
//   }
//   size?: 'md' | 'lg'
// }) {
//   const [imgError, setImgError] = useState(false)

//   const sizeClasses =
//     size === 'lg' ? 'h-14 w-14 text-lg' : 'h-10 w-10 text-xs'

//   const fullName = helper.fullName || 'Helper'
//   const avatarSeed = helper.id || fullName

//   if (
//     helper.photoObjectKey &&
//     isImageUri(helper.photoObjectKey) &&
//     !imgError
//   ) {
//     return (
//       <img
//         src={helper.photoObjectKey}
//         alt={fullName}
//         onError={() => setImgError(true)}
//         className={`${sizeClasses} shrink-0 rounded-full object-cover`}
//       />
//     )
//   }

//   return (
//     <div
//       className={`${sizeClasses} ${getAvatarColor(
//         avatarSeed,
//       )} flex shrink-0 items-center justify-center rounded-full font-bold text-white shadow-sm`}
//     >
//       {getInitials(fullName)}
//     </div>
//   )
// }

// /* -------------------------------------------------------------------------- */
// /* Approval status badge                                                      */
// /* -------------------------------------------------------------------------- */

// function ApprovalStatusBadge({
//   status,
// }: {
//   status: HelperApprovalStatus
// }) {
//   const normalized = String(status || '').toUpperCase()

//   let statusClass = 'hm-status-neutral'
//   let label = status || 'Unknown'

//   if (normalized === 'APPROVED') {
//     statusClass = 'hm-status-approved'
//     label = 'Approved'
//   } else if (
//     normalized === 'PENDING' ||
//     normalized === 'PENDING_APPROVAL'
//   ) {
//     statusClass = 'hm-status-pending'
//     label = 'Pending Approval'
//   } else if (
//     normalized === 'REJECTED' ||
//     normalized === 'SUSPENDED'
//   ) {
//     statusClass = 'hm-status-rejected'
//     label = normalized === 'REJECTED' ? 'Rejected' : 'Suspended'
//   } else if (normalized === 'DEACTIVATED') {
//     statusClass = 'hm-status-neutral'
//     label = 'Deactivated'
//   }

//   return (
//     <span className={`hm-status ${statusClass}`}>
//       {label}
//     </span>
//   )
// }

// /* -------------------------------------------------------------------------- */
// /* Modal wrapper                                                              */
// /* -------------------------------------------------------------------------- */

// function ModalBackdrop({ children }: { children: ReactNode }) {
//   if (typeof document === 'undefined') return null

//   return createPortal(
//     <div className="hm-modal-backdrop">{children}</div>,
//     document.body,
//   )
// }

// /* -------------------------------------------------------------------------- */
// /* Detail modal                                                               */
// /* -------------------------------------------------------------------------- */

// interface DetailModalProps {
//   helperId: string
//   initialData?: AdminHelper
//   onClose: () => void
// }

// function DetailModal({
//   helperId,
//   initialData,
//   onClose,
// }: DetailModalProps) {
//   const [helper, setHelper] = useState<AdminHelper | null>(
//     initialData || null,
//   )

//   const [loading, setLoading] = useState(!initialData)
//   const [error, setError] = useState<string | null>(null)

//   const loadDetail = useCallback(async () => {
//     setLoading(true)
//     setError(null)

//     try {
//       const data = await fetchHelper(helperId)
//       setHelper(data)
//     } catch (err) {
//       setError(getHelperErrorMessage(err))
//     } finally {
//       setLoading(false)
//     }
//   }, [helperId])

//   useEffect(() => {
//     if (!initialData) {
//       void loadDetail()
//     }
//   }, [initialData, loadDetail])

//   const categories = helper?.categories ?? []

//   return (
//     <ModalBackdrop>
//       <div
//         className="hm-modal hm-detail-modal"
//         role="dialog"
//         aria-modal="true"
//         aria-labelledby="helper-detail-title"
//       >
//         <div className="hm-modal-header">
//           {helper ? (
//             <div className="flex min-w-0 items-center gap-4">
//               <HelperAvatar helper={helper} size="lg" />

//               <div className="min-w-0">
//                 <h2
//                   id="helper-detail-title"
//                   className="truncate text-lg font-bold"
//                 >
//                   {helper.fullName || EMPTY_VALUE}
//                 </h2>

//                 <p className="hm-muted text-sm">
//                   ID: {helper.id || EMPTY_VALUE}
//                 </p>

//                 <div className="mt-2 flex flex-wrap gap-2">
//                   <ApprovalStatusBadge
//                     status={helper.approvalStatus}
//                   />

//                   {isHelperDeactivated(helper) && (
//                     <span className="hm-status hm-status-neutral">
//                       Deactivated
//                     </span>
//                   )}
//                 </div>
//               </div>
//             </div>
//           ) : (
//             <div>
//               <h2
//                 id="helper-detail-title"
//                 className="text-lg font-bold"
//               >
//                 Helper Details
//               </h2>

//               <p className="hm-muted text-sm">
//                 ID: {helperId}
//               </p>
//             </div>
//           )}

//           <button
//             type="button"
//             onClick={onClose}
//             aria-label="Close details"
//             className="hm-icon-button"
//           >
//             <X className="h-5 w-5" />
//           </button>
//         </div>

//         <div className="hm-modal-content">
//           {loading && !helper && (
//             <div className="flex flex-col items-center py-14">
//               <Loader2 className="h-8 w-8 animate-spin text-[var(--hm-primary)]" />

//               <p className="hm-muted mt-3 text-sm">
//                 Loading helper details�
//               </p>
//             </div>
//           )}

//           {error && (
//             <div className="hm-error-banner">
//               <AlertCircle className="h-5 w-5 shrink-0" />

//               <div>
//                 <p>{error}</p>

//                 <button
//                   type="button"
//                   onClick={() => void loadDetail()}
//                   className="mt-2 text-xs font-semibold underline"
//                 >
//                   Try again
//                 </button>
//               </div>
//             </div>
//           )}

//           {helper && (
//             <div className="space-y-6">
//               <section>
//                 <h3 className="hm-section-heading">
//                   Contact information
//                 </h3>

//                 <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                   <div className="hm-detail-item">
//                     <Phone />
//                     <span>{helper.phone || EMPTY_VALUE}</span>
//                   </div>

//                   <div className="hm-detail-item">
//                     <Mail />
//                     <span className="break-all">
//                       {helper.email || EMPTY_VALUE}
//                     </span>
//                   </div>

//                   <div className="hm-detail-item">
//                     <MapPin />
//                     <span>{helper.city || EMPTY_VALUE}</span>
//                   </div>

//                   <div className="hm-detail-item">
//                     <Briefcase />
//                     <span>
//                       {helper.experience || EMPTY_VALUE}
//                     </span>
//                   </div>

//                   <div className="hm-detail-item">
//                     <Calendar />
//                     <span>
//                       Joined: {formatDate(helper.createdAt)}
//                     </span>
//                   </div>

//                   <div className="hm-detail-item">
//                     <Clock />
//                     <span>
//                       Last active: {formatDate(helper.lastActive)}
//                     </span>
//                   </div>
//                 </div>
//               </section>

//               <section className="hm-photo-key">
//                 <div className="flex items-center gap-2 font-semibold">
//                   <ImageIcon className="h-4 w-4 text-[var(--hm-primary)]" />
//                   Profile Photo
//                 </div>

//                 {helper.photoObjectKey ? (
//                   <div className="mt-3 flex items-center gap-3">
//                     {isImageUri(helper.photoObjectKey) ? (
//                       <img
//                         src={helper.photoObjectKey}
//                         alt={`${helper.fullName} profile`}
//                         className="h-12 w-12 rounded-full border border-[var(--hm-border)] object-cover"
//                       />
//                     ) : (
//                       <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--hm-primary-soft)] text-[var(--hm-primary)]">
//                         <ImageIcon className="h-5 w-5" />
//                       </div>
//                     )}

//                     <div className="min-w-0">
//                       <p className="text-xs font-semibold">
//                         Photo uploaded
//                       </p>

//                       <p className="hm-muted mt-1 break-all font-mono text-xs">
//                         {helper.photoObjectKey}
//                       </p>
//                     </div>
//                   </div>
//                 ) : (
//                   <p className="hm-muted mt-2 text-sm">
//                     No profile photo uploaded
//                   </p>
//                 )}
//               </section>

//               <section>
//                 <h3 className="hm-section-heading">
//                   Performance overview
//                 </h3>

//                 <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
//                   <div className="hm-metric-card">
//                     <p className="hm-muted text-xs">Rating</p>

//                     <div className="mt-2 flex items-center gap-1">
//                       <Star className="hm-star-icon h-4 w-4" />

//                       <span className="font-bold">
//                         {Number(helper.ratingAverage ?? 0).toFixed(1)}
//                       </span>
//                     </div>

//                     <p className="hm-muted text-xs">
//                       {helper.ratingCount ?? 0} reviews
//                     </p>
//                   </div>

//                   <div className="hm-metric-card">
//                     <p className="hm-muted text-xs">Acceptance</p>

//                     <p className="mt-2 font-bold">
//                       {helper.acceptanceRate != null
//                         ? `${helper.acceptanceRate}%`
//                         : EMPTY_VALUE}
//                     </p>

//                     <p className="hm-muted text-xs">
//                       Job offers
//                     </p>
//                   </div>

//                   <div className="hm-metric-card">
//                     <p className="hm-muted text-xs">Bookings</p>

//                     <p className="mt-2 font-bold">
//                       {helper.totalBookings ?? 0}
//                     </p>

//                     <p className="hm-muted text-xs">
//                       Fulfilled
//                     </p>
//                   </div>

//                   <div className="hm-metric-card">
//                     <p className="hm-muted text-xs">Account</p>

//                     <p className="mt-2 font-bold">
//                       {getAccountStatus(helper)}
//                     </p>

//                     <p className="hm-muted text-xs">
//                       Account standing
//                     </p>
//                   </div>
//                 </div>
//               </section>

//               <section>
//                 <h3 className="hm-section-heading">
//                   Service categories
//                 </h3>

//                 {categories.length > 0 ? (
//                   <div className="flex flex-wrap gap-2">
//                     {categories.map((category, index) => (
//                       <span
//                         key={`${category}-${index}`}
//                         className="hm-category-chip"
//                       >
//                         {category}
//                       </span>
//                     ))}
//                   </div>
//                 ) : (
//                   <p className="hm-muted text-sm">
//                     No service categories available.
//                   </p>
//                 )}
//               </section>

//               <section>
//                 <h3 className="hm-section-heading">
//                   About
//                 </h3>

//                 <p className="hm-muted text-sm">
//                   {helper.bio || 'No description available.'}
//                 </p>
//               </section>
//             </div>
//           )}
//         </div>

//         <div className="hm-modal-footer hm-view-footer">
//           <button
//             type="button"
//             onClick={onClose}
//             className="hm-secondary-button"
//           >
//             Close
//           </button>
//         </div>
//       </div>
//     </ModalBackdrop>
//   )
// }

// /* -------------------------------------------------------------------------- */
// /* Deactivate modal                                                           */
// /* -------------------------------------------------------------------------- */

// interface DeactivateModalProps {
//   helper: AdminHelper
//   onClose: () => void
//   onSuccess: () => void
// }

// function DeactivateModal({
//   helper,
//   onClose,
//   onSuccess,
// }: DeactivateModalProps) {
//   const [submitting, setSubmitting] = useState(false)
//   const [error, setError] = useState<string | null>(null)

//   const handleDeactivate = async () => {
//     if (submitting) return

//     setError(null)
//     setSubmitting(true)

//     try {
//       await deactivateHelper(helper.id)
//       onSuccess()
//     } catch (err) {
//       setError(getHelperErrorMessage(err))
//     } finally {
//       setSubmitting(false)
//     }
//   }

//   return (
//     <ModalBackdrop>
//       <div
//         className="hm-modal max-w-md"
//         role="dialog"
//         aria-modal="true"
//         aria-labelledby="deactivate-helper-title"
//       >
//         <div className="hm-modal-content">
//           <div className="flex items-start gap-4">
//             <div className="hm-deactivate-icon">
//               <UserX className="h-5 w-5" />
//             </div>

//             <div className="flex-1">
//               <h3
//                 id="deactivate-helper-title"
//                 className="text-base font-bold"
//               >
//                 Deactivate Helper Account
//               </h3>

//               <p className="hm-muted mt-2 text-sm">
//                 Are you sure you want to deactivate{' '}
//                 <span className="font-semibold">
//                   {helper.fullName}
//                 </span>{' '}
//                 (ID: {helper.id})?
//               </p>

//               <p className="hm-muted mt-2 text-xs leading-5">
//                 This action will soft-deactivate the account,
//                 preventing future bookings while preserving
//                 historical bookings, ratings, and KYC records.
//               </p>
//             </div>
//           </div>

//           {error && (
//             <div className="hm-error-banner mt-5">
//               {error}
//             </div>
//           )}
//         </div>

//         <div className="hm-modal-footer hm-deactivate-footer">
//           <button
//             type="button"
//             onClick={onClose}
//             disabled={submitting}
//             className="hm-secondary-button"
//           >
//             Cancel
//           </button>

//           <button
//             type="button"
//             onClick={() => void handleDeactivate()}
//             disabled={submitting}
//             className="hm-danger-solid-button"
//           >
//             {submitting && (
//               <Loader2 className="h-4 w-4 animate-spin" />
//             )}

//             Deactivate Account
//           </button>
//         </div>
//       </div>
//     </ModalBackdrop>
//   )
// }

// /* -------------------------------------------------------------------------- */
// /* Sparkline                                                                  */
// /* -------------------------------------------------------------------------- */

// const HELPER_SPARKLINE_PATHS = [
//   'M2 35 C12 34 15 27 24 28 S38 34 47 23 S61 18 70 13 S84 20 94 12 S108 5 118 3',
//   'M2 34 C12 31 16 24 25 27 S38 30 48 19 S63 23 72 13 S85 16 96 9 S108 12 118 2',
//   'M2 36 C13 32 16 29 25 30 S39 20 48 24 S61 18 71 19 S84 7 94 11 S108 9 118 3',
//   'M2 35 C12 33 18 25 27 29 S40 22 49 24 S61 13 71 16 S84 19 94 9 S107 7 118 2',
// ]

// function HelperSparkline({
//   index,
//   color,
// }: {
//   index: number
//   color: string
// }) {
//   const linePath =
//     HELPER_SPARKLINE_PATHS[index % HELPER_SPARKLINE_PATHS.length]

//   const gradientId = `helper-sparkline-${index}`

//   return (
//     <svg
//       className="hm-sparkline"
//       viewBox="0 0 120 42"
//       preserveAspectRatio="none"
//       aria-hidden="true"
//     >
//       <defs>
//         <linearGradient
//           id={gradientId}
//           x1="0"
//           y1="0"
//           x2="0"
//           y2="1"
//         >
//           <stop
//             offset="0%"
//             stopColor={color}
//             stopOpacity="0.28"
//           />

//           <stop
//             offset="100%"
//             stopColor={color}
//             stopOpacity="0.015"
//           />
//         </linearGradient>
//       </defs>

//       <path
//         d={`${linePath} L118 42 L2 42 Z`}
//         fill={`url(#${gradientId})`}
//       />

//       <path
//         d={linePath}
//         fill="none"
//         stroke={color}
//         strokeWidth="2"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//       />

//       <circle cx="118" cy="3" r="2.5" fill={color} />
//     </svg>
//   )
// }

// /* -------------------------------------------------------------------------- */
// /* Main page                                                                  */
// /* -------------------------------------------------------------------------- */

// export default function HelperManagement() {
//   const [helpers, setHelpers] = useState<AdminHelper[]>([])
//   const [helperMetrics, setHelperMetrics] =
//     useState<HelperMetrics | null>(null)

//   const [directoryLoaded, setDirectoryLoaded] = useState(false)

//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [search, setSearch] = useState('')

//   const [statusFilter, setStatusFilter] =
//     useState<HelperStatusFilter>('ALL')

//   const [sortBy, setSortBy] = useState<'name' | 'rating'>('name')

//   const [detailHelperId, setDetailHelperId] =
//     useState<string | null>(null)

//   const [detailHelperInitial, setDetailHelperInitial] =
//     useState<AdminHelper | undefined>()

//   const [deactivateTarget, setDeactivateTarget] =
//     useState<AdminHelper | null>(null)

//   /* ------------------------------------------------------------------------ */
//   /* Load data                                                                */
//   /* ------------------------------------------------------------------------ */

//   const loadData = useCallback(async () => {
//     setLoading(true)
//     setError(null)

//     try {
//       const [directory, dashboard] = await Promise.allSettled([
//         fetchHelpers(),
//         getAdminDashboard(),
//       ])

//       const errors: string[] = []

//       if (directory.status === 'fulfilled') {
//         setHelpers(directory.value)
//         setDirectoryLoaded(true)
//       } else {
//         setDirectoryLoaded(false)
//         errors.push(getHelperErrorMessage(directory.reason))
//       }

//       if (dashboard.status === 'fulfilled') {
//         setHelperMetrics(dashboard.value.helpers)
//       } else {
//         setHelperMetrics(null)

//         errors.push(
//           `Helper counts are unavailable. ${getHelperErrorMessage(dashboard.reason)}`,
//         )
//       }

//       if (errors.length > 0) {
//         setError(errors.join(' '))
//       }
//     } catch (err) {
//       setError(getHelperErrorMessage(err))
//     } finally {
//       setLoading(false)
//     }
//   }, [])

//   useEffect(() => {
//     void loadData()
//   }, [loadData])

//   /* ------------------------------------------------------------------------ */
//   /* Statistics                                                               */
//   /* ------------------------------------------------------------------------ */

//   const stats = useMemo(() => {
//     const dashboardStats = mapHelperSummary(helperMetrics)

//     const total = directoryLoaded
//       ? helpers.length
//       : dashboardStats.total

//     const approvedFromDirectory = helpers.filter(
//       (helper) =>
//         isActiveApprovedHelper(helper) &&
//         !isHelperDeactivated(helper),
//     ).length

//     const deactivatedFromDirectory =
//       helpers.filter(isHelperDeactivated).length

//     const approved = directoryLoaded
//       ? approvedFromDirectory
//       : dashboardStats.approved

//     const deactivated = directoryLoaded
//       ? deactivatedFromDirectory
//       : dashboardStats.deactivated

//     const rated = helpers.filter(
//       (helper) =>
//         Number(helper.ratingAverage || 0) > 0 ||
//         Number(helper.ratingCount || 0) > 0,
//     )

//     const avgRating =
//       rated.length > 0
//         ? rated.reduce(
//             (sum, helper) =>
//               sum + Number(helper.ratingAverage || 0),
//             0,
//           ) / rated.length
//         : 0

//     return {
//       total,
//       approved,
//       deactivated,
//       avgRating,
//     }
//   }, [helpers, helperMetrics, directoryLoaded])

//   /* ------------------------------------------------------------------------ */
//   /* Search, filter and sorting                                               */
//   /* ------------------------------------------------------------------------ */

//   const filtered = useMemo(() => {
//     let list = [...helpers]

//     if (search.trim()) {
//       const query = search.toLowerCase().trim()

//       list = list.filter((helper) => {
//         const nameMatch = (helper.fullName || '')
//           .toLowerCase()
//           .includes(query)

//         const idMatch = (helper.id || '')
//           .toLowerCase()
//           .includes(query)

//         const phoneMatch = helper.phone
//           ? helper.phone.includes(query)
//           : false

//         const emailMatch = helper.email
//           ? helper.email.toLowerCase().includes(query)
//           : false

//         return (
//           nameMatch ||
//           idMatch ||
//           phoneMatch ||
//           emailMatch
//         )
//       })
//     }

//     if (statusFilter !== 'ALL') {
//       if (statusFilter === 'DEACTIVATED') {
//         list = list.filter(isHelperDeactivated)
//       } else if (statusFilter === 'APPROVED') {
//         list = list.filter(
//           (helper) =>
//             isActiveApprovedHelper(helper) &&
//             !isHelperDeactivated(helper),
//         )
//       } else if (statusFilter === 'PENDING') {
//         list = list.filter(
//           (helper) =>
//             isPendingApproval(helper) &&
//             !isHelperDeactivated(helper),
//         )
//       } else {
//         list = list.filter(
//           (helper) =>
//             helper.approvalStatus?.toUpperCase() === statusFilter &&
//             !isHelperDeactivated(helper),
//         )
//       }
//     }

//     list.sort((a, b) => {
//       if (sortBy === 'rating') {
//         return (
//           Number(b.ratingAverage || 0) -
//           Number(a.ratingAverage || 0)
//         )
//       }

//       return (a.fullName || '').localeCompare(b.fullName || '')
//     })

//     return list
//   }, [helpers, search, statusFilter, sortBy])

//   /* ------------------------------------------------------------------------ */
//   /* Status counts                                                            */
//   /* ------------------------------------------------------------------------ */

//   const statusCounts = useMemo(
//     () => ({
//       ALL: directoryLoaded ? helpers.length : stats.total,

//       APPROVED: helpers.filter(
//         (helper) =>
//           isActiveApprovedHelper(helper) &&
//           !isHelperDeactivated(helper),
//       ).length,

//       PENDING: helpers.filter(
//         (helper) =>
//           isPendingApproval(helper) &&
//           !isHelperDeactivated(helper),
//       ).length,

//       REJECTED: helpers.filter(
//         (helper) =>
//           helper.approvalStatus?.toUpperCase() === 'REJECTED' &&
//           !isHelperDeactivated(helper),
//       ).length,

//       SUSPENDED: helpers.filter(
//         (helper) =>
//           helper.approvalStatus?.toUpperCase() === 'SUSPENDED' &&
//           !isHelperDeactivated(helper),
//       ).length,

//       DEACTIVATED: directoryLoaded
//         ? helpers.filter(isHelperDeactivated).length
//         : stats.deactivated,
//     }),
//     [helpers, stats, directoryLoaded],
//   )

//   /* ------------------------------------------------------------------------ */
//   /* Actions                                                                  */
//   /* ------------------------------------------------------------------------ */

//   const openDetail = (helper: AdminHelper) => {
//     setDeactivateTarget(null)
//     setDetailHelperInitial(helper)
//     setDetailHelperId(helper.id)
//   }

//   const closeDetail = () => {
//     setDetailHelperId(null)
//     setDetailHelperInitial(undefined)
//   }

//   const openDeactivate = (helper: AdminHelper) => {
//     if (isHelperDeactivated(helper)) return

//     setDetailHelperId(null)
//     setDetailHelperInitial(undefined)
//     setDeactivateTarget(helper)
//   }

//   const handleDeactivateSuccess = () => {
//     setDeactivateTarget(null)
//     void loadData()
//   }

//   const tabs: {
//     key: HelperStatusFilter
//     label: string
//   }[] = [
//     { key: 'ALL', label: 'All' },
//     { key: 'APPROVED', label: 'Approved' },
//     { key: 'PENDING', label: 'Pending' },
//     { key: 'REJECTED', label: 'Rejected' },
//     { key: 'SUSPENDED', label: 'Suspended' },
//     { key: 'DEACTIVATED', label: 'Deactivated' },
//   ]

//   /* ------------------------------------------------------------------------ */
//   /* Render                                                                   */
//   /* ------------------------------------------------------------------------ */

//   return (
//     <div className="helper-management-page">
//       <style>{`
//         /* ================================================================
//            PRIMARY THEME
//            Light mode and dark mode use the same primary-blue system.
//            ================================================================ */

//         :root {
//           color-scheme: light;

//           --hm-primary: #2563EB;
//           --hm-primary-hover: #1D4ED8;
//           --hm-primary-active: #1E40AF;
//           --hm-primary-button-text: #FFFFFF;

//           --hm-primary-soft: #EFF6FF;
//           --hm-primary-soft-hover: #DBEAFE;
//           --hm-primary-border: #BFDBFE;
//           --hm-focus-ring: rgba(37,99,235,.20);

//           --hm-accent: #F59E0B;

//           --hm-surface: #FFFFFF;
//           --hm-surface-soft: #F8FAFC;
//           --hm-surface-hover: #F1F5F9;

//           --hm-text: #172033;
//           --hm-muted: #64748B;
//           --hm-border: #E2E8F0;

//           --hm-shadow: 0 5px 20px rgba(15,23,42,.035);
//           --hm-shadow-hover: 0 12px 28px rgba(15,23,42,.075);
//         }

//         .dark {
//           color-scheme: dark;

//           --hm-primary: #60A5FA;
//           --hm-primary-hover: #93C5FD;
//           --hm-primary-active: #BFDBFE;
//           --hm-primary-button-text: #0B1729;

//           --hm-primary-soft: #172C4B;
//           --hm-primary-soft-hover: #203C60;
//           --hm-primary-border: #315A89;
//           --hm-focus-ring: rgba(96,165,250,.25);

//           --hm-accent: #FBBF24;

//           --hm-surface: #172334;
//           --hm-surface-soft: #1E2D40;
//           --hm-surface-hover: #263950;

//           --hm-text: #F1F5F9;
//           --hm-muted: #A3B2C5;
//           --hm-border: #34445A;

//           --hm-shadow: 0 3px 14px rgba(0,0,0,.12);
//           --hm-shadow-hover: 0 12px 28px rgba(0,0,0,.22);
//         }

//         .helper-management-page {
//           position: relative;
//           display: block;
//           width: 100%;
//           max-width: 100%;
//           min-width: 0;
//           min-height: 100%;
//           box-sizing: border-box;
//           padding: 18px 24px 32px;
//           overflow: visible;
//           color: var(--hm-text);
//           background: transparent;
//         }

//         .helper-management-page *,
//         .helper-management-page *::before,
//         .helper-management-page *::after {
//           box-sizing: border-box;
//         }

//         .helper-management-page > * {
//           min-width: 0;
//         }

//         .hm-muted {
//           color: var(--hm-muted);
//         }

//         /* Header */

//         .hm-page-header {
//           display: flex;
//           width: 100%;
//           min-width: 0;
//           align-items: center;
//           justify-content: space-between;
//           gap: 20px;
//           margin-bottom: 24px;
//         }

//         .hm-page-heading {
//           display: flex;
//           min-width: 0;
//           align-items: center;
//           gap: 16px;
//         }

//         .hm-page-icon {
//           display: inline-flex;
//           width: 54px;
//           height: 54px;
//           min-width: 54px;
//           flex-shrink: 0;
//           align-items: center;
//           justify-content: center;
//           border: 1px solid var(--hm-primary-border);
//           border-radius: 16px;
//           background: var(--hm-primary-soft);
//           color: var(--hm-primary);
//           box-shadow: 0 5px 14px var(--hm-focus-ring);
//         }

//         .hm-page-icon svg {
//           width: 26px;
//           height: 26px;
//         }

//         .hm-page-heading-text {
//           min-width: 0;
//         }

//         .hm-page-heading-text h1 {
//           margin: 0;
//           color: var(--hm-text);
//           font-size: 25px;
//           line-height: 1.25;
//           font-weight: 800;
//           letter-spacing: -.035em;
//         }

//         .hm-page-heading-text p {
//           margin: 6px 0 0;
//           color: var(--hm-muted);
//           font-size: 13px;
//           line-height: 1.5;
//         }

//         /* Panels and cards */

//         .hm-panel,
//         .hm-stat-card {
//           min-width: 0;
//           border: 1px solid var(--hm-border);
//           border-radius: 16px;
//           background: var(--hm-surface);
//           color: var(--hm-text);
//           box-shadow: var(--hm-shadow);
//         }

//         .hm-panel {
//           transition: border-color .2s ease, box-shadow .2s ease;
//         }

//         .hm-panel:hover {
//           border-color: color-mix(in srgb, var(--hm-primary) 24%, var(--hm-border));
//           box-shadow: var(--hm-shadow-hover);
//         }

//         .hm-stat-card {
//           position: relative;
//           min-height: 132px;
//           overflow: hidden;
//           padding: 18px;
//           transition: border-color .2s ease, transform .2s ease, box-shadow .2s ease;
//         }

//         .hm-stat-card:hover {
//           transform: translateY(-3px);
//           border-color: color-mix(in srgb, var(--hm-primary) 34%, var(--hm-border));
//           box-shadow: var(--hm-shadow-hover);
//         }

//         .hm-stat-icon {
//           display: flex;
//           width: 40px;
//           height: 40px;
//           align-items: center;
//           justify-content: center;
//           border-radius: 12px;
//           background: var(--hm-primary-soft);
//           color: var(--hm-primary);
//         }

//         .hm-stat-value {
//           margin-top: 12px;
//           color: var(--hm-text);
//           font-size: 28px;
//           line-height: 1.1;
//           font-weight: 750;
//           letter-spacing: -.04em;
//         }

//         .hm-stat-label {
//           color: var(--hm-muted);
//           font-size: 12px;
//           font-weight: 600;
//         }

//         .hm-stat-caption {
//           margin-top: 4px;
//           color: var(--hm-muted);
//           font-size: 11px;
//         }

//         .hm-sparkline-wrap {
//           width: 46%;
//           min-width: 60px;
//           max-width: 136px;
//           height: 42px;
//           overflow: hidden;
//         }

//         .hm-sparkline {
//           display: block;
//           width: 100%;
//           height: 100%;
//         }

//         .hm-star-icon {
//           fill: var(--hm-accent);
//           color: var(--hm-accent);
//         }

//         /* Status-specific statistic colours */

//         .hm-chip-green {
//           background: #E8F7EF;
//           color: #168653;
//         }

//         .hm-chip-amber {
//           background: #FFF5DD;
//           color: #A66F0B;
//         }

//         .hm-chip-red {
//           background: #FDECEC;
//           color: #D64545;
//         }

//         .dark .hm-chip-green {
//           background: #17392D;
//           color: #68D6A0;
//         }

//         .dark .hm-chip-amber {
//           background: #3B3020;
//           color: #F2C46D;
//         }

//         .dark .hm-chip-red {
//           background: #432323;
//           color: #FF8585;
//         }

//         /* Search and sorting */

//         .hm-filter-input,
//         .hm-filter-select {
//           width: 100%;
//           min-height: 44px;
//           border: 1px solid var(--hm-border);
//           border-radius: 11px;
//           background: var(--hm-surface);
//           color: var(--hm-text);
//           font-size: 13px;
//           outline: none;
//           transition: border-color .2s ease, box-shadow .2s ease, background .2s ease;
//         }

//         .hm-filter-input {
//           padding: 10px 40px;
//         }

//         .hm-filter-select {
//           appearance: none;
//           min-width: 210px;
//           padding: 10px 38px 10px 13px;
//           cursor: pointer;
//         }

//         .hm-filter-input::placeholder {
//           color: var(--hm-muted);
//           opacity: .85;
//         }

//         .hm-filter-select option {
//           background: var(--hm-surface);
//           color: var(--hm-text);
//         }

//         .hm-filter-input:hover,
//         .hm-filter-select:hover {
//           border-color: var(--hm-primary);
//         }

//         .hm-filter-input:focus,
//         .hm-filter-select:focus {
//           border-color: var(--hm-primary);
//           box-shadow: 0 0 0 3px var(--hm-focus-ring);
//         }

//         /* Buttons */

//         .hm-primary-button,
//         .hm-secondary-button,
//         .hm-danger-button,
//         .hm-danger-solid-button,
//         .hm-refresh-button {
//           display: inline-flex;
//           min-height: 38px;
//           align-items: center;
//           justify-content: center;
//           gap: 8px;
//           border-radius: 11px;
//           padding: 9px 14px;
//           font-size: 12px;
//           font-weight: 700;
//           cursor: pointer;
//           pointer-events: auto;
//           transition:
//             background .18s ease,
//             border-color .18s ease,
//             color .18s ease,
//             transform .18s ease,
//             box-shadow .18s ease;
//         }

//         .hm-primary-button,
//         .hm-refresh-button {
//           border: 1px solid var(--hm-primary);
//           background: var(--hm-primary);
//           color: var(--hm-primary-button-text);
//         }

//         .hm-refresh-button {
//           min-width: 112px;
//           min-height: 42px;
//           flex: 0 0 auto;
//           gap: 9px;
//           padding: 10px 18px;
//           border-radius: 12px;
//           font-size: 13px;
//           font-weight: 750;
//           white-space: nowrap;
//           box-shadow: 0 3px 8px var(--hm-focus-ring);
//         }

//         .hm-primary-button:hover:not(:disabled),
//         .hm-refresh-button:hover:not(:disabled) {
//           background: var(--hm-primary-hover);
//           border-color: var(--hm-primary-hover);
//           transform: translateY(-1px);
//         }

//         .hm-secondary-button {
//           border: 1px solid var(--hm-border);
//           background: var(--hm-surface);
//           color: var(--hm-text);
//         }

//         .hm-secondary-button:hover:not(:disabled) {
//           border-color: var(--hm-primary);
//           background: var(--hm-primary-soft);
//           color: var(--hm-primary);
//         }

//         .hm-danger-button {
//           border: 1px solid #FECDD3;
//           background: transparent;
//           color: #E11D48;
//         }

//         .hm-danger-button:hover:not(:disabled) {
//           background: #FFF1F2;
//         }

//         .dark .hm-danger-button:hover:not(:disabled) {
//           background: #432323;
//         }

//         .hm-danger-solid-button {
//           border: 1px solid #E11D48;
//           background: #E11D48;
//           color: #FFFFFF;
//         }

//         .hm-danger-solid-button:hover:not(:disabled) {
//           background: #BE123C;
//           border-color: #BE123C;
//         }

//         .hm-icon-button {
//           display: inline-flex;
//           width: 36px;
//           height: 36px;
//           flex-shrink: 0;
//           align-items: center;
//           justify-content: center;
//           border: 1px solid transparent;
//           border-radius: 10px;
//           color: var(--hm-muted);
//           cursor: pointer;
//           transition: all .18s ease;
//         }

//         .hm-icon-button:hover {
//           border-color: var(--hm-primary-border);
//           background: var(--hm-primary-soft);
//           color: var(--hm-primary);
//         }

//         .hm-deactivate-icon {
//           display: flex;
//           width: 42px;
//           height: 42px;
//           flex-shrink: 0;
//           align-items: center;
//           justify-content: center;
//           border-radius: 13px;
//           background: #FDECEC;
//           color: #D64545;
//         }

//         .dark .hm-deactivate-icon {
//           background: #432323;
//           color: #FF8585;
//         }

//         /* Status badges */

//         .hm-status {
//           display: inline-flex;
//           width: fit-content;
//           align-items: center;
//           border: 1px solid transparent;
//           border-radius: 999px;
//           padding: 4px 9px;
//           font-size: 10px;
//           font-weight: 750;
//           line-height: 1.2;
//           white-space: nowrap;
//         }

//         .hm-status-approved {
//           border-color: #A7F3D0;
//           background: #ECFDF5;
//           color: #047857;
//         }

//         .hm-status-pending {
//           border-color: #FDE68A;
//           background: #FFFBEB;
//           color: #B45309;
//         }

//         .hm-status-rejected {
//           border-color: #FECDD3;
//           background: #FFF1F2;
//           color: #BE123C;
//         }

//         .hm-status-neutral {
//           border-color: var(--hm-border);
//           background: var(--hm-surface-soft);
//           color: var(--hm-muted);
//         }

//         .dark .hm-status-approved {
//           border-color: #236B4B;
//           background: #17392D;
//           color: #68D6A0;
//         }

//         .dark .hm-status-pending {
//           border-color: #80602A;
//           background: #3B3020;
//           color: #F2C46D;
//         }

//         .dark .hm-status-rejected {
//           border-color: #883A48;
//           background: #432323;
//           color: #FF8585;
//         }

//         /* Categories */

//         .hm-category-chip {
//           display: inline-flex;
//           align-items: center;
//           border: 1px solid color-mix(in srgb, var(--hm-primary) 24%, transparent);
//           border-radius: 999px;
//           padding: 4px 10px;
//           background: var(--hm-primary-soft);
//           color: var(--hm-primary);
//           font-size: 11px;
//           font-weight: 650;
//           line-height: 1.35;
//         }

//         /* Error messages */

//         .hm-error-banner {
//           display: flex;
//           align-items: flex-start;
//           gap: 10px;
//           border: 1px solid #FECDD3;
//           border-radius: 12px;
//           padding: 12px;
//           background: #FFF1F2;
//           color: #BE123C;
//           font-size: 12px;
//         }

//         .dark .hm-error-banner {
//           border-color: #881337;
//           background: rgba(136,19,55,.22);
//           color: #FDA4AF;
//         }

//         /* Modal */

//         .hm-modal-backdrop {
//           position: fixed;
//           z-index: 999999;
//           inset: 0;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           overflow-x: hidden;
//           overflow-y: auto;
//           padding: 16px;
//           background: rgba(12,10,25,.68);
//           backdrop-filter: blur(8px);
//           overscroll-behavior: contain;
//         }

//         .hm-modal {
//           display: flex;
//           width: 100%;
//           max-width: 560px;
//           max-height: calc(100dvh - 32px);
//           min-height: 0;
//           flex: 0 1 auto;
//           flex-direction: column;
//           margin: auto;
//           overflow: hidden;
//           border: 1px solid var(--hm-border);
//           border-radius: 20px;
//           background: var(--hm-surface);
//           color: var(--hm-text);
//           box-shadow: 0 24px 70px rgba(0,0,0,.3);
//         }

//         .hm-detail-modal {
//           max-width: 680px;
//         }

//         .hm-modal-header {
//           display: flex;
//           flex-shrink: 0;
//           align-items: flex-start;
//           justify-content: space-between;
//           gap: 16px;
//           padding: 20px 24px;
//           border-bottom: 1px solid var(--hm-border);
//           background: var(--hm-surface);
//         }

//         .hm-modal-content {
//           flex: 1 1 auto;
//           min-height: 0;
//           overflow-x: hidden;
//           overflow-y: auto;
//           overscroll-behavior: contain;
//           -webkit-overflow-scrolling: touch;
//           padding: 24px;
//           background: var(--hm-surface);
//           color: var(--hm-text);
//         }

//         .hm-modal-footer {
//           display: flex;
//           flex-shrink: 0;
//           align-items: center;
//           justify-content: flex-end;
//           gap: 12px;
//           padding: 16px 24px;
//           border-top: 1px solid var(--hm-border);
//           background: var(--hm-surface-soft);
//         }

//         .hm-view-footer,
//         .hm-deactivate-footer {
//           justify-content: flex-end;
//         }

//         .hm-section-heading {
//           margin-bottom: 12px;
//           color: var(--hm-muted);
//           font-size: 11px;
//           font-weight: 800;
//           letter-spacing: .1em;
//           text-transform: uppercase;
//         }

//         .hm-detail-item {
//           display: flex;
//           min-width: 0;
//           align-items: center;
//           gap: 10px;
//           color: var(--hm-text);
//           font-size: 13px;
//         }

//         .hm-detail-item svg {
//           width: 16px;
//           height: 16px;
//           flex-shrink: 0;
//           color: var(--hm-primary);
//         }

//         .hm-photo-key,
//         .hm-metric-card {
//           padding: 14px;
//           border: 1px solid var(--hm-border);
//           border-radius: 13px;
//           background: var(--hm-surface-soft);
//           color: var(--hm-text);
//         }

//         /* Table */

//         .hm-table-wrap {
//           position: relative;
//           width: 100%;
//           max-width: 100%;
//           overflow-x: auto;
//           overflow-y: hidden;
//           -webkit-overflow-scrolling: touch;
//           overscroll-behavior-x: contain;
//         }

//         .hm-table {
//           width: 100%;
//           min-width: 900px;
//           border-collapse: separate;
//           border-spacing: 0;
//           color: var(--hm-text);
//         }

//         .hm-table thead {
//           background: var(--hm-surface-soft);
//         }

//         .hm-table th {
//           padding: 13px 18px;
//           border-bottom: 1px solid var(--hm-border);
//           background: var(--hm-surface-soft);
//           color: var(--hm-muted);
//           text-align: left;
//           font-size: 10px;
//           font-weight: 800;
//           letter-spacing: .08em;
//           text-transform: uppercase;
//           white-space: nowrap;
//         }

//         .hm-table td {
//           padding: 15px 18px;
//           border-bottom: 1px solid var(--hm-border);
//           vertical-align: middle;
//         }

//         .hm-table tbody tr {
//           background: var(--hm-surface);
//           transition: background .18s ease;
//         }

//         .hm-table tbody tr:hover {
//           background: color-mix(in srgb, var(--hm-primary) 5%, var(--hm-surface));
//         }

//         .hm-table tbody tr:last-child td {
//           border-bottom: 0;
//         }

//         .hm-table tbody tr:focus-visible {
//           outline: 2px solid var(--hm-primary);
//           outline-offset: -2px;
//         }

//         /* Filter tabs */

//         .hm-tab {
//           display: inline-flex;
//           align-items: center;
//           gap: 7px;
//           border: 1px solid transparent;
//           border-radius: 10px;
//           padding: 8px 12px;
//           color: var(--hm-muted);
//           font-size: 12px;
//           font-weight: 700;
//           transition: background .18s ease, color .18s ease, border-color .18s ease;
//           cursor: pointer;
//         }

//         .hm-tab:hover {
//           border-color: var(--hm-primary-border);
//           background: var(--hm-primary-soft);
//           color: var(--hm-primary);
//         }

//         .hm-tab-active,
//         .hm-tab-active:hover {
//           border-color: var(--hm-primary);
//           background: var(--hm-primary);
//           color: var(--hm-primary-button-text);
//         }

//         .hm-tab-count {
//           border-radius: 999px;
//           padding: 2px 7px;
//           background: var(--hm-surface-soft);
//           color: var(--hm-muted);
//           font-size: 10px;
//           font-weight: 800;
//         }

//         .hm-tab-active .hm-tab-count {
//           background: rgba(255,255,255,.22);
//           color: inherit;
//         }

//         /* Row actions */

//         .hm-action-cell {
//           position: relative;
//           z-index: 2;
//           pointer-events: auto;
//         }

//         .hm-action-group {
//           position: relative;
//           z-index: 3;
//           display: flex;
//           align-items: center;
//           justify-content: flex-end;
//           gap: 7px;
//           pointer-events: auto;
//         }

//         .hm-action-button {
//           position: relative;
//           z-index: 4;
//           display: inline-flex;
//           width: 36px;
//           height: 36px;
//           flex: 0 0 36px;
//           align-items: center;
//           justify-content: center;
//           border: 1px solid transparent;
//           border-radius: 9px;
//           background: transparent;
//           color: var(--hm-primary);
//           cursor: pointer;
//           pointer-events: auto;
//           touch-action: manipulation;
//           transition: background .18s ease, color .18s ease, border-color .18s ease;
//         }

//         .hm-action-button:hover {
//           border-color: color-mix(in srgb, var(--hm-primary) 20%, transparent);
//           background: var(--hm-primary-soft);
//         }

//         .hm-action-danger {
//           color: #E11D48;
//         }

//         .hm-action-danger:hover {
//           background: rgba(225,29,72,.12);
//         }

//         /* Focus and disabled states */

//         .helper-management-page button:focus-visible,
//         .hm-modal-backdrop button:focus-visible {
//           outline: 2px solid var(--hm-primary);
//           outline-offset: 2px;
//         }

//         .helper-management-page button:disabled,
//         .hm-modal-backdrop button:disabled {
//           cursor: not-allowed;
//           opacity: .55;
//         }

//         /* Responsive */

//         @media (max-width: 1024px) {
//           .helper-management-page {
//             padding-right: 20px;
//             padding-left: 20px;
//           }
//         }

//         @media (max-width: 640px) {
//           .helper-management-page {
//             padding: 14px 14px 24px;
//           }

//           .hm-page-header {
//             align-items: flex-start;
//             flex-wrap: wrap;
//             gap: 14px;
//             margin-bottom: 20px;
//           }

//           .hm-page-heading {
//             gap: 12px;
//           }

//           .hm-page-icon {
//             width: 46px;
//             height: 46px;
//             min-width: 46px;
//             border-radius: 13px;
//           }

//           .hm-page-heading-text h1 {
//             font-size: 21px;
//           }

//           .hm-page-heading-text p {
//             font-size: 12px;
//           }

//           .hm-refresh-button {
//             margin-left: auto;
//           }

//           .hm-filter-select {
//             min-width: 0;
//             width: 100%;
//           }

//           .hm-modal-backdrop {
//             align-items: flex-start;
//             padding: 10px;
//           }

//           .hm-modal {
//             max-height: calc(100dvh - 20px);
//             margin-top: auto;
//             margin-bottom: auto;
//             border-radius: 16px;
//           }

//           .hm-modal-header,
//           .hm-modal-content {
//             padding: 16px;
//           }

//           .hm-modal-footer {
//             padding: 14px 16px;
//           }

//           .hm-tab {
//             padding: 7px 10px;
//             font-size: 11px;
//           }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .helper-management-page *,
//           .hm-modal-backdrop * {
//             animation-duration: .01ms !important;
//             animation-iteration-count: 1 !important;
//             transition-duration: .01ms !important;
//           }
//         }
//       `}</style>

//       {/* Page heading */}

//       <div className="hm-page-header">
//         <div className="hm-page-heading">
//           <div className="hm-page-icon">
//             <Users />
//           </div>

//           <div className="hm-page-heading-text">
//             <h1>Helper Management</h1>

//             <p>
//               Manage, monitor, and moderate all registered service helpers.
//             </p>
//           </div>
//         </div>

//         <button
//           type="button"
//           onClick={() => void loadData()}
//           disabled={loading}
//           className="hm-refresh-button"
//         >
//           <RefreshCw
//             className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`}
//           />

//           {loading ? 'Refreshing�' : 'Refresh'}
//         </button>
//       </div>

//       {/* Statistics */}

//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
//         <div className="hm-stat-card">
//           <div className="flex items-center justify-between gap-2">
//             <p className="hm-stat-label">Total Helpers</p>

//             <div className="hm-stat-icon">
//               <Users className="h-5 w-5" />
//             </div>
//           </div>

//           <div className="mt-2 flex min-h-[54px] items-end justify-between gap-2">
//             <div>
//               <p className="hm-stat-value">{stats.total}</p>

//               <p className="hm-stat-caption">
//                 Registered on platform
//               </p>
//             </div>

//             <div className="hm-sparkline-wrap">
//               <HelperSparkline
//                 index={0}
//                 color="var(--hm-primary)"
//               />
//             </div>
//           </div>
//         </div>

//         <div className="hm-stat-card">
//           <div className="flex items-center justify-between gap-2">
//             <p className="hm-stat-label">Approved</p>

//             <div className="hm-stat-icon hm-chip-green">
//               <ShieldCheck className="h-5 w-5" />
//             </div>
//           </div>

//           <div className="mt-2 flex min-h-[54px] items-end justify-between gap-2">
//             <div>
//               <p className="hm-stat-value">{stats.approved}</p>

//               <p className="hm-stat-caption">
//                 Active approved helpers
//               </p>
//             </div>

//             <div className="hm-sparkline-wrap">
//               <HelperSparkline index={1} color="#10B981" />
//             </div>
//           </div>
//         </div>

//         <div className="hm-stat-card">
//           <div className="flex items-center justify-between gap-2">
//             <p className="hm-stat-label">Average Rating</p>

//             <div className="hm-stat-icon hm-chip-amber">
//               <Star className="hm-star-icon h-5 w-5" />
//             </div>
//           </div>

//           <div className="mt-2 flex min-h-[54px] items-end justify-between gap-2">
//             <div>
//               <p className="hm-stat-value">
//                 {stats.avgRating > 0
//                   ? stats.avgRating.toFixed(1)
//                   : EMPTY_VALUE}
//               </p>

//               <p className="hm-stat-caption">
//                 Across rated helpers
//               </p>
//             </div>

//             <div className="hm-sparkline-wrap">
//               <HelperSparkline
//                 index={2}
//                 color="var(--hm-accent)"
//               />
//             </div>
//           </div>
//         </div>

//         <div className="hm-stat-card">
//           <div className="flex items-center justify-between gap-2">
//             <p className="hm-stat-label">Deactivated</p>

//             <div className="hm-stat-icon hm-chip-red">
//               <UserX className="h-5 w-5" />
//             </div>
//           </div>

//           <div className="mt-2 flex min-h-[54px] items-end justify-between gap-2">
//             <div>
//               <p className="hm-stat-value">{stats.deactivated}</p>

//               <p className="hm-stat-caption">
//                 Soft-deactivated accounts
//               </p>
//             </div>

//             <div className="hm-sparkline-wrap">
//               <HelperSparkline index={3} color="#E63946" />
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Search, sort and filters */}

//       <div className="hm-panel mt-5 p-4">
//         <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//           <div className="relative w-full sm:max-w-md">
//             <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--hm-muted)]" />

//             <input
//               type="search"
//               placeholder="Search by name, ID, phone, email�"
//               value={search}
//               onChange={(event) => setSearch(event.target.value)}
//               className="hm-filter-input"
//             />

//             {search && (
//               <button
//                 type="button"
//                 onClick={() => setSearch('')}
//                 aria-label="Clear search"
//                 className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[var(--hm-muted)] transition-colors hover:text-[var(--hm-primary)]"
//               >
//                 <X className="h-3.5 w-3.5" />
//               </button>
//             )}
//           </div>

//           <div className="relative w-full sm:w-auto sm:min-w-[210px]">
//             <select
//               value={sortBy}
//               onChange={(event) =>
//                 setSortBy(event.target.value as 'name' | 'rating')
//               }
//               className="hm-filter-select"
//               aria-label="Sort helpers"
//             >
//               <option value="name">Sort: Name (A-Z)</option>
//               <option value="rating">Sort: Rating (High to Low)</option>
//             </select>

//             <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--hm-muted)]" />
//           </div>
//         </div>

//         <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--hm-border)] pt-4">
//           {tabs.map((tab) => {
//             const isActive = statusFilter === tab.key

//             return (
//               <button
//                 key={tab.key}
//                 type="button"
//                 onClick={() => setStatusFilter(tab.key)}
//                 className={`hm-tab ${isActive ? 'hm-tab-active' : ''}`}
//                 aria-pressed={isActive}
//               >
//                 {tab.label}

//                 <span className="hm-tab-count">
//                   {statusCounts[tab.key]}
//                 </span>
//               </button>
//             )
//           })}
//         </div>
//       </div>

//       {/* Error banner */}

//       {error && (
//         <div className="hm-error-banner mt-5">
//           <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />

//           <div className="flex-1">
//             <p className="font-semibold">{error}</p>

//             <button
//               type="button"
//               onClick={() => void loadData()}
//               className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold hover:underline"
//             >
//               <RefreshCw className="h-3.5 w-3.5" />
//               Retry loading helpers
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Helpers table */}

//       <div className="hm-panel mt-5 min-w-0 overflow-hidden">
//         <div className="hm-table-wrap">
//           <table className="hm-table">
//             <thead>
//               <tr>
//                 <th>Helper</th>
//                 <th>Contact</th>
//                 <th>Categories</th>
//                 <th>Rating</th>
//                 <th>Acceptance</th>
//                 <th>Bookings</th>
//                 <th>Status</th>
//                 <th className="text-right">Actions</th>
//               </tr>
//             </thead>

//             <tbody>
//               {loading && helpers.length === 0 ? (
//                 <tr>
//                   <td colSpan={8}>
//                     <div className="flex flex-col items-center justify-center gap-3 py-14 text-center">
//                       <Loader2 className="h-7 w-7 animate-spin text-[var(--hm-primary)]" />

//                       <span className="hm-muted text-sm">
//                         Loading helper directory�
//                       </span>
//                     </div>
//                   </td>
//                 </tr>
//               ) : filtered.length === 0 ? (
//                 <tr>
//                   <td colSpan={8}>
//                     <div className="flex flex-col items-center justify-center py-14 text-center">
//                       <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--hm-primary-soft)] text-[var(--hm-primary)]">
//                         <Users className="h-6 w-6" />
//                       </div>

//                       <p className="text-sm font-semibold">
//                         No helpers found
//                       </p>

//                       <p className="hm-muted mt-1 text-xs">
//                         Try changing your search or selected status filter.
//                       </p>

//                       {(search || statusFilter !== 'ALL') && (
//                         <button
//                           type="button"
//                           onClick={() => {
//                             setSearch('')
//                             setStatusFilter('ALL')
//                           }}
//                           className="mt-3 text-xs font-bold text-[var(--hm-primary)] hover:underline"
//                         >
//                           Clear filters
//                         </button>
//                       )}
//                     </div>
//                   </td>
//                 </tr>
//               ) : (
//                 filtered.map((helper) => {
//                   const categories = helper.categories ?? []

//                   return (
//                     <tr
//                       key={helper.id}
//                       onClick={() => openDetail(helper)}
//                       onKeyDown={(event) => {
//                         if (
//                           event.target === event.currentTarget &&
//                           (event.key === 'Enter' || event.key === ' ')
//                         ) {
//                           event.preventDefault()
//                           openDetail(helper)
//                         }
//                       }}
//                       tabIndex={0}
//                       aria-label={`View details for ${helper.fullName || 'helper'}`}
//                       className="cursor-pointer"
//                     >
//                       <td>
//                         <div className="flex items-center gap-3">
//                           <HelperAvatar helper={helper} />

//                           <div className="min-w-0">
//                             <p className="truncate text-sm font-bold">
//                               {helper.fullName || EMPTY_VALUE}
//                             </p>

//                             <p className="hm-muted mt-0.5 text-xs">
//                               ID: {helper.id || EMPTY_VALUE}

//                               {helper.city ? ` � ${helper.city}` : ''}
//                             </p>
//                           </div>
//                         </div>
//                       </td>

//                       <td>
//                         <div className="max-w-[180px]">
//                           <p className="truncate text-sm">
//                             {helper.phone || EMPTY_VALUE}
//                           </p>

//                           {helper.email && (
//                             <p className="hm-muted mt-0.5 truncate text-xs">
//                               {helper.email}
//                             </p>
//                           )}
//                         </div>
//                       </td>

//                       <td>
//                         {categories.length > 0 ? (
//                           <div className="flex max-w-[180px] flex-wrap gap-1.5">
//                             {categories.slice(0, 2).map((category, index) => (
//                               <span
//                                 key={`${category}-${index}`}
//                                 className="hm-category-chip"
//                               >
//                                 {category}
//                               </span>
//                             ))}

//                             {categories.length > 2 && (
//                               <span className="hm-category-chip">
//                                 +{categories.length - 2}
//                               </span>
//                             )}
//                           </div>
//                         ) : (
//                           <span className="hm-muted text-xs">
//                             {EMPTY_VALUE}
//                           </span>
//                         )}
//                       </td>

//                       <td>
//                         <div className="flex items-center gap-1.5">
//                           <Star className="hm-star-icon h-3.5 w-3.5" />

//                           <span className="text-sm font-bold">
//                             {Number(helper.ratingAverage ?? 0).toFixed(1)}
//                           </span>

//                           <span className="hm-muted text-xs">
//                             ({helper.ratingCount ?? 0})
//                           </span>
//                         </div>
//                       </td>

//                       <td>
//                         <span className="text-sm">
//                           {helper.acceptanceRate != null
//                             ? `${helper.acceptanceRate}%`
//                             : EMPTY_VALUE}
//                         </span>
//                       </td>

//                       <td>
//                         <span className="text-sm font-bold">
//                           {helper.totalBookings ?? 0}
//                         </span>
//                       </td>

//                       <td>
//                         <div className="flex flex-col items-start gap-1.5">
//                           <ApprovalStatusBadge
//                             status={helper.approvalStatus}
//                           />

//                           {isHelperDeactivated(helper) && (
//                             <span className="hm-status hm-status-neutral">
//                               Deactivated
//                             </span>
//                           )}
//                         </div>
//                       </td>

//                       <td
//                         className="hm-action-cell"
//                         onClick={(event) => event.stopPropagation()}
//                         onPointerDown={(event) => event.stopPropagation()}
//                       >
//                         <div
//                           className="hm-action-group"
//                           onClick={(event) => event.stopPropagation()}
//                           onPointerDown={(event) => event.stopPropagation()}
//                         >
//                           <button
//                             type="button"
//                             onPointerDown={(event) => event.stopPropagation()}
//                             onClick={(event) => {
//                               event.preventDefault()
//                               event.stopPropagation()
//                               openDetail(helper)
//                             }}
//                             title="View Details"
//                             aria-label={`View ${helper.fullName || 'helper'}`}
//                             className="hm-action-button"
//                           >
//                             <Eye className="h-4 w-4" />
//                           </button>

//                           {!isHelperDeactivated(helper) ? (
//                             <button
//                               type="button"
//                               onPointerDown={(event) => event.stopPropagation()}
//                               onClick={(event) => {
//                                 event.preventDefault()
//                                 event.stopPropagation()
//                                 openDeactivate(helper)
//                               }}
//                               title="Deactivate Helper"
//                               aria-label={`Deactivate ${helper.fullName || 'helper'}`}
//                               className="hm-action-button hm-action-danger"
//                             >
//                               <UserX className="h-4 w-4" />
//                             </button>
//                           ) : (
//                             <span
//                               title="Account Deactivated"
//                               className="inline-flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-lg opacity-50"
//                             >
//                               <UserX className="h-4 w-4" />
//                             </span>
//                           )}
//                         </div>
//                       </td>
//                     </tr>
//                   )
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>

//         {filtered.length > 0 && (
//           <div className="flex flex-col gap-1 border-t border-[var(--hm-border)] px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
//             <p className="hm-muted text-xs">
//               Showing{' '}
//               <span className="font-bold text-[var(--hm-text)]">
//                 {filtered.length}
//               </span>{' '}
//               of{' '}
//               <span className="font-bold text-[var(--hm-text)]">
//                 {helpers.length}
//               </span>{' '}
//               helpers
//             </p>

//             {loading && (
//               <span className="hm-muted inline-flex items-center gap-1.5 text-xs">
//                 <Loader2 className="h-3.5 w-3.5 animate-spin" />
//                 Updating�
//               </span>
//             )}
//           </div>
//         )}
//       </div>

//       {/* Detail modal */}

//       {detailHelperId && (
//         <DetailModal
//           helperId={detailHelperId}
//           initialData={detailHelperInitial}
//           onClose={closeDetail}
//         />
//       )}

//       {/* Deactivate modal */}

//       {deactivateTarget && (
//         <DeactivateModal
//           helper={deactivateTarget}
//           onClose={() => setDeactivateTarget(null)}
//           onSuccess={handleDeactivateSuccess}
//         />
//       )}
//     </div>
//   )
// }

// import { useCallback, useEffect, useMemo, useState } from 'react'
// import type { ReactNode } from 'react'
// import { createPortal } from 'react-dom'

// import {
//   Users,
//   Search,
//   Star,
//   ShieldCheck,
//   Eye,
//   UserX,
//   AlertCircle,
//   RefreshCw,
//   X,
//   ChevronDown,
//   Phone,
//   Mail,
//   MapPin,
//   Briefcase,
//   Calendar,
//   Clock,
//   Image as ImageIcon,
//   Loader2,
//   Filter,
//   UserRound,
//   Activity,
//   TrendingUp,
// } from 'lucide-react'

// import type {
//   AdminHelper,
//   HelperApprovalStatus,
//   HelperStatusFilter,
// } from '../../types/helper.types'

// import {
//   deactivateHelper,
//   fetchHelper,
//   fetchHelpers,
//   getHelperErrorMessage,
// } from '../../services/helperService'

// import { isActiveApprovedHelper, mapHelperSummary } from '../../services/helperMapper'

// import { getAdminDashboard } from '../../services/dashboardService'
// import type { HelperMetrics } from '../../types/dashboard.types'
// import { API_BASE_URL } from '../../api/apiBaseUrl'

// /* -------------------------------------------------------------------------- */
// /* Constants                                                                  */
// /* -------------------------------------------------------------------------- */

// const EMPTY_VALUE = '�'

// const AVATAR_COLORS = [
//   'bg-blue-500',
//   'bg-violet-500',
//   'bg-emerald-500',
//   'bg-amber-500',
//   'bg-rose-500',
//   'bg-cyan-500',
//   'bg-indigo-500',
//   'bg-teal-500',
// ]

// type SortOption = 'name' | 'rating'

// const HELPER_TABS: {
//   key: HelperStatusFilter
//   label: string
// }[] = [
//   { key: 'ALL', label: 'All Helpers' },
//   { key: 'APPROVED', label: 'Approved' },
//   { key: 'PENDING', label: 'Pending' },
//   { key: 'REJECTED', label: 'Rejected' },
//   { key: 'SUSPENDED', label: 'Suspended' },
//   { key: 'DEACTIVATED', label: 'Deactivated' },
// ]

// /* -------------------------------------------------------------------------- */
// /* Utilities                                                                  */
// /* -------------------------------------------------------------------------- */

// function getAvatarColor(idOrName: string): string {
//   let hash = 0

//   for (let i = 0; i < idOrName.length; i++) {
//     hash = (hash << 5) - hash + idOrName.charCodeAt(i)
//     hash |= 0
//   }

//   return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length]
// }

// function getInitials(name?: string): string {
//   const safeName = (name || '').trim()

//   if (!safeName) return 'H'

//   const parts = safeName.split(/\s+/)

//   if (parts.length === 1) {
//     return parts[0].slice(0, 2).toUpperCase()
//   }

//   return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
// }

// function resolveHelperPhotoUrl(keyOrUrl?: string): string {
//   const trimmed = keyOrUrl?.trim()

//   if (!trimmed) return ''

//   if (
//     trimmed.startsWith('http://') ||
//     trimmed.startsWith('https://') ||
//     trimmed.startsWith('data:image/')
//   ) {
//     return trimmed
//   }

//   if (trimmed.startsWith('/')) {
//     const base = API_BASE_URL.replace(/\/+$/, '')

//     if (base.endsWith('/api/v1') && trimmed.startsWith('/api/v1/')) {
//       return `${base}${trimmed.slice('/api/v1'.length)}`
//     }

//     return `${base}${trimmed}`
//   }

//   return ''
// }

// function formatDate(dateStr?: string): string {
//   if (!dateStr) return EMPTY_VALUE

//   const date = new Date(dateStr)

//   if (Number.isNaN(date.getTime())) return dateStr

//   return date.toLocaleDateString('en-IN', {
//     day: '2-digit',
//     month: 'short',
//     year: 'numeric',
//   })
// }

// function isHelperDeactivated(helper: AdminHelper): boolean {
//   return Boolean(helper.isDeactivated) || helper.accountStatus?.toUpperCase() === 'DEACTIVATED'
// }

// function isPendingApproval(helper: AdminHelper): boolean {
//   const status = helper.approvalStatus?.toUpperCase()

//   return status === 'PENDING' || status === 'PENDING_APPROVAL'
// }

// function isHelperSuspended(helper: AdminHelper): boolean {
//   return (
//     helper.approvalStatus?.toUpperCase() === 'SUSPENDED' ||
//     helper.accountStatus?.toUpperCase() === 'SUSPENDED'
//   )
// }

// function getAccountStatus(helper: AdminHelper): string {
//   if (isHelperDeactivated(helper)) return 'Inactive'

//   const status = helper.accountStatus?.toUpperCase()

//   if (status === 'ACTIVE') return 'Active'
//   if (status === 'SUSPENDED') return 'Suspended'

//   return helper.accountStatus || 'Unknown'
// }

// function getApprovalStatusLabel(status: HelperApprovalStatus): string {
//   const normalized = String(status || '').toUpperCase()

//   if (normalized === 'APPROVED') return 'Approved'

//   if (normalized === 'PENDING' || normalized === 'PENDING_APPROVAL') {
//     return 'Pending Approval'
//   }

//   if (normalized === 'REJECTED') return 'Rejected'
//   if (normalized === 'SUSPENDED') return 'Suspended'

//   return status || 'Unknown'
// }

// function getApprovalStatusClass(status: HelperApprovalStatus): string {
//   const normalized = String(status || '').toUpperCase()

//   if (normalized === 'APPROVED') return 'hm-status-approved'

//   if (normalized === 'PENDING' || normalized === 'PENDING_APPROVAL') {
//     return 'hm-status-pending'
//   }

//   if (normalized === 'REJECTED' || normalized === 'SUSPENDED') {
//     return 'hm-status-rejected'
//   }

//   return 'hm-status-neutral'
// }

// /* -------------------------------------------------------------------------- */
// /* Avatar                                                                     */
// /* -------------------------------------------------------------------------- */

// function HelperAvatar({
//   helper,
//   size = 'md',
// }: {
//   helper: {
//     fullName: string
//     id: string
//     photoObjectKey?: string
//   }
//   size?: 'md' | 'lg'
// }) {
//   const [imgError, setImgError] = useState(false)

//   const sizeClasses = size === 'lg' ? 'h-14 w-14 text-lg' : 'h-10 w-10 text-xs'

//   const fullName = helper.fullName || 'Helper'
//   const avatarSeed = helper.id || fullName
//   const resolvedPhotoUrl = resolveHelperPhotoUrl(helper.photoObjectKey)

//   useEffect(() => {
//     setImgError(false)
//   }, [resolvedPhotoUrl])

//   if (resolvedPhotoUrl && !imgError) {
//     return (
//       <img
//         src={resolvedPhotoUrl}
//         alt={`${fullName} profile`}
//         onError={() => setImgError(true)}
//         className={`${sizeClasses} shrink-0 rounded-full border border-[var(--hm-border)] object-cover shadow-sm`}
//       />
//     )
//   }

//   return (
//     <div
//       className={`${sizeClasses} ${getAvatarColor(
//         avatarSeed,
//       )} flex shrink-0 items-center justify-center rounded-full font-bold text-white shadow-sm`}
//       aria-label={`${fullName} initials`}
//     >
//       {getInitials(fullName)}
//     </div>
//   )
// }

// /* -------------------------------------------------------------------------- */
// /* Approval status                                                            */
// /* -------------------------------------------------------------------------- */

// function ApprovalStatusBadge({ status }: { status: HelperApprovalStatus }) {
//   return (
//     <span className={`hm-status ${getApprovalStatusClass(status)}`}>
//       {getApprovalStatusLabel(status)}
//     </span>
//   )
// }

// function HelperStatusDisplay({ helper }: { helper: AdminHelper }) {
//   if (isHelperDeactivated(helper)) {
//     return <span className="hm-status hm-status-neutral">Deactivated</span>
//   }

//   return <ApprovalStatusBadge status={helper.approvalStatus} />
// }

// /* -------------------------------------------------------------------------- */
// /* Modal wrapper                                                              */
// /* -------------------------------------------------------------------------- */

// function ModalBackdrop({ children }: { children: ReactNode }) {
//   if (typeof document === 'undefined') return null

//   return createPortal(<div className="hm-modal-backdrop">{children}</div>, document.body)
// }

// /* -------------------------------------------------------------------------- */
// /* Detail modal                                                               */
// /* -------------------------------------------------------------------------- */

// interface DetailModalProps {
//   helperId: string
//   initialData?: AdminHelper
//   onClose: () => void
//   onHelperLoaded?: (helper: AdminHelper) => void
// }

// function DetailModal({ helperId, initialData, onClose, onHelperLoaded }: DetailModalProps) {
//   const [helper, setHelper] = useState<AdminHelper | null>(initialData || null)

//   const [loading, setLoading] = useState(!initialData)
//   const [error, setError] = useState<string | null>(null)
//   const [photoFailed, setPhotoFailed] = useState(false)

//   useEffect(() => {
//     setPhotoFailed(false)
//   }, [helperId, helper?.photoObjectKey])

//   const loadDetail = useCallback(async () => {
//     setLoading(true)
//     setError(null)

//     try {
//       const data = await fetchHelper(helperId)

//       setHelper(data)
//       onHelperLoaded?.(data)
//     } catch (err) {
//       setError(getHelperErrorMessage(err))
//     } finally {
//       setLoading(false)
//     }
//   }, [helperId, onHelperLoaded])

//   useEffect(() => {
//     void loadDetail()
//   }, [loadDetail])

//   useEffect(() => {
//     const handleEscape = (event: KeyboardEvent) => {
//       if (event.key === 'Escape') onClose()
//     }

//     window.addEventListener('keydown', handleEscape)

//     return () => {
//       window.removeEventListener('keydown', handleEscape)
//     }
//   }, [onClose])

//   const categories = helper?.categories ?? []

//   return (
//     <ModalBackdrop>
//       <div
//         className="hm-modal hm-detail-modal"
//         role="dialog"
//         aria-modal="true"
//         aria-labelledby="helper-detail-title"
//       >
//         <div className="hm-modal-header">
//           {helper ? (
//             <div className="flex min-w-0 items-center gap-4">
//               <HelperAvatar helper={helper} size="lg" />

//               <div className="min-w-0">
//                 <h2 id="helper-detail-title" className="truncate text-lg font-bold">
//                   {helper.fullName || EMPTY_VALUE}
//                 </h2>

//                 <p className="hm-muted text-sm">Helper ID: {helper.id || EMPTY_VALUE}</p>

//                 <div className="mt-2 flex flex-wrap gap-2">
//                   <HelperStatusDisplay helper={helper} />

//                   {!isHelperDeactivated(helper) &&
//                     helper.accountStatus?.toUpperCase() === 'SUSPENDED' && (
//                       <span className="hm-status hm-status-rejected">Account Suspended</span>
//                     )}
//                 </div>
//               </div>
//             </div>
//           ) : (
//             <div>
//               <h2 id="helper-detail-title" className="text-lg font-bold">
//                 Helper Details
//               </h2>

//               <p className="hm-muted text-sm">ID: {helperId}</p>
//             </div>
//           )}

//           <button
//             type="button"
//             onClick={onClose}
//             aria-label="Close details"
//             className="hm-icon-button"
//           >
//             <X className="h-5 w-5" />
//           </button>
//         </div>

//         <div className="hm-modal-content">
//           {loading && !helper && (
//             <div className="flex flex-col items-center py-14">
//               <Loader2 className="h-8 w-8 animate-spin text-[var(--hm-primary)]" />
//               <p className="hm-muted mt-3 text-sm">Loading helper details�</p>
//             </div>
//           )}

//           {error && (
//             <div className="hm-error-banner">
//               <AlertCircle className="h-5 w-5 shrink-0" />

//               <div>
//                 <p>{error}</p>

//                 <button
//                   type="button"
//                   onClick={() => void loadDetail()}
//                   className="mt-2 text-xs font-semibold underline"
//                 >
//                   Try again
//                 </button>
//               </div>
//             </div>
//           )}

//           {helper && (
//             <div className="space-y-6">
//               <section className="hm-profile-summary">
//                 <div className="hm-profile-summary-icon">
//                   <UserRound className="h-5 w-5" />
//                 </div>

//                 <div className="min-w-0 flex-1">
//                   <p className="text-sm font-bold">{helper.fullName || EMPTY_VALUE}</p>

//                   <p className="hm-muted mt-1 text-xs">{helper.city || 'Location not provided'}</p>
//                 </div>

//                 <div className="text-right">
//                   <p className="hm-muted text-xs">Account</p>
//                   <p className="mt-1 text-sm font-bold">{getAccountStatus(helper)}</p>
//                 </div>
//               </section>

//               <section>
//                 <h3 className="hm-section-heading">Contact information</h3>

//                 <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                   <div className="hm-detail-item">
//                     <Phone />
//                     <span>{helper.phone || EMPTY_VALUE}</span>
//                   </div>

//                   <div className="hm-detail-item">
//                     <Mail />
//                     <span className="break-all">{helper.email || EMPTY_VALUE}</span>
//                   </div>

//                   <div className="hm-detail-item">
//                     <MapPin />
//                     <span>{helper.city || EMPTY_VALUE}</span>
//                   </div>

//                   <div className="hm-detail-item">
//                     <Briefcase />
//                     <span>{helper.experience || EMPTY_VALUE}</span>
//                   </div>

//                   <div className="hm-detail-item">
//                     <Calendar />
//                     <span>Joined: {formatDate(helper.createdAt)}</span>
//                   </div>

//                   <div className="hm-detail-item">
//                     <Clock />
//                     <span>Last active: {formatDate(helper.lastActive)}</span>
//                   </div>
//                 </div>
//               </section>

//               <section className="hm-photo-key">
//                 <div className="flex items-center gap-2 font-semibold">
//                   <ImageIcon className="h-4 w-4 text-[var(--hm-primary)]" />
//                   Profile Photo
//                 </div>

//                 {helper.photoObjectKey ? (
//                   (() => {
//                     const resolvedPhotoUrl = resolveHelperPhotoUrl(helper.photoObjectKey)

//                     return (
//                       <div className="mt-3 flex items-center gap-3">
//                         {resolvedPhotoUrl && !photoFailed ? (
//                           <img
//                             src={resolvedPhotoUrl}
//                             alt={`${helper.fullName} profile`}
//                             onError={() => setPhotoFailed(true)}
//                             className="h-12 w-12 rounded-full border border-[var(--hm-border)] object-cover"
//                           />
//                         ) : (
//                           <div className="hm-photo-placeholder">
//                             <ImageIcon className="h-5 w-5" />
//                           </div>
//                         )}

//                         <div className="min-w-0">
//                           <p className="text-xs font-semibold">
//                             {photoFailed
//                               ? 'Profile photo unavailable'
//                               : resolvedPhotoUrl
//                                 ? 'Verified profile photo'
//                                 : 'Photo uploaded (object key)'}
//                           </p>

//                           <p className="hm-muted mt-1 break-all font-mono text-xs">
//                             {helper.photoObjectKey}
//                           </p>
//                         </div>
//                       </div>
//                     )
//                   })()
//                 ) : (
//                   <p className="hm-muted mt-2 text-sm">No profile photo uploaded</p>
//                 )}
//               </section>

//               <section>
//                 <h3 className="hm-section-heading">Performance overview</h3>

//                 <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
//                   <div className="hm-metric-card">
//                     <div className="hm-metric-icon hm-metric-rating">
//                       <Star className="h-4 w-4" />
//                     </div>

//                     <p className="hm-muted mt-3 text-xs">Rating</p>

//                     <p className="mt-1 text-xl font-bold">
//                       {Number(helper.ratingAverage ?? 0).toFixed(1)}
//                     </p>

//                     <p className="hm-muted text-xs">{helper.ratingCount ?? 0} reviews</p>
//                   </div>

//                   <div className="hm-metric-card">
//                     <div className="hm-metric-icon">
//                       <TrendingUp className="h-4 w-4" />
//                     </div>

//                     <p className="hm-muted mt-3 text-xs">Acceptance</p>

//                     <p className="mt-1 text-xl font-bold">
//                       {helper.acceptanceRate != null ? `${helper.acceptanceRate}%` : EMPTY_VALUE}
//                     </p>

//                     <p className="hm-muted text-xs">Job offers</p>
//                   </div>

//                   <div className="hm-metric-card">
//                     <div className="hm-metric-icon">
//                       <Briefcase className="h-4 w-4" />
//                     </div>

//                     <p className="hm-muted mt-3 text-xs">Bookings</p>

//                     <p className="mt-1 text-xl font-bold">{helper.totalBookings ?? 0}</p>

//                     <p className="hm-muted text-xs">Fulfilled</p>
//                   </div>

//                   <div className="hm-metric-card">
//                     <div className="hm-metric-icon">
//                       <Activity className="h-4 w-4" />
//                     </div>

//                     <p className="hm-muted mt-3 text-xs">Account</p>

//                     <p className="mt-1 text-base font-bold">{getAccountStatus(helper)}</p>

//                     <p className="hm-muted text-xs">Account standing</p>
//                   </div>
//                 </div>
//               </section>

//               <section>
//                 <h3 className="hm-section-heading">Service categories</h3>

//                 {categories.length > 0 ? (
//                   <div className="flex flex-wrap gap-2">
//                     {categories.map((category, index) => (
//                       <span key={`${category}-${index}`} className="hm-category-chip">
//                         {category}
//                       </span>
//                     ))}
//                   </div>
//                 ) : (
//                   <p className="hm-muted text-sm">No service categories available.</p>
//                 )}
//               </section>

//               <section>
//                 <h3 className="hm-section-heading">About</h3>

//                 <div className="hm-about-card">
//                   <p className="hm-muted text-sm leading-6">
//                     {helper.bio || 'No description available.'}
//                   </p>
//                 </div>
//               </section>
//             </div>
//           )}
//         </div>

//         <div className="hm-modal-footer">
//           <button type="button" onClick={onClose} className="hm-secondary-button">
//             Close
//           </button>
//         </div>
//       </div>
//     </ModalBackdrop>
//   )
// }

// /* -------------------------------------------------------------------------- */
// /* Deactivate modal                                                           */
// /* -------------------------------------------------------------------------- */

// interface DeactivateModalProps {
//   helper: AdminHelper
//   onClose: () => void
//   onSuccess: () => void
// }

// function DeactivateModal({ helper, onClose, onSuccess }: DeactivateModalProps) {
//   const [submitting, setSubmitting] = useState(false)
//   const [error, setError] = useState<string | null>(null)

//   const handleDeactivate = async () => {
//     if (submitting) return

//     setError(null)
//     setSubmitting(true)

//     try {
//       await deactivateHelper(helper.id)
//       onSuccess()
//     } catch (err) {
//       setError(getHelperErrorMessage(err))
//     } finally {
//       setSubmitting(false)
//     }
//   }

//   useEffect(() => {
//     const handleEscape = (event: KeyboardEvent) => {
//       if (event.key === 'Escape' && !submitting) {
//         onClose()
//       }
//     }

//     window.addEventListener('keydown', handleEscape)

//     return () => {
//       window.removeEventListener('keydown', handleEscape)
//     }
//   }, [onClose, submitting])

//   return (
//     <ModalBackdrop>
//       <div
//         className="hm-modal max-w-md"
//         role="dialog"
//         aria-modal="true"
//         aria-labelledby="deactivate-helper-title"
//       >
//         <div className="hm-modal-content">
//           <div className="flex items-start gap-4">
//             <div className="hm-deactivate-icon">
//               <UserX className="h-5 w-5" />
//             </div>

//             <div className="flex-1">
//               <h3 id="deactivate-helper-title" className="text-base font-bold">
//                 Deactivate Helper Account
//               </h3>

//               <p className="hm-muted mt-2 text-sm">
//                 Are you sure you want to deactivate{' '}
//                 <span className="font-semibold">{helper.fullName}</span> (ID: {helper.id})?
//               </p>

//               <p className="hm-muted mt-2 text-xs leading-5">
//                 This action will soft-deactivate the account, preventing future bookings while
//                 preserving historical bookings, ratings, and KYC records.
//               </p>
//             </div>
//           </div>

//           {error && (
//             <div className="hm-error-banner mt-5">
//               <AlertCircle className="h-4 w-4 shrink-0" />
//               <span>{error}</span>
//             </div>
//           )}
//         </div>

//         <div className="hm-modal-footer">
//           <button
//             type="button"
//             onClick={onClose}
//             disabled={submitting}
//             className="hm-secondary-button"
//           >
//             Cancel
//           </button>

//           <button
//             type="button"
//             onClick={() => void handleDeactivate()}
//             disabled={submitting}
//             className="hm-danger-solid-button"
//           >
//             {submitting && <Loader2 className="h-4 w-4 animate-spin" />}

//             {submitting ? 'Deactivating�' : 'Deactivate Account'}
//           </button>
//         </div>
//       </div>
//     </ModalBackdrop>
//   )
// }

// /* -------------------------------------------------------------------------- */
// /* Sparkline                                                                  */
// /* -------------------------------------------------------------------------- */

// const HELPER_SPARKLINE_PATHS = [
//   'M2 35 C12 34 15 27 24 28 S38 34 47 23 S61 18 70 13 S84 20 94 12 S108 5 118 3',
//   'M2 34 C12 31 16 24 25 27 S38 30 48 19 S63 23 72 13 S85 16 96 9 S108 12 118 2',
//   'M2 36 C13 32 16 29 25 30 S39 20 48 24 S61 18 71 19 S84 7 94 11 S108 9 118 3',
//   'M2 35 C12 33 18 25 27 29 S40 22 49 24 S61 13 71 16 S84 19 94 9 S107 7 118 2',
// ]

// function HelperSparkline({ index, color }: { index: number; color: string }) {
//   const linePath = HELPER_SPARKLINE_PATHS[index % HELPER_SPARKLINE_PATHS.length]

//   const gradientId = `helper-sparkline-${index}`

//   return (
//     <svg
//       className="hm-sparkline"
//       viewBox="0 0 120 42"
//       preserveAspectRatio="none"
//       aria-hidden="true"
//     >
//       <defs>
//         <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
//           <stop offset="0%" stopColor={color} stopOpacity="0.28" />
//           <stop offset="100%" stopColor={color} stopOpacity="0.015" />
//         </linearGradient>
//       </defs>

//       <path d={`${linePath} L118 42 L2 42 Z`} fill={`url(#${gradientId})`} />

//       <path
//         d={linePath}
//         fill="none"
//         stroke={color}
//         strokeWidth="2"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//       />

//       <circle cx="118" cy="3" r="2.5" fill={color} />
//     </svg>
//   )
// }

// /* -------------------------------------------------------------------------- */
// /* Main page                                                                  */
// /* -------------------------------------------------------------------------- */

// export default function HelperManagement() {
//   const [helpers, setHelpers] = useState<AdminHelper[]>([])
//   const [helperMetrics, setHelperMetrics] = useState<HelperMetrics | null>(null)

//   const [directoryLoaded, setDirectoryLoaded] = useState(false)

//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)

//   const [search, setSearch] = useState('')
//   const [statusFilter, setStatusFilter] = useState<HelperStatusFilter>('ALL')

//   const [sortBy, setSortBy] = useState<SortOption>('name')

//   const [detailHelperId, setDetailHelperId] = useState<string | null>(null)

//   const [detailHelperInitial, setDetailHelperInitial] = useState<AdminHelper | undefined>()

//   const [deactivateTarget, setDeactivateTarget] = useState<AdminHelper | null>(null)

//   /* ------------------------------------------------------------------------ */
//   /* Load directory and dashboard                                             */
//   /* ------------------------------------------------------------------------ */

//   const loadData = useCallback(async () => {
//     setLoading(true)
//     setError(null)

//     try {
//       const [directory, dashboard] = await Promise.allSettled([fetchHelpers(), getAdminDashboard()])

//       const errors: string[] = []

//       if (directory.status === 'fulfilled') {
//         setHelpers(directory.value)
//         setDirectoryLoaded(true)
//       } else {
//         errors.push(getHelperErrorMessage(directory.reason))
//       }

//       if (dashboard.status === 'fulfilled') {
//         setHelperMetrics(dashboard.value.helpers)
//       } else {
//         errors.push(
//           `Dashboard helper metrics are unavailable. ${getHelperErrorMessage(dashboard.reason)}`,
//         )
//       }

//       if (errors.length > 0) {
//         setError(errors.join(' '))
//       }
//     } finally {
//       setLoading(false)
//     }
//   }, [])

//   useEffect(() => {
//     void loadData()
//   }, [loadData])

//   /* ------------------------------------------------------------------------ */
//   /* Statistics                                                               */
//   /* ------------------------------------------------------------------------ */

//   const stats = useMemo(() => {
//     const dashboardStats = mapHelperSummary(helperMetrics)

//     const total = directoryLoaded ? helpers.length : dashboardStats.total

//     const approvedFromDirectory = helpers.filter(
//       (helper) => isActiveApprovedHelper(helper) && !isHelperDeactivated(helper),
//     ).length

//     const deactivatedFromDirectory = helpers.filter(isHelperDeactivated).length

//     const approved = directoryLoaded ? approvedFromDirectory : dashboardStats.approved

//     const deactivated = directoryLoaded ? deactivatedFromDirectory : dashboardStats.deactivated

//     const rated = helpers.filter(
//       (helper) => Number(helper.ratingAverage || 0) > 0 || Number(helper.ratingCount || 0) > 0,
//     )

//     const avgRating =
//       rated.length > 0
//         ? rated.reduce((sum, helper) => sum + Number(helper.ratingAverage || 0), 0) / rated.length
//         : 0

//     return {
//       total,
//       approved,
//       deactivated,
//       avgRating,
//     }
//   }, [helpers, helperMetrics, directoryLoaded])

//   /* ------------------------------------------------------------------------ */
//   /* Status counts                                                            */
//   /* ------------------------------------------------------------------------ */

//   const statusCounts = useMemo<Record<HelperStatusFilter, number>>(
//     () => ({
//       ALL: directoryLoaded ? helpers.length : stats.total,

//       APPROVED: directoryLoaded
//         ? helpers.filter((helper) => isActiveApprovedHelper(helper) && !isHelperDeactivated(helper))
//             .length
//         : 0,

//       PENDING: directoryLoaded
//         ? helpers.filter((helper) => isPendingApproval(helper) && !isHelperDeactivated(helper))
//             .length
//         : 0,

//       REJECTED: directoryLoaded
//         ? helpers.filter(
//             (helper) =>
//               helper.approvalStatus?.toUpperCase() === 'REJECTED' && !isHelperDeactivated(helper),
//           ).length
//         : 0,

//       SUSPENDED: directoryLoaded
//         ? helpers.filter((helper) => isHelperSuspended(helper) && !isHelperDeactivated(helper))
//             .length
//         : 0,

//       DEACTIVATED: directoryLoaded ? helpers.filter(isHelperDeactivated).length : stats.deactivated,
//     }),
//     [helpers, stats, directoryLoaded],
//   )

//   /* ------------------------------------------------------------------------ */
//   /* Search, filter and sorting                                               */
//   /* ------------------------------------------------------------------------ */

//   const filtered = useMemo(() => {
//     let list = [...helpers]

//     if (search.trim()) {
//       const query = search.toLowerCase().trim()

//       list = list.filter((helper) => {
//         const nameMatch = (helper.fullName || '').toLowerCase().includes(query)

//         const idMatch = (helper.id || '').toLowerCase().includes(query)

//         const phoneMatch = helper.phone ? helper.phone.toLowerCase().includes(query) : false

//         const emailMatch = helper.email ? helper.email.toLowerCase().includes(query) : false

//         return nameMatch || idMatch || phoneMatch || emailMatch
//       })
//     }

//     if (statusFilter !== 'ALL') {
//       if (statusFilter === 'DEACTIVATED') {
//         list = list.filter(isHelperDeactivated)
//       } else if (statusFilter === 'APPROVED') {
//         list = list.filter(
//           (helper) => isActiveApprovedHelper(helper) && !isHelperDeactivated(helper),
//         )
//       } else if (statusFilter === 'PENDING') {
//         list = list.filter((helper) => isPendingApproval(helper) && !isHelperDeactivated(helper))
//       } else if (statusFilter === 'SUSPENDED') {
//         list = list.filter((helper) => isHelperSuspended(helper) && !isHelperDeactivated(helper))
//       } else {
//         list = list.filter(
//           (helper) =>
//             helper.approvalStatus?.toUpperCase() === statusFilter && !isHelperDeactivated(helper),
//         )
//       }
//     }

//     list.sort((a, b) => {
//       if (sortBy === 'rating') {
//         return Number(b.ratingAverage || 0) - Number(a.ratingAverage || 0)
//       }

//       return (a.fullName || '').localeCompare(b.fullName || '')
//     })

//     return list
//   }, [helpers, search, statusFilter, sortBy])

//   /* ------------------------------------------------------------------------ */
//   /* Actions                                                                  */
//   /* ------------------------------------------------------------------------ */

//   const openDetail = (helper: AdminHelper) => {
//     setDeactivateTarget(null)
//     setDetailHelperInitial(helper)
//     setDetailHelperId(helper.id)
//   }

//   const closeDetail = useCallback(() => {
//     setDetailHelperId(null)
//     setDetailHelperInitial(undefined)
//   }, [])

//   const handleHelperLoaded = useCallback((freshHelper: AdminHelper) => {
//     setHelpers((previous) =>
//       previous.map((item) => (item.id === freshHelper.id ? freshHelper : item)),
//     )

//     setDetailHelperInitial((current) =>
//       current && current.id === freshHelper.id ? freshHelper : current,
//     )
//   }, [])

//   const openDeactivate = (helper: AdminHelper) => {
//     if (isHelperDeactivated(helper)) return

//     setDetailHelperId(null)
//     setDetailHelperInitial(undefined)
//     setDeactivateTarget(helper)
//   }

//   const handleDeactivateSuccess = () => {
//     setDeactivateTarget(null)
//     void loadData()
//   }

//   const clearFilters = () => {
//     setSearch('')
//     setStatusFilter('ALL')
//     setSortBy('name')
//   }

//   /* ------------------------------------------------------------------------ */
//   /* Render                                                                   */
//   /* ------------------------------------------------------------------------ */

//   return (
//     <div className="helper-management-page">
//       <style>{`
//         :root {
//           --hm-primary: var(--primary-color, var(--color-primary, var(--theme-primary, var(--primary, var(--accent-color, #EC4899)))));
//           --hm-primary-hover: var(--primary-color-hover, color-mix(in srgb, var(--hm-primary) 86%, #000000));
//           --hm-primary-active: var(--primary-color-active, color-mix(in srgb, var(--hm-primary) 72%, #000000));
//           --hm-primary-soft: var(--primary-color-light, color-mix(in srgb, var(--hm-primary) 10%, white));
//           --hm-primary-soft-hover: var(--primary-color-soft-hover, color-mix(in srgb, var(--hm-primary) 17%, white));
//           --hm-primary-border: var(--primary-color-border, color-mix(in srgb, var(--hm-primary) 32%, white));
//           --hm-primary-button-text: var(--primary-foreground, #FFFFFF);
//           --hm-focus-ring: color-mix(in srgb, var(--hm-primary) 22%, transparent);
//           --hm-accent: #F59E0B;
//           --hm-surface: #FFFFFF;
//           --hm-surface-soft: #F8FAFC;
//           --hm-surface-hover: #F1F5F9;
//           --hm-text: #172033;
//           --hm-muted: #64748B;
//           --hm-border: #E2E8F0;
//           --hm-shadow: 0 5px 20px rgba(15,23,42,.035);
//           --hm-shadow-hover: 0 12px 28px rgba(15,23,42,.075);
//         }

//         .dark {
//           color-scheme: dark;
//           --hm-primary: var(
//             --primary-color,
//             var(
//               --color-primary,
//               var(
//                 --theme-primary,
//                 var(--primary, var(--accent-color, #EC4899))
//               )
//             )
//           );
//           --hm-primary-hover: var(--primary-color-hover, color-mix(in srgb, var(--hm-primary) 80%, white));
//           --hm-primary-active: var(--primary-color-active, color-mix(in srgb, var(--hm-primary) 68%, white));
//           --hm-primary-soft: var(--primary-color-light, color-mix(in srgb, var(--hm-primary) 19%, #111827));
//           --hm-primary-soft-hover: var(--primary-color-soft-hover, color-mix(in srgb, var(--hm-primary) 27%, #111827));
//           --hm-primary-border: var(--primary-color-border, color-mix(in srgb, var(--hm-primary) 42%, #1E293B));
//           --hm-primary-button-text: var(--primary-foreground, #FFFFFF);
//           --hm-focus-ring: color-mix(in srgb, var(--hm-primary) 30%, transparent);
//           --hm-accent: #FBBF24;
//           --hm-surface: #172334;
//           --hm-surface-soft: #1E2D40;
//           --hm-surface-hover: #263950;
//           --hm-text: #F1F5F9;
//           --hm-muted: #A3B2C5;
//           --hm-border: #34445A;
//           --hm-shadow: 0 3px 14px rgba(0,0,0,.12);
//           --hm-shadow-hover: 0 12px 28px rgba(0,0,0,.22);
//         }

//         .helper-management-page {
//           position: relative;
//           display: block;
//           width: 100%;
//           max-width: 100%;
//           min-width: 0;
//           min-height: 100%;
//           box-sizing: border-box;
//           padding: 20px 24px 34px;
//           color: var(--hm-text);
//           background: transparent;
//         }

//         .helper-management-page *,
//         .helper-management-page *::before,
//         .helper-management-page *::after {
//           box-sizing: border-box;
//         }

//         .helper-management-page > * { min-width: 0; }
//         .hm-muted { color: var(--hm-muted); }

//         .hm-page-header {
//           display: flex;
//           width: 100%;
//           min-width: 0;
//           align-items: center;
//           justify-content: space-between;
//           gap: 20px;
//           margin-bottom: 24px;
//         }

//         .hm-page-heading {
//           display: flex;
//           min-width: 0;
//           align-items: center;
//           gap: 16px;
//         }

//         .hm-page-icon {
//           display: inline-flex;
//           width: 56px;
//           height: 56px;
//           min-width: 56px;
//           flex-shrink: 0;
//           align-items: center;
//           justify-content: center;
//           border: 1px solid var(--hm-primary-border);
//           border-radius: 17px;
//           background: var(--hm-primary-soft);
//           color: var(--hm-primary);
//           box-shadow: 0 5px 16px var(--hm-focus-ring);
//         }

//         .hm-page-icon svg { width: 26px; height: 26px; }
//         .hm-page-heading-text { min-width: 0; }

//         .hm-page-heading-text h1 {
//           margin: 0;
//           color: var(--hm-text);
//           font-size: 25px;
//           line-height: 1.25;
//           font-weight: 800;
//           letter-spacing: -.035em;
//         }

//         .hm-page-heading-text p {
//           margin: 6px 0 0;
//           color: var(--hm-muted);
//           font-size: 13px;
//           line-height: 1.5;
//         }

//         .hm-panel,
//         .hm-stat-card {
//           min-width: 0;
//           border: 1px solid var(--hm-border);
//           border-radius: 16px;
//           background: var(--hm-surface);
//           color: var(--hm-text);
//           box-shadow: var(--hm-shadow);
//         }

//         .hm-panel {
//           transition: border-color .2s ease, box-shadow .2s ease;
//         }

//         .hm-panel:hover {
//           border-color: var(--hm-primary-border);
//           box-shadow: var(--hm-shadow-hover);
//         }

//         .hm-stat-card {
//           position: relative;
//           min-height: 142px;
//           overflow: hidden;
//           padding: 19px;
//           transition: border-color .2s ease, transform .2s ease, box-shadow .2s ease;
//         }

//         .hm-stat-card:hover {
//           transform: translateY(-3px);
//           border-color: var(--hm-primary-border);
//           box-shadow: var(--hm-shadow-hover);
//         }

//         .hm-stat-icon {
//           display: flex;
//           width: 42px;
//           height: 42px;
//           align-items: center;
//           justify-content: center;
//           border: 1px solid var(--hm-primary-border);
//           border-radius: 13px;
//           background: var(--hm-primary-soft);
//           color: var(--hm-primary);
//         }

//         .hm-stat-value {
//           margin-top: 12px;
//           color: var(--hm-text);
//           font-size: 29px;
//           line-height: 1.1;
//           font-weight: 800;
//           letter-spacing: -.04em;
//         }

//         .hm-stat-label {
//           color: var(--hm-muted);
//           font-size: 12px;
//           font-weight: 700;
//         }

//         .hm-stat-caption {
//           margin-top: 4px;
//           color: var(--hm-muted);
//           font-size: 11px;
//         }

//         .hm-sparkline-wrap {
//           width: 46%;
//           min-width: 60px;
//           max-width: 136px;
//           height: 42px;
//           overflow: hidden;
//         }

//         .hm-sparkline { display: block; width: 100%; height: 100%; }
//         .hm-star-icon { fill: var(--hm-accent); color: var(--hm-accent); }

//         .hm-chip-green { border-color: #A7F3D0; background: #E8F7EF; color: #168653; }
//         .hm-chip-amber { border-color: #FDE68A; background: #FFF5DD; color: #A66F0B; }
//         .hm-chip-red { border-color: #FECDD3; background: #FDECEC; color: #D64545; }

//         .dark .hm-chip-green { border-color: #236B4B; background: #17392D; color: #68D6A0; }
//         .dark .hm-chip-amber { border-color: #80602A; background: #3B3020; color: #F2C46D; }
//         .dark .hm-chip-red { border-color: #883A48; background: #432323; color: #FF8585; }

//         .hm-search-wrap { position: relative; width: 100%; max-width: 480px; }

//         .hm-filter-input,
//         .hm-filter-select {
//           width: 100%;
//           min-height: 44px;
//           border: 1px solid var(--hm-border);
//           border-radius: 11px;
//           background: var(--hm-surface);
//           color: var(--hm-text);
//           font-size: 13px;
//           outline: none;
//           transition: border-color .2s ease, box-shadow .2s ease, background .2s ease;
//         }

//         .hm-filter-input { padding: 10px 40px; }
//         .hm-filter-select { appearance: none; min-width: 210px; padding: 10px 38px 10px 13px; cursor: pointer; }
//         .hm-filter-input::placeholder { color: var(--hm-muted); opacity: .85; }
//         .hm-filter-select option { background: var(--hm-surface); color: var(--hm-text); }

//         .hm-filter-input:hover,
//         .hm-filter-select:hover { border-color: var(--hm-primary); }

//         .hm-filter-input:focus,
//         .hm-filter-select:focus {
//           border-color: var(--hm-primary);
//           box-shadow: 0 0 0 3px var(--hm-focus-ring);
//         }

//         .hm-primary-button,
//         .hm-secondary-button,
//         .hm-danger-button,
//         .hm-danger-solid-button,
//         .hm-refresh-button {
//           display: inline-flex;
//           min-height: 39px;
//           align-items: center;
//           justify-content: center;
//           gap: 8px;
//           border-radius: 11px;
//           padding: 9px 15px;
//           font-size: 12px;
//           font-weight: 750;
//           cursor: pointer;
//           transition: background .18s ease, border-color .18s ease, color .18s ease, transform .18s ease, box-shadow .18s ease;
//         }

//         .hm-primary-button,
//         .hm-refresh-button {
//           border: 1px solid var(--hm-primary);
//           background: var(--hm-primary);
//           color: var(--hm-primary-button-text);
//         }

//         .hm-refresh-button {
//           min-width: 116px;
//           min-height: 43px;
//           flex: 0 0 auto;
//           gap: 9px;
//           padding: 10px 18px;
//           border-radius: 12px;
//           font-size: 13px;
//           white-space: nowrap;
//           box-shadow: 0 3px 9px var(--hm-focus-ring);
//         }

//         .hm-primary-button:hover:not(:disabled),
//         .hm-refresh-button:hover:not(:disabled) {
//           background: var(--hm-primary-hover);
//           border-color: var(--hm-primary-hover);
//           transform: translateY(-1px);
//         }

//         .hm-secondary-button {
//           border: 1px solid var(--hm-border);
//           background: var(--hm-surface);
//           color: var(--hm-text);
//         }

//         .hm-secondary-button:hover:not(:disabled) {
//           border-color: var(--hm-primary);
//           background: var(--hm-primary-soft);
//           color: var(--hm-primary);
//         }

//         .hm-danger-button {
//           border: 1px solid #FECDD3;
//           background: transparent;
//           color: #E11D48;
//         }

//         .hm-danger-button:hover:not(:disabled) { background: #FFF1F2; }
//         .dark .hm-danger-button:hover:not(:disabled) { background: #432323; }

//         .hm-danger-solid-button {
//           border: 1px solid #E11D48;
//           background: #E11D48;
//           color: #FFFFFF;
//         }

//         .hm-danger-solid-button:hover:not(:disabled) {
//           border-color: #BE123C;
//           background: #BE123C;
//         }

//         .hm-icon-button {
//           display: inline-flex;
//           width: 38px;
//           height: 38px;
//           flex-shrink: 0;
//           align-items: center;
//           justify-content: center;
//           border: 1px solid transparent;
//           border-radius: 10px;
//           color: var(--hm-muted);
//           cursor: pointer;
//           transition: all .18s ease;
//         }

//         .hm-icon-button:hover {
//           border-color: var(--hm-primary-border);
//           background: var(--hm-primary-soft);
//           color: var(--hm-primary);
//         }

//         .hm-deactivate-icon {
//           display: flex;
//           width: 44px;
//           height: 44px;
//           flex-shrink: 0;
//           align-items: center;
//           justify-content: center;
//           border-radius: 13px;
//           background: #FDECEC;
//           color: #D64545;
//         }

//         .dark .hm-deactivate-icon { background: #432323; color: #FF8585; }

//         .hm-status {
//           display: inline-flex;
//           width: fit-content;
//           align-items: center;
//           border: 1px solid transparent;
//           border-radius: 999px;
//           padding: 5px 10px;
//           font-size: 10px;
//           font-weight: 750;
//           line-height: 1.2;
//           white-space: nowrap;
//         }

//         .hm-status-approved { border-color: #A7F3D0; background: #ECFDF5; color: #047857; }
//         .hm-status-pending { border-color: #FDE68A; background: #FFFBEB; color: #B45309; }
//         .hm-status-rejected { border-color: #FECDD3; background: #FFF1F2; color: #BE123C; }
//         .hm-status-neutral { border-color: var(--hm-border); background: var(--hm-surface-soft); color: var(--hm-muted); }

//         .dark .hm-status-approved { border-color: #236B4B; background: #17392D; color: #68D6A0; }
//         .dark .hm-status-pending { border-color: #80602A; background: #3B3020; color: #F2C46D; }
//         .dark .hm-status-rejected { border-color: #883A48; background: #432323; color: #FF8585; }

//         .hm-category-chip {
//           display: inline-flex;
//           align-items: center;
//           border: 1px solid var(--hm-primary-border);
//           border-radius: 999px;
//           padding: 5px 10px;
//           background: var(--hm-primary-soft);
//           color: var(--hm-primary);
//           font-size: 11px;
//           font-weight: 700;
//           line-height: 1.35;
//         }

//         .hm-error-banner {
//           display: flex;
//           align-items: flex-start;
//           gap: 10px;
//           border: 1px solid #FECDD3;
//           border-radius: 12px;
//           padding: 13px;
//           background: #FFF1F2;
//           color: #BE123C;
//           font-size: 12px;
//         }

//         .dark .hm-error-banner {
//           border-color: #881337;
//           background: rgba(136,19,55,.22);
//           color: #FDA4AF;
//         }

//         .hm-profile-summary {
//           display: flex;
//           align-items: center;
//           gap: 13px;
//           border: 1px solid var(--hm-primary-border);
//           border-radius: 14px;
//           padding: 15px;
//           background: var(--hm-primary-soft);
//         }

//         .hm-profile-summary-icon {
//           display: flex;
//           width: 40px;
//           height: 40px;
//           flex-shrink: 0;
//           align-items: center;
//           justify-content: center;
//           border-radius: 12px;
//           background: var(--hm-surface);
//           color: var(--hm-primary);
//         }

//         .hm-modal-backdrop {
//           position: fixed;
//           z-index: 999999;
//           inset: 0;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           overflow-x: hidden;
//           overflow-y: auto;
//           padding: 16px;
//           background: rgba(12,10,25,.68);
//           backdrop-filter: blur(8px);
//           overscroll-behavior: contain;
//         }

//         .hm-modal {
//           display: flex;
//           width: 100%;
//           max-width: 560px;
//           max-height: calc(100dvh - 32px);
//           min-height: 0;
//           flex: 0 1 auto;
//           flex-direction: column;
//           margin: auto;
//           overflow: hidden;
//           border: 1px solid var(--hm-border);
//           border-radius: 20px;
//           background: var(--hm-surface);
//           color: var(--hm-text);
//           box-shadow: 0 24px 70px rgba(0,0,0,.3);
//         }

//         .hm-detail-modal { max-width: 700px; }

//         .hm-modal-header {
//           display: flex;
//           flex-shrink: 0;
//           align-items: flex-start;
//           justify-content: space-between;
//           gap: 16px;
//           padding: 20px 24px;
//           border-bottom: 1px solid var(--hm-border);
//           background: var(--hm-surface);
//         }

//         .hm-modal-content {
//           flex: 1 1 auto;
//           min-height: 0;
//           overflow-x: hidden;
//           overflow-y: auto;
//           overscroll-behavior: contain;
//           -webkit-overflow-scrolling: touch;
//           padding: 24px;
//           background: var(--hm-surface);
//           color: var(--hm-text);
//         }

//         .hm-modal-footer {
//           display: flex;
//           flex-shrink: 0;
//           align-items: center;
//           justify-content: flex-end;
//           gap: 12px;
//           padding: 16px 24px;
//           border-top: 1px solid var(--hm-border);
//           background: var(--hm-surface-soft);
//         }

//         .hm-section-heading {
//           margin-bottom: 13px;
//           color: var(--hm-muted);
//           font-size: 11px;
//           font-weight: 800;
//           letter-spacing: .1em;
//           text-transform: uppercase;
//         }

//         .hm-detail-item {
//           display: flex;
//           min-width: 0;
//           align-items: center;
//           gap: 10px;
//           color: var(--hm-text);
//           font-size: 13px;
//         }

//         .hm-detail-item svg {
//           width: 16px;
//           height: 16px;
//           flex-shrink: 0;
//           color: var(--hm-primary);
//         }

//         .hm-photo-key,
//         .hm-metric-card,
//         .hm-about-card {
//           padding: 15px;
//           border: 1px solid var(--hm-border);
//           border-radius: 13px;
//           background: var(--hm-surface-soft);
//           color: var(--hm-text);
//         }

//         .hm-photo-placeholder {
//           display: flex;
//           width: 48px;
//           height: 48px;
//           flex-shrink: 0;
//           align-items: center;
//           justify-content: center;
//           border: 1px solid var(--hm-primary-border);
//           border-radius: 50%;
//           background: var(--hm-primary-soft);
//           color: var(--hm-primary);
//         }

//         .hm-metric-icon {
//           display: flex;
//           width: 33px;
//           height: 33px;
//           align-items: center;
//           justify-content: center;
//           border-radius: 10px;
//           background: var(--hm-primary-soft);
//           color: var(--hm-primary);
//         }

//         .hm-metric-rating { background: #FFF5DD; color: #D18A0B; }
//         .dark .hm-metric-rating { background: #3B3020; color: #F2C46D; }

//         .hm-table-wrap {
//           position: relative;
//           width: 100%;
//           max-width: 100%;
//           overflow-x: auto;
//           overflow-y: hidden;
//           -webkit-overflow-scrolling: touch;
//           overscroll-behavior-x: contain;
//         }

//         .hm-table {
//           width: 100%;
//           min-width: 960px;
//           border-collapse: separate;
//           border-spacing: 0;
//           color: var(--hm-text);
//         }

//         .hm-table thead { background: var(--hm-surface-soft); }

//         .hm-table th {
//           padding: 14px 18px;
//           border-bottom: 1px solid var(--hm-border);
//           background: var(--hm-surface-soft);
//           color: var(--hm-muted);
//           text-align: left;
//           font-size: 10px;
//           font-weight: 800;
//           letter-spacing: .08em;
//           text-transform: uppercase;
//           white-space: nowrap;
//         }

//         .hm-table td {
//           padding: 15px 18px;
//           border-bottom: 1px solid var(--hm-border);
//           vertical-align: middle;
//         }

//         .hm-table tbody tr {
//           background: var(--hm-surface);
//           transition: background .18s ease;
//         }

//         .hm-table tbody tr:hover {
//           background: color-mix(in srgb, var(--hm-primary) 6%, var(--hm-surface));
//         }

//         .hm-table tbody tr:last-child td { border-bottom: 0; }
//         .hm-table tbody tr:focus-visible { outline: 2px solid var(--hm-primary); outline-offset: -2px; }

//         .hm-tabs {
//           display: flex;
//           flex-wrap: wrap;
//           gap: 8px;
//           border-top: 1px solid var(--hm-border);
//           padding-top: 15px;
//         }

//         .hm-tab {
//           display: inline-flex;
//           align-items: center;
//           gap: 7px;
//           border: 1px solid transparent;
//           border-radius: 10px;
//           padding: 9px 12px;
//           color: var(--hm-muted);
//           font-size: 12px;
//           font-weight: 700;
//           transition: background .18s ease, color .18s ease, border-color .18s ease;
//           cursor: pointer;
//         }

//         .hm-tab:hover {
//           border-color: var(--hm-primary-border);
//           background: var(--hm-primary-soft);
//           color: var(--hm-primary);
//         }

//         .hm-tab-active,
//         .hm-tab-active:hover {
//           border-color: var(--hm-primary);
//           background: var(--hm-primary);
//           color: var(--hm-primary-button-text);
//         }

//         .hm-tab-count {
//           border-radius: 999px;
//           padding: 3px 7px;
//           background: var(--hm-surface-soft);
//           color: var(--hm-muted);
//           font-size: 10px;
//           font-weight: 800;
//         }

//         .hm-tab-active .hm-tab-count {
//           background: rgba(255,255,255,.2);
//           color: inherit;
//         }

//         .hm-action-cell { position: relative; z-index: 2; pointer-events: auto; }

//         .hm-action-group {
//           position: relative;
//           z-index: 3;
//           display: flex;
//           align-items: center;
//           justify-content: flex-end;
//           gap: 7px;
//           pointer-events: auto;
//         }

//         .hm-action-button {
//           position: relative;
//           z-index: 4;
//           display: inline-flex;
//           width: 36px;
//           height: 36px;
//           flex: 0 0 36px;
//           align-items: center;
//           justify-content: center;
//           border: 1px solid transparent;
//           border-radius: 9px;
//           background: transparent;
//           color: var(--hm-primary);
//           cursor: pointer;
//           pointer-events: auto;
//           touch-action: manipulation;
//           transition: background .18s ease, color .18s ease, border-color .18s ease;
//         }

//         .hm-action-button:hover {
//           border-color: var(--hm-primary-border);
//           background: var(--hm-primary-soft);
//         }

//         .hm-action-danger { color: #E11D48; }

//         .hm-action-danger:hover {
//           border-color: #FECDD3;
//           background: rgba(225,29,72,.1);
//         }

//         .hm-empty-icon {
//           display: flex;
//           width: 52px;
//           height: 52px;
//           align-items: center;
//           justify-content: center;
//           border: 1px solid var(--hm-primary-border);
//           border-radius: 16px;
//           background: var(--hm-primary-soft);
//           color: var(--hm-primary);
//         }

//         .helper-management-page button:focus-visible,
//         .hm-modal-backdrop button:focus-visible {
//           outline: 2px solid var(--hm-primary);
//           outline-offset: 2px;
//         }

//         .helper-management-page button:disabled,
//         .hm-modal-backdrop button:disabled {
//           cursor: not-allowed;
//           opacity: .55;
//         }

//         @media (max-width: 1024px) {
//           .helper-management-page {
//             padding-right: 20px;
//             padding-left: 20px;
//           }
//         }

//         @media (max-width: 640px) {
//           .helper-management-page { padding: 14px 14px 24px; }

//           .hm-page-header {
//             align-items: flex-start;
//             flex-wrap: wrap;
//             gap: 14px;
//             margin-bottom: 20px;
//           }

//           .hm-page-heading { gap: 12px; }

//           .hm-page-icon {
//             width: 46px;
//             height: 46px;
//             min-width: 46px;
//             border-radius: 13px;
//           }

//           .hm-page-heading-text h1 { font-size: 21px; }
//           .hm-page-heading-text p { font-size: 12px; }
//           .hm-refresh-button { margin-left: auto; }
//           .hm-search-wrap { max-width: none; }
//           .hm-filter-select { min-width: 0; width: 100%; }

//           .hm-modal-backdrop {
//             align-items: flex-start;
//             padding: 10px;
//           }

//           .hm-modal {
//             max-height: calc(100dvh - 20px);
//             margin-top: auto;
//             margin-bottom: auto;
//             border-radius: 16px;
//           }

//           .hm-modal-header,
//           .hm-modal-content { padding: 16px; }

//           .hm-modal-footer { padding: 14px 16px; }
//           .hm-tab { padding: 8px 10px; font-size: 11px; }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .helper-management-page *,
//           .hm-modal-backdrop * {
//             animation-duration: .01ms !important;
//             animation-iteration-count: 1 !important;
//             transition-duration: .01ms !important;
//           }
//         }
//       `}</style>

//       {/* Header */}

//       <div className="hm-page-header">
//         <div className="hm-page-heading">
//           <div className="hm-page-icon">
//             <Users />
//           </div>

//           <div className="hm-page-heading-text">
//             <h1>Helper Management</h1>
//             <p>Manage, monitor, and moderate all registered service helpers.</p>
//           </div>
//         </div>

//         <button
//           type="button"
//           onClick={() => void loadData()}
//           disabled={loading}
//           className="hm-refresh-button"
//           aria-label="Refresh helper directory"
//         >
//           <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
//           {loading ? 'Refreshing�' : 'Refresh'}
//         </button>
//       </div>

//       {/* Statistics */}

//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
//         <div className="hm-stat-card">
//           <div className="flex items-center justify-between gap-2">
//             <p className="hm-stat-label">Total Helpers</p>
//             <div className="hm-stat-icon">
//               <Users className="h-5 w-5" />
//             </div>
//           </div>

//           <div className="mt-2 flex min-h-[54px] items-end justify-between gap-2">
//             <div>
//               <p className="hm-stat-value">{stats.total}</p>
//               <p className="hm-stat-caption">Registered on platform</p>
//             </div>

//             <div className="hm-sparkline-wrap">
//               <HelperSparkline index={0} color="var(--hm-primary)" />
//             </div>
//           </div>
//         </div>

//         <div className="hm-stat-card">
//           <div className="flex items-center justify-between gap-2">
//             <p className="hm-stat-label">Approved</p>
//             <div className="hm-stat-icon hm-chip-green">
//               <ShieldCheck className="h-5 w-5" />
//             </div>
//           </div>

//           <div className="mt-2 flex min-h-[54px] items-end justify-between gap-2">
//             <div>
//               <p className="hm-stat-value">{stats.approved}</p>
//               <p className="hm-stat-caption">Active approved helpers</p>
//             </div>

//             <div className="hm-sparkline-wrap">
//               <HelperSparkline index={1} color="#10B981" />
//             </div>
//           </div>
//         </div>

//         <div className="hm-stat-card">
//           <div className="flex items-center justify-between gap-2">
//             <p className="hm-stat-label">Average Rating</p>
//             <div className="hm-stat-icon hm-chip-amber">
//               <Star className="hm-star-icon h-5 w-5" />
//             </div>
//           </div>

//           <div className="mt-2 flex min-h-[54px] items-end justify-between gap-2">
//             <div>
//               <p className="hm-stat-value">
//                 {stats.avgRating > 0 ? stats.avgRating.toFixed(1) : EMPTY_VALUE}
//               </p>
//               <p className="hm-stat-caption">Across rated helpers</p>
//             </div>

//             <div className="hm-sparkline-wrap">
//               <HelperSparkline index={2} color="var(--hm-accent)" />
//             </div>
//           </div>
//         </div>

//         <div className="hm-stat-card">
//           <div className="flex items-center justify-between gap-2">
//             <p className="hm-stat-label">Deactivated</p>
//             <div className="hm-stat-icon hm-chip-red">
//               <UserX className="h-5 w-5" />
//             </div>
//           </div>

//           <div className="mt-2 flex min-h-[54px] items-end justify-between gap-2">
//             <div>
//               <p className="hm-stat-value">{stats.deactivated}</p>
//               <p className="hm-stat-caption">Soft-deactivated accounts</p>
//             </div>

//             <div className="hm-sparkline-wrap">
//               <HelperSparkline index={3} color="#E63946" />
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Search, sorting and filters */}

//       <div className="hm-panel mt-5 p-4">
//         <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//           <div className="hm-search-wrap">
//             <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--hm-muted)]" />

//             <input
//               type="search"
//               placeholder="Search by name, ID, phone, email�"
//               value={search}
//               onChange={(event) => setSearch(event.target.value)}
//               className="hm-filter-input"
//               aria-label="Search helpers"
//             />

//             {search && (
//               <button
//                 type="button"
//                 onClick={() => setSearch('')}
//                 aria-label="Clear search"
//                 className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[var(--hm-muted)] transition-colors hover:text-[var(--hm-primary)]"
//               >
//                 <X className="h-3.5 w-3.5" />
//               </button>
//             )}
//           </div>

//           <div className="relative w-full sm:w-auto sm:min-w-[210px]">
//             <select
//               value={sortBy}
//               onChange={(event) => setSortBy(event.target.value as SortOption)}
//               className="hm-filter-select"
//               aria-label="Sort helpers"
//             >
//               <option value="name">Sort: Name (A-Z)</option>
//               <option value="rating">Sort: Rating (High to Low)</option>
//             </select>

//             <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--hm-muted)]" />
//           </div>
//         </div>

//         <div className="hm-tabs mt-4">
//           {HELPER_TABS.map((tab) => {
//             const isActive = statusFilter === tab.key

//             return (
//               <button
//                 key={tab.key}
//                 type="button"
//                 onClick={() => setStatusFilter(tab.key)}
//                 className={`hm-tab ${isActive ? 'hm-tab-active' : ''}`}
//                 aria-pressed={isActive}
//               >
//                 {tab.label}
//                 <span className="hm-tab-count">{statusCounts[tab.key]}</span>
//               </button>
//             )
//           })}
//         </div>

//         {(search || statusFilter !== 'ALL' || sortBy !== 'name') && (
//           <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
//             <p className="hm-muted text-xs">
//               <Filter className="mr-1 inline h-3.5 w-3.5" />
//               Filters are currently applied.
//             </p>

//             <button
//               type="button"
//               onClick={clearFilters}
//               className="text-xs font-bold text-[var(--hm-primary)] hover:underline"
//             >
//               Clear all filters
//             </button>
//           </div>
//         )}
//       </div>

//       {/* Error banner */}

//       {error && (
//         <div className="hm-error-banner mt-5">
//           <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />

//           <div className="flex-1">
//             <p className="font-semibold">{error}</p>

//             <button
//               type="button"
//               onClick={() => void loadData()}
//               className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold hover:underline"
//             >
//               <RefreshCw className="h-3.5 w-3.5" />
//               Retry loading helpers
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Helpers table */}

//       <div className="hm-panel mt-5 min-w-0 overflow-hidden">
//         <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hm-border)] px-5 py-4">
//           <div>
//             <h2 className="text-sm font-bold">Helper Directory</h2>
//             <p className="hm-muted mt-1 text-xs">Review helper profiles and account status.</p>
//           </div>

//           <div className="hm-muted flex items-center gap-2 text-xs">
//             <Users className="h-4 w-4" />
//             {directoryLoaded ? `${helpers.length} helpers` : 'Directory not loaded'}
//           </div>
//         </div>

//         <div className="hm-table-wrap">
//           <table className="hm-table">
//             <thead>
//               <tr>
//                 <th>Helper</th>
//                 <th>Contact</th>
//                 <th>Categories</th>
//                 <th>Rating</th>
//                 <th>Acceptance</th>
//                 <th>Bookings</th>
//                 <th>Status</th>
//                 <th className="text-right">Actions</th>
//               </tr>
//             </thead>

//             <tbody>
//               {loading && helpers.length === 0 ? (
//                 <tr>
//                   <td colSpan={8}>
//                     <div className="flex flex-col items-center justify-center gap-3 py-14 text-center">
//                       <Loader2 className="h-7 w-7 animate-spin text-[var(--hm-primary)]" />
//                       <span className="hm-muted text-sm">Loading helper directory�</span>
//                     </div>
//                   </td>
//                 </tr>
//               ) : !directoryLoaded && helpers.length === 0 ? (
//                 <tr>
//                   <td colSpan={8}>
//                     <div className="flex flex-col items-center justify-center py-14 text-center">
//                       <div className="hm-empty-icon mb-3">
//                         <AlertCircle className="h-6 w-6" />
//                       </div>

//                       <p className="text-sm font-semibold">Helper directory unavailable</p>

//                       <p className="hm-muted mt-1 text-xs">
//                         The helper directory could not be loaded. Please try again.
//                       </p>

//                       <button
//                         type="button"
//                         onClick={() => void loadData()}
//                         className="hm-primary-button mt-4"
//                       >
//                         <RefreshCw className="h-4 w-4" />
//                         Try again
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ) : filtered.length === 0 ? (
//                 <tr>
//                   <td colSpan={8}>
//                     <div className="flex flex-col items-center justify-center py-14 text-center">
//                       <div className="hm-empty-icon mb-3">
//                         <Users className="h-6 w-6" />
//                       </div>

//                       <p className="text-sm font-semibold">No helpers found</p>

//                       <p className="hm-muted mt-1 text-xs">
//                         Try changing your search or selected status filter.
//                       </p>

//                       {(search || statusFilter !== 'ALL') && (
//                         <button
//                           type="button"
//                           onClick={clearFilters}
//                           className="mt-3 text-xs font-bold text-[var(--hm-primary)] hover:underline"
//                         >
//                           Clear filters
//                         </button>
//                       )}
//                     </div>
//                   </td>
//                 </tr>
//               ) : (
//                 filtered.map((helper) => {
//                   const categories = helper.categories ?? []

//                   return (
//                     <tr
//                       key={helper.id}
//                       onClick={() => openDetail(helper)}
//                       onKeyDown={(event) => {
//                         if (
//                           event.target === event.currentTarget &&
//                           (event.key === 'Enter' || event.key === ' ')
//                         ) {
//                           event.preventDefault()
//                           openDetail(helper)
//                         }
//                       }}
//                       tabIndex={0}
//                       aria-label={`View details for ${helper.fullName || 'helper'}`}
//                       className="cursor-pointer"
//                     >
//                       <td>
//                         <div className="flex items-center gap-3">
//                           <HelperAvatar helper={helper} />

//                           <div className="min-w-0">
//                             <p className="truncate text-sm font-bold">
//                               {helper.fullName || EMPTY_VALUE}
//                             </p>

//                             <p className="hm-muted mt-0.5 text-xs">
//                               ID: {helper.id || EMPTY_VALUE}
//                               {helper.city ? ` � ${helper.city}` : ''}
//                             </p>
//                           </div>
//                         </div>
//                       </td>

//                       <td>
//                         <div className="max-w-[190px]">
//                           <p className="truncate text-sm">{helper.phone || EMPTY_VALUE}</p>

//                           {helper.email && (
//                             <p className="hm-muted mt-0.5 truncate text-xs">{helper.email}</p>
//                           )}
//                         </div>
//                       </td>

//                       <td>
//                         {categories.length > 0 ? (
//                           <div className="flex max-w-[190px] flex-wrap gap-1.5">
//                             {categories.slice(0, 2).map((category, index) => (
//                               <span key={`${category}-${index}`} className="hm-category-chip">
//                                 {category}
//                               </span>
//                             ))}

//                             {categories.length > 2 && (
//                               <span className="hm-category-chip">+{categories.length - 2}</span>
//                             )}
//                           </div>
//                         ) : (
//                           <span className="hm-muted text-xs">{EMPTY_VALUE}</span>
//                         )}
//                       </td>

//                       <td>
//                         <div className="flex items-center gap-1.5">
//                           <Star className="hm-star-icon h-3.5 w-3.5" />

//                           <span className="text-sm font-bold">
//                             {Number(helper.ratingAverage ?? 0).toFixed(1)}
//                           </span>

//                           <span className="hm-muted text-xs">({helper.ratingCount ?? 0})</span>
//                         </div>
//                       </td>

//                       <td>
//                         <span className="text-sm">
//                           {helper.acceptanceRate != null
//                             ? `${helper.acceptanceRate}%`
//                             : EMPTY_VALUE}
//                         </span>
//                       </td>

//                       <td>
//                         <span className="text-sm font-bold">{helper.totalBookings ?? 0}</span>
//                       </td>

//                       <td>
//                         <div className="flex flex-col items-start gap-1.5">
//                           <HelperStatusDisplay helper={helper} />

//                           {!isHelperDeactivated(helper) &&
//                             helper.accountStatus?.toUpperCase() === 'SUSPENDED' &&
//                             helper.approvalStatus?.toUpperCase() !== 'SUSPENDED' && (
//                               <span className="hm-status hm-status-rejected">
//                                 Account Suspended
//                               </span>
//                             )}
//                         </div>
//                       </td>

//                       <td
//                         className="hm-action-cell"
//                         onClick={(event) => event.stopPropagation()}
//                         onPointerDown={(event) => event.stopPropagation()}
//                       >
//                         <div
//                           className="hm-action-group"
//                           onClick={(event) => event.stopPropagation()}
//                           onPointerDown={(event) => event.stopPropagation()}
//                         >
//                           <button
//                             type="button"
//                             onPointerDown={(event) => event.stopPropagation()}
//                             onClick={(event) => {
//                               event.preventDefault()
//                               event.stopPropagation()
//                               openDetail(helper)
//                             }}
//                             title="View Details"
//                             aria-label={`View ${helper.fullName || 'helper'}`}
//                             className="hm-action-button"
//                           >
//                             <Eye className="h-4 w-4" />
//                           </button>

//                           {!isHelperDeactivated(helper) ? (
//                             <button
//                               type="button"
//                               onPointerDown={(event) => event.stopPropagation()}
//                               onClick={(event) => {
//                                 event.preventDefault()
//                                 event.stopPropagation()
//                                 openDeactivate(helper)
//                               }}
//                               title="Deactivate Helper"
//                               aria-label={`Deactivate ${helper.fullName || 'helper'}`}
//                               className="hm-action-button hm-action-danger"
//                             >
//                               <UserX className="h-4 w-4" />
//                             </button>
//                           ) : (
//                             <span
//                               title="Account Deactivated"
//                               aria-label="Account deactivated"
//                               className="inline-flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-lg opacity-50"
//                             >
//                               <UserX className="h-4 w-4" />
//                             </span>
//                           )}
//                         </div>
//                       </td>
//                     </tr>
//                   )
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>

//         <div className="flex flex-col gap-2 border-t border-[var(--hm-border)] px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
//           <p className="hm-muted text-xs">
//             Showing <span className="font-bold text-[var(--hm-text)]">{filtered.length}</span> of{' '}
//             <span className="font-bold text-[var(--hm-text)]">{helpers.length}</span> helpers
//           </p>

//           {loading && (
//             <span className="hm-muted inline-flex items-center gap-1.5 text-xs">
//               <Loader2 className="h-3.5 w-3.5 animate-spin" />
//               Updating�
//             </span>
//           )}
//         </div>
//       </div>

//       {/* Detail modal */}

//       {detailHelperId && (
//         <DetailModal
//           helperId={detailHelperId}
//           initialData={detailHelperInitial}
//           onClose={closeDetail}
//           onHelperLoaded={handleHelperLoaded}
//         />
//       )}

//       {/* Deactivate modal */}

//       {deactivateTarget && (
//         <DeactivateModal
//           helper={deactivateTarget}
//           onClose={() => setDeactivateTarget(null)}
//           onSuccess={handleDeactivateSuccess}
//         />
//       )}
//     </div>
//   )
// }

import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'

import {
  Users,
  Search,
  Star,
  ShieldCheck,
  Eye,
  UserX,
  UserCheck,
  AlertCircle,
  RefreshCw,
  X,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  Briefcase,
  Calendar,
  Clock,
  Image as ImageIcon,
  Loader2,
  Filter,
  UserRound,
  Activity,
  TrendingUp,
} from 'lucide-react'

import type {
  AdminHelper,
  HelperApprovalStatus,
  HelperStatusFilter,
} from '../../types/helper.types'

import {
  deactivateHelper,
  reactivateHelper,
  fetchHelper,
  fetchHelpers,
  getHelperErrorMessage,
} from '../../services/helperService'

import { isActiveApprovedHelper, mapHelperSummary } from '../../services/helperMapper'

import { getAdminDashboard } from '../../services/dashboardService'
import type { HelperMetrics } from '../../types/dashboard.types'
import { API_BASE_URL } from '../../api/apiBaseUrl'

const EMPTY_VALUE = '�'

const AVATAR_COLORS = [
  'bg-blue-500',
  'bg-violet-500',
  'bg-emerald-500',
  'bg-amber-500',
  'bg-rose-500',
  'bg-cyan-500',
  'bg-indigo-500',
  'bg-teal-500',
]

type SortOption = 'name' | 'rating'

const HELPER_TABS: { key: HelperStatusFilter; label: string }[] = [
  { key: 'ALL', label: 'All Helpers' },
  { key: 'APPROVED', label: 'Approved' },
  { key: 'PENDING', label: 'Pending' },
  { key: 'REJECTED', label: 'Rejected' },
  { key: 'SUSPENDED', label: 'Suspended' },
  { key: 'DEACTIVATED', label: 'Deactivated' },
]

function getAvatarColor(idOrName: string): string {
  let hash = 0

  for (let i = 0; i < idOrName.length; i++) {
    hash = (hash << 5) - hash + idOrName.charCodeAt(i)
    hash |= 0
  }

  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length]
}

function getInitials(name?: string): string {
  const safeName = (name || '').trim()
  if (!safeName) return 'H'

  const parts = safeName.split(/\s+/)

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase()
  }

  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}
function resolveHelperPhotoUrl(helper: { id: string; photoObjectKey?: string }): string {
  const keyOrUrl = helper.photoObjectKey?.trim()

  if (!keyOrUrl) return ''

  if (
    keyOrUrl.startsWith('http://') ||
    keyOrUrl.startsWith('https://') ||
    keyOrUrl.startsWith('data:image/')
  ) {
    return keyOrUrl
  }

  const base = API_BASE_URL.replace(/\/+$/, '')
  const photoEndpoint = `/public/helpers/${encodeURIComponent(helper.id)}/profile-picture`

  if (base.endsWith('/api/v1')) {
    return `${base}${photoEndpoint}`
  }

  return `${base}/api/v1${photoEndpoint}`
}

function formatDate(dateStr?: string): string {
  if (!dateStr) return EMPTY_VALUE

  const date = new Date(dateStr)

  if (Number.isNaN(date.getTime())) return dateStr

  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

function isHelperDeactivated(helper: AdminHelper): boolean {
  const accountStatus = String(helper.accountStatus || '').toUpperCase()

  if (accountStatus) {
    return accountStatus === 'DEACTIVATED'
  }

  return Boolean(helper.isDeactivated)
}

/**
 * Reactivation is allowed only when both backend conditions match:
 * approval_status = APPROVED
 * account_status = DEACTIVATED
 */
function isEligibleForReactivation(helper: AdminHelper): boolean {
  return (
    String(helper.approvalStatus || '').toUpperCase() === 'APPROVED' &&
    String(helper.accountStatus || '').toUpperCase() === 'DEACTIVATED'
  )
}

function isPendingApproval(helper: AdminHelper): boolean {
  const status = String(helper.approvalStatus || '').toUpperCase()

  return status === 'PENDING' || status === 'PENDING_APPROVAL'
}

function isHelperSuspended(helper: AdminHelper): boolean {
  return (
    String(helper.approvalStatus || '').toUpperCase() === 'SUSPENDED' ||
    String(helper.accountStatus || '').toUpperCase() === 'SUSPENDED'
  )
}

function getAccountStatus(helper: AdminHelper): string {
  if (isHelperDeactivated(helper)) return 'Inactive'

  const status = String(helper.accountStatus || '').toUpperCase()

  if (status === 'ACTIVE') return 'Active'
  if (status === 'SUSPENDED') return 'Suspended'

  return helper.accountStatus || 'Unknown'
}

function getApprovalStatusLabel(status: HelperApprovalStatus): string {
  const normalized = String(status || '').toUpperCase()

  if (normalized === 'APPROVED') return 'Approved'

  if (normalized === 'PENDING' || normalized === 'PENDING_APPROVAL') {
    return 'Pending Approval'
  }

  if (normalized === 'REJECTED') return 'Rejected'
  if (normalized === 'SUSPENDED') return 'Suspended'

  return status || 'Unknown'
}

function getApprovalStatusClass(status: HelperApprovalStatus): string {
  const normalized = String(status || '').toUpperCase()

  if (normalized === 'APPROVED') return 'hm-status-approved'

  if (normalized === 'PENDING' || normalized === 'PENDING_APPROVAL') {
    return 'hm-status-pending'
  }

  if (normalized === 'REJECTED' || normalized === 'SUSPENDED') {
    return 'hm-status-rejected'
  }

  return 'hm-status-neutral'
}

function HelperAvatar({
  helper,
  size = 'md',
}: {
  helper: {
    fullName: string
    id: string
    photoObjectKey?: string
  }
  size?: 'md' | 'lg'
}) {
  const [imgError, setImgError] = useState(false)

  const sizeClasses = size === 'lg' ? 'h-14 w-14 text-lg' : 'h-10 w-10 text-xs'

  const fullName = helper.fullName || 'Helper'
  const avatarSeed = helper.id || fullName
  // const resolvedPhotoUrl = resolveHelperPhotoUrl(helper.photoObjectKey)
  const resolvedPhotoUrl = resolveHelperPhotoUrl(helper)

  useEffect(() => {
    setImgError(false)
  }, [resolvedPhotoUrl])

  if (resolvedPhotoUrl && !imgError) {
    return (
      <img
        src={resolvedPhotoUrl}
        alt={`${fullName} profile`}
        onError={() => setImgError(true)}
        className={`${sizeClasses} shrink-0 rounded-full border border-[var(--hm-border)] object-cover shadow-sm`}
      />
    )
  }

  return (
    <div
      className={`${sizeClasses} ${getAvatarColor(avatarSeed)} flex shrink-0 items-center justify-center rounded-full font-bold text-white shadow-sm`}
      aria-label={`${fullName} initials`}
    >
      {getInitials(fullName)}
    </div>
  )
}

function ApprovalStatusBadge({ status }: { status: HelperApprovalStatus }) {
  return (
    <span className={`hm-status ${getApprovalStatusClass(status)}`}>
      {getApprovalStatusLabel(status)}
    </span>
  )
}

function HelperStatusDisplay({ helper }: { helper: AdminHelper }) {
  if (isHelperDeactivated(helper)) {
    return <span className="hm-status hm-status-neutral">Deactivated</span>
  }

  return <ApprovalStatusBadge status={helper.approvalStatus} />
}

function ModalBackdrop({ children }: { children: ReactNode }) {
  if (typeof document === 'undefined') return null

  return createPortal(<div className="hm-modal-backdrop">{children}</div>, document.body)
}

/* -------------------------------------------------------------------------- */
/* Helper detail modal                                                        */
/* -------------------------------------------------------------------------- */

interface DetailModalProps {
  helperId: string
  initialData?: AdminHelper
  onClose: () => void
  onHelperLoaded?: (helper: AdminHelper) => void
}

function DetailModal({ helperId, initialData, onClose, onHelperLoaded }: DetailModalProps) {
  const [helper, setHelper] = useState<AdminHelper | null>(initialData || null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [photoFailed, setPhotoFailed] = useState(false)

  useEffect(() => {
    setHelper(initialData || null)
    setPhotoFailed(false)
  }, [helperId, initialData])

  const loadDetail = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const data = await fetchHelper(helperId)

      setHelper(data)
      onHelperLoaded?.(data)
    } catch (err) {
      setError(getHelperErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [helperId, onHelperLoaded])

  useEffect(() => {
    void loadDetail()
  }, [loadDetail])

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleEscape)

    return () => window.removeEventListener('keydown', handleEscape)
  }, [onClose])

  const categories = helper?.categories ?? []

  return (
    <ModalBackdrop>
      <div
        className="hm-modal hm-detail-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="helper-detail-title"
      >
        <div className="hm-modal-header">
          {helper ? (
            <div className="flex min-w-0 items-center gap-4">
              <HelperAvatar helper={helper} size="lg" />

              <div className="min-w-0">
                <h2 id="helper-detail-title" className="truncate text-lg font-bold">
                  {helper.fullName || EMPTY_VALUE}
                </h2>

                <p className="hm-muted text-sm">Helper ID: {helper.id || EMPTY_VALUE}</p>

                <div className="mt-2 flex flex-wrap gap-2">
                  <HelperStatusDisplay helper={helper} />

                  {!isHelperDeactivated(helper) &&
                    helper.accountStatus?.toUpperCase() === 'SUSPENDED' && (
                      <span className="hm-status hm-status-rejected">Account Suspended</span>
                    )}
                </div>
              </div>
            </div>
          ) : (
            <div>
              <h2 id="helper-detail-title" className="text-lg font-bold">
                Helper Details
              </h2>
              <p className="hm-muted text-sm">ID: {helperId}</p>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="hm-icon-button"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="hm-modal-content">
          {loading && !helper && (
            <div className="flex flex-col items-center py-14">
              <Loader2 className="h-8 w-8 animate-spin text-[var(--hm-primary)]" />
              <p className="hm-muted mt-3 text-sm">Loading helper details�</p>
            </div>
          )}

          {error && (
            <div className="hm-error-banner">
              <AlertCircle className="h-5 w-5 shrink-0" />

              <div>
                <p>{error}</p>

                <button
                  type="button"
                  onClick={() => void loadDetail()}
                  className="mt-2 text-xs font-semibold underline"
                >
                  Try again
                </button>
              </div>
            </div>
          )}

          {helper && (
            <div className="space-y-6">
              <section className="hm-profile-summary">
                <div className="hm-profile-summary-icon">
                  <UserRound className="h-5 w-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold">{helper.fullName || EMPTY_VALUE}</p>

                  <p className="hm-muted mt-1 text-xs">{helper.city || 'Location not provided'}</p>
                </div>

                <div className="text-right">
                  <p className="hm-muted text-xs">Account</p>
                  <p className="mt-1 text-sm font-bold">{getAccountStatus(helper)}</p>
                </div>
              </section>

              <section>
                <h3 className="hm-section-heading">Contact information</h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="hm-detail-item">
                    <Phone />
                    <span>{helper.phone || EMPTY_VALUE}</span>
                  </div>

                  <div className="hm-detail-item">
                    <Mail />
                    <span className="break-all">{helper.email || EMPTY_VALUE}</span>
                  </div>

                  <div className="hm-detail-item">
                    <MapPin />
                    <span>{helper.city || EMPTY_VALUE}</span>
                  </div>

                  <div className="hm-detail-item">
                    <Briefcase />
                    <span>{helper.experience || EMPTY_VALUE}</span>
                  </div>

                  <div className="hm-detail-item">
                    <Calendar />
                    <span>Joined: {formatDate(helper.createdAt)}</span>
                  </div>

                  <div className="hm-detail-item">
                    <Clock />
                    <span>Last active: {formatDate(helper.lastActive)}</span>
                  </div>
                </div>
              </section>
              {/*
              <section className="hm-photo-key">
                <div className="flex items-center gap-2 font-semibold">
                  <ImageIcon className="h-4 w-4 text-[var(--hm-primary)]" />
                  Profile Photo
                </div>

                {helper.photoObjectKey ? (
                  (() => {
                    const photoUrl = resolveHelperPhotoUrl(helper.photoObjectKey)

                    return (
                      <div className="mt-3 flex items-center gap-3">
                        {photoUrl && !photoFailed ? (
                          <img
                            src={photoUrl}
                            alt={`${helper.fullName} profile`}
                            onError={() => setPhotoFailed(true)}
                            className="h-12 w-12 rounded-full border border-[var(--hm-border)] object-cover"
                          />
                        ) : (
                          <div className="hm-photo-placeholder">
                            <ImageIcon className="h-5 w-5" />
                          </div>
                        )}

                        <div className="min-w-0">
                          <p className="text-xs font-semibold">
                            {photoFailed
                              ? 'Profile photo unavailable'
                              : photoUrl
                                ? 'Verified profile photo'
                                : 'Photo uploaded (object key)'}
                          </p>

                          <p className="hm-muted mt-1 break-all font-mono text-xs">
                            {helper.photoObjectKey}
                          </p>
                        </div>
                      </div>
                    )
                  })()
                ) : (
                  <p className="hm-muted mt-2 text-sm">No profile photo uploaded</p>
                )}
              </section> */}

              <section className="hm-photo-key">
                <div className="flex items-center gap-2 font-semibold">
                  <ImageIcon className="h-4 w-4 text-[var(--hm-primary)]" />
                  Profile Photo
                </div>

                {helper.photoObjectKey ? (
                  (() => {
                    const photoUrl = resolveHelperPhotoUrl(helper)

                    return (
                      <div className="mt-3 flex items-center gap-4">
                        {photoUrl && !photoFailed ? (
                          <img
                            src={photoUrl}
                            alt={`${helper.fullName} profile`}
                            onError={() => setPhotoFailed(true)}
                            className="h-20 w-20 rounded-xl border border-[var(--hm-border)] object-cover"
                          />
                        ) : (
                          <div className="hm-photo-placeholder">
                            <ImageIcon className="h-5 w-5" />
                          </div>
                        )}

                        <div className="min-w-0">
                          <p className="text-sm font-semibold">
                            {photoFailed ? 'Profile photo unavailable' : 'Profile photo'}
                          </p>
                          <p className="hm-muted mt-1 text-xs">
                            {photoFailed
                              ? 'The profile photo could not be loaded.'
                              : 'Helper profile picture'}
                          </p>
                        </div>
                      </div>
                    )
                  })()
                ) : (
                  <p className="hm-muted mt-2 text-sm">No profile photo uploaded</p>
                )}
              </section>

              <section>
                <h3 className="hm-section-heading">Performance overview</h3>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="hm-metric-card">
                    <div className="hm-metric-icon hm-metric-rating">
                      <Star className="h-4 w-4" />
                    </div>

                    <p className="hm-muted mt-3 text-xs">Rating</p>

                    <p className="mt-1 text-xl font-bold">
                      {Number(helper.ratingAverage ?? 0).toFixed(1)}
                    </p>

                    <p className="hm-muted text-xs">{helper.ratingCount ?? 0} reviews</p>
                  </div>

                  <div className="hm-metric-card">
                    <div className="hm-metric-icon">
                      <TrendingUp className="h-4 w-4" />
                    </div>

                    <p className="hm-muted mt-3 text-xs">Acceptance</p>

                    <p className="mt-1 text-xl font-bold">
                      {helper.acceptanceRate != null ? `${helper.acceptanceRate}%` : EMPTY_VALUE}
                    </p>

                    <p className="hm-muted text-xs">Job offers</p>
                  </div>

                  <div className="hm-metric-card">
                    <div className="hm-metric-icon">
                      <Briefcase className="h-4 w-4" />
                    </div>

                    <p className="hm-muted mt-3 text-xs">Bookings</p>

                    <p className="mt-1 text-xl font-bold">{helper.totalBookings ?? 0}</p>

                    <p className="hm-muted text-xs">Fulfilled</p>
                  </div>

                  <div className="hm-metric-card">
                    <div className="hm-metric-icon">
                      <Activity className="h-4 w-4" />
                    </div>

                    <p className="hm-muted mt-3 text-xs">Account</p>

                    <p className="mt-1 text-base font-bold">{getAccountStatus(helper)}</p>

                    <p className="hm-muted text-xs">Account standing</p>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="hm-section-heading">Service categories</h3>

                {categories.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {categories.map((category, index) => (
                      <span key={`${category}-${index}`} className="hm-category-chip">
                        {category}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="hm-muted text-sm">No service categories available.</p>
                )}
              </section>

              <section>
                <h3 className="hm-section-heading">About</h3>

                <div className="hm-about-card">
                  <p className="hm-muted text-sm leading-6">
                    {helper.bio || 'No description available.'}
                  </p>
                </div>
              </section>
            </div>
          )}
        </div>

        <div className="hm-modal-footer">
          <button type="button" onClick={onClose} className="hm-secondary-button">
            Close
          </button>
        </div>
      </div>
    </ModalBackdrop>
  )
}

/* -------------------------------------------------------------------------- */
/* Deactivate confirmation modal                                              */
/* -------------------------------------------------------------------------- */

interface DeactivateModalProps {
  helper: AdminHelper
  onClose: () => void
  onSuccess: () => void
}

function DeactivateModal({ helper, onClose, onSuccess }: DeactivateModalProps) {
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleDeactivate = async () => {
    if (submitting) return

    setError(null)
    setSubmitting(true)

    try {
      await deactivateHelper(helper.id)
      onSuccess()
    } catch (err) {
      setError(getHelperErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !submitting) onClose()
    }

    window.addEventListener('keydown', handleEscape)

    return () => window.removeEventListener('keydown', handleEscape)
  }, [onClose, submitting])

  return (
    <ModalBackdrop>
      <div
        className="hm-modal max-w-md"
        role="dialog"
        aria-modal="true"
        aria-labelledby="deactivate-helper-title"
      >
        <div className="hm-modal-content">
          <div className="flex items-start gap-4">
            <div className="hm-deactivate-icon">
              <UserX className="h-5 w-5" />
            </div>

            <div className="flex-1">
              <h3 id="deactivate-helper-title" className="text-base font-bold">
                Deactivate Helper Account
              </h3>

              <p className="hm-muted mt-2 text-sm">
                Are you sure you want to deactivate{' '}
                <span className="font-semibold">{helper.fullName}</span> (ID: {helper.id})?
              </p>

              <p className="hm-muted mt-2 text-xs leading-5">
                This action will soft-deactivate the account, preventing future bookings while
                preserving historical bookings, ratings, and KYC records.
              </p>
            </div>
          </div>

          {error && (
            <div className="hm-error-banner mt-5">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>

        <div className="hm-modal-footer">
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="hm-secondary-button"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={() => void handleDeactivate()}
            disabled={submitting}
            className="hm-danger-solid-button"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            {submitting ? 'Deactivating�' : 'Deactivate Account'}
          </button>
        </div>
      </div>
    </ModalBackdrop>
  )
}

/* -------------------------------------------------------------------------- */
/* Reactivate confirmation modal                                              */
/* -------------------------------------------------------------------------- */

interface ReactivateModalProps {
  helper: AdminHelper
  onClose: () => void
  onSuccess: () => void
}

function ReactivateModal({ helper, onClose, onSuccess }: ReactivateModalProps) {
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleReactivate = async () => {
    if (submitting) return

    // Validate eligibility again before sending the request.
    if (!isEligibleForReactivation(helper)) {
      setError('Only approved and deactivated helpers can be reactivated.')
      return
    }

    // The backend endpoint expects the helper user ID.
    const helperUserId = helper.userId ?? helper.id

    if (helperUserId === undefined || helperUserId === null || String(helperUserId).trim() === '') {
      setError('The helper user ID is missing. Please refresh the helper directory.')
      return
    }

    setError(null)
    setSubmitting(true)

    try {
      await reactivateHelper(helperUserId)
      onSuccess()
    } catch (err) {
      setError(getHelperErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !submitting) onClose()
    }

    window.addEventListener('keydown', handleEscape)

    return () => window.removeEventListener('keydown', handleEscape)
  }, [onClose, submitting])

  return (
    <ModalBackdrop>
      <div
        className="hm-modal max-w-md"
        role="dialog"
        aria-modal="true"
        aria-labelledby="reactivate-helper-title"
      >
        <div className="hm-modal-content">
          <div className="flex items-start gap-4">
            <div className="hm-reactivate-icon">
              <UserCheck className="h-5 w-5" />
            </div>

            <div className="flex-1">
              <h3 id="reactivate-helper-title" className="text-base font-bold">
                Reactivate Helper Account
              </h3>

              <p className="hm-muted mt-2 text-sm">
                Are you sure you want to reactivate{' '}
                <span className="font-semibold">{helper.fullName}</span>?
              </p>

              <p className="hm-muted mt-2 text-xs leading-5">
                The Helper will regain access to the application, subject to existing account and
                verification rules.
              </p>
            </div>
          </div>

          {error && (
            <div className="hm-error-banner mt-5">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>

        <div className="hm-modal-footer">
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="hm-secondary-button"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={() => void handleReactivate()}
            disabled={submitting}
            className="hm-success-solid-button"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            {submitting ? 'Reactivating�' : 'Reactivate Account'}
          </button>
        </div>
      </div>
    </ModalBackdrop>
  )
}

/* -------------------------------------------------------------------------- */
/* Sparkline                                                                  */
/* -------------------------------------------------------------------------- */

const HELPER_SPARKLINE_PATHS = [
  'M2 35 C12 34 15 27 24 28 S38 34 47 23 S61 18 70 13 S84 20 94 12 S108 5 118 3',
  'M2 34 C12 31 16 24 25 27 S38 30 48 19 S63 23 72 13 S85 16 96 9 S108 12 118 2',
  'M2 36 C13 32 16 29 25 30 S39 20 48 24 S61 18 71 19 S84 7 94 11 S108 9 118 3',
  'M2 35 C12 33 18 25 27 29 S40 22 49 24 S61 13 71 16 S84 19 94 9 S107 7 118 2',
]

function HelperSparkline({ index, color }: { index: number; color: string }) {
  const linePath = HELPER_SPARKLINE_PATHS[index % HELPER_SPARKLINE_PATHS.length]

  const gradientId = `helper-sparkline-${index}`

  return (
    <svg
      className="hm-sparkline"
      viewBox="0 0 120 42"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.28" />
          <stop offset="100%" stopColor={color} stopOpacity="0.015" />
        </linearGradient>
      </defs>

      <path d={`${linePath} L118 42 L2 42 Z`} fill={`url(#${gradientId})`} />

      <path
        d={linePath}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <circle cx="118" cy="3" r="2.5" fill={color} />
    </svg>
  )
}

/* -------------------------------------------------------------------------- */
/* Main page                                                                  */
/* -------------------------------------------------------------------------- */

export default function HelperManagement() {
  const [helpers, setHelpers] = useState<AdminHelper[]>([])
  const [helperMetrics, setHelperMetrics] = useState<HelperMetrics | null>(null)

  const [directoryLoaded, setDirectoryLoaded] = useState(false)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<HelperStatusFilter>('ALL')

  const [sortBy, setSortBy] = useState<SortOption>('name')

  const [detailHelperId, setDetailHelperId] = useState<string | null>(null)

  const [detailHelperInitial, setDetailHelperInitial] = useState<AdminHelper | undefined>()

  const [deactivateTarget, setDeactivateTarget] = useState<AdminHelper | null>(null)

  const [reactivateTarget, setReactivateTarget] = useState<AdminHelper | null>(null)

  /**
   * Loads helper directory and dashboard independently.
   * One failed request will not prevent the other from updating.
   */
  const loadData = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const [directory, dashboard] = await Promise.allSettled([fetchHelpers(), getAdminDashboard()])

      const errors: string[] = []

      if (directory.status === 'fulfilled') {
        setHelpers(directory.value)
        setDirectoryLoaded(true)
      } else {
        setDirectoryLoaded(false)
        errors.push(getHelperErrorMessage(directory.reason))
      }

      if (dashboard.status === 'fulfilled') {
        setHelperMetrics(dashboard.value.helpers)
      } else {
        setHelperMetrics(null)

        errors.push(
          `Dashboard helper metrics are unavailable. ${getHelperErrorMessage(dashboard.reason)}`,
        )
      }

      if (errors.length > 0) {
        setError(errors.join(' '))
      }
    } catch (err) {
      setError(getHelperErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadData()
  }, [loadData])

  /* ------------------------------------------------------------------------ */
  /* Dashboard statistics                                                     */
  /* ------------------------------------------------------------------------ */

  const stats = useMemo(() => {
    const dashboardStats = mapHelperSummary(helperMetrics)

    const total = directoryLoaded ? helpers.length : dashboardStats.total

    const approvedFromDirectory = helpers.filter(
      (helper) => isActiveApprovedHelper(helper) && !isHelperDeactivated(helper),
    ).length

    const deactivatedFromDirectory = helpers.filter(isHelperDeactivated).length

    const approved = directoryLoaded ? approvedFromDirectory : dashboardStats.approved

    const deactivated = directoryLoaded ? deactivatedFromDirectory : dashboardStats.deactivated

    const rated = helpers.filter(
      (helper) => Number(helper.ratingAverage || 0) > 0 || Number(helper.ratingCount || 0) > 0,
    )

    const avgRating =
      rated.length > 0
        ? rated.reduce((sum, helper) => sum + Number(helper.ratingAverage || 0), 0) / rated.length
        : 0

    return {
      total,
      approved,
      deactivated,
      avgRating,
    }
  }, [helpers, helperMetrics, directoryLoaded])

  /* ------------------------------------------------------------------------ */
  /* Status counts                                                            */
  /* ------------------------------------------------------------------------ */

  const statusCounts = useMemo<Record<HelperStatusFilter, number>>(
    () => ({
      ALL: directoryLoaded ? helpers.length : stats.total,

      APPROVED: directoryLoaded
        ? helpers.filter((helper) => isActiveApprovedHelper(helper) && !isHelperDeactivated(helper))
            .length
        : 0,

      PENDING: directoryLoaded
        ? helpers.filter((helper) => isPendingApproval(helper) && !isHelperDeactivated(helper))
            .length
        : 0,

      REJECTED: directoryLoaded
        ? helpers.filter(
            (helper) =>
              helper.approvalStatus?.toUpperCase() === 'REJECTED' && !isHelperDeactivated(helper),
          ).length
        : 0,

      SUSPENDED: directoryLoaded
        ? helpers.filter((helper) => isHelperSuspended(helper) && !isHelperDeactivated(helper))
            .length
        : 0,

      DEACTIVATED: directoryLoaded ? helpers.filter(isHelperDeactivated).length : stats.deactivated,
    }),
    [helpers, stats, directoryLoaded],
  )

  /* ------------------------------------------------------------------------ */
  /* Search, filters and sorting                                              */
  /* ------------------------------------------------------------------------ */

  const filtered = useMemo(() => {
    let list = [...helpers]

    if (search.trim()) {
      const query = search.toLowerCase().trim()

      list = list.filter((helper) => {
        const nameMatch = (helper.fullName || '').toLowerCase().includes(query)

        const idMatch = (helper.id || '').toLowerCase().includes(query)

        const phoneMatch = helper.phone ? helper.phone.toLowerCase().includes(query) : false

        const emailMatch = helper.email ? helper.email.toLowerCase().includes(query) : false

        return nameMatch || idMatch || phoneMatch || emailMatch
      })
    }

    if (statusFilter !== 'ALL') {
      if (statusFilter === 'DEACTIVATED') {
        list = list.filter(isHelperDeactivated)
      } else if (statusFilter === 'APPROVED') {
        list = list.filter(
          (helper) => isActiveApprovedHelper(helper) && !isHelperDeactivated(helper),
        )
      } else if (statusFilter === 'PENDING') {
        list = list.filter((helper) => isPendingApproval(helper) && !isHelperDeactivated(helper))
      } else if (statusFilter === 'SUSPENDED') {
        list = list.filter((helper) => isHelperSuspended(helper) && !isHelperDeactivated(helper))
      } else {
        list = list.filter(
          (helper) =>
            helper.approvalStatus?.toUpperCase() === statusFilter && !isHelperDeactivated(helper),
        )
      }
    }

    list.sort((a, b) => {
      if (sortBy === 'rating') {
        return Number(b.ratingAverage || 0) - Number(a.ratingAverage || 0)
      }

      return (a.fullName || '').localeCompare(b.fullName || '')
    })

    return list
  }, [helpers, search, statusFilter, sortBy])

  /* ------------------------------------------------------------------------ */
  /* Modal handlers                                                           */
  /* ------------------------------------------------------------------------ */

  const openDetail = (helper: AdminHelper) => {
    setDeactivateTarget(null)
    setReactivateTarget(null)

    setDetailHelperInitial(helper)
    setDetailHelperId(helper.id)
  }

  const closeDetail = useCallback(() => {
    setDetailHelperId(null)
    setDetailHelperInitial(undefined)
  }, [])

  const handleHelperLoaded = useCallback((freshHelper: AdminHelper) => {
    setHelpers((previous) =>
      previous.map((item) => (item.id === freshHelper.id ? freshHelper : item)),
    )

    setDetailHelperInitial((current) =>
      current && current.id === freshHelper.id ? freshHelper : current,
    )
  }, [])

  const openDeactivate = (helper: AdminHelper) => {
    if (!isActiveApprovedHelper(helper) || isHelperDeactivated(helper)) {
      return
    }

    setNotice(null)
    setDetailHelperId(null)
    setDetailHelperInitial(undefined)
    setReactivateTarget(null)
    setDeactivateTarget(helper)
  }

  const openReactivate = (helper: AdminHelper) => {
    if (!isEligibleForReactivation(helper)) {
      return
    }

    setNotice(null)
    setDetailHelperId(null)
    setDetailHelperInitial(undefined)
    setDeactivateTarget(null)
    setReactivateTarget(helper)
  }

  const handleDeactivateSuccess = () => {
    setDeactivateTarget(null)
    setNotice('Helper account deactivated successfully.')
    void loadData()
  }

  const handleReactivateSuccess = () => {
    setReactivateTarget(null)
    setNotice('Helper account reactivated successfully.')
    void loadData()
  }

  const clearFilters = () => {
    setSearch('')
    setStatusFilter('ALL')
    setSortBy('name')
  }

  /* ------------------------------------------------------------------------ */
  /* Page UI                                                                  */
  /* ------------------------------------------------------------------------ */

  return (
    <div className="helper-management-page admin-page-background">
      <style>{`
        :root {
          --hm-primary: var(--primary-color, var(--color-primary, var(--theme-primary, var(--primary, var(--accent-color, #EC4899)))));
          --hm-primary-hover: var(--primary-color-hover, color-mix(in srgb, var(--hm-primary) 86%, #000000));
          --hm-primary-active: var(--primary-color-active, color-mix(in srgb, var(--hm-primary) 72%, #000000));
          --hm-primary-soft: var(--primary-color-light, color-mix(in srgb, var(--hm-primary) 10%, white));
          --hm-primary-soft-hover: var(--primary-color-soft-hover, color-mix(in srgb, var(--hm-primary) 17%, white));
          --hm-primary-border: var(--primary-color-border, color-mix(in srgb, var(--hm-primary) 32%, white));
          --hm-primary-button-text: var(--primary-foreground, #FFFFFF);
          --hm-focus-ring: color-mix(in srgb, var(--hm-primary) 22%, transparent);
          --hm-accent: #F59E0B;
          --hm-surface: #FFFFFF;
          --hm-surface-soft: #F8FAFC;
          --hm-surface-hover: #F1F5F9;
          --hm-text: #172033;
          --hm-muted: #64748B;
          --hm-border: #E2E8F0;
          --hm-shadow: 0 5px 20px rgba(15,23,42,.035);
          --hm-shadow-hover: 0 12px 28px rgba(15,23,42,.075);
        }

        .dark {
          color-scheme: dark;
          --hm-primary: var(--primary-color, var(--color-primary, var(--theme-primary, var(--primary, var(--accent-color, #EC4899)))));
          --hm-primary-hover: var(--primary-color-hover, color-mix(in srgb, var(--hm-primary) 80%, white));
          --hm-primary-active: var(--primary-color-active, color-mix(in srgb, var(--hm-primary) 68%, white));
          --hm-primary-soft: var(--primary-color-light, color-mix(in srgb, var(--hm-primary) 19%, #111827));
          --hm-primary-soft-hover: var(--primary-color-soft-hover, color-mix(in srgb, var(--hm-primary) 27%, #111827));
          --hm-primary-border: var(--primary-color-border, color-mix(in srgb, var(--hm-primary) 42%, #1E293B));
          --hm-primary-button-text: var(--primary-foreground, #FFFFFF);
          --hm-focus-ring: color-mix(in srgb, var(--hm-primary) 30%, transparent);
          --hm-accent: #FBBF24;
          --hm-surface: #172334;
          --hm-surface-soft: #1E2D40;
          --hm-surface-hover: #263950;
          --hm-text: #F1F5F9;
          --hm-muted: #A3B2C5;
          --hm-border: #34445A;
          --hm-shadow: 0 3px 14px rgba(0,0,0,.12);
          --hm-shadow-hover: 0 12px 28px rgba(0,0,0,.22);
        }

        .helper-management-page {
          position: relative;
          display: block;
          width: 100%;
          max-width: 100%;
          min-width: 0;
          min-height: 100%;
          box-sizing: border-box;
          padding: 20px 24px 34px;
          color: var(--hm-text);

        }





        .helper-management-page *,
        .helper-management-page *::before,
        .helper-management-page *::after {
          box-sizing: border-box;
        }

        .helper-management-page > * { min-width: 0; }
        .hm-muted { color: var(--hm-muted); }

        .hm-page-header {
          display: flex;
          width: 100%;
          min-width: 0;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 24px;
        }

        .hm-page-heading {
          display: flex;
          min-width: 0;
          align-items: center;
          gap: 16px;
        }

        .hm-page-icon {
          display: inline-flex;
          width: 56px;
          height: 56px;
          min-width: 56px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--hm-primary-border);
          border-radius: 17px;
          background: var(--hm-primary-soft);
          color: var(--hm-primary);
          box-shadow: 0 5px 16px var(--hm-focus-ring);
        }

        .hm-page-icon svg { width: 26px; height: 26px; }
        .hm-page-heading-text { min-width: 0; }

        .hm-page-heading-text h1 {
          margin: 0;
          color: var(--hm-text);
          font-size: 25px;
          line-height: 1.25;
          font-weight: 800;
          letter-spacing: -.035em;
        }

        .hm-page-heading-text p {
          margin: 6px 0 0;
          color: var(--hm-muted);
          font-size: 13px;
          line-height: 1.5;
        }

        .hm-panel, .hm-stat-card {
          min-width: 0;
          border: 1px solid var(--hm-border);
          border-radius: 16px;
          background: var(--hm-surface);
          color: var(--hm-text);
          box-shadow: var(--hm-shadow);
        }

        .hm-panel {
          transition: border-color .2s ease, box-shadow .2s ease;
        }

        .hm-panel:hover {
          border-color: var(--hm-primary-border);
          box-shadow: var(--hm-shadow-hover);
        }

        .hm-stat-card {
          position: relative;
          min-height: 142px;
          overflow: hidden;
          padding: 19px;
          transition: border-color .2s ease, transform .2s ease, box-shadow .2s ease;
        }

        .hm-stat-card:hover {
          transform: translateY(-3px);
          border-color: var(--hm-primary-border);
          box-shadow: var(--hm-shadow-hover);
        }

        .hm-stat-icon {
          display: flex;
          width: 42px;
          height: 42px;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--hm-primary-border);
          border-radius: 13px;
          background: var(--hm-primary-soft);
          color: var(--hm-primary);
        }

        .hm-stat-value {
          margin-top: 12px;
          color: var(--hm-text);
          font-size: 29px;
          line-height: 1.1;
          font-weight: 800;
          letter-spacing: -.04em;
        }

        .hm-stat-label {
          color: var(--hm-muted);
          font-size: 12px;
          font-weight: 700;
        }

        .hm-stat-caption {
          margin-top: 4px;
          color: var(--hm-muted);
          font-size: 11px;
        }

        .hm-sparkline-wrap {
          width: 46%;
          min-width: 60px;
          max-width: 136px;
          height: 42px;
          overflow: hidden;
        }

        .hm-sparkline { display: block; width: 100%; height: 100%; }
        .hm-star-icon { fill: var(--hm-accent); color: var(--hm-accent); }

        .hm-chip-green {
          border-color: #A7F3D0;
          background: #E8F7EF;
          color: #168653;
        }

        .hm-chip-amber {
          border-color: #FDE68A;
          background: #FFF5DD;
          color: #A66F0B;
        }

        .hm-chip-red {
          border-color: #FECDD3;
          background: #FDECEC;
          color: #D64545;
        }

        .dark .hm-chip-green {
          border-color: #236B4B;
          background: #17392D;
          color: #68D6A0;
        }

        .dark .hm-chip-amber {
          border-color: #80602A;
          background: #3B3020;
          color: #F2C46D;
        }

        .dark .hm-chip-red {
          border-color: #883A48;
          background: #432323;
          color: #FF8585;
        }

        .hm-search-wrap {
          position: relative;
          width: 100%;
          max-width: 480px;
        }

        .hm-filter-input, .hm-filter-select {
          width: 100%;
          min-height: 44px;
          border: 1px solid var(--hm-border);
          border-radius: 11px;
          background: var(--hm-surface);
          color: var(--hm-text);
          font-size: 13px;
          outline: none;
          transition: border-color .2s ease, box-shadow .2s ease, background .2s ease;
        }

        .hm-filter-input { padding: 10px 40px; }

        .hm-filter-select {
          appearance: none;
          min-width: 210px;
          padding: 10px 38px 10px 13px;
          cursor: pointer;
        }

        .hm-filter-input::placeholder {
          color: var(--hm-muted);
          opacity: .85;
        }

        .hm-filter-select option {
          background: var(--hm-surface);
          color: var(--hm-text);
        }

        .hm-filter-input:hover, .hm-filter-select:hover {
          border-color: var(--hm-primary);
        }

        .hm-filter-input:focus, .hm-filter-select:focus {
          border-color: var(--hm-primary);
          box-shadow: 0 0 0 3px var(--hm-focus-ring);
        }

        .hm-primary-button, .hm-secondary-button, .hm-danger-button,
        .hm-danger-solid-button, .hm-success-solid-button, .hm-refresh-button {
          display: inline-flex;
          min-height: 39px;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border-radius: 11px;
          padding: 9px 15px;
          font-size: 12px;
          font-weight: 750;
          cursor: pointer;
          transition: background .18s ease, border-color .18s ease, color .18s ease, transform .18s ease, box-shadow .18s ease;
        }

        .hm-primary-button, .hm-refresh-button {
          border: 1px solid var(--hm-primary);
          background: var(--hm-primary);
          color: var(--hm-primary-button-text);
        }

        .hm-refresh-button {
          min-width: 116px;
          min-height: 43px;
          flex: 0 0 auto;
          gap: 9px;
          padding: 10px 18px;
          border-radius: 12px;
          font-size: 13px;
          white-space: nowrap;
          box-shadow: 0 3px 9px var(--hm-focus-ring);
        }

        .hm-primary-button:hover:not(:disabled),
        .hm-refresh-button:hover:not(:disabled) {
          background: var(--hm-primary-hover);
          border-color: var(--hm-primary-hover);
          transform: translateY(-1px);
        }

        .hm-secondary-button {
          border: 1px solid var(--hm-border);
          background: var(--hm-surface);
          color: var(--hm-text);
        }

        .hm-secondary-button:hover:not(:disabled) {
          border-color: var(--hm-primary);
          background: var(--hm-primary-soft);
          color: var(--hm-primary);
        }

        .hm-danger-button {
          border: 1px solid #FECDD3;
          background: transparent;
          color: #E11D48;
        }

        .hm-danger-button:hover:not(:disabled) {
          background: #FFF1F2;
        }

        .dark .hm-danger-button:hover:not(:disabled) {
          background: #432323;
        }

        .hm-danger-solid-button {
          border: 1px solid #E11D48;
          background: #E11D48;
          color: #FFFFFF;
        }

        .hm-danger-solid-button:hover:not(:disabled) {
          border-color: #BE123C;
          background: #BE123C;
        }

        .hm-success-solid-button {
          border: 1px solid #059669;
          background: #059669;
          color: #FFFFFF;
        }

        .hm-success-solid-button:hover:not(:disabled) {
          border-color: #047857;
          background: #047857;
        }

        .hm-icon-button {
          display: inline-flex;
          width: 38px;
          height: 38px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          border: 1px solid transparent;
          border-radius: 10px;
          color: var(--hm-muted);
          cursor: pointer;
          transition: all .18s ease;
        }

        .hm-icon-button:hover {
          border-color: var(--hm-primary-border);
          background: var(--hm-primary-soft);
          color: var(--hm-primary);
        }

        .hm-deactivate-icon, .hm-reactivate-icon {
          display: flex;
          width: 44px;
          height: 44px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          border-radius: 13px;
        }

        .hm-deactivate-icon {
          background: #FDECEC;
          color: #D64545;
        }

        .dark .hm-deactivate-icon {
          background: #432323;
          color: #FF8585;
        }

        .hm-reactivate-icon {
          background: #E8F7EF;
          color: #168653;
        }

        .dark .hm-reactivate-icon {
          background: #17392D;
          color: #68D6A0;
        }

        .hm-status {
          display: inline-flex;
          width: fit-content;
          align-items: center;
          border: 1px solid transparent;
          border-radius: 999px;
          padding: 5px 10px;
          font-size: 10px;
          font-weight: 750;
          line-height: 1.2;
          white-space: nowrap;
        }

        .hm-status-approved {
          border-color: #A7F3D0;
          background: #ECFDF5;
          color: #047857;
        }

        .hm-status-pending {
          border-color: #FDE68A;
          background: #FFFBEB;
          color: #B45309;
        }

        .hm-status-rejected {
          border-color: #FECDD3;
          background: #FFF1F2;
          color: #BE123C;
        }

        .hm-status-neutral {
          border-color: var(--hm-border);
          background: var(--hm-surface-soft);
          color: var(--hm-muted);
        }

        .dark .hm-status-approved {
          border-color: #236B4B;
          background: #17392D;
          color: #68D6A0;
        }

        .dark .hm-status-pending {
          border-color: #80602A;
          background: #3B3020;
          color: #F2C46D;
        }

        .dark .hm-status-rejected {
          border-color: #883A48;
          background: #432323;
          color: #FF8585;
        }

        .hm-category-chip {
          display: inline-flex;
          align-items: center;
          border: 1px solid var(--hm-primary-border);
          border-radius: 999px;
          padding: 5px 10px;
          background: var(--hm-primary-soft);
          color: var(--hm-primary);
          font-size: 11px;
          font-weight: 700;
          line-height: 1.35;
        }

        .hm-error-banner {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          border: 1px solid #FECDD3;
          border-radius: 12px;
          padding: 13px;
          background: #FFF1F2;
          color: #BE123C;
          font-size: 12px;
        }

        .dark .hm-error-banner {
          border-color: #881337;
          background: rgba(136,19,55,.22);
          color: #FDA4AF;
        }

        .hm-success-banner {
          display: flex;
          align-items: center;
          gap: 10px;
          border: 1px solid #A7F3D0;
          border-radius: 12px;
          padding: 13px;
          background: #ECFDF5;
          color: #047857;
          font-size: 12px;
        }

        .dark .hm-success-banner {
          border-color: #236B4B;
          background: #17392D;
          color: #68D6A0;
        }

        .hm-profile-summary {
          display: flex;
          align-items: center;
          gap: 13px;
          border: 1px solid var(--hm-primary-border);
          border-radius: 14px;
          padding: 15px;
          background: var(--hm-primary-soft);
        }

        .hm-profile-summary-icon {
          display: flex;
          width: 40px;
          height: 40px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background: var(--hm-surface);
          color: var(--hm-primary);
        }

        .hm-modal-backdrop {
          position: fixed;
          z-index: 999999;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow-x: hidden;
          overflow-y: auto;
          padding: 16px;
          background: rgba(12,10,25,.68);
          backdrop-filter: blur(8px);
          overscroll-behavior: contain;
        }

        .hm-modal {
          display: flex;
          width: 100%;
          max-width: 560px;
          max-height: calc(100dvh - 32px);
          min-height: 0;
          flex: 0 1 auto;
          flex-direction: column;
          margin: auto;
          overflow: hidden;
          border: 1px solid var(--hm-border);
          border-radius: 20px;
          background: var(--hm-surface);
          color: var(--hm-text);
          box-shadow: 0 24px 70px rgba(0,0,0,.3);
        }

        .hm-detail-modal { max-width: 700px; }

        .hm-modal-header {
          display: flex;
          flex-shrink: 0;
          align-items: flex-start;
          justify-content: space-between;
          gap: 16px;
          padding: 20px 24px;
          border-bottom: 1px solid var(--hm-border);
          background: var(--hm-surface);
        }

        .hm-modal-content {
          flex: 1 1 auto;
          min-height: 0;
          overflow-x: hidden;
          overflow-y: auto;
          overscroll-behavior: contain;
          -webkit-overflow-scrolling: touch;
          padding: 24px;
          background: var(--hm-surface);
          color: var(--hm-text);
        }

        .hm-modal-footer {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: flex-end;
          gap: 12px;
          padding: 16px 24px;
          border-top: 1px solid var(--hm-border);
          background: var(--hm-surface-soft);
        }

        .hm-section-heading {
          margin-bottom: 13px;
          color: var(--hm-muted);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: .1em;
          text-transform: uppercase;
        }

        .hm-detail-item {
          display: flex;
          min-width: 0;
          align-items: center;
          gap: 10px;
          color: var(--hm-text);
          font-size: 13px;
        }

        .hm-detail-item svg {
          width: 16px;
          height: 16px;
          flex-shrink: 0;
          color: var(--hm-primary);
        }

        .hm-photo-key, .hm-metric-card, .hm-about-card {
          padding: 15px;
          border: 1px solid var(--hm-border);
          border-radius: 13px;
          background: var(--hm-surface-soft);
          color: var(--hm-text);
        }

        .hm-photo-placeholder {
          display: flex;
          width: 48px;
          height: 48px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--hm-primary-border);
          border-radius: 50%;
          background: var(--hm-primary-soft);
          color: var(--hm-primary);
        }

        .hm-metric-icon {
          display: flex;
          width: 33px;
          height: 33px;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
          background: var(--hm-primary-soft);
          color: var(--hm-primary);
        }

        .hm-metric-rating {
          background: #FFF5DD;
          color: #D18A0B;
        }

        .dark .hm-metric-rating {
          background: #3B3020;
          color: #F2C46D;
        }

        .hm-table-wrap {
          position: relative;
          width: 100%;
          max-width: 100%;
          overflow-x: auto;
          overflow-y: hidden;
          -webkit-overflow-scrolling: touch;
          overscroll-behavior-x: contain;
        }

        .hm-table {
          width: 100%;
          min-width: 960px;
          border-collapse: separate;
          border-spacing: 0;
          color: var(--hm-text);
        }

        .hm-table thead { background: var(--hm-surface-soft); }

        .hm-table th {
          padding: 14px 18px;
          border-bottom: 1px solid var(--hm-border);
          background: var(--hm-surface-soft);
          color: var(--hm-muted);
          text-align: left;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .08em;
          text-transform: uppercase;
          white-space: nowrap;
        }

        .hm-table td {
          padding: 15px 18px;
          border-bottom: 1px solid var(--hm-border);
          vertical-align: middle;
        }

        .hm-table tbody tr {
          background: var(--hm-surface);
          transition: background .18s ease;
        }

        .hm-table tbody tr:hover {
          background: color-mix(in srgb, var(--hm-primary) 6%, var(--hm-surface));
        }

        .hm-table tbody tr:last-child td { border-bottom: 0; }

        .hm-table tbody tr:focus-visible {
          outline: 2px solid var(--hm-primary);
          outline-offset: -2px;
        }

        .hm-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          border-top: 1px solid var(--hm-border);
          padding-top: 15px;
        }

        .hm-tab {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          border: 1px solid transparent;
          border-radius: 10px;
          padding: 9px 12px;
          color: var(--hm-muted);
          font-size: 12px;
          font-weight: 700;
          transition: background .18s ease, color .18s ease, border-color .18s ease;
          cursor: pointer;
        }

        .hm-tab:hover {
          border-color: var(--hm-primary-border);
          background: var(--hm-primary-soft);
          color: var(--hm-primary);
        }

        .hm-tab-active, .hm-tab-active:hover {
          border-color: var(--hm-primary);
          background: var(--hm-primary);
          color: var(--hm-primary-button-text);
        }

        .hm-tab-count {
          border-radius: 999px;
          padding: 3px 7px;
          background: var(--hm-surface-soft);
          color: var(--hm-muted);
          font-size: 10px;
          font-weight: 800;
        }

        .hm-tab-active .hm-tab-count {
          background: rgba(255,255,255,.2);
          color: inherit;
        }

        .hm-action-cell {
          position: relative;
          z-index: 2;
          pointer-events: auto;
        }

        .hm-action-group {
          position: relative;
          z-index: 3;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 7px;
          pointer-events: auto;
        }

        .hm-action-button {
          position: relative;
          z-index: 4;
          display: inline-flex;
          width: 36px;
          height: 36px;
          flex: 0 0 36px;
          align-items: center;
          justify-content: center;
          border: 1px solid transparent;
          border-radius: 9px;
          background: transparent;
          color: var(--hm-primary);
          cursor: pointer;
          pointer-events: auto;
          touch-action: manipulation;
          transition: background .18s ease, color .18s ease, border-color .18s ease;
        }

        .hm-action-button:hover {
          border-color: var(--hm-primary-border);
          background: var(--hm-primary-soft);
        }

        .hm-action-danger { color: #E11D48; }

        .hm-action-danger:hover {
          border-color: #FECDD3;
          background: rgba(225,29,72,.1);
        }

        .hm-action-success { color: #059669; }

        .hm-action-success:hover {
          border-color: #A7F3D0;
          background: rgba(5,150,105,.1);
        }

        .hm-empty-icon {
          display: flex;
          width: 52px;
          height: 52px;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--hm-primary-border);
          border-radius: 16px;
          background: var(--hm-primary-soft);
          color: var(--hm-primary);
        }

        .helper-management-page button:focus-visible,
        .hm-modal-backdrop button:focus-visible {
          outline: 2px solid var(--hm-primary);
          outline-offset: 2px;
        }

        .helper-management-page button:disabled,
        .hm-modal-backdrop button:disabled {
          cursor: not-allowed;
          opacity: .55;
        }

        @media (max-width: 1024px) {
          .helper-management-page {
            padding-right: 20px;
            padding-left: 20px;
          }
        }

        @media (max-width: 640px) {
          .helper-management-page {
            padding: 14px 14px 24px;
          }

          .hm-page-header {
            align-items: flex-start;
            flex-wrap: wrap;
            gap: 14px;
            margin-bottom: 20px;
          }

          .hm-page-heading { gap: 12px; }

          .hm-page-icon {
            width: 46px;
            height: 46px;
            min-width: 46px;
            border-radius: 13px;
          }

          .hm-page-heading-text h1 { font-size: 21px; }
          .hm-page-heading-text p { font-size: 12px; }

          .hm-refresh-button { margin-left: auto; }
          .hm-search-wrap { max-width: none; }

          .hm-filter-select {
            min-width: 0;
            width: 100%;
          }

          .hm-modal-backdrop {
            align-items: flex-start;
            padding: 10px;
          }

          .hm-modal {
            max-height: calc(100dvh - 20px);
            margin-top: auto;
            margin-bottom: auto;
            border-radius: 16px;
          }

          .hm-modal-header, .hm-modal-content { padding: 16px; }
          .hm-modal-footer { padding: 14px 16px; }

          .hm-tab {
            padding: 8px 10px;
            font-size: 11px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .helper-management-page *, .hm-modal-backdrop * {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      {/* Page header */}
      <div className="hm-page-header">
        <div className="hm-page-heading">
          <div className="hm-page-icon">
            <Users />
          </div>

          <div className="hm-page-heading-text">
            <h1>Helper Management</h1>
            <p>Manage, monitor, and moderate all registered service helpers.</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void loadData()}
          disabled={loading}
          className="hm-refresh-button"
          aria-label="Refresh helper directory"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          {loading ? 'Refreshing�' : 'Refresh'}
        </button>
      </div>

      {/* Dashboard cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="hm-stat-card">
          <div className="flex items-center justify-between gap-2">
            <p className="hm-stat-label">Total Helpers</p>
            <div className="hm-stat-icon">
              <Users className="h-5 w-5" />
            </div>
          </div>

          <div className="mt-2 flex min-h-[54px] items-end justify-between gap-2">
            <div>
              <p className="hm-stat-value">{stats.total}</p>
              <p className="hm-stat-caption">Registered on platform</p>
            </div>

            <div className="hm-sparkline-wrap">
              <HelperSparkline index={0} color="var(--hm-primary)" />
            </div>
          </div>
        </div>

        <div className="hm-stat-card">
          <div className="flex items-center justify-between gap-2">
            <p className="hm-stat-label">Approved</p>
            <div className="hm-stat-icon hm-chip-green">
              <ShieldCheck className="h-5 w-5" />
            </div>
          </div>

          <div className="mt-2 flex min-h-[54px] items-end justify-between gap-2">
            <div>
              <p className="hm-stat-value">{stats.approved}</p>
              <p className="hm-stat-caption">Active approved helpers</p>
            </div>

            <div className="hm-sparkline-wrap">
              <HelperSparkline index={1} color="#10B981" />
            </div>
          </div>
        </div>

        <div className="hm-stat-card">
          <div className="flex items-center justify-between gap-2">
            <p className="hm-stat-label">Average Rating</p>
            <div className="hm-stat-icon hm-chip-amber">
              <Star className="hm-star-icon h-5 w-5" />
            </div>
          </div>

          <div className="mt-2 flex min-h-[54px] items-end justify-between gap-2">
            <div>
              <p className="hm-stat-value">
                {stats.avgRating > 0 ? stats.avgRating.toFixed(1) : EMPTY_VALUE}
              </p>
              <p className="hm-stat-caption">Across rated helpers</p>
            </div>

            <div className="hm-sparkline-wrap">
              <HelperSparkline index={2} color="var(--hm-accent)" />
            </div>
          </div>
        </div>

        <div className="hm-stat-card">
          <div className="flex items-center justify-between gap-2">
            <p className="hm-stat-label">Deactivated</p>
            <div className="hm-stat-icon hm-chip-red">
              <UserX className="h-5 w-5" />
            </div>
          </div>

          <div className="mt-2 flex min-h-[54px] items-end justify-between gap-2">
            <div>
              <p className="hm-stat-value">{stats.deactivated}</p>
              <p className="hm-stat-caption">Soft-deactivated accounts</p>
            </div>

            <div className="hm-sparkline-wrap">
              <HelperSparkline index={3} color="#E63946" />
            </div>
          </div>
        </div>
      </div>

      {/* Search and filters */}
      <div className="hm-panel mt-5 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="hm-search-wrap">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--hm-muted)]" />

            <input
              type="search"
              placeholder="Search by name, ID, phone, email�"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="hm-filter-input"
              aria-label="Search helpers"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[var(--hm-muted)] transition-colors hover:text-[var(--hm-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="relative w-full sm:w-auto sm:min-w-[210px]">
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortOption)}
              className="hm-filter-select"
              aria-label="Sort helpers"
            >
              <option value="name">Sort: Name (A-Z)</option>
              <option value="rating">Sort: Rating (High to Low)</option>
            </select>

            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--hm-muted)]" />
          </div>
        </div>

        <div className="hm-tabs mt-4">
          {HELPER_TABS.map((tab) => {
            const isActive = statusFilter === tab.key

            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setStatusFilter(tab.key)}
                className={`hm-tab ${isActive ? 'hm-tab-active' : ''}`}
                aria-pressed={isActive}
              >
                {tab.label}
                <span className="hm-tab-count">{statusCounts[tab.key]}</span>
              </button>
            )
          })}
        </div>

        {(search || statusFilter !== 'ALL' || sortBy !== 'name') && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <p className="hm-muted text-xs">
              <Filter className="mr-1 inline h-3.5 w-3.5" />
              Filters are currently applied.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="text-xs font-bold text-[var(--hm-primary)] hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>

      {/* Success notification */}
      {notice && (
        <div className="hm-success-banner mt-5" role="status">
          <ShieldCheck className="h-5 w-5 shrink-0" />

          <span className="flex-1">{notice}</span>

          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Dismiss notification"
            className="hm-icon-button"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Error notification */}
      {error && (
        <div className="hm-error-banner mt-5">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />

          <div className="flex-1">
            <p className="font-semibold">{error}</p>

            <button
              type="button"
              onClick={() => void loadData()}
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold hover:underline"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Retry loading helpers
            </button>
          </div>
        </div>
      )}

      {/* Helper directory */}
      <div className="hm-panel mt-5 min-w-0 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hm-border)] px-5 py-4">
          <div>
            <h2 className="text-sm font-bold">Helper Directory</h2>

            <p className="hm-muted mt-1 text-xs">Review helper profiles and account status.</p>
          </div>

          <div className="hm-muted flex items-center gap-2 text-xs">
            <Users className="h-4 w-4" />
            {directoryLoaded ? `${helpers.length} helpers` : 'Directory not loaded'}
          </div>
        </div>

        <div className="hm-table-wrap">
          <table className="hm-table">
            <thead>
              <tr>
                <th>Helper</th>
                <th>Contact</th>
                <th>Categories</th>
                <th>Rating</th>
                <th>Acceptance</th>
                <th>Bookings</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading && helpers.length === 0 ? (
                <tr>
                  <td colSpan={8}>
                    <div className="flex flex-col items-center justify-center gap-3 py-14 text-center">
                      <Loader2 className="h-7 w-7 animate-spin text-[var(--hm-primary)]" />
                      <span className="hm-muted text-sm">Loading helper directory�</span>
                    </div>
                  </td>
                </tr>
              ) : !directoryLoaded && helpers.length === 0 ? (
                <tr>
                  <td colSpan={8}>
                    <div className="flex flex-col items-center justify-center py-14 text-center">
                      <div className="hm-empty-icon mb-3">
                        <AlertCircle className="h-6 w-6" />
                      </div>

                      <p className="text-sm font-semibold">Helper directory unavailable</p>

                      <p className="hm-muted mt-1 text-xs">
                        The helper directory could not be loaded. Please try again.
                      </p>

                      <button
                        type="button"
                        onClick={() => void loadData()}
                        className="hm-primary-button mt-4"
                      >
                        <RefreshCw className="h-4 w-4" />
                        Try again
                      </button>
                    </div>
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={8}>
                    <div className="flex flex-col items-center justify-center py-14 text-center">
                      <div className="hm-empty-icon mb-3">
                        <Users className="h-6 w-6" />
                      </div>

                      <p className="text-sm font-semibold">No helpers found</p>

                      <p className="hm-muted mt-1 text-xs">
                        Try changing your search or selected status filter.
                      </p>

                      {(search || statusFilter !== 'ALL') && (
                        <button
                          type="button"
                          onClick={clearFilters}
                          className="mt-3 text-xs font-bold text-[var(--hm-primary)] hover:underline"
                        >
                          Clear filters
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((helper) => {
                  const categories = helper.categories ?? []

                  const canReactivate = isEligibleForReactivation(helper)

                  const canDeactivate =
                    isActiveApprovedHelper(helper) && !isHelperDeactivated(helper)

                  return (
                    <tr
                      key={helper.id}
                      onClick={() => openDetail(helper)}
                      onKeyDown={(event) => {
                        if (
                          event.target === event.currentTarget &&
                          (event.key === 'Enter' || event.key === ' ')
                        ) {
                          event.preventDefault()
                          openDetail(helper)
                        }
                      }}
                      tabIndex={0}
                      aria-label={`View details for ${helper.fullName || 'helper'}`}
                      className="cursor-pointer"
                    >
                      <td>
                        <div className="flex items-center gap-3">
                          <HelperAvatar helper={helper} />

                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold">
                              {helper.fullName || EMPTY_VALUE}
                            </p>

                            <p className="hm-muted mt-0.5 text-xs">
                              ID: {helper.id || EMPTY_VALUE}
                              {helper.city ? ` � ${helper.city}` : ''}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td>
                        <div className="max-w-[190px]">
                          <p className="truncate text-sm">{helper.phone || EMPTY_VALUE}</p>

                          {helper.email && (
                            <p className="hm-muted mt-0.5 truncate text-xs">{helper.email}</p>
                          )}
                        </div>
                      </td>

                      <td>
                        {categories.length > 0 ? (
                          <div className="flex max-w-[190px] flex-wrap gap-1.5">
                            {categories.slice(0, 2).map((category, index) => (
                              <span key={`${category}-${index}`} className="hm-category-chip">
                                {category}
                              </span>
                            ))}

                            {categories.length > 2 && (
                              <span className="hm-category-chip">+{categories.length - 2}</span>
                            )}
                          </div>
                        ) : (
                          <span className="hm-muted text-xs">{EMPTY_VALUE}</span>
                        )}
                      </td>

                      <td>
                        <div className="flex items-center gap-1.5">
                          <Star className="hm-star-icon h-3.5 w-3.5" />

                          <span className="text-sm font-bold">
                            {Number(helper.ratingAverage ?? 0).toFixed(1)}
                          </span>

                          <span className="hm-muted text-xs">({helper.ratingCount ?? 0})</span>
                        </div>
                      </td>

                      <td>
                        <span className="text-sm">
                          {helper.acceptanceRate != null
                            ? `${helper.acceptanceRate}%`
                            : EMPTY_VALUE}
                        </span>
                      </td>

                      <td>
                        <span className="text-sm font-bold">{helper.totalBookings ?? 0}</span>
                      </td>

                      <td>
                        <div className="flex flex-col items-start gap-1.5">
                          <HelperStatusDisplay helper={helper} />

                          {!isHelperDeactivated(helper) &&
                            helper.accountStatus?.toUpperCase() === 'SUSPENDED' &&
                            helper.approvalStatus?.toUpperCase() !== 'SUSPENDED' && (
                              <span className="hm-status hm-status-rejected">
                                Account Suspended
                              </span>
                            )}
                        </div>
                      </td>

                      <td
                        className="hm-action-cell"
                        onClick={(event) => event.stopPropagation()}
                        onPointerDown={(event) => event.stopPropagation()}
                      >
                        <div
                          className="hm-action-group"
                          onClick={(event) => event.stopPropagation()}
                          onPointerDown={(event) => event.stopPropagation()}
                        >
                          {/* View details */}
                          <button
                            type="button"
                            onPointerDown={(event) => event.stopPropagation()}
                            onClick={(event) => {
                              event.preventDefault()
                              event.stopPropagation()
                              openDetail(helper)
                            }}
                            title="View Details"
                            aria-label={`View ${helper.fullName || 'helper'}`}
                            className="hm-action-button"
                          >
                            <Eye className="h-4 w-4" />
                          </button>

                          {/* Deactivate approved active helper */}
                          {canDeactivate && (
                            <button
                              type="button"
                              onPointerDown={(event) => event.stopPropagation()}
                              onClick={(event) => {
                                event.preventDefault()
                                event.stopPropagation()
                                openDeactivate(helper)
                              }}
                              title="Deactivate Helper"
                              aria-label={`Deactivate ${helper.fullName || 'helper'}`}
                              className="hm-action-button hm-action-danger"
                            >
                              <UserX className="h-4 w-4" />
                            </button>
                          )}

                          {/* Reactivate approved deactivated helper */}
                          {canReactivate && (
                            <button
                              type="button"
                              onPointerDown={(event) => event.stopPropagation()}
                              onClick={(event) => {
                                event.preventDefault()
                                event.stopPropagation()
                                openReactivate(helper)
                              }}
                              title="Reactivate Helper"
                              aria-label={`Reactivate ${helper.fullName || 'helper'}`}
                              className="hm-action-button hm-action-success"
                            >
                              <UserCheck className="h-4 w-4" />
                            </button>
                          )}

                          {/* Ineligible deactivated account */}
                          {isHelperDeactivated(helper) && !canReactivate && (
                            <span
                              title="This account is not eligible for reactivation"
                              aria-label="Account is not eligible for reactivation"
                              className="inline-flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-lg opacity-40"
                            >
                              <UserX className="h-4 w-4" />
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-2 border-t border-[var(--hm-border)] px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="hm-muted text-xs">
            Showing <span className="font-bold text-[var(--hm-text)]">{filtered.length}</span> of{' '}
            <span className="font-bold text-[var(--hm-text)]">{helpers.length}</span> helpers
          </p>

          {loading && (
            <span className="hm-muted inline-flex items-center gap-1.5 text-xs">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Updating�
            </span>
          )}
        </div>
      </div>

      {/* Helper details modal */}
      {detailHelperId && (
        <DetailModal
          helperId={detailHelperId}
          initialData={detailHelperInitial}
          onClose={closeDetail}
          onHelperLoaded={handleHelperLoaded}
        />
      )}

      {/* Deactivate modal */}
      {deactivateTarget && (
        <DeactivateModal
          helper={deactivateTarget}
          onClose={() => setDeactivateTarget(null)}
          onSuccess={handleDeactivateSuccess}
        />
      )}

      {/* Reactivate modal */}
      {reactivateTarget && (
        <ReactivateModal
          helper={reactivateTarget}
          onClose={() => setReactivateTarget(null)}
          onSuccess={handleReactivateSuccess}
        />
      )}
    </div>
  )
}
