// import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
// import type { FormEvent } from 'react'
// import { createPortal } from 'react-dom'
// import type { LucideIcon } from 'lucide-react'
// import {
//   Plus,
//   RefreshCw,
//   Pencil,
//   Eye,
//   History,
//   X,
//   AlertCircle,
//   Tag,
//   TicketPercent,
//   CheckCircle2,
//   CalendarDays,
//   Percent,
//   IndianRupee,
//   Save,
//   Info,
//   ShieldCheck,
//   Sparkles,
//   TrendingUp,
//   Search,
//   Gift,
//   Ban,
//   FileJson,
//   Hash,
// } from 'lucide-react'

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
//   UpdateBookingOfferPayload,
//   BookingOfferDiscount,
//   BookingOfferEligibilityRules,
//   BookingOfferFinancialPolicy,
//   OfferDiscountType,
// } from '../../types/promotion.types'

// type IconType = LucideIcon

// type OfferForm = {
//   title: string
//   description: string
//   terms: string
//   active: boolean
//   displayOrder: number
//   currency: string
//   discountType: OfferDiscountType
//   discountJson: string
//   eligibilityJson: string
//   financialPolicyJson: string
//   startsAt: string
//   endsAt: string
//   globalLimit: string
//   perCustomerLimit: string
// }

// const initialForm: OfferForm = {
//   title: '',
//   description: '',
//   terms: '',
//   active: true,
//   displayOrder: 0,
//   currency: 'INR',
//   discountType: 'PERCENTAGE',
//   discountJson: '{\n  "type": "PERCENTAGE"\n}',
//   eligibilityJson: '{\n  "minimumSubtotalMinor": 0\n}',
//   financialPolicyJson: '{}',
//   startsAt: '',
//   endsAt: '',
//   globalLimit: '',
//   perCustomerLimit: '',
// }

// const primaryButtonClass =
//   'bo-primary inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0'

// const secondaryButtonClass =
//   'inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all duration-200 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'

// const inputClass =
//   'bo-input w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500'

// const labelClass = 'mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-300'

// const jsonInputClass =
//   'bo-input min-h-32 w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-xs leading-6 text-slate-800 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100'

// const fallbackError = 'Something went wrong. Please try again.'

// function getErrorMessage(error: unknown): string {
//   if (error && typeof error === 'object') {
//     const candidate = error as {
//       message?: unknown
//       response?: {
//         status?: number
//         data?: {
//           message?: unknown
//           detail?: unknown
//           error?: unknown
//         }
//       }
//     }

//     const values = [
//       candidate.response?.data?.message,
//       candidate.response?.data?.detail,
//       candidate.response?.data?.error,
//     ]

//     for (const value of values) {
//       if (typeof value === 'string' && value.trim()) {
//         return value
//       }

//       if (Array.isArray(value)) {
//         const messages = value.filter(
//           (item): item is string => typeof item === 'string' && Boolean(item.trim()),
//         )

//         if (messages.length) {
//           return messages.join(', ')
//         }
//       }

//       if (value && typeof value === 'object' && !Array.isArray(value)) {
//         const nested = Object.values(value as Record<string, unknown>).filter(
//           (item): item is string => typeof item === 'string' && Boolean(item.trim()),
//         )

//         if (nested.length) {
//           return nested.join(', ')
//         }
//       }
//     }

//     if (candidate.response?.status === 409) {
//       return 'This booking offer was updated by another admin. Please refresh and reopen it before saving.'
//     }

//     if (typeof candidate.message === 'string' && candidate.message.trim()) {
//       return candidate.message
//     }
//   }

//   return fallbackError
// }

// function toDateTimeLocal(value?: string | null): string {
//   if (!value) return ''

//   const date = new Date(value)

//   if (Number.isNaN(date.getTime())) return ''

//   const offset = date.getTimezoneOffset()

//   return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 16)
// }

// function toISOString(value: string): string | null {
//   if (!value) return null

//   const date = new Date(value)

//   if (Number.isNaN(date.getTime())) {
//     return null
//   }

//   return date.toISOString()
// }

// function formatDate(value?: string | null): string {
//   if (!value) return 'Not specified'

//   const date = new Date(value)

//   if (Number.isNaN(date.getTime())) return value

//   return date.toLocaleString('en-IN', {
//     day: '2-digit',
//     month: 'short',
//     year: 'numeric',
//     hour: '2-digit',
//     minute: '2-digit',
//   })
// }

// function formatCurrency(value?: number, currency = 'INR'): string {
//   const amount = Number(value ?? 0)

//   if (!Number.isFinite(amount)) return '—'

//   try {
//     return new Intl.NumberFormat('en-IN', {
//       style: 'currency',
//       currency,
//       maximumFractionDigits: 2,
//     }).format(amount)
//   } catch {
//     return `${currency} ${amount.toLocaleString('en-IN')}`
//   }
// }

// function parseJsonObject(value: string, fieldName: string): Record<string, unknown> {
//   let parsed: unknown

//   try {
//     parsed = JSON.parse(value)
//   } catch {
//     throw new Error(`${fieldName} must contain valid JSON.`)
//   }

//   if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
//     throw new Error(`${fieldName} must be a JSON object.`)
//   }

//   return parsed as Record<string, unknown>
// }

// function getDiscountType(discount?: BookingOfferDiscount): OfferDiscountType {
//   return discount?.type === 'FIXED_AMOUNT' ? 'FIXED_AMOUNT' : 'PERCENTAGE'
// }

// function getDiscountLabel(offer: BookingOffer): string {
//   const discount = offer.discount

//   if (!discount) return 'Discount not configured'

//   const rawAmount =
//     discount.value ??
//     discount.amountMinor ??
//     discount.fixedAmountMinor ??
//     discount.amount ??
//     discount.percentage

//   const amount = Number(rawAmount ?? 0)

//   if (!Number.isFinite(amount)) {
//     return 'Discount configured'
//   }

//   if (getDiscountType(discount) === 'PERCENTAGE') {
//     return amount > 0 ? `${amount}% OFF` : 'Percentage discount'
//   }

//   const isMinorUnit = discount.amountMinor !== undefined || discount.fixedAmountMinor !== undefined
//   const displayAmount = isMinorUnit ? amount / 100 : amount

//   return amount > 0
//     ? `${formatCurrency(displayAmount, offer.currency)} OFF`
//     : 'Fixed amount discount'
// }

// function getVersion(offer: BookingOffer): number | null {
//   const version = offer.expectedVersion ?? offer.version

//   if (
//     version === undefined ||
//     version === null ||
//     !Number.isSafeInteger(Number(version)) ||
//     Number(version) < 0
//   ) {
//     return null
//   }

//   return Number(version)
// }

// function validateDiscount(
//   discount: Record<string, unknown>,
//   discountType: OfferDiscountType,
// ): string | null {
//   if (discount.type !== discountType) {
//     return 'The discount JSON type must match the selected discount type.'
//   }

//   const rawAmount = discount.value ?? discount.amount ?? discount.percentage

//   if (rawAmount !== undefined) {
//     const amount = Number(rawAmount)

//     if (!Number.isFinite(amount) || amount < 0) {
//       return 'Discount amount must be a valid non-negative number.'
//     }

//     if (discountType === 'PERCENTAGE' && amount > 100) {
//       return 'Percentage discount cannot exceed 100.'
//     }
//   }

//   return null
// }

// function StatCard({
//   title,
//   value,
//   description,
//   icon: Icon,
//   accent,
// }: {
//   title: string
//   value: number | string
//   description: string
//   icon: IconType
//   accent: 'primary' | 'amber' | 'emerald' | 'slate'
// }) {
//   const accentStyles = {
//     primary: 'bo-stat-primary',
//     amber: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300',
//     emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300',
//     slate: 'bg-slate-100 text-slate-600 dark:bg-slate-700/60 dark:text-slate-300',
//   }

//   return (
//     <div className="bo-card group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-700/80 dark:bg-slate-900">
//       <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-slate-100/70 via-transparent to-transparent opacity-60 dark:from-slate-800/40" />

//       <div className="relative flex items-start justify-between gap-3">
//         <div className="min-w-0">
//           <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>

//           <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
//             {value}
//           </p>

//           <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{description}</p>
//         </div>

//         <div className={`rounded-xl p-3 ${accentStyles[accent]}`}>
//           <Icon size={21} strokeWidth={2} />
//         </div>
//       </div>
//     </div>
//   )
// }

// function StatusBadge({ active }: { active: boolean }) {
//   return (
//     <span
//       className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${
//         active
//           ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300'
//           : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
//       }`}
//     >
//       <span className={`h-1.5 w-1.5 rounded-full ${active ? 'bg-emerald-500' : 'bg-slate-400'}`} />
//       {active ? 'Active' : 'Inactive'}
//     </span>
//   )
// }

// function JsonEditor({
//   id,
//   label,
//   value,
//   onChange,
//   description,
// }: {
//   id: string
//   label: string
//   value: string
//   onChange: (value: string) => void
//   description: string
// }) {
//   return (
//     <div className="min-w-0">
//       <label className={labelClass} htmlFor={id}>
//         {label}
//       </label>

//       <textarea
//         id={id}
//         spellCheck={false}
//         value={value}
//         onChange={(event) => onChange(event.target.value)}
//         className={jsonInputClass}
//         rows={6}
//       />

//       <p className="mt-1.5 text-xs leading-5 text-slate-400">{description}</p>
//     </div>
//   )
// }

// export default function BookingOffers() {
//   const [offers, setOffers] = useState<BookingOffer[]>([])
//   const [loading, setLoading] = useState(false)
//   const [saving, setSaving] = useState(false)
//   const [openingOffer, setOpeningOffer] = useState(false)

//   const [error, setError] = useState('')
//   const [message, setMessage] = useState('')
//   const [formError, setFormError] = useState('')

//   const [search, setSearch] = useState('')
//   const [statusFilter, setStatusFilter] = useState<'ALL' | 'ACTIVE' | 'INACTIVE'>('ALL')

//   const [form, setForm] = useState<OfferForm>({ ...initialForm })
//   const [showForm, setShowForm] = useState(false)

//   const [editingId, setEditingId] = useState<string | number | null>(null)

//   const [editingVersion, setEditingVersion] = useState<number | null>(null)

//   const [selectedOffer, setSelectedOffer] = useState<BookingOffer | null>(null)

//   const [redemptions, setRedemptions] = useState<BookingOfferRedemption[]>([])

//   const [showRedemptions, setShowRedemptions] = useState(false)
//   const [historyLoading, setHistoryLoading] = useState(false)
//   const [historyError, setHistoryError] = useState('')

//   const historyRequestRef = useRef(0)
//   const offerRequestRef = useRef(0)
//   const listRequestRef = useRef(0)
//   const mountedRef = useRef(false)

//   useEffect(() => {
//     mountedRef.current = true

//     return () => {
//       mountedRef.current = false
//       historyRequestRef.current += 1
//       offerRequestRef.current += 1
//       listRequestRef.current += 1
//     }
//   }, [])

//   const loadOffers = useCallback(async () => {
//     const requestId = ++listRequestRef.current

//     try {
//       setLoading(true)
//       setError('')

//       const result = await fetchBookingOffers()

//       if (!Array.isArray(result)) {
//         throw new Error('The booking offers API returned an invalid response.')
//       }

//       if (mountedRef.current && requestId === listRequestRef.current) {
//         setOffers(result)
//       }
//     } catch (err) {
//       if (mountedRef.current && requestId === listRequestRef.current) {
//         setError(getErrorMessage(err))
//       }
//     } finally {
//       if (mountedRef.current && requestId === listRequestRef.current) {
//         setLoading(false)
//       }
//     }
//   }, [])

//   useEffect(() => {
//     void loadOffers()
//   }, [loadOffers])

//   useEffect(() => {
//     const modalOpen = showForm || selectedOffer !== null || showRedemptions

//     if (!modalOpen || typeof document === 'undefined') {
//       return
//     }

//     const previousOverflow = document.body.style.overflow
//     document.body.style.overflow = 'hidden'

//     return () => {
//       document.body.style.overflow = previousOverflow
//     }
//   }, [showForm, selectedOffer, showRedemptions])

//   const stats = useMemo(() => {
//     const active = offers.filter((offer) => offer.active).length
//     const inactive = offers.length - active

//     return {
//       total: offers.length,
//       active,
//       inactive,
//       activePercentage: offers.length ? Math.round((active / offers.length) * 100) : 0,
//     }
//   }, [offers])

//   const filteredOffers = useMemo(() => {
//     const normalizedSearch = search.trim().toLowerCase()

//     return offers.filter((offer) => {
//       const matchesSearch =
//         !normalizedSearch ||
//         (offer.title ?? '').toLowerCase().includes(normalizedSearch) ||
//         (offer.description ?? '').toLowerCase().includes(normalizedSearch) ||
//         (offer.terms ?? '').toLowerCase().includes(normalizedSearch)

//       const matchesStatus =
//         statusFilter === 'ALL' ||
//         (statusFilter === 'ACTIVE' && offer.active) ||
//         (statusFilter === 'INACTIVE' && !offer.active)

//       return matchesSearch && matchesStatus
//     })
//   }, [offers, search, statusFilter])

//   function updateField<K extends keyof OfferForm>(field: K, value: OfferForm[K]) {
//     setForm((previous) => ({
//       ...previous,
//       [field]: value,
//     }))

//     setFormError('')
//   }

//   function openCreateForm() {
//     offerRequestRef.current += 1
//     setOpeningOffer(false)
//     setForm({ ...initialForm })
//     setEditingId(null)
//     setEditingVersion(null)
//     setFormError('')
//     setError('')
//     setMessage('')
//     setShowForm(true)
//   }

//   function closeForm() {
//     if (saving) return

//     offerRequestRef.current += 1
//     setOpeningOffer(false)
//     setShowForm(false)
//     setForm({ ...initialForm })
//     setEditingId(null)
//     setEditingVersion(null)
//     setFormError('')
//   }

//   async function openEditForm(id: string | number) {
//     if (openingOffer || saving) return

//     const requestId = ++offerRequestRef.current

//     try {
//       setOpeningOffer(true)
//       setError('')
//       setMessage('')
//       setFormError('')

//       const offer = await fetchBookingOffer(id)

//       if (!mountedRef.current || requestId !== offerRequestRef.current) {
//         return
//       }

