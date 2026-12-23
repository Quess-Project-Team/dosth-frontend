import { useCallback, useEffect, useMemo, useState } from 'react'
import type { FormEvent, ComponentType } from 'react'
import { createPortal } from 'react-dom'
import {
  Plus,
  RefreshCw,
  Pencil,
  Eye,
  History,
  X,
  AlertCircle,
  Tag,
  TicketPercent,
  CheckCircle2,
  CalendarDays,
  Percent,
  IndianRupee,
  Save,
  Info,
  Hash,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Clock3,
  Search,
  Gift,
  Copy,
  Ban,
} from 'lucide-react'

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

type IconType = ComponentType<{
  size?: number
  className?: string
  strokeWidth?: number
}>

const primaryButtonClass =
  'bo-primary inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0'

const secondaryButtonClass =
  'inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all duration-200 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'

const inputClass =
  'bo-input w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500'

const labelClass = 'mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-300'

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

function toDateTimeLocal(value?: string | null): string {
  if (!value) return ''

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return ''

  const offset = date.getTimezoneOffset()
  return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 16)
}

function formatDate(value?: string | null): string {
  if (!value) return 'Not specified'

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return value

  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function formatCurrency(value?: number): string {
  return `â‚¹${Number(value ?? 0).toLocaleString('en-IN')}`
}

function getDiscountLabel(offer: BookingOffer): string {
  return offer.discountType === 'PERCENTAGE'
    ? `${offer.discountValue}% OFF`
    : `${formatCurrency(offer.discountValue)} OFF`
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  accent,
}: {
  title: string
  value: number | string
  description: string
  icon: IconType
  accent: 'primary' | 'amber' | 'emerald' | 'slate'
}) {
  const accentStyles = {
    primary: 'bo-stat-primary',
    amber: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300',
    emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300',
    slate: 'bg-slate-100 text-slate-600 dark:bg-slate-700/60 dark:text-slate-300',
  }

  return (
    <div className="bo-card group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-700/80 dark:bg-slate-900">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-slate-100/70 via-transparent to-transparent opacity-60 dark:from-slate-800/40" />

      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {value}
          </p>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{description}</p>
        </div>

        <div className={`rounded-xl p-3 ${accentStyles[accent]}`}>
          <Icon size={21} strokeWidth={2} />
        </div>
      </div>
    </div>
  )
}

