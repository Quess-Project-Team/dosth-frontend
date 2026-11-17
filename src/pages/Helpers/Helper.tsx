// import { useEffect, useMemo, useState } from 'react'
// import {
//   Users,
//   Search,
//   Star,
//   ShieldCheck,
//   TrendingUp,
//   X,
//   Eye,
//   Ban,
//   CheckCircle2,
//   ChevronDown,
//   Phone,
//   Mail,
//   MapPin,
//   Briefcase,
//   Calendar,
//   Clock,
//   Filter,
// } from 'lucide-react'
// import { initialHelpers } from '../../data/helperData'
// import type { Helper, HelperApprovalStatus, HelperStatusFilter } from '../../types/helper.types'

// const HELPER_STORAGE_KEY = 'dosth_admin_helpers'

// function loadHelpers(): Helper[] {
//   if (typeof window === 'undefined') return initialHelpers
//   try {
//     const raw = localStorage.getItem(HELPER_STORAGE_KEY)
//     if (!raw) return initialHelpers
//     const parsed = JSON.parse(raw) as Helper[]
//     return Array.isArray(parsed) && parsed.length > 0 ? parsed : initialHelpers
//   } catch {
//     return initialHelpers
//   }
// }

// function saveHelpers(helpers: Helper[]): void {
//   try {
//     localStorage.setItem(HELPER_STORAGE_KEY, JSON.stringify(helpers))
//   } catch {
//     // ignore
//   }
// }

// const statusConfig: Record<
//   HelperApprovalStatus,
//   { label: string; bg: string; text: string; ring: string }
// > = {
//   APPROVED: {
//     label: 'Active',
//     bg: 'bg-emerald-50',
//     text: 'text-emerald-700',
//     ring: 'ring-emerald-600/20',
//   },
//   PENDING: {
//     label: 'Pending KYC',
//     bg: 'bg-amber-50',
//     text: 'text-amber-700',
//     ring: 'ring-amber-600/20',
//   },
//   SUSPENDED: {
//     label: 'Suspended',
//     bg: 'bg-rose-50',
//     text: 'text-rose-700',
//     ring: 'ring-rose-600/20',
//   },
//   REJECTED: {
//     label: 'Rejected',
//     bg: 'bg-slate-100',
//     text: 'text-slate-600',
//     ring: 'ring-slate-500/20',
//   },
// }

// const STATUS_TABS: { key: HelperStatusFilter; label: string }[] = [
//   { key: 'ALL', label: 'All' },
//   { key: 'APPROVED', label: 'Active' },
//   { key: 'PENDING', label: 'Pending KYC' },
//   { key: 'SUSPENDED', label: 'Suspended' },
//   { key: 'REJECTED', label: 'Rejected' },
// ]

// function StarRating({ rating }: { rating: number }) {
//   if (rating === 0) return <span className="text-xs text-slate-400">No ratings yet</span>
//   return (
//     <span className="flex items-center gap-1">
//       <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
//       <span className="text-sm font-semibold text-slate-700">{rating.toFixed(1)}</span>
//     </span>
//   )
// }

// function AvatarInitials({
//   name,
//   color,
//   size = 'md',
// }: {
//   name: string
//   color: string
//   size?: 'md' | 'lg'
// }) {
//   const initials = name
//     .split(' ')
//     .map((n) => n[0])
//     .join('')
//     .toUpperCase()
//     .slice(0, 2)
//   const sizeClass = size === 'lg' ? 'h-14 w-14 text-lg' : 'h-9 w-9 text-sm'
//   return (
//     <div
//       className={`${color} ${sizeClass} flex shrink-0 items-center justify-center rounded-full font-bold text-white`}
//     >
//       {initials}
//     </div>
//   )
// }

// // ─── Confirm Modal ────────────────────────────────────────────────────────────
// interface ConfirmModalProps {
//   helper: Helper
//   action: 'SUSPEND' | 'ACTIVATE' | 'APPROVE' | 'REJECT'
//   onConfirm: () => void
//   onClose: () => void
// }

// function ConfirmModal({ helper, action, onConfirm, onClose }: ConfirmModalProps) {
//   const isDestructive = action === 'SUSPEND' || action === 'REJECT'
//   const labels = {
//     SUSPEND: { title: 'Suspend Helper', desc: 'This will prevent the helper from accepting new bookings.', btn: 'Suspend' },
//     ACTIVATE: { title: 'Activate Helper', desc: 'This will allow the helper to receive and accept bookings again.', btn: 'Activate' },
//     APPROVE: { title: 'Approve Helper', desc: 'This will approve the helper and allow them to start accepting bookings.', btn: 'Approve' },
//     REJECT: { title: 'Reject Helper', desc: 'This will reject the helper application and they will be notified.', btn: 'Reject' },
//   }
//   const { title, desc, btn } = labels[action]

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
//       <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
//         <h3 className="text-base font-semibold text-slate-900">{title}</h3>
//         <p className="mt-1 text-sm text-slate-500">
//           <span className="font-medium text-slate-700">{helper.fullName}</span> — {desc}
//         </p>
//         <div className="mt-5 flex justify-end gap-3">
//           <button
//             onClick={onClose}
//             className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={onConfirm}
//             className={`rounded-xl px-4 py-2 text-sm font-semibold text-white ${
//               isDestructive ? 'bg-rose-600 hover:bg-rose-700' : 'bg-emerald-600 hover:bg-emerald-700'
//             }`}
//           >
//             {btn}
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }

// // ─── Detail Modal ─────────────────────────────────────────────────────────────
// interface DetailModalProps {
//   helper: Helper
//   onClose: () => void
//   onAction: (helper: Helper, action: 'SUSPEND' | 'ACTIVATE' | 'APPROVE' | 'REJECT') => void
// }

// function DetailModal({ helper, onClose, onAction }: DetailModalProps) {
//   const cfg = statusConfig[helper.approvalStatus]
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
//       <div className="scrollbar-hidden w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-xl" style={{ maxHeight: '90vh' }}>
//         {/* Header */}
//         <div className="flex items-start justify-between border-b border-slate-100 p-6">
//           <div className="flex items-center gap-4">
//             <AvatarInitials name={helper.fullName} color={helper.avatarColor} size="lg" />
//             <div>
//               <h2 className="text-lg font-bold text-slate-900">{helper.fullName}</h2>
//               <p className="text-sm text-slate-500">{helper.id}</p>
//               <span
//                 className={`mt-1 inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${cfg.bg} ${cfg.text} ${cfg.ring}`}
//               >
//                 {cfg.label}
//               </span>
//             </div>
//           </div>
//           <button onClick={onClose} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100">
//             <X className="h-4 w-4" />
//           </button>
//         </div>

