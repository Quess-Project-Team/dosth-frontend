// import { useCallback, useEffect, useState } from 'react'
// import type { ChangeEvent } from 'react'
// import {
//   Megaphone,
//   TicketPercent,
//   Plus,
//   RefreshCw,
//   Eye,
//   Pencil,
//   ImagePlus,
//   Trash2,
//   X,
//   Save,
//   Users,
//   LayoutGrid,
//   CheckCircle2,
//   AlertCircle,
//   ShieldCheck,
//   Upload,
//   Link as LinkIcon,
//   Sparkles,
// } from 'lucide-react'

// import BookingOffers from './BookingOffers'

// import {
//   createPromotionBanner,
//   fetchPromotionBanners,
//   updatePromotionBanner,
//   uploadPromotionBannerImage,
//   removePromotionBannerImage,
//   previewPromotionBannerImage,
// } from '../../services/promotionService'

// import type { PromotionBanner, PromotionPlacement } from '../../types/promotion.types'

// type PromotionTab = 'banners' | 'offers'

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
//   'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50'

// const secondaryButtonClass =
//   'inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--primary-color)] hover:bg-[var(--hover-bg)] disabled:cursor-not-allowed disabled:opacity-50'

// const inputClass =
//   'w-full rounded-xl border border-[var(--border-color)] bg-[var(--input-bg)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition-all duration-200 placeholder:text-[var(--text-muted)] focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color)]/10'

// const cardClass =
//   'rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg'

// const sectionTitleClass = 'text-lg font-bold tracking-tight text-[var(--text-primary)]'

// const labelClass = 'mb-1.5 block text-sm font-semibold text-[var(--text-primary)]'

// const iconClass = 'text-[var(--primary-color)]'

// export default function Promotions() {
//   const [activeTab, setActiveTab] = useState<PromotionTab>('banners')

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

//   // Load banners
//   const loadBanners = useCallback(async () => {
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
//   }, [])

//   useEffect(() => {
//     void loadBanners()
//   }, [loadBanners])

//   // Clean up temporary preview URLs
//   useEffect(() => {
//     if (!previewUrl) return

//     return () => {
//       URL.revokeObjectURL(previewUrl)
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

//   function openCreateForm() {
//     resetForm()
//     setShowCreateForm(true)
//     setError('')
//     setMessage('')
//   }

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

//   function closePreview() {
//     setPreviewUrl('')
//     setPreviewTitle('')
//   }

//   // Banner card
//   function renderBannerCard(banner: PromotionBanner) {
//     const isEditing = editingBannerId === banner.id

//     return (
//       <article key={banner.id} className={cardClass}>
//         <div className="flex flex-wrap items-start justify-between gap-3">
//           <div className="flex min-w-0 items-start gap-3">
//             <span
//               className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
//               style={{
//                 backgroundColor: 'var(--primary-soft)',
//                 color: 'var(--primary-color)',
//               }}
//             >
//               <Megaphone size={20} />
//             </span>

//             <div className="min-w-0">
//               <h3 className="break-words text-base font-bold text-[var(--text-primary)]">
//                 {banner.title || 'Untitled Banner'}
//               </h3>

//               <p className="mt-1 break-words text-sm leading-6 text-[var(--text-secondary)]">
//                 {banner.description || banner.subtitle || 'No description available'}
//               </p>

//               <p className="mt-2 text-xs font-medium text-[var(--text-muted)]">
//                 Banner ID: {banner.id}
//               </p>
//             </div>
//           </div>

//           <span
//             className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${
//               banner.active
//                 ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300'
//                 : 'border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
//             }`}
//           >
//             <span
//               className={`h-1.5 w-1.5 rounded-full ${
//                 banner.active ? 'bg-emerald-500' : 'bg-slate-400'
//               }`}
//             />
//             {banner.active ? 'Active' : 'Inactive'}
//           </span>
//         </div>

//         {/* Existing image */}
//         {banner.imageUrl ? (
//           <div className="mt-5 overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--surface-bg)]">
//             <img
//               src={banner.imageUrl}
//               alt={banner.title || 'Promotion banner'}
//               loading="lazy"
//               className="h-44 w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
//             />
//           </div>
//         ) : (
//           <div className="mt-5 flex min-h-32 flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-color)] bg-[var(--surface-bg)] p-5 text-center">
//             <ImagePlus size={26} className="mb-2" style={{ color: 'var(--primary-color)' }} />
//             <p className="text-sm font-semibold text-[var(--text-primary)]">
//               No banner image uploaded
//             </p>
//             <p className="mt-1 text-xs text-[var(--text-muted)]">
//               Upload an image using the control below.
//             </p>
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
//             <Eye size={16} className={iconClass} />
//             View / Preview
//           </button>

//           <button
//             type="button"
//             onClick={() => openEditForm(banner)}
//             disabled={saving}
//             className={secondaryButtonClass}
//           >
//             <Pencil size={16} className={iconClass} />
//             Edit Metadata
//           </button>

//           {/* Image upload */}
//           <div className="rounded-xl border border-[var(--border-color)] bg-[var(--surface-bg)] p-3">
//             <label
//               htmlFor={`upload-banner-${banner.id}`}
//               className="mb-2 flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]"
//             >
//               <Upload size={16} style={{ color: 'var(--primary-color)' }} />
//               Upload Banner Image
//             </label>

//             <input
//               id={`upload-banner-${banner.id}`}
//               type="file"
//               accept="image/png,image/jpeg,image/jpg,image/webp"
//               disabled={saving}
//               onChange={(event) => void handleImageUpload(banner.id, event)}
//               className="block w-full cursor-pointer text-xs text-[var(--text-secondary)] file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white file:transition-colors disabled:cursor-not-allowed disabled:opacity-50"
//               style={
//                 {
//                   '--tw-file-bg': 'var(--primary-color)',
//                 } as React.CSSProperties
//               }
//             />
//           </div>

//           <button
//             type="button"
//             onClick={() => void handleRemoveImage(banner.id)}
//             disabled={saving || !banner.imageUrl}
//             className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-[var(--card-bg)] px-4 py-2 text-sm font-semibold text-red-600 transition-all duration-200 hover:border-red-300 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/30"
//           >
//             <Trash2 size={16} />
//             Remove Image
//           </button>
//         </div>

//         {/* Edit form */}
//         {isEditing && (
//           <div className="mt-5 space-y-4 rounded-xl border border-[var(--border-color)] bg-[var(--surface-bg)] p-4">
//             <div className="flex items-center gap-2 border-b border-[var(--border-color)] pb-3">
//               <span
//                 className="flex h-9 w-9 items-center justify-center rounded-lg"
//                 style={{
//                   backgroundColor: 'var(--primary-soft)',
//                   color: 'var(--primary-color)',
//                 }}
//               >
//                 <Pencil size={17} />
//               </span>

//               <div>
//                 <h4 className="text-sm font-bold text-[var(--text-primary)]">
//                   Edit Banner Metadata
//                 </h4>
//                 <p className="text-xs text-[var(--text-muted)]">Update the banner details below.</p>
//               </div>
//             </div>

//             <div>
//               <label htmlFor={`edit-title-${banner.id}`} className={labelClass}>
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
//               <label htmlFor={`edit-description-${banner.id}`} className={labelClass}>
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
//               <label htmlFor={`edit-url-${banner.id}`} className={labelClass}>
//                 Target URL
//               </label>

//               <div className="relative">
//                 <LinkIcon
//                   size={16}
//                   className="absolute left-3 top-1/2 -translate-y-1/2"
//                   style={{ color: 'var(--primary-color)' }}
//                 />
//                 <input
//                   id={`edit-url-${banner.id}`}
//                   value={targetUrl}
//                   onChange={(event) => setTargetUrl(event.target.value)}
//                   placeholder="https://example.com"
//                   className={`${inputClass} pl-9`}
//                 />
//               </div>
//             </div>

