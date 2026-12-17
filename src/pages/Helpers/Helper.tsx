import { useCallback, useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import {
  Users,
  Search,
  Star,
  ShieldCheck,
  Eye,
  UserX,
  Edit3,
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
} from 'lucide-react'
import type {
  AdminHelper,
  HelperApprovalStatus,
  HelperStatusFilter,
  UpdateHelperPayload,
} from '../../types/helper.types'
import {
  deactivateHelper,
  fetchHelper,
  fetchHelpers,
  getHelperErrorMessage,
  updateHelper,
} from '../../services/helperService'
import { isActiveApprovedHelper, mapHelperSummary } from '../../services/helperMapper'
import { getAdminDashboard } from '../../services/dashboardService'
import type { HelperMetrics } from '../../types/dashboard.types'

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

function getAvatarColor(idOrName: string): string {
  let hash = 0
  for (let i = 0; i < idOrName.length; i++) {
    hash = (hash << 5) - hash + idOrName.charCodeAt(i)
    hash |= 0
  }
  const index = Math.abs(hash) % AVATAR_COLORS.length
  return AVATAR_COLORS[index]
}

function getInitials(name: string): string {
  if (!name.trim()) return 'H'
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

function isImageUri(keyOrUrl?: string): boolean {
  if (!keyOrUrl) return false
  return (
    keyOrUrl.startsWith('http://') ||
    keyOrUrl.startsWith('https://') ||
    keyOrUrl.startsWith('data:image/')
  )
}

function HelperAvatar({
  helper,
  size = 'md',
}: {
  helper: { fullName: string; id: string; photoObjectKey?: string }
  size?: 'md' | 'lg'
}) {
  const [imgError, setImgError] = useState(false)
  const sizeClasses = size === 'lg' ? 'h-14 w-14 text-lg' : 'h-9 w-9 text-xs'

  if (helper.photoObjectKey && isImageUri(helper.photoObjectKey) && !imgError) {
    return (
      <img
        src={helper.photoObjectKey}
        alt={helper.fullName}
        onError={() => setImgError(true)}
        className={`${sizeClasses} shrink-0 rounded-full object-cover ring-1 ring-slate-200`}
      />
    )
  }

  const color = getAvatarColor(helper.id || helper.fullName)
  const initials = getInitials(helper.fullName)

  return (
    <div
      className={`${sizeClasses} ${color} flex shrink-0 items-center justify-center rounded-full font-bold text-white shadow-xs`}
    >
      {initials}
    </div>
  )
}

// function ApprovalStatusBadge({ status }: { status: HelperApprovalStatus }) {
//   const normalized = status.toUpperCase()
//   let bg = 'bg-slate-100 text-slate-700 ring-slate-500/20'
//   let label = status

//   if (normalized === 'APPROVED') {
//     bg = 'bg-emerald-50 text-emerald-700 ring-emerald-600/20'
//     label = 'Approved'
//   }
//    else if (normalized === 'PENDING') {
//    bg = 'bg-amber-50 text-amber-700 ring-amber-600/20'
//    label = 'Pending'

//  {
//   bg = 'bg-amber-50 text-amber-700 ring-amber-600/20'
//   label = 'Pending Approval'
// }

//   }
//   else if (normalized === 'REJECTED') {
//     bg = 'bg-rose-50 text-rose-700 ring-rose-600/20'
//     label = 'Rejected'
//   } else if (normalized === 'SUSPENDED') {
//     bg = 'bg-rose-50 text-rose-700 ring-rose-600/20'
//     label = 'Suspended'
//   } else if (normalized === 'DEACTIVATED') {
//     bg = 'bg-slate-100 text-slate-700 ring-slate-500/20'
//     label = 'Deactivated'
//   }

//   return (
//     <span
//       className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${bg}`}
//     >
//       {label}
//     </span>
//   )

// function formatDate(dateStr?: string): string {
//   if (!dateStr) return '—'
//   try {
//     const d = new Date(dateStr)
//     if (isNaN(d.getTime())) return dateStr
//     return d.toLocaleDateString('en-IN', {
//       day: '2-digit',
//       month: 'short',
//       year: 'numeric',
//     })
//   } catch {
//     return dateStr
//   }
// }

function ApprovalStatusBadge({ status }: { status: HelperApprovalStatus }) {
  const normalized = status.toUpperCase()

  let bg = 'bg-slate-100 text-slate-700 ring-slate-500/20'
  let label = status

  if (normalized === 'APPROVED') {
    bg = 'bg-emerald-50 text-emerald-700 ring-emerald-600/20'
    label = 'Approved'
  } else if (normalized === 'PENDING' || normalized === 'PENDING_APPROVAL') {
    bg = 'bg-amber-50 text-amber-700 ring-amber-600/20'
    label = 'Pending Approval'
  } else if (normalized === 'REJECTED') {
    bg = 'bg-rose-50 text-rose-700 ring-rose-600/20'
    label = 'Rejected'
  } else if (normalized === 'SUSPENDED') {
    bg = 'bg-rose-50 text-rose-700 ring-rose-600/20'
    label = 'Suspended'
  } else if (normalized === 'DEACTIVATED') {
    bg = 'bg-slate-100 text-slate-700 ring-slate-500/20'
    label = 'Deactivated'
  }

  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${bg}`}
    >
      {label}
    </span>
  )
}

function formatDate(dateStr?: string): string {
  if (!dateStr) return '—'

  try {
    const d = new Date(dateStr)

    if (isNaN(d.getTime())) return dateStr

    return d.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  } catch {
    return dateStr
  }
}

// ─── Detail Modal (calls API 2: GET /api/v1/admin/helpers/{id}) ───────────────
interface DetailModalProps {
  helperId: string
  initialData?: AdminHelper
  onClose: () => void
  onEdit: (helper: AdminHelper) => void
  onDeactivate: (helper: AdminHelper) => void
}

function DetailModal({ helperId, initialData, onClose, onEdit, onDeactivate }: DetailModalProps) {
  const [helper, setHelper] = useState<AdminHelper | null>(initialData || null)
  const [loading, setLoading] = useState<boolean>(!initialData)
  const [error, setError] = useState<string | null>(null)

  const loadDetail = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchHelper(helperId)
      setHelper(data)
    } catch (err) {
      setError(getHelperErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [helperId])

  useEffect(() => {
    void loadDetail()
  }, [loadDetail])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
      <div
        className="scrollbar-hidden w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-xl"
        style={{ maxHeight: '90vh' }}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-100 p-6">
          {helper ? (
            <div className="flex items-center gap-4">
              <HelperAvatar helper={helper} size="lg" />
              <div>
                <h2 className="text-lg font-bold text-slate-900">{helper.fullName || '—'}</h2>
                <p className="text-sm text-slate-500">ID: {helper.id || '—'}</p>
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <ApprovalStatusBadge status={helper.approvalStatus} />
                  {helper.isDeactivated && (
                    <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700 ring-1 ring-inset ring-slate-500/20">
                      Deactivated
                    </span>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div>
              <h2 className="text-lg font-bold text-slate-900">Helper Details</h2>
              <p className="text-sm text-slate-500">ID: {helperId}</p>
            </div>
          )}
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {loading && !helper && (
            <div className="flex flex-col items-center justify-center py-12">
              {/* <Loader2 className="h-8 w-8 animate-spin text-blue-600" /> */}
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="mt-2 text-sm text-slate-500">Loading helper details…</p>
            </div>
          )}

          {error && (
            <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-rose-800">{error}</p>
                  <button
                    onClick={() => void loadDetail()}
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 hover:underline"
                  >
                    <RefreshCw className="h-3.5 w-3.5" /> Try again
                  </button>
                </div>
              </div>
            </div>
          )}

          {helper && (
            <div className="space-y-6">
              {/* Contact & Meta */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-2.5 text-sm text-slate-600">
                  <Phone className="h-4 w-4 shrink-0 text-slate-400" />
                  <span>{helper.phone || '—'}</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-slate-600">
                  <Mail className="h-4 w-4 shrink-0 text-slate-400" />
                  <span className="truncate">{helper.email || '—'}</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-slate-600">
                  <MapPin className="h-4 w-4 shrink-0 text-slate-400" />
                  <span>{helper.city || '—'}</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-slate-600">
                  <Briefcase className="h-4 w-4 shrink-0 text-slate-400" />
                  <span>{helper.experience || '—'}</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-slate-600">
                  <Calendar className="h-4 w-4 shrink-0 text-slate-400" />
                  <span>Joined: {formatDate(helper.createdAt)}</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-slate-600">
                  <Clock className="h-4 w-4 shrink-0 text-slate-400" />
                  <span>Last Active: {formatDate(helper.lastActive)}</span>
                </div>
              </div>

              {/* Photo Key */}
              <div className="rounded-xl bg-slate-50 p-3.5 text-xs text-slate-600">
                <div className="flex items-center gap-1.5 font-semibold text-slate-700">
                  <ImageIcon className="h-3.5 w-3.5 text-slate-500" /> Photo Object Key
                </div>
                <p className="mt-1 font-mono text-slate-600 break-all">
                  {helper.photoObjectKey || '—'}
                </p>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-2xs">
                  <p className="text-xs text-slate-500">Rating</p>
                  <div className="mt-1 flex items-center gap-1">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    <span className="text-base font-bold text-slate-900">
                      {/* {helper.ratingAverage > 0 ? helper.ratingAverage.toFixed(1) : '—'} */}

                      {helper.ratingAverage != null ? helper.ratingAverage.toFixed(1) : '—'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {helper.ratingCount > 0 ? `${helper.ratingCount} reviews` : '0 reviews'}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-2xs">
                  <p className="text-xs text-slate-500">Acceptance</p>
                  <p className="mt-1 text-base font-bold text-slate-900">
                    {/* {helper.acceptanceRate > 0 ? `${helper.acceptanceRate}%` : '—'} */}
                    {helper.acceptanceRate != null ? `${helper.acceptanceRate}%` : '—'}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">job offers</p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-2xs">
                  <p className="text-xs text-slate-500">Bookings</p>
                  <p className="mt-1 text-base font-bold text-slate-900">
                    {helper.totalBookings !== undefined ? helper.totalBookings : '—'}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">fulfilled</p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-2xs">
                  <p className="text-xs text-slate-500">Account</p>
                  <p className="mt-1 text-base font-bold text-slate-900">
                    {helper.isDeactivated ? 'Inactive' : 'Active'}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">standing</p>
                </div>
              </div>

              {/* Categories */}
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Service Categories
                </p>
                {helper.categories.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {helper.categories.map((cat, i) => (
                      <span
                        key={i}
                        className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-600/20"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-slate-500">—</p>
                )}
              </div>

              {/* Bio */}
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  About
                </p>
                <p className="text-sm text-slate-600">{helper.bio || '—'}</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {helper && (
          <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-6 py-4">
            <div>
              {!helper.isDeactivated && (
                <button
                  type="button"
                  onClick={() => {
                    onClose()
                    onDeactivate(helper)
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3.5 py-2 text-sm font-semibold text-rose-600 shadow-2xs hover:bg-rose-50"
                >
                  <UserX className="h-4 w-4" /> Deactivate
                </button>
              )}
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose()
                  onEdit(helper)
                }}
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold text-white shadow-xs transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--primary-color)' }}
              >
                <Edit3 className="h-4 w-4" /> Edit Profile
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Edit Modal (calls API 3: PATCH /api/v1/admin/helpers/{id}) ────────────────
interface EditModalProps {
  helper: AdminHelper
  onClose: () => void
  onSuccess: (updated: AdminHelper) => void
}

function EditModal({ helper, onClose, onSuccess }: EditModalProps) {
  const [fullName, setFullName] = useState(helper.fullName)
  const [photoObjectKey, setPhotoObjectKey] = useState(helper.photoObjectKey || '')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)

    const trimmedName = fullName.trim()
    const trimmedPhoto = photoObjectKey.trim()

    if (!trimmedName) {
      setError('Full name is required.')
      return
    }

    const payload: UpdateHelperPayload = {}
    let hasChanges = false

    if (trimmedName !== helper.fullName.trim()) {
      payload.full_name = trimmedName
      hasChanges = true
    }

    const originalPhoto = (helper.photoObjectKey || '').trim()
    if (trimmedPhoto !== originalPhoto) {
      payload.photo_object_key = trimmedPhoto
      hasChanges = true
    }

    if (!hasChanges) {
      setError('No changes were made to full name or photo key.')
      return
    }

    setSubmitting(true)
    try {
      const updated = await updateHelper(helper.id, payload)
      onSuccess(updated)
    } catch (err) {
      setError(getHelperErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 p-6">
          <div className="flex items-center gap-3">
            {/* <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Edit3 className="h-5 w-5" />
            </div> */}

            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl"
              style={{
                backgroundColor: 'color-mix(in srgb, var(--primary-color) 12%, transparent)',
                color: 'var(--primary-color)',
              }}
            >
              <Edit3 className="h-5 w-5" />
            </div>

            <div>
              <h3 className="text-base font-semibold text-slate-900">Edit Helper Profile</h3>
              <p className="text-xs text-slate-500">ID: {helper.id}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6">
          {error && (
            <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter helper full name"
                // className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] focus:bg-white focus:outline-none"
                disabled={submitting}
              />
              <p className="mt-1 text-xs text-slate-400">Permitted field for admin moderation.</p>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                Photo Object Key
              </label>
              <input
                type="text"
                value={photoObjectKey}
                onChange={(e) => setPhotoObjectKey(e.target.value)}
                placeholder="e.g. helpers/avatars/hlp-001.jpg or image URL"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm text-slate-900 placeholder:text-slate-400 focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] focus:bg-white focus:outline-none"
              />
              <p className="mt-1 text-xs text-slate-400">
                Storage key or public URL for profile photo.
              </p>
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold text-white shadow-xs transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              style={{ backgroundColor: 'var(--primary-color)' }}
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ─── Deactivate Modal (calls API 4: DELETE /api/v1/admin/helpers/{id}) ────────
interface DeactivateModalProps {
  helper: AdminHelper
  onClose: () => void
  onSuccess: () => void
}

function DeactivateModal({ helper, onClose, onSuccess }: DeactivateModalProps) {
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleDeactivate = async () => {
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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-start gap-3">
          {/* <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
            <UserX className="h-5 w-5" />
          </div> */}

          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
            style={{
              backgroundColor: 'color-mix(in srgb, var(--primary-color) 12%, transparent)',
              color: 'var(--primary-color)',
            }}
          >
            <UserX className="h-5 w-5" />
          </div>

          <div className="flex-1">
            <h3 className="text-base font-semibold text-slate-900">Deactivate Helper Account</h3>
            <p className="mt-1 text-sm text-slate-600">
              Are you sure you want to deactivate{' '}
              <span className="font-semibold text-slate-900">{helper.fullName}</span> (ID:{' '}
              {helper.id})?
            </p>
            <p className="mt-2 text-xs text-slate-500">
              This action will soft-deactivate the account, preventing future bookings while
              preserving all historical bookings, ratings, and KYC records.
            </p>
          </div>
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <p className="text-xs font-medium text-rose-800">{error}</p>
            </div>
          </div>
        )}

        <div className="mt-6 flex justify-end gap-3 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => void handleDeactivate()}
            disabled={submitting}
            className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold text-white shadow-xs transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            style={{ backgroundColor: 'var(--primary-color)' }}
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            Deactivate
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function HelperManagement() {
  const [helpers, setHelpers] = useState<AdminHelper[]>([])
  const [helperMetrics, setHelperMetrics] = useState<HelperMetrics | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Filters & Search
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<HelperStatusFilter>('ALL')
  const [sortBy, setSortBy] = useState<'name' | 'rating'>('name')

  // Modals state
  const [detailHelperId, setDetailHelperId] = useState<string | null>(null)
  const [detailHelperInitial, setDetailHelperInitial] = useState<AdminHelper | undefined>()
  const [editTarget, setEditTarget] = useState<AdminHelper | null>(null)
  const [deactivateTarget, setDeactivateTarget] = useState<AdminHelper | null>(null)

  const loadData = useCallback(async () => {
    setLoading(true)
    setError(null)
    setHelperMetrics(null)
    try {
      const [directory, dashboard] = await Promise.allSettled([fetchHelpers(), getAdminDashboard()])
      const errors: string[] = []
      if (directory.status === 'fulfilled') {
        setHelpers(directory.value)
      } else {
        errors.push(getHelperErrorMessage(directory.reason))
      }
      if (dashboard.status === 'fulfilled') {
        setHelperMetrics(dashboard.value.helpers)
      } else {
        errors.push(`Helper counts are unavailable. ${getHelperErrorMessage(dashboard.reason)}`)
      }
      if (errors.length) setError(errors.join(' '))
    } catch (err) {
      setError(getHelperErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadData()
  }, [loadData])

  // Stats calculation
  // const stats = useMemo(() => {
  //   const { total, approved, deactivated } = mapHelperSummary(helperMetrics)

  //   const rated = helpers.filter((h) => h.ratingAverage > 0 || h.ratingCount > 0)
  //   const avgRating =
  //     rated.length > 0 ? rated.reduce((sum, h) => sum + h.ratingAverage, 0) / rated.length : 0

  //   return { total, approved, deactivated, avgRating }
  // }, [helpers, helperMetrics])

  useEffect(() => {
    console.log('HELPER DIRECTORY:', helpers)
    console.log('DASHBOARD METRICS:', helperMetrics)
    console.log('MAPPED DASHBOARD:', mapHelperSummary(helperMetrics))
  }, [helpers, helperMetrics])

  // Stats calculation
  const stats = useMemo(() => {
    // Total registered helpers
    const total = helpers.length

    // Active and approved helpers
    const approved = helpers.filter((helper) => {
      return (
        isActiveApprovedHelper(helper) &&
        !helper.isDeactivated &&
        helper.accountStatus !== 'DEACTIVATED'
      )
    }).length

    // Deactivated helpers
    const deactivated = helpers.filter((helper) => {
      return helper.isDeactivated === true || helper.accountStatus?.toUpperCase() === 'DEACTIVATED'
    }).length

    // Average rating
    const rated = helpers.filter((helper) => helper.ratingAverage > 0 || helper.ratingCount > 0)

    const avgRating =
      rated.length > 0
        ? rated.reduce((sum, helper) => sum + helper.ratingAverage, 0) / rated.length
        : 0

    return {
      total,
      approved,
      deactivated,
      avgRating,
    }
  }, [helpers])

  // // Stats calculation
  // const stats = useMemo(() => {
  //   // Calculate counts directly from helper directory
  //   const totalFromHelpers = helpers.length

  //   const approvedFromHelpers = helpers.filter(
  //     (helper) => isActiveApprovedHelper(helper)
  //   ).length

  //   const deactivatedFromHelpers = helpers.filter(
  //     (helper) =>
  //       helper.isDeactivated ||
  //       helper.accountStatus === 'DEACTIVATED'
  //   ).length

  //   // Use dashboard metrics when available.
  //   // Otherwise, calculate counts from the helper directory.
  //   const dashboardStats = mapHelperSummary(helperMetrics)

  //   const total = helperMetrics
  //     ? dashboardStats.total
  //     : totalFromHelpers

  //   const approved = helperMetrics
  //     ? dashboardStats.approved
  //     : approvedFromHelpers

  //   const deactivated = helperMetrics
  //     ? dashboardStats.deactivated
  //     : deactivatedFromHelpers

  //   const rated = helpers.filter(
  //     (helper) => helper.ratingAverage > 0 || helper.ratingCount > 0
  //   )

  //   const avgRating =
  //     rated.length > 0
  //       ? rated.reduce((sum, helper) => sum + helper.ratingAverage, 0) /
  //         rated.length
  //       : 0

  //   return {
  //     total,
  //     approved,
  //     deactivated,
  //     avgRating,
  //   }
  // }, [helpers, helperMetrics])

  // Filtered & Sorted
  const filtered = useMemo(() => {
    let list = [...helpers]

    if (search.trim()) {
      const q = search.toLowerCase().trim()
      list = list.filter((h) => {
        const nameMatch = h.fullName.toLowerCase().includes(q)
        const idMatch = h.id.toLowerCase().includes(q)
        const phoneMatch = h.phone ? h.phone.includes(q) : false
        const emailMatch = h.email ? h.email.toLowerCase().includes(q) : false
        return nameMatch || idMatch || phoneMatch || emailMatch
      })
    }

    //     if (statusFilter !== 'ALL') {
    //       if (statusFilter === 'DEACTIVATED') {
    //         list = list.filter((h) => h.isDeactivated || h.accountStatus === 'DEACTIVATED')
    //       } else if (statusFilter === 'APPROVED') {
    //         list = list.filter(isActiveApprovedHelper)
    //       // } else {
    //       //   list = list.filter((h) => h.approvalStatus === statusFilter && !h.isDeactivated)
    //       // }

    // } else if (statusFilter === 'PENDING') {
    //   list = list.filter(
    //     (helper) =>
    //       helper.approvalStatus?.toUpperCase() === 'PENDING_APPROVAL' &&
    //       !helper.isDeactivated &&
    //       helper.accountStatus?.toUpperCase() !== 'DEACTIVATED',
    //   )
    // } else {
    //   list = list.filter(
    //     (helper) =>
    //       helper.approvalStatus?.toUpperCase() === statusFilter &&
    //       !helper.isDeactivated,
    //   )
    // }

    //     }

    if (statusFilter !== 'ALL') {
      if (statusFilter === 'DEACTIVATED') {
        list = list.filter(
          (helper) => helper.isDeactivated || helper.accountStatus?.toUpperCase() === 'DEACTIVATED',
        )
      } else if (statusFilter === 'APPROVED') {
        list = list.filter(isActiveApprovedHelper)
      } else if (statusFilter === 'PENDING') {
        list = list.filter(
          (helper) =>
            helper.approvalStatus?.toUpperCase() === 'PENDING_APPROVAL' &&
            !helper.isDeactivated &&
            helper.accountStatus?.toUpperCase() !== 'DEACTIVATED',
        )
      } else {
        list = list.filter(
          (helper) =>
            helper.approvalStatus?.toUpperCase() === statusFilter && !helper.isDeactivated,
        )
      }
    }

    list.sort((a, b) => {
      if (sortBy === 'rating') {
        return b.ratingAverage - a.ratingAverage
      }
      return a.fullName.localeCompare(b.fullName)
    })

    return list
  }, [helpers, search, statusFilter, sortBy])

  // Status Tab Counts
  //       const statusCounts = useMemo(() => {
  //   return {
  //     ALL: stats.total,
  //     APPROVED: stats.approved,
  //     PENDING: helpers.filter((h) => h.approvalStatus === 'PENDING' && !h.isDeactivated).length,
  //     DEACTIVATED: stats.deactivated,
  //   }
  // }, [helpers, stats.total, stats.approved, stats.deactivated])

  // const statusCounts = useMemo(() => {
  //   return {
  //     ALL: stats.total,
  //     APPROVED: stats.approved,
  //     PENDING: helpers.filter(
  //       (helper) =>
  //         helper.approvalStatus?.toUpperCase() === 'PENDING' &&
  //         !helper.isDeactivated &&
  //         helper.accountStatus !== 'DEACTIVATED',
  //     ).length,
  //     DEACTIVATED: stats.deactivated,
  //   }
  // }, [helpers, stats])

  const statusCounts = useMemo(() => {
    return {
      ALL: stats.total,
      APPROVED: stats.approved,
      PENDING: helpers.filter(
        (helper) =>
          helper.approvalStatus?.toUpperCase() === 'PENDING_APPROVAL' &&
          !helper.isDeactivated &&
          helper.accountStatus?.toUpperCase() !== 'DEACTIVATED',
      ).length,
      DEACTIVATED: stats.deactivated,
    }
  }, [helpers, stats])

  const openDetail = (helper: AdminHelper) => {
    setDetailHelperInitial(helper)
    setDetailHelperId(helper.id)
  }

  const handleEditSuccess = (updated: AdminHelper) => {
    setHelpers((prev) => prev.map((h) => (h.id === updated.id ? updated : h)))
    setEditTarget(null)
    // Also refresh to stay synchronized with backend audit
    void loadData()
  }

  const handleDeactivateSuccess = () => {
    setDeactivateTarget(null)
    void loadData()
  }

  return (
    <div className="helper-management-page space-y-6">
      {/* <style>{`
        .helper-management-page,
        .helper-management-page * {
          scrollbar-width: none !important;
          -ms-overflow-style: none !important;
        }

        .helper-management-page::-webkit-scrollbar,
        .helper-management-page *::-webkit-scrollbar {
          display: none !important;
          width: 0 !important;
          height: 0 !important;
        }
      `}</style> */}

      <style>{`
  /* Hide scrollbars */
  .helper-management-page,
  .helper-management-page * {
    scrollbar-width: none !important;
    -ms-overflow-style: none !important;
  }

  .helper-management-page::-webkit-scrollbar,
  .helper-management-page *::-webkit-scrollbar {
    display: none !important;
  }

  /* Smooth theme transition */
  .helper-management-page,
  .helper-management-page * {
    transition: background-color 0.2s ease,
                border-color 0.2s ease,
                color 0.2s ease;
  }

  /* DARK MODE */
  .dark .helper-management-page {
    color: #e2e8f0;
    color-scheme: dark;
  }

  /* Main headings and text */
  .dark .helper-management-page .text-slate-900 {
    color: #f8fafc !important;
  }

  .dark .helper-management-page .text-slate-800 {
    color: #e2e8f0 !important;
  }

  .dark .helper-management-page .text-slate-700,
  .dark .helper-management-page .text-slate-600 {
    color: #cbd5e1 !important;
  }

  .dark .helper-management-page .text-slate-500,
  .dark .helper-management-page .text-slate-400 {
    color: #94a3b8 !important;
  }

  /* Cards and main containers */
  .dark .helper-management-page .bg-white {
    background-color: #1e293b !important;
  }

  .dark .helper-management-page .bg-slate-50 {
    background-color: #0f172a !important;
  }

  .dark .helper-management-page .bg-slate-100 {
    background-color: #334155 !important;
  }

  /* Borders */
  .dark .helper-management-page .border-slate-100,
  .dark .helper-management-page .border-slate-200 {
    border-color: #334155 !important;
  }

  .dark .helper-management-page .divide-slate-100 > :not(:last-child) {
    border-color: #334155 !important;
  }

  /* Search input and dropdown */
  .dark .helper-management-page input,
  .dark .helper-management-page select {
    background-color: #0f172a !important;
    color: #f1f5f9 !important;
    border-color: #475569 !important;
  }

  .dark .helper-management-page input::placeholder {
    color: #94a3b8 !important;
  }

  .dark .helper-management-page select option {
    background-color: #1e293b;
    color: #f1f5f9;
  }


  // /* Table header */
  // .dark .helper-management-page thead tr {
  //   background-color: #0f172a !important;
  //   border-color: #334155 !important;
  // }

/* Table header - use configured primary colour in dark mode */
.dark .helper-management-page thead tr {
  background-color: var(--primary-color) !important;
  border-color: var(--primary-color) !important;
}

  /* Table rows */
  .dark .helper-management-page tbody tr {
    border-color: #334155 !important;
  }

  .dark .helper-management-page tbody tr:hover {
    background-color: #334155 !important;
  }

  /* Table footer */
  .dark .helper-management-page .border-t {
    border-color: #334155 !important;
  }

  /* Blue badges and icons */
  .dark .helper-management-page .bg-blue-50 {
    background-color: #172554 !important;
  }

  .dark .helper-management-page .bg-blue-100 {
    background-color: #1e3a8a !important;
  }

  .dark .helper-management-page .text-blue-700 {
    color: #93c5fd !important;
  }

  /* Green badges */
  .dark .helper-management-page .bg-emerald-50 {
    background-color: #064e3b !important;
  }

  .dark .helper-management-page .text-emerald-700 {
    color: #6ee7b7 !important;
  }

  /* Yellow badges */
  .dark .helper-management-page .bg-amber-50 {
    background-color: #78350f !important;
  }

  .dark .helper-management-page .text-amber-700 {
    color: #fde68a !important;
  }

  /* Red badges */
  .dark .helper-management-page .bg-rose-50 {
    background-color: #4c0519 !important;
  }

  .dark .helper-management-page .text-rose-700,
  .dark .helper-management-page .text-rose-800 {
    color: #fda4af !important;
  }

  /* Modal backgrounds */
  .dark .helper-management-page .fixed.inset-0 .bg-white {
    background-color: #1e293b !important;
  }

  .dark .helper-management-page .fixed.inset-0 .bg-slate-50 {
    background-color: #0f172a !important;
  }

  /* Modal text */
  .dark .helper-management-page .fixed.inset-0 .text-slate-900 {
    color: #f8fafc !important;
  }

  .dark .helper-management-page .fixed.inset-0 .text-slate-700,
  .dark .helper-management-page .fixed.inset-0 .text-slate-600 {
    color: #cbd5e1 !important;
  }

  /* Modal input fields */
  .dark .helper-management-page .fixed.inset-0 input {
    background-color: #0f172a !important;
    color: #f1f5f9 !important;
    border-color: #475569 !important;
  }

  /* Hover backgrounds */
  .dark .helper-management-page .hover\\:bg-slate-50:hover,
  .dark .helper-management-page .hover\\:bg-slate-100:hover {
    background-color: #334155 !important;
  }

  .dark .helper-management-page .hover\\:bg-blue-50:hover {
    background-color: #1e3a8a !important;
  }

  .dark .helper-management-page .hover\\:bg-rose-50:hover {
    background-color: #4c0519 !important;
  }


  /* Keep deactivate buttons red */
  .dark .helper-management-page .bg-rose-600 {
    background-color: #e11d48 !important;
    color: white !important;
  }

  .dark .helper-management-page .hover\\:bg-rose-700:hover {
    background-color: #be123c !important;
  }
/* Dynamic primary colour in both themes */
.helper-management-page input:focus,
.helper-management-page select:focus,
.helper-management-page textarea:focus {
  border-color: var(--primary-color) !important;
  box-shadow: 0 0 0 4px var(--primary-color-soft) !important;
  outline: none !important;
}

/* Stronger primary colour focus in dark mode */
.dark .helper-management-page input:focus,
.dark .helper-management-page select:focus,
.dark .helper-management-page textarea:focus {
  border-color: var(--primary-color) !important;
  box-shadow: 0 0 0 4px
    color-mix(in srgb, var(--primary-color) %, transparent) !important;
  outline: none !important;
}

/* Primary colour for dark-mode table header */
.dark .helper-management-page thead tr {
  background-color: var(--primary-color) !important;
}

/* Dynamic primary buttons */
.helper-management-page .btn-primary {
  background-color: var(--primary-color) !important;
  color: #fff !important;
}

/* Primary colour hover */
.helper-management-page .helper-action-button:hover {
  background-color: var(--primary-color-soft) !important;
  color: var(--primary-color) !important;
}

`}</style>

      {/* ── Header ── */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          {/* <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-100">
            <Users className="h-6 w-6 text-blue-600" />
          </div> */}

          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
            style={{ backgroundColor: 'var(--primary-color)' }}
          >
            <Users className="h-6 w-6 text-white" />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-slate-900">Helper Management</h1>
            <p className="text-sm text-slate-500">
              Manage, monitor, and moderate all registered service helpers.
            </p>
          </div>
        </div>
        {/* <button
          onClick={() => void loadData()}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 shadow-2xs hover:bg-slate-50 disabled:opacity-50"
        > */}

        <button
          onClick={() => void loadData()}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold text-white shadow-2xs transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          style={{ backgroundColor: 'var(--primary-color)' }}
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* ── Stats Cards ── */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Total */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Helpers
            </p>
            <div className="rounded-xl bg-primary-soft p-2 text-primary">
              <Users className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900">{stats.total}</p>
          <p className="mt-1 text-xs text-slate-500">Registered on platform</p>
        </div>

        {/* Approved */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Approved
            </p>
            <div className="rounded-xl bg-emerald-50 p-2 text-emerald-600">
              <ShieldCheck className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900">{stats.approved}</p>
          <p className="mt-1 text-xs text-slate-500">Active approved helpers</p>
        </div>

        {/* Avg Rating */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Avg. Rating
            </p>
            <div className="rounded-xl bg-amber-50 p-2 text-amber-500">
              <Star className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900">
            {stats.avgRating > 0 ? stats.avgRating.toFixed(1) : '—'}
          </p>
          <p className="mt-1 text-xs text-slate-500">Across rated helpers</p>
        </div>

        {/* Deactivated */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Deactivated
            </p>
            <div className="rounded-xl bg-slate-100 p-2 text-slate-600">
              <UserX className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900">{stats.deactivated}</p>
          <p className="mt-1 text-xs text-slate-500">Soft-deactivated accounts</p>
        </div>
      </div>

      {/* ── Filters & Search ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Search */}
          <div className="relative max-w-sm flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

            <input
              type="text"
              placeholder="Search by name, ID, phone, email…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              // className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:outline-none"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] focus:bg-white focus:outline-none"
            />
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'name' | 'rating')}
                // className="rounded-xl border border-slate-200 bg-slate-50 py-2 pl-3 pr-8 text-sm text-slate-700 appearance-none focus:border-blue-400 focus:outline-none"
                className="rounded-xl border border-slate-200 bg-slate-50 py-2 pl-3 pr-8 text-sm text-slate-700 appearance-none focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] focus:outline-none"
              >
                <option value="name">Sort: Name (A-Z)</option>
                <option value="rating">Sort: Rating (High to Low)</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            </div>
          </div>
        </div>

        {/* Status Tabs */}
        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
          {(
            [
              { key: 'ALL', label: 'All' },
              { key: 'APPROVED', label: 'Approved' },
              { key: 'PENDING', label: 'Pending' },
              { key: 'DEACTIVATED', label: 'Deactivated' },
            ] as const
          ).map((tab) => {
            const count = statusCounts[tab.key]
            const isActive = statusFilter === tab.key
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setStatusFilter(tab.key)}
                // className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                //   isActive ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'
                // }`}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive ? 'text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
                }`}
                style={isActive ? { backgroundColor: 'var(--primary-color)' } : undefined}
              >
                {tab.label}
                <span
                  // className={`rounded-full px-1.5 py-0.2 text-xs font-semibold ${
                  //   isActive ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-500'
                  // }`}

                  className={`rounded-full px-1.5 py-0.2 text-xs font-semibold ${
                    isActive ? 'text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                  style={isActive ? { backgroundColor: 'rgba(255, 255, 255, 0.2)' } : undefined}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* ── Error Banner ── */}
      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            <div className="flex-1">
              <p className="text-sm font-medium text-rose-800">{error}</p>
              <button
                onClick={() => void loadData()}
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 hover:underline"
              >
                <RefreshCw className="h-3.5 w-3.5" /> Retry loading helpers
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Table ── */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="overflow-x-auto scrollbar-hidden">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Helper
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Contact
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Categories
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Rating
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Acceptance
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Bookings
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Status
                </th>
                <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading && helpers.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-16 text-center text-sm text-slate-400">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
                      <span>Loading helper directory…</span>
                    </div>
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-16 text-center text-sm text-slate-400">
                    No helpers found matching your criteria.
                  </td>
                </tr>
              ) : (
                filtered.map((helper) => (
                  <tr
                    key={helper.id}
                    onClick={() => openDetail(helper)}
                    className="cursor-pointer transition-colors hover:bg-slate-50/70"
                  >
                    {/* Helper Name & Avatar */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <HelperAvatar helper={helper} />
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {helper.fullName || '—'}
                          </p>
                          <p className="text-xs text-slate-400">
                            ID: {helper.id || '—'}
                            {helper.city ? ` · ${helper.city}` : ''}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Contact */}
                    {/* <td className="px-5 py-4">
                      <p className="text-sm text-slate-700">{helper.phone || '—'}</p>
                      <p className="max-w-[180px] truncate text-xs text-slate-400">
                        {helper.email || '—'}
                      </p>
                    </td> */}

                    {/* Contact */}
                    <td className="px-5 py-4">
                      <p className="text-sm text-slate-700">{helper.phone || '—'}</p>
                    </td>

                    {/* Categories */}
                    <td className="px-5 py-4">
                      {helper.categories.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {helper.categories.slice(0, 2).map((c, i) => (
                            <span
                              key={i}
                              // className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-600/20"
                              className="rounded-full bg-primary-soft px-2 py-0.5 text-xs font-medium text-primary ring-1 ring-inset ring-[var(--primary-color)]/20"
                            >
                              {c}
                            </span>
                          ))}
                          {helper.categories.length > 2 && (
                            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500">
                              +{helper.categories.length - 2}
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400">—</span>
                      )}
                    </td>

                    {/* Rating */}
                    {/* <td className="px-5 py-4"> */}
                    {/* {helper.ratingAverage > 0 ? (
                        <div className="flex items-center gap-1">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          <span className="text-sm font-semibold text-slate-800">
                            {helper.ratingAverage.toFixed(1)}
                          </span>
                          {helper.ratingCount > 0 && (
                            <span className="text-xs text-slate-400">({helper.ratingCount})</span>
                          )} */}
                    {/*<div className="flex items-center gap-1">
  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
  <span className="text-sm font-semibold text-slate-800">
    {helper.ratingAverage.toFixed(1)}
  </span>
  <span className="text-xs text-slate-400">
    ({helper.ratingCount})
  </span>
</div>

                        </div>
                      ) : (
                        <span className="text-xs text-slate-400">—</span>
                      )}
                    </td> */}
                    {/* Rating  <td className="px-5 py-4">
  {helper.ratingAverage > 0 ? (
    <div className="flex items-center gap-1">
      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />

      <span className="text-sm font-semibold text-slate-800">
        {helper.ratingAverage.toFixed(1)}
      </span>

      <span className="text-xs text-slate-400">
        ({helper.ratingCount})
      </span>
    </div>
  ) : (
    <span className="text-xs text-slate-400">—</span>
  )}
</td>*/}

                    {/* Rating */}
                    <td className="px-5 py-4">
                      {helper.ratingAverage != null ? (
                        <div className="flex items-center gap-1">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          <span className="text-sm font-semibold text-slate-800">
                            {helper.ratingAverage.toFixed(1)}
                          </span>
                          <span className="text-xs text-slate-400">
                            ({helper.ratingCount ?? 0})
                          </span>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400">—</span>
                      )}
                    </td>

                    {/* Acceptance */}

                    {/* <td className="px-5 py-4">
  <span className="text-sm text-slate-700">
    {helper.acceptanceRate}%
  </span>
</td> */}

                    {/* Acceptance */}
                    <td className="px-5 py-4">
                      <span className="text-sm text-slate-700">
                        {helper.acceptanceRate != null ? `${helper.acceptanceRate}%` : '—'}
                      </span>
                    </td>

                    {/* Bookings */}
                    <td className="px-5 py-4">
                      <span className="text-sm font-semibold text-slate-900">
                        {helper.totalBookings !== undefined ? helper.totalBookings : '—'}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <div className="flex flex-col items-start gap-1">
                        <ApprovalStatusBadge status={helper.approvalStatus} />
                        {helper.isDeactivated && (
                          <span className="inline-flex rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700 ring-1 ring-inset ring-slate-500/20">
                            Deactivated
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1.5">
                        {/* <button
                          type="button"
                          onClick={() => openDetail(helper)}
                          title="View Details"
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-blue-50 hover:text-blue-600"
                        > */}

                        <button
                          type="button"
                          onClick={() => openDetail(helper)}
                          title="View Details"
                          className="helper-action-button rounded-lg p-1.5 text-primary hover:bg-primary-soft"
                        >
                          <Eye className="h-4 w-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => setEditTarget(helper)}
                          title="Edit Profile"
                          className="rounded-lg p-1.5 text-primary hover:bg-primary-soft"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        {!helper.isDeactivated ? (
                          <button
                            type="button"
                            onClick={() => setDeactivateTarget(helper)}
                            title="Deactivate Helper"
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                          >
                            <UserX className="h-4 w-4" />
                          </button>
                        ) : (
                          <span
                            title="Account Deactivated"
                            className="rounded-lg p-1.5 text-slate-300 cursor-not-allowed"
                          >
                            <UserX className="h-4 w-4" />
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        {filtered.length > 0 && (
          <div className="border-t border-slate-100 px-5 py-3">
            <p className="text-xs text-slate-400">
              Showing <span className="font-medium text-slate-600">{filtered.length}</span> of{' '}
              <span className="font-medium text-slate-600">{helpers.length}</span> helpers
            </p>
          </div>
        )}
      </div>

      {/* ── Modals ── */}
      {detailHelperId && (
        <DetailModal
          helperId={detailHelperId}
          initialData={detailHelperInitial}
          onClose={() => {
            setDetailHelperId(null)
            setDetailHelperInitial(undefined)
          }}
          onEdit={(h) => setEditTarget(h)}
          onDeactivate={(h) => setDeactivateTarget(h)}
        />
      )}

      {editTarget && (
        <EditModal
          helper={editTarget}
          onClose={() => setEditTarget(null)}
          onSuccess={handleEditSuccess}
        />
      )}

      {deactivateTarget && (
        <DeactivateModal
          helper={deactivateTarget}
          onClose={() => setDeactivateTarget(null)}
          onSuccess={handleDeactivateSuccess}
        />
      )}
    </div>
  )
}