//         {/* Body */}
//         <div className="space-y-5 p-6">
//           {/* Contact */}
//           <div className="grid grid-cols-2 gap-3">
//             <div className="flex items-center gap-2 text-sm text-slate-600">
//               <Mail className="h-4 w-4 shrink-0 text-slate-400" />
//               <span className="truncate">{helper.email}</span>
//             </div>
//             <div className="flex items-center gap-2 text-sm text-slate-600">
//               <Phone className="h-4 w-4 shrink-0 text-slate-400" />
//               <span>{helper.phone}</span>
//             </div>
//             <div className="flex items-center gap-2 text-sm text-slate-600">
//               <MapPin className="h-4 w-4 shrink-0 text-slate-400" />
//               <span>{helper.city}</span>
//             </div>
//             <div className="flex items-center gap-2 text-sm text-slate-600">
//               <Briefcase className="h-4 w-4 shrink-0 text-slate-400" />
//               <span>{helper.experience} experience</span>
//             </div>
//             <div className="flex items-center gap-2 text-sm text-slate-600">
//               <Calendar className="h-4 w-4 shrink-0 text-slate-400" />
//               <span>Joined {new Date(helper.joinedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
//             </div>
//             <div className="flex items-center gap-2 text-sm text-slate-600">
//               <Clock className="h-4 w-4 shrink-0 text-slate-400" />
//               <span>Active {new Date(helper.lastActive).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
//             </div>
//           </div>

//           {/* Bio */}
//           <div>
//             <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">About</p>
//             <p className="text-sm text-slate-600">{helper.bio}</p>
//           </div>

//           {/* Stats */}
//           <div className="grid grid-cols-2 gap-3">
//             <div className="rounded-xl bg-slate-50 p-3">
//               <p className="text-xs text-slate-500">Rating</p>
//               <div className="mt-1">
//                 <StarRating rating={helper.rating} />
//               </div>
//               {helper.ratingCount > 0 && (
//                 <p className="text-xs text-slate-400">{helper.ratingCount} reviews</p>
//               )}
//             </div>
//             <div className="rounded-xl bg-slate-50 p-3">
//               <p className="text-xs text-slate-500">Acceptance Rate</p>
//               <p className="mt-1 text-lg font-bold text-slate-900">
//                 {helper.acceptanceRate > 0 ? `${helper.acceptanceRate}%` : '—'}
//               </p>
//             </div>
//             <div className="rounded-xl bg-slate-50 p-3">
//               <p className="text-xs text-slate-500">Total Bookings</p>
//               <p className="mt-1 text-lg font-bold text-slate-900">{helper.totalBookings}</p>
//             </div>
//             <div className="rounded-xl bg-slate-50 p-3">
//               <p className="text-xs text-slate-500">Total Earnings</p>
//               <p className="mt-1 text-lg font-bold text-slate-900">
//                 {helper.totalEarnings > 0 ? `₹${helper.totalEarnings.toLocaleString('en-IN')}` : '—'}
//               </p>
//             </div>
//           </div>

//           {/* Categories */}
//           <div>
//             <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">Service Categories</p>
//             <div className="flex flex-wrap gap-2">
//               {helper.categories.map((cat) => (
//                 <span
//                   key={cat.id}
//                   className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-600/20"
//                 >
//                   {cat.name}
//                 </span>
//               ))}
//             </div>
//           </div>

//           {/* KYC */}
//           <div className="flex items-center gap-2">
//             <ShieldCheck
//               className={`h-4 w-4 ${helper.kycVerified ? 'text-emerald-600' : 'text-slate-400'}`}
//             />
//             <span className={`text-sm font-medium ${helper.kycVerified ? 'text-emerald-700' : 'text-slate-500'}`}>
//               {helper.kycVerified ? 'KYC Verified' : 'KYC Not Verified'}
//             </span>
//           </div>
//         </div>

//         {/* Footer actions */}
//         <div className="flex justify-end gap-3 border-t border-slate-100 px-6 py-4">
//           {helper.approvalStatus === 'APPROVED' && (
//             <button
//               onClick={() => { onAction(helper, 'SUSPEND'); onClose() }}
//               className="flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
//             >
//               <Ban className="h-3.5 w-3.5" /> Suspend
//             </button>
//           )}
//           {helper.approvalStatus === 'SUSPENDED' && (
//             <button
//               onClick={() => { onAction(helper, 'ACTIVATE'); onClose() }}
//               className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
//             >
//               <CheckCircle2 className="h-3.5 w-3.5" /> Activate
//             </button>
//           )}
//           {helper.approvalStatus === 'PENDING' && (
//             <>
//               <button
//                 onClick={() => { onAction(helper, 'REJECT'); onClose() }}
//                 className="flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
//               >
//                 <Ban className="h-3.5 w-3.5" /> Reject
//               </button>
//               <button
//                 onClick={() => { onAction(helper, 'APPROVE'); onClose() }}
//                 className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
//               >
//                 <CheckCircle2 className="h-3.5 w-3.5" /> Approve
//               </button>
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }

// // ─── Main Page ────────────────────────────────────────────────────────────────
// export default function HelperManagement() {
//   const [helpers, setHelpers] = useState<Helper[]>([])
//   const [search, setSearch] = useState('')
//   const [statusFilter, setStatusFilter] = useState<HelperStatusFilter>('ALL')
//   const [categoryFilter, setCategoryFilter] = useState('ALL')
//   const [sortBy, setSortBy] = useState<'name' | 'rating' | 'bookings' | 'earnings'>('name')
//   const [viewHelper, setViewHelper] = useState<Helper | null>(null)
//   const [confirmAction, setConfirmAction] = useState<{
//     helper: Helper
//     action: 'SUSPEND' | 'ACTIVATE' | 'APPROVE' | 'REJECT'
//   } | null>(null)

//   useEffect(() => {
//     setHelpers(loadHelpers())
//   }, [])

//   // All unique categories
//   const allCategories = useMemo(() => {
//     const seen = new Set<string>()
//     const cats: { id: string; name: string }[] = []
//     helpers.forEach((h) => {
//       h.categories.forEach((c) => {
//         if (!seen.has(c.id)) {
//           seen.add(c.id)
//           cats.push(c)
//         }
//       })
//     })
//     return cats.sort((a, b) => a.name.localeCompare(b.name))
//   }, [helpers])