//             <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-3 text-sm font-medium text-[var(--text-primary)]">
//               <input
//                 type="checkbox"
//                 checked={active}
//                 onChange={(event) => setActive(event.target.checked)}
//                 className="h-4 w-4"
//                 style={{ accentColor: 'var(--primary-color)' }}
//               />
//               <span className="flex-1">Active</span>
//               <ShieldCheck size={17} style={{ color: 'var(--primary-color)' }} />
//             </label>

//             <div className="flex flex-wrap gap-2 pt-1">
//               <button
//                 type="button"
//                 onClick={() => void handleUpdateBanner()}
//                 disabled={saving}
//                 className={primaryButtonClass}
//                 style={{ backgroundColor: 'var(--primary-color)' }}
//               >
//                 <Save size={16} />
//                 {saving ? 'Saving...' : 'Save Changes'}
//               </button>

//               <button
//                 type="button"
//                 onClick={resetForm}
//                 disabled={saving}
//                 className={secondaryButtonClass}
//               >
//                 <X size={16} />
//                 Cancel
//               </button>
//             </div>
//           </div>
//         )}
//       </article>
//     )
//   }

//   const customerBanners = banners.filter((banner) => !isHomeServicesBanner(banner))

//   const homeServicesBanners = banners.filter(isHomeServicesBanner)

//   return (
//     <div className="promotions-page relative isolate min-h-full w-full overflow-x-clip bg-[var(--page-bg)] p-4 text-[var(--text-primary)] sm:p-6 lg:p-7">
//       {/* Decorative background - does not interfere with page scrolling */}
//       <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
//         <div className="promotions-orb promotions-orb-one absolute -right-24 -top-24 h-80 w-80 rounded-full blur-3xl" />
//         <div className="promotions-orb promotions-orb-two absolute -left-28 top-[480px] h-72 w-72 rounded-full blur-3xl" />
//         <div className="promotions-orb promotions-orb-three absolute -right-20 top-[1050px] h-64 w-64 rounded-full blur-3xl" />
//       </div>

//       <div className="relative space-y-6">
//         {/* Page header */}
//         <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
//           <div className="flex min-w-0 items-start gap-3">
//             <span
//               className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-sm"
//               style={{
//                 backgroundColor: 'var(--primary-soft)',
//                 color: 'var(--primary-color)',
//               }}
//             >
//               <Megaphone size={23} />
//             </span>

//             <div className="min-w-0">
//               <div className="mb-1 flex flex-wrap items-center gap-2">
//                 <span
//                   className="text-xs font-bold uppercase tracking-[0.16em]"
//                   style={{ color: 'var(--primary-color)' }}
//                 >
//                   Marketing Management
//                 </span>
//                 <span
//                   className="h-1 w-1 rounded-full"
//                   style={{ backgroundColor: 'var(--primary-color)' }}
//                 />
//                 <span className="text-xs font-semibold text-[var(--text-secondary)]">
//                   Promotions
//                 </span>
//               </div>

//               <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
//                 Promotions &amp; Offers
//               </h1>

//               <p className="mt-1 max-w-2xl text-sm leading-6 text-[var(--text-secondary)]">
//                 Manage promotional banners, campaign images, and booking offers.
//               </p>
//             </div>
//           </div>

//           {activeTab === 'banners' && (
//             <div className="flex flex-wrap gap-2 sm:justify-end">
//               <button
//                 type="button"
//                 onClick={() => void loadBanners()}
//                 disabled={loading || saving}
//                 className={secondaryButtonClass}
//               >
//                 <RefreshCw size={16} className={loading ? 'animate-spin' : iconClass} />
//                 {loading ? 'Refreshing...' : 'Refresh List'}
//               </button>

//               <button
//                 type="button"
//                 onClick={openCreateForm}
//                 disabled={saving}
//                 className={primaryButtonClass}
//                 style={{ backgroundColor: 'var(--primary-color)' }}
//               >
//                 <Plus size={17} />
//                 Create Banner
//               </button>
//             </div>
//           )}
//         </header>

//         {/* Overview cards */}
//         <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
//           <div className={`${cardClass} p-4`}>
//             <div className="flex items-center justify-between">
//               <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
//                 Total Banners
//               </span>
//               <span
//                 className="flex h-9 w-9 items-center justify-center rounded-xl"
//                 style={{
//                   backgroundColor: 'var(--primary-soft)',
//                   color: 'var(--primary-color)',
//                 }}
//               >
//                 <LayoutGrid size={18} />
//               </span>
//             </div>
//             <p className="mt-3 text-2xl font-bold text-[var(--text-primary)]">{banners.length}</p>
//             <p className="mt-1 text-xs text-[var(--text-muted)]">All promotional banners</p>
//           </div>

//           <div className={`${cardClass} p-4`}>
//             <div className="flex items-center justify-between">
//               <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
//                 Active Banners
//               </span>
//               <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300">
//                 <CheckCircle2 size={18} />
//               </span>
//             </div>
//             <p className="mt-3 text-2xl font-bold text-[var(--text-primary)]">
//               {banners.filter((banner) => banner.active).length}
//             </p>
//             <p className="mt-1 text-xs text-[var(--text-muted)]">Currently marked active</p>
//           </div>

//           <div className={`${cardClass} p-4`}>
//             <div className="flex items-center justify-between">
//               <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
//                 Home Services
//               </span>
//               <span
//                 className="flex h-9 w-9 items-center justify-center rounded-xl"
//                 style={{
//                   backgroundColor: 'var(--primary-soft)',
//                   color: 'var(--primary-color)',
//                 }}
//               >
//                 <Sparkles size={18} />
//               </span>
//             </div>
//             <p className="mt-3 text-2xl font-bold text-[var(--text-primary)]">
//               {homeServicesBanners.length}
//             </p>
//             <p className="mt-1 text-xs text-[var(--text-muted)]">Home services banners</p>
//           </div>
//         </div>

//         {/* Main tabs */}
//         <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-2 shadow-sm">
//           <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
//             <button
//               type="button"
//               onClick={() => {
//                 setActiveTab('banners')
//                 setError('')
//                 setMessage('')
//               }}
//               aria-pressed={activeTab === 'banners'}
//               className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-all duration-200 ${
//                 activeTab === 'banners'
//                   ? 'text-white shadow-md'
//                   : 'text-[var(--text-secondary)] hover:bg-[var(--hover-bg)]'
//               }`}
//               style={
//                 activeTab === 'banners' ? { backgroundColor: 'var(--primary-color)' } : undefined
//               }
//             >
//               <Megaphone size={17} />
//               Promotional Banners
//             </button>

//             <button
//               type="button"
//               onClick={() => {
//                 setActiveTab('offers')
//                 setError('')
//                 setMessage('')
//                 setShowCreateForm(false)
//                 setEditingBannerId(null)
//               }}
//               aria-pressed={activeTab === 'offers'}
//               className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-all duration-200 ${
//                 activeTab === 'offers'
//                   ? 'text-white shadow-md'
//                   : 'text-[var(--text-secondary)] hover:bg-[var(--hover-bg)]'
//               }`}
//               style={
//                 activeTab === 'offers' ? { backgroundColor: 'var(--primary-color)' } : undefined
//               }
//             >
//               <TicketPercent size={17} />
//               Booking Offers
//             </button>
//           </div>
//         </div>

//         {/* Banner tab */}
//         {activeTab === 'banners' && (
//           <>
//             {error && (
//               <div
//                 role="alert"
//                 className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200"
//               >
//                 <AlertCircle size={19} className="mt-0.5 shrink-0" />
//                 <span>{error}</span>
//               </div>
//             )}

//             {message && (
//               <div
//                 role="status"
//                 className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200"
//               >
//                 <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
//                 <span>{message}</span>
//               </div>
//             )}

