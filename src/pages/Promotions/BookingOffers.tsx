// import { useEffect, useState, type FormEvent } from 'react'
// import { Plus, RefreshCw, Pencil, Eye, History, X, AlertCircle, Tag } from 'lucide-react'

// import {
//   fetchBookingOffers,
//   createBookingOffer,
//   updateBookingOffer,
//   fetchBookingOffer,
//   fetchOfferRedemptions,
// } from '../../services/promotionService'

// import type {
//   BookingOffer,
//   BookingOfferRedemption,
//   CreateBookingOfferPayload,
// } from '../../types/promotion.types'

// const initialForm: CreateBookingOfferPayload = {
//   title: '',
//   description: '',
//   code: '',
//   discountType: 'PERCENTAGE',
//   discountValue: 10,
//   minBookingAmount: 0,
//   maxDiscountAmount: 0,
//   startDate: '',
//   endDate: '',
//   usageLimit: 100,
// }

// export default function BookingOffers() {
//   const [offers, setOffers] = useState<BookingOffer[]>([])
//   const [loading, setLoading] = useState(false)
//   const [saving, setSaving] = useState(false)
//   const [error, setError] = useState('')
//   const [form, setForm] = useState<CreateBookingOfferPayload>(initialForm)

//   const [showForm, setShowForm] = useState(false)
//   const [editingId, setEditingId] = useState<string | number | null>(null)

//   const [selectedOffer, setSelectedOffer] = useState<BookingOffer | null>(null)
//   const [redemptions, setRedemptions] = useState<BookingOfferRedemption[]>([])
//   const [showRedemptions, setShowRedemptions] = useState(false)

//   const loadOffers = async () => {
//     try {
//       setLoading(true)
//       setError('')

