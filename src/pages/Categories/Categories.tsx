import { useEffect, useMemo, useState, type FormEvent } from 'react'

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
  Upload,
  Image as ImageIcon,
} from 'lucide-react'

import { Link } from 'react-router-dom'

import type {
  CategoryStatusFilter,
  CategoryTask,
  ServiceCategory,
} from '../../types/category.types'

import { ROUTE_PATHS } from '../../routes/routePaths'

import {
  fetchCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  publishCategoryRate,
  uploadCategoryImage,
  deleteCategoryImage,
  fetchCategoryTasks,
  createCategoryTask,
  updateCategoryTask,
  uploadTaskImage,
  deleteTaskImage,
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

  // Category modal state
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [deletingCategoryId, setDeletingCategoryId] = useState<string | null>(null)

  const [editingCategory, setEditingCategory] = useState<ServiceCategory | null>(null)

  const [formDisplayOrder, setFormDisplayOrder] = useState(0)
  const [formImage, setFormImage] = useState<File | null>(null)
  const [categoryImageBusy, setCategoryImageBusy] = useState(false)

  // Task Management state
  const [tasksModalCategory, setTasksModalCategory] = useState<ServiceCategory | null>(null)

  const [categoryTasks, setCategoryTasks] = useState<CategoryTask[]>([])
  const [tasksLoading, setTasksLoading] = useState(false)
  const [taskEditor, setTaskEditor] = useState<CategoryTask | null>(null)

  const [taskName, setTaskName] = useState('')
  const [taskDescription, setTaskDescription] = useState('')
  const [taskActive, setTaskActive] = useState(true)
  const [taskDisplayOrder, setTaskDisplayOrder] = useState(0)

  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false)
  const [taskImageBusyId, setTaskImageBusyId] = useState<string | null>(null)
  const [taskError, setTaskError] = useState<string | null>(null)

  // Category form state
  const [formName, setFormName] = useState('')
  const [formNameError, setFormNameError] = useState('')
  const [formError, setFormError] = useState<string | null>(null)

  const [formDesc, setFormDesc] = useState('')
  const [formRate, setFormRate] = useState<number>(350)
  const [formMinHours, setFormMinHours] = useState<number>(1)
  const [formCommission, setFormCommission] = useState<number | ''>('')
  const [formActive, setFormActive] = useState(true)
  const [acceptPolicies, setAcceptPolicies] = useState(false)

  // Load categories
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
        const searchText = search.toLowerCase()

        const matchesSearch =
          cat.name.toLowerCase().includes(searchText) ||
          (cat.description || '').toLowerCase().includes(searchText)

        const matchesStatus =
          statusFilter === 'ALL' ||
          (statusFilter === 'ACTIVE' && cat.active) ||
          (statusFilter === 'INACTIVE' && !cat.active)

        return matchesSearch && matchesStatus
      })
      .sort((a, b) => {
        if (sortBy === 'name') return a.name.localeCompare(b.name)
        if (sortBy === 'rate-desc') {
          return b.baseHourlyRate - a.baseHourlyRate
        }
        if (sortBy === 'rate-asc') {
          return a.baseHourlyRate - b.baseHourlyRate
        }
        if (sortBy === 'commission') {
          return b.commissionPercent - a.commissionPercent
        }
        return 0
      })
  }, [categories, search, statusFilter, sortBy])

  // Statistics
  const totalCategories = categories.length

  const activeCategoriesCount = categories.filter((category) => category.active).length

  const avgHourlyRate = Math.round(
    categories.reduce((acc, category) => acc + category.baseHourlyRate, 0) / (totalCategories || 1),
  )

  const avgCommission = Math.round(
    categories.reduce((acc, category) => acc + category.commissionPercent, 0) /
      (totalCategories || 1),
  )

  const totalHelpers = categories.reduce((acc, category) => acc + category.activeHelpersCount, 0)

  // Open Add Category Modal
  const openAddModal = () => {
    setEditingCategory(null)
    setFormName('')
    setFormNameError('')
    setFormError(null)
    setFormDesc('')
    setFormRate(350)
    setFormMinHours(1)
    setFormCommission('')
    setFormActive(true)
    setFormDisplayOrder(0)
    setFormImage(null)
    setAcceptPolicies(false)
    setNotice(null)
    setIsModalOpen(true)
  }

  // Open Edit Category Modal
  const openEditModal = (category: ServiceCategory) => {
    setEditingCategory(category)
    setFormName(category.name)
    setFormNameError('')
    setFormError(null)
    setFormDesc(category.description || '')
    setFormRate(category.baseHourlyRate)
    setFormMinHours(category.minimumHours)
    setFormCommission(category.commissionPercent)
    setFormActive(category.active)
    setFormDisplayOrder(category.displayOrder ?? 0)
    setFormImage(null)
    setAcceptPolicies(false)
    setNotice(null)
    setIsModalOpen(true)
  }

  // Toggle Category Status
  const toggleStatus = async (id: string) => {
    const target = categories.find((category) => category.id === id)

    if (!target) return

    const nextStatus = !target.active

    try {
      await updateCategory(id, { active: nextStatus })

      setCategories((prev) =>
        prev.map((category) =>
          category.id === id ? { ...category, active: nextStatus } : category,
        ),
      )

      setNotice(`Category "${target.name}" is now ${nextStatus ? 'active' : 'inactive'}.`)
    } catch (err: unknown) {
      setNotice(getApiErrorMessage(err, `Failed to update status for "${target.name}".`))
    }
  }

  // Remove Category Image
  const handleCategoryImageRemove = async () => {
    if (!editingCategory) return

    setCategoryImageBusy(true)

    try {
      await deleteCategoryImage(editingCategory.id)

      setCategories((prev) =>
        prev.map((category) =>
          category.id === editingCategory.id
            ? {
                ...category,
                imageObjectKey: undefined,
                imageMediaType: undefined,
              }
            : category,
        ),
      )

      setEditingCategory((prev) =>
        prev
          ? {
              ...prev,
              imageObjectKey: undefined,
              imageMediaType: undefined,
            }
          : null,
      )

      setNotice(`Image removed from "${editingCategory.name}".`)
    } catch (err: unknown) {
      setNotice(getApiErrorMessage(err, 'Could not remove category image'))
    } finally {
      setCategoryImageBusy(false)
    }
  }

  // Open Task Management Modal
  /* const openTasksModal = async (category: ServiceCategory) => {
    setTasksModalCategory(category)
    setCategoryTasks([])
    setTaskEditor(null)
    setTaskName('')
    setTaskDescription('')
    setTaskActive(true)
    setTaskDisplayOrder(category.tasksCount || 0)
    setIsTaskFormOpen(false)
    setTaskError(null)
    setTasksLoading(true)

    try {
      const tasks = await fetchCategoryTasks(category.id)
      setCategoryTasks(tasks)
    } catch (err: unknown) {
      setTaskError(
        getApiErrorMessage(err, 'Could not load category tasks'),
      )
    } finally {
      setTasksLoading(false)
    }
  }
 */
  const openTasksModal = async (category: ServiceCategory) => {
    console.log('Manage Tasks clicked:', category)

    setTasksModalCategory(category)
    setCategoryTasks([])
    setTaskEditor(null)
    setTaskName('')
    setTaskDescription('')
    setTaskActive(true)
    setTaskDisplayOrder(category.tasksCount || 0)
    setIsTaskFormOpen(false)
    setTaskError(null)
    setTasksLoading(true)

    try {
      console.log('Fetching tasks for category:', category.id)

      const tasks = await fetchCategoryTasks(category.id)

      console.log('Tasks API response:', tasks)

      setCategoryTasks(tasks)
    } catch (err: unknown) {
      console.error('Task loading error:', err)

      setTaskError(getApiErrorMessage(err, 'Could not load category tasks'))
    } finally {
      setTasksLoading(false)
    }
  }
  // Refresh Tasks
  const refreshTasks = async () => {
    if (!tasksModalCategory) return

    setTasksLoading(true)
    setTaskError(null)

    try {
      const tasks = await fetchCategoryTasks(tasksModalCategory.id)
      setCategoryTasks(tasks)
    } catch (err: unknown) {
      setTaskError(getApiErrorMessage(err, 'Could not refresh category tasks'))
    } finally {
      setTasksLoading(false)
    }
  }

  // Open Add / Edit Task Form
  const openTaskEditor = (task?: CategoryTask) => {
    setTaskEditor(task ?? null)
    setTaskName(task?.name ?? '')
    setTaskDescription(task?.description ?? '')
    setTaskActive(task?.active ?? true)
    setTaskDisplayOrder(task?.displayOrder ?? categoryTasks.length)
    setTaskError(null)
    setIsTaskFormOpen(true)
  }

  // Close Task Management Modal
  const closeTasksModal = () => {
    setTasksModalCategory(null)
    setCategoryTasks([])
    setTaskEditor(null)
    setTaskName('')
    setTaskDescription('')
    setTaskActive(true)
    setTaskDisplayOrder(0)
    setIsTaskFormOpen(false)
    setTaskError(null)
  }

  // Save Task
  const saveTask = async () => {
    if (!tasksModalCategory) return

    if (!taskName.trim()) {
      setTaskError('Task name is required.')
      return
    }

    setTasksLoading(true)
    setTaskError(null)

    try {
      const payload = {
        name: taskName.trim(),
        description: taskDescription.trim(),
        active: taskActive,
        displayOrder: taskDisplayOrder,
      }

      if (taskEditor) {
        await updateCategoryTask(tasksModalCategory.id, taskEditor.id, payload)
      } else {
        await createCategoryTask(tasksModalCategory.id, payload)
      }

      const tasks = await fetchCategoryTasks(tasksModalCategory.id)
      setCategoryTasks(tasks)

      setTaskEditor(null)
      setTaskName('')
      setTaskDescription('')
      setTaskActive(true)
      setTaskDisplayOrder(tasks.length)
      setIsTaskFormOpen(false)

      setNotice(`Task saved for "${tasksModalCategory.name}".`)
    } catch (err: unknown) {
      setTaskError(getApiErrorMessage(err, 'Could not save task'))
    } finally {
      setTasksLoading(false)
    }
  }

  // Upload Task Image
  const handleTaskImage = async (task: CategoryTask, file: File) => {
    if (!tasksModalCategory) return

    if (!['image/png', 'image/jpeg'].includes(file.type)) {
      setTaskError('Please select a PNG or JPEG image.')
      return
    }

    setTaskImageBusyId(String(task.id))
    setTaskError(null)

    try {
      await uploadTaskImage(tasksModalCategory.id, task.id, file)

      const tasks = await fetchCategoryTasks(tasksModalCategory.id)
      setCategoryTasks(tasks)

      setNotice(`Image uploaded for "${task.name}".`)
    } catch (err: unknown) {
      setTaskError(getApiErrorMessage(err, 'Could not upload task image'))
    } finally {
      setTaskImageBusyId(null)
    }
  }

  // Remove Task Image
  const handleTaskImageRemove = async (task: CategoryTask) => {
    if (!tasksModalCategory) return

    const confirmed = window.confirm(`Remove the image for "${task.name}"?`)

    if (!confirmed) return

    setTaskImageBusyId(String(task.id))
    setTaskError(null)

    try {
      await deleteTaskImage(tasksModalCategory.id, task.id)

      const tasks = await fetchCategoryTasks(tasksModalCategory.id)
      setCategoryTasks(tasks)

      setNotice(`Image removed from "${task.name}".`)
    } catch (err: unknown) {
      setTaskError(getApiErrorMessage(err, 'Could not remove task image'))
    } finally {
      setTaskImageBusyId(null)
    }
  }

  // Delete Category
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

  // Save Category Form
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const trimmedName = formName.trim()

    if (!acceptPolicies) {
      setNotice('Please accept the Terms & Conditions and Privacy Policy before continuing.')
      return
    }

    if (!trimmedName) {
      setFormNameError('Category name is required.')
      setFormError(null)
      return
    }

    setFormNameError('')

    if (
      formCommission === '' ||
      !Number.isFinite(formCommission) ||
      formCommission < 0 ||
      formCommission > 100
    ) {
      setFormError('Commission is required and must be between 0 and 100.')
      return
    }

    if (!/^[A-Za-z]+(?:\s+[A-Za-z]+)*$/.test(trimmedName)) {
      setFormNameError('Category name can contain only letters and spaces.')
      setFormError(null)
      return
    }

    const normalizedName = trimmedName.toLowerCase()

    const isDuplicate = categories.some(
      (category) =>
        category.name.trim().toLowerCase() === normalizedName &&
        category.id !== editingCategory?.id,
    )

    if (isDuplicate) {
      setFormError(
        `Category "${trimmedName}" already exists. Please enter a different category name.`,
      )
      return
    }

    if (
      formRate <= 0 ||
      !Number.isFinite(formRate) ||
      formMinHours <= 0 ||
      !Number.isFinite(formMinHours)
    ) {
      setFormError('Please enter valid pricing and minimum hours.')
      return
    }

    setIsSubmitting(true)
    setNotice(null)
    setFormError(null)

    try {
      if (editingCategory) {
        await updateCategory(editingCategory.id, {
          name: trimmedName,
          description: formDesc.trim(),
          active: formActive,
          displayOrder: formDisplayOrder,
        })

        if (formImage) {
          await uploadCategoryImage(editingCategory.id, formImage)
        }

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

        setNotice(`Category "${trimmedName}" updated successfully.`)
      } else {
        const created = await createCategory({
          name: trimmedName,
          description: formDesc.trim(),
          active: formActive,
          hourlyRate: Number(formRate),
          minimumHours: Number(formMinHours),
          commissionPercent: Number(formCommission),
          displayOrder: formDisplayOrder,
        })

        if (formImage) {
          await uploadCategoryImage(created.id, formImage)
        }

        if (created.ratePublishError) {
          setNotice(
            `Category created, but its pricing was not saved: ${created.ratePublishError}. Edit the category to set the rate.`,
          )
        } else {
          setNotice(`Category "${trimmedName}" created successfully.`)
        }
      }

      await loadData()

      setFormError(null)
      setIsModalOpen(false)
      setAcceptPolicies(false)
    } catch (err: unknown) {
      const message = getApiErrorMessage(err, 'Could not save category')

      if (
        message.toLowerCase().includes('already exists') ||
        message.toLowerCase().includes('duplicate')
      ) {
        setFormError(
          `Category "${trimmedName}" already exists. Please enter a different category name.`,
        )
      } else {
        setFormError(message)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  // Calculate Helper Payout
  const calcHelperRate = (rate: number, commission: number | '') => {
    if (commission === '') return 0

    return Math.round(rate * (1 - commission / 100))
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

        .dark .categories-page .text-slate-500,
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

        .categories-page input:focus,
        .categories-page textarea:focus,
        .categories-page select:focus {
          border-color: var(--primary-color) !important;
          box-shadow: 0 0 0 3px var(--primary-color-soft) !important;
          outline: none !important;
        }

        .dark .categories-page .hover\\:bg-slate-50:hover,
        .dark .categories-page .hover\\:bg-slate-50\\/70:hover,
        .dark .categories-page .hover\\:bg-slate-50\\/80:hover,
        .dark .categories-page .hover\\:bg-slate-100:hover,
        .dark .categories-page .hover\\:bg-slate-200:hover {
          background-color: #374151 !important;
        }

        .dark .categories-page .hover\\:text-slate-900:hover,
        .dark .categories-page .hover\\:text-slate-800:hover {
          color: #ffffff !important;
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
            type="button"
            onClick={() => void loadData()}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            <span>Refresh</span>
          </button>

          <button
            type="button"
            onClick={openAddModal}
            className="btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-sm transition focus:outline-none focus:ring-4 focus:ring-[var(--primary-color-soft)]"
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

          <button
            type="button"
            onClick={() => setNotice(null)}
            className="text-blue-500 hover:text-blue-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>

          <button
            type="button"
            onClick={() => void loadData()}
            className="ml-auto font-semibold underline"
          >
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
                type="button"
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
              type="button"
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
              type="button"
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
                      <div className="h-11 w-11 overflow-hidden rounded-xl bg-primary-soft text-primary transition group-hover:ring-2 group-hover:ring-primary/20">
                        {cat.imageObjectKey ? (
                          <img
                            src={`/api/v1/catalog-media/categories/${cat.id}/image`}
                            alt={cat.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center">
                            <IconComp className="h-5 w-5" />
                          </div>
                        )}
                      </div>

                      <div>
                        <h3 className="font-bold text-slate-900">{cat.name}</h3>
                        <p className="text-xs text-slate-500">ID: #{cat.id}</p>
                      </div>
                    </div>

                    <button
                      type="button"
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
                      type="button"
                      onClick={() => void openTasksModal(cat)}
                      className="rounded-lg p-1.5 text-slate-400 transition hover:bg-primary-soft hover:text-primary"
                      title="Manage tasks"
                      aria-label={`Manage tasks for ${cat.name}`}
                    >
                      <Layers className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => openEditModal(cat)}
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
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/75 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Base Rate</th>
                <th className="px-5 py-3.5">Min. Hours</th>
                <th className="px-5 py-3.5">Commission</th>
                <th className="px-5 py-3.5">Helper Payout</th>
                <th className="px-5 py-3.5">Order</th>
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

                    <td className="px-5 py-3.5 font-semibold text-primary">
                      {cat.commissionPercent}%
                    </td>

                    <td className="px-5 py-3.5 font-medium text-emerald-700">₹{helperRate}</td>

                    <td className="px-5 py-3.5">{cat.displayOrder ?? 0}</td>

                    <td className="px-5 py-3.5">
                      <button
                        type="button"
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
                        type="button"
                        onClick={() => void openTasksModal(cat)}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-primary"
                        title="Manage tasks"
                        aria-label={`Manage tasks for ${cat.name}`}
                      >
                        <Layers className="h-4 w-4" />
                      </button>

                      <button
                        type="button"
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

      {/* ADD / EDIT CATEGORY MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm sm:p-6">
          <div className="flex max-h-[calc(100vh-1.5rem)] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900 sm:max-h-[calc(100vh-3rem)]">
            <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-slate-700 sm:px-6">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {editingCategory ? 'Edit Category & Pricing' : 'Add New Category'}
              </h2>

              <button
                type="button"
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

            <form onSubmit={handleSubmit} className="min-h-0 space-y-4 overflow-y-auto p-5 sm:p-6">
              {/* Category Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Category Name *
                </label>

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

              {/* Description */}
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

              {/* Display Order and Category Image */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Display order
                  </label>

                  <input
                    type="number"
                    min={0}
                    value={formDisplayOrder}
                    onChange={(e) => setFormDisplayOrder(Math.max(0, Number(e.target.value) || 0))}
                    className="mt-1.5 block w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Category image
                  </label>

                  <label className="mt-1.5 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50">
                    <Upload className="h-4 w-4" />

                    <span className="max-w-[150px] truncate">
                      {formImage
                        ? formImage.name
                        : editingCategory
                          ? 'Replace image'
                          : 'Upload image'}
                    </span>

                    <input
                      type="file"
                      accept="image/png,image/jpeg"
                      className="hidden"
                      onChange={(e) => setFormImage(e.target.files?.[0] ?? null)}
                    />
                  </label>
                </div>
              </div>

              {/* Existing Category Image */}
              {editingCategory && (
                <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/60">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
                    {editingCategory.imageObjectKey ? (
                      <img
                        src={`/api/v1/catalog-media/categories/${editingCategory.id}/image`}
                        alt={editingCategory.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-slate-400">
                        <ImageIcon className="h-5 w-5" />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                      Customer image preview
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      PNG or JPEG · catalog media API
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => void openTasksModal(editingCategory)}
                    className="shrink-0 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-primary hover:text-primary dark:border-slate-700 dark:text-slate-200"
                  >
                    Manage tasks
                  </button>

                  <button
                    type="button"
                    onClick={() => void handleCategoryImageRemove()}
                    disabled={categoryImageBusy || !editingCategory.imageObjectKey}
                    className="shrink-0 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-900 dark:hover:bg-red-950/40"
                  >
                    {categoryImageBusy ? 'Removing...' : 'Remove'}
                  </button>
                </div>
              )}

              {/* Pricing */}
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

              {/* Helper Payout */}
              <div className="flex justify-between rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
                <span>Calculated Helper Payout:</span>

                <span className="font-bold text-emerald-700">
                  {formCommission === ''
                    ? '—'
                    : `₹${calcHelperRate(formRate, formCommission)} / hr`}
                </span>
              </div>

              {/* Active */}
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

              {/* Policies */}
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
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-[var(--primary-color)]"
                  />

                  <div className="text-xs leading-5 text-slate-600">
                    <p>
                      <label htmlFor="accept-policies">I agree to the </label>

                      <Link
                        to={ROUTE_PATHS.termsAndConditions}
                        className="font-semibold text-primary underline underline-offset-2 hover:opacity-75"
                      >
                        Terms &amp; Conditions
                      </Link>

                      <span> and </span>

                      <Link
                        to={ROUTE_PATHS.privacyPolicy}
                        className="font-semibold text-primary underline underline-offset-2 hover:opacity-75"
                      >
                        Privacy Policy
                      </Link>

                      <span>.</span>
                    </p>

                    <p className="mt-1 text-[11px] text-slate-500">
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

              {/* Category Form Actions */}
              <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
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
                  className="btn-primary rounded-xl px-5 py-2 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-50"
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

      {/* TASK MANAGEMENT MODAL */}
      {tasksModalCategory && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-6">
          <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">
            {/* Task Modal Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-slate-700">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Task Management
                </h2>

                <p className="mt-1 text-xs text-slate-500">Category: {tasksModalCategory.name}</p>
              </div>

              <button
                type="button"
                onClick={closeTasksModal}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
                aria-label="Close task management"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Task Modal Body */}
            <div className="min-h-0 space-y-4 overflow-y-auto p-5">
              {/* Task Error */}
              {taskError && (
                <div className="flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{taskError}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setTaskError(null)}
                    aria-label="Dismiss task error"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}

              {/* Add Task Button */}
              {!isTaskFormOpen && (
                <button
                  type="button"
                  onClick={() => openTaskEditor()}
                  className="btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
                >
                  <Plus className="h-4 w-4" />
                  Add Task
                </button>
              )}

              {/* Task Add / Edit Form */}
              {isTaskFormOpen && (
                <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50">
                  <h3 className="font-semibold text-slate-900 dark:text-white">
                    {taskEditor ? 'Edit Task' : 'Create New Task'}
                  </h3>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                      Task Name *
                    </label>

                    <input
                      type="text"
                      value={taskName}
                      onChange={(e) => {
                        setTaskName(e.target.value)
                        setTaskError(null)
                      }}
                      placeholder="Enter task name"
                      maxLength={120}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                      Description
                    </label>

                    <textarea
                      rows={3}
                      value={taskDescription}
                      onChange={(e) => setTaskDescription(e.target.value)}
                      placeholder="Describe this task..."
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                        Display Order
                      </label>

                      <input
                        type="number"
                        min={0}
                        value={taskDisplayOrder}
                        onChange={(e) =>
                          setTaskDisplayOrder(Math.max(0, Number(e.target.value) || 0))
                        }
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      />
                    </div>

                    <label className="flex items-center gap-2 self-end pb-3 text-xs font-semibold text-slate-700 dark:text-slate-200">
                      <input
                        type="checkbox"
                        checked={taskActive}
                        onChange={(e) => setTaskActive(e.target.checked)}
                        className="h-4 w-4 accent-[var(--primary-color)]"
                      />
                      Active Task
                    </label>
                  </div>

                  <div className="flex justify-end gap-2 border-t border-slate-200 pt-3 dark:border-slate-700">
                    <button
                      type="button"
                      onClick={() => {
                        setIsTaskFormOpen(false)
                        setTaskEditor(null)
                        setTaskName('')
                        setTaskDescription('')
                        setTaskActive(true)
                        setTaskDisplayOrder(categoryTasks.length)
                        setTaskError(null)
                      }}
                      disabled={tasksLoading}
                      className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-white dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                      Cancel
                    </button>

                    <button
                      type="button"
                      onClick={() => void saveTask()}
                      disabled={tasksLoading || !taskName.trim()}
                      className="btn-primary rounded-xl px-5 py-2 text-xs font-semibold disabled:opacity-50"
                    >
                      {tasksLoading ? 'Saving...' : taskEditor ? 'Update Task' : 'Create Task'}
                    </button>
                  </div>
                </div>
              )}

              {/* Existing Tasks */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Existing Tasks ({categoryTasks.length})
                  </h3>

                  <button
                    type="button"
                    onClick={() => void refreshTasks()}
                    disabled={tasksLoading}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${tasksLoading ? 'animate-spin' : ''}`} />
                    Refresh
                  </button>
                </div>

                {tasksLoading && categoryTasks.length === 0 ? (
                  <div className="py-10 text-center text-sm text-slate-500">
                    <RefreshCw className="mx-auto mb-2 h-6 w-6 animate-spin text-primary" />
                    Loading tasks...
                  </div>
                ) : categoryTasks.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-300 py-10 text-center dark:border-slate-700">
                    <Layers className="mx-auto mb-2 h-8 w-8 text-slate-300" />

                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                      No tasks found
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Add your first task to this category.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {categoryTasks.map((task) => (
                      <div
                        key={task.id}
                        className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800/40 sm:flex-row sm:items-center"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-primary-soft text-primary">
                          <ImageIcon className="h-5 w-5" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                              {task.name}
                            </h4>

                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                task.active
                                  ? 'bg-emerald-50 text-emerald-700'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              {task.active ? 'Active' : 'Inactive'}
                            </span>
                          </div>

                          <p className="mt-1 text-xs text-slate-500">
                            {task.description || 'No description provided.'}
                          </p>

                          <p className="mt-1 text-[11px] text-slate-400">
                            Display order: {task.displayOrder ?? 0}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {/* Upload Task Image */}
                          <label
                            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:border-primary hover:text-primary dark:border-slate-600 dark:text-slate-200 ${
                              taskImageBusyId !== null ? 'pointer-events-none opacity-50' : ''
                            }`}
                          >
                            <Upload className="h-3.5 w-3.5" />

                            {taskImageBusyId === String(task.id) ? 'Working...' : 'Upload Image'}

                            <input
                              type="file"
                              accept="image/png,image/jpeg"
                              className="hidden"
                              disabled={taskImageBusyId !== null}
                              onChange={(e) => {
                                const file = e.target.files?.[0]

                                if (file) {
                                  void handleTaskImage(task, file)
                                }

                                e.target.value = ''
                              }}
                            />
                          </label>

                          {/* Remove Task Image */}
                          <button
                            type="button"
                            onClick={() => void handleTaskImageRemove(task)}
                            disabled={taskImageBusyId !== null}
                            className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                          >
                            Remove Image
                          </button>

                          {/* Edit Task */}
                          <button
                            type="button"
                            onClick={() => openTaskEditor(task)}
                            className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:border-primary hover:bg-primary-soft hover:text-primary dark:border-slate-600"
                            title="Edit task"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Task Modal Footer */}
            <div className="flex shrink-0 justify-end border-t border-slate-100 px-5 py-4 dark:border-slate-700">
              <button
                type="button"
                onClick={closeTasksModal}
                className="rounded-xl border border-slate-200 px-5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