//             {saving && (
//               <div className="flex items-center gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-3 text-sm font-medium text-[var(--text-secondary)]">
//                 <RefreshCw
//                   size={17}
//                   className="animate-spin"
//                   style={{ color: 'var(--primary-color)' }}
//                 />
//                 Please wait. Your request is being processed...
//               </div>
//             )}

//             {/* Create banner form */}
//             {showCreateForm && (
//               <section className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] shadow-sm">
//                 <div
//                   className="flex items-center gap-3 border-b border-[var(--border-color)] px-5 py-4 sm:px-6"
//                   style={{ backgroundColor: 'var(--primary-soft)' }}
//                 >
//                   <span
//                     className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--card-bg)]"
//                     style={{ color: 'var(--primary-color)' }}
//                   >
//                     <Plus size={20} />
//                   </span>
//                   <div>
//                     <h2 className="text-base font-bold text-[var(--text-primary)]">
//                       Create New Banner
//                     </h2>
//                     <p className="text-xs text-[var(--text-secondary)]">
//                       Add a new promotional banner to your application.
//                     </p>
//                   </div>
//                 </div>

//                 <div className="space-y-5 p-5 sm:p-6">
//                   <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
//                     <div>
//                       <label htmlFor="new-banner-title" className={labelClass}>
//                         Banner Title
//                       </label>
//                       <input
//                         id="new-banner-title"
//                         value={title}
//                         onChange={(event) => setTitle(event.target.value)}
//                         placeholder="Enter banner title"
//                         className={inputClass}
//                       />
//                     </div>

//                     <div>
//                       <label htmlFor="new-banner-placement" className={labelClass}>
//                         Banner Section
//                       </label>
//                       <select
//                         id="new-banner-placement"
//                         value={placement}
//                         onChange={(event) => setPlacement(event.target.value as PromotionPlacement)}
//                         className={inputClass}
//                       >
//                         <option value="CUSTOMER_HOME">Customer Home Banners</option>
//                         <option value="HOME_SERVICES">Home Services Made Easy</option>
//                       </select>
//                     </div>

//                     <div className="md:col-span-2">
//                       <label htmlFor="new-banner-description" className={labelClass}>
//                         Description
//                       </label>
//                       <textarea
//                         id="new-banner-description"
//                         rows={3}
//                         value={description}
//                         onChange={(event) => setDescription(event.target.value)}
//                         placeholder="Enter banner description"
//                         className={inputClass}
//                       />
//                     </div>

//                     <div className="md:col-span-2">
//                       <label htmlFor="new-banner-url" className={labelClass}>
//                         Target URL
//                       </label>
//                       <div className="relative">
//                         <LinkIcon
//                           size={16}
//                           className="absolute left-3 top-1/2 -translate-y-1/2"
//                           style={{ color: 'var(--primary-color)' }}
//                         />
//                         <input
//                           id="new-banner-url"
//                           value={targetUrl}
//                           onChange={(event) => setTargetUrl(event.target.value)}
//                           placeholder="https://example.com"
//                           className={`${inputClass} pl-9`}
//                         />
//                       </div>
//                     </div>
//                   </div>

//                   <div className="flex items-start gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--surface-bg)] p-4">
//                     <ImagePlus
//                       size={19}
//                       className="mt-0.5 shrink-0"
//                       style={{ color: 'var(--primary-color)' }}
//                     />
//                     <p className="text-xs leading-5 text-[var(--text-secondary)]">
//                       First create the banner. After it is created, its image upload control will
//                       appear on the banner card.
//                     </p>
//                   </div>

//                   <div className="flex flex-wrap gap-3 border-t border-[var(--border-color)] pt-5">
//                     <button
//                       type="button"
//                       onClick={() => void handleCreateBanner()}
//                       disabled={saving}
//                       className={primaryButtonClass}
//                       style={{ backgroundColor: 'var(--primary-color)' }}
//                     >
//                       <Plus size={17} />
//                       {saving ? 'Creating...' : 'Create Banner'}
//                     </button>

//                     <button
//                       type="button"
//                       onClick={resetForm}
//                       disabled={saving}
//                       className={secondaryButtonClass}
//                     >
//                       <X size={17} />
//                       Cancel
//                     </button>
//                   </div>
//                 </div>
//               </section>
//             )}

//             {/* Customer home banners */}
//             <section className="space-y-4">
//               <div className="flex flex-wrap items-center justify-between gap-3">
//                 <div>
//                   <div className="flex items-center gap-2">
//                     <Users size={19} className={iconClass} />
//                     <h2 className={sectionTitleClass}>Customer Home Banners</h2>
//                   </div>
//                   <p className="mt-1 text-sm text-[var(--text-secondary)]">
//                     Manage promotional content displayed on the customer home screen.
//                   </p>
//                 </div>

//                 <span className="rounded-full border border-[var(--border-color)] bg-[var(--surface-bg)] px-3 py-1 text-xs font-bold text-[var(--text-secondary)]">
//                   {customerBanners.length} Banners
//                 </span>
//               </div>

//               {loading ? (
//                 <div className="flex items-center justify-center gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-10 text-sm font-medium text-[var(--text-secondary)]">
//                   <RefreshCw
//                     size={18}
//                     className="animate-spin"
//                     style={{ color: 'var(--primary-color)' }}
//                   />
//                   Loading customer banners...
//                 </div>
//               ) : customerBanners.length > 0 ? (
//                 <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
//                   {customerBanners.map(renderBannerCard)}
//                 </div>
//               ) : (
//                 <div className="rounded-2xl border border-dashed border-[var(--border-color)] bg-[var(--card-bg)] px-5 py-12 text-center">
//                   <span
//                     className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl"
//                     style={{
//                       backgroundColor: 'var(--primary-soft)',
//                       color: 'var(--primary-color)',
//                     }}
//                   >
//                     <Megaphone size={26} />
//                   </span>
//                   <h3 className="mt-4 text-base font-bold text-[var(--text-primary)]">
//                     No Customer Banners Found
//                   </h3>
//                   <p className="mx-auto mt-2 max-w-sm text-sm text-[var(--text-secondary)]">
//                     Create your first customer home banner to start managing promotional content.
//                   </p>
//                   <button
//                     type="button"
//                     onClick={openCreateForm}
//                     className={`${primaryButtonClass} mt-5`}
//                     style={{ backgroundColor: 'var(--primary-color)' }}
//                   >
//                     <Plus size={16} />
//                     Create Banner
//                   </button>
//                 </div>
//               )}
//             </section>

//             {/* Home services banners */}
//             <section className="space-y-4">
//               <div className="flex flex-wrap items-center justify-between gap-3">
//                 <div>
//                   <div className="flex items-center gap-2">
//                     <Sparkles size={19} style={{ color: 'var(--primary-color)' }} />
//                     <h2 className={sectionTitleClass}>Home Services Made Easy</h2>
//                   </div>
//                   <p className="mt-1 text-sm text-[var(--text-secondary)]">
//                     Manage promotional images for the home services section.
//                   </p>
//                 </div>

//                 <span className="rounded-full border border-[var(--border-color)] bg-[var(--surface-bg)] px-3 py-1 text-xs font-bold text-[var(--text-secondary)]">
//                   {homeServicesBanners.length} Banners
//                 </span>
//               </div>

//               {loading ? (
//                 <div className="flex items-center justify-center gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-10 text-sm font-medium text-[var(--text-secondary)]">
//                   <RefreshCw
//                     size={18}
//                     className="animate-spin"
//                     style={{ color: 'var(--primary-color)' }}
//                   />
//                   Loading home services banners...
//                 </div>
//               ) : homeServicesBanners.length > 0 ? (
//                 <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
//                   {homeServicesBanners.map(renderBannerCard)}
//                 </div>
//               ) : (
//                 <div className="rounded-2xl border border-dashed border-[var(--border-color)] bg-[var(--card-bg)] px-5 py-12 text-center">
//                   <span
//                     className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl"
//                     style={{
//                       backgroundColor: 'var(--primary-soft)',
//                       color: 'var(--primary-color)',
//                     }}
//                   >
//                     <Sparkles size={26} />
//                   </span>
//                   <h3 className="mt-4 text-base font-bold text-[var(--text-primary)]">
//                     No Home Services Banners Found
//                   </h3>
//                   <p className="mx-auto mt-2 max-w-sm text-sm text-[var(--text-secondary)]">
//                     There are currently no banners assigned to this section.
//                   </p>
//                 </div>
//               )}
//             </section>