//   // Stats
//   const stats = useMemo(() => {
//     const active = helpers.filter((h) => h.approvalStatus === 'APPROVED').length
//     const pending = helpers.filter((h) => h.approvalStatus === 'PENDING').length
//     const kycVerified = helpers.filter((h) => h.kycVerified).length
//     const totalBookings = helpers.reduce((sum, h) => sum + h.totalBookings, 0)
//     const ratedHelpers = helpers.filter((h) => h.ratingCount > 0)
//     const avgRating =
//       ratedHelpers.length > 0
//         ? ratedHelpers.reduce((sum, h) => sum + h.rating, 0) / ratedHelpers.length
//         : 0
//     return { total: helpers.length, active, pending, kycVerified, totalBookings, avgRating }
//   }, [helpers])

//   // Filtered + sorted list
//   const filtered = useMemo(() => {
//     let list = [...helpers]
//     if (search.trim()) {
//       const q = search.toLowerCase()
//       list = list.filter(
//         (h) =>
//           h.fullName.toLowerCase().includes(q) ||
//           h.email.toLowerCase().includes(q) ||
//           h.phone.includes(q) ||
//           h.city.toLowerCase().includes(q) ||
//           h.id.toLowerCase().includes(q) ||
//           h.categories.some((c) => c.name.toLowerCase().includes(q)),
//       )
//     }
//     if (statusFilter !== 'ALL') {
//       list = list.filter((h) => h.approvalStatus === statusFilter)
//     }
//     if (categoryFilter !== 'ALL') {
//       list = list.filter((h) => h.categories.some((c) => c.id === categoryFilter))
//     }
//     list.sort((a, b) => {
//       switch (sortBy) {
//         case 'rating': return b.rating - a.rating
//         case 'bookings': return b.totalBookings - a.totalBookings
//         case 'earnings': return b.totalEarnings - a.totalEarnings
//         default: return a.fullName.localeCompare(b.fullName)
//       }
//     })
//     return list
//   }, [helpers, search, statusFilter, categoryFilter, sortBy])

//   function applyAction(helper: Helper, action: 'SUSPEND' | 'ACTIVATE' | 'APPROVE' | 'REJECT') {
//     const newStatus: HelperApprovalStatus =
//       action === 'SUSPEND' ? 'SUSPENDED' :
//       action === 'ACTIVATE' ? 'APPROVED' :
//       action === 'APPROVE' ? 'APPROVED' : 'REJECTED'

//     const updated = helpers.map((h) =>
//       h.id === helper.id ? { ...h, approvalStatus: newStatus } : h,
//     )
//     setHelpers(updated)
//     saveHelpers(updated)
//   }

//   function handleConfirmAction() {
//     if (!confirmAction) return
//     applyAction(confirmAction.helper, confirmAction.action)
//     setConfirmAction(null)
//   }

//   return (
//     <div className="space-y-6">
//       {/* ── Header ── */}
//       <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
//         <div className="flex items-start gap-4">
//           <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-100">
//             <Users className="h-6 w-6 text-blue-600" />
//           </div>
//           <div>
//             <h1 className="text-2xl font-bold text-slate-900">Helper Management</h1>
//             <p className="text-sm text-slate-500">
//               Manage, monitor, and moderate all registered service helpers.
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* ── Stats Cards ── */}
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
//         {/* Total */}
//         <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
//           <div className="flex items-center justify-between">
//             <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Total Helpers</p>
//             <div className="rounded-xl bg-blue-50 p-2">
//               <Users className="h-4 w-4 text-blue-600" />
//             </div>
//           </div>
//           <p className="mt-3 text-3xl font-bold text-slate-900">{stats.total}</p>
//           <p className="mt-1 text-xs text-slate-500">
//             <span className="font-medium text-emerald-600">{stats.active} active</span>
//             {' · '}
//             <span className="font-medium text-amber-600">{stats.pending} pending</span>
//           </p>
//         </div>

//         {/* Avg Rating */}
//         <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
//           <div className="flex items-center justify-between">
//             <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Avg. Rating</p>
//             <div className="rounded-xl bg-amber-50 p-2">
//               <Star className="h-4 w-4 text-amber-500" />
//             </div>
//           </div>
//           <p className="mt-3 text-3xl font-bold text-slate-900">{stats.avgRating.toFixed(1)}</p>
//           <p className="mt-1 text-xs text-slate-500">across rated helpers</p>
//         </div>

//         {/* KYC Verified */}
//         <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
//           <div className="flex items-center justify-between">
//             <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">KYC Verified</p>
//             <div className="rounded-xl bg-emerald-50 p-2">
//               <ShieldCheck className="h-4 w-4 text-emerald-600" />
//             </div>
//           </div>
//           <p className="mt-3 text-3xl font-bold text-slate-900">{stats.kycVerified}</p>
//           <p className="mt-1 text-xs text-slate-500">of {stats.total} helpers verified</p>
//         </div>

//         {/* Bookings */}
//         <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
//           <div className="flex items-center justify-between">
//             <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Total Bookings</p>
//             <div className="rounded-xl bg-violet-50 p-2">
//               <TrendingUp className="h-4 w-4 text-violet-600" />
//             </div>
//           </div>
//           <p className="mt-3 text-3xl font-bold text-slate-900">{stats.totalBookings}</p>
//           <p className="mt-1 text-xs text-slate-500">fulfilled by all helpers</p>
//         </div>
//       </div>

//       {/* ── Filters ── */}
//       <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
//         <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//           {/* Search */}
//           <div className="relative max-w-sm flex-1">
//             <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
//             <input
//               type="text"
//               placeholder="Search by name, ID, city, category…"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:outline-none"
//             />
//           </div>

//           <div className="flex flex-wrap items-center gap-2">
//             {/* Category filter */}
//             <div className="relative">
//               <Filter className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
//               <select
//                 value={categoryFilter}
//                 onChange={(e) => setCategoryFilter(e.target.value)}
//                 className="rounded-xl border border-slate-200 bg-slate-50 py-2 pl-7 pr-7 text-sm text-slate-700 focus:border-blue-400 focus:outline-none appearance-none"
//               >
//                 <option value="ALL">All Categories</option>
//                 {allCategories.map((c) => (
//                   <option key={c.id} value={c.id}>{c.name}</option>
//                 ))}
//               </select>
//               <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
//             </div>