//       if (!offer || offer.id === undefined || offer.id === null) {
//         throw new Error('The offer details response is invalid.')
//       }

//       const version = getVersion(offer)

//       if (version === null) {
//         setError(
//           'The offer response does not contain a valid expectedVersion or version. The offer cannot be updated safely until the backend returns its version.',
//         )
//         return
//       }

//       const discount: BookingOfferDiscount = offer.discount ?? { type: 'PERCENTAGE' }

//       setForm({
//         title: offer.title ?? '',
//         description: offer.description ?? '',
//         terms: offer.terms ?? '',
//         active: Boolean(offer.active),
//         displayOrder: Number(offer.displayOrder ?? 0),
//         currency: offer.currency ?? 'INR',
//         discountType: getDiscountType(discount),
//         discountJson: JSON.stringify(discount, null, 2),
//         eligibilityJson: JSON.stringify(offer.eligibilityRules ?? {}, null, 2),
//         financialPolicyJson: JSON.stringify(offer.financialPolicy ?? {}, null, 2),
//         startsAt: toDateTimeLocal(offer.startsAt),
//         endsAt: toDateTimeLocal(offer.endsAt),
//         globalLimit:
//           offer.globalLimit === null || offer.globalLimit === undefined
//             ? ''
//             : String(offer.globalLimit),
//         perCustomerLimit:
//           offer.perCustomerLimit === null || offer.perCustomerLimit === undefined
//             ? ''
//             : String(offer.perCustomerLimit),
//       })

//       setEditingId(id)
//       setEditingVersion(version)
//       setShowForm(true)
//     } catch (err) {
//       if (mountedRef.current && requestId === offerRequestRef.current) {
//         setError(getErrorMessage(err))
//       }
//     } finally {
//       if (mountedRef.current && requestId === offerRequestRef.current) {
//         setOpeningOffer(false)
//       }
//     }
//   }

//   function validateForm(): boolean {
//     setFormError('')

//     if (!form.title.trim()) {
//       setFormError('Please enter an offer title.')
//       return false
//     }

//     if (!form.currency.trim()) {
//       setFormError('Please enter the offer currency.')
//       return false
//     }

//     if (!/^[A-Z]{3}$/.test(form.currency.trim().toUpperCase())) {
//       setFormError('Currency must be a three-letter currency code, such as INR.')
//       return false
//     }

//     if (!Number.isSafeInteger(form.displayOrder) || form.displayOrder < 0) {
//       setFormError('Display order must be a non-negative whole number.')
//       return false
//     }

//     if (form.startsAt && !toISOString(form.startsAt)) {
//       setFormError('Please enter a valid start date.')
//       return false
//     }

//     if (form.endsAt && !toISOString(form.endsAt)) {
//       setFormError('Please enter a valid end date.')
//       return false
//     }

//     if (form.startsAt && form.endsAt) {
//       const start = new Date(form.startsAt).getTime()
//       const end = new Date(form.endsAt).getTime()

//       if (end <= start) {
//         setFormError('End date must be later than start date.')
//         return false
//       }
//     }

//     const limits = [
//       { label: 'Global limit', value: form.globalLimit },
//       { label: 'Per-customer limit', value: form.perCustomerLimit },
//     ]

//     for (const limit of limits) {
//       if (limit.value !== '') {
//         const number = Number(limit.value)

//         if (!Number.isSafeInteger(number) || number < 0) {
//           setFormError(`${limit.label} must be a non-negative whole number.`)
//           return false
//         }
//       }
//     }

//     if (
//       editingId !== null &&
//       (editingVersion === null || !Number.isSafeInteger(editingVersion) || editingVersion < 0)
//     ) {
//       setFormError('A valid offer version is required before updating.')
//       return false
//     }

//     try {
//       const discount = parseJsonObject(form.discountJson, 'Discount')

//       const discountError = validateDiscount(discount, form.discountType)

//       if (discountError) {
//         setFormError(discountError)
//         return false
//       }

//       parseJsonObject(form.eligibilityJson, 'Eligibility rules')
//       parseJsonObject(form.financialPolicyJson, 'Financial policy')
//     } catch (err) {
//       setFormError(getErrorMessage(err))
//       return false
//     }

//     return true
//   }

//   async function handleSubmit(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault()

//     if (saving || !validateForm()) return

//     try {
//       setSaving(true)
//       setFormError('')
//       setError('')
//       setMessage('')

//       const discount = parseJsonObject(form.discountJson, 'Discount') as BookingOfferDiscount

//       const eligibilityRules = parseJsonObject(
//         form.eligibilityJson,
//         'Eligibility rules',
//       ) as BookingOfferEligibilityRules

//       const financialPolicy = parseJsonObject(
//         form.financialPolicyJson,
//         'Financial policy',
//       ) as BookingOfferFinancialPolicy

//       const commonPayload: CreateBookingOfferPayload = {
//         title: form.title.trim(),
//         description: form.description.trim(),
//         terms: form.terms.trim(),
//         active: form.active,
//         displayOrder: Number(form.displayOrder),
//         currency: form.currency.trim().toUpperCase(),
//         discount,
//         eligibilityRules,
//         financialPolicy,
//         startsAt: toISOString(form.startsAt),
//         endsAt: toISOString(form.endsAt),
//         globalLimit: form.globalLimit === '' ? null : Number(form.globalLimit),
//         perCustomerLimit: form.perCustomerLimit === '' ? null : Number(form.perCustomerLimit),
//       }

//       if (editingId !== null) {
//         if (editingVersion === null) {
//           throw new Error('Offer version is missing. Refresh the offer before updating.')
//         }

//         const payload: UpdateBookingOfferPayload = {
//           ...commonPayload,
//           expectedVersion: editingVersion,
//         }

//         await updateBookingOffer(editingId, payload)

//         if (!mountedRef.current) return

//         setMessage('Booking offer updated successfully.')
//       } else {
//         await createBookingOffer(commonPayload)

//         if (!mountedRef.current) return

//         setMessage('Booking offer created successfully.')
//       }

//       setShowForm(false)
//       setForm({ ...initialForm })
//       setEditingId(null)
//       setEditingVersion(null)

//       await loadOffers()
//     } catch (err) {
//       if (mountedRef.current) {
//         setFormError(getErrorMessage(err))
//       }
//     } finally {
//       if (mountedRef.current) {
//         setSaving(false)
//       }
//     }
//   }

//   async function openDetails(id: string | number) {
//     if (openingOffer || saving) return

//     const requestId = ++offerRequestRef.current

//     try {
//       setOpeningOffer(true)
//       setError('')

//       const offer = await fetchBookingOffer(id)

//       if (!mountedRef.current || requestId !== offerRequestRef.current) {
//         return
//       }

//       if (!offer) {
//         throw new Error('Unable to retrieve offer details.')
//       }

//       setSelectedOffer(offer)
//     } catch (err) {
//       if (mountedRef.current && requestId === offerRequestRef.current) {
//         setError(getErrorMessage(err))
//       }
//     } finally {
//       if (mountedRef.current && requestId === offerRequestRef.current) {
//         setOpeningOffer(false)
//       }
//     }
//   }

//   function closeDetails() {
//     offerRequestRef.current += 1
//     setSelectedOffer(null)
//     setOpeningOffer(false)
//   }

//   async function openHistory(id: string | number) {
//     const requestId = ++historyRequestRef.current

//     setShowRedemptions(true)
//     setRedemptions([])
//     setHistoryError('')
//     setHistoryLoading(true)

//     try {
//       const result = await fetchOfferRedemptions(id)

//       if (requestId !== historyRequestRef.current || !mountedRef.current) {
//         return
//       }

//       if (!Array.isArray(result)) {
//         throw new Error('The redemption history API returned an invalid response.')
//       }

//       setRedemptions(result)
//     } catch (err) {
//       if (requestId === historyRequestRef.current && mountedRef.current) {
//         setHistoryError(getErrorMessage(err))
//       }
//     } finally {
//       if (requestId === historyRequestRef.current && mountedRef.current) {
//         setHistoryLoading(false)
//       }
//     }
//   }

//   function closeHistory() {
//     historyRequestRef.current += 1
//     setShowRedemptions(false)
//     setHistoryError('')
//     setRedemptions([])
//     setHistoryLoading(false)
//   }

//   const minimumSubtotalMinorValue = useMemo(() => {
//     try {
//       const parsed = parseJsonObject(form.eligibilityJson, 'Eligibility rules')
//       const raw = parsed.minimumSubtotalMinor
//       return raw === undefined || raw === null ? '' : String(raw)
//     } catch {
//       return ''
//     }
//   }, [form.eligibilityJson])

//   function handleMinimumSubtotalMinorChange(rawValue: string) {
//     setForm((previous) => {
//       let current: Record<string, unknown>
//       try {
//         current = parseJsonObject(previous.eligibilityJson, 'Eligibility rules')
//       } catch {
//         current = {}
//       }

//       if (rawValue.trim() === '') {
//         delete current.minimumSubtotalMinor
//       } else {
//         const parsed = Number(rawValue)
//         current.minimumSubtotalMinor = Number.isFinite(parsed) ? parsed : rawValue
//       }

//       return {
//         ...previous,
//         eligibilityJson: JSON.stringify(current, null, 2),
//       }
//     })
//     setFormError('')
//   }

//   function discountTypeChanged(value: OfferDiscountType) {
//     setForm((previous) => {
//       let currentDiscount: Record<string, unknown>

//       try {
//         currentDiscount = parseJsonObject(previous.discountJson, 'Discount')
//       } catch {
//         currentDiscount = {}
//       }

//       return {
//         ...previous,
//         discountType: value,
//         discountJson: JSON.stringify(
//           {
//             ...currentDiscount,
//             type: value,
//           },
//           null,
//           2,
//         ),
//       }
//     })

//     setFormError('')
//   }

//   const canRenderPortal = typeof document !== 'undefined'

//   return (
//     <>
//       <style>{`
//         .bo-primary {
//           background: var(--primary-color, #db2777);
//           box-shadow: 0 8px 20px color-mix(in srgb, var(--primary-color, #db2777) 20%, transparent);
//         }

//         .bo-primary:hover {
//           filter: brightness(.94);
//           box-shadow: 0 10px 24px color-mix(in srgb, var(--primary-color, #db2777) 28%, transparent);
//         }

//         .bo-primary:focus-visible,
//         .bo-input:focus-visible {
//           outline: 3px solid color-mix(in srgb, var(--primary-color, #db2777) 28%, transparent);
//           outline-offset: 2px;
//         }

//         .bo-input:focus {
//           border-color: var(--primary-color, #db2777);
//           box-shadow: 0 0 0 4px color-mix(in srgb, var(--primary-color, #db2777) 10%, transparent);
//         }

//         .bo-stat-primary {
//           background: color-mix(in srgb, var(--primary-color, #db2777) 10%, white);
//           color: var(--primary-color, #db2777);
//         }

//         .dark .bo-stat-primary {
//           background: color-mix(in srgb, var(--primary-color, #db2777) 18%, #0f172a);
//           color: color-mix(in srgb, var(--primary-color, #db2777) 70%, white);
//         }

//         .bo-ambient-one { animation: bo-float-one 13s ease-in-out infinite alternate; }
//         .bo-ambient-two { animation: bo-float-two 16s ease-in-out infinite alternate; }
//         .bo-ambient-three { animation: bo-float-three 19s ease-in-out infinite alternate; }
//         .bo-enter { animation: bo-enter .55s ease both; }

//         @keyframes bo-float-one {
//           from { transform: translate3d(0, 0, 0) scale(1); }
//           to { transform: translate3d(-35px, 28px, 0) scale(1.12); }
//         }

//         @keyframes bo-float-two {
//           from { transform: translate3d(0, 0, 0) scale(1); }
//           to { transform: translate3d(35px, -25px, 0) scale(1.08); }
//         }

//         @keyframes bo-float-three {
//           from { transform: translate3d(-50%, 0, 0); }
//           to { transform: translate3d(calc(-50% + 20px), 25px, 0); }
//         }

//         @keyframes bo-enter {
//           from { opacity: 0; transform: translateY(12px); }
//           to { opacity: 1; transform: translateY(0); }
//         }

//         .bo-modal-body {
//           scrollbar-width: thin;
//           scrollbar-color: #94a3b8 transparent;
//         }

//         .bo-modal-body::-webkit-scrollbar {
//           width: 7px;
//         }

//         .bo-modal-body::-webkit-scrollbar-thumb {
//           background: #94a3b8;
//           border-radius: 10px;
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .bo-ambient-one,
//           .bo-ambient-two,
//           .bo-ambient-three,
//           .bo-enter {
//             animation: none !important;
//           }

//           .bo-card,
//           .bo-primary {
//             transition: none !important;
//           }
//         }
//       `}</style>

//       <div className="relative isolate min-h-full w-full overflow-x-clip bg-slate-50 p-4 sm:p-6 lg:p-8 dark:bg-slate-950">
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[520px] overflow-hidden"
//         >
//           <div className="bo-ambient-one absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[var(--primary-color)] opacity-[0.08] blur-3xl" />
//           <div className="bo-ambient-two absolute -left-24 top-52 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl" />
//           <div className="bo-ambient-three absolute left-1/2 top-36 h-64 w-64 rounded-full bg-violet-400/[0.06] blur-3xl" />
//         </div>

//         <div className="bo-enter relative z-10 mx-auto w-full max-w-[1600px] space-y-7">
//           <header className="flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
//             <div>
//               <div className="mb-2 flex items-center gap-2">
//                 <span className="bo-primary flex h-9 w-9 items-center justify-center rounded-xl text-white">
//                   <TicketPercent size={18} />
//                 </span>

//                 <span
//                   className="text-xs font-bold uppercase tracking-[0.18em]"
//                   style={{ color: 'var(--primary-color)' }}
//                 >
//                   Promotions Management
//                 </span>
//               </div>

//               <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
//                 Booking Offers
//               </h1>

//               <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">
//                 Create, manage and monitor structured promotional offers for customer bookings.
//               </p>
//             </div>

//             <div className="flex flex-wrap items-center gap-3">
//               <button
//                 type="button"
//                 onClick={() => void loadOffers()}
//                 disabled={loading || saving}
//                 className={secondaryButtonClass}
//               >
//                 <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
//                 {loading ? 'Refreshing...' : 'Refresh'}
//               </button>

