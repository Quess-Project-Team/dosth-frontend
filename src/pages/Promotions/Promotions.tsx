import { useEffect, useState } from 'react'
import type { ChangeEvent } from 'react'

import {
  createPromotionBanner,
  fetchPromotionBanners,
  updatePromotionBanner,
  uploadPromotionBannerImage,
  removePromotionBannerImage,
  previewPromotionBannerImage,
} from '../../services/promotionService'

import type { PromotionBanner, PromotionPlacement } from '../../types/promotion.types'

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
  'rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50'

const secondaryButtonClass =
  'rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-50'

const inputClass =
  'w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100'

export default function Promotions() {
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

  async function loadBanners() {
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
  }

  useEffect(() => {
    void loadBanners()
  }, [])

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl)
      }
    }
  }, [previewUrl])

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

      setMessage('Banner created successfully.')
      resetForm()
      await loadBanners()
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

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

  function renderBannerCard(banner: PromotionBanner) {
    const isEditing = editingBannerId === banner.id

    return (
      <article
        key={banner.id}
        className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-gray-800">
              {banner.title || 'Untitled Banner'}
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              {banner.description || banner.subtitle || 'No description available'}
            </p>

            <p className="mt-2 text-xs text-gray-400">Banner ID: {banner.id}</p>
          </div>

          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              banner.active ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-600'
            }`}
          >
            {banner.active ? 'Active' : 'Inactive'}
          </span>
        </div>

        {banner.imageUrl && (
          <div className="mt-4 overflow-hidden rounded-lg border border-gray-200">
            <img
              src={banner.imageUrl}
              alt={banner.title || 'Promotion banner'}
              className="h-40 w-full object-cover"
            />
          </div>
        )}

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => void handlePreview(banner)}
            disabled={saving}
            className={secondaryButtonClass}
          >
            View / Preview Banner
          </button>

          <button
            type="button"
            onClick={() => openEditForm(banner)}
            disabled={saving}
            className={secondaryButtonClass}
          >
            Edit Metadata
          </button>

          <label className={`${secondaryButtonClass} cursor-pointer text-center`}>
            Upload Image
            <input
              type="file"
              accept="image/*"
              className="hidden"
              disabled={saving}
              onChange={(event) => void handleImageUpload(banner.id, event)}
            />
          </label>

          <button
            type="button"
            onClick={() => void handleRemoveImage(banner.id)}
            disabled={saving}
            className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Remove Image
          </button>
        </div>

        {isEditing && (
          <div className="mt-5 space-y-4 rounded-lg border border-blue-100 bg-blue-50/50 p-4">
            <h4 className="font-semibold text-gray-800">Edit Banner Metadata</h4>

            <div>
              <label
                htmlFor={`edit-title-${banner.id}`}
                className="mb-1 block text-sm font-medium text-gray-700"
              >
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
              <label
                htmlFor={`edit-description-${banner.id}`}
                className="mb-1 block text-sm font-medium text-gray-700"
              >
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
              <label
                htmlFor={`edit-url-${banner.id}`}
                className="mb-1 block text-sm font-medium text-gray-700"
              >
                Target URL
              </label>

              <input
                id={`edit-url-${banner.id}`}
                value={targetUrl}
                onChange={(event) => setTargetUrl(event.target.value)}
                placeholder="https://example.com"
                className={inputClass}
              />
            </div>

            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={active}
                onChange={(event) => setActive(event.target.checked)}
                className="h-4 w-4 accent-blue-600"
              />
              Active
            </label>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => void handleUpdateBanner()}
                disabled={saving}
                className={primaryButtonClass}
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>

              <button type="button" onClick={resetForm} className={secondaryButtonClass}>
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
    <div className="min-h-full space-y-6 bg-gray-50 p-4 md:p-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Promotions &amp; Offers</h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage customer home banners and home service promotional images.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => void loadBanners()}
            disabled={loading}
            className={secondaryButtonClass}
          >
            {loading ? 'Refreshing...' : 'Refresh List'}
          </button>

          <button type="button" onClick={openCreateForm} className={primaryButtonClass}>
            Create Banner
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {/* Success Message */}
      {message && (
        <div
          role="status"
          className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700"
        >
          {message}
        </div>
      )}

      {/* Create Banner Form */}
      {showCreateForm && (
        <section className="space-y-4 rounded-xl border border-blue-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800">Create New Banner</h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label
                htmlFor="new-banner-title"
                className="mb-1 block text-sm font-medium text-gray-700"
              >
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
              <label
                htmlFor="new-banner-placement"
                className="mb-1 block text-sm font-medium text-gray-700"
              >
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
              <label
                htmlFor="new-banner-description"
                className="mb-1 block text-sm font-medium text-gray-700"
              >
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
              <label
                htmlFor="new-banner-url"
                className="mb-1 block text-sm font-medium text-gray-700"
              >
                Target URL
              </label>

              <input
                id="new-banner-url"
                value={targetUrl}
                onChange={(event) => setTargetUrl(event.target.value)}
                placeholder="https://example.com"
                className={inputClass}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => void handleCreateBanner()}
              disabled={saving}
              className={primaryButtonClass}
            >
              {saving ? 'Creating...' : 'Create Banner'}
            </button>

            <button type="button" onClick={resetForm} className={secondaryButtonClass}>
              Cancel
            </button>
          </div>
        </section>
      )}

      {/* Customer Home Banners */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">Customer Home Banners</h2>

          <p className="text-sm text-gray-500">
            Create, view, and update promotional banners shown on the customer home screen.
          </p>
        </div>

        {loading ? (
          <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
            Loading customer banners...
          </div>
        ) : customerBanners.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            {customerBanners.map(renderBannerCard)}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
            <p className="text-sm text-gray-500">No customer home banners found.</p>
          </div>
        )}
      </section>

      {/* Home Services Made Easy */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">Home Services Made Easy</h2>

          <p className="text-sm text-gray-500">
            Upload, preview, and remove the promotional image for this section.
          </p>
        </div>

        {loading ? (
          <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
            Loading home services banners...
          </div>
        ) : homeServicesBanners.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            {homeServicesBanners.map(renderBannerCard)}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
            <p className="text-sm text-gray-500">No home services banners found.</p>
          </div>
        )}
      </section>

      {/* Image Preview Modal */}
      {previewUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Banner preview"
          onClick={closePreview}
        >
          <div
            className="w-full max-w-3xl rounded-xl bg-white p-5 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold text-gray-800">{previewTitle}</h2>

              <button type="button" onClick={closePreview} className={secondaryButtonClass}>
                Close
              </button>
            </div>

            <img
              src={previewUrl}
              alt={previewTitle}
              className="max-h-[70vh] w-full rounded-lg object-contain"
            />
          </div>
        </div>
      )}
    </div>
  )
}
