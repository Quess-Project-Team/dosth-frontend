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
  Trash2,
  CheckCircle2,
  LayoutGrid,
  List,
  ArrowUpDown,
  Tag,
  DollarSign,
  Percent,
  Users,
  X,
  Clock,
  Layers,
} from 'lucide-react'
import { initialCategories } from '../../data/categoryData'
import type { CategoryStatusFilter, ServiceCategory } from '../../types/category.types'

const CATEGORIES_STORAGE_KEY = 'dosth_admin_categories'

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

function loadCategories(): ServiceCategory[] {
  if (typeof window === 'undefined') return initialCategories
  try {
    const raw = localStorage.getItem(CATEGORIES_STORAGE_KEY)
    if (!raw) return initialCategories
    const parsed = JSON.parse(raw) as ServiceCategory[]
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : initialCategories
  } catch {
    return initialCategories
  }
}

export default function Categories() {
  const [categories, setCategories] = useState<ServiceCategory[]>(loadCategories)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<CategoryStatusFilter>('ALL')
  const [sortBy, setSortBy] = useState<'name' | 'rate-desc' | 'rate-asc' | 'commission'>('name')
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid')
  const [notice, setNotice] = useState<string | null>(null)

  // Modals state
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<ServiceCategory | null>(null)
  const [taskModalCategory, setTaskModalCategory] = useState<ServiceCategory | null>(null)
  const [newTaskInput, setNewTaskInput] = useState('')

  // Form State
  const [formName, setFormName] = useState('')
  const [formDesc, setFormDesc] = useState('')
  const [formIcon, setFormIcon] = useState('Sparkles')
  const [formRate, setFormRate] = useState<number>(350)
  const [formMinHours, setFormMinHours] = useState<number>(1)
  const [formCommission, setFormCommission] = useState<number>(15)
  const [formActive, setFormActive] = useState(true)
  const [formPopular, setFormPopular] = useState(false)

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(categories))
  }, [categories])

  // Filtered and sorted
  const filteredCategories = useMemo(() => {
    return categories
      .filter((cat) => {
        const matchesSearch =
          cat.name.toLowerCase().includes(search.toLowerCase()) ||
          cat.description.toLowerCase().includes(search.toLowerCase()) ||
          cat.tasks.some((t) => t.name.toLowerCase().includes(search.toLowerCase()))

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

  // Stats calculation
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
    setFormDesc('')
    setFormIcon('Sparkles')
    setFormRate(350)
    setFormMinHours(1)
    setFormCommission(15)
    setFormActive(true)
    setFormPopular(false)
    setIsModalOpen(true)
  }

  // Open Edit Modal
  const openEditModal = (cat: ServiceCategory) => {
    setEditingCategory(cat)
    setFormName(cat.name)
    setFormDesc(cat.description)
    setFormIcon(cat.iconName)
    setFormRate(cat.baseHourlyRate)
    setFormMinHours(cat.minimumHours)
    setFormCommission(cat.commissionPercent)
    setFormActive(cat.active)
    setFormPopular(cat.popular)
    setIsModalOpen(true)
  }

  // Toggle Active Status
  const toggleStatus = (id: string) => {
    setCategories((prev) =>
      prev.map((cat) => {
        if (cat.id === id) {
          const updated = !cat.active
          setNotice(`Category "${cat.name}" is now ${updated ? 'active' : 'inactive'}.`)
          return { ...cat, active: updated, updatedAt: new Date().toISOString() }
        }
        return cat
      }),
    )
  }

  // Save Category Form (Add / Edit)
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!formName.trim()) return

    if (editingCategory) {
      setCategories((prev) =>
        prev.map((cat) =>
          cat.id === editingCategory.id
            ? {
                ...cat,
                name: formName.trim(),
                description: formDesc.trim(),
                iconName: formIcon,
                baseHourlyRate: Number(formRate),
                minimumHours: Number(formMinHours),
                commissionPercent: Number(formCommission),
                active: formActive,
                popular: formPopular,
                updatedAt: new Date().toISOString(),
              }
            : cat,
        ),
      )
      setNotice(`Category "${formName.trim()}" updated successfully.`)
    } else {
      const newCat: ServiceCategory = {
        id: `CAT-${Math.floor(100 + Math.random() * 900)}`,
        name: formName.trim(),
        slug: formName.trim().toLowerCase().replace(/\s+/g, '-'),
        description: formDesc.trim(),
        iconName: formIcon,
        baseHourlyRate: Number(formRate),
        minimumHours: Number(formMinHours),
        commissionPercent: Number(formCommission),
        active: formActive,
        popular: formPopular,
        tasksCount: 1,
        activeHelpersCount: 0,
        totalBookings: 0,
        tasks: [{ id: `TSK-${Date.now()}`, name: 'General Support & Consultation', active: true }],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      setCategories((prev) => [newCat, ...prev])
      setNotice(`Category "${newCat.name}" created successfully.`)
    }

    setIsModalOpen(false)
  }

  // Add Task to Category
  const handleAddTask = (e: FormEvent) => {
    e.preventDefault()
    if (!taskModalCategory || !newTaskInput.trim()) return

    const newTask = {
      id: `TSK-${Date.now()}`,
      name: newTaskInput.trim(),
      active: true,
    }

    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === taskModalCategory.id
          ? {
              ...cat,
              tasks: [...cat.tasks, newTask],
              tasksCount: cat.tasks.length + 1,
              updatedAt: new Date().toISOString(),
            }
          : cat,
      ),
    )

    setTaskModalCategory((prev) =>
      prev ? { ...prev, tasks: [...prev.tasks, newTask], tasksCount: prev.tasks.length + 1 } : null,
    )
    setNewTaskInput('')
  }

  // Remove Task
  const handleRemoveTask = (taskId: string) => {
    if (!taskModalCategory) return

    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === taskModalCategory.id
          ? {
              ...cat,
              tasks: cat.tasks.filter((t) => t.id !== taskId),
              tasksCount: Math.max(0, cat.tasks.length - 1),
              updatedAt: new Date().toISOString(),
            }
          : cat,
      ),
    )

    setTaskModalCategory((prev) =>
      prev
        ? {
            ...prev,
            tasks: prev.tasks.filter((t) => t.id !== taskId),
            tasksCount: Math.max(0, prev.tasks.length - 1),
          }
        : null,
    )
  }

  // Helper Payout Calculation helper
  const calcHelperRate = (rate: number, comm: number) => {
    return Math.round(rate * (1 - comm / 100))
  }

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 shadow-sm">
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

        <button
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-100"
        >
          <Plus className="h-4 w-4" />
          Add Category
        </button>
      </div>

      {/* Alert Notice */}
      {notice && (
        <div className="flex items-center justify-between rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-900">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0" />
            <span>{notice}</span>
          </div>
          <button
            onClick={() => setNotice(null)}
            className="text-blue-700 hover:text-blue-900 text-xs font-semibold"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Categories
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Layers className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900">{totalCategories}</span>
            <span className="text-xs text-emerald-600 font-medium">
              {activeCategoriesCount} active
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Avg. Hourly Rate
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <DollarSign className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900">₹{avgHourlyRate}</span>
            <span className="text-xs text-slate-500">/ hour base</span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Avg. Commission
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Percent className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900">{avgCommission}%</span>
            <span className="text-xs text-slate-500">platform take rate</span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Active Helpers
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
              <Users className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900">{totalHelpers}</span>
            <span className="text-xs text-slate-500">across services</span>
          </div>
        </div>
      </div>

      {/* Filter and Control Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs md:flex-row md:items-center md:justify-between">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search categories or tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Status Filter Tabs */}
          <div className="flex rounded-xl bg-slate-100 p-1">
            {(['ALL', 'ACTIVE', 'INACTIVE'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setStatusFilter(filter)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  statusFilter === filter
                    ? 'bg-white text-blue-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {filter === 'ALL' ? 'All' : filter === 'ACTIVE' ? 'Active' : 'Inactive'}
              </button>
            ))}
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700">
            <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="bg-transparent font-medium focus:outline-none"
            >
              <option value="name">Name (A-Z)</option>
              <option value="rate-desc">Price: High to Low</option>
              <option value="rate-asc">Price: Low to High</option>
              <option value="commission">Commission %</option>
            </select>
          </div>

          {/* View Mode Switcher */}
          <div className="flex rounded-xl border border-slate-200 p-0.5">
            <button
              onClick={() => setViewMode('grid')}
              title="Grid View"
              className={`rounded-lg p-1.5 ${viewMode === 'grid' ? 'bg-slate-100 text-blue-600' : 'text-slate-400 hover:text-slate-700'}`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              title="Table View"
              className={`rounded-lg p-1.5 ${viewMode === 'table' ? 'bg-slate-100 text-blue-600' : 'text-slate-400 hover:text-slate-700'}`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredCategories.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-dashed border-slate-200 bg-white p-12 text-center text-slate-500">
              No service categories match your criteria.
            </div>
          ) : (
            filteredCategories.map((cat) => {
              const IconComp = getIconComponent(cat.iconName)
              const helperRate = calcHelperRate(cat.baseHourlyRate, cat.commissionPercent)
              const platformFee = cat.baseHourlyRate - helperRate

              return (
                <div
                  key={cat.id}
                  className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-xs transition hover:shadow-md ${
                    cat.active
                      ? 'border-slate-200'
                      : 'border-slate-200/80 bg-slate-50/50 opacity-80'
                  }`}
                >
                  <div>
                    {/* Card Top */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                            cat.active ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-400'
                          }`}
                        >
                          <IconComp className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-900">{cat.name}</h3>
                          <span className="text-xs text-slate-400 font-mono">{cat.id}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {cat.popular && (
                          <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700 ring-1 ring-inset ring-amber-600/20">
                            Popular
                          </span>
                        )}
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ${
                            cat.active
                              ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/20'
                              : 'bg-slate-100 text-slate-600 ring-slate-400/20'
                          }`}
                        >
                          {cat.active ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-slate-600 line-clamp-2">
                      {cat.description}
                    </p>

                    {/* Pricing Breakdown Card */}
                    <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 space-y-2.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500">Customer Base Rate</span>
                        <span className="text-base font-bold text-slate-900">
                          ₹{cat.baseHourlyRate}
                          <span className="text-xs font-normal text-slate-500">/hr</span>
                        </span>
                      </div>

                      <div className="h-px bg-slate-200/70" />

                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-slate-400 block text-[10px] uppercase font-semibold">
                            Platform Fee ({cat.commissionPercent}%)
                          </span>
                          <span className="font-medium text-slate-700">₹{platformFee}/hr</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[10px] uppercase font-semibold">
                            Helper Net Payout
                          </span>
                          <span className="font-bold text-emerald-700">₹{helperRate}/hr</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" /> Min booking: {cat.minimumHours} hr(s)
                        </span>
                        <span>{cat.activeHelpersCount} Helpers</span>
                      </div>
                    </div>

                    {/* Sub-tasks tags */}
                    <div className="mt-3.5">
                      <div className="flex items-center justify-between text-xs font-medium text-slate-500 mb-1.5">
                        <span>Tasks Included ({cat.tasks.length})</span>
                        <button
                          onClick={() => setTaskModalCategory(cat)}
                          className="text-blue-600 hover:text-blue-700 hover:underline text-[11px]"
                        >
                          Manage
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {cat.tasks.slice(0, 3).map((t) => (
                          <span
                            key={t.id}
                            className="rounded-md bg-white border border-slate-200 px-2 py-0.5 text-[11px] text-slate-600 truncate max-w-[190px]"
                          >
                            {t.name}
                          </span>
                        ))}
                        {cat.tasks.length > 3 && (
                          <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">
                            +{cat.tasks.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Actions Footer */}
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
                    <button
                      type="button"
                      onClick={() => toggleStatus(cat.id)}
                      className={`text-xs font-medium transition ${
                        cat.active
                          ? 'text-rose-600 hover:text-rose-700'
                          : 'text-emerald-600 hover:text-emerald-700'
                      }`}
                    >
                      {cat.active ? 'Deactivate' : 'Activate'}
                    </button>

                    <button
                      type="button"
                      onClick={() => openEditModal(cat)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition"
                    >
                      <Edit2 className="h-3.5 w-3.5" />
                      Edit Pricing
                    </button>
                  </div>
                </div>
              )
            })
          )}
        </div>
      ) : (
        /* Table View */
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-100">
                <tr>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-4 py-3.5">Base Rate</th>
                  <th className="px-4 py-3.5">Commission</th>
                  <th className="px-4 py-3.5">Helper Net</th>
                  <th className="px-4 py-3.5">Min Hours</th>
                  <th className="px-4 py-3.5">Helpers</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredCategories.map((cat) => {
                  const IconComp = getIconComponent(cat.iconName)
                  const helperRate = calcHelperRate(cat.baseHourlyRate, cat.commissionPercent)

                  return (
                    <tr key={cat.id} className="hover:bg-slate-50/70 transition">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                            <IconComp className="h-4.5 w-4.5" />
                          </div>
                          <div>
                            <div className="font-semibold text-slate-900">{cat.name}</div>
                            <div className="text-xs text-slate-400">{cat.tasks.length} tasks</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-slate-900">
                        ₹{cat.baseHourlyRate}/hr
                      </td>
                      <td className="px-4 py-3.5 text-slate-600">{cat.commissionPercent}%</td>
                      <td className="px-4 py-3.5 font-medium text-emerald-700">₹{helperRate}/hr</td>
                      <td className="px-4 py-3.5 text-slate-600">{cat.minimumHours} hrs</td>
                      <td className="px-4 py-3.5 text-slate-600">{cat.activeHelpersCount}</td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${
                            cat.active
                              ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/20'
                              : 'bg-slate-100 text-slate-600 ring-slate-400/20'
                          }`}
                        >
                          {cat.active ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right space-x-2">
                        <button
                          onClick={() => setTaskModalCategory(cat)}
                          className="text-xs font-medium text-slate-600 hover:text-blue-600 hover:underline"
                        >
                          Tasks
                        </button>
                        <button
                          onClick={() => openEditModal(cat)}
                          className="text-xs font-semibold text-blue-600 hover:underline"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => toggleStatus(cat.id)}
                          className={`text-xs font-medium hover:underline ${
                            cat.active ? 'text-rose-600' : 'text-emerald-600'
                          }`}
                        >
                          {cat.active ? 'Disable' : 'Enable'}
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add / Edit Category Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900">
                {editingCategory ? 'Edit Category & Pricing' : 'Add New Service Category'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Category Name
                </label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g. Home Deep Cleaning"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  placeholder="Summary of services covered under this category..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100"
                />
              </div>

              {/* Pricing Controls Grid */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Base Rate (₹/hr)
                  </label>
                  <input
                    type="number"
                    min={100}
                    step={10}
                    required
                    value={formRate}
                    onChange={(e) => setFormRate(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Min Hours
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={12}
                    required
                    value={formMinHours}
                    onChange={(e) => setFormMinHours(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Commission (%)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={50}
                    required
                    value={formCommission}
                    onChange={(e) => setFormCommission(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Live Payout Preview Box */}
              <div className="rounded-xl border border-emerald-100 bg-emerald-50/70 p-3 text-xs">
                <div className="flex justify-between font-medium text-emerald-950">
                  <span>Helper Hourly Net:</span>
                  <span className="font-bold text-emerald-800">
                    ₹{calcHelperRate(formRate, formCommission)}/hr
                  </span>
                </div>
                <div className="flex justify-between text-emerald-700 mt-1">
                  <span>Platform Fee Per Hour:</span>
                  <span>₹{formRate - calcHelperRate(formRate, formCommission)}/hr</span>
                </div>
              </div>

              {/* Toggles */}
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-slate-700">
                  <input
                    type="checkbox"
                    checked={formPopular}
                    onChange={(e) => setFormPopular(e.target.checked)}
                    className="h-4 w-4 rounded text-blue-600 focus:ring-blue-500"
                  />
                  Feature as "Popular Service"
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-slate-700">
                  <input
                    type="checkbox"
                    checked={formActive}
                    onChange={(e) => setFormActive(e.target.checked)}
                    className="h-4 w-4 rounded text-blue-600 focus:ring-blue-500"
                  />
                  Active on platform
                </label>
              </div>

              <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 shadow-sm"
                >
                  {editingCategory ? 'Save Changes' : 'Create Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Manage Tasks Modal */}
      {taskModalCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">{taskModalCategory.name}</h3>
                <p className="text-xs text-slate-500">Manage checklist tasks for this category</p>
              </div>
              <button
                onClick={() => setTaskModalCategory(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Add Task Input */}
            <form onSubmit={handleAddTask} className="mt-4 flex gap-2">
              <input
                type="text"
                placeholder="Add new task (e.g. Balcony wash)..."
                value={newTaskInput}
                onChange={(e) => setNewTaskInput(e.target.value)}
                className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-xl bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Add
              </button>
            </form>

            {/* Tasks List */}
            <div className="mt-4 max-h-60 overflow-y-auto space-y-2 pr-1">
              {taskModalCategory.tasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-800"
                >
                  <span className="font-medium truncate pr-2">{task.name}</span>
                  <button
                    onClick={() => handleRemoveTask(task.id)}
                    className="text-slate-400 hover:text-rose-600 p-1"
                    title="Remove task"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-5 border-t border-slate-100 pt-3 text-right">
              <button
                onClick={() => setTaskModalCategory(null)}
                className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
