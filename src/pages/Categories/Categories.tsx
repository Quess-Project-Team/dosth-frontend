// import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { useEffect, useMemo, useState, type SubmitEvent } from 'react'

import {
  Sparkles,
  Zap,
  Wrench,
  Airplay,
  Hammer,
  Paintbrush,
  HeartHandshake,
  ShieldAlert,
  Search,
  Plus,
  Edit2,
  CheckCircle2,
  LayoutGrid,
  List,
  ArrowUpDown,
  Tag,
  DollarSign,
  Percent,
  Users,
  X,
  Layers,
  RefreshCw,
  AlertCircle,
  Trash2,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import type { CategoryStatusFilter, ServiceCategory } from '../../types/category.types'
import { ROUTE_PATHS } from '../../routes/routePaths'
import {
  fetchCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  publishCategoryRate,
} from '../../services/categoryService'
import { getApiErrorMessage } from '../../utils/apiError'

const iconMap: Record<string, typeof Sparkles> = {
  Sparkles,
  Zap,
  Wrench,
  Airplay,
  Hammer,
  Paintbrush,
  HeartHandshake,
  ShieldAlert,
}

function getIconComponent(name: string) {
  return iconMap[name] || Tag
}

export default function Categories() {
  const [categories, setCategories] = useState<ServiceCategory[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<CategoryStatusFilter>('ALL')
  const [sortBy, setSortBy] = useState<'name' | 'rate-desc' | 'rate-asc' | 'commission'>('name')
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid')
  const [notice, setNotice] = useState<string | null>(null)

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [deletingCategoryId, setDeletingCategoryId] = useState<string | null>(null)
  const [editingCategory, setEditingCategory] = useState<ServiceCategory | null>(null)

  // Form state
  const [formName, setFormName] = useState('')

  const [formNameError, setFormNameError] = useState('')
  const [formError, setFormError] = useState<string | null>(null)

  const [formDesc, setFormDesc] = useState('')

  const [formRate, setFormRate] = useState<number>(350)
  const [formMinHours, setFormMinHours] = useState<number>(1)
  // const [formCommission, setFormCommission] = useState<number>(15)

  const [formCommission, setFormCommission] = useState<number | ''>('')

  const [formActive, setFormActive] = useState(true)

  const [acceptPolicies, setAcceptPolicies] = useState(false)

  const loadData = async () => {
    setLoading(true)
    setError(null)

    try {
      const data = await fetchCategories()
      setCategories(data)
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'Failed to load categories'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadData()
  }, [])

  // Filter and sort categories
  const filteredCategories = useMemo(() => {
    return categories
      .filter((cat) => {
        const matchesSearch =
          cat.name.toLowerCase().includes(search.toLowerCase()) ||
          cat.description.toLowerCase().includes(search.toLowerCase())

        const matchesStatus =
          statusFilter === 'ALL' ||
          (statusFilter === 'ACTIVE' && cat.active) ||
          (statusFilter === 'INACTIVE' && !cat.active)

        return matchesSearch && matchesStatus
      })
      .sort((a, b) => {
        if (sortBy === 'name') return a.name.localeCompare(b.name)
        if (sortBy === 'rate-desc') return b.baseHourlyRate - a.baseHourlyRate
        if (sortBy === 'rate-asc') return a.baseHourlyRate - b.baseHourlyRate
        if (sortBy === 'commission') return b.commissionPercent - a.commissionPercent
        return 0
      })
  }, [categories, search, statusFilter, sortBy])

  // Statistics
  const totalCategories = categories.length
  const activeCategoriesCount = categories.filter((c) => c.active).length

  const avgHourlyRate = Math.round(
    categories.reduce((acc, c) => acc + c.baseHourlyRate, 0) / (totalCategories || 1),
  )

  const avgCommission = Math.round(
    categories.reduce((acc, c) => acc + c.commissionPercent, 0) / (totalCategories || 1),
  )

  const totalHelpers = categories.reduce((acc, c) => acc + c.activeHelpersCount, 0)

  // Open Add Modal
  const openAddModal = () => {
    setEditingCategory(null)
    setFormName('')

    setFormNameError('')
    setFormError(null)

    setFormDesc('')
    setFormRate(350)
    setFormMinHours(1)
    // setFormCommission(15)

    setFormCommission('')

    setFormActive(true)
    setAcceptPolicies(false)
    setNotice(null)
    setIsModalOpen(true)
  }

  // Open Edit Modal
  const openEditModal = (cat: ServiceCategory) => {
    setEditingCategory(cat)
    setFormName(cat.name)

    setFormNameError('')

    setFormDesc(cat.description)
    setFormRate(cat.baseHourlyRate)
    setFormMinHours(cat.minimumHours)
    setFormCommission(cat.commissionPercent)
    setFormActive(cat.active)
    setAcceptPolicies(false)
    setNotice(null)
    setIsModalOpen(true)
  }

  // Toggle Active Status
  const toggleStatus = async (id: string) => {
    const target = categories.find((c) => c.id === id)

    if (!target) return

    const nextStatus = !target.active

    try {
      await updateCategory(id, { active: nextStatus })

      setCategories((prev) =>
        prev.map((cat) => (cat.id === id ? { ...cat, active: nextStatus } : cat)),
      )

      setNotice(`Category "${target.name}" is now ${nextStatus ? 'active' : 'inactive'}.`)
    } catch (err: unknown) {
      const fallback = `Failed to update status for "${target.name}".`
      const message = getApiErrorMessage(err, fallback)
      setNotice(
        message === fallback
          ? fallback
          : `Failed to update status for "${target.name}": ${message}`,
      )
    }
  }

  const handleDeleteCategory = async (category: ServiceCategory) => {
    const confirmed = window.confirm(
      `Permanently delete "${category.name}"? This action cannot be undone.`,
    )
    if (!confirmed) return

    setDeletingCategoryId(category.id)
    try {
      await deleteCategory(category.id)
      setCategories((prev) => prev.filter((item) => item.id !== category.id))
      setNotice(`Category "${category.name}" deleted successfully.`)
    } catch (err: unknown) {
      const message = getApiErrorMessage(err, 'Could not delete category')
      setError(`Could not delete "${category.name}": ${message}`)
    } finally {
      setDeletingCategoryId(null)
    }
  }

  // Save Category Form (Add / Edit)
  // const handleSubmit = async (e: FormEvent) => {

  //   const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
  //     e.preventDefault()

  //     // if (!formName.trim()) return
  //     if (!formName.trim()) {
  //   setFormNameError('Category name is required')
  //   return
  // }

  //     setIsSubmitting(true)

  // const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
  //   e.preventDefault()

  //   const trimmedName = formName.trim()

  //   // Check empty category name
  //   if (!trimmedName) {
  //     setFormNameError('Category name is required')
  //     return
  //   }

  //   // Check category name contains only letters and spaces
  //   if (!/^[A-Za-z]+(?:\s+[A-Za-z]+)*$/.test(trimmedName)) {
  //     setFormNameError('Category name can contain only letters and spaces')
  //     return
  //   }

  //   setFormNameError('')
  //   setIsSubmitting(true)

  //   try {

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!acceptPolicies) {
      setNotice('Please accept the Terms & Conditions and Privacy Policy before continuing.')
      return
    }

    // const trimmedName = formName.trim()

    // if (!trimmedName) {
    //   setNotice('Please enter a category name.')
    //   return
    // }

    const trimmedName = formName.trim()

    // Validate empty or whitespace-only category name
    if (!trimmedName) {
      setFormNameError('Category name is required.')
      setFormError(null)
      return
    }

    setFormNameError('')

    // Mandatory Commission validation
    if (
      formCommission === '' ||
      !Number.isFinite(formCommission) ||
      formCommission < 0 ||
      formCommission > 100
    ) {
      setFormError('Commission is required and must be between 0 and 100.')
      return
    }

    if (!acceptPolicies) {
      setNotice('Please accept the Terms & Conditions and Privacy Policy before continuing.')
      return
    }

    // Allow only letters and spaces
    const categoryNameRegex = /^[A-Za-z]+(?:\s+[A-Za-z]+)*$/

    // Check special characters and numbers
    // if (!categoryNameRegex.test(trimmedName)) {
    //   window.alert('Invalid category name! Only letters and spaces are allowed.')
    //   return
    // }

    if (!categoryNameRegex.test(trimmedName)) {
      setFormNameError('Category name can contain only letters and spaces.')
      window.alert('Invalid category name! Only letters and spaces are allowed.')
      setFormError(null)
      return
    }

    //  window.alert('Invalid category name! Only letters and spaces are allowed.')
    // Check whether category name already exists
    const normalizedName = trimmedName.toLowerCase()

    const isDuplicate = categories.some(
      (category) =>
        category.name.trim().toLowerCase() === normalizedName &&
        category.id !== editingCategory?.id,
    )

    // if (isDuplicate) {
    //   window.alert(
    //     `Category "${trimmedName}" already exists. Please enter a different category name.`
    //   )
    //   return
    // }

    if (isDuplicate) {
      const duplicateMessage = `Category "${trimmedName}" already exists. Please enter a different category name.`

      setFormError(duplicateMessage)
      window.alert(duplicateMessage)
      return
    }

    // Category name is valid
    setIsSubmitting(true)
    setNotice(null)
    setFormError(null)

    try {
      // KEEP YOUR EXISTING API CODE FROM HERE

      if (editingCategory) {
        await updateCategory(editingCategory.id, {
          name: formName.trim(),
          description: formDesc.trim(),
          active: formActive,
        })

        if (
          editingCategory.baseHourlyRate !== Number(formRate) ||
          editingCategory.minimumHours !== Number(formMinHours) ||
          editingCategory.commissionPercent !== Number(formCommission)
        ) {
          await publishCategoryRate(editingCategory.id, {
            hourlyRate: Number(formRate),
            minimumHours: Number(formMinHours),
            commissionPercent: Number(formCommission),
          })
        }

        setNotice(`Category "${formName.trim()}" updated successfully.`)
      } else {
        const created = await createCategory({
          name: formName.trim(),
          description: formDesc.trim(),
          active: formActive,
          hourlyRate: Number(formRate),
          minimumHours: Number(formMinHours),
          commissionPercent: Number(formCommission),
        })

        if (created.ratePublishError) {
          setNotice(
            `Category created, but its pricing was not saved: ${created.ratePublishError}. Edit the category to set the rate.`,
          )
        } else {
          setNotice(`Category "${formName.trim()}" created successfully.`)
        }
      }

      await loadData()
      setFormError(null)
      setIsModalOpen(false)
      setAcceptPolicies(false)
      // } catch (err: unknown) {
      //   setFormError(getApiErrorMessage(err, 'Could not save category'))

      // } catch (err: unknown) {
      //   const message = getApiErrorMessage(err, 'Could not save category')

      //   if (
      //     message.toLowerCase().includes('already exists') ||
      //     message.toLowerCase().includes('duplicate')
      //   ) {
      //     window.alert(
      //       `Category "${trimmedName}" already exists. Please enter a different category name.`
      //     )
      //     return
      //   }

      //   setFormError(message)
      // } finally {
      //   setIsSubmitting(false)
      // }
    } catch (err: unknown) {
      const message = getApiErrorMessage(err, 'Could not save category')

      // if (
      //   message.toLowerCase().includes('already exists') ||
      //   message.toLowerCase().includes('duplicate')
      // ) {
      //   window.alert(
      //     `Category "${trimmedName}" already exists. Please enter a different category name.`
      //   )
      //   return
      // }

      if (
        message.toLowerCase().includes('already exists') ||
        message.toLowerCase().includes('duplicate')
      ) {
        const duplicateMessage = `Category "${trimmedName}" already exists. Please enter a different category name.`

        setFormError(duplicateMessage)
        window.alert(duplicateMessage)
        return
      }
      setFormError(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  //     } finally {
  //       setIsSubmitting(false)
  //     }
  //   }

  // const calcHelperRate = (rate: number, comm: number) => {
  //   return Math.round(rate * (1 - comm / 100))
  // }

  const calcHelperRate = (rate: number, comm: number | '') => {
    if (comm === '') return 0

    return Math.round(rate * (1 - comm / 100))
  }

  return (
    <section className="categories-page space-y-6">
      {/* Dark Theme Styles */}
      <style>{`
        .dark .categories-page {
          color: #e5e7eb;
        }

        .dark .categories-page .bg-white {
          background-color: #111827 !important;
        }

        .dark .categories-page .bg-slate-50,
        .dark .categories-page .bg-slate-50\\/75 {
          background-color: #1f2937 !important;
        }

        .dark .categories-page .bg-slate-100 {
          background-color: #374151 !important;
        }

        .dark .categories-page .text-slate-900,
        .dark .categories-page .text-slate-800 {
          color: #f9fafb !important;
        }

        .dark .categories-page .text-slate-700 {
          color: #e5e7eb !important;
        }

        .dark .categories-page .text-slate-600 {
          color: #d1d5db !important;
        }

        .dark .categories-page .text-slate-500 {
          color: #9ca3af !important;
        }

        .dark .categories-page .text-slate-400 {
          color: #9ca3af !important;
        }

        .dark .categories-page .border-slate-100,
        .dark .categories-page .border-slate-200,
        .dark .categories-page .border-slate-300 {
          border-color: #374151 !important;
        }

        .dark .categories-page .divide-slate-100 > :not(:first-child) {
          border-color: #374151 !important;
        }

        .dark .categories-page input,
        .dark .categories-page textarea,
        .dark .categories-page select {
          background-color: #1f2937 !important;
          color: #f9fafb !important;
          border-color: #4b5563 !important;
        }

        .dark .categories-page input::placeholder,
        .dark .categories-page textarea::placeholder {
          color: #9ca3af !important;
        }

        .dark .categories-page option {
          background-color: #1f2937;
          color: #f9fafb;
        }

        .dark .categories-page input:focus,
.dark .categories-page textarea:focus,
.dark .categories-page select:focus {
  border-color: var(--primary-color) !important;
  box-shadow: 0 0 0 3px var(--primary-color-soft) !important;
  outline: none !important;
}
  .categories-page input:focus,
.categories-page textarea:focus,
.categories-page select:focus {
  border-color: var(--primary-color) !important;
  box-shadow: 0 0 0 3px var(--primary-color-soft) !important;
  outline: none !important;
}

        .dark .categories-page .hover\\:bg-slate-50:hover,
        .dark .categories-page .hover\\:bg-slate-50\\/70:hover,
        .dark .categories-page .hover\\:bg-slate-50\\/80:hover {
          background-color: #374151 !important;
        }

        .dark .categories-page .hover\\:bg-slate-100:hover {
          background-color: #374151 !important;
        }

        .dark .categories-page .hover\\:bg-slate-200:hover {
          background-color: #4b5563 !important;
        }

        .dark .categories-page .hover\\:text-slate-900:hover,
        .dark .categories-page .hover\\:text-slate-800:hover {
          color: #ffffff !important;
        }

        .dark .categories-page .bg-blue-50 {
          background-color: #172554 !important;
        }

        .dark .categories-page .bg-blue-100 {
          background-color: #1e3a8a !important;
        }

        .dark .categories-page .text-blue-700 {
          color: #93c5fd !important;
        }

        .dark .categories-page .text-blue-600 {
          color: #60a5fa !important;
        }

        .dark .categories-page .bg-emerald-50 {
          background-color: #064e3b !important;
        }

        .dark .categories-page .bg-emerald-100 {
          background-color: #065f46 !important;
        }

        .dark .categories-page .text-emerald-700 {
          color: #a7f3d0 !important;
        }

        .dark .categories-page .text-emerald-600 {
          color: #6ee7b7 !important;
        }

        .dark .categories-page .bg-amber-50 {
          background-color: #78350f !important;
        }

        .dark .categories-page .text-amber-600 {
          color: #fcd34d !important;
        }

        .dark .categories-page .bg-purple-50 {
          background-color: #581c87 !important;
        }

        .dark .categories-page .text-purple-600 {
          color: #d8b4fe !important;
        }

        .dark .categories-page .bg-violet-50 {
          background-color: #4c1d95 !important;
        }

        .dark .categories-page .text-violet-600 {
          color: #c4b5fd !important;
        }

        .dark .categories-page .bg-red-50 {
          background-color: #7f1d1d !important;
        }

        .dark .categories-page .border-red-200 {
          border-color: #991b1b !important;
        }

        .dark .categories-page .text-red-700 {
          color: #fecaca !important;
        }

        .dark .categories-page .bg-blue-50 {
          color: #93c5fd;
        }

        .dark .categories-page .bg-slate-950\\/40 {
          background-color: rgb(2 6 23 / 75%) !important;
        }

        .dark .categories-page .border-dashed {
          border-color: #4b5563 !important;
        }

        .dark .categories-page .group:hover .group-hover\\:bg-blue-600 {
          background-color: #2563eb !important;
        }

        .dark .categories-page .group:hover .group-hover\\:text-white {
          color: #ffffff !important;
        }

        .dark .categories-page button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .dark .categories-page table thead {
          background-color: #1f2937 !important;
        }

        .dark .categories-page table tbody tr {
          border-color: #374151 !important;
        }

        .dark .categories-page .border-t,
        .dark .categories-page .border-b {
          border-color: #374151 !important;
        }
      `}</style>

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          {/* <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 shadow-sm"> */}
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary shadow-sm">
            <Tag className="h-6 w-6" />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Categories & Pricing
            </h1>
            <p className="text-sm text-slate-500">
              Manage on-demand service offerings, hourly base pricing, and platform commissions.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => void loadData()}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            <span>Refresh</span>
          </button>

          <button
            onClick={openAddModal}
            className="btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-sm transition focus:outline-none focus:ring-4 focus:ring-[var(--primary-color-soft)"
          >
            <Plus className="h-4 w-4" />
            Add Category
          </button>
        </div>
      </div>

      {/* Success Notice */}
      {notice && (
        <div className="flex items-center justify-between rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-blue-600" />
            <span>{notice}</span>
          </div>

          <button onClick={() => setNotice(null)} className="text-blue-500 hover:text-blue-700">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>

          <button onClick={() => void loadData()} className="ml-auto font-semibold underline">
            Retry
          </button>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Categories
            </span>
            <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
              <Layers className="h-5 w-5" />
            </div>
          </div>

          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold tracking-tight text-slate-900">
              {loading ? '...' : totalCategories}
            </span>
            <span className="text-xs font-medium text-emerald-600">
              ({activeCategoriesCount} active)
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Avg. Hourly Rate
            </span>
            <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
              <DollarSign className="h-5 w-5" />
            </div>
          </div>

          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-3xl font-bold tracking-tight text-slate-900">
              ₹{loading ? '...' : avgHourlyRate}
            </span>
            <span className="text-xs text-slate-500">/ hour base</span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Avg Commission
            </span>
            <div className="rounded-xl bg-purple-50 p-2.5 text-purple-600">
              <Percent className="h-5 w-5" />
            </div>
          </div>

          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-3xl font-bold tracking-tight text-slate-900">
              {loading ? '...' : avgCommission}%
            </span>
            <span className="text-xs text-slate-500">platform fee</span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Active Helpers
            </span>
            <div className="rounded-xl bg-amber-50 p-2.5 text-amber-600">
              <Users className="h-5 w-5" />
            </div>
          </div>

          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold tracking-tight text-slate-900">
              {loading ? '...' : totalHelpers}
            </span>
            <span className="text-xs text-slate-500">across services</span>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

          <input
            type="text"
            placeholder="Search categories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[var(--primary-color)] focus:bg-white focus:ring-2 focus:ring-[var(--primary-color-soft)]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Status Filter */}
          <div className="flex rounded-xl border border-slate-200 bg-slate-50 p-1">
            {(['ALL', 'ACTIVE', 'INACTIVE'] as CategoryStatusFilter[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setStatusFilter(tab)}
                className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                  statusFilter === tab
                    ? 'bg-primary-soft text-primary shadow-sm'
                    : 'text-slate-500 hover:text-primary'
                }`}
              >
                {tab === 'ALL' ? 'All' : tab === 'ACTIVE' ? 'Active' : 'Inactive'}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-3 pr-8 text-xs font-semibold text-slate-700 shadow-sm outline-none transition hover:bg-slate-50"
            >
              <option value="name">Sort by Name</option>
              <option value="rate-desc">Highest Rate</option>
              <option value="rate-asc">Lowest Rate</option>
              <option value="commission">Commission</option>
            </select>

            <ArrowUpDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          </div>

          {/* Grid / Table View */}
          <div className="flex rounded-xl border border-slate-200 bg-slate-50 p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`rounded-lg p-1.5 transition ${
                viewMode === 'grid'
                  ? 'bg-primary-soft text-primary shadow-sm'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
              title="Grid view"
            >
              <LayoutGrid className="h-4 w-4" />
            </button>

            <button
              onClick={() => setViewMode('table')}
              className={`rounded-lg p-1.5 transition ${
                viewMode === 'table'
                  ? 'bg-primary-soft text-primary shadow-sm'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
              title="Table view"
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-slate-500">
          {/* <RefreshCw size={24} className="mx-auto mb-2 animate-spin text-blue-600" /> */}
          <RefreshCw size={24} className="mx-auto mb-2 animate-spin text-primary" />
          <p className="text-sm font-medium">Loading live categories and pricing...</p>
        </div>
      ) : filteredCategories.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white py-14 text-center">
          <Tag className="h-10 w-10 text-slate-300" />
          <h3 className="mt-3 text-base font-semibold text-slate-800">No categories found</h3>
          <p className="mt-1 text-xs text-slate-500">
            {search
              ? 'Try clearing or updating your search keywords.'
              : 'Get started by creating your first category.'}
          </p>
        </div>
      ) : viewMode === 'grid' ? (
        /* GRID VIEW */
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredCategories.map((cat) => {
            const IconComp = getIconComponent(cat.iconName)
            const helperRate = calcHelperRate(cat.baseHourlyRate, cat.commissionPercent)

            return (
              <div
                key={cat.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      {/* <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white"> */}
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary transition group-hover:bg-primary group-hover:text-white">
                        <IconComp className="h-5 w-5" />
                      </div>

                      <div>
                        <h3 className="font-bold text-slate-900">{cat.name}</h3>
                        <p className="text-xs text-slate-500">ID: #{cat.id}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => void toggleStatus(cat.id)}
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold transition ${
                        cat.active
                          ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {cat.active ? 'Active' : 'Inactive'}
                    </button>
                  </div>

                  <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {cat.description || 'No description provided.'}
                  </p>

                  {/* Pricing Matrix */}
                  <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3 text-xs">
                    <div>
                      <span className="text-[11px] text-slate-500">Hourly Rate</span>
                      <p className="font-bold text-slate-900">₹{cat.baseHourlyRate}/hr</p>
                    </div>

                    <div>
                      <span className="text-[11px] text-slate-500">Commission</span>
                      <p className="font-bold text-primary">{cat.commissionPercent}%</p>
                    </div>

                    <div>
                      <span className="text-[11px] text-slate-500">Min. Hours</span>
                      <p className="font-medium text-slate-800">{cat.minimumHours} hr(s)</p>
                    </div>

                    <div>
                      <span className="text-[11px] text-slate-500">Helper Earns</span>
                      <p className="font-medium text-emerald-700">₹{helperRate}/hr</p>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                  <span>{cat.activeHelpersCount} Helpers registered</span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEditModal(cat)}
                      // className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-800"
                      className="rounded-lg p-1.5 text-slate-400 transition hover:bg-primary-soft hover:text-primary"
                      title="Edit Category & Pricing"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteCategory(cat)}
                      disabled={deletingCategoryId === cat.id}
                      className="rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                      title={`Delete ${cat.name}`}
                      aria-label={`Delete ${cat.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        /* TABLE VIEW */
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/75 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Base Rate</th>
                <th className="px-5 py-3.5">Min. Hours</th>
                <th className="px-5 py-3.5">Commission</th>
                <th className="px-5 py-3.5">Helper Payout</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredCategories.map((cat) => {
                const helperRate = calcHelperRate(cat.baseHourlyRate, cat.commissionPercent)

                return (
                  <tr key={cat.id} className="transition hover:bg-slate-50/80">
                    <td className="px-5 py-3.5 font-medium text-slate-900">
                      <div>
                        <p>{cat.name}</p>
                        <p className="text-xs font-normal text-slate-400">#{cat.id}</p>
                      </div>
                    </td>

                    <td className="px-5 py-3.5 font-bold text-slate-900">₹{cat.baseHourlyRate}</td>

                    <td className="px-5 py-3.5">{cat.minimumHours} hrs</td>

                    <td className="px-5 py-3.5 font-semibold text-blue-700">
                      {cat.commissionPercent}%
                    </td>

                    <td className="px-5 py-3.5 font-medium text-emerald-700">₹{helperRate}</td>

                    <td className="px-5 py-3.5">
                      <button
                        onClick={() => void toggleStatus(cat.id)}
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold transition ${
                          cat.active
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {cat.active ? 'Active' : 'Inactive'}
                      </button>
                    </td>

                    <td className="px-5 py-3.5 text-right">
                      <button
                        onClick={() => openEditModal(cat)}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-800"
                        title="Edit"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDeleteCategory(cat)}
                        disabled={deletingCategoryId === cat.id}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                        title={`Delete ${cat.name}`}
                        aria-label={`Delete ${cat.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* ADD / EDIT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <h2 className="text-lg font-bold text-slate-900">
                {editingCategory ? 'Edit Category & Pricing' : 'Add New Category'}
              </h2>

              <button
                onClick={() => {
                  setIsModalOpen(false)
                  setAcceptPolicies(false)
                  setFormError(null)
                }}
                className="rounded-lg p-1 text-slate-400 hover:text-slate-600"
                aria-label="Close category modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-6">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Category Name *
                </label>

                {/* <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g. Electrician, Carpentry"
                  className="mt-1.5 block w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                /> */}

                {/* <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => {
                    setFormName(e.target.value)
                     setFormNameError('')
                       }}
                      placeholder="e.g. Electrician, Carpentry"
                      className="mt-1.5 block w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                       />

{formNameError && (
  <p className="mt-1 text-xs text-red-600">
    {formNameError}
  </p>
)} */}

                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => {
                    const value = e.target.value

                    setFormName(value)
                    setFormError(null)

                    if (value === '') {
                      setFormNameError('')
                    } else if (!/^[A-Za-z ]*$/.test(value)) {
                      setFormNameError('Category name can contain only letters and spaces')
                    } else {
                      setFormNameError('')
                    }
                  }}

                  placeholder="e.g. Electrician, Carpentry"
                  className="mt-1.5 block w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[var(--primary-color)] focus:ring-2 focus:ring-[var(--primary-color-soft)]"
                />

                {formNameError && <p className="mt-1 text-xs text-red-600">{formNameError}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Description</label>

                <textarea
                  rows={2}
                  value={formDesc}
                  onChange={(e) => {
                    setFormDesc(e.target.value)
                    setFormError(null)
                  }}
                  placeholder="Summary of service tasks and scope..."
                  className="mt-1.5 block w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-[var(--primary-color)] focus:ring-2 focus:ring-[var(--primary-color-soft)]"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Base Rate (₹/hr) *
                  </label>

                  <input
                    type="number"
                    min={1}
                    required
                    value={formRate}
                    onChange={(e) => {
                      setFormRate(Number(e.target.value))
                      setFormError(null)
                    }}
                    className="mt-1.5 block w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-[var(--primary-color)] focus:ring-2 focus:ring-[var(--primary-color-soft)]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">Min Hours *</label>

                  <input
                    type="number"
                    min={0.5}
                    step={0.5}
                    required
                    value={formMinHours}
                    onChange={(e) => {
                      setFormMinHours(Number(e.target.value))
                      setFormError(null)
                    }}
                    className="mt-1.5 block w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-[var(--primary-color)] focus:ring-2 focus:ring-[var(--primary-color-soft)]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Commission % *
                  </label>

                  {/* <input
                    type="number"
                    min={0}
                    max={100}
                    required
                    value={formCommission}
                    onChange={(e) => {
                      setFormCommission(Number(e.target.value))
                      setFormError(null)
                    }}
                    className="mt-1.5 block w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-blue-600"
                  /> */}

                  <input
                    type="number"
                    min={0}
                    max={100}
                    step={1}
                    value={formCommission}
                    onChange={(e) => {
                      const value = e.target.value

                      setFormCommission(value === '' ? '' : Number(value))

                      setFormError(null)
                    }}
                    className="mt-1.5 block w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-[var(--primary-color)] focus:ring-2 focus:ring-[var(--primary-color-soft)]"
                  />
                </div>
              </div>

              <div className="flex justify-between rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
                <span>Calculated Helper Payout:</span>
                <span className="font-bold text-emerald-700">
                  {/* ₹{calcHelperRate(formRate, formCommission)} / hr */}

                  {formCommission === ''
                    ? '—'
                    : `₹${calcHelperRate(formRate, formCommission)} / hr`}
                </span>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="form-active"
                  checked={formActive}
                  onChange={(e) => {
                    setFormActive(e.target.checked)
                    setFormError(null)
                  }}
                  className="h-4 w-4 rounded border-slate-300 accent-[var(--primary-color)]"
                />

                <label htmlFor="form-active" className="text-xs font-semibold text-slate-700">
                  Active (available for customer booking)
                </label>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    id="accept-policies"
                    checked={acceptPolicies}
                    onChange={(e) => {
                      setAcceptPolicies(e.target.checked)
                      setFormError(null)
                    }}
                    required
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />

                  <div className="text-xs leading-5 text-slate-600">
                    <p>
                      <label htmlFor="accept-policies">I agree to the </label>
                      <Link
                        to={ROUTE_PATHS.termsAndConditions}
                        className="font-semibold text-primary underline underline-offset-2 hover:opacity-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary-color)]"
                      >
                        Terms &amp; Conditions
                      </Link>
                      <span> and </span>
                      <Link
                        to={ROUTE_PATHS.privacyPolicy}
                        className="font-semibold text-primary underline underline-offset-2 hover:opacity-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary-color)] "
                      >
                        Privacy Policy
                      </Link>
                      <span>.</span>
                    </p>
                    <p id="policy-unavailable-note" className="mt-1 text-[11px] text-slate-500">
                      The official policy documents have not been published in this app yet.
                    </p>
                  </div>
                </div>

                {!acceptPolicies && (
                  <p className="mt-2 pl-6 text-[11px] text-slate-500">
                    Please accept both policies before submitting the form.
                  </p>
                )}
              </div>

              {formError && <p className="mt-1 text-xs text-red-600">{formError}</p>}

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(false)
                    setAcceptPolicies(false)
                    setFormError(null)
                  }}
                  disabled={isSubmitting}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting || !acceptPolicies}
                  className="btn-primary rounded-xl px-5 py-2 text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting
                    ? 'Saving...'
                    : editingCategory
                      ? 'Update Category'
                      : 'Create Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  )
}