//       const result = await fetchBookingOffers()
//       setOffers(result)
//     } catch (err) {
//       console.error('Failed to load booking offers:', err)
//       setError('Unable to load booking offers. Please try again.')
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => {
//     void loadOffers()
//   }, [])

//   const openCreateForm = () => {
//     setForm(initialForm)
//     setEditingId(null)
//     setShowForm(true)
//   }

//   const openEditForm = async (id: string | number) => {
//     try {
//       setError('')
//       const offer = await fetchBookingOffer(id)

//       setForm({
//         title: offer.title ?? '',
//         description: offer.description ?? '',
//         code: offer.code ?? '',
//         discountType: offer.discountType ?? 'PERCENTAGE',
//         discountValue: offer.discountValue ?? 0,
//         minBookingAmount: offer.minBookingAmount ?? 0,
//         maxDiscountAmount: offer.maxDiscountAmount ?? 0,
//         startDate: offer.startDate ?? '',
//         endDate: offer.endDate ?? '',
//         usageLimit: offer.usageLimit ?? 100,
//       })

//       setEditingId(id)
//       setShowForm(true)
//     } catch (err) {
//       console.error('Failed to load offer:', err)
//       setError('Unable to load offer details.')
//     }
//   }

//   const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
//     event.preventDefault()

//     try {
//       setSaving(true)
//       setError('')

//       if (editingId !== null) {
//         await updateBookingOffer(editingId, form)
//       } else {
//         await createBookingOffer(form)
//       }

//       setShowForm(false)
//       setForm(initialForm)
//       setEditingId(null)

//       await loadOffers()
//     } catch (err) {
//       console.error('Failed to save offer:', err)
//       setError('Unable to save offer. Please check the entered details.')
//     } finally {
//       setSaving(false)
//     }
//   }

//   const openDetails = async (id: string | number) => {
//     try {
//       setError('')
//       const offer = await fetchBookingOffer(id)
//       setSelectedOffer(offer)
//     } catch (err) {
//       console.error('Failed to load offer details:', err)
//       setError('Unable to load offer details.')
//     }
//   }

//   const openHistory = async (id: string | number) => {
//     try {
//       setError('')
//       const result = await fetchOfferRedemptions(id)
//       setRedemptions(result)
//       setShowRedemptions(true)
//     } catch (err) {
//       console.error('Failed to load redemption history:', err)
//       setError('Unable to load redemption history.')
//     }
//   }

//   const updateField = (field: keyof CreateBookingOfferPayload, value: string | number) => {
//     setForm((previous) => ({
//       ...previous,
//       [field]: value,
//     }))
//   }

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-900">Booking Offers</h1>
//           <p className="mt-1 text-sm text-gray-500">
//             Create and manage promotional booking offers.
//           </p>
//         </div>

//         <div className="flex gap-2">
//           <button
//             onClick={() => void loadOffers()}
//             disabled={loading}
//             className="flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium hover:bg-gray-50 disabled:opacity-50"
//           >
//             <RefreshCw size={16} />
//             Refresh
//           </button>

//           <button
//             onClick={openCreateForm}
//             className="flex items-center gap-2 rounded-lg bg-pink-600 px-4 py-2 text-sm font-medium text-white hover:bg-pink-700"
//           >
//             <Plus size={16} />
//             Create Offer
//           </button>
//         </div>
//       </div>

//       {/* Error */}
//       {error && (
//         <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
//           <AlertCircle size={18} />
//           {error}
//         </div>
//       )}

//       {/* Offers Table */}
//       <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
//         <div className="border-b p-4">
//           <h2 className="font-semibold text-gray-900">All Booking Offers ({offers.length})</h2>
//         </div>

//         {loading ? (
//           <div className="p-10 text-center text-gray-500">Loading offers...</div>
//         ) : offers.length === 0 ? (
//           <div className="p-10 text-center">
//             <Tag className="mx-auto mb-3 text-gray-400" size={36} />
//             <p className="font-medium text-gray-700">No booking offers found</p>
//             <p className="mt-1 text-sm text-gray-500">Create your first booking offer.</p>
//           </div>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full text-left text-sm">
//               <thead className="bg-gray-50 text-gray-600">
//                 <tr>
//                   <th className="px-4 py-3">Offer</th>
//                   <th className="px-4 py-3">Code</th>
//                   <th className="px-4 py-3">Discount</th>
//                   <th className="px-4 py-3">Status</th>
//                   <th className="px-4 py-3">Actions</th>
//                 </tr>
//               </thead>

//               <tbody className="divide-y">
//                 {offers.map((offer) => (
//                   <tr key={offer.id} className="hover:bg-gray-50">
//                     <td className="px-4 py-3">
//                       <p className="font-medium text-gray-900">{offer.title}</p>
//                       <p className="text-xs text-gray-500">
//                         {offer.description || 'No description'}
//                       </p>
//                     </td>

//                     <td className="px-4 py-3 font-mono">{offer.code}</td>

//                     <td className="px-4 py-3">
//                       {offer.discountType === 'PERCENTAGE'
//                         ? `${offer.discountValue}%`
//                         : `₹${offer.discountValue}`}
//                     </td>

//                     <td className="px-4 py-3">
//                       <span
//                         className={`rounded-full px-3 py-1 text-xs font-medium ${
//                           offer.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
//                         }`}
//                       >
//                         {offer.active ? 'Active' : 'Inactive'}
//                       </span>
//                     </td>

//                     <td className="px-4 py-3">
//                       <div className="flex items-center gap-3">
//                         <button
//                           title="View details"
//                           onClick={() => void openDetails(offer.id)}
//                           className="text-blue-600 hover:text-blue-800"
//                         >
//                           <Eye size={17} />
//                         </button>

//                         <button
//                           title="Edit offer"
//                           onClick={() => void openEditForm(offer.id)}
//                           className="text-pink-600 hover:text-pink-800"
//                         >
//                           <Pencil size={17} />
//                         </button>

//                         <button
//                           title="Redemption history"
//                           onClick={() => void openHistory(offer.id)}
//                           className="text-purple-600 hover:text-purple-800"
//                         >
//                           <History size={17} />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>

//       {/* Create / Edit Modal */}
//       {showForm && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
//           <form
//             onSubmit={handleSubmit}
//             className="max-h-[90vh] w-full max-w-2xl space-y-4 overflow-y-auto rounded-xl bg-white p-6"
//           >
//             <div className="flex items-center justify-between">
//               <h2 className="text-lg font-bold">
//                 {editingId !== null ? 'Edit Booking Offer' : 'Create Booking Offer'}
//               </h2>

//               <button
//                 type="button"
//                 onClick={() => setShowForm(false)}
//                 className="text-gray-500 hover:text-gray-800"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             <div className="grid gap-4 sm:grid-cols-2">
//               <div>
//                 <label className="mb-1 block text-sm font-medium">Offer Title *</label>
//                 <input
//                   required
//                   value={form.title}
//                   onChange={(e) => updateField('title', e.target.value)}
//                   className="w-full rounded-lg border p-2.5"
//                   placeholder="Weekend Special"
//                 />
//               </div>

//               <div>
//                 <label className="mb-1 block text-sm font-medium">Offer Code *</label>
//                 <input
//                   required
//                   value={form.code}
//                   onChange={(e) => updateField('code', e.target.value.toUpperCase())}
//                   className="w-full rounded-lg border p-2.5"
//                   placeholder="WEEKEND10"
//                 />
//               </div>

//               <div className="sm:col-span-2">
//                 <label className="mb-1 block text-sm font-medium">Description</label>
//                 <textarea
//                   value={form.description}
//                   onChange={(e) => updateField('description', e.target.value)}
//                   className="w-full rounded-lg border p-2.5"
//                   rows={3}
//                   placeholder="Enter offer description"
//                 />
//               </div>

//               <div>
//                 <label className="mb-1 block text-sm font-medium">Discount Type *</label>
//                 <select
//                   value={form.discountType}
//                   onChange={(e) => updateField('discountType', e.target.value)}
//                   className="w-full rounded-lg border p-2.5"
//                 >
//                   <option value="PERCENTAGE">Percentage</option>
//                   <option value="FIXED">Fixed Amount</option>
//                 </select>
//               </div>

//               <div>
//                 <label className="mb-1 block text-sm font-medium">Discount Value *</label>
//                 <input
//                   required
//                   type="number"
//                   min="0"
//                   value={form.discountValue}
//                   onChange={(e) => updateField('discountValue', Number(e.target.value))}
//                   className="w-full rounded-lg border p-2.5"
//                 />
//               </div>

//               <div>
//                 <label className="mb-1 block text-sm font-medium">Minimum Booking Amount</label>
//                 <input
//                   type="number"
//                   min="0"
//                   value={form.minBookingAmount ?? 0}
//                   onChange={(e) => updateField('minBookingAmount', Number(e.target.value))}
//                   className="w-full rounded-lg border p-2.5"
//                 />
//               </div>

//               <div>
//                 <label className="mb-1 block text-sm font-medium">Maximum Discount Amount</label>
//                 <input
//                   type="number"
//                   min="0"
//                   value={form.maxDiscountAmount ?? 0}
//                   onChange={(e) => updateField('maxDiscountAmount', Number(e.target.value))}
//                   className="w-full rounded-lg border p-2.5"
//                 />
//               </div>

//               <div>
//                 <label className="mb-1 block text-sm font-medium">Start Date</label>
//                 <input
//                   type="datetime-local"
//                   value={form.startDate ?? ''}
//                   onChange={(e) => updateField('startDate', e.target.value)}
//                   className="w-full rounded-lg border p-2.5"
//                 />
//               </div>

//               <div>
//                 <label className="mb-1 block text-sm font-medium">End Date</label>
//                 <input
//                   type="datetime-local"
//                   value={form.endDate ?? ''}
//                   onChange={(e) => updateField('endDate', e.target.value)}
//                   className="w-full rounded-lg border p-2.5"
//                 />
//               </div>

//               <div>
//                 <label className="mb-1 block text-sm font-medium">Usage Limit</label>
//                 <input
//                   type="number"
//                   min="0"
//                   value={form.usageLimit ?? 0}
//                   onChange={(e) => updateField('usageLimit', Number(e.target.value))}
//                   className="w-full rounded-lg border p-2.5"
//                 />
//               </div>
//             </div>

//             <div className="flex justify-end gap-3 border-t pt-4">
//               <button
//                 type="button"
//                 onClick={() => setShowForm(false)}
//                 className="rounded-lg border px-4 py-2"
//               >
//                 Cancel
//               </button>

//               <button
//                 type="submit"
//                 disabled={saving}
//                 className="rounded-lg bg-pink-600 px-5 py-2 font-medium text-white hover:bg-pink-700 disabled:opacity-50"
//               >
//                 {saving ? 'Saving...' : editingId !== null ? 'Update Offer' : 'Create Offer'}
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       {/* Offer Details */}
//       {selectedOffer && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
//           <div className="w-full max-w-lg rounded-xl bg-white p-6">
//             <div className="mb-4 flex items-center justify-between">
//               <h2 className="text-lg font-bold">Offer Details</h2>
//               <button onClick={() => setSelectedOffer(null)}>
//                 <X size={20} />
//               </button>
//             </div>

//             <div className="space-y-3 text-sm">
//               <p>
//                 <strong>Title:</strong> {selectedOffer.title}
//               </p>
//               <p>
//                 <strong>Code:</strong> {selectedOffer.code}
//               </p>
//               <p>
//                 <strong>Description:</strong> {selectedOffer.description || 'N/A'}
//               </p>
//               <p>
//                 <strong>Discount:</strong> {selectedOffer.discountValue}{' '}
//                 {selectedOffer.discountType}
//               </p>
//               <p>
//                 <strong>Minimum Booking:</strong> ₹{selectedOffer.minBookingAmount ?? 0}
//               </p>
//               <p>
//                 <strong>Maximum Discount:</strong> ₹{selectedOffer.maxDiscountAmount ?? 0}
//               </p>
//               <p>
//                 <strong>Start Date:</strong> {selectedOffer.startDate || 'N/A'}
//               </p>
//               <p>
//                 <strong>End Date:</strong> {selectedOffer.endDate || 'N/A'}
//               </p>
//               <p>
//                 <strong>Status:</strong> {selectedOffer.active ? 'Active' : 'Inactive'}
//               </p>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Redemption History */}
//       {showRedemptions && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
//           <div className="max-h-[80vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6">
//             <div className="mb-4 flex items-center justify-between">
//               <h2 className="text-lg font-bold">Redemption History</h2>
//               <button onClick={() => setShowRedemptions(false)}>
//                 <X size={20} />
//               </button>
//             </div>

//             {redemptions.length === 0 ? (
//               <p className="py-8 text-center text-gray-500">No redemption records found.</p>
//             ) : (
//               <div className="overflow-x-auto">
//                 <table className="w-full text-left text-sm">
//                   <thead className="bg-gray-50">
//                     <tr>
//                       <th className="p-3">Redemption ID</th>
//                       <th className="p-3">Details</th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y">
//                     {redemptions.map((item) => (
//                       <tr key={item.id}>
//                         <td className="p-3">{item.id}</td>
//                         <td className="p-3">
//                           <pre className="max-w-sm overflow-auto whitespace-pre-wrap text-xs">
//                             {JSON.stringify(item, null, 2)}
//                           </pre>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

import { useEffect, useState, type FormEvent } from 'react'
import { Plus, RefreshCw, Pencil, Eye, History, X, AlertCircle, Tag } from 'lucide-react'

import {
  fetchBookingOffers,
  createBookingOffer,
  updateBookingOffer,
  fetchBookingOffer,
  fetchOfferRedemptions,
} from '../../services/promotionService'

import type {
  BookingOffer,
  BookingOfferRedemption,
  CreateBookingOfferPayload,
} from '../../types/promotion.types'

const initialForm: CreateBookingOfferPayload = {
  title: '',
  description: '',
  code: '',
  discountType: 'PERCENTAGE',
  discountValue: 10,
  minBookingAmount: 0,
  maxDiscountAmount: 0,
  startDate: '',
  endDate: '',
  usageLimit: 100,
}

const primaryButtonClass =
  'flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50'

const secondaryButtonClass =
  'flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50'

const inputClass =
  'w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100'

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

export default function BookingOffers() {
  const [offers, setOffers] = useState<BookingOffer[]>([])
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const [form, setForm] = useState<CreateBookingOfferPayload>(initialForm)

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | number | null>(null)

  const [selectedOffer, setSelectedOffer] = useState<BookingOffer | null>(null)

  const [redemptions, setRedemptions] = useState<BookingOfferRedemption[]>([])

  const [showRedemptions, setShowRedemptions] = useState(false)

  // Fetch booking offers
  async function loadOffers() {
    try {
      setLoading(true)
      setError('')

      const result = await fetchBookingOffers()
      setOffers(result)
    } catch (err) {
      console.error('Failed to load booking offers:', err)
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadOffers()
  }, [])

  // Open create form
  function openCreateForm() {
    setForm({ ...initialForm })
    setEditingId(null)
    setShowForm(true)
    setError('')
    setMessage('')
  }

  // Close create/edit form
  function closeForm() {
    setShowForm(false)
    setForm({ ...initialForm })
    setEditingId(null)
  }

  // Open edit form
  async function openEditForm(id: string | number) {
    try {
      setError('')
      setMessage('')

      const offer = await fetchBookingOffer(id)

      setForm({
        title: offer.title ?? '',
        description: offer.description ?? '',
        code: offer.code ?? '',
        discountType: offer.discountType ?? 'PERCENTAGE',
        discountValue: offer.discountValue ?? 0,
        minBookingAmount: offer.minBookingAmount ?? 0,
        maxDiscountAmount: offer.maxDiscountAmount ?? 0,
        startDate: offer.startDate ?? '',
        endDate: offer.endDate ?? '',
        usageLimit: offer.usageLimit ?? 100,
      })

      setEditingId(id)
      setShowForm(true)
    } catch (err) {
      console.error('Failed to load offer:', err)
      setError(getErrorMessage(err))
    }
  }

  // Update form fields
  function updateField<K extends keyof CreateBookingOfferPayload>(
    field: K,
    value: CreateBookingOfferPayload[K],
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }))
  }

  // Validate form
  function validateForm(): boolean {
    if (!form.title.trim()) {
      setError('Please enter an offer title.')
      return false
    }

    if (!form.code.trim()) {
      setError('Please enter an offer code.')
      return false
    }

    if (form.discountValue <= 0) {
      setError('Discount value must be greater than zero.')
      return false
    }

    if (form.discountType === 'PERCENTAGE' && form.discountValue > 100) {
      setError('Percentage discount cannot exceed 100%.')
      return false
    }

    if (form.startDate && form.endDate && new Date(form.endDate) <= new Date(form.startDate)) {
      setError('End date must be later than start date.')
      return false
    }

    return true
  }

  // Create or update booking offer
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!validateForm()) return

    try {
      setSaving(true)
      setError('')
      setMessage('')

      const payload: CreateBookingOfferPayload = {
        ...form,
        title: form.title.trim(),
        description: form.description?.trim() ?? '',
        code: form.code.trim().toUpperCase(),
      }

      if (editingId !== null) {
        await updateBookingOffer(editingId, payload)
        setMessage('Booking offer updated successfully.')
      } else {
        await createBookingOffer(payload)
        setMessage('Booking offer created successfully.')
      }

      closeForm()
      await loadOffers()
    } catch (err) {
      console.error('Failed to save booking offer:', err)
      setError(getErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  // View offer details
  async function openDetails(id: string | number) {
    try {
      setError('')

      const offer = await fetchBookingOffer(id)
      setSelectedOffer(offer)
    } catch (err) {
      console.error('Failed to load offer details:', err)
      setError(getErrorMessage(err))
    }
  }

  // View redemption history
  async function openHistory(id: string | number) {
    try {
      setError('')
      setRedemptions([])

      const result = await fetchOfferRedemptions(id)
      setRedemptions(result)
      setShowRedemptions(true)
    } catch (err) {
      console.error('Failed to load redemption history:', err)
      setError(getErrorMessage(err))
    }
  }

  return (
    <div className="min-h-full space-y-6 bg-gray-50 p-4 md:p-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Booking Offers</h1>

          <p className="mt-1 text-sm text-gray-500">
            Create and manage promotional booking offers.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => void loadOffers()}
            disabled={loading || saving}
            className={secondaryButtonClass}
          >
            <RefreshCw size={16} />
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>

          <button type="button" onClick={openCreateForm} className={primaryButtonClass}>
            <Plus size={16} />
            Create Offer
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
          <AlertCircle size={18} />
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

      {/* Booking Offers Table */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 p-4">
          <h2 className="font-semibold text-gray-900">All Booking Offers ({offers.length})</h2>
        </div>

        {loading ? (
          <div className="p-10 text-center text-gray-500">Loading booking offers...</div>
        ) : offers.length === 0 ? (
          <div className="p-10 text-center">
            <Tag className="mx-auto mb-3 text-gray-400" size={36} />

            <p className="font-medium text-gray-700">No booking offers found</p>

            <p className="mt-1 text-sm text-gray-500">Create your first booking offer.</p>

            <button
              type="button"
              onClick={openCreateForm}
              className={`${primaryButtonClass} mx-auto mt-4`}
            >
              <Plus size={16} />
              Create Offer
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-4 py-3">Offer</th>
                  <th className="px-4 py-3">Code</th>
                  <th className="px-4 py-3">Discount</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {offers.map((offer) => (
                  <tr key={offer.id} className="transition hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-900">{offer.title}</p>

                      <p className="text-xs text-gray-500">
                        {offer.description || 'No description'}
                      </p>
                    </td>

                    <td className="px-4 py-3 font-mono">{offer.code}</td>

                    <td className="px-4 py-3">
                      {offer.discountType === 'PERCENTAGE'
                        ? `${offer.discountValue}%`
                        : `₹${offer.discountValue}`}
                    </td>

                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          offer.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {offer.active ? 'Active' : 'Inactive'}
                      </span>
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          title="View details"
                          onClick={() => void openDetails(offer.id)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          type="button"
                          title="Edit offer"
                          onClick={() => void openEditForm(offer.id)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          title="Redemption history"
                          onClick={() => void openHistory(offer.id)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <History size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Create / Edit Offer Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={handleSubmit}
            className="max-h-[90vh] w-full max-w-2xl space-y-4 overflow-y-auto rounded-xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                {editingId !== null ? 'Edit Booking Offer' : 'Create Booking Offer'}
              </h2>

              <button
                type="button"
                onClick={closeForm}
                className="text-gray-500 hover:text-gray-800"
              >
                <X size={20} />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Offer Title *
                </label>

                <input
                  required
                  value={form.title}
                  onChange={(e) => updateField('title', e.target.value)}
                  className={inputClass}
                  placeholder="Weekend Special"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Offer Code *</label>

                <input
                  required
                  value={form.code}
                  onChange={(e) => updateField('code', e.target.value.toUpperCase())}
                  className={inputClass}
                  placeholder="WEEKEND10"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-sm font-medium text-gray-700">Description</label>

                <textarea
                  value={form.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  className={inputClass}
                  rows={3}
                  placeholder="Enter offer description"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Discount Type *
                </label>

                <select
                  value={form.discountType}
                  onChange={(e) =>
                    updateField(
                      'discountType',
                      e.target.value as CreateBookingOfferPayload['discountType'],
                    )
                  }
                  className={inputClass}
                >
                  <option value="PERCENTAGE">Percentage</option>
                  <option value="FIXED">Fixed Amount</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Discount Value *
                </label>

                <input
                  required
                  type="number"
                  min="0"
                  value={form.discountValue}
                  onChange={(e) => updateField('discountValue', Number(e.target.value))}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Minimum Booking Amount
                </label>

                <input
                  type="number"
                  min="0"
                  value={form.minBookingAmount ?? 0}
                  onChange={(e) => updateField('minBookingAmount', Number(e.target.value))}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Maximum Discount Amount
                </label>

                <input
                  type="number"
                  min="0"
                  value={form.maxDiscountAmount ?? 0}
                  onChange={(e) => updateField('maxDiscountAmount', Number(e.target.value))}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Start Date</label>

                <input
                  type="datetime-local"
                  value={form.startDate ?? ''}
                  onChange={(e) => updateField('startDate', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">End Date</label>

                <input
                  type="datetime-local"
                  value={form.endDate ?? ''}
                  onChange={(e) => updateField('endDate', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Usage Limit</label>

                <input
                  type="number"
                  min="0"
                  value={form.usageLimit ?? 0}
                  onChange={(e) => updateField('usageLimit', Number(e.target.value))}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 border-t border-gray-200 pt-4">
              <button type="button" onClick={closeForm} className={secondaryButtonClass}>
                Cancel
              </button>

              <button type="submit" disabled={saving} className={primaryButtonClass}>
                {saving ? 'Saving...' : editingId !== null ? 'Update Offer' : 'Create Offer'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Offer Details Modal */}
      {selectedOffer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Offer Details</h2>

              <button
                type="button"
                onClick={() => setSelectedOffer(null)}
                className="text-gray-500 hover:text-gray-800"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-3 text-sm text-gray-700">
              <p>
                <strong>Title:</strong> {selectedOffer.title}
              </p>
              <p>
                <strong>Code:</strong> {selectedOffer.code}
              </p>
              <p>
                <strong>Description:</strong> {selectedOffer.description || 'N/A'}
              </p>
              <p>
                <strong>Discount:</strong> {selectedOffer.discountValue}{' '}
                {selectedOffer.discountType}
              </p>
              <p>
                <strong>Minimum Booking:</strong> ₹{selectedOffer.minBookingAmount ?? 0}
              </p>
              <p>
                <strong>Maximum Discount:</strong> ₹{selectedOffer.maxDiscountAmount ?? 0}
              </p>
              <p>
                <strong>Start Date:</strong> {selectedOffer.startDate || 'N/A'}
              </p>
              <p>
                <strong>End Date:</strong> {selectedOffer.endDate || 'N/A'}
              </p>
              <p>
                <strong>Status:</strong> {selectedOffer.active ? 'Active' : 'Inactive'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSelectedOffer(null)}
              className={`${primaryButtonClass} mt-5 w-full`}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Redemption History Modal */}
      {showRedemptions && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[80vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Redemption History</h2>

              <button
                type="button"
                onClick={() => setShowRedemptions(false)}
                className="text-gray-500 hover:text-gray-800"
              >
                <X size={20} />
              </button>
            </div>

            {redemptions.length === 0 ? (
              <p className="py-8 text-center text-sm text-gray-500">No redemption records found.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="p-3">Redemption ID</th>
                      <th className="p-3">Details</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">
                    {redemptions.map((item) => (
                      <tr key={item.id}>
                        <td className="p-3">{item.id}</td>

                        <td className="p-3">
                          <pre className="max-w-sm overflow-auto whitespace-pre-wrap text-xs">
                            {JSON.stringify(item, null, 2)}
                          </pre>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowRedemptions(false)}
              className={`${primaryButtonClass} mt-5`}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