//             {/* Sort */}
//             <div className="relative">
//               <select
//                 value={sortBy}
//                 onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
//                 className="rounded-xl border border-slate-200 bg-slate-50 py-2 pl-3 pr-7 text-sm text-slate-700 focus:border-blue-400 focus:outline-none appearance-none"
//               >
//                 <option value="name">Sort: Name</option>
//                 <option value="rating">Sort: Rating</option>
//                 <option value="bookings">Sort: Bookings</option>
//                 <option value="earnings">Sort: Earnings</option>
//               </select>
//               <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
//             </div>
//           </div>
//         </div>

//         {/* Status tabs */}
//         <div className="mt-3 flex flex-wrap gap-1 border-t border-slate-100 pt-3">
//           {STATUS_TABS.map((tab) => {
//             const count =
//               tab.key === 'ALL'
//                 ? helpers.length
//                 : helpers.filter((h) => h.approvalStatus === tab.key).length
//             const isActive = statusFilter === tab.key
//             return (
//               <button
//                 key={tab.key}
//                 onClick={() => setStatusFilter(tab.key)}
//                 className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
//                   isActive
//                     ? 'bg-blue-600 text-white'
//                     : 'text-slate-600 hover:bg-slate-100'
//                 }`}
//               >
//                 {tab.label}
//                 <span
//                   className={`rounded-full px-1.5 py-0.5 text-xs font-semibold ${
//                     isActive ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-500'
//                   }`}
//                 >
//                   {count}
//                 </span>
//               </button>
//             )
//           })}
//         </div>
//       </div>

//       {/* ── Table ── */}
//       <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
//         <div className="overflow-x-auto">
//           <table className="min-w-full">
//             <thead>
//               <tr className="border-b border-slate-200 bg-slate-50">
//                 <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Helper</th>
//                 <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Contact</th>
//                 <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Categories</th>
//                 <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Rating</th>
//                 <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Acceptance</th>
//                 <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Bookings</th>
//                 <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Status</th>
//                 <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-100">
//               {filtered.length === 0 ? (
//                 <tr>
//                   <td colSpan={8} className="py-16 text-center text-sm text-slate-400">
//                     No helpers match the current filters.
//                   </td>
//                 </tr>
//               ) : (
//                 filtered.map((helper) => {
//                   const cfg = statusConfig[helper.approvalStatus]
//                   return (
//                     <tr
//                       key={helper.id}
//                       className="transition-colors hover:bg-slate-50/60 cursor-pointer"
//                       onClick={() => setViewHelper(helper)}
//                     >
//                       {/* Helper */}
//                       <td className="px-5 py-4">
//                         <div className="flex items-center gap-3">
//                           <AvatarInitials name={helper.fullName} color={helper.avatarColor} />
//                           <div>
//                             <p className="text-sm font-semibold text-slate-900">{helper.fullName}</p>
//                             <p className="text-xs text-slate-400">{helper.id} · {helper.city}</p>
//                           </div>
//                         </div>
//                       </td>

//                       {/* Contact */}
//                       <td className="px-5 py-4">
//                         <p className="text-sm text-slate-700">{helper.phone}</p>
//                         <p className="text-xs text-slate-400 truncate max-w-[180px]">{helper.email}</p>
//                       </td>

//                       {/* Categories */}
//                       <td className="px-5 py-4">
//                         <div className="flex flex-wrap gap-1">
//                           {helper.categories.slice(0, 2).map((c) => (
//                             <span
//                               key={c.id}
//                               className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-600/20"
//                             >
//                               {c.name}
//                             </span>
//                           ))}
//                           {helper.categories.length > 2 && (
//                             <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500">
//                               +{helper.categories.length - 2}
//                             </span>
//                           )}
//                         </div>
//                       </td>

//                       {/* Rating */}
//                       <td className="px-5 py-4">
//                         <StarRating rating={helper.rating} />
//                         {helper.ratingCount > 0 && (
//                           <p className="text-xs text-slate-400">{helper.ratingCount} reviews</p>
//                         )}
//                       </td>

//                       {/* Acceptance */}
//                       <td className="px-5 py-4">
//                         <span className="text-sm font-medium text-slate-700">
//                           {helper.acceptanceRate > 0 ? `${helper.acceptanceRate}%` : '—'}
//                         </span>
//                       </td>

//                       {/* Bookings */}
//                       <td className="px-5 py-4">
//                         <span className="text-sm font-semibold text-slate-900">{helper.totalBookings}</span>
//                       </td>

//                       {/* Status */}
//                       <td className="px-5 py-4">
//                         <span
//                           className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${cfg.bg} ${cfg.text} ${cfg.ring}`}
//                         >
//                           {cfg.label}
//                         </span>
//                         {helper.kycVerified && (
//                           <ShieldCheck className="ml-1.5 inline h-3 w-3 text-emerald-500" />
//                         )}
//                       </td>

//                       {/* Actions */}
//                       <td
//                         className="px-5 py-4 text-right"
//                         onClick={(e) => e.stopPropagation()}
//                       >
//                         <div className="flex items-center justify-end gap-2">
//                           <button
//                             onClick={() => setViewHelper(helper)}
//                             title="View Profile"
//                             className="rounded-lg p-1.5 text-slate-400 hover:bg-blue-50 hover:text-blue-600"
//                           >
//                             <Eye className="h-4 w-4" />
//                           </button>
//                           {helper.approvalStatus === 'APPROVED' && (
//                             <button
//                               onClick={() => setConfirmAction({ helper, action: 'SUSPEND' })}
//                               title="Suspend"
//                               className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
//                             >
//                               <Ban className="h-4 w-4" />
//                             </button>
//                           )}
//                           {helper.approvalStatus === 'SUSPENDED' && (
//                             <button
//                               onClick={() => setConfirmAction({ helper, action: 'ACTIVATE' })}
//                               title="Activate"
//                               className="rounded-lg p-1.5 text-slate-400 hover:bg-emerald-50 hover:text-emerald-600"
//                             >
//                               <CheckCircle2 className="h-4 w-4" />
//                             </button>
//                           )}
//                           {helper.approvalStatus === 'PENDING' && (
//                             <button
//                               onClick={() => setConfirmAction({ helper, action: 'APPROVE' })}
//                               title="Approve"
//                               className="rounded-lg p-1.5 text-slate-400 hover:bg-emerald-50 hover:text-emerald-600"
//                             >
//                               <CheckCircle2 className="h-4 w-4" />
//                             </button>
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