//               <button
//                 type="button"
//                 onClick={openCreateForm}
//                 disabled={saving}
//                 className={primaryButtonClass}
//               >
//                 <Plus size={17} />
//                 Create Offer
//               </button>
//             </div>
//           </header>

//           {error && (
//             <div
//               role="alert"
//               className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
//             >
//               <AlertCircle size={19} className="mt-0.5 shrink-0" />
//               <span className="flex-1">{error}</span>
//               <button
//                 type="button"
//                 onClick={() => setError('')}
//                 aria-label="Dismiss error"
//                 className="rounded-md p-1 hover:bg-red-100 dark:hover:bg-red-500/20"
//               >
//                 <X size={17} />
//               </button>
//             </div>
//           )}

//           {message && (
//             <div
//               role="status"
//               className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
//             >
//               <CheckCircle2 size={19} className="shrink-0" />
//               <span className="flex-1">{message}</span>
//               <button
//                 type="button"
//                 onClick={() => setMessage('')}
//                 aria-label="Dismiss success message"
//                 className="rounded-md p-1 hover:bg-emerald-100 dark:hover:bg-emerald-500/20"
//               >
//                 <X size={17} />
//               </button>
//             </div>
//           )}

//           <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
//             <StatCard
//               title="Total Offers"
//               value={stats.total}
//               description="All promotional offers"
//               icon={Tag}
//               accent="primary"
//             />
//             <StatCard
//               title="Active Offers"
//               value={stats.active}
//               description="Currently enabled offers"
//               icon={CheckCircle2}
//               accent="emerald"
//             />
//             <StatCard
//               title="Inactive Offers"
//               value={stats.inactive}
//               description="Currently disabled offers"
//               icon={Ban}
//               accent="slate"
//             />
//             <StatCard
//               title="Offer Availability"
//               value={`${stats.activePercentage}%`}
//               description="Active share of all offers"
//               icon={TrendingUp}
//               accent="amber"
//             />
//           </section>

//           <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-700/80 dark:bg-slate-900">
//             <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
//               <div>
//                 <div className="flex items-center gap-2">
//                   <Sparkles size={19} className="text-amber-500" />
//                   <h2 className="text-lg font-bold text-slate-900 dark:text-white">
//                     All Booking Offers
//                   </h2>
//                   <span
//                     className="rounded-full px-2.5 py-1 text-xs font-bold"
//                     style={{
//                       backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)',
//                       color: 'var(--primary-color)',
//                     }}
//                   >
//                     {offers.length}
//                   </span>
//                 </div>

//                 <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
//                   Manage structured discount settings and promotional validity.
//                 </p>
//               </div>

//               <div className="flex flex-col gap-2 sm:flex-row">
//                 <div className="relative">
//                   <Search
//                     size={16}
//                     className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//                   />
//                   <input
//                     value={search}
//                     onChange={(event) => setSearch(event.target.value)}
//                     placeholder="Search offers..."
//                     className={`${inputClass} pl-9 sm:w-56`}
//                     aria-label="Search offers"
//                   />
//                 </div>

//                 <select
//                   value={statusFilter}
//                   onChange={(event) => setStatusFilter(event.target.value as typeof statusFilter)}
//                   className={`${inputClass} sm:w-36`}
//                   aria-label="Filter offers by status"
//                 >
//                   <option value="ALL">All Status</option>
//                   <option value="ACTIVE">Active</option>
//                   <option value="INACTIVE">Inactive</option>
//                 </select>
//               </div>
//             </div>

//             {loading ? (
//               <div className="flex flex-col items-center justify-center gap-3 p-16">
//                 <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-[var(--primary-color)] dark:border-slate-700" />
//                 <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
//                   Loading booking offers...
//                 </p>
//               </div>
//             ) : filteredOffers.length === 0 ? (
//               <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
//                 <div
//                   className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl"
//                   style={{
//                     backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)',
//                     color: 'var(--primary-color)',
//                   }}
//                 >
//                   <Gift size={30} />
//                 </div>

//                 <h3 className="text-base font-bold text-slate-800 dark:text-white">
//                   {offers.length === 0 ? 'No booking offers found' : 'No matching offers'}
//                 </h3>

//                 <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">
//                   {offers.length === 0
//                     ? 'Create your first promotional offer to get started.'
//                     : 'Try changing your search or status filter.'}
//                 </p>

//                 {offers.length === 0 && (
//                   <button
//                     type="button"
//                     onClick={openCreateForm}
//                     className={`${primaryButtonClass} mt-5`}
//                   >
//                     <Plus size={17} />
//                     Create Your First Offer
//                   </button>
//                 )}
//               </div>
//             ) : (
//               <div className="overflow-x-auto">
//                 <table className="w-full min-w-[760px] text-left text-sm">
//                   <thead>
//                     <tr className="bg-slate-50/80 text-xs uppercase tracking-wider text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
//                       <th className="px-5 py-4 font-bold">Offer Details</th>
//                       <th className="px-5 py-4 font-bold">Discount</th>
//                       <th className="px-5 py-4 font-bold">Validity</th>
//                       <th className="px-5 py-4 font-bold">Status</th>
//                       <th className="px-5 py-4 text-right font-bold">Actions</th>
//                     </tr>
//                   </thead>

//                   <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
//                     {filteredOffers.map((offer) => (
//                       <tr
//                         key={offer.id}
//                         className="transition-colors duration-200 hover:bg-slate-50 dark:hover:bg-slate-800/40"
//                       >
//                         <td className="px-5 py-4">
//                           <div className="flex items-center gap-3">
//                             <div
//                               className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
//                               style={{
//                                 backgroundColor:
//                                   'color-mix(in srgb, var(--primary-color) 10%, transparent)',
//                                 color: 'var(--primary-color)',
//                               }}
//                             >
//                               <TicketPercent size={19} />
//                             </div>

//                             <div className="min-w-0">
//                               <p className="font-semibold text-slate-800 dark:text-slate-100">
//                                 {offer.title}
//                               </p>
//                               <p className="mt-1 max-w-xs truncate text-xs text-slate-500 dark:text-slate-400">
//                                 {offer.description || 'No description provided'}
//                               </p>
//                               <p className="mt-1 text-[11px] text-slate-400">
//                                 {offer.currency || 'INR'} · Order {offer.displayOrder ?? 0}
//                               </p>
//                             </div>
//                           </div>
//                         </td>

//                         <td className="px-5 py-4">
//                           <span className="inline-flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-100">
//                             {getDiscountType(offer.discount) === 'PERCENTAGE' ? (
//                               <Percent size={15} className="text-amber-500" />
//                             ) : (
//                               <IndianRupee size={15} className="text-amber-500" />
//                             )}
//                             {getDiscountLabel(offer)}
//                           </span>
//                         </td>

//                         <td className="px-5 py-4">
//                           <div className="space-y-1 text-xs text-slate-500 dark:text-slate-400">
//                             <p>From: {formatDate(offer.startsAt)}</p>
//                             <p>Until: {formatDate(offer.endsAt)}</p>
//                           </div>
//                         </td>

//                         <td className="px-5 py-4">
//                           <div className="flex flex-col items-start gap-1">
//                             <StatusBadge active={offer.active} />
//                             {typeof offer.status === 'string' && offer.status.trim() && (
//                               <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-300">
//                                 {offer.status}
//                               </span>
//                             )}
//                           </div>
//                         </td>

//                         <td className="px-5 py-4">
//                           <div className="flex items-center justify-end gap-1.5">
//                             <button
//                               type="button"
//                               title="View details"
//                               aria-label={`View ${offer.title}`}
//                               disabled={openingOffer}
//                               onClick={() => void openDetails(offer.id)}
//                               className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 disabled:opacity-50 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white"
//                             >
//                               <Eye size={17} />
//                             </button>

//                             <button
//                               type="button"
//                               title="Edit offer"
//                               aria-label={`Edit ${offer.title}`}
//                               disabled={openingOffer || saving}
//                               onClick={() => void openEditForm(offer.id)}
//                               className="rounded-lg p-2 text-slate-500 transition hover:bg-amber-50 hover:text-amber-700 disabled:opacity-50 dark:text-slate-400 dark:hover:bg-amber-500/15 dark:hover:text-amber-300"
//                             >
//                               <Pencil size={17} />
//                             </button>

//                             <button
//                               type="button"
//                               title="Redemption history"
//                               aria-label={`View redemption history for ${offer.title}`}
//                               onClick={() => void openHistory(offer.id)}
//                               className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white"
//                             >
//                               <History size={17} />
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             )}

//             <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/60 px-5 py-3 dark:border-slate-800 dark:bg-slate-800/30">
//               <p className="text-xs text-slate-500 dark:text-slate-400">
//                 Showing {filteredOffers.length} of {offers.length} offers
//               </p>

//               <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
//                 <ShieldCheck size={14} style={{ color: 'var(--primary-color)' }} />
//                 Offer management
//               </span>
//             </div>
//           </section>
//         </div>
//       </div>

//       {/* CREATE / EDIT MODAL */}
//       {showForm &&
//         canRenderPortal &&
//         createPortal(
//           <div
//             className="fixed inset-0 z-[1000] flex items-center justify-center overflow-y-auto bg-slate-950/70 p-3 backdrop-blur-sm sm:p-5"
//             onMouseDown={(event) => {
//               if (event.target === event.currentTarget && !saving) {
//                 closeForm()
//               }
//             }}
//           >
//             <form
//               onSubmit={handleSubmit}
//               className="my-auto flex max-h-[calc(100dvh-1.5rem)] w-full max-w-[820px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-950/30 sm:max-h-[calc(100dvh-2.5rem)] dark:border-slate-700 dark:bg-slate-900"
//             >
//               <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-100 bg-white px-4 py-4 sm:px-6 dark:border-slate-800 dark:bg-slate-900">
//                 <div className="flex min-w-0 items-center gap-3">
//                   <div
//                     className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
//                     style={{
//                       backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)',
//                       color: 'var(--primary-color)',
//                     }}
//                   >
//                     {editingId !== null ? <Pencil size={20} /> : <Plus size={21} />}
//                   </div>

//                   <div className="min-w-0">
//                     <h2 className="truncate text-base font-bold text-slate-900 sm:text-lg dark:text-white">
//                       {editingId !== null ? 'Edit Booking Offer' : 'Create Booking Offer'}
//                     </h2>
//                     <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
//                       Configure the structured promotional offer.
//                     </p>
//                   </div>
//                 </div>

//                 <button
//                   type="button"
//                   onClick={closeForm}
//                   disabled={saving}
//                   aria-label="Close form"
//                   className="shrink-0 rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 disabled:opacity-50 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
//                 >
//                   <X size={20} />
//                 </button>
//               </div>

//               <div className="bo-modal-body min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain p-4 sm:p-6">
//                 {formError && (
//                   <div
//                     role="alert"
//                     className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
//                   >
//                     <AlertCircle size={17} className="mt-0.5 shrink-0" />
//                     <span>{formError}</span>
//                   </div>
//                 )}

//                 <section>
//                   <div className="mb-4 flex items-center gap-2">
//                     <Info size={17} style={{ color: 'var(--primary-color)' }} />
//                     <h3 className="text-sm font-bold text-slate-800 dark:text-white">
//                       Basic Information
//                     </h3>
//                   </div>

//                   <div className="grid min-w-0 gap-4 sm:grid-cols-2">
//                     <div className="min-w-0 sm:col-span-2">
//                       <label className={labelClass} htmlFor="offer-title">
//                         Offer Title *
//                       </label>
//                       <input
//                         id="offer-title"
//                         required
//                         maxLength={100}
//                         value={form.title}
//                         onChange={(event) => updateField('title', event.target.value)}
//                         className={inputClass}
//                         placeholder="Weekend Special"
//                       />
//                     </div>

//                     <div className="min-w-0">
//                       <label className={labelClass} htmlFor="offer-currency">
//                         Currency *
//                       </label>
//                       <input
//                         id="offer-currency"
//                         required
//                         maxLength={3}
//                         value={form.currency}
//                         onChange={(event) =>
//                           updateField('currency', event.target.value.toUpperCase())
//                         }
//                         className={`${inputClass} uppercase`}
//                         placeholder="INR"
//                       />
//                     </div>

//                     <div className="min-w-0">
//                       <label className={labelClass} htmlFor="offer-order">
//                         Display Order
//                       </label>
//                       <input
//                         id="offer-order"
//                         type="number"
//                         min="0"
//                         step="1"
//                         value={form.displayOrder}
//                         onChange={(event) =>
//                           updateField(
//                             'displayOrder',
//                             event.target.value === '' ? 0 : Number(event.target.value),
//                           )
//                         }
//                         className={inputClass}
//                       />
//                     </div>

//                     <div className="sm:col-span-2">
//                       <label className={labelClass} htmlFor="offer-description">
//                         Description
//                       </label>
//                       <textarea
//                         id="offer-description"
//                         value={form.description}
//                         onChange={(event) => updateField('description', event.target.value)}
//                         className={inputClass}
//                         rows={3}
//                         placeholder="Describe the booking offer..."
//                       />
//                     </div>

//                     <div className="sm:col-span-2">
//                       <label className={labelClass} htmlFor="offer-terms">
//                         Terms and Conditions
//                       </label>
//                       <textarea
//                         id="offer-terms"
//                         value={form.terms}
//                         onChange={(event) => updateField('terms', event.target.value)}
//                         className={inputClass}
//                         rows={4}
//                         placeholder="Enter the offer terms and conditions..."
//                       />
//                     </div>

//                     <label className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 dark:border-slate-700">
//                       <input
//                         type="checkbox"
//                         checked={form.active}
//                         onChange={(event) => updateField('active', event.target.checked)}
//                         className="h-4 w-4 accent-[var(--primary-color)]"
//                       />
//                       <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
//                         Offer is active
//                       </span>
//                     </label>
//                   </div>
//                 </section>

//                 <section className="border-t border-slate-100 pt-5 dark:border-slate-800">
//                   <div className="mb-4 flex items-center gap-2">
//                     <Percent size={17} className="text-amber-500" />
//                     <h3 className="text-sm font-bold text-slate-800 dark:text-white">
//                       Discount Configuration
//                     </h3>
//                   </div>