//             {/* Image preview modal */}
//             {previewUrl && (
//               <div
//                 className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/75 p-4 backdrop-blur-sm"
//                 role="dialog"
//                 aria-modal="true"
//                 aria-label="Banner preview"
//                 onClick={closePreview}
//               >
//                 <div
//                   className="my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] shadow-2xl"
//                   onClick={(event) => event.stopPropagation()}
//                 >
//                   <div className="h-1.5" style={{ backgroundColor: 'var(--primary-color)' }} />

//                   <div className="flex items-center justify-between gap-3 border-b border-[var(--border-color)] bg-[var(--surface-bg)] px-5 py-4">
//                     <div className="flex min-w-0 items-center gap-3">
//                       <span
//                         className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
//                         style={{
//                           backgroundColor: 'var(--primary-soft)',
//                           color: 'var(--primary-color)',
//                         }}
//                       >
//                         <Eye size={18} />
//                       </span>
//                       <div className="min-w-0">
//                         <h2 className="break-words text-base font-bold text-[var(--text-primary)]">
//                           {previewTitle}
//                         </h2>
//                         <p className="text-xs text-[var(--text-secondary)]">
//                           Promotional banner preview
//                         </p>
//                       </div>
//                     </div>

//                     <button
//                       type="button"
//                       onClick={closePreview}
//                       aria-label="Close preview"
//                       className="rounded-lg p-2 text-[var(--text-secondary)] transition-colors hover:bg-[var(--hover-bg)]"
//                     >
//                       <X size={20} />
//                     </button>
//                   </div>

//                   <div className="bg-[var(--surface-bg)] p-4 sm:p-6">
//                     <img
//                       src={previewUrl}
//                       alt={previewTitle}
//                       className="max-h-[70vh] w-full rounded-xl object-contain"
//                     />
//                   </div>

//                   <div className="flex justify-end border-t border-[var(--border-color)] bg-[var(--card-bg)] px-5 py-4">
//                     <button type="button" onClick={closePreview} className={secondaryButtonClass}>
//                       <X size={16} />
//                       Close Preview
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </>
//         )}

//         {/* Booking offers tab */}
//         {activeTab === 'offers' && <BookingOffers />}
//       </div>

//       <style>{`
//         .promotions-page {
//           --promo-primary: var(--primary-color, #d9468f);
//           --promo-soft: var(--primary-soft, rgba(217, 70, 143, 0.09));
//           --promo-border: var(--border-color, #e5e7eb);
//           --promo-card: var(--card-bg, #ffffff);
//           --promo-muted: var(--text-muted, #64748b);
//         }

//         .promotions-orb {
//           opacity: 0.65;
//           filter: blur(65px);
//           animation: promotions-float 12s ease-in-out infinite alternate;
//         }

//         .promotions-orb-one {
//           background: var(--promo-soft);
//         }

//         .promotions-orb-two {
//           background: rgba(244, 170, 91, 0.09);
//           animation-delay: -4s;
//         }

//         .promotions-orb-three {
//           background: rgba(120, 100, 220, 0.07);
//           animation-delay: -7s;
//         }

//         @keyframes promotions-float {
//           0% {
//             transform: translate3d(0, 0, 0) scale(1);
//           }
//           50% {
//             transform: translate3d(-18px, 16px, 0) scale(1.06);
//           }
//           100% {
//             transform: translate3d(14px, -12px, 0) scale(0.96);
//           }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .promotions-orb {
//             animation: none;
//           }

//           .promotions-page *,
//           .promotions-page *::before,
//           .promotions-page *::after {
//             scroll-behavior: auto !important;
//             transition-duration: 0.01ms !important;
//           }
//         }
//       `}</style>
//     </div>
//   )
// }


import { useCallback, useEffect, useState } from 'react'
import type { ChangeEvent, ReactNode } from 'react'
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
  LayoutGrid,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Upload,
  Sparkles,
  CalendarDays,
  Layers3,
  FileJson,
} from 'lucide-react'

import BookingOffers from './BookingOffers'
import { API_BASE_URL } from '../../api/apiBaseUrl'
import axiosClient from '../../api/axiosClient'
import { ENDPOINTS } from '../../api/endpoints'

import {
  createPromotionBanner,
  fetchPromotionBanners,
  updatePromotionBanner,
  uploadPromotionBannerImage,
  removePromotionBannerImage,
  previewPromotionBannerImage,
} from '../../services/promotionService'

import type {
  PromotionBanner,
  PromotionPlacement,
  PromotionAction,
  PromotionActionType,
} from '../../types/promotion.types'

type PromotionTab = 'banners' | 'offers'

const PLACEMENTS: {
  value: PromotionPlacement
  label: string
}[] = [
  {
    value: 'CUSTOMER_HOME',
    label: 'Customer Home',
  },
  {
    value: 'SERVICE_DETAILS',
    label: 'Service Details',
  },
  {
    value: 'BOOKING',
    label: 'Booking',
  },
]

const ACTION_TYPES: PromotionActionType[] = [
  'NONE',
  'CATEGORY',
  'SERVICE',
  'OFFER',
]

const primaryButtonClass =
  'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50'

const secondaryButtonClass =
  'inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-all duration-200 hover:border-[var(--primary-color)] hover:bg-[var(--hover-bg)] disabled:cursor-not-allowed disabled:opacity-50'

const inputClass =
  'w-full rounded-xl border border-[var(--border-color)] bg-[var(--input-bg)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition-all placeholder:text-[var(--text-muted)] focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color)]/10'

const cardClass =
  'rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-5 shadow-sm transition-all duration-200 hover:shadow-md'

const labelClass =
  'mb-1.5 block text-sm font-semibold text-[var(--text-primary)]'

const sectionTitleClass =
  'text-lg font-bold tracking-tight text-[var(--text-primary)]'

const iconClass = 'text-[var(--primary-color)]'

function getErrorMessage(error: unknown): string {
  if (error && typeof error === 'object' && 'response' in error) {
    const response = (
      error as {
        response?: {
          status?: number
          data?: {
            message?: string
            detail?: string
          }
        }
      }
    ).response

    if (response?.status === 409) {
      return (
        response.data?.message ||
        response.data?.detail ||
        'This banner was modified by another admin. Please refresh the list and try again.'
      )
    }

    return (
      response?.data?.message ||
      response?.data?.detail ||
      'Something went wrong. Please try again.'
    )
  }

  return error instanceof Error
    ? error.message
    : 'Something went wrong. Please try again.'
}

function resolveBannerImageUrl(rawUrl?: string | null): string {
  const trimmed = rawUrl?.trim()
  if (!trimmed) return ''

  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('blob:') ||
    trimmed.startsWith('data:')
  ) {
    return trimmed
  }

  const base = API_BASE_URL.replace(/\/+$/, '')
  const path = trimmed.startsWith('/') ? trimmed : `/${trimmed}`

  if (base.endsWith('/api/v1') && path.startsWith('/api/v1/')) {
    return `${base}${path.slice('/api/v1'.length)}`
  }

  return `${base}${path}`
}

function toDateTimeLocal(value?: string | null): string {
  if (!value) return ''

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''

  const offset = date.getTimezoneOffset() * 60_000
  return new Date(date.getTime() - offset).toISOString().slice(0, 16)
}

function toIsoDate(value: string): string | null {
  if (!value) return null

  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : date.toISOString()
}

