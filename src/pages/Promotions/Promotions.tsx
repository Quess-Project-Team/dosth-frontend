import { useCallback, useEffect, useState } from 'react'
import type { ChangeEvent } from 'react'
import {
  Megaphone,
  TicketPercent,
  Plus,
  RefreshCw,
  Eye,
  Pencil,
  ImagePlus,
  Trash2,
  X,
  Save,
  Users,
  LayoutGrid,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Upload,
  Link as LinkIcon,
  Sparkles,
} from 'lucide-react'

import BookingOffers from './BookingOffers'

import {
  createPromotionBanner,
  fetchPromotionBanners,
  updatePromotionBanner,
  uploadPromotionBannerImage,
  removePromotionBannerImage,
  previewPromotionBannerImage,
} from '../../services/promotionService'

import type { PromotionBanner, PromotionPlacement } from '../../types/promotion.types'

type PromotionTab = 'banners' | 'offers'

function getErrorMessage(error: unknown): string {
  if (error && typeof error === 'object' && 'response' in error) {
    const response = (
      error as {
        response?: {
          data?: {
            message?: string
            detail?: string
          }
        }
      }
    ).response

    return (
      response?.data?.message || response?.data?.detail || 'Something went wrong. Please try again.'
    )
  }

  return error instanceof Error ? error.message : 'Something went wrong. Please try again.'
}

function isHomeServicesBanner(banner: PromotionBanner): boolean {
  const placement = String(banner.placement || '').toUpperCase()

  return (
    placement === 'HOME_SERVICES' ||
    placement === 'HOME-SERVICES' ||
    placement === 'HOME_SERVICES_MADE_EASY'
  )
}

const primaryButtonClass =
  'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50'

const secondaryButtonClass =
  'inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--primary-color)] hover:bg-[var(--hover-bg)] disabled:cursor-not-allowed disabled:opacity-50'

const inputClass =
  'w-full rounded-xl border border-[var(--border-color)] bg-[var(--input-bg)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition-all duration-200 placeholder:text-[var(--text-muted)] focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color)]/10'

const cardClass =
  'rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg'

const sectionTitleClass = 'text-lg font-bold tracking-tight text-[var(--text-primary)]'

const labelClass = 'mb-1.5 block text-sm font-semibold text-[var(--text-primary)]'

const iconClass = 'text-[var(--primary-color)]'