//         {/* Footer count */}
//         {filtered.length > 0 && (
//           <div className="border-t border-slate-100 px-5 py-3">
//             <p className="text-xs text-slate-400">
//               Showing <span className="font-medium text-slate-600">{filtered.length}</span> of{' '}
//               <span className="font-medium text-slate-600">{helpers.length}</span> helpers
//             </p>
//           </div>
//         )}
//       </div>

//       {/* ── Modals ── */}
//       {viewHelper && (
//         <DetailModal
//           helper={viewHelper}
//           onClose={() => setViewHelper(null)}
//           onAction={(h, action) => setConfirmAction({ helper: h, action })}
//         />
//       )}

//       {confirmAction && (
//         <ConfirmModal
//           helper={confirmAction.helper}
//           action={confirmAction.action}
//           onConfirm={handleConfirmAction}
//           onClose={() => setConfirmAction(null)}
//         />
//       )}
//     </div>
//   )
// }
import { useEffect, useMemo, useState } from 'react'
import {
  Users,
  Search,
  Star,
  ShieldCheck,
  TrendingUp,
  X,
  Eye,
  Ban,
  CheckCircle2,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  Briefcase,
  Calendar,
  Clock,
  Filter,
} from 'lucide-react'

import { initialHelpers } from '../../data/helperData'
import type {
  Helper,
  HelperApprovalStatus,
  HelperStatusFilter,
} from '../../types/helper.types'

const HELPER_STORAGE_KEY = 'dosth_admin_helpers'

// ─── Local Storage ────────────────────────────────────────────────────────────

function loadHelpers(): Helper[] {
  if (typeof window === 'undefined') return initialHelpers

  try {
    const raw = localStorage.getItem(HELPER_STORAGE_KEY)

    if (!raw) return initialHelpers

    const parsed = JSON.parse(raw) as Helper[]

    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : initialHelpers
  } catch {
    return initialHelpers
  }
}

function saveHelpers(helpers: Helper[]): void {
  try {
    localStorage.setItem(
      HELPER_STORAGE_KEY,
      JSON.stringify(helpers),
    )
  } catch {
    // ignore
  }
}

// ─── Status Configuration ────────────────────────────────────────────────────

const statusConfig: Record<
  HelperApprovalStatus,
  { label: string; bg: string; text: string; ring: string }
> = {
  APPROVED: {
    label: 'Active',
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    ring: 'ring-emerald-600/20',
  },
  PENDING: {
    label: 'Pending KYC',
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    ring: 'ring-amber-600/20',
  },
  SUSPENDED: {
    label: 'Suspended',
    bg: 'bg-rose-50',
    text: 'text-rose-700',
    ring: 'ring-rose-600/20',
  },
  REJECTED: {
    label: 'Rejected',
    bg: 'bg-slate-100',
    text: 'text-slate-600',
    ring: 'ring-slate-500/20',
  },
}

const STATUS_TABS: {
  key: HelperStatusFilter
  label: string
}[] = [
  { key: 'ALL', label: 'All' },
  { key: 'APPROVED', label: 'Active' },
  { key: 'PENDING', label: 'Pending KYC' },
  { key: 'SUSPENDED', label: 'Suspended' },
  { key: 'REJECTED', label: 'Rejected' },
]

// ─── Star Rating ─────────────────────────────────────────────────────────────

function StarRating({ rating }: { rating: number }) {
  if (rating === 0) {
    return (
      <span className="text-xs text-slate-400">
        No ratings yet
      </span>
    )
  }

  return (
    <span className="flex items-center gap-1">
      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />

      <span className="text-sm font-semibold text-slate-700">
        {rating.toFixed(1)}
      </span>
    </span>
  )
}

// ─── Avatar Initials ─────────────────────────────────────────────────────────

function AvatarInitials({
  name,
  color,
  size = 'md',
}: {
  name: string
  color: string
  size?: 'md' | 'lg'
}) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  const sizeClass =
    size === 'lg'
      ? 'h-14 w-14 text-lg'
      : 'h-9 w-9 text-sm'

  return (
    <div
      className={`${color} ${sizeClass} flex shrink-0 items-center justify-center rounded-full font-bold text-white`}
    >
      {initials}
    </div>
  )
}

// ─── Confirm Modal ────────────────────────────────────────────────────────────

interface ConfirmModalProps {
  helper: Helper
  action: 'SUSPEND' | 'ACTIVATE' | 'APPROVE' | 'REJECT'
  onConfirm: () => void
  onClose: () => void
}

function ConfirmModal({
  helper,
  action,
  onConfirm,
  onClose,
}: ConfirmModalProps) {
  const isDestructive =
    action === 'SUSPEND' || action === 'REJECT'

  const labels = {
    SUSPEND: {
      title: 'Suspend Helper',
      desc: 'This will prevent the helper from accepting new bookings.',
      btn: 'Suspend',
    },
    ACTIVATE: {
      title: 'Activate Helper',
      desc: 'This will allow the helper to receive and accept bookings again.',
      btn: 'Activate',
    },
    APPROVE: {
      title: 'Approve Helper',
      desc: 'This will approve the helper and allow them to start accepting bookings.',
      btn: 'Approve',
    },
    REJECT: {
      title: 'Reject Helper',
      desc: 'This will reject the helper application and they will be notified.',
      btn: 'Reject',
    },
  }

  const { title, desc, btn } = labels[action]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">

        <h3 className="text-base font-semibold text-slate-900">
          {title}
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          <span className="font-medium text-slate-700">
            {helper.fullName}
          </span>
          {' — '}
          {desc}
        </p>

        <div className="mt-5 flex justify-end gap-3">

          <button
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className={`rounded-xl px-4 py-2 text-sm font-semibold text-white ${
              isDestructive
                ? 'bg-rose-600 hover:bg-rose-700'
                : 'bg-emerald-600 hover:bg-emerald-700'
            }`}
          >
            {btn}
          </button>

        </div>
      </div>
    </div>
  )
}

// ─── Detail Modal ─────────────────────────────────────────────────────────────

interface DetailModalProps {
  helper: Helper
  onClose: () => void
  onAction: (
    helper: Helper,
    action: 'SUSPEND' | 'ACTIVATE' | 'APPROVE' | 'REJECT'
  ) => void
}