//                   <div className="mb-4">
//                     <label className={labelClass} htmlFor="discount-type">
//                       Discount Model *
//                     </label>
//                     <select
//                       id="discount-type"
//                       value={form.discountType}
//                       onChange={(event) =>
//                         discountTypeChanged(event.target.value as OfferDiscountType)
//                       }
//                       className={inputClass}
//                     >
//                       <option value="PERCENTAGE">Percentage Discount</option>
//                       <option value="FIXED_AMOUNT">Fixed Amount Discount</option>
//                     </select>
//                   </div>

//                   <JsonEditor
//                     id="discount-json"
//                     label="Discount Configuration JSON *"
//                     value={form.discountJson}
//                     onChange={(value) => updateField('discountJson', value)}
//                     description="Enter the complete discount object using the exact nested properties defined by your backend DTO. The type property must match the selected discount model."
//                   />

//                   <div className="mt-3 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/80 p-3 dark:border-amber-500/20 dark:bg-amber-500/[0.07]">
//                     <Info
//                       size={17}
//                       className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-400"
//                     />
//                     <p className="text-xs leading-5 text-amber-800 dark:text-amber-200">
//                       The discount object is sent to the API as a nested object, not as the old flat
//                       discountType and discountValue fields.
//                     </p>
//                   </div>
//                 </section>

//                 <section className="border-t border-slate-100 pt-5 dark:border-slate-800">
//                   <div className="mb-4 flex items-center gap-2">
//                     <ShieldCheck size={17} style={{ color: 'var(--primary-color)' }} />
//                     <h3 className="text-sm font-bold text-slate-800 dark:text-white">
//                       Eligibility Rules
//                     </h3>
//                   </div>

//                   <div className="mb-4">
//                     <label className={labelClass} htmlFor="minimum-subtotal-minor">
//                       Minimum Subtotal (Minor Units)
//                     </label>
//                     <input
//                       id="minimum-subtotal-minor"
//                       type="number"
//                       min="0"
//                       step="1"
//                       value={minimumSubtotalMinorValue}
//                       onChange={(event) => handleMinimumSubtotalMinorChange(event.target.value)}
//                       className={inputClass}
//                       placeholder="0"
//                     />
//                     <p className="mt-1.5 text-xs text-slate-400">
//                       Synced directly with eligibilityRules.minimumSubtotalMinor (e.g. 50000 paise =
//                       ₹500).
//                     </p>
//                   </div>

//                   <JsonEditor
//                     id="eligibility-json"
//                     label="Eligibility Rules JSON"
//                     value={form.eligibilityJson}
//                     onChange={(value) => updateField('eligibilityJson', value)}
//                     description="The known minimum booking subtotal property is minimumSubtotalMinor. Add other eligibility properties only when confirmed by the backend DTO."
//                   />
//                 </section>

//                 <section className="border-t border-slate-100 pt-5 dark:border-slate-800">
//                   <div className="mb-4 flex items-center gap-2">
//                     <IndianRupee size={17} className="text-emerald-500" />
//                     <h3 className="text-sm font-bold text-slate-800 dark:text-white">
//                       Financial Policy
//                     </h3>
//                   </div>

//                   <JsonEditor
//                     id="financial-policy-json"
//                     label="Financial Policy JSON"
//                     value={form.financialPolicyJson}
//                     onChange={(value) => updateField('financialPolicyJson', value)}
//                     description="Enter the financial policy object using the exact backend-defined property names. Do not add guessed properties."
//                   />
//                 </section>

//                 <section className="border-t border-slate-100 pt-5 dark:border-slate-800">
//                   <div className="mb-4 flex items-center gap-2">
//                     <CalendarDays size={17} style={{ color: 'var(--primary-color)' }} />
//                     <h3 className="text-sm font-bold text-slate-800 dark:text-white">
//                       Validity and Usage Limits
//                     </h3>
//                   </div>

//                   <div className="grid min-w-0 gap-4 sm:grid-cols-2">
//                     <div className="min-w-0">
//                       <label className={labelClass} htmlFor="offer-start">
//                         Starts At
//                       </label>
//                       <input
//                         id="offer-start"
//                         type="datetime-local"
//                         value={form.startsAt}
//                         onChange={(event) => updateField('startsAt', event.target.value)}
//                         className={inputClass}
//                       />
//                     </div>

//                     <div className="min-w-0">
//                       <label className={labelClass} htmlFor="offer-end">
//                         Ends At
//                       </label>
//                       <input
//                         id="offer-end"
//                         type="datetime-local"
//                         value={form.endsAt}
//                         min={form.startsAt || undefined}
//                         onChange={(event) => updateField('endsAt', event.target.value)}
//                         className={inputClass}
//                       />
//                     </div>

//                     <div className="min-w-0">
//                       <label className={labelClass} htmlFor="global-limit">
//                         Global Usage Limit
//                       </label>
//                       <div className="relative">
//                         <Hash
//                           size={16}
//                           className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//                         />
//                         <input
//                           id="global-limit"
//                           type="number"
//                           min="0"
//                           step="1"
//                           value={form.globalLimit}
//                           onChange={(event) => updateField('globalLimit', event.target.value)}
//                           className={`${inputClass} pl-9`}
//                           placeholder="Unlimited"
//                         />
//                       </div>
//                     </div>

//                     <div className="min-w-0">
//                       <label className={labelClass} htmlFor="customer-limit">
//                         Per Customer Limit
//                       </label>
//                       <div className="relative">
//                         <Hash
//                           size={16}
//                           className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//                         />
//                         <input
//                           id="customer-limit"
//                           type="number"
//                           min="0"
//                           step="1"
//                           value={form.perCustomerLimit}
//                           onChange={(event) => updateField('perCustomerLimit', event.target.value)}
//                           className={`${inputClass} pl-9`}
//                           placeholder="Unlimited"
//                         />
//                       </div>
//                     </div>
//                   </div>

//                   <p className="mt-3 text-xs leading-5 text-slate-400">
//                     Leave a limit empty to send null. Confirm the backend's unlimited-limit
//                     convention before using this in production.
//                   </p>
//                 </section>

//                 {editingId !== null && (
//                   <div className="rounded-xl border border-blue-200 bg-blue-50 p-3 dark:border-blue-500/20 dark:bg-blue-500/10">
//                     <div className="flex items-center gap-2 text-blue-800 dark:text-blue-300">
//                       <ShieldCheck size={16} />
//                       <span className="text-sm font-bold">Version-controlled update</span>
//                     </div>
//                     <p className="mt-1 text-xs text-blue-700 dark:text-blue-300">
//                       This update will include expectedVersion: {editingVersion}.
//                     </p>
//                   </div>
//                 )}
//               </div>

//               <div className="flex shrink-0 flex-col-reverse justify-end gap-3 border-t border-slate-100 bg-white px-4 py-4 sm:flex-row sm:px-6 dark:border-slate-800 dark:bg-slate-900">
//                 <button
//                   type="button"
//                   onClick={closeForm}
//                   disabled={saving}
//                   className={secondaryButtonClass}
//                 >
//                   Cancel
//                 </button>

//                 <button type="submit" disabled={saving} className={primaryButtonClass}>
//                   {saving ? <RefreshCw size={16} className="animate-spin" /> : <Save size={16} />}
//                   {saving ? 'Saving...' : editingId !== null ? 'Update Offer' : 'Create Offer'}
//                 </button>
//               </div>
//             </form>
//           </div>,
//           document.body,
//         )}

//       {/* OFFER DETAILS MODAL */}
//       {selectedOffer &&
//         canRenderPortal &&
//         createPortal(
//           <div
//             className="fixed inset-0 z-[1010] flex items-center justify-center overflow-y-auto bg-slate-950/70 p-3 backdrop-blur-sm sm:p-5"
//             onMouseDown={(event) => {
//               if (event.target === event.currentTarget) {
//                 closeDetails()
//               }
//             }}
//           >
//             <div className="my-auto flex max-h-[calc(100dvh-2rem)] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">
//               <div className="flex shrink-0 items-center justify-between border-b border-slate-100 p-5 dark:border-slate-800">
//                 <div className="flex items-center gap-3">
//                   <div
//                     className="rounded-xl p-2.5"
//                     style={{
//                       backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)',
//                       color: 'var(--primary-color)',
//                     }}
//                   >
//                     <Eye size={19} />
//                   </div>
//                   <div>
//                     <h2 className="font-bold text-slate-900 dark:text-white">Offer Details</h2>
//                     <p className="text-xs text-slate-500 dark:text-slate-400">
//                       Complete structured offer information
//                     </p>
//                   </div>
//                 </div>

//                 <button
//                   type="button"
//                   onClick={closeDetails}
//                   aria-label="Close details"
//                   className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 dark:hover:bg-slate-800"
//                 >
//                   <X size={19} />
//                 </button>
//               </div>

//               <div className="bo-modal-body min-h-0 flex-1 space-y-5 overflow-y-auto p-5">
//                 <div
//                   className="rounded-xl border p-4"
//                   style={{
//                     borderColor: 'color-mix(in srgb, var(--primary-color) 20%, transparent)',
//                     backgroundColor: 'color-mix(in srgb, var(--primary-color) 7%, transparent)',
//                   }}
//                 >
//                   <div className="flex items-start justify-between gap-3">
//                     <div className="min-w-0">
//                       <p
//                         className="text-xs font-bold uppercase tracking-wider"
//                         style={{ color: 'var(--primary-color)' }}
//                       >
//                         {selectedOffer.currency || 'INR'}
//                       </p>
//                       <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
//                         {selectedOffer.title}
//                       </h3>
//                       <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
//                         {selectedOffer.description || 'No description provided'}
//                       </p>
//                     </div>

//                     <span className="shrink-0 rounded-xl bg-amber-100 px-3 py-2 text-sm font-bold text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
//                       {getDiscountLabel(selectedOffer)}
//                     </span>
//                   </div>
//                 </div>

//                 <div className="grid gap-3 sm:grid-cols-2">
//                   {[
//                     {
//                       label: 'Currency',
//                       value: selectedOffer.currency || 'Not specified',
//                       icon: IndianRupee,
//                     },
//                     {
//                       label: 'Display Order',
//                       value: selectedOffer.displayOrder ?? 'Not specified',
//                       icon: Hash,
//                     },
//                     {
//                       label: 'Starts At',
//                       value: formatDate(selectedOffer.startsAt),
//                       icon: CalendarDays,
//                     },
//                     {
//                       label: 'Ends At',
//                       value: formatDate(selectedOffer.endsAt),
//                       icon: CalendarDays,
//                     },
//                     {
//                       label: 'Global Limit',
//                       value: selectedOffer.globalLimit ?? 'Unlimited / Not specified',
//                       icon: Hash,
//                     },
//                     {
//                       label: 'Per Customer Limit',
//                       value: selectedOffer.perCustomerLimit ?? 'Unlimited / Not specified',
//                       icon: Hash,
//                     },
//                     {
//                       label: 'Version',
//                       value: getVersion(selectedOffer) ?? 'Not provided',
//                       icon: ShieldCheck,
//                     },
//                   ].map((item) => {
//                     const ItemIcon = item.icon

//                     return (
//                       <div
//                         key={item.label}
//                         className="rounded-xl border border-slate-200 p-3 dark:border-slate-700"
//                       >
//                         <div className="mb-2 flex items-center gap-2 text-slate-400">
//                           <ItemIcon size={15} />
//                           <span className="text-xs font-medium">{item.label}</span>
//                         </div>
//                         <p className="break-words text-sm font-semibold text-slate-800 dark:text-slate-100">
//                           {item.value}
//                         </p>
//                       </div>
//                     )
//                   })}
//                 </div>

//                 <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4 dark:border-slate-700">
//                   <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
//                     Offer Status
//                   </span>
//                   <StatusBadge active={selectedOffer.active} />
//                 </div>

//                 {selectedOffer.terms && (
//                   <section>
//                     <h3 className="mb-2 text-sm font-bold text-slate-800 dark:text-white">
//                       Terms and Conditions
//                     </h3>
//                     <p className="whitespace-pre-wrap rounded-xl border border-slate-200 p-4 text-sm leading-6 text-slate-600 dark:border-slate-700 dark:text-slate-300">
//                       {selectedOffer.terms}
//                     </p>
//                   </section>
//                 )}

//                 {[
//                   { title: 'Discount', value: selectedOffer.discount },
//                   { title: 'Eligibility Rules', value: selectedOffer.eligibilityRules },
//                   { title: 'Financial Policy', value: selectedOffer.financialPolicy },
//                 ].map((item) => (
//                   <section key={item.title}>
//                     <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-white">
//                       <FileJson size={16} style={{ color: 'var(--primary-color)' }} />
//                       {item.title}
//                     </h3>
//                     <pre className="max-h-64 overflow-auto rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-5 text-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300">
//                       {JSON.stringify(item.value ?? {}, null, 2)}
//                     </pre>
//                   </section>
//                 ))}
//               </div>

//               <div className="shrink-0 border-t border-slate-100 p-5 dark:border-slate-800">
//                 <button
//                   type="button"
//                   onClick={closeDetails}
//                   className={`${primaryButtonClass} w-full`}
//                 >
//                   Close Details
//                 </button>
//               </div>
//             </div>
//           </div>,
//           document.body,
//         )}

//       {/* REDEMPTION HISTORY MODAL */}
//       {showRedemptions &&
//         canRenderPortal &&
//         createPortal(
//           <div
//             className="fixed inset-0 z-[1020] flex items-center justify-center overflow-y-auto bg-slate-950/70 p-3 backdrop-blur-sm sm:p-5"
//             onMouseDown={(event) => {
//               if (event.target === event.currentTarget) {
//                 closeHistory()
//               }
//             }}
//           >
//             <div className="my-auto flex max-h-[calc(100dvh-2rem)] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">
//               <div className="flex shrink-0 items-center justify-between border-b border-slate-100 p-5 dark:border-slate-800">
//                 <div className="flex items-center gap-3">
//                   <div className="rounded-xl bg-amber-50 p-2.5 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300">
//                     <History size={19} />
//                   </div>
//                   <div>
//                     <h2 className="font-bold text-slate-900 dark:text-white">Redemption History</h2>
//                     <p className="text-xs text-slate-500 dark:text-slate-400">
//                       Booking offer redemption records
//                     </p>
//                   </div>
//                 </div>

//                 <button
//                   type="button"
//                   onClick={closeHistory}
//                   aria-label="Close redemption history"
//                   className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 dark:hover:bg-slate-800"
//                 >
//                   <X size={19} />
//                 </button>
//               </div>

