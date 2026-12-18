// // import { useEffect, useState } from 'react'
// // import type { ChangeEvent } from 'react'

// // import {
// //   createPromotionBanner,
// //   fetchPromotionBanners,
// //   updatePromotionBanner,
// //   uploadPromotionBannerImage,
// //   removePromotionBannerImage,
// //   previewPromotionBannerImage,
// // } from '../../services/promotionService'

// // import type { PromotionBanner, PromotionPlacement } from '../../types/promotion.types'

// // function getErrorMessage(error: unknown): string {
// //   if (error && typeof error === 'object' && 'response' in error) {
// //     const response = (
// //       error as {
// //         response?: {
// //           data?: {
// //             message?: string
// //             detail?: string
// //           }
// //         }
// //       }
// //     ).response

// //     return (
// //       response?.data?.message || response?.data?.detail || 'Something went wrong. Please try again.'
// //     )
// //   }

// //   return error instanceof Error ? error.message : 'Something went wrong. Please try again.'
// // }

// // function isHomeServicesBanner(banner: PromotionBanner): boolean {
// //   const placement = String(banner.placement || '').toUpperCase()

// //   return (
// //     placement === 'HOME_SERVICES' ||
// //     placement === 'HOME-SERVICES' ||
// //     placement === 'HOME_SERVICES_MADE_EASY'
// //   )
// // }

// // const primaryButtonClass =
// //   'rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50'

// // const secondaryButtonClass =
// //   'rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-50'

// // const inputClass =
// //   'w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100'

// // export default function Promotions() {
// //   const [banners, setBanners] = useState<PromotionBanner[]>([])

// //   const [loading, setLoading] = useState(false)
// //   const [saving, setSaving] = useState(false)

// //   const [error, setError] = useState('')
// //   const [message, setMessage] = useState('')

// //   const [showCreateForm, setShowCreateForm] = useState(false)
// //   const [editingBannerId, setEditingBannerId] = useState<string | number | null>(null)

// //   const [title, setTitle] = useState('')
// //   const [description, setDescription] = useState('')
// //   const [targetUrl, setTargetUrl] = useState('')
// //   const [placement, setPlacement] = useState<PromotionPlacement>('CUSTOMER_HOME')
// //   const [active, setActive] = useState(true)

// //   const [previewUrl, setPreviewUrl] = useState('')
// //   const [previewTitle, setPreviewTitle] = useState('')

// //   async function loadBanners() {
// //     try {
// //       setLoading(true)
// //       setError('')