function DetailModal({
  helper,
  onClose,
  onAction,
}: DetailModalProps) {
  const cfg = statusConfig[helper.approvalStatus]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">

      <div
        className="scrollbar-hidden w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-xl"
        style={{
          maxHeight: '90vh',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >

        {/* Header */}

        <div className="flex items-start justify-between border-b border-slate-100 p-6">

          <div className="flex items-center gap-4">

            <AvatarInitials
              name={helper.fullName}
              color={helper.avatarColor}
              size="lg"
            />

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {helper.fullName}
              </h2>

              <p className="text-sm text-slate-500">
                {helper.id}
              </p>

              <span
                className={`mt-1 inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${cfg.bg} ${cfg.text} ${cfg.ring}`}
              >
                {cfg.label}
              </span>
            </div>

          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>

        </div>

        {/* Body */}

        <div className="space-y-5 p-6">

          {/* Contact */}

          <div className="grid grid-cols-2 gap-3">

            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Mail className="h-4 w-4 shrink-0 text-slate-400" />
              <span className="truncate">{helper.email}</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Phone className="h-4 w-4 shrink-0 text-slate-400" />
              <span>{helper.phone}</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-600">
              <MapPin className="h-4 w-4 shrink-0 text-slate-400" />
              <span>{helper.city}</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Briefcase className="h-4 w-4 shrink-0 text-slate-400" />
              <span>{helper.experience} experience</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Calendar className="h-4 w-4 shrink-0 text-slate-400" />

              <span>
                Joined{' '}
                {new Date(helper.joinedAt).toLocaleDateString(
                  'en-IN',
                  {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  }
                )}
              </span>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Clock className="h-4 w-4 shrink-0 text-slate-400" />

              <span>
                Active{' '}
                {new Date(helper.lastActive).toLocaleDateString(
                  'en-IN',
                  {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  }
                )}
              </span>
            </div>

          </div>

          {/* Bio */}

          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
              About
            </p>

            <p className="text-sm text-slate-600">
              {helper.bio}
            </p>
          </div>

          {/* Stats */}

          <div className="grid grid-cols-2 gap-3">

            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-xs text-slate-500">
                Rating
              </p>

              <div className="mt-1">
                <StarRating rating={helper.rating} />
              </div>

              {helper.ratingCount > 0 && (
                <p className="text-xs text-slate-400">
                  {helper.ratingCount} reviews
                </p>
              )}
            </div>

            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-xs text-slate-500">
                Acceptance Rate
              </p>

              <p className="mt-1 text-lg font-bold text-slate-900">
                {helper.acceptanceRate > 0
                  ? `${helper.acceptanceRate}%`
                  : '—'}
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-xs text-slate-500">
                Total Bookings
              </p>

              <p className="mt-1 text-lg font-bold text-slate-900">
                {helper.totalBookings}
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-xs text-slate-500">
                Total Earnings
              </p>

              <p className="mt-1 text-lg font-bold text-slate-900">
                {helper.totalEarnings > 0
                  ? `₹${helper.totalEarnings.toLocaleString('en-IN')}`
                  : '—'}
              </p>
            </div>

          </div>

          {/* Categories */}

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Service Categories
            </p>

            <div className="flex flex-wrap gap-2">
              {helper.categories.map((cat) => (
                <span
                  key={cat.id}
                  className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-600/20"
                >
                  {cat.name}
                </span>
              ))}
            </div>
          </div>

          {/* KYC */}

          <div className="flex items-center gap-2">

            <ShieldCheck
              className={`h-4 w-4 ${
                helper.kycVerified
                  ? 'text-emerald-600'
                  : 'text-slate-400'
              }`}
            />

            <span
              className={`text-sm font-medium ${
                helper.kycVerified
                  ? 'text-emerald-700'
                  : 'text-slate-500'
              }`}
            >
              {helper.kycVerified
                ? 'KYC Verified'
                : 'KYC Not Verified'}
            </span>

          </div>

        </div>

        {/* Footer Actions */}

        <div className="flex justify-end gap-3 border-t border-slate-100 px-6 py-4">

          {helper.approvalStatus === 'APPROVED' && (
            <button
              onClick={() => {
                onAction(helper, 'SUSPEND')
                onClose()
              }}
              className="flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
            >
              <Ban className="h-3.5 w-3.5" />
              Suspend
            </button>
          )}

          {helper.approvalStatus === 'SUSPENDED' && (
            <button
              onClick={() => {
                onAction(helper, 'ACTIVATE')
                onClose()
              }}
              className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Activate
            </button>
          )}

          {helper.approvalStatus === 'PENDING' && (
            <>
              <button
                onClick={() => {
                  onAction(helper, 'REJECT')
                  onClose()
                }}
                className="flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
              >
                <Ban className="h-3.5 w-3.5" />
                Reject
              </button>

              <button
                onClick={() => {
                  onAction(helper, 'APPROVE')
                  onClose()
                }}
                className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Approve
              </button>
            </>
          )}

        </div>

      </div>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function HelperManagement() {
  const [helpers, setHelpers] = useState<Helper[]>([])
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] =
    useState<HelperStatusFilter>('ALL')
  const [categoryFilter, setCategoryFilter] = useState('ALL')

  const [sortBy, setSortBy] = useState<
    'name' | 'rating' | 'bookings' | 'earnings'
  >('name')

  const [viewHelper, setViewHelper] = useState<Helper | null>(null)

  const [confirmAction, setConfirmAction] = useState<{
    helper: Helper
    action: 'SUSPEND' | 'ACTIVATE' | 'APPROVE' | 'REJECT'
  } | null>(null)

  useEffect(() => {
    setHelpers(loadHelpers())
  }, [])

  // All unique categories

  const allCategories = useMemo(() => {
    const seen = new Set<string>()
    const cats: { id: string; name: string }[] = []

    helpers.forEach((h) => {
      h.categories.forEach((c) => {
        if (!seen.has(c.id)) {
          seen.add(c.id)
          cats.push(c)
        }
      })
    })

    return cats.sort((a, b) =>
      a.name.localeCompare(b.name)
    )
  }, [helpers])

  // Stats

  const stats = useMemo(() => {
    const active = helpers.filter(
      (h) => h.approvalStatus === 'APPROVED'
    ).length

    const pending = helpers.filter(
      (h) => h.approvalStatus === 'PENDING'
    ).length

    const kycVerified = helpers.filter(
      (h) => h.kycVerified
    ).length

    const totalBookings = helpers.reduce(
      (sum, h) => sum + h.totalBookings,
      0
    )

    const ratedHelpers = helpers.filter(
      (h) => h.ratingCount > 0
    )

    const avgRating =
      ratedHelpers.length > 0
        ? ratedHelpers.reduce(
            (sum, h) => sum + h.rating,
            0
          ) / ratedHelpers.length
        : 0

    return {
      total: helpers.length,
      active,
      pending,
      kycVerified,
      totalBookings,
      avgRating,
    }
  }, [helpers])

  // Filtered + Sorted List

  const filtered = useMemo(() => {
    let list = [...helpers]

    if (search.trim()) {
      const q = search.toLowerCase()

      list = list.filter(
        (h) =>
          h.fullName.toLowerCase().includes(q) ||
          h.email.toLowerCase().includes(q) ||
          h.phone.includes(q) ||
          h.city.toLowerCase().includes(q) ||
          h.id.toLowerCase().includes(q) ||
          h.categories.some((c) =>
            c.name.toLowerCase().includes(q)
          )
      )
    }

    if (statusFilter !== 'ALL') {
      list = list.filter(
        (h) => h.approvalStatus === statusFilter
      )
    }

    if (categoryFilter !== 'ALL') {
      list = list.filter((h) =>
        h.categories.some(
          (c) => c.id === categoryFilter
        )
      )
    }

    list.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating

        case 'bookings':
          return b.totalBookings - a.totalBookings

        case 'earnings':
          return b.totalEarnings - a.totalEarnings

        default:
          return a.fullName.localeCompare(b.fullName)
      }
    })

    return list
  }, [
    helpers,
    search,
    statusFilter,
    categoryFilter,
    sortBy,
  ])

  // Apply Helper Action

  function applyAction(
    helper: Helper,
    action: 'SUSPEND' | 'ACTIVATE' | 'APPROVE' | 'REJECT'
  ) {
    const newStatus: HelperApprovalStatus =
      action === 'SUSPEND'
        ? 'SUSPENDED'
        : action === 'ACTIVATE'
          ? 'APPROVED'
          : action === 'APPROVE'
            ? 'APPROVED'
            : 'REJECTED'

    const updated = helpers.map((h) =>
      h.id === helper.id
        ? { ...h, approvalStatus: newStatus }
        : h
    )

    setHelpers(updated)
    saveHelpers(updated)
  }

  // Confirm Action

  function handleConfirmAction() {
    if (!confirmAction) return

    applyAction(
      confirmAction.helper,
      confirmAction.action
    )

    setConfirmAction(null)
  }

  // ─── Render ─────────────────────────────────────────────────────────────────

  return (
    <div className="space-y-6">

      {/* Hide all scrollbars but keep scrolling enabled */}

      <style>{`
        html,
        body,
        #root,
        * {
          scrollbar-width: none !important;
          -ms-overflow-style: none !important;
        }

        *::-webkit-scrollbar {
          display: none !important;
          width: 0 !important;
          height: 0 !important;
        }
      `}</style>

      {/* Header */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

        <div className="flex items-start gap-4">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-100">
            <Users className="h-6 w-6 text-blue-600" />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Helper Management
            </h1>

            <p className="text-sm text-slate-500">
              Manage, monitor, and moderate all registered service helpers.
            </p>
          </div>

        </div>
      </div>

      {/* Stats Cards */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

        {/* Total Helpers */}

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">

          <div className="flex items-center justify-between">

            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Helpers
            </p>

            <div className="rounded-xl bg-blue-50 p-2">
              <Users className="h-4 w-4 text-blue-600" />
            </div>

          </div>

          <p className="mt-3 text-3xl font-bold text-slate-900">
            {stats.total}
          </p>

          <p className="mt-1 text-xs text-slate-500">
            <span className="font-medium text-emerald-600">
              {stats.active} active
            </span>

            {' · '}

            <span className="font-medium text-amber-600">
              {stats.pending} pending
            </span>
          </p>

        </div>

        {/* Average Rating */}

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">

          <div className="flex items-center justify-between">

            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Avg. Rating
            </p>

            <div className="rounded-xl bg-amber-50 p-2">
              <Star className="h-4 w-4 text-amber-500" />
            </div>

          </div>

          <p className="mt-3 text-3xl font-bold text-slate-900">
            {stats.avgRating.toFixed(1)}
          </p>

          <p className="mt-1 text-xs text-slate-500">
            across rated helpers
          </p>

        </div>

        {/* KYC Verified */}

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">

          <div className="flex items-center justify-between">

            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              KYC Verified
            </p>

            <div className="rounded-xl bg-emerald-50 p-2">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
            </div>

          </div>

          <p className="mt-3 text-3xl font-bold text-slate-900">
            {stats.kycVerified}
          </p>

          <p className="mt-1 text-xs text-slate-500">
            of {stats.total} helpers verified
          </p>

        </div>

        {/* Total Bookings */}

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">

          <div className="flex items-center justify-between">

            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Bookings
            </p>

            <div className="rounded-xl bg-violet-50 p-2">
              <TrendingUp className="h-4 w-4 text-violet-600" />
            </div>

          </div>

          <p className="mt-3 text-3xl font-bold text-slate-900">
            {stats.totalBookings}
          </p>

          <p className="mt-1 text-xs text-slate-500">
            fulfilled by all helpers
          </p>

        </div>

      </div>

      {/* Filters */}

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

          {/* Search */}

          <div className="relative max-w-sm flex-1">

            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

            <input
              type="text"
              placeholder="Search by name, ID, city, category…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:outline-none"
            />

          </div>

          <div className="flex flex-wrap items-center gap-2">

            {/* Category Filter */}

            <div className="relative">

              <Filter className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />

              <select
                value={categoryFilter}
                onChange={(e) =>
                  setCategoryFilter(e.target.value)
                }
                className="appearance-none rounded-xl border border-slate-200 bg-slate-50 py-2 pl-7 pr-7 text-sm text-slate-700 focus:border-blue-400 focus:outline-none"
              >
                <option value="ALL">
                  All Categories
                </option>

                {allCategories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}

              </select>

              <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />

            </div>

            {/* Sort */}

            <div className="relative">

              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as typeof sortBy)
                }
                className="appearance-none rounded-xl border border-slate-200 bg-slate-50 py-2 pl-3 pr-7 text-sm text-slate-700 focus:border-blue-400 focus:outline-none"
              >
                <option value="name">Sort: Name</option>
                <option value="rating">Sort: Rating</option>
                <option value="bookings">Sort: Bookings</option>
                <option value="earnings">Sort: Earnings</option>
              </select>

              <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />

            </div>

          </div>

        </div>

        {/* Status Tabs */}

        <div className="mt-3 flex flex-wrap gap-1 border-t border-slate-100 pt-3">

          {STATUS_TABS.map((tab) => {

            const count =
              tab.key === 'ALL'
                ? helpers.length
                : helpers.filter(
                    (h) => h.approvalStatus === tab.key
                  ).length

            const isActive = statusFilter === tab.key

            return (
              <button
                key={tab.key}
                onClick={() => setStatusFilter(tab.key)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >

                {tab.label}

                <span
                  className={`rounded-full px-1.5 py-0.5 text-xs font-semibold ${
                    isActive
                      ? 'bg-blue-500 text-white'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {count}
                </span>

              </button>
            )
          })}

        </div>

      </div>

      {/* Table */}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">

        <div className="overflow-x-auto">

          <table className="min-w-full">

            <thead>

              <tr className="border-b border-slate-200 bg-slate-50">

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Helper
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Contact
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Categories
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Rating
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Acceptance
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Bookings
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Status
                </th>

                <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody className="divide-y divide-slate-100">

              {filtered.length === 0 ? (

                <tr>
                  <td
                    colSpan={8}
                    className="py-16 text-center text-sm text-slate-400"
                  >
                    No helpers match the current filters.
                  </td>
                </tr>

              ) : (

                filtered.map((helper) => {

                  const cfg = statusConfig[helper.approvalStatus]

                  return (
                    <tr
                      key={helper.id}
                      className="cursor-pointer transition-colors hover:bg-slate-50/60"
                      onClick={() => setViewHelper(helper)}
                    >

                      {/* Helper */}

                      <td className="px-5 py-4">

                        <div className="flex items-center gap-3">

                          <AvatarInitials
                            name={helper.fullName}
                            color={helper.avatarColor}
                          />

                          <div>
                            <p className="text-sm font-semibold text-slate-900">
                              {helper.fullName}
                            </p>

                            <p className="text-xs text-slate-400">
                              {helper.id} · {helper.city}
                            </p>
                          </div>

                        </div>

                      </td>

                      {/* Contact */}

                      <td className="px-5 py-4">

                        <p className="text-sm text-slate-700">
                          {helper.phone}
                        </p>

                        <p className="max-w-[180px] truncate text-xs text-slate-400">
                          {helper.email}
                        </p>

                      </td>

                      {/* Categories */}

                      <td className="px-5 py-4">

                        <div className="flex flex-wrap gap-1">

                          {helper.categories.slice(0, 2).map((c) => (
                            <span
                              key={c.id}
                              className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-600/20"
                            >
                              {c.name}
                            </span>
                          ))}

                          {helper.categories.length > 2 && (
                            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500">
                              +{helper.categories.length - 2}
                            </span>
                          )}

                        </div>

                      </td>

                      {/* Rating */}

                      <td className="px-5 py-4">

                        <StarRating rating={helper.rating} />

                        {helper.ratingCount > 0 && (
                          <p className="text-xs text-slate-400">
                            {helper.ratingCount} reviews
                          </p>
                        )}

                      </td>

                      {/* Acceptance */}

                      <td className="px-5 py-4">

                        <span className="text-sm font-medium text-slate-700">
                          {helper.acceptanceRate > 0
                            ? `${helper.acceptanceRate}%`
                            : '—'}
                        </span>

                      </td>

                      {/* Bookings */}

                      <td className="px-5 py-4">

                        <span className="text-sm font-semibold text-slate-900">
                          {helper.totalBookings}
                        </span>

                      </td>

                      {/* Status */}

                      <td className="px-5 py-4">

                        <span
                          className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${cfg.bg} ${cfg.text} ${cfg.ring}`}
                        >
                          {cfg.label}
                        </span>

                        {helper.kycVerified && (
                          <ShieldCheck className="ml-1.5 inline h-3 w-3 text-emerald-500" />
                        )}

                      </td>

                      {/* Actions */}

                      <td
                        className="px-5 py-4 text-right"
                        onClick={(e) => e.stopPropagation()}
                      >

                        <div className="flex items-center justify-end gap-2">

                          <button
                            onClick={() => setViewHelper(helper)}
                            title="View Profile"
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-blue-50 hover:text-blue-600"
                          >
                            <Eye className="h-4 w-4" />
                          </button>

                          {helper.approvalStatus === 'APPROVED' && (
                            <button
                              onClick={() =>
                                setConfirmAction({
                                  helper,
                                  action: 'SUSPEND',
                                })
                              }
                              title="Suspend"
                              className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                            >
                              <Ban className="h-4 w-4" />
                            </button>
                          )}

                          {helper.approvalStatus === 'SUSPENDED' && (
                            <button
                              onClick={() =>
                                setConfirmAction({
                                  helper,
                                  action: 'ACTIVATE',
                                })
                              }
                              title="Activate"
                              className="rounded-lg p-1.5 text-slate-400 hover:bg-emerald-50 hover:text-emerald-600"
                            >
                              <CheckCircle2 className="h-4 w-4" />
                            </button>
                          )}

                          {helper.approvalStatus === 'PENDING' && (
                            <button
                              onClick={() =>
                                setConfirmAction({
                                  helper,
                                  action: 'APPROVE',
                                })
                              }
                              title="Approve"
                              className="rounded-lg p-1.5 text-slate-400 hover:bg-emerald-50 hover:text-emerald-600"
                            >
                              <CheckCircle2 className="h-4 w-4" />
                            </button>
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

        {/* Footer Count */}

        {filtered.length > 0 && (
          <div className="border-t border-slate-100 px-5 py-3">

            <p className="text-xs text-slate-400">

              Showing{' '}
              <span className="font-medium text-slate-600">
                {filtered.length}
              </span>

              {' of '}

              <span className="font-medium text-slate-600">
                {helpers.length}
              </span>

              {' helpers'}

            </p>

          </div>
        )}

      </div>

      {/* Modals */}

      {viewHelper && (
        <DetailModal
          helper={viewHelper}
          onClose={() => setViewHelper(null)}
          onAction={(h, action) =>
            setConfirmAction({ helper: h, action })
          }
        />
      )}

      {confirmAction && (
        <ConfirmModal
          helper={confirmAction.helper}
          action={confirmAction.action}
          onConfirm={handleConfirmAction}
          onClose={() => setConfirmAction(null)}
        />
      )}

    </div>
  )
}