//               <div className="bo-modal-body min-h-0 flex-1 overflow-auto p-5">
//                 {historyLoading ? (
//                   <div className="flex flex-col items-center justify-center gap-3 py-12">
//                     <RefreshCw size={24} className="animate-spin text-slate-400" />
//                     <p className="text-sm text-slate-500 dark:text-slate-400">
//                       Loading redemption history...
//                     </p>
//                   </div>
//                 ) : historyError ? (
//                   <div
//                     role="alert"
//                     className="flex flex-col items-center justify-center gap-3 rounded-xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-500/30 dark:bg-red-500/10"
//                   >
//                     <AlertCircle size={25} className="text-red-600 dark:text-red-400" />
//                     <p className="text-sm font-semibold text-red-700 dark:text-red-300">
//                       Unable to load redemption history
//                     </p>
//                     <p className="text-sm text-red-600 dark:text-red-300">{historyError}</p>
//                   </div>
//                 ) : redemptions.length === 0 ? (
//                   <div className="flex flex-col items-center justify-center py-12 text-center">
//                     <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300">
//                       <History size={25} />
//                     </div>
//                     <p className="font-semibold text-slate-800 dark:text-white">
//                       No redemption records found
//                     </p>
//                     <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
//                       There are currently no redemption entries for this offer.
//                     </p>
//                   </div>
//                 ) : (
//                   <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
//                     <table className="w-full min-w-[500px] text-left text-sm">
//                       <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500 dark:bg-slate-800 dark:text-slate-400">
//                         <tr>
//                           <th className="px-4 py-3 font-bold">Redemption ID</th>
//                           <th className="px-4 py-3 font-bold">Details</th>
//                         </tr>
//                       </thead>

//                       <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
//                         {redemptions.map((item, index) => (
//                           <tr
//                             key={`${item.id}-${index}`}
//                             className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/40"
//                           >
//                             <td
//                               className="whitespace-nowrap px-4 py-3 font-mono text-xs font-semibold"
//                               style={{ color: 'var(--primary-color)' }}
//                             >
//                               {item.id}
//                             </td>
//                             <td className="px-4 py-3">
//                               <pre className="max-w-md overflow-x-auto whitespace-pre-wrap break-words text-xs leading-5 text-slate-600 dark:text-slate-300">
//                                 {JSON.stringify(item, null, 2)}
//                               </pre>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                 )}
//               </div>

//               <div className="shrink-0 border-t border-slate-100 p-5 dark:border-slate-800">
//                 <button type="button" onClick={closeHistory} className={secondaryButtonClass}>
//                   Close History
//                 </button>
//               </div>
//             </div>
//           </div>,
//           document.body,
//         )}
//     </>
//   )
// }

import { useCallback, useEffect, useMemo, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Eye,
  Gift,
  Loader2,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  TicketPercent,
  Trash2,
  X,
} from 'lucide-react'

import {
  createBookingOffer,
  fetchBookingOffer,
  fetchBookingOffersPage,
  fetchOfferRedemptionsPage,
  updateBookingOffer,
} from '../../services/promotionService'

import type {
  BookingOffer,
  BookingOfferRedemption,
  CreateBookingOfferPayload,
  PromotionPage,
  PromotionListParams,
  UpdateBookingOfferPayload,
} from '../../types/promotion.types'

type OfferFormState = {
  title: string
  code: string
  description: string
  discountType: 'PERCENTAGE' | 'FIXED_AMOUNT'
  percentage: string
  maximumDiscount: string
  fixedAmount: string
  currency: string
  minimumSubtotal: string
  terms: string[]
  startsAt: string
  endsAt: string
  globalLimit: string
  perCustomerLimit: string
  displayOrder: string
  active: boolean
  categoryIds: string
  taskIds: string
  packageIds: string
  pricingModels: string
  bookingModes: string
  minimumDurationHours: string
  maximumDurationHours: string
  minimumQuantity: string
  maximumQuantity: string
}

/**
 * The shared API payload type currently does not formally declare `code`.
 * This intersection retains the offer-code field without an unsafe cast.
 *
 * Confirm that the backend accepts `code` in create/update requests.
 */
type BookingOfferPayloadWithCode = CreateBookingOfferPayload & {
  code: string
}

const PAGE_SIZE = 10

const EMPTY_FORM: OfferFormState = {
  title: '',
  code: '',
  description: '',
  discountType: 'PERCENTAGE',
  percentage: '',
  maximumDiscount: '',
  fixedAmount: '',
  currency: 'INR',
  minimumSubtotal: '',
  terms: [''],
  startsAt: '',
  endsAt: '',
  globalLimit: '',
  perCustomerLimit: '1',
  displayOrder: '0',
  active: true,
  categoryIds: '',
  taskIds: '',
  packageIds: '',
  pricingModels: '',
  bookingModes: '',
  minimumDurationHours: '',
  maximumDurationHours: '',
  minimumQuantity: '',
  maximumQuantity: '',
}

const inputClass =
  'w-full rounded-xl border border-[var(--border-color,#e5e7eb)] bg-[var(--card-bg,#fff)] px-3.5 py-2.5 text-sm text-[var(--text-primary,#25243a)] outline-none transition focus:border-[var(--primary-color,#5145a5)] focus:ring-2 focus:ring-[var(--primary-color-soft,rgba(81,69,165,.12))] disabled:cursor-not-allowed disabled:opacity-60'

const labelClass = 'mb-1.5 block text-sm font-medium text-[var(--text-primary,#25243a)]'

const mutedClass = 'text-[var(--text-secondary,#77758a)]'

const panelClass =
  'rounded-2xl border border-[var(--border-color,#e9e5f2)] bg-[var(--card-bg,#fff)]'

function toRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' ? (value as Record<string, unknown>) : {}
}

function readString(record: Record<string, unknown>, key: string, fallback = ''): string {
  const value = record[key]

  return typeof value === 'string' || typeof value === 'number' ? String(value) : fallback
}

function readNumber(record: Record<string, unknown>, key: string, fallback = 0): number {
  const value = record[key]

  if (typeof value !== 'number' && typeof value !== 'string') {
    return fallback
  }

  if (typeof value === 'string' && !value.trim()) {
    return fallback
  }

  const number = Number(value)

  return Number.isFinite(number) ? number : fallback
}

function readOptionalNumber(record: Record<string, unknown>, key: string): number | undefined {
  const value = record[key]

  if (value === undefined || value === null || value === '') {
    return undefined
  }

  if (typeof value !== 'number' && typeof value !== 'string') {
    return undefined
  }

  if (typeof value === 'string' && !value.trim()) {
    return undefined
  }

  const number = Number(value)

  return Number.isFinite(number) ? number : undefined
}

function readBoolean(record: Record<string, unknown>, key: string, fallback = false): boolean {
  const value = record[key]

  return typeof value === 'boolean' ? value : fallback
}

function readArray(record: Record<string, unknown>, key: string): string[] {
  const value = record[key]

  return Array.isArray(value)
    ? value.filter((item) => item !== null && item !== undefined).map(String)
    : []
}

function readNumberArray(record: Record<string, unknown>, key: string): number[] {
  const value = record[key]
  if (!Array.isArray(value)) return []

  return value
    .map((item) =>
      typeof item === 'number' || typeof item === 'string' ? Number(item) : Number.NaN,
    )
    .filter((item) => Number.isSafeInteger(item))
}

function readEnumArray<T extends string>(
  record: Record<string, unknown>,
  key: string,
  allowed: readonly T[],
): T[] {
  const allowedValues = new Set<string>(allowed)
  return readArray(record, key).filter((item): item is T => allowedValues.has(item))
}

function parseNumberList(value: string, fieldName: string): number[] {
  return splitValues(value).map((item) => {
    const parsed = Number(item)
    if (!Number.isSafeInteger(parsed)) {
      throw new Error(`${fieldName} must contain whole-number IDs separated by commas.`)
    }
    return parsed
  })
}

function parseEnumList<T extends string>(
  value: string,
  allowed: readonly T[],
  fieldName: string,
): T[] {
  const allowedValues = new Set<string>(allowed)
  return splitValues(value).map((item) => {
    const normalized = item.toUpperCase()
    if (!allowedValues.has(normalized)) {
      throw new Error(`${fieldName} must use: ${allowed.join(', ')}.`)
    }
    return normalized as T
  })
}

const PRICING_MODE_VALUES = ['HOURLY', 'FIXED', 'QUANTITY', 'PACKAGE'] as const
const BOOKING_MODE_VALUES = ['INSTANT', 'SCHEDULED'] as const

function formatDate(value: unknown): string {
  if (!value) return '—'

  const date = new Date(String(value))

  if (Number.isNaN(date.getTime())) return String(value)

  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

function toDateTimeInput(value: unknown): string {
  if (!value) return ''

  const date = new Date(String(value))

  if (Number.isNaN(date.getTime())) return ''

  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60_000)

  return localDate.toISOString().slice(0, 16)
}

function toApiDate(value: string): string | null {
  if (!value.trim()) return null

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    throw new Error('Invalid date value.')
  }

  return date.toISOString()
}

function formatMoney(minorUnits: number, currency = 'INR'): string {
  const safeAmount = Number.isFinite(minorUnits) ? minorUnits : 0

  try {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency,
      maximumFractionDigits: 2,
    }).format(safeAmount / 100)
  } catch {
    return `${currency} ${(safeAmount / 100).toFixed(2)}`
  }
}

function toMinorUnits(value: string): number {
  if (!value.trim()) return 0

  const amount = Number(value)

  if (!Number.isFinite(amount) || amount < 0) {
    throw new Error('Invalid monetary amount.')
  }

  return Math.round(amount * 100)
}

function splitValues(value: string): string[] {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
}

function joinValues(value: unknown): string {
  return Array.isArray(value) ? value.join(', ') : ''
}

function getErrorMessage(error: unknown): string {
  const record = toRecord(error)
  const response = toRecord(record.response)
  const data = toRecord(response.data)

  if (typeof data.message === 'string') return data.message
  if (typeof data.error === 'string') return data.error
  if (typeof record.message === 'string') return record.message

  return 'Something went wrong. Please try again.'
}

function getOfferId(offer: BookingOffer): string {
  return readString(toRecord(offer), 'id')
}

function getOfferTitle(offer: BookingOffer): string {
  return readString(toRecord(offer), 'title') || 'Untitled offer'
}

function getOfferCode(offer: BookingOffer): string {
  return readString(toRecord(offer), 'code') || '—'
}

function getOfferStatus(offer: BookingOffer): boolean {
  return readBoolean(toRecord(offer), 'active')
}

function getOfferDiscount(offer: BookingOffer): string {
  const record = toRecord(offer)
  const discount = toRecord(record.discount)
  const type = readString(discount, 'type')

  if (type === 'PERCENTAGE') {
    return `${readNumber(discount, 'percentage')}%`
  }

  if (type === 'FIXED_AMOUNT') {
    return formatMoney(readNumber(discount, 'amountMinor'), readString(discount, 'currency', 'INR'))
  }

  return '—'
}

/**
 * Reconstruct eligibility rules from an API record.
 * Invalid optional numeric values are omitted rather than converted to zero.
 */
function getEligibilityRules(value: unknown): CreateBookingOfferPayload['eligibilityRules'] {
  const rules = toRecord(value)

  const categoryIds = readNumberArray(rules, 'categoryIds')
  const taskIds = readNumberArray(rules, 'taskIds')
  const packageIds = readArray(rules, 'packageIds')
  const pricingModels = readEnumArray(rules, 'pricingModels', PRICING_MODE_VALUES)
  const bookingModes = readEnumArray(rules, 'bookingModes', BOOKING_MODE_VALUES)

  const minimumDurationHours = readOptionalNumber(rules, 'minimumDurationHours')
  const maximumDurationHours = readOptionalNumber(rules, 'maximumDurationHours')
  const minimumQuantity = readOptionalNumber(rules, 'minimumQuantity')
  const maximumQuantity = readOptionalNumber(rules, 'maximumQuantity')

  return {
    ...(categoryIds.length ? { categoryIds } : {}),
    ...(taskIds.length ? { taskIds } : {}),
    ...(packageIds.length ? { packageIds } : {}),
    ...(pricingModels.length ? { pricingModels } : {}),
    ...(bookingModes.length ? { bookingModes } : {}),
    ...(minimumDurationHours !== undefined ? { minimumDurationHours } : {}),
    ...(maximumDurationHours !== undefined ? { maximumDurationHours } : {}),
    ...(minimumQuantity !== undefined ? { minimumQuantity } : {}),
    ...(maximumQuantity !== undefined ? { maximumQuantity } : {}),
  }
}

function buildInitialForm(offer?: BookingOffer): OfferFormState {
  if (!offer) {
    return { ...EMPTY_FORM, terms: [''] }
  }

  const record = toRecord(offer)
  const discount = toRecord(record.discount)
  const eligibility = toRecord(record.eligibilityRules)

  const discountType =
    readString(discount, 'type') === 'FIXED_AMOUNT' ? 'FIXED_AMOUNT' : 'PERCENTAGE'

  const terms = readArray(record, 'terms')

  return {
    title: readString(record, 'title'),
    code: readString(record, 'code'),
    description: readString(record, 'description'),
    discountType,
    percentage: readString(discount, 'percentage'),
    maximumDiscount:
      readOptionalNumber(discount, 'maximumDiscountMinor') !== undefined
        ? String(readNumber(discount, 'maximumDiscountMinor') / 100)
        : '',
    fixedAmount:
      readOptionalNumber(discount, 'amountMinor') !== undefined
        ? String(readNumber(discount, 'amountMinor') / 100)
        : '',
    currency: readString(record, 'currency', readString(discount, 'currency', 'INR')),
    minimumSubtotal:
      readOptionalNumber(record, 'minimumSubtotalMinor') !== undefined
        ? String(readNumber(record, 'minimumSubtotalMinor') / 100)
        : '',
    terms: terms.length ? terms : [''],
    startsAt: toDateTimeInput(record.startsAt),
    endsAt: toDateTimeInput(record.endsAt),
    globalLimit: readString(record, 'globalLimit'),
    perCustomerLimit: readString(record, 'perCustomerLimit', '1'),
    displayOrder: readString(record, 'displayOrder', '0'),
    active: readBoolean(record, 'active', true),
    categoryIds: joinValues(eligibility.categoryIds),
    taskIds: joinValues(eligibility.taskIds),
    packageIds: joinValues(eligibility.packageIds),
    pricingModels: joinValues(eligibility.pricingModels),
    bookingModes: joinValues(eligibility.bookingModes),
    minimumDurationHours: readString(eligibility, 'minimumDurationHours'),
    maximumDurationHours: readString(eligibility, 'maximumDurationHours'),
    minimumQuantity: readString(eligibility, 'minimumQuantity'),
    maximumQuantity: readString(eligibility, 'maximumQuantity'),
  }
}