function extractCategories(value: unknown): Array<{ id: string; name: string }> {
  let items: unknown[] = []

  if (Array.isArray(value)) {
    items = value
  } else if (value && typeof value === 'object') {
    const obj = value as Record<string, unknown>
    for (const key of ['data', 'items', 'content', 'categories', 'results']) {
      if (Array.isArray(obj[key])) {
        items = obj[key] as unknown[]
        break
      }
      if (obj[key] && typeof obj[key] === 'object') {
        const nested = extractCategories(obj[key])
        if (nested.length > 0) return nested
      }
    }
  }

  return items
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item) => ({
      id: String(item.id ?? item.categoryId ?? ''),
      name: String(item.name ?? item.categoryName ?? item.label ?? ''),
    }))
    .filter((item) => item.id && item.name)
}

function getBannerVersion(banner: PromotionBanner): number | null {
  if (
    typeof banner.expectedVersion === 'number' &&
    Number.isFinite(banner.expectedVersion)
  ) {
    return banner.expectedVersion
  }

  if (
    typeof banner.version === 'number' &&
    Number.isFinite(banner.version)
  ) {
    return banner.version
  }

  return null
}

function getBannerAction(banner: PromotionBanner): PromotionAction {
  const action = banner.action

  if (
    action &&
    typeof action === 'object' &&
    typeof action.type === 'string' &&
    ACTION_TYPES.includes(action.type as PromotionActionType)
  ) {
    return action
  }

  return { type: 'NONE' }
}

function getPlacementLabel(placement?: string): string {
  return (
    PLACEMENTS.find((item) => item.value === placement)?.label ||
    placement ||
    'Unspecified'
  )
}

function parseActionJson(
  actionType: PromotionActionType,
  json: string,
): PromotionAction {
  let parsed: unknown

  try {
    parsed = JSON.parse(json)
  } catch {
    throw new Error('Please enter a valid JSON action object.')
  }

  if (
    !parsed ||
    typeof parsed !== 'object' ||
    Array.isArray(parsed)
  ) {
    throw new Error('The action must be a JSON object.')
  }

  const action = parsed as Record<string, unknown>

  if (action.type !== actionType) {
    throw new Error(
      `The action JSON must contain "type": "${actionType}".`,
    )
  }

  return action as PromotionAction
}