function StatusBadge({ active }: { active: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${
        active
          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300'
          : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${active ? 'bg-emerald-500' : 'bg-slate-400'}`} />
      {active ? 'Active' : 'Inactive'}
    </span>
  )
}

export default function BookingOffers() {
  const [offers, setOffers] = useState<BookingOffer[]>([])
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'ACTIVE' | 'INACTIVE'>('ALL')

  const [form, setForm] = useState<CreateBookingOfferPayload>(initialForm)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | number | null>(null)

  const [selectedOffer, setSelectedOffer] = useState<BookingOffer | null>(null)
  const [redemptions, setRedemptions] = useState<BookingOfferRedemption[]>([])
  const [showRedemptions, setShowRedemptions] = useState(false)
  const [historyLoading, setHistoryLoading] = useState(false)

  const loadOffers = useCallback(async () => {
    try {
      setLoading(true)
      setError('')

      const result = await fetchBookingOffers()
      setOffers(result)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadOffers()
  }, [loadOffers])

  useEffect(() => {
    if (!showForm && !selectedOffer && !showRedemptions) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [showForm, selectedOffer, showRedemptions])

  const stats = useMemo(() => {
    const active = offers.filter((offer) => offer.active).length
    const inactive = offers.length - active

    return {
      total: offers.length,
      active,
      inactive,
      activePercentage: offers.length ? Math.round((active / offers.length) * 100) : 0,
    }
  }, [offers])

  const filteredOffers = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()

    return offers.filter((offer) => {
      const matchesSearch =
        !normalizedSearch ||
        offer.title.toLowerCase().includes(normalizedSearch) ||
        offer.code.toLowerCase().includes(normalizedSearch) ||
        (offer.description ?? '').toLowerCase().includes(normalizedSearch)

      const matchesStatus =
        statusFilter === 'ALL' ||
        (statusFilter === 'ACTIVE' && offer.active) ||
        (statusFilter === 'INACTIVE' && !offer.active)

      return matchesSearch && matchesStatus
    })
  }, [offers, search, statusFilter])

  function openCreateForm() {
    setForm({ ...initialForm })
    setEditingId(null)
    setShowForm(true)
    setError('')
    setMessage('')
  }

  function closeForm() {
    if (saving) return

    setShowForm(false)
    setForm({ ...initialForm })
    setEditingId(null)
  }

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
        startDate: toDateTimeLocal(offer.startDate),
        endDate: toDateTimeLocal(offer.endDate),
        usageLimit: offer.usageLimit ?? 100,
      })

      setEditingId(id)
      setShowForm(true)
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }

  function updateField<K extends keyof CreateBookingOfferPayload>(
    field: K,
    value: CreateBookingOfferPayload[K],
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }))
  }

  function validateForm(): boolean {
    if (!form.title.trim()) {
      setError('Please enter an offer title.')
      return false
    }

    if (!form.code.trim()) {
      setError('Please enter an offer code.')
      return false
    }

    if (form.discountValue <= 0 || !Number.isFinite(form.discountValue)) {
      setError('Discount value must be greater than zero.')
      return false
    }

    if (form.discountType === 'PERCENTAGE' && form.discountValue > 100) {
      setError('Percentage discount cannot exceed 100%.')
      return false
    }

    if (
      (form.minBookingAmount ?? 0) < 0 ||
      (form.maxDiscountAmount ?? 0) < 0 ||
      (form.usageLimit ?? 0) < 0
    ) {
      setError('Amounts and usage limit cannot be negative.')
      return false
    }

    if (form.startDate && form.endDate && new Date(form.endDate) <= new Date(form.startDate)) {
      setError('End date must be later than start date.')
      return false
    }

    return true
  }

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

      setShowForm(false)
      setForm({ ...initialForm })
      setEditingId(null)

      await loadOffers()
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  async function openDetails(id: string | number) {
    try {
      setError('')
      const offer = await fetchBookingOffer(id)
      setSelectedOffer(offer)
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }

  async function openHistory(id: string | number) {
    try {
      setError('')
      setRedemptions([])
      setHistoryLoading(true)

      const result = await fetchOfferRedemptions(id)

      setRedemptions(result)
      setShowRedemptions(true)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setHistoryLoading(false)
    }
  }

  async function copyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code)
      setMessage(`Offer code ${code} copied successfully.`)
    } catch {
      setError('Unable to copy the offer code.')
    }
  }

  return (
    <>
      <style>{`
        .bo-primary {
          background: var(--primary-color, #db2777);
          box-shadow: 0 8px 20px color-mix(in srgb, var(--primary-color, #db2777) 20%, transparent);
        }

        .bo-primary:hover {
          filter: brightness(.94);
          box-shadow: 0 10px 24px color-mix(in srgb, var(--primary-color, #db2777) 28%, transparent);
        }

        .bo-primary:focus-visible,
        .bo-input:focus-visible {
          outline: 3px solid color-mix(in srgb, var(--primary-color, #db2777) 28%, transparent);
          outline-offset: 2px;
        }

        .bo-input:focus {
          border-color: var(--primary-color, #db2777);
          box-shadow: 0 0 0 4px color-mix(in srgb, var(--primary-color, #db2777) 10%, transparent);
        }

        .bo-stat-primary {
          background: color-mix(in srgb, var(--primary-color, #db2777) 10%, white);
          color: var(--primary-color, #db2777);
        }

        .dark .bo-stat-primary {
          background: color-mix(in srgb, var(--primary-color, #db2777) 18%, #0f172a);
          color: color-mix(in srgb, var(--primary-color, #db2777) 70%, white);
        }

        .bo-ambient-one { animation: bo-float-one 13s ease-in-out infinite alternate; }
        .bo-ambient-two { animation: bo-float-two 16s ease-in-out infinite alternate; }
        .bo-ambient-three { animation: bo-float-three 19s ease-in-out infinite alternate; }
        .bo-enter { animation: bo-enter .55s ease both; }

        @keyframes bo-float-one {
          from { transform: translate3d(0, 0, 0) scale(1); }
          to { transform: translate3d(-35px, 28px, 0) scale(1.12); }
        }

        @keyframes bo-float-two {
          from { transform: translate3d(0, 0, 0) scale(1); }
          to { transform: translate3d(35px, -25px, 0) scale(1.08); }
        }

        @keyframes bo-float-three {
          from { transform: translate3d(-50%, 0, 0); }
          to { transform: translate3d(calc(-50% + 20px), 25px, 0); }
        }

        @keyframes bo-enter {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (prefers-reduced-motion: reduce) {
          .bo-ambient-one,
          .bo-ambient-two,
          .bo-ambient-three,
          .bo-enter {
            animation: none !important;
          }

          .bo-card,
          .bo-primary {
            transition: none !important;
          }
        }
      `}</style>

      <div className="relative isolate min-h-full w-full overflow-x-clip bg-slate-50 p-4 sm:p-6 lg:p-8 dark:bg-slate-950">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[520px] overflow-hidden"
        >
          <div className="bo-ambient-one absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[var(--primary-color)] opacity-[0.08] blur-3xl" />
          <div className="bo-ambient-two absolute -left-24 top-52 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl" />
          <div className="bo-ambient-three absolute left-1/2 top-36 h-64 w-64 rounded-full bg-violet-400/[0.06] blur-3xl" />
        </div>

        <div className="bo-enter relative z-10 mx-auto w-full max-w-[1600px] space-y-7">
          <header className="flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="bo-primary flex h-9 w-9 items-center justify-center rounded-xl text-white">
                  <TicketPercent size={18} />
                </span>
                <span
                  className="text-xs font-bold uppercase tracking-[0.18em]"
                  style={{ color: 'var(--primary-color)' }}
                >
                  Promotions Management
                </span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                Booking Offers
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">
                Create, manage and monitor promotional discounts for customer bookings.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => void loadOffers()}
                disabled={loading || saving}
                className={secondaryButtonClass}
              >
                <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
                {loading ? 'Refreshing...' : 'Refresh'}
              </button>

              <button type="button" onClick={openCreateForm} className={primaryButtonClass}>
                <Plus size={17} />
                Create Offer
              </button>
            </div>
          </header>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
            >
              <AlertCircle size={19} className="mt-0.5 shrink-0" />
              <span className="flex-1">{error}</span>
              <button
                type="button"
                onClick={() => setError('')}
                aria-label="Dismiss error"
                className="rounded-md p-1 hover:bg-red-100 dark:hover:bg-red-500/20"
              >
                <X size={17} />
              </button>
            </div>
          )}

          {message && (
            <div
              role="status"
              className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
            >
              <CheckCircle2 size={19} className="shrink-0" />
              <span className="flex-1">{message}</span>
              <button
                type="button"
                onClick={() => setMessage('')}
                aria-label="Dismiss success message"
                className="rounded-md p-1 hover:bg-emerald-100 dark:hover:bg-emerald-500/20"
              >
                <X size={17} />
              </button>
            </div>
          )}

          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Total Offers"
              value={stats.total}
              description="All promotional offers"
              icon={Tag}
              accent="primary"
            />
            <StatCard
              title="Active Offers"
              value={stats.active}
              description="Currently enabled offers"
              icon={CheckCircle2}
              accent="emerald"
            />
            <StatCard
              title="Inactive Offers"
              value={stats.inactive}
              description="Currently disabled offers"
              icon={Ban}
              accent="slate"
            />
            <StatCard
              title="Offer Availability"
              value={`${stats.activePercentage}%`}
              description="Active share of all offers"
              icon={TrendingUp}
              accent="amber"
            />
          </section>

          <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-700/80 dark:bg-slate-900">
            <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
              <div>
                <div className="flex items-center gap-2">
                  <Sparkles size={19} className="text-amber-500" />
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    All Booking Offers
                  </h2>
                  <span
                    className="rounded-full px-2.5 py-1 text-xs font-bold"
                    style={{
                      backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)',
                      color: 'var(--primary-color)',
                    }}
                  >
                    {offers.length}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Manage your promotional codes and discount settings.
                </p>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="relative">
                  <Search
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search offers..."
                    className={`${inputClass} pl-9 sm:w-56`}
                    aria-label="Search offers"
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value as typeof statusFilter)}
                  className={`${inputClass} sm:w-36`}
                  aria-label="Filter offers by status"
                >
                  <option value="ALL">All Status</option>
                  <option value="ACTIVE">Active</option>
                  <option value="INACTIVE">Inactive</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center gap-3 p-16">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-[var(--primary-color)] dark:border-slate-700" />
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Loading booking offers...
                </p>
              </div>
            ) : filteredOffers.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
                <div
                  className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl"
                  style={{
                    backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)',
                    color: 'var(--primary-color)',
                  }}
                >
                  <Gift size={30} />
                </div>

                <h3 className="text-base font-bold text-slate-800 dark:text-white">
                  {offers.length === 0 ? 'No booking offers found' : 'No matching offers'}
                </h3>

                <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">
                  {offers.length === 0
                    ? 'Create your first promotional offer to get started.'
                    : 'Try changing your search or status filter.'}
                </p>

                {offers.length === 0 && (
                  <button
                    type="button"
                    onClick={openCreateForm}
                    className={`${primaryButtonClass} mt-5`}
                  >
                    <Plus size={17} />
                    Create Your First Offer
                  </button>
                )}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] text-left text-sm">
                  <thead>
                    <tr className="bg-slate-50/80 text-xs uppercase tracking-wider text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
                      <th className="px-5 py-4 font-bold">Offer Details</th>
                      <th className="px-5 py-4 font-bold">Offer Code</th>
                      <th className="px-5 py-4 font-bold">Discount</th>
                      <th className="px-5 py-4 font-bold">Status</th>
                      <th className="px-5 py-4 text-right font-bold">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {filteredOffers.map((offer) => (
                      <tr
                        key={offer.id}
                        className="transition-colors duration-200 hover:bg-slate-50 dark:hover:bg-slate-800/40"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div
                              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                              style={{
                                backgroundColor:
                                  'color-mix(in srgb, var(--primary-color) 10%, transparent)',
                                color: 'var(--primary-color)',
                              }}
                            >
                              <TicketPercent size={19} />
                            </div>

                            <div className="min-w-0">
                              <p className="font-semibold text-slate-800 dark:text-slate-100">
                                {offer.title}
                              </p>
                              <p className="mt-1 max-w-xs truncate text-xs text-slate-500 dark:text-slate-400">
                                {offer.description || 'No description provided'}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <button
                            type="button"
                            onClick={() => void copyCode(offer.code)}
                            title="Copy offer code"
                            className="inline-flex items-center gap-2 rounded-lg border border-dashed border-amber-300 bg-amber-50 px-3 py-2 font-mono text-xs font-bold tracking-wide text-amber-800 transition hover:bg-amber-100 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300 dark:hover:bg-amber-500/20"
                          >
                            {offer.code}
                            <Copy size={13} />
                          </button>
                        </td>

                        <td className="px-5 py-4">
                          <span className="inline-flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-100">
                            {offer.discountType === 'PERCENTAGE' ? (
                              <Percent size={15} className="text-amber-500" />
                            ) : (
                              <IndianRupee size={15} className="text-amber-500" />
                            )}
                            {getDiscountLabel(offer)}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <StatusBadge active={offer.active} />
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              title="View details"
                              aria-label={`View ${offer.title}`}
                              onClick={() => void openDetails(offer.id)}
                              className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white"
                            >
                              <Eye size={17} />
                            </button>

                            <button
                              type="button"
                              title="Edit offer"
                              aria-label={`Edit ${offer.title}`}
                              onClick={() => void openEditForm(offer.id)}
                              className="rounded-lg p-2 text-slate-500 transition hover:bg-amber-50 hover:text-amber-700 dark:text-slate-400 dark:hover:bg-amber-500/15 dark:hover:text-amber-300"
                            >
                              <Pencil size={17} />
                            </button>

                            <button
                              type="button"
                              title="Redemption history"
                              aria-label={`View redemption history for ${offer.title}`}
                              disabled={historyLoading}
                              onClick={() => void openHistory(offer.id)}
                              className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 disabled:opacity-50 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white"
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

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/60 px-5 py-3 dark:border-slate-800 dark:bg-slate-800/30">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Showing {filteredOffers.length} of {offers.length} offers
              </p>

              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <ShieldCheck size={14} style={{ color: 'var(--primary-color)' }} />
                Offer management
              </span>
            </div>
          </section>
        </div>
      </div>

      {/* CREATE / EDIT MODAL */}
      {showForm &&
        createPortal(
          <div
            className="bo-modal-overlay fixed inset-0 z-[1000] flex items-center justify-center overflow-y-auto bg-slate-950/70 p-3 backdrop-blur-sm sm:p-5"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget && !saving) {
                closeForm()
              }
            }}
          >
            <form
              onSubmit={handleSubmit}
              className="bo-modal my-auto flex max-h-[calc(100dvh-1.5rem)] w-full max-w-[760px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-950/30 sm:max-h-[calc(100dvh-2.5rem)] dark:border-slate-700 dark:bg-slate-900"
            >
              {/* Fixed modal header */}
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-100 bg-white px-4 py-4 sm:px-6 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)',
                      color: 'var(--primary-color)',
                    }}
                  >
                    {editingId !== null ? <Pencil size={20} /> : <Plus size={21} />}
                  </div>

                  <div className="min-w-0">
                    <h2 className="truncate text-base font-bold text-slate-900 sm:text-lg dark:text-white">
                      {editingId !== null ? 'Edit Booking Offer' : 'Create Booking Offer'}
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      Configure your promotional discount.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={closeForm}
                  disabled={saving}
                  aria-label="Close form"
                  className="shrink-0 rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 disabled:opacity-50 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Independently scrollable modal content */}
              <div className="bo-modal-body min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain p-4 sm:p-6">
                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
                  >
                    <AlertCircle size={17} className="mt-0.5 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <Info size={17} style={{ color: 'var(--primary-color)' }} />
                    <h3 className="text-sm font-bold text-slate-800 dark:text-white">
                      Basic Information
                    </h3>
                  </div>

                  <div className="grid min-w-0 gap-4 sm:grid-cols-2">
                    <div className="min-w-0">
                      <label className={labelClass} htmlFor="offer-title">
                        Offer Title *
                      </label>
                      <input
                        id="offer-title"
                        required
                        maxLength={100}
                        value={form.title}
                        onChange={(event) => updateField('title', event.target.value)}
                        className={inputClass}
                        placeholder="Weekend Special"
                      />
                    </div>

                    <div className="min-w-0">
                      <label className={labelClass} htmlFor="offer-code">
                        Offer Code *
                      </label>
                      <input
                        id="offer-code"
                        required
                        maxLength={40}
                        value={form.code}
                        onChange={(event) => updateField('code', event.target.value.toUpperCase())}
                        className={`${inputClass} font-mono font-bold tracking-wider`}
                        placeholder="WEEKEND10"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className={labelClass} htmlFor="offer-description">
                        Description
                      </label>
                      <textarea
                        id="offer-description"
                        value={form.description}
                        onChange={(event) => updateField('description', event.target.value)}
                        className={inputClass}
                        rows={3}
                        placeholder="Describe the booking offer..."
                      />
                    </div>
                  </div>
                </section>

                <section className="border-t border-slate-100 pt-5 dark:border-slate-800">
                  <div className="mb-4 flex items-center gap-2">
                    <Percent size={17} className="text-amber-500" />
                    <h3 className="text-sm font-bold text-slate-800 dark:text-white">
                      Discount Configuration
                    </h3>
                  </div>

                  <div className="grid min-w-0 gap-4 sm:grid-cols-2">
                    <div className="min-w-0">
                      <label className={labelClass} htmlFor="discount-type">
                        Discount Type *
                      </label>
                      <select
                        id="discount-type"
                        value={form.discountType}
                        onChange={(event) =>
                          updateField(
                            'discountType',
                            event.target.value as CreateBookingOfferPayload['discountType'],
                          )
                        }
                        className={inputClass}
                      >
                        <option value="PERCENTAGE">Percentage Discount</option>
                        <option value="FIXED">Fixed Amount Discount</option>
                      </select>
                    </div>

                    <div className="min-w-0">
                      <label className={labelClass} htmlFor="discount-value">
                        Discount Value *
                      </label>
                      <input
                        id="discount-value"
                        required
                        type="number"
                        min="0.01"
                        step="0.01"
                        max={form.discountType === 'PERCENTAGE' ? 100 : undefined}
                        value={form.discountValue}
                        onChange={(event) =>
                          updateField('discountValue', Number(event.target.value))
                        }
                        className={inputClass}
                      />
                      <p className="mt-1 text-xs text-slate-400">
                        {form.discountType === 'PERCENTAGE'
                          ? 'Enter a percentage between 0 and 100.'
                          : 'Enter the fixed discount amount in rupees.'}
                      </p>
                    </div>

                    <div className="min-w-0">
                      <label className={labelClass} htmlFor="min-booking">
                        Minimum Booking Amount
                      </label>
                      <div className="relative">
                        <IndianRupee
                          size={15}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                        <input
                          id="min-booking"
                          type="number"
                          min="0"
                          value={form.minBookingAmount ?? 0}
                          onChange={(event) =>
                            updateField('minBookingAmount', Number(event.target.value))
                          }
                          className={`${inputClass} pl-9`}
                        />
                      </div>
                    </div>

                    <div className="min-w-0">
                      <label className={labelClass} htmlFor="max-discount">
                        Maximum Discount Amount
                      </label>
                      <div className="relative">
                        <IndianRupee
                          size={15}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                        <input
                          id="max-discount"
                          type="number"
                          min="0"
                          value={form.maxDiscountAmount ?? 0}
                          onChange={(event) =>
                            updateField('maxDiscountAmount', Number(event.target.value))
                          }
                          className={`${inputClass} pl-9`}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/80 p-3 dark:border-amber-500/20 dark:bg-amber-500/[0.07]">
                    <Info
                      size={17}
                      className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-400"
                    />
                    <p className="text-xs leading-5 text-amber-800 dark:text-amber-200">
                      Review the minimum booking amount and maximum discount carefully before saving
                      your promotional offer.
                    </p>
                  </div>
                </section>

                <section className="border-t border-slate-100 pt-5 dark:border-slate-800">
                  <div className="mb-4 flex items-center gap-2">
                    <CalendarDays size={17} style={{ color: 'var(--primary-color)' }} />
                    <h3 className="text-sm font-bold text-slate-800 dark:text-white">
                      Validity & Usage
                    </h3>
                  </div>

                  <div className="grid min-w-0 gap-4 sm:grid-cols-2">
                    <div className="min-w-0">
                      <label className={labelClass} htmlFor="offer-start-date">
                        Start Date
                      </label>
                      <input
                        id="offer-start-date"
                        type="datetime-local"
                        value={form.startDate ?? ''}
                        onChange={(event) => updateField('startDate', event.target.value)}
                        className={inputClass}
                      />
                    </div>

                    <div className="min-w-0">
                      <label className={labelClass} htmlFor="offer-end-date">
                        End Date
                      </label>
                      <input
                        id="offer-end-date"
                        type="datetime-local"
                        value={form.endDate ?? ''}
                        onChange={(event) => updateField('endDate', event.target.value)}
                        className={inputClass}
                      />
                    </div>

                    <div className="min-w-0">
                      <label className={labelClass} htmlFor="offer-usage-limit">
                        Usage Limit
                      </label>
                      <div className="relative">
                        <Hash
                          size={16}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                        <input
                          id="offer-usage-limit"
                          type="number"
                          min="0"
                          value={form.usageLimit ?? 0}
                          onChange={(event) =>
                            updateField('usageLimit', Number(event.target.value))
                          }
                          className={`${inputClass} pl-9`}
                        />
                      </div>
                      <p className="mt-1 text-xs text-slate-400">
                        Enter 0 if unlimited usage is supported by your backend.
                      </p>
                    </div>
                  </div>
                </section>
              </div>

              {/* Fixed footer: always visible */}
              <div className="flex shrink-0 flex-col-reverse justify-end gap-3 border-t border-slate-100 bg-white px-4 py-4 sm:flex-row sm:px-6 dark:border-slate-800 dark:bg-slate-900">
                <button
                  type="button"
                  onClick={closeForm}
                  disabled={saving}
                  className={secondaryButtonClass}
                >
                  Cancel
                </button>

                <button type="submit" disabled={saving} className={primaryButtonClass}>
                  {saving ? <RefreshCw size={16} className="animate-spin" /> : <Save size={16} />}
                  {saving ? 'Saving...' : editingId !== null ? 'Update Offer' : 'Create Offer'}
                </button>
              </div>
            </form>
          </div>,
          document.body,
        )}

      {/* OFFER DETAILS MODAL */}
      {selectedOffer &&
        createPortal(
          <div
            className="fixed inset-0 z-[1010] flex items-center justify-center overflow-y-auto bg-slate-950/70 p-3 backdrop-blur-sm sm:p-5"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setSelectedOffer(null)
              }
            }}
          >
            <div className="my-auto flex max-h-[calc(100dvh-2rem)] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">
              <div className="flex shrink-0 items-center justify-between border-b border-slate-100 p-5 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div
                    className="rounded-xl p-2.5"
                    style={{
                      backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)',
                      color: 'var(--primary-color)',
                    }}
                  >
                    <Eye size={19} />
                  </div>
                  <div>
                    <h2 className="font-bold text-slate-900 dark:text-white">Offer Details</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Complete offer information
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedOffer(null)}
                  aria-label="Close details"
                  className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-5">
                <div
                  className="rounded-xl border p-4"
                  style={{
                    borderColor: 'color-mix(in srgb, var(--primary-color) 20%, transparent)',
                    backgroundColor: 'color-mix(in srgb, var(--primary-color) 7%, transparent)',
                  }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p
                        className="text-xs font-bold uppercase tracking-wider"
                        style={{ color: 'var(--primary-color)' }}
                      >
                        {selectedOffer.code}
                      </p>
                      <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                        {selectedOffer.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        {selectedOffer.description || 'No description provided'}
                      </p>
                    </div>

                    <span className="shrink-0 rounded-xl bg-amber-100 px-3 py-2 text-sm font-bold text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
                      {getDiscountLabel(selectedOffer)}
                    </span>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    {
                      label: 'Discount Type',
                      value: selectedOffer.discountType,
                      icon: Percent,
                    },
                    {
                      label: 'Minimum Booking',
                      value: formatCurrency(selectedOffer.minBookingAmount),
                      icon: IndianRupee,
                    },
                    {
                      label: 'Maximum Discount',
                      value: formatCurrency(selectedOffer.maxDiscountAmount),
                      icon: IndianRupee,
                    },
                    {
                      label: 'Usage Limit',
                      value: selectedOffer.usageLimit ?? 'Not specified',
                      icon: Hash,
                    },
                    {
                      label: 'Start Date',
                      value: formatDate(selectedOffer.startDate),
                      icon: CalendarDays,
                    },
                    {
                      label: 'End Date',
                      value: formatDate(selectedOffer.endDate),
                      icon: Clock3,
                    },
                  ].map((item) => {
                    const ItemIcon = item.icon

                    return (
                      <div
                        key={item.label}
                        className="rounded-xl border border-slate-200 p-3 dark:border-slate-700"
                      >
                        <div className="mb-2 flex items-center gap-2 text-slate-400">
                          <ItemIcon size={15} />
                          <span className="text-xs font-medium">{item.label}</span>
                        </div>
                        <p className="break-words text-sm font-semibold text-slate-800 dark:text-slate-100">
                          {item.value}
                        </p>
                      </div>
                    )
                  })}
                </div>

                <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4 dark:border-slate-700">
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    Offer Status
                  </span>
                  <StatusBadge active={selectedOffer.active} />
                </div>
              </div>

              <div className="shrink-0 border-t border-slate-100 p-5 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setSelectedOffer(null)}
                  className={`${primaryButtonClass} w-full`}
                >
                  Close Details
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}

      {/* REDEMPTION HISTORY MODAL */}
      {showRedemptions &&
        createPortal(
          <div
            className="fixed inset-0 z-[1020] flex items-center justify-center overflow-y-auto bg-slate-950/70 p-3 backdrop-blur-sm sm:p-5"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setShowRedemptions(false)
              }
            }}
          >
            <div className="my-auto flex max-h-[calc(100dvh-2rem)] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">
              <div className="flex shrink-0 items-center justify-between border-b border-slate-100 p-5 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-amber-50 p-2.5 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300">
                    <History size={19} />
                  </div>
                  <div>
                    <h2 className="font-bold text-slate-900 dark:text-white">Redemption History</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Booking offer redemption records
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowRedemptions(false)}
                  aria-label="Close redemption history"
                  className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="min-h-0 flex-1 overflow-auto p-5">
                {redemptions.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300">
                      <History size={25} />
                    </div>
                    <p className="font-semibold text-slate-800 dark:text-white">
                      No redemption records found
                    </p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      There are currently no redemption entries for this offer.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                    <table className="w-full min-w-[500px] text-left text-sm">
                      <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                        <tr>
                          <th className="px-4 py-3 font-bold">Redemption ID</th>
                          <th className="px-4 py-3 font-bold">Details</th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {redemptions.map((item) => (
                          <tr
                            key={item.id}
                            className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/40"
                          >
                            <td
                              className="whitespace-nowrap px-4 py-3 font-mono text-xs font-semibold"
                              style={{ color: 'var(--primary-color)' }}
                            >
                              {item.id}
                            </td>
                            <td className="px-4 py-3">
                              <pre className="max-w-md overflow-x-auto whitespace-pre-wrap break-words text-xs leading-5 text-slate-600 dark:text-slate-300">
                                {JSON.stringify(item, null, 2)}
                              </pre>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="shrink-0 border-t border-slate-100 p-5 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowRedemptions(false)}
                  className={secondaryButtonClass}
                >
                  Close History
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