function buildOfferPayload(form: OfferFormState): BookingOfferPayloadWithCode {
  const discount: CreateBookingOfferPayload['discount'] =
    form.discountType === 'PERCENTAGE'
      ? {
          type: 'PERCENTAGE',
          percentage: Number(form.percentage),
          ...(form.maximumDiscount.trim()
            ? {
                maximumDiscountMinor: toMinorUnits(form.maximumDiscount),
              }
            : {}),
        }
      : {
          type: 'FIXED_AMOUNT',
          amountMinor: toMinorUnits(form.fixedAmount),
          currency: form.currency,
        }

  const eligibilityRules: CreateBookingOfferPayload['eligibilityRules'] = {
    ...(form.categoryIds.trim()
      ? { categoryIds: parseNumberList(form.categoryIds, 'Category IDs') }
      : {}),
    ...(form.taskIds.trim() ? { taskIds: parseNumberList(form.taskIds, 'Task IDs') } : {}),
    ...(form.packageIds.trim() ? { packageIds: splitValues(form.packageIds) } : {}),
    ...(form.pricingModels.trim()
      ? { pricingModels: parseEnumList(form.pricingModels, PRICING_MODE_VALUES, 'Pricing models') }
      : {}),
    ...(form.bookingModes.trim()
      ? { bookingModes: parseEnumList(form.bookingModes, BOOKING_MODE_VALUES, 'Booking modes') }
      : {}),
    ...(form.minimumDurationHours.trim()
      ? { minimumDurationHours: Number(form.minimumDurationHours) }
      : {}),
    ...(form.maximumDurationHours.trim()
      ? { maximumDurationHours: Number(form.maximumDurationHours) }
      : {}),
    ...(form.minimumQuantity.trim() ? { minimumQuantity: Number(form.minimumQuantity) } : {}),
    ...(form.maximumQuantity.trim() ? { maximumQuantity: Number(form.maximumQuantity) } : {}),
  }

  return {
    title: form.title.trim(),
    description: form.description.trim(),
    terms: form.terms.map((term) => term.trim()).filter(Boolean),
    active: form.active,
    displayOrder: Number(form.displayOrder || 0),
    currency: form.currency,
    minimumSubtotalMinor: toMinorUnits(form.minimumSubtotal),
    discount,
    eligibilityRules,
    startsAt: toApiDate(form.startsAt),
    endsAt: toApiDate(form.endsAt),
    globalLimit: form.globalLimit.trim() ? Number(form.globalLimit) : null,
    perCustomerLimit: form.perCustomerLimit.trim() ? Number(form.perCustomerLimit) : null,
    code: form.code.trim().toUpperCase(),
  }
}