export default function Promotions() {
  const [activeTab, setActiveTab] =
    useState<PromotionTab>('banners')

  const [banners, setBanners] =
    useState<PromotionBanner[]>([])

  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const [showCreateForm, setShowCreateForm] = useState(false)

  const [editingBannerId, setEditingBannerId] =
    useState<string | number | null>(null)

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const [placement, setPlacement] =
    useState<PromotionPlacement>('CUSTOMER_HOME')

  const [actionType, setActionType] =
    useState<PromotionActionType>('NONE')

  const [actionJson, setActionJson] = useState(
    '{\n  "type": "NONE"\n}',
  )

  const [active, setActive] = useState(true)
  const [displayOrder, setDisplayOrder] = useState('0')
  const [startsAt, setStartsAt] = useState('')
  const [endsAt, setEndsAt] = useState('')
  const [imageAltText, setImageAltText] = useState('')
  const [actionTargetId, setActionTargetId] = useState('')
  const [categories, setCategories] = useState<Array<{ id: string; name: string }>>([])
  const [failedImageIds, setFailedImageIds] = useState<Record<string, boolean>>({})

  const [editingVersion, setEditingVersion] =
    useState<number | null>(null)

  const [previewUrl, setPreviewUrl] = useState('')
  const [previewTitle, setPreviewTitle] = useState('')

  const loadBanners = useCallback(async () => {
    try {
      setLoading(true)
      setError('')

      const result = await fetchPromotionBanners()

      setBanners(Array.isArray(result) ? result : [])
      setFailedImageIds({})
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadBanners()
  }, [loadBanners])

  useEffect(() => {
    let mounted = true

    async function loadCategories() {
      try {
        const response = await axiosClient.get(ENDPOINTS.categories.list)
        if (!mounted) return
        setCategories(extractCategories(response))
      } catch {
        // Categories are optional helpers for banner action targeting.
      }
    }

    void loadCategories()
    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    if (!previewUrl) return

    return () => {
      URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  function resetForm() {
    setTitle('')
    setDescription('')
    setPlacement('CUSTOMER_HOME')
    setActionType('NONE')
    setActionTargetId('')
    setActionJson('{\n  "type": "NONE"\n}')
    setActive(true)
    setDisplayOrder('0')
    setStartsAt('')
    setEndsAt('')
    setImageAltText('')
    setEditingBannerId(null)
    setEditingVersion(null)
    setShowCreateForm(false)
  }

  function openCreateForm() {
    resetForm()
    setShowCreateForm(true)
    setError('')
    setMessage('')
  }

  function openEditForm(banner: PromotionBanner) {
    const action = getBannerAction(banner)

    setEditingBannerId(banner.id)
    setEditingVersion(getBannerVersion(banner))

    setTitle(banner.title || '')
    setDescription(banner.description || banner.subtitle || '')

    setPlacement(
      PLACEMENTS.some((item) => item.value === banner.placement)
        ? banner.placement
        : 'CUSTOMER_HOME',
    )

    setActionType(action.type)
    const inferredTarget =
      action.categoryId ??
      action.serviceId ??
      action.taskId ??
      action.offerId ??
      action.targetId ??
      ''
    setActionTargetId(String(inferredTarget ?? ''))
    setActionJson(JSON.stringify(action, null, 2))
    setActive(banner.active ?? true)
    setDisplayOrder(
      typeof banner.displayOrder === 'number'
        ? String(banner.displayOrder)
        : '0',
    )
    setStartsAt(toDateTimeLocal(banner.startsAt))
    setEndsAt(toDateTimeLocal(banner.endsAt))
    setImageAltText(banner.imageAltText || '')

    setShowCreateForm(false)
    setError('')
    setMessage('')
  }

  function getActionTargetKey(type: PromotionActionType): string | null {
    if (type === 'CATEGORY') return 'categoryId'
    if (type === 'SERVICE') return 'serviceId'
    if (type === 'OFFER') return 'offerId'
    return null
  }

  function handleActionTypeChange(value: PromotionActionType) {
    setActionType(value)
    setActionTargetId('')
    setActionJson(
      JSON.stringify(
        { type: value },
        null,
        2,
      ),
    )
  }

  function handleActionTargetChange(value: string) {
    setActionTargetId(value)

    const targetKey = getActionTargetKey(actionType)
    if (!targetKey) return

    let current: Record<string, unknown> = { type: actionType }
    try {
      const parsed: unknown = JSON.parse(actionJson)
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        current = { ...(parsed as Record<string, unknown>), type: actionType }
      }
    } catch {
      current = { type: actionType }
    }

    const trimmed = value.trim()
    if (trimmed) {
      current[targetKey] = trimmed
    } else {
      delete current[targetKey]
    }

    setActionJson(JSON.stringify(current, null, 2))
  }

  function validateForm(): PromotionAction | null {
    if (!title.trim()) {
      setError('Please enter a banner title.')
      return null
    }

    if (!description.trim()) {
      setError('Please enter a banner description.')
      return null
    }

    if (displayOrder.trim() !== '') {
      const parsedOrder = Number(displayOrder)
      if (!Number.isSafeInteger(parsedOrder) || parsedOrder < 0) {
        setError('Display order must be a non-negative whole number.')
        return null
      }
    }

    if (startsAt && endsAt) {
      const startTime = new Date(startsAt).getTime()
      const endTime = new Date(endsAt).getTime()
      if (Number.isNaN(startTime) || Number.isNaN(endTime)) {
        setError('Please enter valid schedule dates.')
        return null
      }
      if (endTime <= startTime) {
        setError('End date must be later than start date.')
        return null
      }
    }

    try {
      return parseActionJson(actionType, actionJson)
    } catch (err) {
      setError(getErrorMessage(err))
      return null
    }
  }

  async function handleCreateBanner() {
    const action = validateForm()

    if (!action) return

    try {
      setSaving(true)
      setError('')
      setMessage('')

      await createPromotionBanner({
        title: title.trim(),
        description: description.trim(),
        placement,
        action,
        ...(displayOrder.trim() !== ''
          ? { displayOrder: Number(displayOrder) }
          : {}),
        ...(startsAt ? { startsAt: toIsoDate(startsAt) } : {}),
        ...(endsAt ? { endsAt: toIsoDate(endsAt) } : {}),
        ...(imageAltText.trim()
          ? { imageAltText: imageAltText.trim() }
          : {}),
      })

      setMessage(
        'Banner created successfully. You can now upload its image.',
      )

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

    if (editingVersion === null) {
      setError(
        'This banner does not contain a server version. Refresh the banner list and check the API response before updating.',
      )
      return
    }

    const action = validateForm()

    if (!action) return

    try {
      setSaving(true)
      setError('')
      setMessage('')

      await updatePromotionBanner(editingBannerId, {
        title: title.trim(),
        description: description.trim(),
        placement,
        action,
        active,
        expectedVersion: editingVersion,
        ...(displayOrder.trim() !== ''
          ? { displayOrder: Number(displayOrder) }
          : {}),
        ...(startsAt ? { startsAt: toIsoDate(startsAt) } : {}),
        ...(endsAt ? { endsAt: toIsoDate(endsAt) } : {}),
        ...(imageAltText.trim()
          ? { imageAltText: imageAltText.trim() }
          : {}),
      })

      setMessage('Banner updated successfully.')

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

    const allowedTypes = [
      'image/png',
      'image/jpeg',
      'image/webp',
    ]

    if (!allowedTypes.includes(file.type)) {
      setError('Please select a PNG, JPEG, or WebP image.')
      input.value = ''
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Image size must not exceed 5 MB.')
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
    const confirmed = window.confirm(
      'Are you sure you want to remove this banner image?',
    )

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

      setPreviewUrl((previousUrl) => {
        if (previousUrl) {
          URL.revokeObjectURL(previousUrl)
        }

        return newUrl
      })

      setPreviewTitle(banner.title || 'Banner Preview')
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }

  function closePreview() {
    setPreviewUrl('')
    setPreviewTitle('')
  }

  const customerBanners = banners.filter(
    (banner) => banner.placement === 'CUSTOMER_HOME',
  )

  const serviceBanners = banners.filter(
    (banner) => banner.placement === 'SERVICE_DETAILS',
  )

  const bookingBanners = banners.filter(
    (banner) => banner.placement === 'BOOKING',
  )

  const activeCount = banners.filter(
    (banner) => banner.active,
  ).length

  function renderBannerCard(banner: PromotionBanner) {
    const isEditing = editingBannerId === banner.id
    const action = getBannerAction(banner)
    const resolvedImageUrl = resolveBannerImageUrl(
      banner.imageUrl || banner.image || null,
    )
    const hasImage = Boolean(resolvedImageUrl)
    const imageFailed = Boolean(failedImageIds[String(banner.id)])

    return (
      <article
        key={banner.id}
        className={cardClass}
      >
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
                {banner.description ||
                  banner.subtitle ||
                  'No description available'}
              </p>

              <p className="mt-2 text-xs text-[var(--text-muted)]">
                ID: {banner.id}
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

        <div className="mt-4 grid grid-cols-1 gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--surface-bg)] p-3 sm:grid-cols-2">
          <div>
            <p className="text-xs text-[var(--text-muted)]">
              Placement
            </p>
            <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
              {getPlacementLabel(banner.placement)}
            </p>
          </div>

          <div>
            <p className="text-xs text-[var(--text-muted)]">
              Action type
            </p>
            <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
              {action.type}
            </p>
          </div>

          {typeof banner.displayOrder === 'number' && (
            <div>
              <p className="text-xs text-[var(--text-muted)]">
                Display order
              </p>
              <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                {banner.displayOrder}
              </p>
            </div>
          )}

          {banner.startsAt && (
            <div>
              <p className="text-xs text-[var(--text-muted)]">
                Starts
              </p>
              <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                {banner.startsAt}
              </p>
            </div>
          )}

          {banner.endsAt && (
            <div>
              <p className="text-xs text-[var(--text-muted)]">
                Ends
              </p>
              <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                {banner.endsAt}
              </p>
            </div>
          )}
        </div>

        {hasImage && !imageFailed ? (
          <div className="mt-5 overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--surface-bg)]">
            <img
              src={resolvedImageUrl}
              alt={
                banner.imageAltText ||
                banner.title ||
                'Promotion banner'
              }
              loading="lazy"
              onError={() =>
                setFailedImageIds((prev) => ({
                  ...prev,
                  [String(banner.id)]: true,
                }))
              }
              className="h-44 w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
            />
          </div>
        ) : (
          <div className="mt-5 flex min-h-32 flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-color)] bg-[var(--surface-bg)] p-5 text-center">
            <ImagePlus
              size={26}
              className="mb-2"
              style={{ color: 'var(--primary-color)' }}
            />
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              {hasImage && imageFailed
                ? 'Banner image unavailable'
                : 'No banner image uploaded'}
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              {hasImage && imageFailed
                ? 'Use View / Preview or upload a replacement image.'
                : 'Upload an image using the control below.'}
            </p>
          </div>
        )}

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

          <div className="rounded-xl border border-[var(--border-color)] bg-[var(--surface-bg)] p-3">
            <label
              htmlFor={`upload-banner-${banner.id}`}
              className="mb-2 flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]"
            >
              <Upload
                size={16}
                className={iconClass}
              />
              Upload Banner Image
            </label>

            <input
              id={`upload-banner-${banner.id}`}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              disabled={saving}
              onChange={(event) =>
                void handleImageUpload(banner.id, event)
              }
              className="block w-full cursor-pointer text-xs text-[var(--text-secondary)] file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-[var(--primary-color)] file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>

          <button
            type="button"
            onClick={() => void handleRemoveImage(banner.id)}
            disabled={saving || !hasImage}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-[var(--card-bg)] px-4 py-2 text-sm font-semibold text-red-600 transition-all hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/30"
          >
            <Trash2 size={16} />
            Remove Image
          </button>
        </div>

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
                <p className="text-xs text-[var(--text-muted)]">
                  Update the banner information.
                </p>
              </div>
            </div>

            <div>
              <label
                htmlFor={`edit-title-${banner.id}`}
                className={labelClass}
              >
                Banner Title
              </label>

              <input
                id={`edit-title-${banner.id}`}
                value={title}
                onChange={(event) =>
                  setTitle(event.target.value)
                }
                className={inputClass}
                maxLength={150}
              />
            </div>

            <div>
              <label
                htmlFor={`edit-description-${banner.id}`}
                className={labelClass}
              >
                Description
              </label>

              <textarea
                id={`edit-description-${banner.id}`}
                rows={3}
                value={description}
                onChange={(event) =>
                  setDescription(event.target.value)
                }
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor={`edit-placement-${banner.id}`}
                className={labelClass}
              >
                Placement
              </label>

              <select
                id={`edit-placement-${banner.id}`}
                value={placement}
                onChange={(event) =>
                  setPlacement(
                    event.target.value as PromotionPlacement,
                  )
                }
                className={inputClass}
              >
                {PLACEMENTS.map((item) => (
                  <option
                    key={item.value}
                    value={item.value}
                  >
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor={`edit-action-type-${banner.id}`}
                className={labelClass}
              >
                Banner Action
              </label>

              <select
                id={`edit-action-type-${banner.id}`}
                value={actionType}
                onChange={(event) =>
                  handleActionTypeChange(
                    event.target.value as PromotionActionType,
                  )
                }
                className={inputClass}
              >
                {ACTION_TYPES.map((item) => (
                  <option
                    key={item}
                    value={item}
                  >
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {actionType !== 'NONE' && (
              <div>
                <label
                  htmlFor={`edit-action-target-${banner.id}`}
                  className={labelClass}
                >
                  {actionType === 'CATEGORY'
                    ? 'Target Category'
                    : actionType === 'SERVICE'
                      ? 'Target Service ID'
                      : 'Target Offer ID'}
                </label>

                {actionType === 'CATEGORY' && categories.length > 0 ? (
                  <select
                    id={`edit-action-target-${banner.id}`}
                    value={actionTargetId}
                    onChange={(event) =>
                      handleActionTargetChange(event.target.value)
                    }
                    className={inputClass}
                  >
                    <option value="">Select category (or edit JSON below)</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name} (#{cat.id})
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={`edit-action-target-${banner.id}`}
                    value={actionTargetId}
                    onChange={(event) =>
                      handleActionTargetChange(event.target.value)
                    }
                    placeholder={`Enter target ${actionType.toLowerCase()} ID`}
                    className={inputClass}
                  />
                )}
              </div>
            )}

            <div>
              <label
                htmlFor={`edit-action-json-${banner.id}`}
                className={labelClass}
              >
                Action Object (JSON)
              </label>

              <textarea
                id={`edit-action-json-${banner.id}`}
                rows={5}
                value={actionJson}
                onChange={(event) =>
                  setActionJson(event.target.value)
                }
                spellCheck={false}
                className={`${inputClass} font-mono text-xs`}
              />

              <p className="mt-2 text-xs leading-5 text-[var(--text-muted)]">
                The JSON must contain a type matching the selected
                action. Confirm exact target property names with your
                backend DTO for CATEGORY, SERVICE, or OFFER.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={`edit-display-order-${banner.id}`}
                  className={labelClass}
                >
                  Display Order
                </label>
                <input
                  id={`edit-display-order-${banner.id}`}
                  type="number"
                  min="0"
                  step="1"
                  value={displayOrder}
                  onChange={(event) => setDisplayOrder(event.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor={`edit-alt-text-${banner.id}`}
                  className={labelClass}
                >
                  Image Alt Text
                </label>
                <input
                  id={`edit-alt-text-${banner.id}`}
                  value={imageAltText}
                  onChange={(event) => setImageAltText(event.target.value)}
                  placeholder="Describe the banner image"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor={`edit-starts-at-${banner.id}`}
                  className={labelClass}
                >
                  Starts At
                </label>
                <input
                  id={`edit-starts-at-${banner.id}`}
                  type="datetime-local"
                  value={startsAt}
                  onChange={(event) => setStartsAt(event.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor={`edit-ends-at-${banner.id}`}
                  className={labelClass}
                >
                  Ends At
                </label>
                <input
                  id={`edit-ends-at-${banner.id}`}
                  type="datetime-local"
                  value={endsAt}
                  min={startsAt || undefined}
                  onChange={(event) => setEndsAt(event.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-3 text-sm font-medium text-[var(--text-primary)]">
              <input
                type="checkbox"
                checked={active}
                onChange={(event) =>
                  setActive(event.target.checked)
                }
                className="h-4 w-4"
                style={{ accentColor: 'var(--primary-color)' }}
              />

              <span className="flex-1">Active</span>

              <ShieldCheck
                size={17}
                className={iconClass}
              />
            </label>

            <div className="rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-3">
              <p className="text-xs text-[var(--text-muted)]">
                Server version
              </p>

              <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                {editingVersion ?? 'Not available'}
              </p>

              {editingVersion === null && (
                <p className="mt-1 text-xs text-amber-600 dark:text-amber-400">
                  Updating is disabled until the API returns a
                  version value.
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => void handleUpdateBanner()}
                disabled={saving || editingVersion === null}
                className={primaryButtonClass}
                style={{
                  backgroundColor: 'var(--primary-color)',
                }}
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

  function renderBannerSection(
    heading: string,
    descriptionText: string,
    sectionBanners: PromotionBanner[],
    sectionIcon: ReactNode,
    emptyTitle: string,
    emptyDescription: string,
  ) {
    return (
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              {sectionIcon}
              <h2 className={sectionTitleClass}>
                {heading}
              </h2>
            </div>

            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {descriptionText}
            </p>
          </div>

          <span className="rounded-full border border-[var(--border-color)] bg-[var(--surface-bg)] px-3 py-1 text-xs font-bold text-[var(--text-secondary)]">
            {sectionBanners.length} Banners
          </span>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-10 text-sm font-medium text-[var(--text-secondary)]">
            <RefreshCw
              size={18}
              className="animate-spin"
              style={{ color: 'var(--primary-color)' }}
            />
            Loading banners...
          </div>
        ) : sectionBanners.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            {sectionBanners.map(renderBannerCard)}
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
              {emptyTitle}
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm text-[var(--text-secondary)]">
              {emptyDescription}
            </p>

            <button
              type="button"
              onClick={openCreateForm}
              className={`${primaryButtonClass} mt-5`}
              style={{
                backgroundColor: 'var(--primary-color)',
              }}
            >
              <Plus size={16} />
              Create Banner
            </button>
          </div>
        )}
      </section>
    )
  }

  return (
    <div className="promotions-page relative isolate min-h-full w-full overflow-x-clip bg-[var(--page-bg)] p-4 text-[var(--text-primary)] sm:p-6 lg:p-7">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="promotions-orb promotions-orb-one absolute -right-24 -top-24 h-80 w-80 rounded-full blur-3xl" />
        <div className="promotions-orb promotions-orb-two absolute -left-28 top-[480px] h-72 w-72 rounded-full blur-3xl" />
      </div>

      <div className="relative space-y-6">
        <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex min-w-0 items-start gap-3">
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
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

                <span className="text-xs text-[var(--text-secondary)]">
                  / Promotions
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
                <RefreshCw
                  size={16}
                  className={loading ? 'animate-spin' : iconClass}
                />
                {loading ? 'Refreshing...' : 'Refresh List'}
              </button>

              <button
                type="button"
                onClick={openCreateForm}
                disabled={saving}
                className={primaryButtonClass}
                style={{
                  backgroundColor: 'var(--primary-color)',
                }}
              >
                <Plus size={17} />
                Create Banner
              </button>
            </div>
          )}
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className={`${cardClass} p-4`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Total Banners
              </span>

              <LayoutGrid
                size={19}
                className={iconClass}
              />
            </div>

            <p className="mt-3 text-2xl font-bold text-[var(--text-primary)]">
              {banners.length}
            </p>

            <p className="mt-1 text-xs text-[var(--text-muted)]">
              All promotional banners
            </p>
          </div>

          <div className={`${cardClass} p-4`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Active Banners
              </span>

              <CheckCircle2
                size={19}
                className="text-emerald-500"
              />
            </div>

            <p className="mt-3 text-2xl font-bold text-[var(--text-primary)]">
              {activeCount}
            </p>

            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Currently marked active
            </p>
          </div>

          <div className={`${cardClass} p-4`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Placements
              </span>

              <Layers3
                size={19}
                className={iconClass}
              />
            </div>

            <p className="mt-3 text-2xl font-bold text-[var(--text-primary)]">
              {new Set(banners.map((banner) => banner.placement)).size}
            </p>

            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Configured banner sections
            </p>
          </div>
        </div>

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
              className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-all ${
                activeTab === 'banners'
                  ? 'text-white shadow-md'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--hover-bg)]'
              }`}
              style={
                activeTab === 'banners'
                  ? { backgroundColor: 'var(--primary-color)' }
                  : undefined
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
              className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-all ${
                activeTab === 'offers'
                  ? 'text-white shadow-md'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--hover-bg)]'
              }`}
              style={
                activeTab === 'offers'
                  ? { backgroundColor: 'var(--primary-color)' }
                  : undefined
              }
            >
              <TicketPercent size={17} />
              Booking Offers
            </button>
          </div>
        </div>

        {activeTab === 'banners' && (
          <>
            {error && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200"
              >
                <AlertCircle
                  size={19}
                  className="mt-0.5 shrink-0"
                />
                <span>{error}</span>
              </div>
            )}

            {message && (
              <div
                role="status"
                className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200"
              >
                <CheckCircle2
                  size={19}
                  className="mt-0.5 shrink-0"
                />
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

            {showCreateForm && (
              <section className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] shadow-sm">
                <div
                  className="flex items-center gap-3 border-b border-[var(--border-color)] px-5 py-4 sm:px-6"
                  style={{
                    backgroundColor: 'var(--primary-soft)',
                  }}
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
                      Configure your promotional banner.
                    </p>
                  </div>
                </div>

                <div className="space-y-5 p-5 sm:p-6">
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                      <label
                        htmlFor="new-banner-title"
                        className={labelClass}
                      >
                        Banner Title
                      </label>

                      <input
                        id="new-banner-title"
                        value={title}
                        onChange={(event) =>
                          setTitle(event.target.value)
                        }
                        placeholder="Enter banner title"
                        className={inputClass}
                        maxLength={150}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="new-banner-placement"
                        className={labelClass}
                      >
                        Banner Placement
                      </label>

                      <select
                        id="new-banner-placement"
                        value={placement}
                        onChange={(event) =>
                          setPlacement(
                            event.target.value as PromotionPlacement,
                          )
                        }
                        className={inputClass}
                      >
                        {PLACEMENTS.map((item) => (
                          <option
                            key={item.value}
                            value={item.value}
                          >
                            {item.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label
                        htmlFor="new-banner-description"
                        className={labelClass}
                      >
                        Description
                      </label>

                      <textarea
                        id="new-banner-description"
                        rows={3}
                        value={description}
                        onChange={(event) =>
                          setDescription(event.target.value)
                        }
                        placeholder="Enter banner description"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="new-banner-action-type"
                        className={labelClass}
                      >
                        Action Type
                      </label>

                      <select
                        id="new-banner-action-type"
                        value={actionType}
                        onChange={(event) =>
                          handleActionTypeChange(
                            event.target.value as PromotionActionType,
                          )
                        }
                        className={inputClass}
                      >
                        {ACTION_TYPES.map((item) => (
                          <option
                            key={item}
                            value={item}
                          >
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    {actionType !== 'NONE' && (
                      <div>
                        <label
                          htmlFor="new-banner-action-target"
                          className={labelClass}
                        >
                          {actionType === 'CATEGORY'
                            ? 'Target Category'
                            : actionType === 'SERVICE'
                              ? 'Target Service ID'
                              : 'Target Offer ID'}
                        </label>

                        {actionType === 'CATEGORY' && categories.length > 0 ? (
                          <select
                            id="new-banner-action-target"
                            value={actionTargetId}
                            onChange={(event) =>
                              handleActionTargetChange(event.target.value)
                            }
                            className={inputClass}
                          >
                            <option value="">Select category (or edit JSON below)</option>
                            {categories.map((cat) => (
                              <option key={cat.id} value={cat.id}>
                                {cat.name} (#{cat.id})
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            id="new-banner-action-target"
                            value={actionTargetId}
                            onChange={(event) =>
                              handleActionTargetChange(event.target.value)
                            }
                            placeholder={`Enter target ${actionType.toLowerCase()} ID`}
                            className={inputClass}
                          />
                        )}
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="new-banner-display-order"
                        className={labelClass}
                      >
                        Display Order
                      </label>
                      <input
                        id="new-banner-display-order"
                        type="number"
                        min="0"
                        step="1"
                        value={displayOrder}
                        onChange={(event) => setDisplayOrder(event.target.value)}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="new-banner-alt-text"
                        className={labelClass}
                      >
                        Image Alt Text (Accessibility)
                      </label>
                      <input
                        id="new-banner-alt-text"
                        value={imageAltText}
                        onChange={(event) => setImageAltText(event.target.value)}
                        placeholder="Describe the banner image"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="new-banner-starts-at"
                        className={labelClass}
                      >
                        Starts At (Optional)
                      </label>
                      <input
                        id="new-banner-starts-at"
                        type="datetime-local"
                        value={startsAt}
                        onChange={(event) => setStartsAt(event.target.value)}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="new-banner-ends-at"
                        className={labelClass}
                      >
                        Ends At (Optional)
                      </label>
                      <input
                        id="new-banner-ends-at"
                        type="datetime-local"
                        value={endsAt}
                        min={startsAt || undefined}
                        onChange={(event) => setEndsAt(event.target.value)}
                        className={inputClass}
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label
                        htmlFor="new-banner-action-json"
                        className={labelClass}
                      >
                        Action Object (JSON)
                      </label>

                      <div className="relative">
                        <FileJson
                          size={16}
                          className="absolute left-3 top-3"
                          style={{ color: 'var(--primary-color)' }}
                        />

                        <textarea
                          id="new-banner-action-json"
                          rows={5}
                          value={actionJson}
                          onChange={(event) =>
                            setActionJson(event.target.value)
                          }
                          spellCheck={false}
                          className={`${inputClass} pl-9 font-mono text-xs`}
                        />
                      </div>

                      <p className="mt-2 text-xs leading-5 text-[var(--text-muted)]">
                        The action object must contain the selected
                        action type. Confirm exact target field names
                        for CATEGORY, SERVICE, and OFFER according to
                        your backend contract.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--surface-bg)] p-4">
                    <ImagePlus
                      size={19}
                      className="mt-0.5 shrink-0"
                      style={{ color: 'var(--primary-color)' }}
                    />

                    <p className="text-xs leading-5 text-[var(--text-secondary)]">
                      First create the banner. After it is created,
                      its image upload control will appear on the
                      banner card.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 border-t border-[var(--border-color)] pt-5">
                    <button
                      type="button"
                      onClick={() => void handleCreateBanner()}
                      disabled={saving}
                      className={primaryButtonClass}
                      style={{
                        backgroundColor: 'var(--primary-color)',
                      }}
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

            {renderBannerSection(
              'Customer Home Banners',
              'Manage promotional content displayed on the customer home screen.',
              customerBanners,
              <CalendarDays size={19} className={iconClass} />,
              'No Customer Home Banners',
              'Create a banner and select Customer Home placement.',
            )}

            {renderBannerSection(
              'Service Details Banners',
              'Manage promotional content displayed on service detail screens.',
              serviceBanners,
              <Sparkles size={19} className={iconClass} />,
              'No Service Details Banners',
              'Create a banner and select Service Details placement.',
            )}

            {renderBannerSection(
              'Booking Banners',
              'Manage promotional content displayed in the booking flow.',
              bookingBanners,
              <TicketPercent size={19} className={iconClass} />,
              'No Booking Banners',
              'Create a banner and select Booking placement.',
            )}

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
                  <div
                    className="h-1.5"
                    style={{
                      backgroundColor: 'var(--primary-color)',
                    }}
                  />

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
                    <button
                      type="button"
                      onClick={closePreview}
                      className={secondaryButtonClass}
                    >
                      <X size={16} />
                      Close Preview
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {activeTab === 'offers' && <BookingOffers />}
      </div>

      <style>{`
        .promotions-page {
          --promo-soft: var(--primary-color-soft, rgba(217, 70, 143, 0.1));
          --primary-soft: var(--primary-color-soft, rgba(217, 70, 143, 0.1));
          --page-bg: #f8fafc;
          --card-bg: #ffffff;
          --surface-bg: #f1f5f9;
          --input-bg: #ffffff;
          --hover-bg: #f1f5f9;
          --text-muted: #64748b;
        }

        .dark .promotions-page {
          --page-bg: #020617;
          --card-bg: #0f172a;
          --surface-bg: #1e293b;
          --input-bg: #1e293b;
          --hover-bg: #1e293b;
          --text-muted: #94a3b8;
        }

        .promotions-orb {
          opacity: 0.5;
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