// //       const result = await fetchPromotionBanners()
// //       setBanners(result)
// //     } catch (err) {
// //       setError(getErrorMessage(err))
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   useEffect(() => {
// //     void loadBanners()
// //   }, [])

// //   useEffect(() => {
// //     return () => {
// //       if (previewUrl) {
// //         URL.revokeObjectURL(previewUrl)
// //       }
// //     }
// //   }, [previewUrl])

// //   function resetForm() {
// //     setTitle('')
// //     setDescription('')
// //     setTargetUrl('')
// //     setPlacement('CUSTOMER_HOME')
// //     setActive(true)
// //     setEditingBannerId(null)
// //     setShowCreateForm(false)
// //   }

// //   function openCreateForm() {
// //     resetForm()
// //     setShowCreateForm(true)
// //     setError('')
// //     setMessage('')
// //   }

// //   function openEditForm(banner: PromotionBanner) {
// //     setEditingBannerId(banner.id)
// //     setTitle(banner.title || '')
// //     setDescription(banner.description || banner.subtitle || '')
// //     setTargetUrl(banner.targetUrl || '')
// //     setActive(banner.active ?? true)
// //     setShowCreateForm(false)
// //     setError('')
// //     setMessage('')
// //   }

// //   async function handleCreateBanner() {
// //     if (!title.trim()) {
// //       setError('Please enter a banner title.')
// //       return
// //     }

// //     try {
// //       setSaving(true)
// //       setError('')
// //       setMessage('')

// //       await createPromotionBanner({
// //         title: title.trim(),
// //         description: description.trim(),
// //         targetUrl: targetUrl.trim(),
// //         placement,
// //       })

// //       setMessage('Banner created successfully.')
// //       resetForm()
// //       await loadBanners()
// //     } catch (err) {
// //       setError(getErrorMessage(err))
// //     } finally {
// //       setSaving(false)
// //     }
// //   }

// //   async function handleUpdateBanner() {
// //     if (editingBannerId === null) return

// //     if (!title.trim()) {
// //       setError('Please enter a banner title.')
// //       return
// //     }

// //     try {
// //       setSaving(true)
// //       setError('')
// //       setMessage('')

// //       await updatePromotionBanner(editingBannerId, {
// //         title: title.trim(),
// //         description: description.trim(),
// //         targetUrl: targetUrl.trim(),
// //         active,
// //       })

// //       setMessage('Banner metadata updated successfully.')
// //       resetForm()
// //       await loadBanners()
// //     } catch (err) {
// //       setError(getErrorMessage(err))
// //     } finally {
// //       setSaving(false)
// //     }
// //   }

// //   async function handleImageUpload(
// //     bannerId: string | number,
// //     event: ChangeEvent<HTMLInputElement>,
// //   ) {
// //     const input = event.currentTarget
// //     const file = input.files?.[0]

// //     if (!file) return

// //     if (!file.type.startsWith('image/')) {
// //       setError('Please select a valid image file.')
// //       input.value = ''
// //       return
// //     }

// //     try {
// //       setSaving(true)
// //       setError('')
// //       setMessage('')

// //       await uploadPromotionBannerImage(bannerId, file)

// //       setMessage('Banner image uploaded successfully.')
// //       await loadBanners()
// //     } catch (err) {
// //       setError(getErrorMessage(err))
// //     } finally {
// //       setSaving(false)
// //       input.value = ''
// //     }
// //   }

// //   async function handleRemoveImage(bannerId: string | number) {
// //     const confirmed = window.confirm('Are you sure you want to remove this banner image?')

// //     if (!confirmed) return

// //     try {
// //       setSaving(true)
// //       setError('')
// //       setMessage('')

// //       await removePromotionBannerImage(bannerId)

// //       setMessage('Banner image removed successfully.')
// //       await loadBanners()
// //     } catch (err) {
// //       setError(getErrorMessage(err))
// //     } finally {
// //       setSaving(false)
// //     }
// //   }

// //   async function handlePreview(banner: PromotionBanner) {
// //     try {
// //       setError('')

// //       const blob = await previewPromotionBannerImage(banner.id)
// //       const newUrl = URL.createObjectURL(blob)

// //       setPreviewUrl(newUrl)
// //       setPreviewTitle(banner.title || 'Banner Preview')
// //     } catch (err) {
// //       setError(getErrorMessage(err))
// //     }
// //   }

// //   function closePreview() {
// //     setPreviewUrl('')
// //     setPreviewTitle('')
// //   }

// //   function renderBannerCard(banner: PromotionBanner) {
// //     const isEditing = editingBannerId === banner.id

// //     return (
// //       <article
// //         key={banner.id}
// //         className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md"
// //       >
// //         <div className="flex flex-wrap items-start justify-between gap-3">
// //           <div>
// //             <h3 className="text-base font-semibold text-gray-800">
// //               {banner.title || 'Untitled Banner'}
// //             </h3>

// //             <p className="mt-1 text-sm text-gray-500">
// //               {banner.description || banner.subtitle || 'No description available'}
// //             </p>

// //             <p className="mt-2 text-xs text-gray-400">Banner ID: {banner.id}</p>
// //           </div>

// //           <span
// //             className={`rounded-full px-3 py-1 text-xs font-medium ${
// //               banner.active ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-600'
// //             }`}
// //           >
// //             {banner.active ? 'Active' : 'Inactive'}
// //           </span>
// //         </div>

// //         {banner.imageUrl && (
// //           <div className="mt-4 overflow-hidden rounded-lg border border-gray-200">
// //             <img
// //               src={banner.imageUrl}
// //               alt={banner.title || 'Promotion banner'}
// //               className="h-40 w-full object-cover"
// //             />
// //           </div>
// //         )}

// //         <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
// //           <button
// //             type="button"
// //             onClick={() => void handlePreview(banner)}
// //             disabled={saving}
// //             className={secondaryButtonClass}
// //           >
// //             View / Preview Banner
// //           </button>

// //           <button
// //             type="button"
// //             onClick={() => openEditForm(banner)}
// //             disabled={saving}
// //             className={secondaryButtonClass}
// //           >
// //             Edit Metadata
// //           </button>

// //           <label className={`${secondaryButtonClass} cursor-pointer text-center`}>
// //             Upload Image
// //             <input
// //               type="file"
// //               accept="image/*"
// //               className="hidden"
// //               disabled={saving}
// //               onChange={(event) => void handleImageUpload(banner.id, event)}
// //             />
// //           </label>

// //           <button
// //             type="button"
// //             onClick={() => void handleRemoveImage(banner.id)}
// //             disabled={saving}
// //             className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
// //           >
// //             Remove Image
// //           </button>
// //         </div>

// //         {isEditing && (
// //           <div className="mt-5 space-y-4 rounded-lg border border-blue-100 bg-blue-50/50 p-4">
// //             <h4 className="font-semibold text-gray-800">Edit Banner Metadata</h4>

// //             <div>
// //               <label
// //                 htmlFor={`edit-title-${banner.id}`}
// //                 className="mb-1 block text-sm font-medium text-gray-700"
// //               >
// //                 Banner Title
// //               </label>

// //               <input
// //                 id={`edit-title-${banner.id}`}
// //                 value={title}
// //                 onChange={(event) => setTitle(event.target.value)}
// //                 className={inputClass}
// //               />
// //             </div>

// //             <div>
// //               <label
// //                 htmlFor={`edit-description-${banner.id}`}
// //                 className="mb-1 block text-sm font-medium text-gray-700"
// //               >
// //                 Description
// //               </label>

// //               <textarea
// //                 id={`edit-description-${banner.id}`}
// //                 rows={3}
// //                 value={description}
// //                 onChange={(event) => setDescription(event.target.value)}
// //                 className={inputClass}
// //               />
// //             </div>

// //             <div>
// //               <label
// //                 htmlFor={`edit-url-${banner.id}`}
// //                 className="mb-1 block text-sm font-medium text-gray-700"
// //               >
// //                 Target URL
// //               </label>

// //               <input
// //                 id={`edit-url-${banner.id}`}
// //                 value={targetUrl}
// //                 onChange={(event) => setTargetUrl(event.target.value)}
// //                 placeholder="https://example.com"
// //                 className={inputClass}
// //               />
// //             </div>

// //             <label className="flex items-center gap-2 text-sm text-gray-700">
// //               <input
// //                 type="checkbox"
// //                 checked={active}
// //                 onChange={(event) => setActive(event.target.checked)}
// //                 className="h-4 w-4 accent-blue-600"
// //               />
// //               Active
// //             </label>

// //             <div className="flex flex-wrap gap-2">
// //               <button
// //                 type="button"
// //                 onClick={() => void handleUpdateBanner()}
// //                 disabled={saving}
// //                 className={primaryButtonClass}
// //               >
// //                 {saving ? 'Saving...' : 'Save Changes'}
// //               </button>

// //               <button type="button" onClick={resetForm} className={secondaryButtonClass}>
// //                 Cancel
// //               </button>
// //             </div>
// //           </div>
// //         )}
// //       </article>
// //     )
// //   }

// //   const customerBanners = banners.filter((banner) => !isHomeServicesBanner(banner))

// //   const homeServicesBanners = banners.filter(isHomeServicesBanner)

// //   return (
// //     <div className="min-h-full space-y-6 bg-gray-50 p-4 md:p-6">
// //       {/* Page Header */}
// //       <div className="flex flex-wrap items-center justify-between gap-4">
// //         <div>
// //           <h1 className="text-2xl font-semibold text-gray-900">Promotions &amp; Offers</h1>

// //           <p className="mt-1 text-sm text-gray-500">
// //             Manage customer home banners and home service promotional images.
// //           </p>
// //         </div>

// //         <div className="flex flex-wrap gap-2">
// //           <button
// //             type="button"
// //             onClick={() => void loadBanners()}
// //             disabled={loading}
// //             className={secondaryButtonClass}
// //           >
// //             {loading ? 'Refreshing...' : 'Refresh List'}
// //           </button>

// //           <button type="button" onClick={openCreateForm} className={primaryButtonClass}>
// //             Create Banner
// //           </button>
// //         </div>
// //       </div>

// //       {/* Error Message */}
// //       {error && (
// //         <div
// //           role="alert"
// //           className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
// //         >
// //           {error}
// //         </div>
// //       )}

// //       {/* Success Message */}
// //       {message && (
// //         <div
// //           role="status"
// //           className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700"
// //         >
// //           {message}
// //         </div>
// //       )}

// //       {/* Create Banner Form */}
// //       {showCreateForm && (
// //         <section className="space-y-4 rounded-xl border border-blue-200 bg-white p-5 shadow-sm">
// //           <h2 className="text-lg font-semibold text-gray-800">Create New Banner</h2>

// //           <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
// //             <div>
// //               <label
// //                 htmlFor="new-banner-title"
// //                 className="mb-1 block text-sm font-medium text-gray-700"
// //               >
// //                 Banner Title
// //               </label>

// //               <input
// //                 id="new-banner-title"
// //                 value={title}
// //                 onChange={(event) => setTitle(event.target.value)}
// //                 placeholder="Enter banner title"
// //                 className={inputClass}
// //               />
// //             </div>

// //             <div>
// //               <label
// //                 htmlFor="new-banner-placement"
// //                 className="mb-1 block text-sm font-medium text-gray-700"
// //               >
// //                 Banner Section
// //               </label>

// //               <select
// //                 id="new-banner-placement"
// //                 value={placement}
// //                 onChange={(event) => setPlacement(event.target.value as PromotionPlacement)}
// //                 className={inputClass}
// //               >
// //                 <option value="CUSTOMER_HOME">Customer Home Banners</option>
// //                 <option value="HOME_SERVICES">Home Services Made Easy</option>
// //               </select>
// //             </div>

// //             <div className="md:col-span-2">
// //               <label
// //                 htmlFor="new-banner-description"
// //                 className="mb-1 block text-sm font-medium text-gray-700"
// //               >
// //                 Description
// //               </label>

// //               <textarea
// //                 id="new-banner-description"
// //                 rows={3}
// //                 value={description}
// //                 onChange={(event) => setDescription(event.target.value)}
// //                 placeholder="Enter banner description"
// //                 className={inputClass}
// //               />
// //             </div>

// //             <div className="md:col-span-2">
// //               <label
// //                 htmlFor="new-banner-url"
// //                 className="mb-1 block text-sm font-medium text-gray-700"
// //               >
// //                 Target URL
// //               </label>

// //               <input
// //                 id="new-banner-url"
// //                 value={targetUrl}
// //                 onChange={(event) => setTargetUrl(event.target.value)}
// //                 placeholder="https://example.com"
// //                 className={inputClass}
// //               />
// //             </div>
// //           </div>

// //           <div className="flex flex-wrap gap-2">
// //             <button
// //               type="button"
// //               onClick={() => void handleCreateBanner()}
// //               disabled={saving}
// //               className={primaryButtonClass}
// //             >
// //               {saving ? 'Creating...' : 'Create Banner'}
// //             </button>

// //             <button type="button" onClick={resetForm} className={secondaryButtonClass}>
// //               Cancel
// //             </button>
// //           </div>
// //         </section>
// //       )}

// //       {/* Customer Home Banners */}
// //       <section className="space-y-4">
// //         <div>
// //           <h2 className="text-lg font-semibold text-gray-800">Customer Home Banners</h2>

// //           <p className="text-sm text-gray-500">
// //             Create, view, and update promotional banners shown on the customer home screen.
// //           </p>
// //         </div>

// //         {loading ? (
// //           <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
// //             Loading customer banners...
// //           </div>
// //         ) : customerBanners.length > 0 ? (
// //           <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
// //             {customerBanners.map(renderBannerCard)}
// //           </div>
// //         ) : (
// //           <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
// //             <p className="text-sm text-gray-500">No customer home banners found.</p>
// //           </div>
// //         )}
// //       </section>

// //       {/* Home Services Made Easy */}
// //       <section className="space-y-4">
// //         <div>
// //           <h2 className="text-lg font-semibold text-gray-800">Home Services Made Easy</h2>

// //           <p className="text-sm text-gray-500">
// //             Upload, preview, and remove the promotional image for this section.
// //           </p>
// //         </div>

// //         {loading ? (
// //           <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
// //             Loading home services banners...
// //           </div>
// //         ) : homeServicesBanners.length > 0 ? (
// //           <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
// //             {homeServicesBanners.map(renderBannerCard)}
// //           </div>
// //         ) : (
// //           <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
// //             <p className="text-sm text-gray-500">No home services banners found.</p>
// //           </div>
// //         )}
// //       </section>

// //       {/* Image Preview Modal */}
// //       {previewUrl && (
// //         <div
// //           className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
// //           role="dialog"
// //           aria-modal="true"
// //           aria-label="Banner preview"
// //           onClick={closePreview}
// //         >
// //           <div
// //             className="w-full max-w-3xl rounded-xl bg-white p-5 shadow-xl"
// //             onClick={(event) => event.stopPropagation()}
// //           >
// //             <div className="mb-4 flex items-center justify-between gap-3">
// //               <h2 className="text-lg font-semibold text-gray-800">{previewTitle}</h2>

// //               <button type="button" onClick={closePreview} className={secondaryButtonClass}>
// //                 Close
// //               </button>
// //             </div>

// //             <img
// //               src={previewUrl}
// //               alt={previewTitle}
// //               className="max-h-[70vh] w-full rounded-lg object-contain"
// //             />
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   )
// // }

// import { useEffect, useState } from 'react'
// import type { ChangeEvent, FormEvent } from 'react'

// import {
//   createPromotionBanner,
//   fetchPromotionBanners,
//   fetchPromotionBanner,
//   updatePromotionBanner,
//   uploadPromotionBannerImage,
//   removePromotionBannerImage,
//   previewPromotionBannerImage,
// } from '../../services/promotionService'

// import type {
//   PromotionBanner,
//   PromotionPlacement,
// } from '../../types/promotion.types'

// // --------------------------------------------------
// // CONSTANTS
// // --------------------------------------------------

// const MAX_IMAGE_SIZE = 5 * 1024 * 1024

// const ALLOWED_IMAGE_TYPES = [
//   'image/jpeg',
//   'image/png',
//   'image/webp',
// ]

// const primaryButtonClass =
//   'rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50'

// const secondaryButtonClass =
//   'rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-50'

// const inputClass =
//   'w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100'

// // --------------------------------------------------
// // HELPER FUNCTIONS
// // --------------------------------------------------

// function getErrorMessage(error: unknown): string {
//   if (error && typeof error === 'object' && 'response' in error) {
//     const response = (
//       error as {
//         response?: {
//           data?: {
//             message?: string
//             detail?: string
//           }
//         }
//       }
//     ).response

//     return (
//       response?.data?.message ||
//       response?.data?.detail ||
//       'Something went wrong. Please try again.'
//     )
//   }

//   return error instanceof Error
//     ? error.message
//     : 'Something went wrong. Please try again.'
// }

// function isHomeServicesBanner(
//   banner: PromotionBanner,
// ): boolean {
//   const placement = String(
//     banner.placement || '',
//   ).toUpperCase()

//   return [
//     'HOME_SERVICES',
//     'HOME-SERVICES',
//     'HOME_SERVICES_MADE_EASY',
//   ].includes(placement)
// }

// function validateTargetUrl(value: string): boolean {
//   if (!value.trim()) return true

//   try {
//     const url = new URL(value.trim())

//     return (
//       url.protocol === 'http:' ||
//       url.protocol === 'https:'
//     )
//   } catch {
//     return false
//   }
// }

// function getPlacementLabel(
//   placement?: string,
// ): string {
//   if (
//     placement &&
//     placement.toUpperCase().includes('HOME_SERVICES')
//   ) {
//     return 'Home Services Made Easy'
//   }

//   return 'Customer Home Banners'
// }

// // --------------------------------------------------
// // COMPONENT
// // --------------------------------------------------

// export default function Promotions() {
//   // Banner data
//   const [banners, setBanners] = useState<
//     PromotionBanner[]
//   >([])

//   // Loading states
//   const [loading, setLoading] = useState(false)
//   const [saving, setSaving] = useState(false)
//   const [uploadingBannerId, setUploadingBannerId] =
//     useState<string | number | null>(null)

//   // Messages
//   const [error, setError] = useState('')
//   const [message, setMessage] = useState('')

//   // Create and edit form
//   const [showCreateForm, setShowCreateForm] =
//     useState(false)

//   const [editingBannerId, setEditingBannerId] =
//     useState<string | number | null>(null)

//   const [title, setTitle] = useState('')
//   const [description, setDescription] = useState('')
//   const [targetUrl, setTargetUrl] = useState('')

//   const [placement, setPlacement] =
//     useState<PromotionPlacement>('CUSTOMER_HOME')

//   const [active, setActive] = useState(true)

//   // View banner details
//   const [selectedBanner, setSelectedBanner] =
//     useState<PromotionBanner | null>(null)

//   const [detailsLoading, setDetailsLoading] =
//     useState(false)

//   // Image preview
//   const [previewUrl, setPreviewUrl] = useState('')
//   const [previewTitle, setPreviewTitle] = useState('')
//   const [previewLoading, setPreviewLoading] =
//     useState(false)

//   // --------------------------------------------------
//   // LOAD BANNERS
//   // --------------------------------------------------

//   async function loadBanners() {
//     try {
//       setLoading(true)
//       setError('')

//       const result = await fetchPromotionBanners()

//       setBanners(result)
//     } catch (err) {
//       setError(getErrorMessage(err))
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => {
//     void loadBanners()
//   }, [])

//   // Revoke temporary image preview URL
//   useEffect(() => {
//     return () => {
//       if (previewUrl) {
//         URL.revokeObjectURL(previewUrl)
//       }
//     }
//   }, [previewUrl])

//   // --------------------------------------------------
//   // RESET FORM
//   // --------------------------------------------------

//   function resetForm() {
//     setTitle('')
//     setDescription('')
//     setTargetUrl('')
//     setPlacement('CUSTOMER_HOME')
//     setActive(true)

//     setEditingBannerId(null)
//     setShowCreateForm(false)
//   }

//   // --------------------------------------------------
//   // OPEN CREATE FORM
//   // --------------------------------------------------

//   function openCreateForm(
//     selectedPlacement: PromotionPlacement = 'CUSTOMER_HOME',
//   ) {
//     resetForm()

//     setPlacement(selectedPlacement)
//     setShowCreateForm(true)

//     setError('')
//     setMessage('')
//   }

//   // --------------------------------------------------
//   // OPEN EDIT FORM
//   // --------------------------------------------------

//   function openEditForm(banner: PromotionBanner) {
//     setEditingBannerId(banner.id)

//     setTitle(banner.title || '')

//     setDescription(
//       banner.description ||
//       banner.subtitle ||
//       '',
//     )

//     setTargetUrl(banner.targetUrl || '')

//     setActive(banner.active ?? true)

//     setShowCreateForm(false)

//     setError('')
//     setMessage('')
//   }

//   // --------------------------------------------------
//   // CREATE BANNER
//   // --------------------------------------------------

//   async function handleCreateBanner(
//     event?: FormEvent<HTMLFormElement>,
//   ) {
//     event?.preventDefault()

//     if (!title.trim()) {
//       setError('Please enter a banner title.')
//       return
//     }

//     if (!validateTargetUrl(targetUrl)) {
//       setError(
//         'Please enter a valid URL starting with http:// or https://.',
//       )
//       return
//     }

//     try {
//       setSaving(true)
//       setError('')
//       setMessage('')

//       await createPromotionBanner({
//         title: title.trim(),
//         description: description.trim(),
//         targetUrl: targetUrl.trim(),
//         placement,
//       })

//       setMessage(
//         'Banner created successfully. You can now upload its image if it is a Home Services banner.',
//       )

//       resetForm()

//       await loadBanners()
//     } catch (err) {
//       setError(getErrorMessage(err))
//     } finally {
//       setSaving(false)
//     }
//   }

//   // --------------------------------------------------
//   // UPDATE BANNER METADATA
//   // --------------------------------------------------

//   async function handleUpdateBanner(
//     event?: FormEvent<HTMLFormElement>,
//   ) {
//     event?.preventDefault()

//     if (editingBannerId === null) return

//     if (!title.trim()) {
//       setError('Please enter a banner title.')
//       return
//     }

//     if (!validateTargetUrl(targetUrl)) {
//       setError(
//         'Please enter a valid URL starting with http:// or https://.',
//       )
//       return
//     }

//     try {
//       setSaving(true)
//       setError('')
//       setMessage('')

//       await updatePromotionBanner(
//         editingBannerId,
//         {
//           title: title.trim(),
//           description: description.trim(),
//           targetUrl: targetUrl.trim(),
//           active,
//         },
//       )

//       setMessage(
//         'Banner metadata updated successfully.',
//       )

//       resetForm()

//       await loadBanners()
//     } catch (err) {
//       setError(getErrorMessage(err))
//     } finally {
//       setSaving(false)
//     }
//   }

//   // --------------------------------------------------
//   // VIEW BANNER DETAILS
//   // --------------------------------------------------

//   async function handleViewBanner(
//     banner: PromotionBanner,
//   ) {
//     try {
//       setDetailsLoading(true)
//       setError('')
//       setSelectedBanner(null)

//       const result = await fetchPromotionBanner(
//         banner.id,
//       )

//       setSelectedBanner(result)
//     } catch (err) {
//       setError(getErrorMessage(err))
//     } finally {
//       setDetailsLoading(false)
//     }
//   }

//   function closeBannerDetails() {
//     setSelectedBanner(null)
//   }

//   // --------------------------------------------------
//   // UPLOAD HOME SERVICES IMAGE
//   // --------------------------------------------------

//   async function handleImageUpload(
//     bannerId: string | number,
//     event: ChangeEvent<HTMLInputElement>,
//   ) {
//     const input = event.currentTarget
//     const file = input.files?.[0]

//     if (!file) return

//     // Validate image type
//     if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
//       setError(
//         'Only JPG, PNG and WEBP image files are allowed.',
//       )

//       input.value = ''
//       return
//     }

//     // Validate image size
//     if (file.size > MAX_IMAGE_SIZE) {
//       setError(
//         'Image size must not exceed 5 MB.',
//       )

//       input.value = ''
//       return
//     }

//     try {
//       setUploadingBannerId(bannerId)
//       setError('')
//       setMessage('')

//       await uploadPromotionBannerImage(
//         bannerId,
//         file,
//       )

//       setMessage(
//         'Home Services image uploaded successfully.',
//       )

//       await loadBanners()
//     } catch (err) {
//       setError(getErrorMessage(err))
//     } finally {
//       setUploadingBannerId(null)
//       input.value = ''
//     }
//   }

//   // --------------------------------------------------
//   // REMOVE HOME SERVICES IMAGE
//   // --------------------------------------------------

//   async function handleRemoveImage(
//     bannerId: string | number,
//   ) {
//     const confirmed = window.confirm(
//       'Are you sure you want to remove this promotional image?',
//     )

//     if (!confirmed) return

//     try {
//       setSaving(true)
//       setError('')
//       setMessage('')

//       await removePromotionBannerImage(
//         bannerId,
//       )

//       setMessage(
//         'Promotional image removed successfully.',
//       )

//       await loadBanners()
//     } catch (err) {
//       setError(getErrorMessage(err))
//     } finally {
//       setSaving(false)
//     }
//   }

//   // --------------------------------------------------
//   // PREVIEW HOME SERVICES IMAGE
//   // --------------------------------------------------

//   async function handlePreviewImage(
//     banner: PromotionBanner,
//   ) {
//     try {
//       setPreviewLoading(true)
//       setError('')

//       const blob =
//         await previewPromotionBannerImage(
//           banner.id,
//         )

//       const newUrl = URL.createObjectURL(blob)

//       setPreviewUrl(newUrl)
//       setPreviewTitle(
//         banner.title || 'Home Services Image Preview',
//       )
//     } catch (err) {
//       setError(getErrorMessage(err))
//     } finally {
//       setPreviewLoading(false)
//     }
//   }

//   function closePreview() {
//     setPreviewUrl('')
//     setPreviewTitle('')
//   }

//   // --------------------------------------------------
//   // CUSTOMER HOME BANNER CARD
//   // --------------------------------------------------

//   function renderCustomerBannerCard(
//     banner: PromotionBanner,
//   ) {
//     const isEditing =
//       editingBannerId === banner.id

//     return (
//       <article
//         key={banner.id}
//         className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md"
//       >
//         <div className="flex flex-wrap items-start justify-between gap-3">
//           <div>
//             <h3 className="text-base font-semibold text-gray-800">
//               {banner.title || 'Untitled Banner'}
//             </h3>

//             <p className="mt-1 text-sm text-gray-500">
//               {banner.description ||
//                 banner.subtitle ||
//                 'No description available'}
//             </p>

//             <p className="mt-2 text-xs text-gray-400">
//               Banner ID: {banner.id}
//             </p>

//             <p className="mt-1 text-xs text-gray-500">
//               Section: {getPlacementLabel(banner.placement)}
//             </p>

//             {banner.targetUrl && (
//               <p className="mt-1 break-all text-xs text-blue-600">
//                 Target URL: {banner.targetUrl}
//               </p>
//             )}
//           </div>

//           <span
//             className={`rounded-full px-3 py-1 text-xs font-medium ${
//               banner.active
//                 ? 'bg-green-50 text-green-700'
//                 : 'bg-gray-100 text-gray-600'
//             }`}
//           >
//             {banner.active ? 'Active' : 'Inactive'}
//           </span>
//         </div>

//         {banner.imageUrl && (
//           <div className="mt-4 overflow-hidden rounded-lg border border-gray-200">
//             <img
//               src={banner.imageUrl}
//               alt={banner.title || 'Customer banner'}
//               className="h-40 w-full object-cover"
//             />
//           </div>
//         )}

//         <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
//           <button
//             type="button"
//             onClick={() => void handleViewBanner(banner)}
//             disabled={saving || detailsLoading}
//             className={secondaryButtonClass}
//           >
//             View Banner
//           </button>

//           <button
//             type="button"
//             onClick={() => openEditForm(banner)}
//             disabled={saving}
//             className={secondaryButtonClass}
//           >
//             Edit Metadata
//           </button>
//         </div>

//         {isEditing && (
//           <form
//             onSubmit={(event) =>
//               void handleUpdateBanner(event)
//             }
//             className="mt-5 space-y-4 rounded-lg border border-blue-100 bg-blue-50/50 p-4"
//           >
//             <h4 className="font-semibold text-gray-800">
//               Edit Banner Metadata
//             </h4>

//             <div>
//               <label
//                 htmlFor={`edit-title-${banner.id}`}
//                 className="mb-1 block text-sm font-medium text-gray-700"
//               >
//                 Banner Title
//               </label>

//               <input
//                 id={`edit-title-${banner.id}`}
//                 value={title}
//                 onChange={(event) =>
//                   setTitle(event.target.value)
//                 }
//                 className={inputClass}
//                 required
//               />
//             </div>

//             <div>
//               <label
//                 htmlFor={`edit-description-${banner.id}`}
//                 className="mb-1 block text-sm font-medium text-gray-700"
//               >
//                 Description
//               </label>

//               <textarea
//                 id={`edit-description-${banner.id}`}
//                 rows={3}
//                 value={description}
//                 onChange={(event) =>
//                   setDescription(event.target.value)
//                 }
//                 className={inputClass}
//               />
//             </div>

//             <div>
//               <label
//                 htmlFor={`edit-url-${banner.id}`}
//                 className="mb-1 block text-sm font-medium text-gray-700"
//               >
//                 Target URL
//               </label>

//               <input
//                 id={`edit-url-${banner.id}`}
//                 type="url"
//                 value={targetUrl}
//                 onChange={(event) =>
//                   setTargetUrl(event.target.value)
//                 }
//                 placeholder="https://example.com"
//                 className={inputClass}
//               />
//             </div>

//             <label className="flex items-center gap-2 text-sm text-gray-700">
//               <input
//                 type="checkbox"
//                 checked={active}
//                 onChange={(event) =>
//                   setActive(event.target.checked)
//                 }
//                 className="h-4 w-4 accent-blue-600"
//               />
//               Active
//             </label>

//             <div className="flex flex-wrap gap-2">
//               <button
//                 type="submit"
//                 disabled={saving}
//                 className={primaryButtonClass}
//               >
//                 {saving ? 'Saving...' : 'Save Changes'}
//               </button>

//               <button
//                 type="button"
//                 onClick={resetForm}
//                 className={secondaryButtonClass}
//               >
//                 Cancel
//               </button>
//             </div>
//           </form>
//         )}
//       </article>
//     )
//   }

//   // --------------------------------------------------
//   // HOME SERVICES BANNER CARD
//   // --------------------------------------------------

//   function renderHomeServicesCard(
//     banner: PromotionBanner,
//   ) {
//     const isUploading =
//       uploadingBannerId === banner.id

//     return (
//       <article
//         key={banner.id}
//         className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md"
//       >
//         <div className="flex flex-wrap items-start justify-between gap-3">
//           <div>
//             <h3 className="text-base font-semibold text-gray-800">
//               {banner.title || 'Home Services Banner'}
//             </h3>

//             <p className="mt-1 text-sm text-gray-500">
//               {banner.description ||
//                 'Promotional image for Home Services Made Easy.'}
//             </p>

//             <p className="mt-2 text-xs text-gray-400">
//               Banner ID: {banner.id}
//             </p>
//           </div>

//           <span
//             className={`rounded-full px-3 py-1 text-xs font-medium ${
//               banner.imageUrl
//                 ? 'bg-green-50 text-green-700'
//                 : 'bg-amber-50 text-amber-700'
//             }`}
//           >
//             {banner.imageUrl
//               ? 'Image Uploaded'
//               : 'Image Not Uploaded'}
//           </span>
//         </div>

//         {banner.imageUrl ? (
//           <div className="mt-4 overflow-hidden rounded-lg border border-gray-200">
//             <img
//               src={banner.imageUrl}
//               alt={banner.title || 'Home Services banner'}
//               className="h-48 w-full object-cover"
//             />
//           </div>
//         ) : (
//           <div className="mt-4 flex h-40 items-center justify-center rounded-lg border border-dashed border-gray-300 bg-gray-50">
//             <p className="text-sm text-gray-500">
//               No promotional image uploaded yet.
//             </p>
//           </div>
//         )}

//         <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
//           <label
//             className={`${primaryButtonClass} cursor-pointer text-center`}
//           >
//             {isUploading
//               ? 'Uploading...'
//               : banner.imageUrl
//                 ? 'Replace Image'
//                 : 'Upload Image'}

//             <input
//               type="file"
//               accept="image/jpeg,image/png,image/webp"
//               className="hidden"
//               disabled={saving || isUploading}
//               onChange={(event) =>
//                 void handleImageUpload(
//                   banner.id,
//                   event,
//                 )
//               }
//             />
//           </label>

//           <button
//             type="button"
//             onClick={() =>
//               void handleRemoveImage(banner.id)
//             }
//             disabled={
//               saving ||
//               isUploading ||
//               !banner.imageUrl
//             }
//             className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             Remove Image
//           </button>

//           <button
//             type="button"
//             onClick={() =>
//               void handlePreviewImage(banner)
//             }
//             disabled={
//               saving ||
//               isUploading ||
//               !banner.imageUrl ||
//               previewLoading
//             }
//             className={`${secondaryButtonClass} sm:col-span-2`}
//           >
//             {previewLoading
//               ? 'Loading Preview...'
//               : 'Preview Image'}
//           </button>
//         </div>
//       </article>
//     )
//   }

//   // --------------------------------------------------
//   // FILTER BANNERS
//   // --------------------------------------------------

//   const customerBanners = banners.filter(
//     (banner) => !isHomeServicesBanner(banner),
//   )

//   const homeServicesBanners = banners.filter(
//     isHomeServicesBanner,
//   )

//   // --------------------------------------------------
//   // MAIN UI
//   // --------------------------------------------------

//   return (
//     <div className="min-h-full space-y-6 bg-gray-50 p-4 md:p-6">

//       {/* PAGE HEADER */}

//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <div>
//           <h1 className="text-2xl font-semibold text-gray-900">
//             Promotions &amp; Offers
//           </h1>

//           <p className="mt-1 text-sm text-gray-500">
//             Manage customer home banners and home service promotional images.
//           </p>
//         </div>

//         <div className="flex flex-wrap gap-2">
//           <button
//             type="button"
//             onClick={() => void loadBanners()}
//             disabled={loading}
//             className={secondaryButtonClass}
//           >
//             {loading ? 'Refreshing...' : 'Refresh List'}
//           </button>

//           <button
//             type="button"
//             onClick={() =>
//               openCreateForm('CUSTOMER_HOME')
//             }
//             className={primaryButtonClass}
//           >
//             Create Banner
//           </button>
//         </div>
//       </div>

//       {/* ERROR MESSAGE */}

//       {error && (
//         <div
//           role="alert"
//           className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
//         >
//           {error}
//         </div>
//       )}

//       {/* SUCCESS MESSAGE */}

//       {message && (
//         <div
//           role="status"
//           className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700"
//         >
//           {message}
//         </div>
//       )}

//       {/* CREATE BANNER FORM */}

//       {showCreateForm && (
//         <form
//           onSubmit={(event) =>
//             void handleCreateBanner(event)
//           }
//           className="space-y-4 rounded-xl border border-blue-200 bg-white p-5 shadow-sm"
//         >
//           <div className="flex flex-wrap items-center justify-between gap-3">
//             <h2 className="text-lg font-semibold text-gray-800">
//               Create New Banner
//             </h2>

//             <button
//               type="button"
//               onClick={resetForm}
//               className={secondaryButtonClass}
//             >
//               Close
//             </button>
//           </div>

//           <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

//             {/* TITLE */}

//             <div>
//               <label
//                 htmlFor="new-banner-title"
//                 className="mb-1 block text-sm font-medium text-gray-700"
//               >
//                 Banner Title
//               </label>

//               <input
//                 id="new-banner-title"
//                 value={title}
//                 onChange={(event) =>
//                   setTitle(event.target.value)
//                 }
//                 placeholder="Enter banner title"
//                 className={inputClass}
//                 required
//               />
//             </div>

//             {/* PLACEMENT */}

//             <div>
//               <label
//                 htmlFor="new-banner-placement"
//                 className="mb-1 block text-sm font-medium text-gray-700"
//               >
//                 Banner Section
//               </label>

//               <select
//                 id="new-banner-placement"
//                 value={placement}
//                 onChange={(event) =>
//                   setPlacement(
//                     event.target.value as PromotionPlacement,
//                   )
//                 }
//                 className={inputClass}
//               >
//                 <option value="CUSTOMER_HOME">
//                   Customer Home Banners
//                 </option>

//                 <option value="HOME_SERVICES">
//                   Home Services Made Easy
//                 </option>
//               </select>
//             </div>

//             {/* DESCRIPTION */}

//             <div className="md:col-span-2">
//               <label
//                 htmlFor="new-banner-description"
//                 className="mb-1 block text-sm font-medium text-gray-700"
//               >
//                 Description
//               </label>

//               <textarea
//                 id="new-banner-description"
//                 rows={3}
//                 value={description}
//                 onChange={(event) =>
//                   setDescription(event.target.value)
//                 }
//                 placeholder="Enter banner description"
//                 className={inputClass}
//               />
//             </div>

//             {/* TARGET URL */}

//             <div className="md:col-span-2">
//               <label
//                 htmlFor="new-banner-url"
//                 className="mb-1 block text-sm font-medium text-gray-700"
//               >
//                 Target URL
//               </label>

//               <input
//                 id="new-banner-url"
//                 type="url"
//                 value={targetUrl}
//                 onChange={(event) =>
//                   setTargetUrl(event.target.value)
//                 }
//                 placeholder="https://example.com"
//                 className={inputClass}
//               />
//             </div>
//           </div>

//           <div className="flex flex-wrap gap-2">
//             <button
//               type="submit"
//               disabled={saving}
//               className={primaryButtonClass}
//             >
//               {saving ? 'Creating...' : 'Create Banner'}
//             </button>

//             <button
//               type="button"
//               onClick={resetForm}
//               className={secondaryButtonClass}
//             >
//               Cancel
//             </button>
//           </div>
//         </form>
//       )}

//       {/* CUSTOMER HOME BANNERS */}

//       <section className="space-y-4">
//         <div className="flex flex-wrap items-center justify-between gap-3">
//           <div>
//             <h2 className="text-lg font-semibold text-gray-800">
//               Customer Home Banners
//             </h2>

//             <p className="text-sm text-gray-500">
//               Create, view and update promotional banners shown on the customer home screen.
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={() =>
//               openCreateForm('CUSTOMER_HOME')
//             }
//             className={secondaryButtonClass}
//           >
//             + Create Customer Banner
//           </button>
//         </div>

//         {loading ? (
//           <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
//             Loading customer banners...
//           </div>
//         ) : customerBanners.length > 0 ? (
//           <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
//             {customerBanners.map(
//               renderCustomerBannerCard,
//             )}
//           </div>
//         ) : (
//           <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
//             <p className="text-sm text-gray-500">
//               No customer home banners found.
//             </p>

//             <button
//               type="button"
//               onClick={() =>
//                 openCreateForm('CUSTOMER_HOME')
//               }
//               className={`${primaryButtonClass} mt-4`}
//             >
//               Create Customer Banner
//             </button>
//           </div>
//         )}
//       </section>

//       {/* HOME SERVICES MADE EASY */}

//       <section className="space-y-4">
//         <div className="flex flex-wrap items-center justify-between gap-3">
//           <div>
//             <h2 className="text-lg font-semibold text-gray-800">
//               Home Services Made Easy
//             </h2>

//             <p className="text-sm text-gray-500">
//               Upload, preview and remove the promotional image for this section.
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={() =>
//               openCreateForm('HOME_SERVICES')
//             }
//             className={secondaryButtonClass}
//           >
//             + Create Home Services Banner
//           </button>
//         </div>

//         {loading ? (
//           <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
//             Loading Home Services banners...
//           </div>
//         ) : homeServicesBanners.length > 0 ? (
//           <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
//             {homeServicesBanners.map(
//               renderHomeServicesCard,
//             )}
//           </div>
//         ) : (
//           <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
//             <p className="text-sm font-medium text-gray-700">
//               No Home Services banners found.
//             </p>

//             <p className="mt-2 text-sm text-gray-500">
//               First create a Home Services banner. After it is created, you can upload its promotional image.
//             </p>

//             <button
//               type="button"
//               onClick={() =>
//                 openCreateForm('HOME_SERVICES')
//               }
//               className={`${primaryButtonClass} mt-4`}
//             >
//               Create Home Services Banner
//             </button>
//           </div>
//         )}
//       </section>

//       {/* VISIBILITY PER POLICY */}

//       <section className="rounded-xl border border-blue-100 bg-blue-50 p-5">
//         <div className="flex flex-wrap items-start gap-3">
//           <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
//             <span className="text-lg">ⓘ</span>
//           </div>

//           <div className="flex-1">
//             <div className="flex flex-wrap items-center gap-2">
//               <h2 className="text-base font-semibold text-gray-800">
//                 Visibility per Policy
//               </h2>

//               <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
//                 Policy Controlled
//               </span>
//             </div>

//             <p className="mt-2 text-sm leading-6 text-gray-600">
//               Promotional banner visibility is governed by the applicable platform policy.
//               Admins can manage banner metadata and images from this page.
//               Visibility settings should only be changed through an approved backend policy-management operation.
//             </p>

//             <p className="mt-2 text-xs text-gray-500">
//               No independent visibility toggle is available because the documented banner API does not specify one.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* VIEW BANNER DETAILS MODAL */}

//       {(detailsLoading || selectedBanner) && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
//           role="dialog"
//           aria-modal="true"
//           aria-label="Banner details"
//         >
//           <div className="w-full max-w-2xl rounded-xl bg-white p-5 shadow-xl">
//             <div className="mb-5 flex items-center justify-between gap-3">
//               <h2 className="text-lg font-semibold text-gray-800">
//                 Banner Details
//               </h2>

//               <button
//                 type="button"
//                 onClick={closeBannerDetails}
//                 className={secondaryButtonClass}
//               >
//                 Close
//               </button>
//             </div>

//             {detailsLoading ? (
//               <div className="py-10 text-center text-sm text-gray-500">
//                 Loading banner details...
//               </div>
//             ) : selectedBanner ? (
//               <div className="space-y-4">
//                 <div>
//                   <p className="text-xs font-medium text-gray-500">
//                     Banner Title
//                   </p>

//                   <p className="mt-1 font-semibold text-gray-800">
//                     {selectedBanner.title || 'Untitled Banner'}
//                   </p>
//                 </div>

//                 <div>
//                   <p className="text-xs font-medium text-gray-500">
//                     Description
//                   </p>

//                   <p className="mt-1 text-sm text-gray-700">
//                     {selectedBanner.description ||
//                       selectedBanner.subtitle ||
//                       'No description available'}
//                   </p>
//                 </div>

//                 <div>
//                   <p className="text-xs font-medium text-gray-500">
//                     Banner Section
//                   </p>

//                   <p className="mt-1 text-sm text-gray-700">
//                     {getPlacementLabel(
//                       selectedBanner.placement,
//                     )}
//                   </p>
//                 </div>

//                 <div>
//                   <p className="text-xs font-medium text-gray-500">
//                     Target URL
//                   </p>

//                   <p className="mt-1 break-all text-sm text-blue-600">
//                     {selectedBanner.targetUrl || 'Not configured'}
//                   </p>
//                 </div>

//                 <div>
//                   <p className="text-xs font-medium text-gray-500">
//                     Status
//                   </p>

//                   <p className="mt-1 text-sm text-gray-700">
//                     {selectedBanner.active
//                       ? 'Active'
//                       : 'Inactive'}
//                   </p>
//                 </div>

//                 {selectedBanner.imageUrl && (
//                   <div>
//                     <p className="mb-2 text-xs font-medium text-gray-500">
//                       Banner Image
//                     </p>

//                     <img
//                       src={selectedBanner.imageUrl}
//                       alt={selectedBanner.title || 'Banner'}
//                       className="max-h-64 w-full rounded-lg border border-gray-200 object-contain"
//                     />
//                   </div>
//                 )}
//               </div>
//             ) : null}
//           </div>
//         </div>
//       )}

//       {/* HOME SERVICES IMAGE PREVIEW MODAL */}

//       {previewUrl && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
//           role="dialog"
//           aria-modal="true"
//           aria-label="Home Services image preview"
//           onClick={closePreview}
//         >
//           <div
//             className="w-full max-w-4xl rounded-xl bg-white p-5 shadow-xl"
//             onClick={(event) =>
//               event.stopPropagation()
//             }
//           >
//             <div className="mb-4 flex items-center justify-between gap-3">
//               <h2 className="text-lg font-semibold text-gray-800">
//                 {previewTitle}
//               </h2>

//               <button
//                 type="button"
//                 onClick={closePreview}
//                 className={secondaryButtonClass}
//               >
//                 Close
//               </button>
//             </div>

//             <img
//               src={previewUrl}
//               alt={previewTitle}
//               className="max-h-[70vh] w-full rounded-lg object-contain"
//             />
//           </div>
//         </div>
//       )}

//     </div>
//   )
// }

// import { useEffect, useState } from 'react'
// import type { ChangeEvent } from 'react'

// import {
//   createPromotionBanner,
//   fetchPromotionBanners,
//   updatePromotionBanner,
//   uploadPromotionBannerImage,
//   removePromotionBannerImage,
//   previewPromotionBannerImage,
// } from '../../services/promotionService'

// import type { PromotionBanner, PromotionPlacement } from '../../types/promotion.types'

// function getErrorMessage(error: unknown): string {
//   if (error && typeof error === 'object' && 'response' in error) {
//     const response = (
//       error as {
//         response?: {
//           data?: {
//             message?: string
//             detail?: string
//           }
//         }
//       }
//     ).response

//     return (
//       response?.data?.message || response?.data?.detail || 'Something went wrong. Please try again.'
//     )
//   }

//   return error instanceof Error ? error.message : 'Something went wrong. Please try again.'
// }

// function isHomeServicesBanner(banner: PromotionBanner): boolean {
//   const placement = String(banner.placement || '').toUpperCase()

//   return (
//     placement === 'HOME_SERVICES' ||
//     placement === 'HOME-SERVICES' ||
//     placement === 'HOME_SERVICES_MADE_EASY'
//   )
// }

// const primaryButtonClass =
//   'rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50'

// const secondaryButtonClass =
//   'rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-50'

// const inputClass =
//   'w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100'

// export default function Promotions() {
//   const [banners, setBanners] = useState<PromotionBanner[]>([])

//   const [loading, setLoading] = useState(false)
//   const [saving, setSaving] = useState(false)

//   const [error, setError] = useState('')
//   const [message, setMessage] = useState('')

//   const [showCreateForm, setShowCreateForm] = useState(false)
//   const [editingBannerId, setEditingBannerId] = useState<string | number | null>(null)

//   const [title, setTitle] = useState('')
//   const [description, setDescription] = useState('')
//   const [targetUrl, setTargetUrl] = useState('')
//   const [placement, setPlacement] = useState<PromotionPlacement>('CUSTOMER_HOME')
//   const [active, setActive] = useState(true)

//   const [previewUrl, setPreviewUrl] = useState('')
//   const [previewTitle, setPreviewTitle] = useState('')

//   // Load banners from backend
//   async function loadBanners() {
//     try {
//       setLoading(true)
//       setError('')

//       const result = await fetchPromotionBanners()
//       setBanners(result)
//     } catch (err) {
//       setError(getErrorMessage(err))
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => {
//     void loadBanners()
//   }, [])

//   // Clean up preview URL
//   useEffect(() => {
//     return () => {
//       if (previewUrl) {
//         URL.revokeObjectURL(previewUrl)
//       }
//     }
//   }, [previewUrl])

//   // Reset form
//   function resetForm() {
//     setTitle('')
//     setDescription('')
//     setTargetUrl('')
//     setPlacement('CUSTOMER_HOME')
//     setActive(true)
//     setEditingBannerId(null)
//     setShowCreateForm(false)
//   }

//   // Open create form
//   function openCreateForm() {
//     resetForm()
//     setShowCreateForm(true)
//     setError('')
//     setMessage('')
//   }

//   // Open edit form
//   function openEditForm(banner: PromotionBanner) {
//     setEditingBannerId(banner.id)
//     setTitle(banner.title || '')
//     setDescription(banner.description || banner.subtitle || '')
//     setTargetUrl(banner.targetUrl || '')
//     setActive(banner.active ?? true)

//     setShowCreateForm(false)
//     setError('')
//     setMessage('')
//   }

//   // Create banner
//   async function handleCreateBanner() {
//     if (!title.trim()) {
//       setError('Please enter a banner title.')
//       return
//     }

//     try {
//       setSaving(true)
//       setError('')
//       setMessage('')

//       await createPromotionBanner({
//         title: title.trim(),
//         description: description.trim(),
//         targetUrl: targetUrl.trim(),
//         placement,
//       })

//       setMessage('Banner created successfully. You can now upload its image below.')

//       resetForm()
//       await loadBanners()
//     } catch (err) {
//       setError(getErrorMessage(err))
//     } finally {
//       setSaving(false)
//     }
//   }

//   // Update banner
//   async function handleUpdateBanner() {
//     if (editingBannerId === null) return

//     if (!title.trim()) {
//       setError('Please enter a banner title.')
//       return
//     }

//     try {
//       setSaving(true)
//       setError('')
//       setMessage('')

//       await updatePromotionBanner(editingBannerId, {
//         title: title.trim(),
//         description: description.trim(),
//         targetUrl: targetUrl.trim(),
//         active,
//       })

//       setMessage('Banner metadata updated successfully.')

//       resetForm()
//       await loadBanners()
//     } catch (err) {
//       setError(getErrorMessage(err))
//     } finally {
//       setSaving(false)
//     }
//   }

//   // Upload banner image
//   async function handleImageUpload(
//     bannerId: string | number,
//     event: ChangeEvent<HTMLInputElement>,
//   ) {
//     const input = event.currentTarget
//     const file = input.files?.[0]

//     if (!file) return

//     if (!file.type.startsWith('image/')) {
//       setError('Please select a valid image file.')
//       input.value = ''
//       return
//     }

//     try {
//       setSaving(true)
//       setError('')
//       setMessage('')

//       await uploadPromotionBannerImage(bannerId, file)

//       setMessage('Banner image uploaded successfully.')

//       await loadBanners()
//     } catch (err) {
//       setError(getErrorMessage(err))
//     } finally {
//       setSaving(false)
//       input.value = ''
//     }
//   }

//   // Remove banner image
//   async function handleRemoveImage(bannerId: string | number) {
//     const confirmed = window.confirm('Are you sure you want to remove this banner image?')

//     if (!confirmed) return

//     try {
//       setSaving(true)
//       setError('')
//       setMessage('')

//       await removePromotionBannerImage(bannerId)

//       setMessage('Banner image removed successfully.')

//       await loadBanners()
//     } catch (err) {
//       setError(getErrorMessage(err))
//     } finally {
//       setSaving(false)
//     }
//   }

//   // Preview banner image
//   async function handlePreview(banner: PromotionBanner) {
//     try {
//       setError('')

//       const blob = await previewPromotionBannerImage(banner.id)
//       const newUrl = URL.createObjectURL(blob)

//       setPreviewUrl(newUrl)
//       setPreviewTitle(banner.title || 'Banner Preview')
//     } catch (err) {
//       setError(getErrorMessage(err))
//     }
//   }

//   // Close preview
//   function closePreview() {
//     setPreviewUrl('')
//     setPreviewTitle('')
//   }

//   // Render each banner card
//   function renderBannerCard(banner: PromotionBanner) {
//     const isEditing = editingBannerId === banner.id

//     return (
//       <article
//         key={banner.id}
//         className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md"
//       >
//         {/* Banner information */}
//         <div className="flex flex-wrap items-start justify-between gap-3">
//           <div>
//             <h3 className="text-base font-semibold text-gray-800">
//               {banner.title || 'Untitled Banner'}
//             </h3>

//             <p className="mt-1 text-sm text-gray-500">
//               {banner.description || banner.subtitle || 'No description available'}
//             </p>

//             <p className="mt-2 text-xs text-gray-400">Banner ID: {banner.id}</p>
//           </div>

//           <span
//             className={`rounded-full px-3 py-1 text-xs font-medium ${
//               banner.active ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-600'
//             }`}
//           >
//             {banner.active ? 'Active' : 'Inactive'}
//           </span>
//         </div>

//         {/* Existing banner image */}
//         {banner.imageUrl && (
//           <div className="mt-4 overflow-hidden rounded-lg border border-gray-200">
//             <img
//               src={banner.imageUrl}
//               alt={banner.title || 'Promotion banner'}
//               className="h-40 w-full object-cover"
//             />
//           </div>
//         )}

//         {/* Banner actions */}
//         <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
//           <button
//             type="button"
//             onClick={() => void handlePreview(banner)}
//             disabled={saving}
//             className={secondaryButtonClass}
//           >
//             View / Preview Banner
//           </button>

//           <button
//             type="button"
//             onClick={() => openEditForm(banner)}
//             disabled={saving}
//             className={secondaryButtonClass}
//           >
//             Edit Metadata
//           </button>

//           {/* Visible image upload control */}
//           <div className="rounded-lg border border-blue-300 bg-blue-50 p-3">
//             <label
//               htmlFor={`upload-banner-${banner.id}`}
//               className="mb-2 block text-sm font-semibold text-blue-700"
//             >
//               Upload Banner Image
//             </label>

//             <input
//               id={`upload-banner-${banner.id}`}
//               type="file"
//               accept="image/png,image/jpeg,image/jpg,image/webp"
//               disabled={saving}
//               onChange={(event) => void handleImageUpload(banner.id, event)}
//               className="block w-full cursor-pointer text-sm text-gray-700 file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-blue-600 file:px-3 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
//             />
//           </div>

//           <button
//             type="button"
//             onClick={() => void handleRemoveImage(banner.id)}
//             disabled={saving}
//             className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             Remove Image
//           </button>
//         </div>

//         {/* Edit banner form */}
//         {isEditing && (
//           <div className="mt-5 space-y-4 rounded-lg border border-blue-100 bg-blue-50/50 p-4">
//             <h4 className="font-semibold text-gray-800">Edit Banner Metadata</h4>

//             <div>
//               <label
//                 htmlFor={`edit-title-${banner.id}`}
//                 className="mb-1 block text-sm font-medium text-gray-700"
//               >
//                 Banner Title
//               </label>

//               <input
//                 id={`edit-title-${banner.id}`}
//                 value={title}
//                 onChange={(event) => setTitle(event.target.value)}
//                 className={inputClass}
//               />
//             </div>

//             <div>
//               <label
//                 htmlFor={`edit-description-${banner.id}`}
//                 className="mb-1 block text-sm font-medium text-gray-700"
//               >
//                 Description
//               </label>

//               <textarea
//                 id={`edit-description-${banner.id}`}
//                 rows={3}
//                 value={description}
//                 onChange={(event) => setDescription(event.target.value)}
//                 className={inputClass}
//               />
//             </div>

//             <div>
//               <label
//                 htmlFor={`edit-url-${banner.id}`}
//                 className="mb-1 block text-sm font-medium text-gray-700"
//               >
//                 Target URL
//               </label>

//               <input
//                 id={`edit-url-${banner.id}`}
//                 value={targetUrl}
//                 onChange={(event) => setTargetUrl(event.target.value)}
//                 placeholder="https://example.com"
//                 className={inputClass}
//               />
//             </div>

//             <label className="flex items-center gap-2 text-sm text-gray-700">
//               <input
//                 type="checkbox"
//                 checked={active}
//                 onChange={(event) => setActive(event.target.checked)}
//                 className="h-4 w-4 accent-blue-600"
//               />
//               Active
//             </label>

//             <div className="flex flex-wrap gap-2">
//               <button
//                 type="button"
//                 onClick={() => void handleUpdateBanner()}
//                 disabled={saving}
//                 className={primaryButtonClass}
//               >
//                 {saving ? 'Saving...' : 'Save Changes'}
//               </button>

//               <button type="button" onClick={resetForm} className={secondaryButtonClass}>
//                 Cancel
//               </button>
//             </div>
//           </div>
//         )}
//       </article>
//     )
//   }

//   // Separate banners by placement
//   const customerBanners = banners.filter((banner) => !isHomeServicesBanner(banner))

//   const homeServicesBanners = banners.filter(isHomeServicesBanner)

//   return (
//     <div className="min-h-full space-y-6 bg-gray-50 p-4 md:p-6">
//       {/* Page header */}
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <div>
//           <h1 className="text-2xl font-semibold text-gray-900">Promotions &amp; Offers</h1>

//           <p className="mt-1 text-sm text-gray-500">
//             Manage customer home banners and home service promotional images.
//           </p>
//         </div>

//         <div className="flex flex-wrap gap-2">
//           <button
//             type="button"
//             onClick={() => void loadBanners()}
//             disabled={loading || saving}
//             className={secondaryButtonClass}
//           >
//             {loading ? 'Refreshing...' : 'Refresh List'}
//           </button>

//           <button type="button" onClick={openCreateForm} className={primaryButtonClass}>
//             Create Banner
//           </button>
//         </div>
//       </div>

//       {/* Error message */}
//       {error && (
//         <div
//           role="alert"
//           className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
//         >
//           {error}
//         </div>
//       )}

//       {/* Success message */}
//       {message && (
//         <div
//           role="status"
//           className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700"
//         >
//           {message}
//         </div>
//       )}

//       {/* Loading indicator */}
//       {saving && (
//         <div className="rounded-lg border border-blue-100 bg-blue-50 p-3 text-sm text-blue-700">
//           Please wait. Your request is being processed...
//         </div>
//       )}

//       {/* Create banner form */}
//       {showCreateForm && (
//         <section className="space-y-4 rounded-xl border border-blue-200 bg-white p-5 shadow-sm">
//           <h2 className="text-lg font-semibold text-gray-800">Create New Banner</h2>

//           <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
//             <div>
//               <label
//                 htmlFor="new-banner-title"
//                 className="mb-1 block text-sm font-medium text-gray-700"
//               >
//                 Banner Title
//               </label>

//               <input
//                 id="new-banner-title"
//                 value={title}
//                 onChange={(event) => setTitle(event.target.value)}
//                 placeholder="Enter banner title"
//                 className={inputClass}
//               />
//             </div>

//             <div>
//               <label
//                 htmlFor="new-banner-placement"
//                 className="mb-1 block text-sm font-medium text-gray-700"
//               >
//                 Banner Section
//               </label>

//               <select
//                 id="new-banner-placement"
//                 value={placement}
//                 onChange={(event) => setPlacement(event.target.value as PromotionPlacement)}
//                 className={inputClass}
//               >
//                 <option value="CUSTOMER_HOME">Customer Home Banners</option>

//                 <option value="HOME_SERVICES">Home Services Made Easy</option>
//               </select>
//             </div>

//             <div className="md:col-span-2">
//               <label
//                 htmlFor="new-banner-description"
//                 className="mb-1 block text-sm font-medium text-gray-700"
//               >
//                 Description
//               </label>

//               <textarea
//                 id="new-banner-description"
//                 rows={3}
//                 value={description}
//                 onChange={(event) => setDescription(event.target.value)}
//                 placeholder="Enter banner description"
//                 className={inputClass}
//               />
//             </div>

//             <div className="md:col-span-2">
//               <label
//                 htmlFor="new-banner-url"
//                 className="mb-1 block text-sm font-medium text-gray-700"
//               >
//                 Target URL
//               </label>

//               <input
//                 id="new-banner-url"
//                 value={targetUrl}
//                 onChange={(event) => setTargetUrl(event.target.value)}
//                 placeholder="https://example.com"
//                 className={inputClass}
//               />
//             </div>
//           </div>

//           <p className="text-sm text-gray-500">
//             First create the banner. After it is created, its image upload control will appear on
//             the banner card.
//           </p>

//           <div className="flex flex-wrap gap-2">
//             <button
//               type="button"
//               onClick={() => void handleCreateBanner()}
//               disabled={saving}
//               className={primaryButtonClass}
//             >
//               {saving ? 'Creating...' : 'Create Banner'}
//             </button>

//             <button type="button" onClick={resetForm} className={secondaryButtonClass}>
//               Cancel
//             </button>
//           </div>
//         </section>
//       )}

//       {/* Customer home banners */}
//       <section className="space-y-4">
//         <div>
//           <h2 className="text-lg font-semibold text-gray-800">Customer Home Banners</h2>

//           <p className="text-sm text-gray-500">
//             Create, view, update and upload images for customer home banners.
//           </p>
//         </div>

//         {loading ? (
//           <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
//             Loading customer banners...
//           </div>
//         ) : customerBanners.length > 0 ? (
//           <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
//             {customerBanners.map(renderBannerCard)}
//           </div>
//         ) : (
//           <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
//             <p className="text-sm text-gray-500">No customer home banners found.</p>

//             <p className="mt-2 text-xs text-gray-400">
//               Create a banner to see the image upload option.
//             </p>
//           </div>
//         )}
//       </section>

//       {/* Home services banners */}
//       <section className="space-y-4">
//         <div>
//           <h2 className="text-lg font-semibold text-gray-800">Home Services Made Easy</h2>

//           <p className="text-sm text-gray-500">
//             Upload, preview and remove promotional images for this section.
//           </p>
//         </div>

//         {loading ? (
//           <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
//             Loading home services banners...
//           </div>
//         ) : homeServicesBanners.length > 0 ? (
//           <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
//             {homeServicesBanners.map(renderBannerCard)}
//           </div>
//         ) : (
//           <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
//             <p className="text-sm text-gray-500">No home services banners found.</p>
//           </div>
//         )}
//       </section>

//       {/* Image preview modal */}
//       {previewUrl && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
//           role="dialog"
//           aria-modal="true"
//           aria-label="Banner preview"
//           onClick={closePreview}
//         >
//           <div
//             className="w-full max-w-3xl rounded-xl bg-white p-5 shadow-xl"
//             onClick={(event) => event.stopPropagation()}
//           >
//             <div className="mb-4 flex items-center justify-between gap-3">
//               <h2 className="text-lg font-semibold text-gray-800">{previewTitle}</h2>

//               <button type="button" onClick={closePreview} className={secondaryButtonClass}>
//                 Close
//               </button>
//             </div>

//             <img
//               src={previewUrl}
//               alt={previewTitle}
//               className="max-h-[70vh] w-full rounded-lg object-contain"
//             />
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

import { useEffect, useState } from 'react'
import type { ChangeEvent } from 'react'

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
  'rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50'

const secondaryButtonClass =
  'rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-50'

const inputClass =
  'w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100'

export default function Promotions() {
  // Main tab
  const [activeTab, setActiveTab] = useState<PromotionTab>('banners')

  // Banner state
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

  // Clean up preview URL
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl)
      }
    }
  }, [previewUrl])

  // Reset banner form
  function resetForm() {
    setTitle('')
    setDescription('')
    setTargetUrl('')
    setPlacement('CUSTOMER_HOME')
    setActive(true)
    setEditingBannerId(null)
    setShowCreateForm(false)
  }

  // Open create form
  function openCreateForm() {
    resetForm()
    setShowCreateForm(true)
    setError('')
    setMessage('')
  }

  // Open edit form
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

  // Close preview
  function closePreview() {
    setPreviewUrl('')
    setPreviewTitle('')
  }

  // Render banner card
  function renderBannerCard(banner: PromotionBanner) {
    const isEditing = editingBannerId === banner.id

    return (
      <article
        key={banner.id}
        className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md"
      >
        {/* Banner information */}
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

        {/* Existing image */}
        {banner.imageUrl && (
          <div className="mt-4 overflow-hidden rounded-lg border border-gray-200">
            <img
              src={banner.imageUrl}
              alt={banner.title || 'Promotion banner'}
              className="h-40 w-full object-cover"
            />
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

          {/* Image upload */}
          <div className="rounded-lg border border-blue-300 bg-blue-50 p-3">
            <label
              htmlFor={`upload-banner-${banner.id}`}
              className="mb-2 block text-sm font-semibold text-blue-700"
            >
              Upload Banner Image
            </label>

            <input
              id={`upload-banner-${banner.id}`}
              type="file"
              accept="image/png,image/jpeg,image/jpg,image/webp"
              disabled={saving}
              onChange={(event) => void handleImageUpload(banner.id, event)}
              className="block w-full cursor-pointer text-sm text-gray-700 file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-blue-600 file:px-3 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>

          <button
            type="button"
            onClick={() => void handleRemoveImage(banner.id)}
            disabled={saving}
            className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Remove Image
          </button>
        </div>

        {/* Edit form */}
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

  // Separate banners by placement
  const customerBanners = banners.filter((banner) => !isHomeServicesBanner(banner))

  const homeServicesBanners = banners.filter(isHomeServicesBanner)

  return (
    <div className="min-h-full space-y-6 bg-gray-50 p-4 md:p-6">
      {/* Page header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Promotions &amp; Offers</h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage promotional banners and booking offers.
          </p>
        </div>

        {/* Header actions depend on selected tab */}
        {activeTab === 'banners' && (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => void loadBanners()}
              disabled={loading || saving}
              className={secondaryButtonClass}
            >
              {loading ? 'Refreshing...' : 'Refresh List'}
            </button>

            <button type="button" onClick={openCreateForm} className={primaryButtonClass}>
              Create Banner
            </button>
          </div>
        )}
      </div>

      {/* Main tabs */}
      <div className="border-b border-gray-200">
        <div className="flex flex-wrap gap-6">
          <button
            type="button"
            onClick={() => {
              setActiveTab('banners')
              setError('')
              setMessage('')
            }}
            className={`border-b-2 px-2 py-3 text-sm font-semibold transition ${
              activeTab === 'banners'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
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
            className={`border-b-2 px-2 py-3 text-sm font-semibold transition ${
              activeTab === 'offers'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            Booking Offers
          </button>
        </div>
      </div>

      {/* BANNER TAB */}
      {activeTab === 'banners' && (
        <>
          {/* Error message */}
          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {/* Success message */}
          {message && (
            <div
              role="status"
              className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700"
            >
              {message}
            </div>
          )}

          {/* Saving indicator */}
          {saving && (
            <div className="rounded-lg border border-blue-100 bg-blue-50 p-3 text-sm text-blue-700">
              Please wait. Your request is being processed...
            </div>
          )}

          {/* Create banner form */}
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

              <p className="text-sm text-gray-500">
                First create the banner. After it is created, its image upload control will appear
                on the banner card.
              </p>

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

          {/* Customer home banners */}
          <section className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-800">Customer Home Banners</h2>

              <p className="text-sm text-gray-500">
                Create, view, update and upload images for customer home banners.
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

                <p className="mt-2 text-xs text-gray-400">
                  Create a banner to see the image upload option.
                </p>
              </div>
            )}
          </section>

          {/* Home services banners */}
          <section className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-800">Home Services Made Easy</h2>

              <p className="text-sm text-gray-500">
                Upload, preview and remove promotional images for this section.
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

          {/* Image preview modal */}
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
        </>
      )}

      {/* BOOKING OFFERS TAB */}
      {activeTab === 'offers' && <BookingOffers />}
    </div>
  )
}