function StatusBadge({ active }: { active: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
        active ? 'bg-emerald-500/10 text-emerald-600' : 'bg-slate-500/10 text-slate-500'
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${active ? 'bg-emerald-500' : 'bg-slate-400'}`} />
      {active ? 'Active' : 'Inactive'}
    </span>
  )
}

function Modal({
  title,
  description,
  onClose,
  children,
  wide = false,
}: {
  title: string
  description?: string
  onClose: () => void
  children: ReactNode
  wide?: boolean
}) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/55 p-3 backdrop-blur-[2px] sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`flex max-h-[92vh] w-full flex-col overflow-hidden rounded-2xl border border-[var(--border-color,#e9e5f2)] bg-[var(--card-bg,#fff)] shadow-2xl ${
          wide ? 'max-w-4xl' : 'max-w-xl'
        }`}
      >
        <header className="flex items-start justify-between gap-4 border-b border-[var(--border-color,#e9e5f2)] px-5 py-4 sm:px-6">
          <div>
            <h2 className="text-lg font-semibold text-[var(--text-primary,#25243a)]">{title}</h2>

            {description && <p className={`mt-1 text-sm ${mutedClass}`}>{description}</p>}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-lg p-2 text-[var(--text-secondary,#77758a)] transition hover:bg-black/5"
          >
            <X size={18} />
          </button>
        </header>

        <div className="min-h-0 overflow-y-auto px-5 py-5 sm:px-6">{children}</div>
      </section>
    </div>
  )
}

function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      {children}
      {hint && <p className={`mt-1 text-xs ${mutedClass}`}>{hint}</p>}
    </div>
  )
}

function BookingOffers() {
  const [offers, setOffers] = useState<BookingOffer[]>([])
  const [pageData, setPageData] = useState<PromotionPage<BookingOffer> | null>(null)

  const [page, setPage] = useState(0)
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'ACTIVE' | 'INACTIVE'>('ALL')

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [modal, setModal] = useState<'create' | 'edit' | 'view' | 'redemptions' | null>(null)

  const [selectedOffer, setSelectedOffer] = useState<BookingOffer | null>(null)

  const [form, setForm] = useState<OfferFormState>(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')

  const [redemptions, setRedemptions] = useState<BookingOfferRedemption[]>([])
  const [redemptionPage, setRedemptionPage] = useState(0)
  const [redemptionPageData, setRedemptionPageData] =
    useState<PromotionPage<BookingOfferRedemption> | null>(null)
  const [redemptionsLoading, setRedemptionsLoading] = useState(false)
  const [redemptionsError, setRedemptionsError] = useState('')

  const loadOffers = useCallback(async () => {
    setLoading(true)
    setError('')

    try {
      const params: PromotionListParams = {
        page,
        size: PAGE_SIZE,
        ...(search ? { search } : {}),
        ...(statusFilter === 'ALL' ? {} : { active: statusFilter === 'ACTIVE' }),
      }

      const result = await fetchBookingOffersPage(params)

      setPageData(result)
      setOffers(result.content ?? [])
    } catch (requestError) {
      setError(getErrorMessage(requestError))
      setOffers([])
      setPageData(null)
    } finally {
      setLoading(false)
    }
  }, [page, search, statusFilter])

  useEffect(() => {
    void loadOffers()
  }, [loadOffers])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPage(0)
      setSearch(searchInput.trim())
    }, 350)

    return () => window.clearTimeout(timer)
  }, [searchInput])

  const totalOffers = pageData?.totalElements ?? offers.length
  const totalPages = pageData?.totalPages ?? 1

  const activeCount = useMemo(() => offers.filter(getOfferStatus).length, [offers])

  const updateForm = <K extends keyof OfferFormState>(key: K, value: OfferFormState[K]) => {
    setForm((current) => ({
      ...current,
      [key]: value,
    }))
  }

  const openCreateModal = () => {
    setSelectedOffer(null)
    setForm(buildInitialForm())
    setFormError('')
    setModal('create')
  }

  const openEditModal = async (offer: BookingOffer) => {
    setSelectedOffer(offer)
    setForm(buildInitialForm(offer))
    setFormError('')
    setModal('edit')

    const id = getOfferId(offer)

    if (!id) return

    try {
      const latestOffer = await fetchBookingOffer(id)

      setSelectedOffer(latestOffer)
      setForm(buildInitialForm(latestOffer))
    } catch (requestError) {
      setFormError(
        `Could not refresh the offer details. The available list data is shown. ${getErrorMessage(requestError)}`,
      )
    }
  }

  const openViewModal = async (offer: BookingOffer) => {
    setSelectedOffer(offer)
    setModal('view')

    const id = getOfferId(offer)

    if (!id) return

    try {
      const latestOffer = await fetchBookingOffer(id)
      setSelectedOffer(latestOffer)
    } catch {
      // Keep the list record available for viewing.
    }
  }

  const loadRedemptions = async (offerId: string, nextPage: number) => {
    if (!offerId) {
      setRedemptionsError('The selected offer does not have a valid ID.')
      return
    }

    setRedemptionsLoading(true)
    setRedemptionsError('')

    try {
      const result = await fetchOfferRedemptionsPage(offerId, {
        page: nextPage,
        size: PAGE_SIZE,
      })

      setRedemptionPageData(result)
      setRedemptions(result.content ?? [])
      setRedemptionPage(nextPage)
    } catch (requestError) {
      setRedemptionsError(getErrorMessage(requestError))
      setRedemptions([])
      setRedemptionPageData(null)
    } finally {
      setRedemptionsLoading(false)
    }
  }

  const openRedemptions = async (offer: BookingOffer) => {
    setSelectedOffer(offer)
    setRedemptions([])
    setRedemptionPage(0)
    setRedemptionPageData(null)
    setRedemptionsError('')
    setModal('redemptions')

    await loadRedemptions(getOfferId(offer), 0)
  }

  const validateForm = (): string => {
    if (!form.title.trim()) return 'Please enter an offer title.'
    if (!form.code.trim()) return 'Please enter an offer code.'

    if (!/^[A-Z0-9_-]+$/i.test(form.code.trim())) {
      return 'Offer code can contain only letters, numbers, hyphens and underscores.'
    }

    if (!form.currency.trim()) {
      return 'Please select a currency.'
    }

    if (
      form.discountType === 'PERCENTAGE' &&
      (!form.percentage.trim() ||
        !Number.isFinite(Number(form.percentage)) ||
        Number(form.percentage) <= 0 ||
        Number(form.percentage) > 100)
    ) {
      return 'Enter a percentage between 0.01 and 100.'
    }

    if (
      form.discountType === 'FIXED_AMOUNT' &&
      (!form.fixedAmount.trim() ||
        !Number.isFinite(Number(form.fixedAmount)) ||
        Number(form.fixedAmount) <= 0)
    ) {
      return 'Enter a valid fixed discount amount greater than zero.'
    }

    const nonNegativeFields: Array<{
      label: string
      value: string
    }> = [
      { label: 'Maximum discount', value: form.maximumDiscount },
      { label: 'Minimum booking amount', value: form.minimumSubtotal },
      { label: 'Minimum duration', value: form.minimumDurationHours },
      { label: 'Maximum duration', value: form.maximumDurationHours },
      { label: 'Minimum quantity', value: form.minimumQuantity },
      { label: 'Maximum quantity', value: form.maximumQuantity },
    ]

    for (const field of nonNegativeFields) {
      if (
        field.value.trim() &&
        (!Number.isFinite(Number(field.value)) || Number(field.value) < 0)
      ) {
        return `${field.label} must be a valid non-negative number.`
      }
    }

    if (
      form.discountType === 'PERCENTAGE' &&
      form.maximumDiscount.trim() &&
      Number(form.maximumDiscount) <= 0
    ) {
      return 'Maximum discount must be greater than zero when provided.'
    }

    if (
      form.minimumDurationHours.trim() &&
      form.maximumDurationHours.trim() &&
      Number(form.maximumDurationHours) < Number(form.minimumDurationHours)
    ) {
      return 'Maximum duration cannot be less than minimum duration.'
    }

    if (form.minimumQuantity.trim() && !Number.isInteger(Number(form.minimumQuantity))) {
      return 'Minimum quantity must be a whole number.'
    }

    if (form.maximumQuantity.trim() && !Number.isInteger(Number(form.maximumQuantity))) {
      return 'Maximum quantity must be a whole number.'
    }

    if (
      form.minimumQuantity.trim() &&
      form.maximumQuantity.trim() &&
      Number(form.maximumQuantity) < Number(form.minimumQuantity)
    ) {
      return 'Maximum quantity cannot be less than minimum quantity.'
    }

    if (
      form.globalLimit.trim() &&
      (!Number.isInteger(Number(form.globalLimit)) || Number(form.globalLimit) < 1)
    ) {
      return 'Global usage limit must be a positive whole number.'
    }

    if (
      form.perCustomerLimit.trim() &&
      (!Number.isInteger(Number(form.perCustomerLimit)) || Number(form.perCustomerLimit) < 1)
    ) {
      return 'Per-customer limit must be a positive whole number.'
    }

    if (
      form.displayOrder.trim() &&
      (!Number.isInteger(Number(form.displayOrder)) || Number(form.displayOrder) < 0)
    ) {
      return 'Display order must be zero or a positive whole number.'
    }

    if (form.startsAt && Number.isNaN(new Date(form.startsAt).getTime())) {
      return 'Please enter a valid start date.'
    }

    if (form.endsAt && Number.isNaN(new Date(form.endsAt).getTime())) {
      return 'Please enter a valid end date.'
    }

    if (
      form.startsAt &&
      form.endsAt &&
      new Date(form.endsAt).getTime() < new Date(form.startsAt).getTime()
    ) {
      return 'The end date cannot be earlier than the start date.'
    }

    return ''
  }

  const handleSave = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormError('')

    const validationError = validateForm()

    if (validationError) {
      setFormError(validationError)
      return
    }

    setSaving(true)

    try {
      const payload = buildOfferPayload(form)

      if (modal === 'edit' && selectedOffer) {
        const id = getOfferId(selectedOffer)
        const record = toRecord(selectedOffer)
        const versionValue = record.expectedVersion ?? record.version
        const expectedVersion = Number(versionValue)

        if (!id) {
          throw new Error('The selected offer does not have a valid ID.')
        }

        if (
          versionValue === undefined ||
          versionValue === null ||
          !Number.isInteger(expectedVersion) ||
          expectedVersion < 0
        ) {
          throw new Error(
            'The offer version is missing or invalid. Refresh the offer and try again.',
          )
        }

        const updatePayload: UpdateBookingOfferPayload = {
          ...payload,
          expectedVersion,
        }

        await updateBookingOffer(id, updatePayload)
      } else {
        await createBookingOffer(payload)
      }

      setModal(null)
      setSelectedOffer(null)
      setForm(buildInitialForm())

      await loadOffers()
    } catch (saveError) {
      setFormError(getErrorMessage(saveError))
    } finally {
      setSaving(false)
    }
  }

  const handleToggleStatus = async (offer: BookingOffer) => {
    const active = getOfferStatus(offer)
    const id = getOfferId(offer)
    const record = toRecord(offer)

    if (!id) {
      setError('The selected offer does not have a valid ID.')
      return
    }

    const versionValue = record.expectedVersion ?? record.version
    const expectedVersion = Number(versionValue)

    if (
      versionValue === undefined ||
      versionValue === null ||
      !Number.isInteger(expectedVersion) ||
      expectedVersion < 0
    ) {
      setError(
        'The offer version is missing or invalid. Refresh the list before changing its status.',
      )
      return
    }

    const discountRecord = toRecord(record.discount)
    const discountType = readString(discountRecord, 'type')

    let discount: CreateBookingOfferPayload['discount']

    if (discountType === 'PERCENTAGE') {
      const percentage = readNumber(discountRecord, 'percentage', Number.NaN)

      if (!Number.isFinite(percentage) || percentage <= 0 || percentage > 100) {
        setError('The offer percentage is invalid.')
        return
      }

      const maximumDiscountMinor = readOptionalNumber(discountRecord, 'maximumDiscountMinor')

      if (maximumDiscountMinor !== undefined && maximumDiscountMinor < 0) {
        setError('The maximum discount amount is invalid.')
        return
      }

      discount = {
        type: 'PERCENTAGE',
        percentage,
        ...(maximumDiscountMinor !== undefined ? { maximumDiscountMinor } : {}),
      }
    } else if (discountType === 'FIXED_AMOUNT') {
      const amountMinor = readNumber(discountRecord, 'amountMinor', Number.NaN)

      const currency = readString(discountRecord, 'currency', readString(record, 'currency', 'INR'))

      if (!Number.isFinite(amountMinor) || amountMinor <= 0 || !currency.trim()) {
        setError('The fixed discount amount or currency is invalid.')
        return
      }

      discount = {
        type: 'FIXED_AMOUNT',
        amountMinor,
        currency,
      }
    } else {
      setError(
        'The offer discount details are missing or invalid. Refresh the offer before changing its status.',
      )
      return
    }

    const confirmed = window.confirm(
      active ? `Deactivate "${getOfferTitle(offer)}"?` : `Activate "${getOfferTitle(offer)}"?`,
    )

    if (!confirmed) return

    setError('')

    try {
      const updatePayload: UpdateBookingOfferPayload = {
        title: readString(record, 'title'),
        description: readString(record, 'description'),
        terms: readArray(record, 'terms'),
        active: !active,
        displayOrder: readNumber(record, 'displayOrder'),
        currency: readString(record, 'currency', 'INR'),
        minimumSubtotalMinor: readNumber(record, 'minimumSubtotalMinor'),
        discount,
        eligibilityRules: getEligibilityRules(record.eligibilityRules),
        startsAt: typeof record.startsAt === 'string' ? record.startsAt : null,
        endsAt: typeof record.endsAt === 'string' ? record.endsAt : null,
        globalLimit:
          record.globalLimit === null || record.globalLimit === undefined
            ? null
            : readNumber(record, 'globalLimit'),
        perCustomerLimit:
          record.perCustomerLimit === null || record.perCustomerLimit === undefined
            ? null
            : readNumber(record, 'perCustomerLimit'),
        expectedVersion,
      }

      await updateBookingOffer(id, updatePayload)

      await loadOffers()
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    }
  }

  const closeModal = () => {
    if (saving) return

    setModal(null)
    setSelectedOffer(null)
    setFormError('')
  }

  const selectedRecord = selectedOffer ? toRecord(selectedOffer) : {}

  return (
    <div className="min-h-full space-y-6 p-4 text-[var(--text-primary,#25243a)] sm:p-6 lg:p-7">
      <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--primary-color-soft,rgba(81,69,165,.12))] text-[var(--primary-color,#5145a5)]">
            <TicketPercent size={22} />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight">Booking Offers</h1>
            <p className={`mt-1 text-sm ${mutedClass}`}>
              Create, manage and review customer booking offers.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void loadOffers()}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-color,#e9e5f2)] bg-[var(--card-bg,#fff)] px-4 py-2.5 text-sm font-semibold transition hover:bg-black/[0.03] disabled:opacity-60"
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>

          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary-color,#5145a5)] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
          >
            <Plus size={17} />
            Create offer
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className={`${panelClass} flex items-center gap-4 p-5`}>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500">
            <Gift size={21} />
          </div>
          <div>
            <p className={`text-sm ${mutedClass}`}>Total offers</p>
            <p className="mt-1 text-2xl font-bold tabular-nums">{totalOffers}</p>
          </div>
        </div>

        <div className={`${panelClass} flex items-center gap-4 p-5`}>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
            <CheckCircle2 size={21} />
          </div>
          <div>
            <p className={`text-sm ${mutedClass}`}>Active on this page</p>
            <p className="mt-1 text-2xl font-bold tabular-nums">{activeCount}</p>
          </div>
        </div>

        <div className={`${panelClass} flex items-center gap-4 p-5 sm:col-span-2 xl:col-span-1`}>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
            <ShieldCheck size={21} />
          </div>
          <div>
            <p className={`text-sm ${mutedClass}`}>Funding information</p>
            <p className="mt-1 text-sm font-semibold">Platform-funded · Approval required</p>
          </div>
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-4">
        <ShieldCheck size={19} className="mt-0.5 shrink-0 text-amber-600" />
        <div>
          <p className="text-sm font-semibold">Offer funding and payout protection</p>
          <p className={`mt-1 text-sm leading-relaxed ${mutedClass}`}>
            Offers are platform-funded. Helper payout remains protected. Financial policy approval
            and activation are handled outside this page.
          </p>
        </div>
      </div>

      <section className={`${panelClass} p-4`}>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <Search
              size={17}
              className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${mutedClass}`}
            />
            <input
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search offer title or code..."
              className={`${inputClass} pl-10`}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-sm ${mutedClass}`}>Status:</span>
            <select
              value={statusFilter}
              onChange={(event) => {
                setPage(0)
                setStatusFilter(event.target.value as 'ALL' | 'ACTIVE' | 'INACTIVE')
              }}
              className={`${inputClass} min-w-36`}
            >
              <option value="ALL">All offers</option>
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </select>
          </div>
        </div>
      </section>

      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/[0.06] p-4 text-sm text-red-600">
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <div className="flex-1">{error}</div>
          <button
            type="button"
            onClick={() => void loadOffers()}
            className="font-semibold underline underline-offset-2"
          >
            Retry
          </button>
        </div>
      )}

      <section className={`${panelClass} overflow-hidden`}>
        <div className="flex flex-col gap-2 border-b border-[var(--border-color,#e9e5f2)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold">Offers list</h2>
            <p className={`mt-1 text-xs ${mutedClass}`}>
              Review offer details, edit settings and inspect redemptions.
            </p>
          </div>
          <span className={`text-xs ${mutedClass}`}>{totalOffers} total records</span>
        </div>

        {loading ? (
          <div className="flex min-h-64 flex-col items-center justify-center gap-3">
            <Loader2 size={27} className="animate-spin text-[var(--primary-color,#5145a5)]" />
            <p className={`text-sm ${mutedClass}`}>Loading booking offers...</p>
          </div>
        ) : offers.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--primary-color-soft,rgba(81,69,165,.12))] text-[var(--primary-color,#5145a5)]">
              <TicketPercent size={22} />
            </div>
            <h3 className="font-semibold">No booking offers found</h3>
            <p className={`mt-1 max-w-sm text-sm ${mutedClass}`}>
              {search || statusFilter !== 'ALL'
                ? 'Try changing your search or status filter.'
                : 'Create your first booking offer to get started.'}
            </p>
            {!search && statusFilter === 'ALL' && (
              <button
                type="button"
                onClick={openCreateModal}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[var(--primary-color,#5145a5)] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Plus size={16} />
                Create offer
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left text-sm">
                <thead className="bg-[var(--table-header-bg,rgba(127,127,127,.05))]">
                  <tr className="text-xs uppercase tracking-wide text-[var(--text-secondary,#77758a)]">
                    <th className="px-5 py-3 font-semibold">Offer</th>
                    <th className="px-5 py-3 font-semibold">Discount</th>
                    <th className="px-5 py-3 font-semibold">Validity</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                    <th className="px-5 py-3 text-right font-semibold">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[var(--border-color,#e9e5f2)]">
                  {offers.map((offer) => {
                    const active = getOfferStatus(offer)
                    const record = toRecord(offer)

                    return (
                      <tr
                        key={getOfferId(offer) || getOfferTitle(offer)}
                        className="transition hover:bg-black/[0.02]"
                      >
                        <td className="px-5 py-4">
                          <div className="font-semibold">{getOfferTitle(offer)}</div>
                          <div className={`mt-1 text-xs ${mutedClass}`}>
                            Code:{' '}
                            <span className="font-semibold tracking-wide">
                              {getOfferCode(offer)}
                            </span>
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <span className="font-semibold">{getOfferDiscount(offer)}</span>
                          <p className={`mt-1 text-xs ${mutedClass}`}>
                            {readString(record, 'description') || 'Booking offer'}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-1.5">
                            <CalendarDays size={14} className={mutedClass} />
                            <span className="text-xs">{formatDate(record.startsAt)}</span>
                          </div>
                          <div className={`mt-1 text-xs ${mutedClass}`}>
                            to {formatDate(record.endsAt)}
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <StatusBadge active={active} />
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex justify-end gap-1">
                            <button
                              type="button"
                              title="View offer"
                              aria-label="View offer"
                              onClick={() => void openViewModal(offer)}
                              className="rounded-lg p-2 text-[var(--text-secondary,#77758a)] transition hover:bg-[var(--primary-color-soft,rgba(81,69,165,.12))] hover:text-[var(--primary-color,#5145a5)]"
                            >
                              <Eye size={16} />
                            </button>

                            <button
                              type="button"
                              title="Edit offer"
                              aria-label="Edit offer"
                              onClick={() => void openEditModal(offer)}
                              className="rounded-lg p-2 text-[var(--text-secondary,#77758a)] transition hover:bg-[var(--primary-color-soft,rgba(81,69,165,.12))] hover:text-[var(--primary-color,#5145a5)]"
                            >
                              <Pencil size={16} />
                            </button>

                            <button
                              type="button"
                              title="Redemption history"
                              aria-label="Redemption history"
                              onClick={() => void openRedemptions(offer)}
                              className="rounded-lg p-2 text-[var(--text-secondary,#77758a)] transition hover:bg-[var(--primary-color-soft,rgba(81,69,165,.12))] hover:text-[var(--primary-color,#5145a5)]"
                            >
                              <Clock3 size={16} />
                            </button>

                            <button
                              type="button"
                              title={active ? 'Deactivate offer' : 'Activate offer'}
                              aria-label={active ? 'Deactivate offer' : 'Activate offer'}
                              onClick={() => void handleToggleStatus(offer)}
                              className={`rounded-lg p-2 transition ${
                                active
                                  ? 'text-red-500 hover:bg-red-500/10'
                                  : 'text-emerald-600 hover:bg-emerald-500/10'
                              }`}
                            >
                              {active ? <Trash2 size={16} /> : <CheckCircle2 size={16} />}
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col gap-3 border-t border-[var(--border-color,#e9e5f2)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className={`text-xs ${mutedClass}`}>
                Page {page + 1} of {Math.max(totalPages, 1)} · {totalOffers} records
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={page <= 0}
                  onClick={() => setPage((current) => Math.max(0, current - 1))}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-color,#e9e5f2)] px-3 py-2 text-xs font-semibold transition hover:bg-black/[0.03] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft size={15} />
                  Previous
                </button>

                <button
                  type="button"
                  disabled={page + 1 >= totalPages}
                  onClick={() =>
                    setPage((current) => Math.min(Math.max(totalPages - 1, 0), current + 1))
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-color,#e9e5f2)] px-3 py-2 text-xs font-semibold transition hover:bg-black/[0.03] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
          </>
        )}
      </section>

      {(modal === 'create' || modal === 'edit') && (
        <Modal
          wide
          title={modal === 'create' ? 'Create booking offer' : 'Edit booking offer'}
          description="Configure the discount, eligibility, terms and usage limits."
          onClose={closeModal}
        >
          <form onSubmit={handleSave} className="space-y-6">
            <section>
              <h3 className="mb-3 text-sm font-semibold">Basic information</h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Offer title *">
                  <input
                    required
                    value={form.title}
                    onChange={(event) => updateForm('title', event.target.value)}
                    placeholder="Example: Welcome booking offer"
                    className={inputClass}
                  />
                </Field>

                <Field label="Offer code *">
                  <input
                    required
                    value={form.code}
                    onChange={(event) => updateForm('code', event.target.value.toUpperCase())}
                    placeholder="WELCOME10"
                    className={`${inputClass} uppercase`}
                  />
                </Field>

                <div className="sm:col-span-2">
                  <Field label="Description">
                    <textarea
                      rows={2}
                      value={form.description}
                      onChange={(event) => updateForm('description', event.target.value)}
                      placeholder="Describe the purpose of this offer."
                      className={inputClass}
                    />
                  </Field>
                </div>

                <Field label="Display order">
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={form.displayOrder}
                    onChange={(event) => updateForm('displayOrder', event.target.value)}
                    className={inputClass}
                  />
                </Field>
              </div>
            </section>

            <div className="border-t border-[var(--border-color,#e9e5f2)]" />

            <section>
              <h3 className="mb-3 text-sm font-semibold">Discount configuration</h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Discount method">
                  <select
                    value={form.discountType}
                    onChange={(event) =>
                      updateForm(
                        'discountType',
                        event.target.value as 'PERCENTAGE' | 'FIXED_AMOUNT',
                      )
                    }
                    className={inputClass}
                  >
                    <option value="PERCENTAGE">Percentage discount</option>
                    <option value="FIXED_AMOUNT">Fixed amount discount</option>
                  </select>
                </Field>

                <Field label="Currency">
                  <select
                    value={form.currency}
                    onChange={(event) => updateForm('currency', event.target.value)}
                    className={inputClass}
                  >
                    <option value="INR">INR – Indian Rupee</option>
                    <option value="USD">USD – US Dollar</option>
                  </select>
                </Field>

                {form.discountType === 'PERCENTAGE' ? (
                  <>
                    <Field label="Discount percentage *">
                      <div className="relative">
                        <input
                          required
                          type="number"
                          min="0.01"
                          max="100"
                          step="0.01"
                          value={form.percentage}
                          onChange={(event) => updateForm('percentage', event.target.value)}
                          placeholder="10"
                          className={`${inputClass} pr-10`}
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
                          %
                        </span>
                      </div>
                    </Field>

                    <Field
                      label="Maximum discount"
                      hint="Optional cap, entered in the selected currency."
                    >
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={form.maximumDiscount}
                        onChange={(event) => updateForm('maximumDiscount', event.target.value)}
                        placeholder="500"
                        className={inputClass}
                      />
                    </Field>
                  </>
                ) : (
                  <Field label="Fixed discount amount *">
                    <input
                      required
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={form.fixedAmount}
                      onChange={(event) => updateForm('fixedAmount', event.target.value)}
                      placeholder="100"
                      className={inputClass}
                    />
                  </Field>
                )}

                <Field
                  label="Minimum booking amount"
                  hint="Entered in the selected currency and converted to minor units."
                >
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.minimumSubtotal}
                    onChange={(event) => updateForm('minimumSubtotal', event.target.value)}
                    placeholder="500"
                    className={inputClass}
                  />
                </Field>
              </div>
            </section>

            <div className="border-t border-[var(--border-color,#e9e5f2)]" />

            <section>
              <h3 className="mb-1 text-sm font-semibold">Eligibility rules</h3>
              <p className={`mb-4 text-xs ${mutedClass}`}>
                Leave a field blank when that restriction should not apply. Enter multiple IDs or
                values separated by commas.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Category IDs">
                  <input
                    value={form.categoryIds}
                    onChange={(event) => updateForm('categoryIds', event.target.value)}
                    placeholder="category-id-1, category-id-2"
                    className={inputClass}
                  />
                </Field>

                <Field label="Task IDs">
                  <input
                    value={form.taskIds}
                    onChange={(event) => updateForm('taskIds', event.target.value)}
                    placeholder="task-id-1, task-id-2"
                    className={inputClass}
                  />
                </Field>

                <Field label="Package IDs">
                  <input
                    value={form.packageIds}
                    onChange={(event) => updateForm('packageIds', event.target.value)}
                    placeholder="package-id-1, package-id-2"
                    className={inputClass}
                  />
                </Field>

                <Field label="Pricing models">
                  <input
                    value={form.pricingModels}
                    onChange={(event) => updateForm('pricingModels', event.target.value)}
                    placeholder="HOURLY, FIXED"
                    className={inputClass}
                  />
                </Field>

                <Field label="Booking modes">
                  <input
                    value={form.bookingModes}
                    onChange={(event) => updateForm('bookingModes', event.target.value)}
                    placeholder="INSTANT, SCHEDULED"
                    className={inputClass}
                  />
                </Field>

                <Field label="Minimum duration (hours)">
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    value={form.minimumDurationHours}
                    onChange={(event) => updateForm('minimumDurationHours', event.target.value)}
                    placeholder="Minimum hours"
                    className={inputClass}
                  />
                </Field>

                <Field label="Maximum duration (hours)">
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    value={form.maximumDurationHours}
                    onChange={(event) => updateForm('maximumDurationHours', event.target.value)}
                    placeholder="Maximum hours"
                    className={inputClass}
                  />
                </Field>

                <Field label="Minimum quantity">
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={form.minimumQuantity}
                    onChange={(event) => updateForm('minimumQuantity', event.target.value)}
                    className={inputClass}
                  />
                </Field>

                <Field label="Maximum quantity">
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={form.maximumQuantity}
                    onChange={(event) => updateForm('maximumQuantity', event.target.value)}
                    className={inputClass}
                  />
                </Field>
              </div>
            </section>

            <div className="border-t border-[var(--border-color,#e9e5f2)]" />

            <section>
              <div className="mb-3 flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold">Offer terms</h3>
                  <p className={`mt-1 text-xs ${mutedClass}`}>Add each term as a separate item.</p>
                </div>

                <button
                  type="button"
                  onClick={() => updateForm('terms', [...form.terms, ''])}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-color,#e9e5f2)] px-3 py-2 text-xs font-semibold text-[var(--primary-color,#5145a5)] transition hover:bg-[var(--primary-color-soft,rgba(81,69,165,.12))]"
                >
                  <Plus size={14} />
                  Add term
                </button>
              </div>

              <div className="space-y-2">
                {form.terms.map((term, index) => (
                  <div key={`term-${index}`} className="flex items-center gap-2">
                    <input
                      value={term}
                      onChange={(event) => {
                        const nextTerms = [...form.terms]
                        nextTerms[index] = event.target.value
                        updateForm('terms', nextTerms)
                      }}
                      placeholder={`Enter term ${index + 1}`}
                      className={inputClass}
                    />

                    <button
                      type="button"
                      disabled={form.terms.length === 1}
                      onClick={() =>
                        updateForm(
                          'terms',
                          form.terms.filter((_, itemIndex) => itemIndex !== index),
                        )
                      }
                      aria-label={`Remove term ${index + 1}`}
                      className="rounded-lg p-2.5 text-red-500 transition hover:bg-red-500/10 disabled:opacity-30"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </section>

            <div className="border-t border-[var(--border-color,#e9e5f2)]" />

            <section>
              <h3 className="mb-3 text-sm font-semibold">Usage limits and validity</h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Global usage limit">
                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={form.globalLimit}
                    onChange={(event) => updateForm('globalLimit', event.target.value)}
                    placeholder="Unlimited if blank"
                    className={inputClass}
                  />
                </Field>

                <Field label="Per-customer usage limit">
                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={form.perCustomerLimit}
                    onChange={(event) => updateForm('perCustomerLimit', event.target.value)}
                    placeholder="1"
                    className={inputClass}
                  />
                </Field>

                <Field label="Start date">
                  <input
                    type="datetime-local"
                    value={form.startsAt}
                    onChange={(event) => updateForm('startsAt', event.target.value)}
                    className={inputClass}
                  />
                </Field>

                <Field label="End date">
                  <input
                    type="datetime-local"
                    value={form.endsAt}
                    onChange={(event) => updateForm('endsAt', event.target.value)}
                    className={inputClass}
                  />
                </Field>
              </div>

              <label className="mt-4 flex cursor-pointer items-center gap-3 rounded-xl border border-[var(--border-color,#e9e5f2)] p-3.5">
                <input
                  type="checkbox"
                  checked={form.active}
                  onChange={(event) => updateForm('active', event.target.checked)}
                  className="h-4 w-4 accent-[var(--primary-color,#5145a5)]"
                />
                <span>
                  <span className="block text-sm font-semibold">Offer active</span>
                  <span className={`mt-0.5 block text-xs ${mutedClass}`}>
                    Controls the offer's active status only.
                  </span>
                </span>
              </label>
            </section>

            {formError && (
              <div className="flex items-start gap-2 rounded-xl border border-red-500/20 bg-red-500/[0.06] p-3 text-sm text-red-600">
                <AlertCircle size={17} className="mt-0.5 shrink-0" />
                {formError}
              </div>
            )}

            <div className="flex flex-col-reverse gap-2 border-t border-[var(--border-color,#e9e5f2)] pt-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                disabled={saving}
                onClick={closeModal}
                className="rounded-xl border border-[var(--border-color,#e9e5f2)] px-5 py-2.5 text-sm font-semibold transition hover:bg-black/[0.03] disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary-color,#5145a5)] px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-60"
              >
                {saving ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <CheckCircle2 size={16} />
                )}
                {saving ? 'Saving...' : modal === 'create' ? 'Create offer' : 'Save changes'}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {modal === 'view' && selectedOffer && (
        <Modal
          title="Offer details"
          description="Review the selected booking offer."
          onClose={closeModal}
        >
          <div className="space-y-5">
            <div className="rounded-xl bg-[var(--primary-color-soft,rgba(81,69,165,.12))] p-4">
              <p className={`text-xs font-semibold uppercase tracking-wide ${mutedClass}`}>
                Offer code
              </p>
              <div className="mt-1 flex items-center justify-between gap-3">
                <span className="text-xl font-bold tracking-wider">
                  {getOfferCode(selectedOffer)}
                </span>
                <StatusBadge active={getOfferStatus(selectedOffer)} />
              </div>
            </div>

            <div>
              <p className={`text-xs ${mutedClass}`}>Offer title</p>
              <p className="mt-1 font-semibold">{getOfferTitle(selectedOffer)}</p>
            </div>

            <div>
              <p className={`text-xs ${mutedClass}`}>Description</p>
              <p className="mt-1 text-sm">{readString(selectedRecord, 'description') || '—'}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className={`text-xs ${mutedClass}`}>Discount</p>
                <p className="mt-1 font-semibold">{getOfferDiscount(selectedOffer)}</p>
              </div>

              <div>
                <p className={`text-xs ${mutedClass}`}>Minimum booking</p>
                <p className="mt-1 font-semibold">
                  {formatMoney(
                    readNumber(selectedRecord, 'minimumSubtotalMinor'),
                    readString(selectedRecord, 'currency', 'INR'),
                  )}
                </p>
              </div>

              <div>
                <p className={`text-xs ${mutedClass}`}>Start date</p>
                <p className="mt-1 text-sm font-medium">{formatDate(selectedRecord.startsAt)}</p>
              </div>

              <div>
                <p className={`text-xs ${mutedClass}`}>End date</p>
                <p className="mt-1 text-sm font-medium">{formatDate(selectedRecord.endsAt)}</p>
              </div>

              <div>
                <p className={`text-xs ${mutedClass}`}>Global usage limit</p>
                <p className="mt-1 text-sm font-medium">
                  {readString(selectedRecord, 'globalLimit') || 'Unlimited'}
                </p>
              </div>

              <div>
                <p className={`text-xs ${mutedClass}`}>Per-customer limit</p>
                <p className="mt-1 text-sm font-medium">
                  {readString(selectedRecord, 'perCustomerLimit') || '—'}
                </p>
              </div>
            </div>

            <div className="border-t border-[var(--border-color,#e9e5f2)] pt-4">
              <p className="mb-2 text-sm font-semibold">Terms</p>
              {readArray(selectedRecord, 'terms').length ? (
                <ul className="list-disc space-y-1 pl-5 text-sm">
                  {readArray(selectedRecord, 'terms').map((term, index) => (
                    <li key={`${index}-${term}`}>{term}</li>
                  ))}
                </ul>
              ) : (
                <p className={`text-sm ${mutedClass}`}>No terms specified.</p>
              )}
            </div>

            <div className="flex justify-end border-t border-[var(--border-color,#e9e5f2)] pt-4">
              <button
                type="button"
                onClick={() => void openEditModal(selectedOffer)}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary-color,#5145a5)] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
              >
                <Pencil size={15} />
                Edit offer
              </button>
            </div>
          </div>
        </Modal>
      )}

      {modal === 'redemptions' && selectedOffer && (
        <Modal
          wide
          title="Redemption history"
          description={`Redemption records for ${getOfferCode(selectedOffer)}.`}
          onClose={closeModal}
        >
          {redemptionsError && (
            <div className="mb-4 flex items-start gap-2 rounded-xl border border-red-500/20 bg-red-500/[0.06] p-3 text-sm text-red-600">
              <AlertCircle size={17} className="mt-0.5 shrink-0" />
              <span>{redemptionsError}</span>
            </div>
          )}

          {redemptionsLoading ? (
            <div className="flex min-h-48 flex-col items-center justify-center gap-3">
              <Loader2 size={25} className="animate-spin text-[var(--primary-color,#5145a5)]" />
              <p className={`text-sm ${mutedClass}`}>Loading redemption history...</p>
            </div>
          ) : redemptions.length === 0 ? (
            <div className="flex min-h-48 flex-col items-center justify-center text-center">
              <Clock3 size={28} className={`mb-3 ${mutedClass}`} />
              <p className="font-semibold">No redemption records found</p>
              <p className={`mt-1 text-sm ${mutedClass}`}>
                This offer does not have redemption records on this page.
              </p>
              {redemptionsError && (
                <button
                  type="button"
                  onClick={() => void loadRedemptions(getOfferId(selectedOffer), redemptionPage)}
                  className="mt-3 text-sm font-semibold text-[var(--primary-color,#5145a5)] underline"
                >
                  Retry
                </button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead className="bg-[var(--table-header-bg,rgba(127,127,127,.05))]">
                  <tr className={`text-xs uppercase tracking-wide ${mutedClass}`}>
                    <th className="px-4 py-3 font-semibold">Redemption</th>
                    <th className="px-4 py-3 font-semibold">Customer</th>
                    <th className="px-4 py-3 font-semibold">Discount</th>
                    <th className="px-4 py-3 font-semibold">Date</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[var(--border-color,#e9e5f2)]">
                  {redemptions.map((redemption, index) => {
                    const record = toRecord(redemption)

                    return (
                      <tr key={readString(record, 'id') || `redemption-${index}`}>
                        <td className="px-4 py-3 font-medium">{readString(record, 'id', '—')}</td>
                        <td className="px-4 py-3">
                          {readString(record, 'customerName') ||
                            readString(record, 'customerId') ||
                            '—'}
                        </td>
                        <td className="px-4 py-3">
                          {readString(record, 'discountAmount') ||
                            (readString(record, 'discountMinor')
                              ? formatMoney(readNumber(record, 'discountMinor'))
                              : '—')}
                        </td>
                        <td className="px-4 py-3">
                          {formatDate(record.redeemedAt || record.createdAt)}
                        </td>
                        <td className="px-4 py-3">
                          <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-600">
                            {readString(record, 'status', 'Recorded')}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}

          <div className="mt-4 flex items-center justify-between border-t border-[var(--border-color,#e9e5f2)] pt-4">
            <p className={`text-xs ${mutedClass}`}>
              {redemptionPageData?.totalElements ?? redemptions.length} redemption records
            </p>

            <div className="flex gap-2">
              <button
                type="button"
                disabled={redemptionPage <= 0 || redemptionsLoading}
                onClick={() => void loadRedemptions(getOfferId(selectedOffer), redemptionPage - 1)}
                className="rounded-lg border border-[var(--border-color,#e9e5f2)] p-2 disabled:opacity-40"
                aria-label="Previous redemption page"
              >
                <ChevronLeft size={16} />
              </button>

              <button
                type="button"
                disabled={
                  redemptionPage + 1 >= (redemptionPageData?.totalPages ?? 1) || redemptionsLoading
                }
                onClick={() => void loadRedemptions(getOfferId(selectedOffer), redemptionPage + 1)}
                className="rounded-lg border border-[var(--border-color,#e9e5f2)] p-2 disabled:opacity-40"
                aria-label="Next redemption page"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}

export default BookingOffers