export default function Promotions() {
  const [activeTab, setActiveTab] = useState<PromotionTab>('banners')

  const [banners, setBanners] = useState<PromotionBanner[]>([])
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const [showCreateForm, setShowCreateForm] = useState(false)
  const [editingBannerId, setEditingBannerId] = useState<string | number | null>(null)

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [targetUrl, setTargetUrl] = useState('')
  const [placement, setPlacement] = useState<PromotionPlacement>('CUSTOMER_HOME')
  const [active, setActive] = useState(true)

  const [previewUrl, setPreviewUrl] = useState('')
  const [previewTitle, setPreviewTitle] = useState('')

  // Load banners
  const loadBanners = useCallback(async () => {
    try {
      setLoading(true)
      setError('')

      const result = await fetchPromotionBanners()
      setBanners(result)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadBanners()
  }, [loadBanners])

  // Clean up temporary preview URLs
  useEffect(() => {
    if (!previewUrl) return

    return () => {
      URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  // Reset form
  function resetForm() {
    setTitle('')
    setDescription('')
    setTargetUrl('')
    setPlacement('CUSTOMER_HOME')
    setActive(true)
    setEditingBannerId(null)
    setShowCreateForm(false)
  }

  function openCreateForm() {
    resetForm()
    setShowCreateForm(true)
    setError('')
    setMessage('')
  }

  function openEditForm(banner: PromotionBanner) {
    setEditingBannerId(banner.id)
    setTitle(banner.title || '')
    setDescription(banner.description || banner.subtitle || '')
    setTargetUrl(banner.targetUrl || '')
    setActive(banner.active ?? true)

    setShowCreateForm(false)
    setError('')
    setMessage('')
  }

  // Create banner
  async function handleCreateBanner() {
    if (!title.trim()) {
      setError('Please enter a banner title.')
      return
    }

    try {
      setSaving(true)
      setError('')
      setMessage('')

      await createPromotionBanner({
        title: title.trim(),
        description: description.trim(),
        targetUrl: targetUrl.trim(),
        placement,
      })

      setMessage('Banner created successfully. You can now upload its image below.')

      resetForm()
      await loadBanners()
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  // Update banner
  async function handleUpdateBanner() {
    if (editingBannerId === null) return

    if (!title.trim()) {
      setError('Please enter a banner title.')
      return
    }

    try {
      setSaving(true)
      setError('')
      setMessage('')

      await updatePromotionBanner(editingBannerId, {
        title: title.trim(),
        description: description.trim(),
        targetUrl: targetUrl.trim(),
        active,
      })

      setMessage('Banner metadata updated successfully.')

      resetForm()
      await loadBanners()
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  // Upload banner image
  async function handleImageUpload(
    bannerId: string | number,
    event: ChangeEvent<HTMLInputElement>,
  ) {
    const input = event.currentTarget
    const file = input.files?.[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file.')
      input.value = ''
      return
    }

    try {
      setSaving(true)
      setError('')
      setMessage('')

      await uploadPromotionBannerImage(bannerId, file)

      setMessage('Banner image uploaded successfully.')
      await loadBanners()
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setSaving(false)
      input.value = ''
    }
  }

  // Remove banner image
  async function handleRemoveImage(bannerId: string | number) {
    const confirmed = window.confirm('Are you sure you want to remove this banner image?')

    if (!confirmed) return

    try {
      setSaving(true)
      setError('')
      setMessage('')

      await removePromotionBannerImage(bannerId)

      setMessage('Banner image removed successfully.')
      await loadBanners()
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  // Preview banner image
  async function handlePreview(banner: PromotionBanner) {
    try {
      setError('')

      const blob = await previewPromotionBannerImage(banner.id)
      const newUrl = URL.createObjectURL(blob)

      setPreviewUrl(newUrl)
      setPreviewTitle(banner.title || 'Banner Preview')
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }

  function closePreview() {
    setPreviewUrl('')
    setPreviewTitle('')
  }

  // Banner card
  function renderBannerCard(banner: PromotionBanner) {
    const isEditing = editingBannerId === banner.id

    return (
      <article key={banner.id} className={cardClass}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
              style={{
                backgroundColor: 'var(--primary-soft)',
                color: 'var(--primary-color)',
              }}
            >
              <Megaphone size={20} />
            </span>

            <div className="min-w-0">
              <h3 className="break-words text-base font-bold text-[var(--text-primary)]">
                {banner.title || 'Untitled Banner'}
              </h3>

              <p className="mt-1 break-words text-sm leading-6 text-[var(--text-secondary)]">
                {banner.description || banner.subtitle || 'No description available'}
              </p>

              <p className="mt-2 text-xs font-medium text-[var(--text-muted)]">
                Banner ID: {banner.id}
              </p>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${
              banner.active
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300'
                : 'border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                banner.active ? 'bg-emerald-500' : 'bg-slate-400'
              }`}
            />
            {banner.active ? 'Active' : 'Inactive'}
          </span>
        </div>

        {/* Existing image */}
        {banner.imageUrl ? (
          <div className="mt-5 overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--surface-bg)]">
            <img
              src={banner.imageUrl}
              alt={banner.title || 'Promotion banner'}
              loading="lazy"
              className="h-44 w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
          </div>
        ) : (
          <div className="mt-5 flex min-h-32 flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-color)] bg-[var(--surface-bg)] p-5 text-center">
            <ImagePlus size={26} className="mb-2" style={{ color: 'var(--primary-color)' }} />
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              No banner image uploaded
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Upload an image using the control below.
            </p>
          </div>
        )}

        {/* Banner actions */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => void handlePreview(banner)}
            disabled={saving}
            className={secondaryButtonClass}
          >
            <Eye size={16} className={iconClass} />
            View / Preview
          </button>

          <button
            type="button"
            onClick={() => openEditForm(banner)}
            disabled={saving}
            className={secondaryButtonClass}
          >
            <Pencil size={16} className={iconClass} />
            Edit Metadata
          </button>

          {/* Image upload */}
          <div className="rounded-xl border border-[var(--border-color)] bg-[var(--surface-bg)] p-3">
            <label
              htmlFor={`upload-banner-${banner.id}`}
              className="mb-2 flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]"
            >
              <Upload size={16} style={{ color: 'var(--primary-color)' }} />
              Upload Banner Image
            </label>

            <input
              id={`upload-banner-${banner.id}`}
              type="file"
              accept="image/png,image/jpeg,image/jpg,image/webp"
              disabled={saving}
              onChange={(event) => void handleImageUpload(banner.id, event)}
              className="block w-full cursor-pointer text-xs text-[var(--text-secondary)] file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white file:transition-colors disabled:cursor-not-allowed disabled:opacity-50"
              style={
                {
                  '--tw-file-bg': 'var(--primary-color)',
                } as React.CSSProperties
              }
            />
          </div>

          <button
            type="button"
            onClick={() => void handleRemoveImage(banner.id)}
            disabled={saving || !banner.imageUrl}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-[var(--card-bg)] px-4 py-2 text-sm font-semibold text-red-600 transition-all duration-200 hover:border-red-300 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/30"
          >
            <Trash2 size={16} />
            Remove Image
          </button>
        </div>

        {/* Edit form */}
        {isEditing && (
          <div className="mt-5 space-y-4 rounded-xl border border-[var(--border-color)] bg-[var(--surface-bg)] p-4">
            <div className="flex items-center gap-2 border-b border-[var(--border-color)] pb-3">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-lg"
                style={{
                  backgroundColor: 'var(--primary-soft)',
                  color: 'var(--primary-color)',
                }}
              >
                <Pencil size={17} />
              </span>

              <div>
                <h4 className="text-sm font-bold text-[var(--text-primary)]">
                  Edit Banner Metadata
                </h4>
                <p className="text-xs text-[var(--text-muted)]">Update the banner details below.</p>
              </div>
            </div>

            <div>
              <label htmlFor={`edit-title-${banner.id}`} className={labelClass}>
                Banner Title
              </label>

              <input
                id={`edit-title-${banner.id}`}
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor={`edit-description-${banner.id}`} className={labelClass}>
                Description
              </label>

              <textarea
                id={`edit-description-${banner.id}`}
                rows={3}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor={`edit-url-${banner.id}`} className={labelClass}>
                Target URL
              </label>

              <div className="relative">
                <LinkIcon
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--primary-color)' }}
                />
                <input
                  id={`edit-url-${banner.id}`}
                  value={targetUrl}
                  onChange={(event) => setTargetUrl(event.target.value)}
                  placeholder="https://example.com"
                  className={`${inputClass} pl-9`}
                />
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-3 text-sm font-medium text-[var(--text-primary)]">
              <input
                type="checkbox"
                checked={active}
                onChange={(event) => setActive(event.target.checked)}
                className="h-4 w-4"
                style={{ accentColor: 'var(--primary-color)' }}
              />
              <span className="flex-1">Active</span>
              <ShieldCheck size={17} style={{ color: 'var(--primary-color)' }} />
            </label>

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => void handleUpdateBanner()}
                disabled={saving}
                className={primaryButtonClass}
                style={{ backgroundColor: 'var(--primary-color)' }}
              >
                <Save size={16} />
                {saving ? 'Saving...' : 'Save Changes'}
              </button>

              <button
                type="button"
                onClick={resetForm}
                disabled={saving}
                className={secondaryButtonClass}
              >
                <X size={16} />
                Cancel
              </button>
            </div>
          </div>
        )}
      </article>
    )
  }

  const customerBanners = banners.filter((banner) => !isHomeServicesBanner(banner))

  const homeServicesBanners = banners.filter(isHomeServicesBanner)

  return (
    <div className="promotions-page relative isolate min-h-full w-full overflow-x-clip bg-[var(--page-bg)] p-4 text-[var(--text-primary)] sm:p-6 lg:p-7">
      {/* Decorative background - does not interfere with page scrolling */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="promotions-orb promotions-orb-one absolute -right-24 -top-24 h-80 w-80 rounded-full blur-3xl" />
        <div className="promotions-orb promotions-orb-two absolute -left-28 top-[480px] h-72 w-72 rounded-full blur-3xl" />
        <div className="promotions-orb promotions-orb-three absolute -right-20 top-[1050px] h-64 w-64 rounded-full blur-3xl" />
      </div>

      <div className="relative space-y-6">
        {/* Page header */}
        <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex min-w-0 items-start gap-3">
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-sm"
              style={{
                backgroundColor: 'var(--primary-soft)',
                color: 'var(--primary-color)',
              }}
            >
              <Megaphone size={23} />
            </span>

            <div className="min-w-0">
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <span
                  className="text-xs font-bold uppercase tracking-[0.16em]"
                  style={{ color: 'var(--primary-color)' }}
                >
                  Marketing Management
                </span>
                <span
                  className="h-1 w-1 rounded-full"
                  style={{ backgroundColor: 'var(--primary-color)' }}
                />
                <span className="text-xs font-semibold text-[var(--text-secondary)]">
                  Promotions
                </span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                Promotions &amp; Offers
              </h1>

              <p className="mt-1 max-w-2xl text-sm leading-6 text-[var(--text-secondary)]">
                Manage promotional banners, campaign images, and booking offers.
              </p>
            </div>
          </div>

          {activeTab === 'banners' && (
            <div className="flex flex-wrap gap-2 sm:justify-end">
              <button
                type="button"
                onClick={() => void loadBanners()}
                disabled={loading || saving}
                className={secondaryButtonClass}
              >
                <RefreshCw size={16} className={loading ? 'animate-spin' : iconClass} />
                {loading ? 'Refreshing...' : 'Refresh List'}
              </button>

              <button
                type="button"
                onClick={openCreateForm}
                disabled={saving}
                className={primaryButtonClass}
                style={{ backgroundColor: 'var(--primary-color)' }}
              >
                <Plus size={17} />
                Create Banner
              </button>
            </div>
          )}
        </header>

        {/* Overview cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className={`${cardClass} p-4`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Total Banners
              </span>
              <span
                className="flex h-9 w-9 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: 'var(--primary-soft)',
                  color: 'var(--primary-color)',
                }}
              >
                <LayoutGrid size={18} />
              </span>
            </div>
            <p className="mt-3 text-2xl font-bold text-[var(--text-primary)]">{banners.length}</p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">All promotional banners</p>
          </div>

          <div className={`${cardClass} p-4`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Active Banners
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300">
                <CheckCircle2 size={18} />
              </span>
            </div>
            <p className="mt-3 text-2xl font-bold text-[var(--text-primary)]">
              {banners.filter((banner) => banner.active).length}
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">Currently marked active</p>
          </div>

          <div className={`${cardClass} p-4`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Home Services
              </span>
              <span
                className="flex h-9 w-9 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: 'var(--primary-soft)',
                  color: 'var(--primary-color)',
                }}
              >
                <Sparkles size={18} />
              </span>
            </div>
            <p className="mt-3 text-2xl font-bold text-[var(--text-primary)]">
              {homeServicesBanners.length}
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">Home services banners</p>
          </div>
        </div>

        {/* Main tabs */}
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-2 shadow-sm">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                setActiveTab('banners')
                setError('')
                setMessage('')
              }}
              aria-pressed={activeTab === 'banners'}
              className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-all duration-200 ${
                activeTab === 'banners'
                  ? 'text-white shadow-md'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--hover-bg)]'
              }`}
              style={
                activeTab === 'banners' ? { backgroundColor: 'var(--primary-color)' } : undefined
              }
            >
              <Megaphone size={17} />
              Promotional Banners
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('offers')
                setError('')
                setMessage('')
                setShowCreateForm(false)
                setEditingBannerId(null)
              }}
              aria-pressed={activeTab === 'offers'}
              className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-all duration-200 ${
                activeTab === 'offers'
                  ? 'text-white shadow-md'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--hover-bg)]'
              }`}
              style={
                activeTab === 'offers' ? { backgroundColor: 'var(--primary-color)' } : undefined
              }
            >
              <TicketPercent size={17} />
              Booking Offers
            </button>
          </div>
        </div>

        {/* Banner tab */}
        {activeTab === 'banners' && (
          <>
            {error && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200"
              >
                <AlertCircle size={19} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {message && (
              <div
                role="status"
                className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200"
              >
                <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
                <span>{message}</span>
              </div>
            )}

            {saving && (
              <div className="flex items-center gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-3 text-sm font-medium text-[var(--text-secondary)]">
                <RefreshCw
                  size={17}
                  className="animate-spin"
                  style={{ color: 'var(--primary-color)' }}
                />
                Please wait. Your request is being processed...
              </div>
            )}

            {/* Create banner form */}
            {showCreateForm && (
              <section className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] shadow-sm">
                <div
                  className="flex items-center gap-3 border-b border-[var(--border-color)] px-5 py-4 sm:px-6"
                  style={{ backgroundColor: 'var(--primary-soft)' }}
                >
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--card-bg)]"
                    style={{ color: 'var(--primary-color)' }}
                  >
                    <Plus size={20} />
                  </span>
                  <div>
                    <h2 className="text-base font-bold text-[var(--text-primary)]">
                      Create New Banner
                    </h2>
                    <p className="text-xs text-[var(--text-secondary)]">
                      Add a new promotional banner to your application.
                    </p>
                  </div>
                </div>

                <div className="space-y-5 p-5 sm:p-6">
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                      <label htmlFor="new-banner-title" className={labelClass}>
                        Banner Title
                      </label>
                      <input
                        id="new-banner-title"
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                        placeholder="Enter banner title"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="new-banner-placement" className={labelClass}>
                        Banner Section
                      </label>
                      <select
                        id="new-banner-placement"
                        value={placement}
                        onChange={(event) => setPlacement(event.target.value as PromotionPlacement)}
                        className={inputClass}
                      >
                        <option value="CUSTOMER_HOME">Customer Home Banners</option>
                        <option value="HOME_SERVICES">Home Services Made Easy</option>
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label htmlFor="new-banner-description" className={labelClass}>
                        Description
                      </label>
                      <textarea
                        id="new-banner-description"
                        rows={3}
                        value={description}
                        onChange={(event) => setDescription(event.target.value)}
                        placeholder="Enter banner description"
                        className={inputClass}
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label htmlFor="new-banner-url" className={labelClass}>
                        Target URL
                      </label>
                      <div className="relative">
                        <LinkIcon
                          size={16}
                          className="absolute left-3 top-1/2 -translate-y-1/2"
                          style={{ color: 'var(--primary-color)' }}
                        />
                        <input
                          id="new-banner-url"
                          value={targetUrl}
                          onChange={(event) => setTargetUrl(event.target.value)}
                          placeholder="https://example.com"
                          className={`${inputClass} pl-9`}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--surface-bg)] p-4">
                    <ImagePlus
                      size={19}
                      className="mt-0.5 shrink-0"
                      style={{ color: 'var(--primary-color)' }}
                    />
                    <p className="text-xs leading-5 text-[var(--text-secondary)]">
                      First create the banner. After it is created, its image upload control will
                      appear on the banner card.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 border-t border-[var(--border-color)] pt-5">
                    <button
                      type="button"
                      onClick={() => void handleCreateBanner()}
                      disabled={saving}
                      className={primaryButtonClass}
                      style={{ backgroundColor: 'var(--primary-color)' }}
                    >
                      <Plus size={17} />
                      {saving ? 'Creating...' : 'Create Banner'}
                    </button>

                    <button
                      type="button"
                      onClick={resetForm}
                      disabled={saving}
                      className={secondaryButtonClass}
                    >
                      <X size={17} />
                      Cancel
                    </button>
                  </div>
                </div>
              </section>
            )}

            {/* Customer home banners */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Users size={19} className={iconClass} />
                    <h2 className={sectionTitleClass}>Customer Home Banners</h2>
                  </div>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    Manage promotional content displayed on the customer home screen.
                  </p>
                </div>

                <span className="rounded-full border border-[var(--border-color)] bg-[var(--surface-bg)] px-3 py-1 text-xs font-bold text-[var(--text-secondary)]">
                  {customerBanners.length} Banners
                </span>
              </div>

              {loading ? (
                <div className="flex items-center justify-center gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-10 text-sm font-medium text-[var(--text-secondary)]">
                  <RefreshCw
                    size={18}
                    className="animate-spin"
                    style={{ color: 'var(--primary-color)' }}
                  />
                  Loading customer banners...
                </div>
              ) : customerBanners.length > 0 ? (
                <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                  {customerBanners.map(renderBannerCard)}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-[var(--border-color)] bg-[var(--card-bg)] px-5 py-12 text-center">
                  <span
                    className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: 'var(--primary-soft)',
                      color: 'var(--primary-color)',
                    }}
                  >
                    <Megaphone size={26} />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[var(--text-primary)]">
                    No Customer Banners Found
                  </h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm text-[var(--text-secondary)]">
                    Create your first customer home banner to start managing promotional content.
                  </p>
                  <button
                    type="button"
                    onClick={openCreateForm}
                    className={`${primaryButtonClass} mt-5`}
                    style={{ backgroundColor: 'var(--primary-color)' }}
                  >
                    <Plus size={16} />
                    Create Banner
                  </button>
                </div>
              )}
            </section>

            {/* Home services banners */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Sparkles size={19} style={{ color: 'var(--primary-color)' }} />
                    <h2 className={sectionTitleClass}>Home Services Made Easy</h2>
                  </div>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    Manage promotional images for the home services section.
                  </p>
                </div>

                <span className="rounded-full border border-[var(--border-color)] bg-[var(--surface-bg)] px-3 py-1 text-xs font-bold text-[var(--text-secondary)]">
                  {homeServicesBanners.length} Banners
                </span>
              </div>

              {loading ? (
                <div className="flex items-center justify-center gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-10 text-sm font-medium text-[var(--text-secondary)]">
                  <RefreshCw
                    size={18}
                    className="animate-spin"
                    style={{ color: 'var(--primary-color)' }}
                  />
                  Loading home services banners...
                </div>
              ) : homeServicesBanners.length > 0 ? (
                <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                  {homeServicesBanners.map(renderBannerCard)}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-[var(--border-color)] bg-[var(--card-bg)] px-5 py-12 text-center">
                  <span
                    className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: 'var(--primary-soft)',
                      color: 'var(--primary-color)',
                    }}
                  >
                    <Sparkles size={26} />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[var(--text-primary)]">
                    No Home Services Banners Found
                  </h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm text-[var(--text-secondary)]">
                    There are currently no banners assigned to this section.
                  </p>
                </div>
              )}
            </section>

            {/* Image preview modal */}
            {previewUrl && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/75 p-4 backdrop-blur-sm"
                role="dialog"
                aria-modal="true"
                aria-label="Banner preview"
                onClick={closePreview}
              >
                <div
                  className="my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] shadow-2xl"
                  onClick={(event) => event.stopPropagation()}
                >
                  <div className="h-1.5" style={{ backgroundColor: 'var(--primary-color)' }} />

                  <div className="flex items-center justify-between gap-3 border-b border-[var(--border-color)] bg-[var(--surface-bg)] px-5 py-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                        style={{
                          backgroundColor: 'var(--primary-soft)',
                          color: 'var(--primary-color)',
                        }}
                      >
                        <Eye size={18} />
                      </span>
                      <div className="min-w-0">
                        <h2 className="break-words text-base font-bold text-[var(--text-primary)]">
                          {previewTitle}
                        </h2>
                        <p className="text-xs text-[var(--text-secondary)]">
                          Promotional banner preview
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={closePreview}
                      aria-label="Close preview"
                      className="rounded-lg p-2 text-[var(--text-secondary)] transition-colors hover:bg-[var(--hover-bg)]"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  <div className="bg-[var(--surface-bg)] p-4 sm:p-6">
                    <img
                      src={previewUrl}
                      alt={previewTitle}
                      className="max-h-[70vh] w-full rounded-xl object-contain"
                    />
                  </div>

                  <div className="flex justify-end border-t border-[var(--border-color)] bg-[var(--card-bg)] px-5 py-4">
                    <button type="button" onClick={closePreview} className={secondaryButtonClass}>
                      <X size={16} />
                      Close Preview
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* Booking offers tab */}
        {activeTab === 'offers' && <BookingOffers />}
      </div>

      <style>{`
        .promotions-page {
          --promo-primary: var(--primary-color, #d9468f);
          --promo-soft: var(--primary-soft, rgba(217, 70, 143, 0.09));
          --promo-border: var(--border-color, #e5e7eb);
          --promo-card: var(--card-bg, #ffffff);
          --promo-muted: var(--text-muted, #64748b);
        }

        .promotions-orb {
          opacity: 0.65;
          filter: blur(65px);
          animation: promotions-float 12s ease-in-out infinite alternate;
        }

        .promotions-orb-one {
          background: var(--promo-soft);
        }

        .promotions-orb-two {
          background: rgba(244, 170, 91, 0.09);
          animation-delay: -4s;
        }

        .promotions-orb-three {
          background: rgba(120, 100, 220, 0.07);
          animation-delay: -7s;
        }

        @keyframes promotions-float {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: translate3d(-18px, 16px, 0) scale(1.06);
          }
          100% {
            transform: translate3d(14px, -12px, 0) scale(0.96);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .promotions-orb {
            animation: none;
          }

          .promotions-page *,
          .promotions-page *::before,
          .promotions-page *::after {
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  )
}
