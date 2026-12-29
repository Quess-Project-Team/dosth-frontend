// import { useEffect, useMemo, useState, type FormEvent } from 'react'
// import { createPortal } from 'react-dom'
// import { Link } from 'react-router-dom'
// import {
//   Sparkles,
//   Zap,
//   Wrench,
//   Airplay,
//   Hammer,
//   Paintbrush,
//   HeartHandshake,
//   ShieldAlert,
//   Search,
//   Plus,
//   Edit2,
//   CheckCircle2,
//   LayoutGrid,
//   List,
//   ArrowUpDown,
//   Tag,
//   DollarSign,
//   Percent,
//   Users,
//   X,
//   Layers,
//   RefreshCw,
//   AlertCircle,
//   Trash2,
//   Upload,
//   Image as ImageIcon,
// } from 'lucide-react'

// import type {
//   CategoryStatusFilter,
//   CategoryTask,
//   ServiceCategory,
// } from '../../types/category.types'

// import { ROUTE_PATHS } from '../../routes/routePaths'

// import {
//   fetchCategories,
//   createCategory,
//   updateCategory,
//   deleteCategory,
//   publishCategoryRate,
//   uploadCategoryImage,
//   deleteCategoryImage,
//   fetchCategoryTasks,
//   createCategoryTask,
//   updateCategoryTask,
//   uploadTaskImage,
//   deleteTaskImage,
// } from '../../services/categoryService'

// import { getApiErrorMessage } from '../../utils/apiError'

// const iconMap: Record<string, typeof Sparkles> = {
//   Sparkles,
//   Zap,
//   Wrench,
//   Airplay,
//   Hammer,
//   Paintbrush,
//   HeartHandshake,
//   ShieldAlert,
// }

// function getIconComponent(name: string) {
//   return iconMap[name] || Tag
// }

// export default function Categories() {
//   const [categories, setCategories] = useState<ServiceCategory[]>([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)

//   const [search, setSearch] = useState('')
//   const [statusFilter, setStatusFilter] = useState<CategoryStatusFilter>('ALL')

//   const [sortBy, setSortBy] = useState<'name' | 'rate-desc' | 'rate-asc' | 'commission'>('name')

//   const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid')
//   const [notice, setNotice] = useState<string | null>(null)

//   // Category modal
//   const [isModalOpen, setIsModalOpen] = useState(false)
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [deletingCategoryId, setDeletingCategoryId] = useState<string | null>(null)
//   const [editingCategory, setEditingCategory] = useState<ServiceCategory | null>(null)
//   const [formDisplayOrder, setFormDisplayOrder] = useState(0)
//   const [formImage, setFormImage] = useState<File | null>(null)
//   const [categoryImageBusy, setCategoryImageBusy] = useState(false)

//   // Task management
//   const [tasksModalCategory, setTasksModalCategory] = useState<ServiceCategory | null>(null)
//   const [categoryTasks, setCategoryTasks] = useState<CategoryTask[]>([])
//   const [tasksLoading, setTasksLoading] = useState(false)
//   const [taskEditor, setTaskEditor] = useState<CategoryTask | null>(null)
//   const [taskName, setTaskName] = useState('')
//   const [taskDescription, setTaskDescription] = useState('')
//   const [taskActive, setTaskActive] = useState(true)
//   const [taskDisplayOrder, setTaskDisplayOrder] = useState(0)
//   const [isTaskFormOpen, setIsTaskFormOpen] = useState(false)
//   const [taskImageBusyId, setTaskImageBusyId] = useState<string | null>(null)
//   const [taskError, setTaskError] = useState<string | null>(null)

//   // Category form
//   const [formName, setFormName] = useState('')
//   const [formNameError, setFormNameError] = useState('')
//   const [formError, setFormError] = useState<string | null>(null)
//   const [formDesc, setFormDesc] = useState('')
//   const [formRate, setFormRate] = useState(350)
//   const [formMinHours, setFormMinHours] = useState(1)
//   const [formCommission, setFormCommission] = useState<number | ''>('')
//   const [formActive, setFormActive] = useState(true)
//   const [acceptPolicies, setAcceptPolicies] = useState(false)

//   // Load categories
//   const loadData = async () => {
//     setLoading(true)
//     setError(null)

//     try {
//       const data = await fetchCategories()
//       setCategories(data)
//     } catch (err: unknown) {
//       setError(getApiErrorMessage(err, 'Failed to load categories'))
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => {
//     void loadData()
//   }, [])

//   // Search, filter and sort
//   const filteredCategories = useMemo(() => {
//     return categories
//       .filter((cat) => {
//         const searchText = search.toLowerCase().trim()

//         const matchesSearch =
//           cat.name.toLowerCase().includes(searchText) ||
//           (cat.description || '').toLowerCase().includes(searchText)

//         const matchesStatus =
//           statusFilter === 'ALL' ||
//           (statusFilter === 'ACTIVE' && cat.active) ||
//           (statusFilter === 'INACTIVE' && !cat.active)

//         return matchesSearch && matchesStatus
//       })
//       .sort((a, b) => {
//         if (sortBy === 'name') return a.name.localeCompare(b.name)
//         if (sortBy === 'rate-desc') return b.baseHourlyRate - a.baseHourlyRate
//         if (sortBy === 'rate-asc') return a.baseHourlyRate - b.baseHourlyRate
//         if (sortBy === 'commission') {
//           return b.commissionPercent - a.commissionPercent
//         }
//         return 0
//       })
//   }, [categories, search, statusFilter, sortBy])

//   // Dashboard statistics
//   const totalCategories = categories.length

//   const activeCategoriesCount = categories.filter((category) => category.active).length

//   const avgHourlyRate = Math.round(
//     categories.reduce((acc, category) => acc + category.baseHourlyRate, 0) / (totalCategories || 1),
//   )

//   const avgCommission = Math.round(
//     categories.reduce((acc, category) => acc + category.commissionPercent, 0) /
//       (totalCategories || 1),
//   )

//   const totalHelpers = categories.reduce((acc, category) => acc + category.activeHelpersCount, 0)

//   const calcHelperRate = (rate: number, commission: number | '') => {
//     if (commission === '') return 0
//     return Math.round(rate * (1 - commission / 100))
//   }

//   // Open Add Category modal
//   const openAddModal = () => {
//     setEditingCategory(null)
//     setFormName('')
//     setFormNameError('')
//     setFormError(null)
//     setFormDesc('')
//     setFormRate(350)
//     setFormMinHours(1)
//     setFormCommission('')
//     setFormActive(true)
//     setFormDisplayOrder(0)
//     setFormImage(null)
//     setAcceptPolicies(false)
//     setNotice(null)
//     setIsModalOpen(true)
//   }

//   // Open Edit Category modal
//   const openEditModal = (category: ServiceCategory) => {
//     setEditingCategory(category)
//     setFormName(category.name)
//     setFormNameError('')
//     setFormError(null)
//     setFormDesc(category.description || '')
//     setFormRate(category.baseHourlyRate)
//     setFormMinHours(category.minimumHours)
//     setFormCommission(category.commissionPercent)
//     setFormActive(category.active)
//     setFormDisplayOrder(category.displayOrder ?? 0)
//     setFormImage(null)
//     setAcceptPolicies(false)
//     setNotice(null)
//     setIsModalOpen(true)
//   }

//   // Activate / deactivate category
//   const toggleStatus = async (id: string) => {
//     const target = categories.find((category) => category.id === id)
//     if (!target) return

//     const nextStatus = !target.active

//     try {
//       await updateCategory(id, { active: nextStatus })

//       setCategories((prev) =>
//         prev.map((category) =>
//           category.id === id ? { ...category, active: nextStatus } : category,
//         ),
//       )

//       setNotice(`Category "${target.name}" is now ${nextStatus ? 'active' : 'inactive'}.`)
//     } catch (err: unknown) {
//       setNotice(getApiErrorMessage(err, `Failed to update status for "${target.name}".`))
//     }
//   }

//   // Remove category image
//   const handleCategoryImageRemove = async () => {
//     if (!editingCategory) return

//     setCategoryImageBusy(true)

//     try {
//       await deleteCategoryImage(editingCategory.id)

//       setCategories((prev) =>
//         prev.map((category) =>
//           category.id === editingCategory.id
//             ? {
//                 ...category,
//                 imageObjectKey: undefined,
//                 imageMediaType: undefined,
//               }
//             : category,
//         ),
//       )

//       setEditingCategory((prev) =>
//         prev
//           ? {
//               ...prev,
//               imageObjectKey: undefined,
//               imageMediaType: undefined,
//             }
//           : null,
//       )

//       setNotice(`Image removed from "${editingCategory.name}".`)
//     } catch (err: unknown) {
//       setNotice(getApiErrorMessage(err, 'Could not remove category image'))
//     } finally {
//       setCategoryImageBusy(false)
//     }
//   }

//   // Open Task Management modal immediately
//   const openTasksModal = async (category: ServiceCategory) => {
//     setTasksModalCategory(category)
//     setCategoryTasks([])
//     setTaskEditor(null)
//     setTaskName('')
//     setTaskDescription('')
//     setTaskActive(true)
//     setTaskDisplayOrder(category.tasksCount || 0)
//     setIsTaskFormOpen(false)
//     setTaskError(null)
//     setTasksLoading(true)

//     try {
//       const tasks = await fetchCategoryTasks(category.id)
//       setCategoryTasks(tasks)
//     } catch (err: unknown) {
//       setTaskError(getApiErrorMessage(err, 'Could not load category tasks'))
//     } finally {
//       setTasksLoading(false)
//     }
//   }

//   // Refresh tasks
//   const refreshTasks = async () => {
//     if (!tasksModalCategory) return

//     setTasksLoading(true)
//     setTaskError(null)

//     try {
//       const tasks = await fetchCategoryTasks(tasksModalCategory.id)
//       setCategoryTasks(tasks)
//     } catch (err: unknown) {
//       setTaskError(getApiErrorMessage(err, 'Could not refresh category tasks'))
//     } finally {
//       setTasksLoading(false)
//     }
//   }

//   // Open task editor
//   const openTaskEditor = (task?: CategoryTask) => {
//     setTaskEditor(task ?? null)
//     setTaskName(task?.name ?? '')
//     setTaskDescription(task?.description ?? '')
//     setTaskActive(task?.active ?? true)
//     setTaskDisplayOrder(task?.displayOrder ?? categoryTasks.length)
//     setTaskError(null)
//     setIsTaskFormOpen(true)
//   }

//   // Close task modal
//   const closeTasksModal = () => {
//     setTasksModalCategory(null)
//     setCategoryTasks([])
//     setTaskEditor(null)
//     setTaskName('')
//     setTaskDescription('')
//     setTaskActive(true)
//     setTaskDisplayOrder(0)
//     setIsTaskFormOpen(false)
//     setTaskError(null)
//   }

//   // Save task
//   const saveTask = async () => {
//     if (!tasksModalCategory) return

//     if (!taskName.trim()) {
//       setTaskError('Task name is required.')
//       return
//     }

//     setTasksLoading(true)
//     setTaskError(null)

//     try {
//       const payload = {
//         name: taskName.trim(),
//         description: taskDescription.trim(),
//         active: taskActive,
//         displayOrder: taskDisplayOrder,
//       }

//       if (taskEditor) {
//         await updateCategoryTask(tasksModalCategory.id, taskEditor.id, payload)
//       } else {
//         await createCategoryTask(tasksModalCategory.id, payload)
//       }

//       const tasks = await fetchCategoryTasks(tasksModalCategory.id)

//       setCategoryTasks(tasks)
//       setTaskEditor(null)
//       setTaskName('')
//       setTaskDescription('')
//       setTaskActive(true)
//       setTaskDisplayOrder(tasks.length)
//       setIsTaskFormOpen(false)

//       setNotice(`Task saved for "${tasksModalCategory.name}".`)
//     } catch (err: unknown) {
//       setTaskError(getApiErrorMessage(err, 'Could not save task'))
//     } finally {
//       setTasksLoading(false)
//     }
//   }

//   // Upload task image
//   const handleTaskImage = async (task: CategoryTask, file: File) => {
//     if (!tasksModalCategory) return

//     if (!['image/png', 'image/jpeg'].includes(file.type)) {
//       setTaskError('Please select a PNG or JPEG image.')
//       return
//     }

//     setTaskImageBusyId(String(task.id))
//     setTaskError(null)

//     try {
//       await uploadTaskImage(tasksModalCategory.id, task.id, file)

//       const tasks = await fetchCategoryTasks(tasksModalCategory.id)
//       setCategoryTasks(tasks)

//       setNotice(`Image uploaded for "${task.name}".`)
//     } catch (err: unknown) {
//       setTaskError(getApiErrorMessage(err, 'Could not upload task image'))
//     } finally {
//       setTaskImageBusyId(null)
//     }
//   }

//   // Remove task image
//   const handleTaskImageRemove = async (task: CategoryTask) => {
//     if (!tasksModalCategory) return

//     const confirmed = window.confirm(`Remove the image for "${task.name}"?`)

//     if (!confirmed) return

//     setTaskImageBusyId(String(task.id))
//     setTaskError(null)

//     try {
//       await deleteTaskImage(tasksModalCategory.id, task.id)

//       const tasks = await fetchCategoryTasks(tasksModalCategory.id)
//       setCategoryTasks(tasks)

//       setNotice(`Image removed from "${task.name}".`)
//     } catch (err: unknown) {
//       setTaskError(getApiErrorMessage(err, 'Could not remove task image'))
//     } finally {
//       setTaskImageBusyId(null)
//     }
//   }

//   // Delete category
//   const handleDeleteCategory = async (category: ServiceCategory) => {
//     const confirmed = window.confirm(
//       `Permanently delete "${category.name}"? This action cannot be undone.`,
//     )

//     if (!confirmed) return

//     setDeletingCategoryId(category.id)

//     try {
//       await deleteCategory(category.id)

//       setCategories((prev) => prev.filter((item) => item.id !== category.id))

//       setNotice(`Category "${category.name}" deleted successfully.`)
//     } catch (err: unknown) {
//       const message = getApiErrorMessage(err, 'Could not delete category')
//       setError(`Could not delete "${category.name}": ${message}`)
//     } finally {
//       setDeletingCategoryId(null)
//     }
//   }

//   // Submit category form
//   const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault()

//     const trimmedName = formName.trim()

//     if (!acceptPolicies) {
//       setFormError('Please accept the Terms & Conditions and Privacy Policy before continuing.')
//       return
//     }

//     if (!trimmedName) {
//       setFormNameError('Category name is required.')
//       setFormError(null)
//       return
//     }

//     setFormNameError('')

//     if (
//       formCommission === '' ||
//       !Number.isFinite(formCommission) ||
//       formCommission < 0 ||
//       formCommission > 100
//     ) {
//       setFormError('Commission is required and must be between 0 and 100.')
//       return
//     }

//     if (!/^[A-Za-z]+(?:\s+[A-Za-z]+)*$/.test(trimmedName)) {
//       setFormNameError('Category name can contain only letters and spaces.')
//       setFormError(null)
//       return
//     }

//     const normalizedName = trimmedName.toLowerCase()

//     const isDuplicate = categories.some(
//       (category) =>
//         category.name.trim().toLowerCase() === normalizedName &&
//         category.id !== editingCategory?.id,
//     )

//     if (isDuplicate) {
//       setFormError(
//         `Category "${trimmedName}" already exists. Please enter a different category name.`,
//       )
//       return
//     }

//     if (
//       formRate <= 0 ||
//       !Number.isFinite(formRate) ||
//       formMinHours <= 0 ||
//       !Number.isFinite(formMinHours)
//     ) {
//       setFormError('Please enter valid pricing and minimum hours.')
//       return
//     }

//     setIsSubmitting(true)
//     setNotice(null)
//     setFormError(null)

//     try {
//       if (editingCategory) {
//         await updateCategory(editingCategory.id, {
//           name: trimmedName,
//           description: formDesc.trim(),
//           active: formActive,
//           displayOrder: formDisplayOrder,
//         })

//         if (formImage) {
//           await uploadCategoryImage(editingCategory.id, formImage)
//         }

//         if (
//           editingCategory.baseHourlyRate !== Number(formRate) ||
//           editingCategory.minimumHours !== Number(formMinHours) ||
//           editingCategory.commissionPercent !== Number(formCommission)
//         ) {
//           await publishCategoryRate(editingCategory.id, {
//             hourlyRate: Number(formRate),
//             minimumHours: Number(formMinHours),
//             commissionPercent: Number(formCommission),
//           })
//         }

//         setNotice(`Category "${trimmedName}" updated successfully.`)
//       } else {
//         const created = await createCategory({
//           name: trimmedName,
//           description: formDesc.trim(),
//           active: formActive,
//           hourlyRate: Number(formRate),
//           minimumHours: Number(formMinHours),
//           commissionPercent: Number(formCommission),
//           displayOrder: formDisplayOrder,
//         })

//         if (formImage) {
//           await uploadCategoryImage(created.id, formImage)
//         }

//         if (created.ratePublishError) {
//           setNotice(
//             `Category created, but its pricing was not saved: ${created.ratePublishError}. Edit the category to set the rate.`,
//           )
//         } else {
//           setNotice(`Category "${trimmedName}" created successfully.`)
//         }
//       }

//       await loadData()

//       setFormError(null)
//       setIsModalOpen(false)
//       setAcceptPolicies(false)
//     } catch (err: unknown) {
//       const message = getApiErrorMessage(err, 'Could not save category')

//       if (
//         message.toLowerCase().includes('already exists') ||
//         message.toLowerCase().includes('duplicate')
//       ) {
//         setFormError(
//           `Category "${trimmedName}" already exists. Please enter a different category name.`,
//         )
//       } else {
//         setFormError(message)
//       }
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   // Close category modal
//   const closeCategoryModal = () => {
//     if (isSubmitting) return

//     setIsModalOpen(false)
//     setAcceptPolicies(false)
//     setFormError(null)
//     setFormNameError('')
//   }

//   return (
//     <section className="categories-page space-y-6">
//       <style>{`
//         .categories-page {
//           --cat-bg: #FAF7FA;
//           --cat-card: #FFFFFF;
//           --cat-text: #29232B;
//           --cat-muted: #79717B;
//           --cat-primary: var(--primary-color, #D9468F);
//           --cat-primary-hover: color-mix(in srgb, var(--cat-primary) 82%, #000000);
//           --cat-primary-soft: color-mix(in srgb, var(--cat-primary) 10%, #FFFFFF);
//           --cat-ember: #C68A26;
//           --cat-ember-soft: #FFF5E3;
//           --cat-border: #EDE5EC;

//           position: relative;
//           isolation: isolate;
//           display: flow-root;
//           width: 100%;
//           min-width: 0;
//           min-height: 100%;
//           height: auto;
//           overflow: visible;
//           padding: 8px;
//           border-radius: 20px;
//           color: var(--cat-text);
//           background:
//             radial-gradient(circle at 5% 3%,
//               color-mix(in srgb, var(--cat-primary) 10%, transparent),
//               transparent 30rem
//             ),
//             radial-gradient(circle at 95% 12%,
//               rgba(217, 154, 36, .075),
//               transparent 25rem
//             ),
//             var(--cat-bg);
//           animation: cat-page-enter .45s ease both;
//         }

//         .dark .categories-page {
//           --cat-bg: #17151C;
//           --cat-card: #211E27;
//           --cat-text: #F5EFF5;
//           --cat-muted: #B8ADB9;
//           --cat-primary-soft: color-mix(in srgb, var(--cat-primary) 17%, #211E27);
//           --cat-ember: #F0C477;
//           --cat-ember-soft: #392E20;
//           --cat-border: #39313D;
//         }

//         @keyframes cat-page-enter {
//           from { opacity: 0; transform: translateY(8px); }
//           to { opacity: 1; transform: translateY(0); }
//         }

//         @keyframes cat-modal-enter {
//           from { opacity: 0; transform: translateY(10px) scale(.985); }
//           to { opacity: 1; transform: translateY(0) scale(1); }
//         }

//         @keyframes cat-float-one {
//           from { transform: translate3d(0,0,0) scale(1); }
//           to { transform: translate3d(-35px,25px,0) scale(1.12); }
//         }

//         @keyframes cat-float-two {
//           from { transform: translate3d(0,0,0) scale(1); }
//           to { transform: translate3d(35px,-20px,0) scale(1.1); }
//         }

//         .categories-page::before,
//         .categories-page::after {
//           position: absolute;
//           z-index: -1;
//           content: '';
//           pointer-events: none;
//           border-radius: 50%;
//           filter: blur(2px);
//           opacity: .55;
//         }

//         .categories-page::before {
//           top: 5%;
//           right: -90px;
//           width: 250px;
//           height: 250px;
//           background: radial-gradient(circle,
//             color-mix(in srgb, var(--cat-primary) 13%, transparent),
//             transparent 70%
//           );
//           animation: cat-float-one 13s ease-in-out infinite alternate;
//         }

//         .categories-page::after {
//           bottom: 5%;
//           left: -110px;
//           width: 280px;
//           height: 280px;
//           background: radial-gradient(circle, rgba(217,154,36,.09), transparent 70%);
//           animation: cat-float-two 16s ease-in-out infinite alternate;
//         }

//         .categories-page .cat-surface,
//         .categories-page .cat-card {
//           background: var(--cat-card);
//           border: 1px solid var(--cat-border);
//           border-radius: 18px;
//           box-shadow: 0 4px 18px rgba(37,36,58,.035);
//         }

//         .categories-page .cat-card {
//           position: relative;
//           min-width: 0;
//           overflow: hidden;
//           transition: border-color .22s ease, transform .22s ease, box-shadow .22s ease;
//         }

//         .categories-page .cat-card:hover {
//           border-color: var(--cat-primary);
//           transform: translateY(-3px);
//           box-shadow: 0 12px 26px color-mix(in srgb, var(--cat-primary) 12%, transparent);
//         }

//         .categories-page .cat-icon {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           flex-shrink: 0;
//           border-radius: 13px;
//           background: var(--cat-primary-soft);
//           color: var(--cat-primary);
//         }

//         .categories-page .cat-icon-ember {
//           background: var(--cat-ember-soft);
//           color: var(--cat-ember);
//         }

//         .categories-page .cat-primary-button,
//         .categories-page .cat-secondary-button {
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           gap: 8px;
//           min-height: 40px;
//           padding: 9px 15px;
//           border-radius: 11px;
//           font-size: 12px;
//           font-weight: 750;
//           cursor: pointer;
//           transition: transform .2s ease, box-shadow .2s ease, background .2s ease;
//         }

//         .categories-page .cat-primary-button {
//           border: 1px solid var(--cat-primary);
//           background: var(--cat-primary);
//           color: #FFFFFF;
//           box-shadow: 0 4px 12px color-mix(in srgb, var(--cat-primary) 20%, transparent);
//         }

//         .categories-page .cat-primary-button:hover:not(:disabled) {
//           background: var(--cat-primary-hover);
//           transform: translateY(-1px);
//           box-shadow: 0 7px 17px color-mix(in srgb, var(--cat-primary) 27%, transparent);
//         }

//         .categories-page .cat-secondary-button {
//           border: 1px solid var(--cat-border);
//           background: var(--cat-card);
//           color: var(--cat-text);
//         }

//         .categories-page .cat-secondary-button:hover:not(:disabled) {
//           border-color: var(--cat-primary);
//           background: var(--cat-primary-soft);
//           color: var(--cat-primary);
//           transform: translateY(-1px);
//         }

//         .categories-page .cat-input {
//           display: block;
//           width: 100%;
//           min-height: 41px;
//           padding: 9px 12px;
//           border: 1px solid var(--cat-border);
//           border-radius: 11px;
//           outline: none;
//           background: var(--cat-card);
//           color: var(--cat-text);
//           font-size: 13px;
//           transition: border-color .2s ease, box-shadow .2s ease;
//         }

//         .categories-page .cat-input:focus {
//           border-color: var(--cat-primary);
//           box-shadow: 0 0 0 3px color-mix(in srgb, var(--cat-primary) 17%, transparent);
//         }

//         .categories-page .cat-input::placeholder {
//           color: var(--cat-muted);
//           opacity: .8;
//         }

//         .categories-page .cat-input option {
//           background: var(--cat-card);
//           color: var(--cat-text);
//         }

//         .categories-page .cat-search-wrap {
//           position: relative;
//           width: 100%;
//           min-width: 0;
//         }

//         .categories-page .cat-search-input {
//           padding-left: 46px !important;
//           padding-right: 14px !important;
//         }

//         .categories-page .cat-search-icon {
//           position: absolute;
//           z-index: 2;
//           top: 50%;
//           left: 15px;
//           width: 17px;
//           height: 17px;
//           color: var(--cat-muted);
//           pointer-events: none;
//           transform: translateY(-50%);
//         }

//         .categories-page .cat-label {
//           display: block;
//           margin-bottom: 7px;
//           color: var(--cat-text);
//           font-size: 12px;
//           font-weight: 750;
//         }

//         .categories-page .cat-muted { color: var(--cat-muted); }
//         .categories-page .cat-heading {
//           color: var(--cat-text);
//           font-weight: 850;
//           letter-spacing: -.65px;
//         }

//         .categories-page .cat-primary-text {
//           color: var(--cat-primary) !important;
//         }

//         .categories-page .cat-ember-text {
//           color: var(--cat-ember) !important;
//         }

//         .categories-page .cat-metric {
//           min-width: 0;
//           min-height: 128px;
//           padding: 18px;
//           transition: transform .2s ease, border-color .2s ease, box-shadow .2s ease;
//         }

//         .categories-page .cat-metric:hover {
//           transform: translateY(-2px);
//           border-color: var(--cat-primary);
//           box-shadow: 0 9px 22px color-mix(in srgb, var(--cat-primary) 10%, transparent);
//         }

//         .categories-page .cat-metric-value {
//           color: var(--cat-text);
//           font-size: clamp(23px, 2.5vw, 29px);
//           font-weight: 850;
//           letter-spacing: -.8px;
//           line-height: 1.2;
//         }

//         .categories-page .cat-metric-label {
//           color: var(--cat-muted);
//           font-size: 10px;
//           font-weight: 800;
//           letter-spacing: .75px;
//           text-transform: uppercase;
//         }

//         .categories-page .cat-notice {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 12px;
//           padding: 12px 15px;
//           border: 1px solid color-mix(in srgb, var(--cat-primary) 25%, transparent);
//           border-radius: 12px;
//           background: var(--cat-primary-soft);
//           color: var(--cat-primary);
//           font-size: 13px;
//           animation: cat-page-enter .25s ease both;
//         }

//         .categories-page .cat-action {
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           width: 35px;
//           height: 35px;
//           border: 1px solid transparent;
//           border-radius: 9px;
//           color: var(--cat-primary);
//           transition: background .18s ease, border-color .18s ease, transform .18s ease;
//         }

//         .categories-page .cat-action:hover {
//           border-color: var(--cat-border);
//           background: var(--cat-primary-soft);
//           transform: translateY(-1px);
//         }

//         .categories-page .cat-action-danger { color: #D64545; }
//         .categories-page .cat-action-danger:hover {
//           border-color: #F3CACA;
//           background: #FDECEC;
//         }

//         .dark .categories-page .cat-action-danger:hover {
//           border-color: #6C3434;
//           background: #432323;
//           color: #FF8585;
//         }

//         .categories-page .cat-table-wrap {
//           width: 100%;
//           max-width: 100%;
//           overflow-x: auto;
//           overflow-y: visible;
//           border: 1px solid var(--cat-border);
//           border-radius: 17px;
//           background: var(--cat-card);
//           -webkit-overflow-scrolling: touch;
//         }

//         .categories-page .cat-table {
//           width: 100%;
//           min-width: 850px;
//           border-collapse: collapse;
//           text-align: left;
//           color: var(--cat-text);
//           font-size: 13px;
//         }

//         .categories-page .cat-table thead {
//           background: var(--cat-primary-soft);
//           color: var(--cat-text);
//         }

//         .categories-page .cat-table th {
//           padding: 14px 16px;
//           font-size: 10px;
//           font-weight: 850;
//           letter-spacing: .65px;
//           text-transform: uppercase;
//           white-space: nowrap;
//         }

//         .categories-page .cat-table td {
//           padding: 14px 16px;
//           border-top: 1px solid var(--cat-border);
//           white-space: nowrap;
//         }

//         .categories-page .cat-table tbody tr:hover {
//           background: var(--cat-primary-soft);
//         }

//         /* Status badges */
//         .categories-page .cat-status-active {
//           border: 1px solid #B9E9D0;
//           background: #E8F7EF;
//           color: #168653;
//         }

//         .categories-page .cat-status-inactive {
//           border: 1px solid var(--cat-border);
//           background: var(--cat-bg);
//           color: var(--cat-muted);
//         }

//         .dark .categories-page .cat-status-active {
//           border-color: #285B46;
//           background: #17392D;
//           color: #68D6A0;
//         }

//         .categories-page .cat-error {
//           border-color: #F3CACA;
//           background: #FDECEC;
//           color: #D64545;
//         }

//         .dark .categories-page .cat-error {
//           border-color: #6C3434;
//           background: #432323;
//           color: #FF8585;
//         }

//         .categories-page .cat-soft-panel {
//           border: 1px solid var(--cat-border);
//           border-radius: 13px;
//           background: var(--cat-bg);
//         }

//         .categories-page button:disabled {
//           cursor: not-allowed;
//           opacity: .55;
//           transform: none !important;
//           box-shadow: none !important;
//         }

//         .categories-page button:focus-visible,
//         .categories-page a:focus-visible,
//         .categories-page input:focus-visible,
//         .categories-page select:focus-visible,
//         .categories-page textarea:focus-visible {
//           outline: 2px solid var(--cat-primary);
//           outline-offset: 3px;
//         }

//         .categories-page input[type="checkbox"] {
//           accent-color: var(--cat-primary);
//         }

//         /* =========================================
//            MODAL PORTAL
//            Portal is rendered directly under body.
//            Do not apply the page entrance transform.
//         ========================================= */

//         .categories-page.cat-modal-portal {
//           position: fixed !important;
//           inset: 0 !important;
//           z-index: 99999 !important;
//           display: block !important;
//           width: 100% !important;
//           height: 100% !important;
//           min-width: 0 !important;
//           min-height: 0 !important;
//           margin: 0 !important;
//           padding: 0 !important;
//           border: 0 !important;
//           border-radius: 0 !important;
//           background: transparent !important;
//           box-shadow: none !important;
//           animation: none !important;
//           transform: none !important;
//           isolation: auto !important;
//           overflow: visible !important;
//           pointer-events: none !important;
//         }

//         .categories-page.cat-modal-portal::before,
//         .categories-page.cat-modal-portal::after {
//           display: none !important;
//           animation: none !important;
//         }

//         .categories-page.cat-modal-portal.cat-task-modal-portal {
//           z-index: 100000 !important;
//         }

//         .categories-page .cat-modal-overlay {
//           position: fixed;
//           inset: 0;
//           z-index: 99999;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           width: 100%;
//           min-height: 100vh;
//           min-height: 100dvh;
//           padding: 20px;
//           background: rgba(12, 10, 18, .68);
//           backdrop-filter: blur(8px);
//           -webkit-backdrop-filter: blur(8px);
//           overflow-x: hidden;
//           overflow-y: auto;
//           overscroll-behavior: contain;
//           -webkit-overflow-scrolling: touch;
//           pointer-events: auto;
//         }

//         .categories-page .cat-modal-overlay.cat-task-overlay {
//           z-index: 100000;
//         }

//         .categories-page .cat-modal-panel {
//           position: relative;
//           display: flex;
//           flex: 0 0 auto;
//           flex-direction: column;
//           width: min(100%, 720px);
//           max-height: calc(100vh - 40px);
//           max-height: calc(100dvh - 40px);
//           min-height: 0;
//           margin: auto;
//           overflow: hidden;
//           border: 1px solid var(--cat-border);
//           border-radius: 18px;
//           background: var(--cat-card);
//           color: var(--cat-text);
//           box-shadow: 0 25px 80px rgba(0,0,0,.35);
//           animation: cat-modal-enter .22s ease-out both;
//           pointer-events: auto;
//         }

//         .categories-page .cat-modal-panel.cat-task-panel {
//           width: min(100%, 900px);
//         }

//         .categories-page .cat-modal-header {
//           position: relative;
//           z-index: 2;
//           display: flex;
//           flex-shrink: 0;
//           align-items: center;
//           justify-content: space-between;
//           gap: 12px;
//           min-height: 70px;
//           padding: 15px 22px;
//           border-bottom: 1px solid var(--cat-border);
//           background: var(--cat-card);
//         }

//         .categories-page .cat-modal-body {
//           flex: 1 1 auto;
//           min-height: 0;
//           overflow-x: hidden;
//           overflow-y: auto;
//           padding: 20px 22px;
//           overscroll-behavior: contain;
//           -webkit-overflow-scrolling: touch;
//         }

//         .categories-page .cat-modal-form {
//           display: flex;
//           flex: 1 1 auto;
//           flex-direction: column;
//           min-height: 0;
//           overflow: hidden;
//         }

//         .categories-page .cat-modal-footer {
//           position: relative;
//           z-index: 2;
//           display: flex;
//           flex-shrink: 0;
//           align-items: center;
//           justify-content: flex-end;
//           gap: 10px;
//           padding: 14px 22px;
//           border-top: 1px solid var(--cat-border);
//           background: var(--cat-card);
//         }

//         @media (max-width: 640px) {
//           .categories-page {
//             padding: 5px;
//             border-radius: 14px;
//           }

//           .categories-page .cat-metric {
//             min-height: 112px;
//             padding: 13px;
//           }

//           .categories-page .cat-modal-overlay {
//             align-items: center;
//             padding: 10px;
//           }

//           .categories-page .cat-modal-panel,
//           .categories-page .cat-modal-panel.cat-task-panel {
//             width: 100%;
//             max-height: calc(100vh - 20px);
//             max-height: calc(100dvh - 20px);
//             border-radius: 15px;
//           }

//           .categories-page .cat-modal-header {
//             min-height: 60px;
//             padding: 12px 15px;
//           }

//           .categories-page .cat-modal-body {
//             padding: 15px;
//           }

//           .categories-page .cat-modal-footer {
//             padding: 12px 15px;
//           }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .categories-page,
//           .categories-page *,
//           .categories-page *::before,
//           .categories-page *::after {
//             animation: none !important;
//             transition: none !important;
//             scroll-behavior: auto !important;
//           }
//         }
//       `}</style>

//       {/* Page header */}
//       <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
//         <div className="flex min-w-0 items-center gap-3">
//           <div className="cat-icon h-12 w-12">
//             <Tag className="h-6 w-6" />
//           </div>

//           <div className="min-w-0">
//             <h1 className="cat-heading text-2xl">Categories &amp; Pricing</h1>
//             <p className="cat-muted mt-1 max-w-2xl text-xs leading-5 sm:text-sm">
//               Manage service categories, hourly base pricing, platform commissions and tasks.
//             </p>
//           </div>
//         </div>

//         <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
//           <button
//             type="button"
//             onClick={() => void loadData()}
//             disabled={loading}
//             className="cat-secondary-button flex-1 sm:flex-none"
//           >
//             <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
//             Refresh
//           </button>

//           <button
//             type="button"
//             onClick={openAddModal}
//             className="cat-primary-button flex-1 sm:flex-none"
//           >
//             <Plus size={16} />
//             Add Category
//           </button>
//         </div>
//       </header>

//       {/* Success notice */}
//       {notice && (
//         <div className="cat-notice">
//           <div className="flex min-w-0 items-center gap-2">
//             <CheckCircle2 className="h-4 w-4 shrink-0" />
//             <span className="break-words">{notice}</span>
//           </div>

//           <button
//             type="button"
//             onClick={() => setNotice(null)}
//             className="cat-action shrink-0"
//             aria-label="Dismiss notification"
//           >
//             <X className="h-4 w-4" />
//           </button>
//         </div>
//       )}

//       {/* Error notice */}
//       {error && (
//         <div className="cat-error flex items-start gap-3 rounded-xl border p-4 text-sm">
//           <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
//           <span className="min-w-0 flex-1">{error}</span>
//           <button
//             type="button"
//             onClick={() => void loadData()}
//             className="shrink-0 font-semibold underline underline-offset-2"
//           >
//             Retry
//           </button>
//         </div>
//       )}

//       {/* Statistics */}
//       <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
//         <div className="cat-surface cat-metric">
//           <div className="flex items-center justify-between gap-2">
//             <span className="cat-metric-label">Total Categories</span>
//             <div className="cat-icon h-10 w-10">
//               <Layers className="h-5 w-5" />
//             </div>
//           </div>
//           <div className="mt-4 flex flex-wrap items-baseline gap-2">
//             <span className="cat-metric-value">{loading ? 'â€”' : totalCategories}</span>
//             <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
//               {activeCategoriesCount} active
//             </span>
//           </div>
//         </div>

//         <div className="cat-surface cat-metric">
//           <div className="flex items-center justify-between gap-2">
//             <span className="cat-metric-label">Average Hourly Rate</span>
//             <div className="cat-icon cat-icon-ember h-10 w-10">
//               <DollarSign className="h-5 w-5" />
//             </div>
//           </div>
//           <div className="mt-4">
//             <span className="cat-metric-value">{loading ? 'â€”' : `â‚¹${avgHourlyRate}`}</span>
//             <span className="cat-muted ml-1 text-[11px]">/ hour</span>
//           </div>
//         </div>

//         <div className="cat-surface cat-metric">
//           <div className="flex items-center justify-between gap-2">
//             <span className="cat-metric-label">Average Commission</span>
//             <div className="cat-icon cat-icon-ember h-10 w-10">
//               <Percent className="h-5 w-5" />
//             </div>
//           </div>
//           <div className="mt-4">
//             <span className="cat-metric-value">{loading ? 'â€”' : `${avgCommission}%`}</span>
//             <span className="cat-muted ml-1 text-[11px]">platform fee</span>
//           </div>
//         </div>

//         <div className="cat-surface cat-metric">
//           <div className="flex items-center justify-between gap-2">
//             <span className="cat-metric-label">Active Helpers</span>
//             <div className="cat-icon h-10 w-10">
//               <Users className="h-5 w-5" />
//             </div>
//           </div>
//           <div className="mt-4">
//             <span className="cat-metric-value">{loading ? 'â€”' : totalHelpers}</span>
//             <span className="cat-muted ml-1 text-[11px]">across services</span>
//           </div>
//         </div>
//       </div>

//       {/* Search and filters */}
//       <div className="cat-surface flex flex-col gap-3 p-4 xl:flex-row xl:items-center xl:justify-between">
//         <div className="cat-search-wrap xl:max-w-sm">
//           <Search className="cat-search-icon" aria-hidden="true" />
//           <input
//             type="text"
//             placeholder="Search categories..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             className="cat-input cat-search-input"
//             aria-label="Search categories"
//           />
//         </div>

//         <div className="flex flex-wrap items-center gap-2">
//           <div
//             className="flex rounded-xl border p-1"
//             style={{
//               borderColor: 'var(--cat-border)',
//               background: 'var(--cat-bg)',
//             }}
//           >
//             {(['ALL', 'ACTIVE', 'INACTIVE'] as CategoryStatusFilter[]).map((tab) => (
//               <button
//                 type="button"
//                 key={tab}
//                 onClick={() => setStatusFilter(tab)}
//                 className={`rounded-lg px-3 py-2 text-[11px] font-bold transition ${
//                   statusFilter === tab
//                     ? 'bg-primary-soft text-primary shadow-sm'
//                     : 'cat-muted hover:text-primary'
//                 }`}
//               >
//                 {tab === 'ALL' ? 'All' : tab === 'ACTIVE' ? 'Active' : 'Inactive'}
//               </button>
//             ))}
//           </div>

//           <div className="relative">
//             <select
//               value={sortBy}
//               onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
//               className="cat-input min-w-[145px] appearance-none pr-9"
//             >
//               <option value="name">Sort by Name</option>
//               <option value="rate-desc">Highest Rate</option>
//               <option value="rate-asc">Lowest Rate</option>
//               <option value="commission">Commission</option>
//             </select>
//             <ArrowUpDown className="cat-muted pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2" />
//           </div>

//           <div
//             className="flex rounded-xl border p-1"
//             style={{
//               borderColor: 'var(--cat-border)',
//               background: 'var(--cat-bg)',
//             }}
//           >
//             <button
//               type="button"
//               onClick={() => setViewMode('grid')}
//               className={`cat-action ${
//                 viewMode === 'grid' ? 'bg-primary-soft text-primary' : 'cat-muted'
//               }`}
//               title="Grid view"
//               aria-label="Grid view"
//               aria-pressed={viewMode === 'grid'}
//             >
//               <LayoutGrid className="h-4 w-4" />
//             </button>
//             <button
//               type="button"
//               onClick={() => setViewMode('table')}
//               className={`cat-action ${
//                 viewMode === 'table' ? 'bg-primary-soft text-primary' : 'cat-muted'
//               }`}
//               title="Table view"
//               aria-label="Table view"
//               aria-pressed={viewMode === 'table'}
//             >
//               <List className="h-4 w-4" />
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Category content */}
//       {loading ? (
//         <div className="cat-surface flex min-h-64 flex-col items-center justify-center p-10 text-center">
//           <RefreshCw className="mb-3 h-7 w-7 animate-spin text-primary" />
//           <p className="text-sm font-semibold" style={{ color: 'var(--cat-text)' }}>
//             Loading categories and pricing...
//           </p>
//           <p className="cat-muted mt-1 text-xs">Please wait while we retrieve the latest data.</p>
//         </div>
//       ) : filteredCategories.length === 0 ? (
//         <div className="cat-surface flex min-h-64 flex-col items-center justify-center p-8 text-center">
//           <div className="cat-icon mb-3 h-14 w-14">
//             <Tag className="h-6 w-6" />
//           </div>
//           <h3 className="text-base font-bold" style={{ color: 'var(--cat-text)' }}>
//             No categories found
//           </h3>
//           <p className="cat-muted mt-1 max-w-sm text-xs leading-5">
//             {search
//               ? 'Try clearing or updating your search keywords.'
//               : 'Get started by creating your first service category.'}
//           </p>
//           {!search && (
//             <button type="button" onClick={openAddModal} className="cat-primary-button mt-4">
//               <Plus className="h-4 w-4" />
//               Add Category
//             </button>
//           )}
//         </div>
//       ) : viewMode === 'grid' ? (
//         <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
//           {filteredCategories.map((cat) => {
//             const IconComp = getIconComponent(cat.iconName)
//             const helperRate = calcHelperRate(cat.baseHourlyRate, cat.commissionPercent)

//             return (
//               <article key={cat.id} className="cat-card flex min-w-0 flex-col p-5">
//                 <div className="flex items-start justify-between gap-3">
//                   <div className="flex min-w-0 items-center gap-3">
//                     <div className="cat-icon h-12 w-12 overflow-hidden">
//                       {cat.imageObjectKey ? (
//                         <img
//                           src={`/api/v1/catalog-media/categories/${cat.id}/image`}
//                           alt={cat.name}
//                           className="h-full w-full object-cover"
//                         />
//                       ) : (
//                         <IconComp className="h-5 w-5" />
//                       )}
//                     </div>
//                     <div className="min-w-0">
//                       <h3
//                         className="truncate text-sm font-extrabold"
//                         style={{ color: 'var(--cat-text)' }}
//                       >
//                         {cat.name}
//                       </h3>
//                       <p className="cat-muted mt-1 truncate text-[11px]">ID: #{cat.id}</p>
//                     </div>
//                   </div>

//                   <button
//                     type="button"
//                     onClick={() => void toggleStatus(cat.id)}
//                     className={`shrink-0 rounded-full px-3 py-1 text-[10px] font-bold ${
//                       cat.active ? 'cat-status-active' : 'cat-status-inactive'
//                     }`}
//                     aria-label={`Set ${cat.name} ${cat.active ? 'inactive' : 'active'}`}
//                   >
//                     {cat.active ? 'Active' : 'Inactive'}
//                   </button>
//                 </div>

//                 <p className="cat-muted mt-4 min-h-10 text-xs leading-5">
//                   {cat.description || 'No description provided.'}
//                 </p>

//                 <div
//                   className="mt-4 grid grid-cols-2 gap-2 rounded-xl p-3.5"
//                   style={{ background: 'var(--cat-bg)' }}
//                 >
//                   <div className="min-w-0">
//                     <p className="cat-muted text-[10px] font-semibold uppercase tracking-wide">
//                       Hourly Rate
//                     </p>
//                     <p className="mt-1 text-sm font-extrabold" style={{ color: 'var(--cat-text)' }}>
//                       â‚¹{cat.baseHourlyRate}
//                       <span className="cat-muted text-[10px]">/hr</span>
//                     </p>
//                   </div>

//                   <div className="min-w-0">
//                     <p className="cat-muted text-[10px] font-semibold uppercase tracking-wide">
//                       Commission
//                     </p>
//                     <p className="cat-ember-text mt-1 text-sm font-extrabold">
//                       {cat.commissionPercent}%
//                     </p>
//                   </div>

//                   <div
//                     className="min-w-0 border-t pt-2"
//                     style={{ borderColor: 'var(--cat-border)' }}
//                   >
//                     <p className="cat-muted text-[10px] font-semibold uppercase tracking-wide">
//                       Minimum Hours
//                     </p>
//                     <p className="mt-1 text-sm font-bold" style={{ color: 'var(--cat-text)' }}>
//                       {cat.minimumHours} hr(s)
//                     </p>
//                   </div>

//                   <div
//                     className="min-w-0 border-t pt-2"
//                     style={{ borderColor: 'var(--cat-border)' }}
//                   >
//                     <p className="cat-muted text-[10px] font-semibold uppercase tracking-wide">
//                       Helper Payout
//                     </p>
//                     <p className="mt-1 text-sm font-extrabold text-emerald-700 dark:text-emerald-400">
//                       â‚¹{helperRate}/hr
//                     </p>
//                   </div>
//                 </div>

//                 <div
//                   className="mt-auto flex items-center justify-between gap-2 border-t pt-4"
//                   style={{ borderColor: 'var(--cat-border)' }}
//                 >
//                   <span className="cat-muted min-w-0 truncate text-[11px]">
//                     <Users className="mr-1 inline h-3.5 w-3.5" />
//                     {cat.activeHelpersCount} Helpers
//                   </span>

//                   <div className="flex shrink-0 items-center gap-1">
//                     <button
//                       type="button"
//                       onClick={() => void openTasksModal(cat)}
//                       className="cat-action"
//                       title="Manage tasks"
//                       aria-label={`Manage tasks for ${cat.name}`}
//                     >
//                       <Layers className="h-4 w-4" />
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => openEditModal(cat)}
//                       className="cat-action"
//                       title="Edit category"
//                       aria-label={`Edit ${cat.name}`}
//                     >
//                       <Edit2 className="h-4 w-4" />
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => void handleDeleteCategory(cat)}
//                       disabled={deletingCategoryId === cat.id}
//                       className="cat-action cat-action-danger"
//                       title="Delete category"
//                       aria-label={`Delete ${cat.name}`}
//                     >
//                       {deletingCategoryId === cat.id ? (
//                         <RefreshCw className="h-4 w-4 animate-spin" />
//                       ) : (
//                         <Trash2 className="h-4 w-4" />
//                       )}
//                     </button>
//                   </div>
//                 </div>
//               </article>
//             )
//           })}
//         </div>
//       ) : (
//         <div className="cat-table-wrap">
//           <table className="cat-table">
//             <thead>
//               <tr>
//                 <th>Category</th>
//                 <th>Base Rate</th>
//                 <th>Min. Hours</th>
//                 <th>Commission</th>
//                 <th>Helper Payout</th>
//                 <th>Order</th>
//                 <th>Status</th>
//                 <th className="text-right">Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredCategories.map((cat) => {
//                 const helperRate = calcHelperRate(cat.baseHourlyRate, cat.commissionPercent)

//                 return (
//                   <tr key={cat.id}>
//                     <td>
//                       <div className="font-bold" style={{ color: 'var(--cat-text)' }}>
//                         {cat.name}
//                       </div>
//                       <div className="cat-muted mt-1 text-[10px]">#{cat.id}</div>
//                     </td>
//                     <td className="font-bold">â‚¹{cat.baseHourlyRate}</td>
//                     <td>{cat.minimumHours} hrs</td>
//                     <td className="cat-ember-text font-bold">{cat.commissionPercent}%</td>
//                     <td className="font-semibold text-emerald-700 dark:text-emerald-400">
//                       â‚¹{helperRate}
//                     </td>
//                     <td>{cat.displayOrder ?? 0}</td>
//                     <td>
//                       <button
//                         type="button"
//                         onClick={() => void toggleStatus(cat.id)}
//                         className={`rounded-full px-3 py-1 text-[10px] font-bold ${
//                           cat.active ? 'cat-status-active' : 'cat-status-inactive'
//                         }`}
//                       >
//                         {cat.active ? 'Active' : 'Inactive'}
//                       </button>
//                     </td>
//                     <td>
//                       <div className="flex justify-end gap-1">
//                         <button
//                           type="button"
//                           onClick={() => void openTasksModal(cat)}
//                           className="cat-action"
//                           title="Manage tasks"
//                           aria-label={`Manage tasks for ${cat.name}`}
//                         >
//                           <Layers className="h-4 w-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => openEditModal(cat)}
//                           className="cat-action"
//                           title="Edit category"
//                           aria-label={`Edit ${cat.name}`}
//                         >
//                           <Edit2 className="h-4 w-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => void handleDeleteCategory(cat)}
//                           disabled={deletingCategoryId === cat.id}
//                           className="cat-action cat-action-danger"
//                           title="Delete category"
//                           aria-label={`Delete ${cat.name}`}
//                         >
//                           {deletingCategoryId === cat.id ? (
//                             <RefreshCw className="h-4 w-4 animate-spin" />
//                           ) : (
//                             <Trash2 className="h-4 w-4" />
//                           )}
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 )
//               })}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {/* Add / Edit Category Modal */}
//       {isModalOpen &&
//         createPortal(
//           <div className="categories-page cat-modal-portal cat-category-modal-portal">
//             <div className="cat-modal-overlay">
//               <div
//                 className="cat-modal-panel"
//                 role="dialog"
//                 aria-modal="true"
//                 aria-labelledby="category-modal-title"
//               >
//                 <div className="cat-modal-header">
//                   <div className="flex min-w-0 items-center gap-3">
//                     <div className="cat-icon h-10 w-10">
//                       <Tag className="h-5 w-5" />
//                     </div>
//                     <div className="min-w-0">
//                       <h2
//                         id="category-modal-title"
//                         className="text-base font-extrabold"
//                         style={{ color: 'var(--cat-text)' }}
//                       >
//                         {editingCategory ? 'Edit Category & Pricing' : 'Add New Category'}
//                       </h2>
//                       <p className="cat-muted mt-0.5 text-[11px]">
//                         Configure service details and pricing information.
//                       </p>
//                     </div>
//                   </div>
//                   <button
//                     type="button"
//                     onClick={closeCategoryModal}
//                     className="cat-action"
//                     aria-label="Close category modal"
//                   >
//                     <X className="h-5 w-5" />
//                   </button>
//                 </div>

//                 <form onSubmit={handleSubmit} className="cat-modal-form">
//                   <div className="cat-modal-body space-y-5">
//                     <div>
//                       <label className="cat-label">Category Name *</label>
//                       <input
//                         type="text"
//                         required
//                         value={formName}
//                         onChange={(e) => {
//                           const value = e.target.value
//                           setFormName(value)
//                           setFormError(null)

//                           if (value === '') {
//                             setFormNameError('')
//                           } else if (!/^[A-Za-z ]*$/.test(value)) {
//                             setFormNameError('Category name can contain only letters and spaces')
//                           } else {
//                             setFormNameError('')
//                           }
//                         }}
//                         placeholder="e.g. Electrician, Carpentry"
//                         className="cat-input"
//                       />
//                       {formNameError && (
//                         <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
//                           {formNameError}
//                         </p>
//                       )}
//                     </div>

//                     <div>
//                       <label className="cat-label">Description</label>
//                       <textarea
//                         rows={3}
//                         value={formDesc}
//                         onChange={(e) => {
//                           setFormDesc(e.target.value)
//                           setFormError(null)
//                         }}
//                         placeholder="Summary of service tasks and scope..."
//                         className="cat-input resize-y"
//                       />
//                     </div>

//                     <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                       <div>
//                         <label className="cat-label">Display Order</label>
//                         <input
//                           type="number"
//                           min={0}
//                           value={formDisplayOrder}
//                           onChange={(e) =>
//                             setFormDisplayOrder(Math.max(0, Number(e.target.value) || 0))
//                           }
//                           className="cat-input"
//                         />
//                       </div>
//                       <div>
//                         <label className="cat-label">Category Image</label>
//                         <label className="cat-secondary-button w-full cursor-pointer">
//                           <Upload className="h-4 w-4" />
//                           <span className="max-w-[200px] truncate">
//                             {formImage
//                               ? formImage.name
//                               : editingCategory
//                                 ? 'Replace image'
//                                 : 'Upload image'}
//                           </span>
//                           <input
//                             type="file"
//                             accept="image/png,image/jpeg"
//                             className="hidden"
//                             onChange={(e) => setFormImage(e.target.files?.[0] ?? null)}
//                           />
//                         </label>
//                       </div>
//                     </div>

//                     {editingCategory && (
//                       <div className="cat-soft-panel flex flex-wrap items-center gap-3 p-3">
//                         <div className="cat-icon h-14 w-14 overflow-hidden">
//                           {editingCategory.imageObjectKey ? (
//                             <img
//                               src={`/api/v1/catalog-media/categories/${editingCategory.id}/image`}
//                               alt={editingCategory.name}
//                               className="h-full w-full object-cover"
//                             />
//                           ) : (
//                             <ImageIcon className="h-5 w-5" />
//                           )}
//                         </div>
//                         <div className="min-w-0 flex-1">
//                           <p className="text-xs font-bold" style={{ color: 'var(--cat-text)' }}>
//                             Current category image
//                           </p>
//                           <p className="cat-muted mt-1 text-[10px]">
//                             PNG or JPEG Â· catalog media API
//                           </p>
//                         </div>
//                         <button
//                           type="button"
//                           onClick={() => {
//                             const category = editingCategory
//                             if (!category || isSubmitting) return
//                             setIsModalOpen(false)
//                             void openTasksModal(category)
//                           }}
//                           disabled={isSubmitting}
//                           className="cat-secondary-button"
//                         >
//                           <Layers className="h-3.5 w-3.5" />
//                           Manage Tasks
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => void handleCategoryImageRemove()}
//                           disabled={categoryImageBusy || !editingCategory.imageObjectKey}
//                           className="cat-secondary-button text-red-600"
//                         >
//                           {categoryImageBusy ? 'Removing...' : 'Remove Image'}
//                         </button>
//                       </div>
//                     )}

//                     {/* Pricing configuration */}
//                     <div className="cat-soft-panel p-4">
//                       <div className="mb-3 flex items-center gap-2">
//                         <div className="cat-icon h-8 w-8">
//                           <DollarSign className="h-4 w-4" />
//                         </div>
//                         <h3 className="text-sm font-extrabold" style={{ color: 'var(--cat-text)' }}>
//                           Pricing Configuration
//                         </h3>
//                       </div>

//                       <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
//                         <div>
//                           <label className="cat-label">Base Rate (â‚¹/hr) *</label>
//                           <input
//                             type="number"
//                             min={1}
//                             required
//                             value={formRate}
//                             onChange={(e) => {
//                               setFormRate(Number(e.target.value))
//                               setFormError(null)
//                             }}
//                             className="cat-input"
//                           />
//                         </div>
//                         <div>
//                           <label className="cat-label">Min Hours *</label>
//                           <input
//                             type="number"
//                             min={0.5}
//                             step={0.5}
//                             required
//                             value={formMinHours}
//                             onChange={(e) => {
//                               setFormMinHours(Number(e.target.value))
//                               setFormError(null)
//                             }}
//                             className="cat-input"
//                           />
//                         </div>
//                         <div>
//                           <label className="cat-label">Commission % *</label>
//                           <input
//                             type="number"
//                             min={0}
//                             max={100}
//                             step={1}
//                             value={formCommission}
//                             onChange={(e) => {
//                               const value = e.target.value
//                               setFormCommission(value === '' ? '' : Number(value))
//                               setFormError(null)
//                             }}
//                             className="cat-input"
//                           />
//                         </div>
//                       </div>

//                       <div
//                         className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3"
//                         style={{
//                           borderColor: 'var(--cat-border)',
//                           background: 'var(--cat-card)',
//                         }}
//                       >
//                         <span className="cat-muted text-xs font-semibold">
//                           Calculated Helper Payout
//                         </span>
//                         <span className="text-sm font-extrabold text-emerald-700 dark:text-emerald-400">
//                           {formCommission === ''
//                             ? 'â€”'
//                             : `â‚¹${calcHelperRate(formRate, formCommission)} / hr`}
//                         </span>
//                       </div>
//                     </div>

//                     {/* Active status */}
//                     <label
//                       className="flex cursor-pointer items-center gap-2 text-xs font-semibold"
//                       style={{ color: 'var(--cat-text)' }}
//                     >
//                       <input
//                         type="checkbox"
//                         checked={formActive}
//                         onChange={(e) => {
//                           setFormActive(e.target.checked)
//                           setFormError(null)
//                         }}
//                         className="h-4 w-4 rounded"
//                       />
//                       Active â€” available for customer booking
//                     </label>

//                     {/* Policy acceptance */}
//                     <div className="cat-soft-panel p-3.5">
//                       <div className="flex items-start gap-2.5">
//                         <input
//                           type="checkbox"
//                           id="accept-policies"
//                           checked={acceptPolicies}
//                           onChange={(e) => {
//                             setAcceptPolicies(e.target.checked)
//                             setFormError(null)
//                           }}
//                           required
//                           className="mt-0.5 h-4 w-4 shrink-0 rounded"
//                         />
//                         <div className="min-w-0 text-xs leading-5">
//                           <p style={{ color: 'var(--cat-text)' }}>
//                             <label htmlFor="accept-policies">I agree to the </label>
//                             <Link
//                               to={ROUTE_PATHS.termsAndConditions}
//                               className="cat-primary-text font-bold underline underline-offset-2"
//                             >
//                               Terms &amp; Conditions
//                             </Link>
//                             {' and '}
//                             <Link
//                               to={ROUTE_PATHS.privacyPolicy}
//                               className="cat-primary-text font-bold underline underline-offset-2"
//                             >
//                               Privacy Policy
//                             </Link>
//                             .
//                           </p>
//                           <p className="cat-muted mt-1 text-[10px]">
//                             The official policy documents have not been published in this app yet.
//                           </p>
//                         </div>
//                       </div>
//                       {!acceptPolicies && (
//                         <p className="cat-muted mt-2 pl-6 text-[10px]">
//                           Please accept both policies before submitting the form.
//                         </p>
//                       )}
//                     </div>

//                     {formError && (
//                       <div className="cat-error rounded-xl border p-3 text-xs">{formError}</div>
//                     )}
//                   </div>

//                   <div className="cat-modal-footer flex-col-reverse sm:flex-row">
//                     <button
//                       type="button"
//                       onClick={closeCategoryModal}
//                       disabled={isSubmitting}
//                       className="cat-secondary-button w-full sm:w-auto"
//                     >
//                       Cancel
//                     </button>
//                     <button
//                       type="submit"
//                       disabled={isSubmitting || !acceptPolicies}
//                       className="cat-primary-button w-full sm:w-auto"
//                     >
//                       {isSubmitting
//                         ? 'Saving...'
//                         : editingCategory
//                           ? 'Update Category'
//                           : 'Create Category'}
//                     </button>
//                   </div>
//                 </form>
//               </div>
//             </div>
//           </div>,
//           document.body,
//         )}

//       {/* Task Management Modal */}
//       {tasksModalCategory &&
//         createPortal(
//           <div className="categories-page cat-modal-portal cat-task-modal-portal">
//             <div className="cat-modal-overlay cat-task-overlay">
//               <div
//                 className="cat-modal-panel cat-task-panel"
//                 role="dialog"
//                 aria-modal="true"
//                 aria-labelledby="task-modal-title"
//               >
//                 <div className="cat-modal-header">
//                   <div className="flex min-w-0 items-center gap-3">
//                     <div className="cat-icon h-10 w-10">
//                       <Layers className="h-5 w-5" />
//                     </div>
//                     <div className="min-w-0">
//                       <h2
//                         id="task-modal-title"
//                         className="text-base font-extrabold"
//                         style={{ color: 'var(--cat-text)' }}
//                       >
//                         Task Management
//                       </h2>
//                       <p className="cat-muted mt-0.5 truncate text-[11px]">
//                         Category: {tasksModalCategory.name}
//                       </p>
//                     </div>
//                   </div>
//                   <button
//                     type="button"
//                     onClick={closeTasksModal}
//                     className="cat-action"
//                     aria-label="Close task management"
//                   >
//                     <X className="h-5 w-5" />
//                   </button>
//                 </div>

//                 <div className="cat-modal-body space-y-5">
//                   {taskError && (
//                     <div className="cat-error flex items-start justify-between gap-3 rounded-xl border p-3 text-xs">
//                       <div className="flex min-w-0 items-start gap-2">
//                         <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
//                         <span>{taskError}</span>
//                       </div>
//                       <button
//                         type="button"
//                         onClick={() => setTaskError(null)}
//                         aria-label="Dismiss task error"
//                       >
//                         <X className="h-4 w-4" />
//                       </button>
//                     </div>
//                   )}

//                   {!isTaskFormOpen && (
//                     <div className="flex flex-wrap items-center justify-between gap-3">
//                       <div>
//                         <h3 className="text-sm font-extrabold" style={{ color: 'var(--cat-text)' }}>
//                           Category Tasks
//                         </h3>
//                         <p className="cat-muted mt-1 text-[11px]">
//                           Add and maintain the tasks available under this category.
//                         </p>
//                       </div>
//                       <button
//                         type="button"
//                         onClick={() => openTaskEditor()}
//                         className="cat-primary-button"
//                       >
//                         <Plus className="h-4 w-4" />
//                         Add Task
//                       </button>
//                     </div>
//                   )}

//                   {/* Task editor */}
//                   {isTaskFormOpen && (
//                     <div className="cat-soft-panel space-y-4 p-4">
//                       <div className="flex items-center gap-2">
//                         <div className="cat-icon h-8 w-8">
//                           <Edit2 className="h-4 w-4" />
//                         </div>
//                         <h3 className="text-sm font-extrabold" style={{ color: 'var(--cat-text)' }}>
//                           {taskEditor ? 'Edit Task' : 'Create New Task'}
//                         </h3>
//                       </div>

//                       <div>
//                         <label className="cat-label">Task Name *</label>
//                         <input
//                           type="text"
//                           value={taskName}
//                           onChange={(e) => {
//                             setTaskName(e.target.value)
//                             setTaskError(null)
//                           }}
//                           placeholder="Enter task name"
//                           maxLength={120}
//                           className="cat-input"
//                         />
//                       </div>

//                       <div>
//                         <label className="cat-label">Description</label>
//                         <textarea
//                           rows={3}
//                           value={taskDescription}
//                           onChange={(e) => setTaskDescription(e.target.value)}
//                           placeholder="Describe this task..."
//                           className="cat-input resize-y"
//                         />
//                       </div>

//                       <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//                         <div>
//                           <label className="cat-label">Display Order</label>
//                           <input
//                             type="number"
//                             min={0}
//                             value={taskDisplayOrder}
//                             onChange={(e) =>
//                               setTaskDisplayOrder(Math.max(0, Number(e.target.value) || 0))
//                             }
//                             className="cat-input"
//                           />
//                         </div>
//                         <label
//                           className="flex cursor-pointer items-center gap-2 self-center pt-2 text-xs font-semibold"
//                           style={{ color: 'var(--cat-text)' }}
//                         >
//                           <input
//                             type="checkbox"
//                             checked={taskActive}
//                             onChange={(e) => setTaskActive(e.target.checked)}
//                             className="h-4 w-4"
//                           />
//                           Active Task
//                         </label>
//                       </div>

//                       <div
//                         className="flex flex-col-reverse gap-2 border-t pt-4 sm:flex-row sm:justify-end"
//                         style={{ borderColor: 'var(--cat-border)' }}
//                       >
//                         <button
//                           type="button"
//                           onClick={() => {
//                             setIsTaskFormOpen(false)
//                             setTaskEditor(null)
//                             setTaskName('')
//                             setTaskDescription('')
//                             setTaskActive(true)
//                             setTaskDisplayOrder(categoryTasks.length)
//                             setTaskError(null)
//                           }}
//                           disabled={tasksLoading}
//                           className="cat-secondary-button"
//                         >
//                           Cancel
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => void saveTask()}
//                           disabled={tasksLoading || !taskName.trim()}
//                           className="cat-primary-button"
//                         >
//                           {tasksLoading ? 'Saving...' : taskEditor ? 'Update Task' : 'Create Task'}
//                         </button>
//                       </div>
//                     </div>
//                   )}

//                   {/* Existing tasks */}
//                   <div>
//                     <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
//                       <div>
//                         <h3 className="text-sm font-extrabold" style={{ color: 'var(--cat-text)' }}>
//                           Existing Tasks
//                         </h3>
//                         <p className="cat-muted mt-1 text-[11px]">
//                           {categoryTasks.length} task
//                           {categoryTasks.length === 1 ? '' : 's'} configured
//                         </p>
//                       </div>
//                       <button
//                         type="button"
//                         onClick={() => void refreshTasks()}
//                         disabled={tasksLoading}
//                         className="cat-secondary-button"
//                       >
//                         <RefreshCw
//                           className={`h-3.5 w-3.5 ${tasksLoading ? 'animate-spin' : ''}`}
//                         />
//                         Refresh
//                       </button>
//                     </div>

//                     {tasksLoading && categoryTasks.length === 0 ? (
//                       <div className="flex min-h-40 flex-col items-center justify-center">
//                         <RefreshCw className="mb-2 h-6 w-6 animate-spin text-primary" />
//                         <p className="cat-muted text-xs">Loading tasks...</p>
//                       </div>
//                     ) : categoryTasks.length === 0 ? (
//                       <div className="cat-soft-panel flex min-h-40 flex-col items-center justify-center p-6 text-center">
//                         <div className="cat-icon mb-3 h-12 w-12">
//                           <Layers className="h-5 w-5" />
//                         </div>
//                         <p className="text-sm font-bold" style={{ color: 'var(--cat-text)' }}>
//                           No tasks found
//                         </p>
//                         <p className="cat-muted mt-1 text-xs">
//                           Add your first task to this category.
//                         </p>
//                         {!isTaskFormOpen && (
//                           <button
//                             type="button"
//                             onClick={() => openTaskEditor()}
//                             className="cat-primary-button mt-4"
//                           >
//                             <Plus className="h-4 w-4" />
//                             Add Task
//                           </button>
//                         )}
//                       </div>
//                     ) : (
//                       <div className="space-y-3">
//                         {categoryTasks.map((task) => (
//                           <article
//                             key={task.id}
//                             className="cat-card flex min-w-0 flex-col gap-3 p-4 sm:flex-row sm:items-center"
//                           >
//                             <div className="cat-icon h-12 w-12">
//                               <ImageIcon className="h-5 w-5" />
//                             </div>

//                             <div className="min-w-0 flex-1">
//                               <div className="flex flex-wrap items-center gap-2">
//                                 <h4
//                                   className="text-sm font-extrabold"
//                                   style={{ color: 'var(--cat-text)' }}
//                                 >
//                                   {task.name}
//                                 </h4>
//                                 <span
//                                   className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
//                                     task.active ? 'cat-status-active' : 'cat-status-inactive'
//                                   }`}
//                                 >
//                                   {task.active ? 'Active' : 'Inactive'}
//                                 </span>
//                               </div>
//                               <p className="cat-muted mt-1 break-words text-xs leading-5">
//                                 {task.description || 'No description provided.'}
//                               </p>
//                               <p className="cat-muted mt-1 text-[10px]">
//                                 Display order: {task.displayOrder ?? 0}
//                               </p>
//                             </div>

//                             <div className="flex flex-wrap items-center gap-2 sm:justify-end">
//                               <label
//                                 className={`cat-secondary-button cursor-pointer ${
//                                   taskImageBusyId !== null ? 'pointer-events-none opacity-50' : ''
//                                 }`}
//                               >
//                                 <Upload className="h-3.5 w-3.5" />
//                                 {taskImageBusyId === String(task.id)
//                                   ? 'Working...'
//                                   : 'Upload Image'}
//                                 <input
//                                   type="file"
//                                   accept="image/png,image/jpeg"
//                                   className="hidden"
//                                   disabled={taskImageBusyId !== null}
//                                   onChange={(e) => {
//                                     const file = e.target.files?.[0]
//                                     if (file) {
//                                       void handleTaskImage(task, file)
//                                     }
//                                     e.target.value = ''
//                                   }}
//                                 />
//                               </label>

//                               <button
//                                 type="button"
//                                 onClick={() => void handleTaskImageRemove(task)}
//                                 disabled={taskImageBusyId !== null}
//                                 className="cat-secondary-button text-red-600"
//                               >
//                                 <Trash2 className="h-3.5 w-3.5" />
//                                 Remove Image
//                               </button>

//                               <button
//                                 type="button"
//                                 onClick={() => openTaskEditor(task)}
//                                 className="cat-action"
//                                 title="Edit task"
//                                 aria-label={`Edit ${task.name}`}
//                               >
//                                 <Edit2 className="h-4 w-4" />
//                               </button>
//                             </div>
//                           </article>
//                         ))}
//                       </div>
//                     )}
//                   </div>
//                 </div>

//                 <div className="cat-modal-footer justify-end">
//                   <button
//                     type="button"
//                     onClick={closeTasksModal}
//                     className="cat-secondary-button min-w-24"
//                   >
//                     Close
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>,
//           document.body,
//         )}
//     </section>
//   )
// }

// import { useEffect, useMemo, useState, type FormEvent } from 'react'
// import { createPortal } from 'react-dom'
// import { Link } from 'react-router-dom'
// import {
//   Sparkles,
//   Zap,
//   Wrench,
//   Airplay,
//   Hammer,
//   Paintbrush,
//   HeartHandshake,
//   ShieldAlert,
//   Search,
//   Plus,
//   Edit2,
//   CheckCircle2,
//   LayoutGrid,
//   List,
//   ArrowUpDown,
//   Tag,
//   DollarSign,
//   Percent,
//   Users,
//   X,
//   Layers,
//   RefreshCw,
//   AlertCircle,
//   Trash2,
//   Upload,
//   Image as ImageIcon,
// } from 'lucide-react'

// import type {
//   CategoryStatusFilter,
//   CategoryTask,
//   ServiceCategory,
// } from '../../types/category.types'

// import { ROUTE_PATHS } from '../../routes/routePaths'

// import {
//   fetchCategories,
//   createCategory,
//   updateCategory,
//   deleteCategory,
//   publishCategoryRate,
//   uploadCategoryImage,
//   deleteCategoryImage,
//   fetchCategoryTasks,
//   createCategoryTask,
//   updateCategoryTask,
//   uploadTaskImage,
//   deleteTaskImage,
// } from '../../services/categoryService'

// import { getApiErrorMessage } from '../../utils/apiError'

// const iconMap: Record<string, typeof Sparkles> = {
//   Sparkles,
//   Zap,
//   Wrench,
//   Airplay,
//   Hammer,
//   Paintbrush,
//   HeartHandshake,
//   ShieldAlert,
// }

// function getIconComponent(name: string) {
//   return iconMap[name] || Tag
// }

// export default function Categories() {
//   const [categories, setCategories] = useState<ServiceCategory[]>([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)

//   const [search, setSearch] = useState('')
//   const [statusFilter, setStatusFilter] = useState<CategoryStatusFilter>('ALL')

//   const [sortBy, setSortBy] = useState<'name' | 'rate-desc' | 'rate-asc' | 'commission'>('name')

//   const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid')
//   const [notice, setNotice] = useState<string | null>(null)

//   // Category modal
//   const [isModalOpen, setIsModalOpen] = useState(false)
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [deletingCategoryId, setDeletingCategoryId] = useState<string | null>(null)
//   const [editingCategory, setEditingCategory] = useState<ServiceCategory | null>(null)
//   const [formDisplayOrder, setFormDisplayOrder] = useState(0)
//   const [formImage, setFormImage] = useState<File | null>(null)
//   const [categoryImageBusy, setCategoryImageBusy] = useState(false)

//   // Task management
//   const [tasksModalCategory, setTasksModalCategory] = useState<ServiceCategory | null>(null)
//   const [categoryTasks, setCategoryTasks] = useState<CategoryTask[]>([])
//   const [tasksLoading, setTasksLoading] = useState(false)
//   const [taskEditor, setTaskEditor] = useState<CategoryTask | null>(null)
//   const [taskName, setTaskName] = useState('')
//   const [taskDescription, setTaskDescription] = useState('')
//   const [taskActive, setTaskActive] = useState(true)
//   const [taskDisplayOrder, setTaskDisplayOrder] = useState(0)
//   const [isTaskFormOpen, setIsTaskFormOpen] = useState(false)
//   const [taskImageBusyId, setTaskImageBusyId] = useState<string | null>(null)
//   const [taskError, setTaskError] = useState<string | null>(null)

//   // Category form
//   const [formName, setFormName] = useState('')
//   const [formNameError, setFormNameError] = useState('')
//   const [formError, setFormError] = useState<string | null>(null)
//   const [formDesc, setFormDesc] = useState('')
//   const [formRate, setFormRate] = useState(350)
//   const [formMinHours, setFormMinHours] = useState(1)
//   const [formCommission, setFormCommission] = useState<number | ''>('')
//   const [formActive, setFormActive] = useState(true)
//   const [acceptPolicies, setAcceptPolicies] = useState(false)

//   // Load categories
//   const loadData = async () => {
//     setLoading(true)
//     setError(null)

//     try {
//       const data = await fetchCategories()
//       setCategories(data)
//     } catch (err: unknown) {
//       setError(getApiErrorMessage(err, 'Failed to load categories'))
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => {
//     void loadData()
//   }, [])

//   // Search, filter and sort
//   const filteredCategories = useMemo(() => {
//     return categories
//       .filter((cat) => {
//         const searchText = search.toLowerCase().trim()

//         const matchesSearch =
//           cat.name.toLowerCase().includes(searchText) ||
//           (cat.description || '').toLowerCase().includes(searchText)

//         const matchesStatus =
//           statusFilter === 'ALL' ||
//           (statusFilter === 'ACTIVE' && cat.active) ||
//           (statusFilter === 'INACTIVE' && !cat.active)

//         return matchesSearch && matchesStatus
//       })
//       .sort((a, b) => {
//         if (sortBy === 'name') return a.name.localeCompare(b.name)
//         if (sortBy === 'rate-desc') return b.baseHourlyRate - a.baseHourlyRate
//         if (sortBy === 'rate-asc') return a.baseHourlyRate - b.baseHourlyRate
//         if (sortBy === 'commission') {
//           return b.commissionPercent - a.commissionPercent
//         }
//         return 0
//       })
//   }, [categories, search, statusFilter, sortBy])

//   // Dashboard statistics
//   const totalCategories = categories.length

//   const activeCategoriesCount = categories.filter((category) => category.active).length

//   const avgHourlyRate = Math.round(
//     categories.reduce((acc, category) => acc + category.baseHourlyRate, 0) / (totalCategories || 1),
//   )

//   const avgCommission = Math.round(
//     categories.reduce((acc, category) => acc + category.commissionPercent, 0) /
//       (totalCategories || 1),
//   )

//   const totalHelpers = categories.reduce((acc, category) => acc + category.activeHelpersCount, 0)

//   const calcHelperRate = (rate: number, commission: number | '') => {
//     if (commission === '') return 0
//     return Math.round(rate * (1 - commission / 100))
//   }

//   // Open Add Category modal
//   const openAddModal = () => {
//     setEditingCategory(null)
//     setFormName('')
//     setFormNameError('')
//     setFormError(null)
//     setFormDesc('')
//     setFormRate(350)
//     setFormMinHours(1)
//     setFormCommission('')
//     setFormActive(true)
//     setFormDisplayOrder(0)
//     setFormImage(null)
//     setAcceptPolicies(false)
//     setNotice(null)
//     setIsModalOpen(true)
//   }

//   // Open Edit Category modal
//   const openEditModal = (category: ServiceCategory) => {
//     setEditingCategory(category)
//     setFormName(category.name)
//     setFormNameError('')
//     setFormError(null)
//     setFormDesc(category.description || '')
//     setFormRate(category.baseHourlyRate)
//     setFormMinHours(category.minimumHours)
//     setFormCommission(category.commissionPercent)
//     setFormActive(category.active)
//     setFormDisplayOrder(category.displayOrder ?? 0)
//     setFormImage(null)
//     setAcceptPolicies(false)
//     setNotice(null)
//     setIsModalOpen(true)
//   }

//   // Activate / deactivate category
//   const toggleStatus = async (id: string) => {
//     const target = categories.find((category) => category.id === id)
//     if (!target) return

//     const nextStatus = !target.active

//     try {
//       await updateCategory(id, { active: nextStatus })

//       setCategories((prev) =>
//         prev.map((category) =>
//           category.id === id ? { ...category, active: nextStatus } : category,
//         ),
//       )

//       setNotice(`Category "${target.name}" is now ${nextStatus ? 'active' : 'inactive'}.`)
//     } catch (err: unknown) {
//       setNotice(getApiErrorMessage(err, `Failed to update status for "${target.name}".`))
//     }
//   }

//   // Remove category image
//   const handleCategoryImageRemove = async () => {
//     if (!editingCategory) return

//     setCategoryImageBusy(true)

//     try {
//       await deleteCategoryImage(editingCategory.id)

//       setCategories((prev) =>
//         prev.map((category) =>
//           category.id === editingCategory.id
//             ? {
//                 ...category,
//                 imageObjectKey: undefined,
//                 imageMediaType: undefined,
//               }
//             : category,
//         ),
//       )

//       setEditingCategory((prev) =>
//         prev
//           ? {
//               ...prev,
//               imageObjectKey: undefined,
//               imageMediaType: undefined,
//             }
//           : null,
//       )

//       setNotice(`Image removed from "${editingCategory.name}".`)
//     } catch (err: unknown) {
//       setNotice(getApiErrorMessage(err, 'Could not remove category image'))
//     } finally {
//       setCategoryImageBusy(false)
//     }
//   }

//   // Open Task Management modal immediately
//   const openTasksModal = async (category: ServiceCategory) => {
//     setTasksModalCategory(category)
//     setCategoryTasks([])
//     setTaskEditor(null)
//     setTaskName('')
//     setTaskDescription('')
//     setTaskActive(true)
//     setTaskDisplayOrder(category.tasksCount || 0)
//     setIsTaskFormOpen(false)
//     setTaskError(null)
//     setTasksLoading(true)

//     try {
//       const tasks = await fetchCategoryTasks(category.id)
//       setCategoryTasks(tasks)
//     } catch (err: unknown) {
//       setTaskError(getApiErrorMessage(err, 'Could not load category tasks'))
//     } finally {
//       setTasksLoading(false)
//     }
//   }

//   // Refresh tasks
//   const refreshTasks = async () => {
//     if (!tasksModalCategory) return

//     setTasksLoading(true)
//     setTaskError(null)

//     try {
//       const tasks = await fetchCategoryTasks(tasksModalCategory.id)
//       setCategoryTasks(tasks)
//     } catch (err: unknown) {
//       setTaskError(getApiErrorMessage(err, 'Could not refresh category tasks'))
//     } finally {
//       setTasksLoading(false)
//     }
//   }

//   // Open task editor
//   const openTaskEditor = (task?: CategoryTask) => {
//     setTaskEditor(task ?? null)
//     setTaskName(task?.name ?? '')
//     setTaskDescription(task?.description ?? '')
//     setTaskActive(task?.active ?? true)
//     setTaskDisplayOrder(task?.displayOrder ?? categoryTasks.length)
//     setTaskError(null)
//     setIsTaskFormOpen(true)
//   }

//   // Close task modal
//   const closeTasksModal = () => {
//     setTasksModalCategory(null)
//     setCategoryTasks([])
//     setTaskEditor(null)
//     setTaskName('')
//     setTaskDescription('')
//     setTaskActive(true)
//     setTaskDisplayOrder(0)
//     setIsTaskFormOpen(false)
//     setTaskError(null)
//   }

//   // Save task
//   const saveTask = async () => {
//     if (!tasksModalCategory) return

//     if (!taskName.trim()) {
//       setTaskError('Task name is required.')
//       return
//     }

//     setTasksLoading(true)
//     setTaskError(null)

//     try {
//       const payload = {
//         name: taskName.trim(),
//         description: taskDescription.trim(),
//         active: taskActive,
//         displayOrder: taskDisplayOrder,
//       }

//       if (taskEditor) {
//         await updateCategoryTask(tasksModalCategory.id, taskEditor.id, payload)
//       } else {
//         await createCategoryTask(tasksModalCategory.id, payload)
//       }

//       const tasks = await fetchCategoryTasks(tasksModalCategory.id)

//       setCategoryTasks(tasks)
//       setTaskEditor(null)
//       setTaskName('')
//       setTaskDescription('')
//       setTaskActive(true)
//       setTaskDisplayOrder(tasks.length)
//       setIsTaskFormOpen(false)

//       setNotice(`Task saved for "${tasksModalCategory.name}".`)
//     } catch (err: unknown) {
//       setTaskError(getApiErrorMessage(err, 'Could not save task'))
//     } finally {
//       setTasksLoading(false)
//     }
//   }

//   // Upload task image
//   const handleTaskImage = async (task: CategoryTask, file: File) => {
//     if (!tasksModalCategory) return

//     if (!['image/png', 'image/jpeg'].includes(file.type)) {
//       setTaskError('Please select a PNG or JPEG image.')
//       return
//     }

//     setTaskImageBusyId(String(task.id))
//     setTaskError(null)

//     try {
//       await uploadTaskImage(tasksModalCategory.id, task.id, file)

//       const tasks = await fetchCategoryTasks(tasksModalCategory.id)
//       setCategoryTasks(tasks)

//       setNotice(`Image uploaded for "${task.name}".`)
//     } catch (err: unknown) {
//       setTaskError(getApiErrorMessage(err, 'Could not upload task image'))
//     } finally {
//       setTaskImageBusyId(null)
//     }
//   }

//   // Remove task image
//   const handleTaskImageRemove = async (task: CategoryTask) => {
//     if (!tasksModalCategory) return

//     const confirmed = window.confirm(`Remove the image for "${task.name}"?`)

//     if (!confirmed) return

//     setTaskImageBusyId(String(task.id))
//     setTaskError(null)

//     try {
//       await deleteTaskImage(tasksModalCategory.id, task.id)

//       const tasks = await fetchCategoryTasks(tasksModalCategory.id)
//       setCategoryTasks(tasks)

//       setNotice(`Image removed from "${task.name}".`)
//     } catch (err: unknown) {
//       setTaskError(getApiErrorMessage(err, 'Could not remove task image'))
//     } finally {
//       setTaskImageBusyId(null)
//     }
//   }

//   // Delete category
//   const handleDeleteCategory = async (category: ServiceCategory) => {
//     const confirmed = window.confirm(
//       `Permanently delete "${category.name}"? This action cannot be undone.`,
//     )

//     if (!confirmed) return

//     setDeletingCategoryId(category.id)

//     try {
//       await deleteCategory(category.id)

//       setCategories((prev) => prev.filter((item) => item.id !== category.id))

//       setNotice(`Category "${category.name}" deleted successfully.`)
//     } catch (err: unknown) {
//       const message = getApiErrorMessage(err, 'Could not delete category')
//       setError(`Could not delete "${category.name}": ${message}`)
//     } finally {
//       setDeletingCategoryId(null)
//     }
//   }

//   // Submit category form
//   const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault()

//     const trimmedName = formName.trim()

//     if (!acceptPolicies) {
//       setFormError('Please accept the Terms & Conditions and Privacy Policy before continuing.')
//       return
//     }

//     if (!trimmedName) {
//       setFormNameError('Category name is required.')
//       setFormError(null)
//       return
//     }

//     setFormNameError('')

//     if (
//       formCommission === '' ||
//       !Number.isFinite(formCommission) ||
//       formCommission < 0 ||
//       formCommission > 100
//     ) {
//       setFormError('Commission is required and must be between 0 and 100.')
//       return
//     }

//     if (!/^[A-Za-z]+(?:\s+[A-Za-z]+)*$/.test(trimmedName)) {
//       setFormNameError('Category name can contain only letters and spaces.')
//       setFormError(null)
//       return
//     }

//     const normalizedName = trimmedName.toLowerCase()

//     const isDuplicate = categories.some(
//       (category) =>
//         category.name.trim().toLowerCase() === normalizedName &&
//         category.id !== editingCategory?.id,
//     )

//     if (isDuplicate) {
//       setFormError(
//         `Category "${trimmedName}" already exists. Please enter a different category name.`,
//       )
//       return
//     }

//     if (
//       formRate <= 0 ||
//       !Number.isFinite(formRate) ||
//       formMinHours <= 0 ||
//       !Number.isFinite(formMinHours)
//     ) {
//       setFormError('Please enter valid pricing and minimum hours.')
//       return
//     }

//     setIsSubmitting(true)
//     setNotice(null)
//     setFormError(null)

//     try {
//       if (editingCategory) {
//         await updateCategory(editingCategory.id, {
//           name: trimmedName,
//           description: formDesc.trim(),
//           active: formActive,
//           displayOrder: formDisplayOrder,
//         })

//         if (formImage) {
//           await uploadCategoryImage(editingCategory.id, formImage)
//         }

//         if (
//           editingCategory.baseHourlyRate !== Number(formRate) ||
//           editingCategory.minimumHours !== Number(formMinHours) ||
//           editingCategory.commissionPercent !== Number(formCommission)
//         ) {
//           await publishCategoryRate(editingCategory.id, {
//             hourlyRate: Number(formRate),
//             minimumHours: Number(formMinHours),
//             commissionPercent: Number(formCommission),
//           })
//         }

//         setNotice(`Category "${trimmedName}" updated successfully.`)
//       } else {
//         const created = await createCategory({
//           name: trimmedName,
//           description: formDesc.trim(),
//           active: formActive,
//           hourlyRate: Number(formRate),
//           minimumHours: Number(formMinHours),
//           commissionPercent: Number(formCommission),
//           displayOrder: formDisplayOrder,
//         })

//         if (formImage) {
//           await uploadCategoryImage(created.id, formImage)
//         }

//         if (created.ratePublishError) {
//           setNotice(
//             `Category created, but its pricing was not saved: ${created.ratePublishError}. Edit the category to set the rate.`,
//           )
//         } else {
//           setNotice(`Category "${trimmedName}" created successfully.`)
//         }
//       }

//       await loadData()

//       setFormError(null)
//       setIsModalOpen(false)
//       setAcceptPolicies(false)
//     } catch (err: unknown) {
//       const message = getApiErrorMessage(err, 'Could not save category')

//       if (
//         message.toLowerCase().includes('already exists') ||
//         message.toLowerCase().includes('duplicate')
//       ) {
//         setFormError(
//           `Category "${trimmedName}" already exists. Please enter a different category name.`,
//         )
//       } else {
//         setFormError(message)
//       }
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   // Close category modal
//   const closeCategoryModal = () => {
//     if (isSubmitting) return

//     setIsModalOpen(false)
//     setAcceptPolicies(false)
//     setFormError(null)
//     setFormNameError('')
//   }

//   return (
//     <section className="categories-page space-y-6">
//       <style>{`
//         .categories-page {
//           --cat-bg: #FAF7FA;
//           --cat-card: #FFFFFF;
//           --cat-text: #29232B;
//           --cat-muted: #79717B;
//           --cat-primary: var(--primary-color, #D9468F);
//           --cat-primary-hover: color-mix(in srgb, var(--cat-primary) 82%, #000000);
//           --cat-primary-soft: color-mix(in srgb, var(--cat-primary) 10%, #FFFFFF);
//           --cat-ember: #C68A26;
//           --cat-ember-soft: #FFF5E3;
//           --cat-border: #EDE5EC;

//           position: relative;
//           isolation: isolate;
//           display: flow-root;
//           width: 100%;
//           min-width: 0;
//           min-height: 100%;
//           height: auto;
//           overflow: visible;
//           padding: 8px;
//           border-radius: 20px;
//           color: var(--cat-text);
//           background:
//             radial-gradient(circle at 5% 3%,
//               color-mix(in srgb, var(--cat-primary) 10%, transparent),
//               transparent 30rem
//             ),
//             radial-gradient(circle at 95% 12%,
//               rgba(217, 154, 36, .075),
//               transparent 25rem
//             ),
//             var(--cat-bg);
//           animation: cat-page-enter .45s ease both;
//         }

//         .dark .categories-page {
//           --cat-bg: #17151C;
//           --cat-card: #211E27;
//           --cat-text: #F5EFF5;
//           --cat-muted: #B8ADB9;
//           --cat-primary-soft: color-mix(in srgb, var(--cat-primary) 17%, #211E27);
//           --cat-ember: #F0C477;
//           --cat-ember-soft: #392E20;
//           --cat-border: #39313D;
//         }

//         @keyframes cat-page-enter {
//           from { opacity: 0; transform: translateY(8px); }
//           to { opacity: 1; transform: translateY(0); }
//         }

//         @keyframes cat-modal-enter {
//           from { opacity: 0; transform: translateY(10px) scale(.985); }
//           to { opacity: 1; transform: translateY(0) scale(1); }
//         }

//         @keyframes cat-float-one {
//           from { transform: translate3d(0,0,0) scale(1); }
//           to { transform: translate3d(-35px,25px,0) scale(1.12); }
//         }

//         @keyframes cat-float-two {
//           from { transform: translate3d(0,0,0) scale(1); }
//           to { transform: translate3d(35px,-20px,0) scale(1.1); }
//         }

//         .categories-page::before,
//         .categories-page::after {
//           position: absolute;
//           z-index: -1;
//           content: '';
//           pointer-events: none;
//           border-radius: 50%;
//           filter: blur(2px);
//           opacity: .55;
//         }

//         .categories-page::before {
//           top: 5%;
//           right: -90px;
//           width: 250px;
//           height: 250px;
//           background: radial-gradient(circle,
//             color-mix(in srgb, var(--cat-primary) 13%, transparent),
//             transparent 70%
//           );
//           animation: cat-float-one 13s ease-in-out infinite alternate;
//         }

//         .categories-page::after {
//           bottom: 5%;
//           left: -110px;
//           width: 280px;
//           height: 280px;
//           background: radial-gradient(circle, rgba(217,154,36,.09), transparent 70%);
//           animation: cat-float-two 16s ease-in-out infinite alternate;
//         }

//         .categories-page .cat-surface,
//         .categories-page .cat-card {
//           background: var(--cat-card);
//           border: 1px solid var(--cat-border);
//           border-radius: 18px;
//           box-shadow: 0 4px 18px rgba(37,36,58,.035);
//         }

//         .categories-page .cat-card {
//           position: relative;
//           min-width: 0;
//           overflow: hidden;
//           transition: border-color .22s ease, transform .22s ease, box-shadow .22s ease;
//         }

//         .categories-page .cat-card:hover {
//           border-color: var(--cat-primary);
//           transform: translateY(-3px);
//           box-shadow: 0 12px 26px color-mix(in srgb, var(--cat-primary) 12%, transparent);
//         }

//         .categories-page .cat-icon {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           flex-shrink: 0;
//           border-radius: 13px;
//           background: var(--cat-primary-soft);
//           color: var(--cat-primary);
//         }

//         .categories-page .cat-icon-ember {
//           background: var(--cat-ember-soft);
//           color: var(--cat-ember);
//         }

//         .categories-page .cat-primary-button,
//         .categories-page .cat-secondary-button {
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           gap: 8px;
//           min-height: 40px;
//           padding: 9px 15px;
//           border-radius: 11px;
//           font-size: 12px;
//           font-weight: 750;
//           cursor: pointer;
//           transition: transform .2s ease, box-shadow .2s ease, background .2s ease;
//         }

//         .categories-page .cat-primary-button {
//           border: 1px solid var(--cat-primary);
//           background: var(--cat-primary);
//           color: #FFFFFF;
//           box-shadow: 0 4px 12px color-mix(in srgb, var(--cat-primary) 20%, transparent);
//         }

//         .categories-page .cat-primary-button:hover:not(:disabled) {
//           background: var(--cat-primary-hover);
//           transform: translateY(-1px);
//           box-shadow: 0 7px 17px color-mix(in srgb, var(--cat-primary) 27%, transparent);
//         }

//         .categories-page .cat-secondary-button {
//           border: 1px solid var(--cat-border);
//           background: var(--cat-card);
//           color: var(--cat-text);
//         }

//         .categories-page .cat-secondary-button:hover:not(:disabled) {
//           border-color: var(--cat-primary);
//           background: var(--cat-primary-soft);
//           color: var(--cat-primary);
//           transform: translateY(-1px);
//         }

//         .categories-page .cat-input {
//           display: block;
//           width: 100%;
//           min-height: 41px;
//           padding: 9px 12px;
//           border: 1px solid var(--cat-border);
//           border-radius: 11px;
//           outline: none;
//           background: var(--cat-card);
//           color: var(--cat-text);
//           font-size: 13px;
//           transition: border-color .2s ease, box-shadow .2s ease;
//         }

//         .categories-page .cat-input:focus {
//           border-color: var(--cat-primary);
//           box-shadow: 0 0 0 3px color-mix(in srgb, var(--cat-primary) 17%, transparent);
//         }

//         .categories-page .cat-input::placeholder {
//           color: var(--cat-muted);
//           opacity: .8;
//         }

//         .categories-page .cat-input option {
//           background: var(--cat-card);
//           color: var(--cat-text);
//         }

//         .categories-page .cat-search-wrap {
//           position: relative;
//           width: 100%;
//           min-width: 0;
//         }

//         .categories-page .cat-search-input {
//           padding-left: 46px !important;
//           padding-right: 14px !important;
//         }

//         .categories-page .cat-search-icon {
//           position: absolute;
//           z-index: 2;
//           top: 50%;
//           left: 15px;
//           width: 17px;
//           height: 17px;
//           color: var(--cat-muted);
//           pointer-events: none;
//           transform: translateY(-50%);
//         }

//         .categories-page .cat-label {
//           display: block;
//           margin-bottom: 7px;
//           color: var(--cat-text);
//           font-size: 12px;
//           font-weight: 750;
//         }

//         .categories-page .cat-muted { color: var(--cat-muted); }
//         .categories-page .cat-heading {
//           color: var(--cat-text);
//           font-weight: 850;
//           letter-spacing: -.65px;
//         }

//         .categories-page .cat-primary-text {
//           color: var(--cat-primary) !important;
//         }

//         .categories-page .cat-ember-text {
//           color: var(--cat-ember) !important;
//         }

//         .categories-page .cat-metric {
//           min-width: 0;
//           min-height: 128px;
//           padding: 18px;
//           transition: transform .2s ease, border-color .2s ease, box-shadow .2s ease;
//         }

//         .categories-page .cat-metric:hover {
//           transform: translateY(-2px);
//           border-color: var(--cat-primary);
//           box-shadow: 0 9px 22px color-mix(in srgb, var(--cat-primary) 10%, transparent);
//         }

//         .categories-page .cat-metric-value {
//           color: var(--cat-text);
//           font-size: clamp(23px, 2.5vw, 29px);
//           font-weight: 850;
//           letter-spacing: -.8px;
//           line-height: 1.2;
//         }

//         .categories-page .cat-metric-label {
//           color: var(--cat-muted);
//           font-size: 10px;
//           font-weight: 800;
//           letter-spacing: .75px;
//           text-transform: uppercase;
//         }

//         .categories-page .cat-notice {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 12px;
//           padding: 12px 15px;
//           border: 1px solid color-mix(in srgb, var(--cat-primary) 25%, transparent);
//           border-radius: 12px;
//           background: var(--cat-primary-soft);
//           color: var(--cat-primary);
//           font-size: 13px;
//           animation: cat-page-enter .25s ease both;
//         }

//         .categories-page .cat-action {
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           width: 35px;
//           height: 35px;
//           border: 1px solid transparent;
//           border-radius: 9px;
//           color: var(--cat-primary);
//           transition: background .18s ease, border-color .18s ease, transform .18s ease;
//         }

//         .categories-page .cat-action:hover {
//           border-color: var(--cat-border);
//           background: var(--cat-primary-soft);
//           transform: translateY(-1px);
//         }

//         .categories-page .cat-action-danger { color: #D64545; }
//         .categories-page .cat-action-danger:hover {
//           border-color: #F3CACA;
//           background: #FDECEC;
//         }

//         .dark .categories-page .cat-action-danger:hover {
//           border-color: #6C3434;
//           background: #432323;
//           color: #FF8585;
//         }

//         .categories-page .cat-table-wrap {
//           width: 100%;
//           max-width: 100%;
//           overflow-x: auto;
//           overflow-y: visible;
//           border: 1px solid var(--cat-border);
//           border-radius: 17px;
//           background: var(--cat-card);
//           -webkit-overflow-scrolling: touch;
//         }

//         .categories-page .cat-table {
//           width: 100%;
//           min-width: 850px;
//           border-collapse: collapse;
//           text-align: left;
//           color: var(--cat-text);
//           font-size: 13px;
//         }

//         .categories-page .cat-table thead {
//           background: var(--cat-primary-soft);
//           color: var(--cat-text);
//         }

//         .categories-page .cat-table th {
//           padding: 14px 16px;
//           font-size: 10px;
//           font-weight: 850;
//           letter-spacing: .65px;
//           text-transform: uppercase;
//           white-space: nowrap;
//         }

//         .categories-page .cat-table td {
//           padding: 14px 16px;
//           border-top: 1px solid var(--cat-border);
//           white-space: nowrap;
//         }

//         .categories-page .cat-table tbody tr:hover {
//           background: var(--cat-primary-soft);
//         }

//         /* Status badges */
//         .categories-page .cat-status-active {
//           border: 1px solid #B9E9D0;
//           background: #E8F7EF;
//           color: #168653;
//         }

//         .categories-page .cat-status-inactive {
//           border: 1px solid var(--cat-border);
//           background: var(--cat-bg);
//           color: var(--cat-muted);
//         }

//         .dark .categories-page .cat-status-active {
//           border-color: #285B46;
//           background: #17392D;
//           color: #68D6A0;
//         }

//         .categories-page .cat-error {
//           border-color: #F3CACA;
//           background: #FDECEC;
//           color: #D64545;
//         }

//         .dark .categories-page .cat-error {
//           border-color: #6C3434;
//           background: #432323;
//           color: #FF8585;
//         }

//         .categories-page .cat-soft-panel {
//           border: 1px solid var(--cat-border);
//           border-radius: 13px;
//           background: var(--cat-bg);
//         }

//         .categories-page button:disabled {
//           cursor: not-allowed;
//           opacity: .55;
//           transform: none !important;
//           box-shadow: none !important;
//         }

//         .categories-page button:focus-visible,
//         .categories-page a:focus-visible,
//         .categories-page input:focus-visible,
//         .categories-page select:focus-visible,
//         .categories-page textarea:focus-visible {
//           outline: 2px solid var(--cat-primary);
//           outline-offset: 3px;
//         }

//         .categories-page input[type="checkbox"] {
//           accent-color: var(--cat-primary);
//         }

//         /* =========================================
//            MODAL PORTAL
//            Portal is rendered directly under body.
//            Do not apply the page entrance transform.
//         ========================================= */

//         .categories-page.cat-modal-portal {
//           position: fixed !important;
//           inset: 0 !important;
//           z-index: 99999 !important;
//           display: block !important;
//           width: 100% !important;
//           height: 100% !important;
//           min-width: 0 !important;
//           min-height: 0 !important;
//           margin: 0 !important;
//           padding: 0 !important;
//           border: 0 !important;
//           border-radius: 0 !important;
//           background: transparent !important;
//           box-shadow: none !important;
//           animation: none !important;
//           transform: none !important;
//           isolation: auto !important;
//           overflow: visible !important;
//           pointer-events: none !important;
//         }

//         .categories-page.cat-modal-portal::before,
//         .categories-page.cat-modal-portal::after {
//           display: none !important;
//           animation: none !important;
//         }

//         .categories-page.cat-modal-portal.cat-task-modal-portal {
//           z-index: 100000 !important;
//         }

//         .categories-page .cat-modal-overlay {
//           position: fixed;
//           inset: 0;
//           z-index: 99999;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           width: 100%;
//           min-height: 100vh;
//           min-height: 100dvh;
//           padding: 20px;
//           background: rgba(12, 10, 18, .68);
//           backdrop-filter: blur(8px);
//           -webkit-backdrop-filter: blur(8px);
//           overflow-x: hidden;
//           overflow-y: auto;
//           overscroll-behavior: contain;
//           -webkit-overflow-scrolling: touch;
//           pointer-events: auto;
//         }

//         .categories-page .cat-modal-overlay.cat-task-overlay {
//           z-index: 100000;
//         }

//         .categories-page .cat-modal-panel {
//           position: relative;
//           display: flex;
//           flex: 0 0 auto;
//           flex-direction: column;
//           width: min(100%, 720px);
//           max-height: calc(100vh - 40px);
//           max-height: calc(100dvh - 40px);
//           min-height: 0;
//           margin: auto;
//           overflow: hidden;
//           border: 1px solid var(--cat-border);
//           border-radius: 18px;
//           background: var(--cat-card);
//           color: var(--cat-text);
//           box-shadow: 0 25px 80px rgba(0,0,0,.35);
//           animation: cat-modal-enter .22s ease-out both;
//           pointer-events: auto;
//         }

//         .categories-page .cat-modal-panel.cat-task-panel {
//           width: min(100%, 900px);
//         }

//         .categories-page .cat-modal-header {
//           position: relative;
//           z-index: 2;
//           display: flex;
//           flex-shrink: 0;
//           align-items: center;
//           justify-content: space-between;
//           gap: 12px;
//           min-height: 70px;
//           padding: 15px 22px;
//           border-bottom: 1px solid var(--cat-border);
//           background: var(--cat-card);
//         }

//         .categories-page .cat-modal-body {
//           flex: 1 1 auto;
//           min-height: 0;
//           overflow-x: hidden;
//           overflow-y: auto;
//           padding: 20px 22px;
//           overscroll-behavior: contain;
//           -webkit-overflow-scrolling: touch;
//         }

//         .categories-page .cat-modal-form {
//           display: flex;
//           flex: 1 1 auto;
//           flex-direction: column;
//           min-height: 0;
//           overflow: hidden;
//         }

//         .categories-page .cat-modal-footer {
//           position: relative;
//           z-index: 2;
//           display: flex;
//           flex-shrink: 0;
//           align-items: center;
//           justify-content: flex-end;
//           gap: 10px;
//           padding: 14px 22px;
//           border-top: 1px solid var(--cat-border);
//           background: var(--cat-card);
//         }

//         @media (max-width: 640px) {
//           .categories-page {
//             padding: 5px;
//             border-radius: 14px;
//           }

//           .categories-page .cat-metric {
//             min-height: 112px;
//             padding: 13px;
//           }

//           .categories-page .cat-modal-overlay {
//             align-items: center;
//             padding: 10px;
//           }

//           .categories-page .cat-modal-panel,
//           .categories-page .cat-modal-panel.cat-task-panel {
//             width: 100%;
//             max-height: calc(100vh - 20px);
//             max-height: calc(100dvh - 20px);
//             border-radius: 15px;
//           }

//           .categories-page .cat-modal-header {
//             min-height: 60px;
//             padding: 12px 15px;
//           }

//           .categories-page .cat-modal-body {
//             padding: 15px;
//           }

//           .categories-page .cat-modal-footer {
//             padding: 12px 15px;
//           }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .categories-page,
//           .categories-page *,
//           .categories-page *::before,
//           .categories-page *::after {
//             animation: none !important;
//             transition: none !important;
//             scroll-behavior: auto !important;
//           }
//         }
//       `}</style>

//       {/* Page header */}
//       <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
//         <div className="flex min-w-0 items-center gap-3">
//           <div className="cat-icon h-12 w-12">
//             <Tag className="h-6 w-6" />
//           </div>

//           <div className="min-w-0">
//             <h1 className="cat-heading text-2xl">Categories &amp; Pricing</h1>
//             <p className="cat-muted mt-1 max-w-2xl text-xs leading-5 sm:text-sm">
//               Manage service categories, hourly base pricing, platform commissions and tasks.
//             </p>
//           </div>
//         </div>

//         <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
//           <button
//             type="button"
//             onClick={() => void loadData()}
//             disabled={loading}
//             className="cat-secondary-button flex-1 sm:flex-none"
//           >
//             <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
//             Refresh
//           </button>

//           <button
//             type="button"
//             onClick={openAddModal}
//             className="cat-primary-button flex-1 sm:flex-none"
//           >
//             <Plus size={16} />
//             Add Category
//           </button>
//         </div>
//       </header>

//       {/* Success notice */}
//       {notice && (
//         <div className="cat-notice">
//           <div className="flex min-w-0 items-center gap-2">
//             <CheckCircle2 className="h-4 w-4 shrink-0" />
//             <span className="break-words">{notice}</span>
//           </div>

//           <button
//             type="button"
//             onClick={() => setNotice(null)}
//             className="cat-action shrink-0"
//             aria-label="Dismiss notification"
//           >
//             <X className="h-4 w-4" />
//           </button>
//         </div>
//       )}

//       {/* Error notice */}
//       {error && (
//         <div className="cat-error flex items-start gap-3 rounded-xl border p-4 text-sm">
//           <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
//           <span className="min-w-0 flex-1">{error}</span>
//           <button
//             type="button"
//             onClick={() => void loadData()}
//             className="shrink-0 font-semibold underline underline-offset-2"
//           >
//             Retry
//           </button>
//         </div>
//       )}

//       {/* Statistics */}
//       <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
//         <div className="cat-surface cat-metric">
//           <div className="flex items-center justify-between gap-2">
//             <span className="cat-metric-label">Total Categories</span>
//             <div className="cat-icon h-10 w-10">
//               <Layers className="h-5 w-5" />
//             </div>
//           </div>
//           <div className="mt-4 flex flex-wrap items-baseline gap-2">
//             <span className="cat-metric-value">{loading ? '—' : totalCategories}</span>
//             <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
//               {activeCategoriesCount} active
//             </span>
//           </div>
//         </div>

//         <div className="cat-surface cat-metric">
//           <div className="flex items-center justify-between gap-2">
//             <span className="cat-metric-label">Average Hourly Rate</span>
//             <div className="cat-icon cat-icon-ember h-10 w-10">
//               <DollarSign className="h-5 w-5" />
//             </div>
//           </div>
//           <div className="mt-4">
//             <span className="cat-metric-value">{loading ? '—' : `₹${avgHourlyRate}`}</span>
//             <span className="cat-muted ml-1 text-[11px]">/ hour</span>
//           </div>
//         </div>

//         <div className="cat-surface cat-metric">
//           <div className="flex items-center justify-between gap-2">
//             <span className="cat-metric-label">Average Commission</span>
//             <div className="cat-icon cat-icon-ember h-10 w-10">
//               <Percent className="h-5 w-5" />
//             </div>
//           </div>
//           <div className="mt-4">
//             <span className="cat-metric-value">{loading ? '—' : `${avgCommission}%`}</span>
//             <span className="cat-muted ml-1 text-[11px]">platform fee</span>
//           </div>
//         </div>

//         <div className="cat-surface cat-metric">
//           <div className="flex items-center justify-between gap-2">
//             <span className="cat-metric-label">Active Helpers</span>
//             <div className="cat-icon h-10 w-10">
//               <Users className="h-5 w-5" />
//             </div>
//           </div>
//           <div className="mt-4">
//             <span className="cat-metric-value">{loading ? '—' : totalHelpers}</span>
//             <span className="cat-muted ml-1 text-[11px]">across services</span>
//           </div>
//         </div>
//       </div>

//       {/* Search and filters */}
//       <div className="cat-surface flex flex-col gap-3 p-4 xl:flex-row xl:items-center xl:justify-between">
//         <div className="cat-search-wrap xl:max-w-sm">
//           <Search className="cat-search-icon" aria-hidden="true" />
//           <input
//             type="text"
//             placeholder="Search categories..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             className="cat-input cat-search-input"
//             aria-label="Search categories"
//           />
//         </div>

//         <div className="flex flex-wrap items-center gap-2">
//           <div
//             className="flex rounded-xl border p-1"
//             style={{
//               borderColor: 'var(--cat-border)',
//               background: 'var(--cat-bg)',
//             }}
//           >
//             {(['ALL', 'ACTIVE', 'INACTIVE'] as CategoryStatusFilter[]).map((tab) => (
//               <button
//                 type="button"
//                 key={tab}
//                 onClick={() => setStatusFilter(tab)}
//                 className={`rounded-lg px-3 py-2 text-[11px] font-bold transition ${
//                   statusFilter === tab
//                     ? 'bg-primary-soft text-primary shadow-sm'
//                     : 'cat-muted hover:text-primary'
//                 }`}
//               >
//                 {tab === 'ALL' ? 'All' : tab === 'ACTIVE' ? 'Active' : 'Inactive'}
//               </button>
//             ))}
//           </div>

//           <div className="relative">
//             <select
//               value={sortBy}
//               onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
//               className="cat-input min-w-[145px] appearance-none pr-9"
//             >
//               <option value="name">Sort by Name</option>
//               <option value="rate-desc">Highest Rate</option>
//               <option value="rate-asc">Lowest Rate</option>
//               <option value="commission">Commission</option>
//             </select>
//             <ArrowUpDown className="cat-muted pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2" />
//           </div>

//           <div
//             className="flex rounded-xl border p-1"
//             style={{
//               borderColor: 'var(--cat-border)',
//               background: 'var(--cat-bg)',
//             }}
//           >
//             <button
//               type="button"
//               onClick={() => setViewMode('grid')}
//               className={`cat-action ${
//                 viewMode === 'grid' ? 'bg-primary-soft text-primary' : 'cat-muted'
//               }`}
//               title="Grid view"
//               aria-label="Grid view"
//               aria-pressed={viewMode === 'grid'}
//             >
//               <LayoutGrid className="h-4 w-4" />
//             </button>
//             <button
//               type="button"
//               onClick={() => setViewMode('table')}
//               className={`cat-action ${
//                 viewMode === 'table' ? 'bg-primary-soft text-primary' : 'cat-muted'
//               }`}
//               title="Table view"
//               aria-label="Table view"
//               aria-pressed={viewMode === 'table'}
//             >
//               <List className="h-4 w-4" />
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Category content */}
//       {loading ? (
//         <div className="cat-surface flex min-h-64 flex-col items-center justify-center p-10 text-center">
//           <RefreshCw className="mb-3 h-7 w-7 animate-spin text-primary" />
//           <p className="text-sm font-semibold" style={{ color: 'var(--cat-text)' }}>
//             Loading categories and pricing...
//           </p>
//           <p className="cat-muted mt-1 text-xs">Please wait while we retrieve the latest data.</p>
//         </div>
//       ) : filteredCategories.length === 0 ? (
//         <div className="cat-surface flex min-h-64 flex-col items-center justify-center p-8 text-center">
//           <div className="cat-icon mb-3 h-14 w-14">
//             <Tag className="h-6 w-6" />
//           </div>
//           <h3 className="text-base font-bold" style={{ color: 'var(--cat-text)' }}>
//             No categories found
//           </h3>
//           <p className="cat-muted mt-1 max-w-sm text-xs leading-5">
//             {search
//               ? 'Try clearing or updating your search keywords.'
//               : 'Get started by creating your first service category.'}
//           </p>
//           {!search && (
//             <button type="button" onClick={openAddModal} className="cat-primary-button mt-4">
//               <Plus className="h-4 w-4" />
//               Add Category
//             </button>
//           )}
//         </div>
//       ) : viewMode === 'grid' ? (
//         <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
//           {filteredCategories.map((cat) => {
//             const IconComp = getIconComponent(cat.iconName)
//             const helperRate = calcHelperRate(cat.baseHourlyRate, cat.commissionPercent)

//             return (
//               <article key={cat.id} className="cat-card flex min-w-0 flex-col p-5">
//                 <div className="flex items-start justify-between gap-3">
//                   <div className="flex min-w-0 items-center gap-3">
//                     <div className="cat-icon h-12 w-12 overflow-hidden">
//                       {cat.imageObjectKey ? (
//                         <img
//                           src={`/api/v1/catalog-media/categories/${cat.id}/image`}
//                           alt={cat.name}
//                           className="h-full w-full object-cover"
//                         />
//                       ) : (
//                         <IconComp className="h-5 w-5" />
//                       )}
//                     </div>
//                     <div className="min-w-0">
//                       <h3
//                         className="truncate text-sm font-extrabold"
//                         style={{ color: 'var(--cat-text)' }}
//                       >
//                         {cat.name}
//                       </h3>
//                       <p className="cat-muted mt-1 truncate text-[11px]">ID: #{cat.id}</p>
//                     </div>
//                   </div>

//                   <button
//                     type="button"
//                     onClick={() => void toggleStatus(cat.id)}
//                     className={`shrink-0 rounded-full px-3 py-1 text-[10px] font-bold ${
//                       cat.active ? 'cat-status-active' : 'cat-status-inactive'
//                     }`}
//                     aria-label={`Set ${cat.name} ${cat.active ? 'inactive' : 'active'}`}
//                   >
//                     {cat.active ? 'Active' : 'Inactive'}
//                   </button>
//                 </div>

//                 <p className="cat-muted mt-4 min-h-10 text-xs leading-5">
//                   {cat.description || 'No description provided.'}
//                 </p>

//                 <div
//                   className="mt-4 grid grid-cols-2 gap-2 rounded-xl p-3.5"
//                   style={{ background: 'var(--cat-bg)' }}
//                 >
//                   <div className="min-w-0">
//                     <p className="cat-muted text-[10px] font-semibold uppercase tracking-wide">
//                       Hourly Rate
//                     </p>
//                     <p className="mt-1 text-sm font-extrabold" style={{ color: 'var(--cat-text)' }}>
//                       ₹{cat.baseHourlyRate}
//                       <span className="cat-muted text-[10px]">/hr</span>
//                     </p>
//                   </div>

//                   <div className="min-w-0">
//                     <p className="cat-muted text-[10px] font-semibold uppercase tracking-wide">
//                       Commission
//                     </p>
//                     <p className="cat-ember-text mt-1 text-sm font-extrabold">
//                       {cat.commissionPercent}%
//                     </p>
//                   </div>

//                   <div
//                     className="min-w-0 border-t pt-2"
//                     style={{ borderColor: 'var(--cat-border)' }}
//                   >
//                     <p className="cat-muted text-[10px] font-semibold uppercase tracking-wide">
//                       Minimum Hours
//                     </p>
//                     <p className="mt-1 text-sm font-bold" style={{ color: 'var(--cat-text)' }}>
//                       {cat.minimumHours} hr(s)
//                     </p>
//                   </div>

//                   <div
//                     className="min-w-0 border-t pt-2"
//                     style={{ borderColor: 'var(--cat-border)' }}
//                   >
//                     <p className="cat-muted text-[10px] font-semibold uppercase tracking-wide">
//                       Helper Payout
//                     </p>
//                     <p className="mt-1 text-sm font-extrabold text-emerald-700 dark:text-emerald-400">
//                       ₹{helperRate}/hr
//                     </p>
//                   </div>
//                 </div>

//                 <div
//                   className="mt-auto flex items-center justify-between gap-2 border-t pt-4"
//                   style={{ borderColor: 'var(--cat-border)' }}
//                 >
//                   <span className="cat-muted min-w-0 truncate text-[11px]">
//                     <Users className="mr-1 inline h-3.5 w-3.5" />
//                     {cat.activeHelpersCount} Helpers
//                   </span>

//                   <div className="flex shrink-0 items-center gap-1">
//                     <button
//                       type="button"
//                       onClick={() => void openTasksModal(cat)}
//                       className="cat-action"
//                       title="Manage tasks"
//                       aria-label={`Manage tasks for ${cat.name}`}
//                     >
//                       <Layers className="h-4 w-4" />
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => openEditModal(cat)}
//                       className="cat-action"
//                       title="Edit category"
//                       aria-label={`Edit ${cat.name}`}
//                     >
//                       <Edit2 className="h-4 w-4" />
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => void handleDeleteCategory(cat)}
//                       disabled={deletingCategoryId === cat.id}
//                       className="cat-action cat-action-danger"
//                       title="Delete category"
//                       aria-label={`Delete ${cat.name}`}
//                     >
//                       {deletingCategoryId === cat.id ? (
//                         <RefreshCw className="h-4 w-4 animate-spin" />
//                       ) : (
//                         <Trash2 className="h-4 w-4" />
//                       )}
//                     </button>
//                   </div>
//                 </div>
//               </article>
//             )
//           })}
//         </div>
//       ) : (
//         <div className="cat-table-wrap">
//           <table className="cat-table">
//             <thead>
//               <tr>
//                 <th>Category</th>
//                 <th>Base Rate</th>
//                 <th>Min. Hours</th>
//                 <th>Commission</th>
//                 <th>Helper Payout</th>
//                 <th>Order</th>
//                 <th>Status</th>
//                 <th className="text-right">Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredCategories.map((cat) => {
//                 const helperRate = calcHelperRate(cat.baseHourlyRate, cat.commissionPercent)

//                 return (
//                   <tr key={cat.id}>
//                     <td>
//                       <div className="font-bold" style={{ color: 'var(--cat-text)' }}>
//                         {cat.name}
//                       </div>
//                       <div className="cat-muted mt-1 text-[10px]">#{cat.id}</div>
//                     </td>
//                     <td className="font-bold">₹{cat.baseHourlyRate}</td>
//                     <td>{cat.minimumHours} hrs</td>
//                     <td className="cat-ember-text font-bold">{cat.commissionPercent}%</td>
//                     <td className="font-semibold text-emerald-700 dark:text-emerald-400">
//                       ₹{helperRate}
//                     </td>
//                     <td>{cat.displayOrder ?? 0}</td>
//                     <td>
//                       <button
//                         type="button"
//                         onClick={() => void toggleStatus(cat.id)}
//                         className={`rounded-full px-3 py-1 text-[10px] font-bold ${
//                           cat.active ? 'cat-status-active' : 'cat-status-inactive'
//                         }`}
//                       >
//                         {cat.active ? 'Active' : 'Inactive'}
//                       </button>
//                     </td>
//                     <td>
//                       <div className="flex justify-end gap-1">
//                         <button
//                           type="button"
//                           onClick={() => void openTasksModal(cat)}
//                           className="cat-action"
//                           title="Manage tasks"
//                           aria-label={`Manage tasks for ${cat.name}`}
//                         >
//                           <Layers className="h-4 w-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => openEditModal(cat)}
//                           className="cat-action"
//                           title="Edit category"
//                           aria-label={`Edit ${cat.name}`}
//                         >
//                           <Edit2 className="h-4 w-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => void handleDeleteCategory(cat)}
//                           disabled={deletingCategoryId === cat.id}
//                           className="cat-action cat-action-danger"
//                           title="Delete category"
//                           aria-label={`Delete ${cat.name}`}
//                         >
//                           {deletingCategoryId === cat.id ? (
//                             <RefreshCw className="h-4 w-4 animate-spin" />
//                           ) : (
//                             <Trash2 className="h-4 w-4" />
//                           )}
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 )
//               })}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {/* Add / Edit Category Modal */}
//       {isModalOpen &&
//         createPortal(
//           <div className="categories-page cat-modal-portal cat-category-modal-portal">
//             <div className="cat-modal-overlay">
//               <div
//                 className="cat-modal-panel"
//                 role="dialog"
//                 aria-modal="true"
//                 aria-labelledby="category-modal-title"
//               >
//                 <div className="cat-modal-header">
//                   <div className="flex min-w-0 items-center gap-3">
//                     <div className="cat-icon h-10 w-10">
//                       <Tag className="h-5 w-5" />
//                     </div>
//                     <div className="min-w-0">
//                       <h2
//                         id="category-modal-title"
//                         className="text-base font-extrabold"
//                         style={{ color: 'var(--cat-text)' }}
//                       >
//                         {editingCategory ? 'Edit Category & Pricing' : 'Add New Category'}
//                       </h2>
//                       <p className="cat-muted mt-0.5 text-[11px]">
//                         Configure service details and pricing information.
//                       </p>
//                     </div>
//                   </div>
//                   <button
//                     type="button"
//                     onClick={closeCategoryModal}
//                     className="cat-action"
//                     aria-label="Close category modal"
//                   >
//                     <X className="h-5 w-5" />
//                   </button>
//                 </div>

//                 <form onSubmit={handleSubmit} className="cat-modal-form">
//                   <div className="cat-modal-body space-y-5">
//                     <div>
//                       <label className="cat-label">Category Name *</label>
//                       <input
//                         type="text"
//                         required
//                         value={formName}
//                         onChange={(e) => {
//                           const value = e.target.value
//                           setFormName(value)
//                           setFormError(null)

//                           if (value === '') {
//                             setFormNameError('')
//                           } else if (!/^[A-Za-z ]*$/.test(value)) {
//                             setFormNameError('Category name can contain only letters and spaces')
//                           } else {
//                             setFormNameError('')
//                           }
//                         }}
//                         placeholder="e.g. Electrician, Carpentry"
//                         className="cat-input"
//                       />
//                       {formNameError && (
//                         <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
//                           {formNameError}
//                         </p>
//                       )}
//                     </div>

//                     <div>
//                       <label className="cat-label">Description</label>
//                       <textarea
//                         rows={3}
//                         value={formDesc}
//                         onChange={(e) => {
//                           setFormDesc(e.target.value)
//                           setFormError(null)
//                         }}
//                         placeholder="Summary of service tasks and scope..."
//                         className="cat-input resize-y"
//                       />
//                     </div>

//                     <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                       <div>
//                         <label className="cat-label">Display Order</label>
//                         <input
//                           type="number"
//                           min={0}
//                           value={formDisplayOrder}
//                           onChange={(e) =>
//                             setFormDisplayOrder(Math.max(0, Number(e.target.value) || 0))
//                           }
//                           className="cat-input"
//                         />
//                       </div>
//                       <div>
//                         <label className="cat-label">Category Image</label>
//                         <label className="cat-secondary-button w-full cursor-pointer">
//                           <Upload className="h-4 w-4" />
//                           <span className="max-w-[200px] truncate">
//                             {formImage
//                               ? formImage.name
//                               : editingCategory
//                                 ? 'Replace image'
//                                 : 'Upload image'}
//                           </span>
//                           <input
//                             type="file"
//                             accept="image/png,image/jpeg"
//                             className="hidden"
//                             onChange={(e) => setFormImage(e.target.files?.[0] ?? null)}
//                           />
//                         </label>
//                       </div>
//                     </div>

//                     {editingCategory && (
//                       <div className="cat-soft-panel flex flex-wrap items-center gap-3 p-3">
//                         <div className="cat-icon h-14 w-14 overflow-hidden">
//                           {editingCategory.imageObjectKey ? (
//                             <img
//                               src={`/api/v1/catalog-media/categories/${editingCategory.id}/image`}
//                               alt={editingCategory.name}
//                               className="h-full w-full object-cover"
//                             />
//                           ) : (
//                             <ImageIcon className="h-5 w-5" />
//                           )}
//                         </div>
//                         <div className="min-w-0 flex-1">
//                           <p className="text-xs font-bold" style={{ color: 'var(--cat-text)' }}>
//                             Current category image
//                           </p>
//                           <p className="cat-muted mt-1 text-[10px]">
//                             PNG or JPEG · catalog media API
//                           </p>
//                         </div>
//                         <button
//                           type="button"
//                           onClick={() => {
//                             const category = editingCategory
//                             if (!category || isSubmitting) return
//                             setIsModalOpen(false)
//                             void openTasksModal(category)
//                           }}
//                           disabled={isSubmitting}
//                           className="cat-secondary-button"
//                         >
//                           <Layers className="h-3.5 w-3.5" />
//                           Manage Tasks
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => void handleCategoryImageRemove()}
//                           disabled={categoryImageBusy || !editingCategory.imageObjectKey}
//                           className="cat-secondary-button text-red-600"
//                         >
//                           {categoryImageBusy ? 'Removing...' : 'Remove Image'}
//                         </button>
//                       </div>
//                     )}

//                     {/* Pricing configuration */}
//                     <div className="cat-soft-panel p-4">
//                       <div className="mb-3 flex items-center gap-2">
//                         <div className="cat-icon h-8 w-8">
//                           <DollarSign className="h-4 w-4" />
//                         </div>
//                         <h3 className="text-sm font-extrabold" style={{ color: 'var(--cat-text)' }}>
//                           Pricing Configuration
//                         </h3>
//                       </div>

//                       <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
//                         <div>
//                           <label className="cat-label">Base Rate (₹/hr) *</label>
//                           <input
//                             type="number"
//                             min={1}
//                             required
//                             value={formRate}
//                             onChange={(e) => {
//                               setFormRate(Number(e.target.value))
//                               setFormError(null)
//                             }}
//                             className="cat-input"
//                           />
//                         </div>
//                         <div>
//                           <label className="cat-label">Min Hours *</label>
//                           <input
//                             type="number"
//                             min={0.5}
//                             step={0.5}
//                             required
//                             value={formMinHours}
//                             onChange={(e) => {
//                               setFormMinHours(Number(e.target.value))
//                               setFormError(null)
//                             }}
//                             className="cat-input"
//                           />
//                         </div>
//                         <div>
//                           <label className="cat-label">Commission % *</label>
//                           <input
//                             type="number"
//                             min={0}
//                             max={100}
//                             step={1}
//                             value={formCommission}
//                             onChange={(e) => {
//                               const value = e.target.value
//                               setFormCommission(value === '' ? '' : Number(value))
//                               setFormError(null)
//                             }}
//                             className="cat-input"
//                           />
//                         </div>
//                       </div>

//                       <div
//                         className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3"
//                         style={{
//                           borderColor: 'var(--cat-border)',
//                           background: 'var(--cat-card)',
//                         }}
//                       >
//                         <span className="cat-muted text-xs font-semibold">
//                           Calculated Helper Payout
//                         </span>
//                         <span className="text-sm font-extrabold text-emerald-700 dark:text-emerald-400">
//                           {formCommission === ''
//                             ? '—'
//                             : `₹${calcHelperRate(formRate, formCommission)} / hr`}
//                         </span>
//                       </div>
//                     </div>

//                     {/* Active status */}
//                     <label
//                       className="flex cursor-pointer items-center gap-2 text-xs font-semibold"
//                       style={{ color: 'var(--cat-text)' }}
//                     >
//                       <input
//                         type="checkbox"
//                         checked={formActive}
//                         onChange={(e) => {
//                           setFormActive(e.target.checked)
//                           setFormError(null)
//                         }}
//                         className="h-4 w-4 rounded"
//                       />
//                       Active — available for customer booking
//                     </label>

//                     {/* Policy acceptance */}
//                     <div className="cat-soft-panel p-3.5">
//                       <div className="flex items-start gap-2.5">
//                         <input
//                           type="checkbox"
//                           id="accept-policies"
//                           checked={acceptPolicies}
//                           onChange={(e) => {
//                             setAcceptPolicies(e.target.checked)
//                             setFormError(null)
//                           }}
//                           required
//                           className="mt-0.5 h-4 w-4 shrink-0 rounded"
//                         />
//                         <div className="min-w-0 text-xs leading-5">
//                           <p style={{ color: 'var(--cat-text)' }}>
//                             <label htmlFor="accept-policies">I agree to the </label>
//                             <Link
//                               to={ROUTE_PATHS.termsAndConditions}
//                               className="cat-primary-text font-bold underline underline-offset-2"
//                             >
//                               Terms &amp; Conditions
//                             </Link>
//                             {' and '}
//                             <Link
//                               to={ROUTE_PATHS.privacyPolicy}
//                               className="cat-primary-text font-bold underline underline-offset-2"
//                             >
//                               Privacy Policy
//                             </Link>
//                             .
//                           </p>
//                           <p className="cat-muted mt-1 text-[10px]">
//                             The official policy documents have not been published in this app yet.
//                           </p>
//                         </div>
//                       </div>
//                       {!acceptPolicies && (
//                         <p className="cat-muted mt-2 pl-6 text-[10px]">
//                           Please accept both policies before submitting the form.
//                         </p>
//                       )}
//                     </div>

//                     {formError && (
//                       <div className="cat-error rounded-xl border p-3 text-xs">{formError}</div>
//                     )}
//                   </div>

//                   <div className="cat-modal-footer flex-col-reverse sm:flex-row">
//                     <button
//                       type="button"
//                       onClick={closeCategoryModal}
//                       disabled={isSubmitting}
//                       className="cat-secondary-button w-full sm:w-auto"
//                     >
//                       Cancel
//                     </button>
//                     <button
//                       type="submit"
//                       disabled={isSubmitting || !acceptPolicies}
//                       className="cat-primary-button w-full sm:w-auto"
//                     >
//                       {isSubmitting
//                         ? 'Saving...'
//                         : editingCategory
//                           ? 'Update Category'
//                           : 'Create Category'}
//                     </button>
//                   </div>
//                 </form>
//               </div>
//             </div>
//           </div>,
//           document.body,
//         )}

//       {/* Task Management Modal */}
//       {tasksModalCategory &&
//         createPortal(
//           <div className="categories-page cat-modal-portal cat-task-modal-portal">
//             <div className="cat-modal-overlay cat-task-overlay">
//               <div
//                 className="cat-modal-panel cat-task-panel"
//                 role="dialog"
//                 aria-modal="true"
//                 aria-labelledby="task-modal-title"
//               >
//                 <div className="cat-modal-header">
//                   <div className="flex min-w-0 items-center gap-3">
//                     <div className="cat-icon h-10 w-10">
//                       <Layers className="h-5 w-5" />
//                     </div>
//                     <div className="min-w-0">
//                       <h2
//                         id="task-modal-title"
//                         className="text-base font-extrabold"
//                         style={{ color: 'var(--cat-text)' }}
//                       >
//                         Task Management
//                       </h2>
//                       <p className="cat-muted mt-0.5 truncate text-[11px]">
//                         Category: {tasksModalCategory.name}
//                       </p>
//                     </div>
//                   </div>
//                   <button
//                     type="button"
//                     onClick={closeTasksModal}
//                     className="cat-action"
//                     aria-label="Close task management"
//                   >
//                     <X className="h-5 w-5" />
//                   </button>
//                 </div>

//                 <div className="cat-modal-body space-y-5">
//                   {taskError && (
//                     <div className="cat-error flex items-start justify-between gap-3 rounded-xl border p-3 text-xs">
//                       <div className="flex min-w-0 items-start gap-2">
//                         <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
//                         <span>{taskError}</span>
//                       </div>
//                       <button
//                         type="button"
//                         onClick={() => setTaskError(null)}
//                         aria-label="Dismiss task error"
//                       >
//                         <X className="h-4 w-4" />
//                       </button>
//                     </div>
//                   )}

//                   {!isTaskFormOpen && (
//                     <div className="flex flex-wrap items-center justify-between gap-3">
//                       <div>
//                         <h3 className="text-sm font-extrabold" style={{ color: 'var(--cat-text)' }}>
//                           Category Tasks
//                         </h3>
//                         <p className="cat-muted mt-1 text-[11px]">
//                           Add and maintain the tasks available under this category.
//                         </p>
//                       </div>
//                       <button
//                         type="button"
//                         onClick={() => openTaskEditor()}
//                         className="cat-primary-button"
//                       >
//                         <Plus className="h-4 w-4" />
//                         Add Task
//                       </button>
//                     </div>
//                   )}

//                   {/* Task editor */}
//                   {isTaskFormOpen && (
//                     <div className="cat-soft-panel space-y-4 p-4">
//                       <div className="flex items-center gap-2">
//                         <div className="cat-icon h-8 w-8">
//                           <Edit2 className="h-4 w-4" />
//                         </div>
//                         <h3 className="text-sm font-extrabold" style={{ color: 'var(--cat-text)' }}>
//                           {taskEditor ? 'Edit Task' : 'Create New Task'}
//                         </h3>
//                       </div>

//                       <div>
//                         <label className="cat-label">Task Name *</label>
//                         <input
//                           type="text"
//                           value={taskName}
//                           onChange={(e) => {
//                             setTaskName(e.target.value)
//                             setTaskError(null)
//                           }}
//                           placeholder="Enter task name"
//                           maxLength={120}
//                           className="cat-input"
//                         />
//                       </div>

//                       <div>
//                         <label className="cat-label">Description</label>
//                         <textarea
//                           rows={3}
//                           value={taskDescription}
//                           onChange={(e) => setTaskDescription(e.target.value)}
//                           placeholder="Describe this task..."
//                           className="cat-input resize-y"
//                         />
//                       </div>

//                       <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//                         <div>
//                           <label className="cat-label">Display Order</label>
//                           <input
//                             type="number"
//                             min={0}
//                             value={taskDisplayOrder}
//                             onChange={(e) =>
//                               setTaskDisplayOrder(Math.max(0, Number(e.target.value) || 0))
//                             }
//                             className="cat-input"
//                           />
//                         </div>
//                         <label
//                           className="flex cursor-pointer items-center gap-2 self-center pt-2 text-xs font-semibold"
//                           style={{ color: 'var(--cat-text)' }}
//                         >
//                           <input
//                             type="checkbox"
//                             checked={taskActive}
//                             onChange={(e) => setTaskActive(e.target.checked)}
//                             className="h-4 w-4"
//                           />
//                           Active Task
//                         </label>
//                       </div>

//                       <div
//                         className="flex flex-col-reverse gap-2 border-t pt-4 sm:flex-row sm:justify-end"
//                         style={{ borderColor: 'var(--cat-border)' }}
//                       >
//                         <button
//                           type="button"
//                           onClick={() => {
//                             setIsTaskFormOpen(false)
//                             setTaskEditor(null)
//                             setTaskName('')
//                             setTaskDescription('')
//                             setTaskActive(true)
//                             setTaskDisplayOrder(categoryTasks.length)
//                             setTaskError(null)
//                           }}
//                           disabled={tasksLoading}
//                           className="cat-secondary-button"
//                         >
//                           Cancel
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => void saveTask()}
//                           disabled={tasksLoading || !taskName.trim()}
//                           className="cat-primary-button"
//                         >
//                           {tasksLoading ? 'Saving...' : taskEditor ? 'Update Task' : 'Create Task'}
//                         </button>
//                       </div>
//                     </div>
//                   )}

//                   {/* Existing tasks */}
//                   <div>
//                     <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
//                       <div>
//                         <h3 className="text-sm font-extrabold" style={{ color: 'var(--cat-text)' }}>
//                           Existing Tasks
//                         </h3>
//                         <p className="cat-muted mt-1 text-[11px]">
//                           {categoryTasks.length} task
//                           {categoryTasks.length === 1 ? '' : 's'} configured
//                         </p>
//                       </div>
//                       <button
//                         type="button"
//                         onClick={() => void refreshTasks()}
//                         disabled={tasksLoading}
//                         className="cat-secondary-button"
//                       >
//                         <RefreshCw
//                           className={`h-3.5 w-3.5 ${tasksLoading ? 'animate-spin' : ''}`}
//                         />
//                         Refresh
//                       </button>
//                     </div>

//                     {tasksLoading && categoryTasks.length === 0 ? (
//                       <div className="flex min-h-40 flex-col items-center justify-center">
//                         <RefreshCw className="mb-2 h-6 w-6 animate-spin text-primary" />
//                         <p className="cat-muted text-xs">Loading tasks...</p>
//                       </div>
//                     ) : categoryTasks.length === 0 ? (
//                       <div className="cat-soft-panel flex min-h-40 flex-col items-center justify-center p-6 text-center">
//                         <div className="cat-icon mb-3 h-12 w-12">
//                           <Layers className="h-5 w-5" />
//                         </div>
//                         <p className="text-sm font-bold" style={{ color: 'var(--cat-text)' }}>
//                           No tasks found
//                         </p>
//                         <p className="cat-muted mt-1 text-xs">
//                           Add your first task to this category.
//                         </p>
//                         {!isTaskFormOpen && (
//                           <button
//                             type="button"
//                             onClick={() => openTaskEditor()}
//                             className="cat-primary-button mt-4"
//                           >
//                             <Plus className="h-4 w-4" />
//                             Add Task
//                           </button>
//                         )}
//                       </div>
//                     ) : (
//                       <div className="space-y-3">
//                         {categoryTasks.map((task) => (
//                           <article
//                             key={task.id}
//                             className="cat-card flex min-w-0 flex-col gap-3 p-4 sm:flex-row sm:items-center"
//                           >
//                             <div className="cat-icon h-12 w-12">
//                               <ImageIcon className="h-5 w-5" />
//                             </div>

//                             <div className="min-w-0 flex-1">
//                               <div className="flex flex-wrap items-center gap-2">
//                                 <h4
//                                   className="text-sm font-extrabold"
//                                   style={{ color: 'var(--cat-text)' }}
//                                 >
//                                   {task.name}
//                                 </h4>
//                                 <span
//                                   className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
//                                     task.active ? 'cat-status-active' : 'cat-status-inactive'
//                                   }`}
//                                 >
//                                   {task.active ? 'Active' : 'Inactive'}
//                                 </span>
//                               </div>
//                               <p className="cat-muted mt-1 break-words text-xs leading-5">
//                                 {task.description || 'No description provided.'}
//                               </p>
//                               <p className="cat-muted mt-1 text-[10px]">
//                                 Display order: {task.displayOrder ?? 0}
//                               </p>
//                             </div>

//                             <div className="flex flex-wrap items-center gap-2 sm:justify-end">
//                               <label
//                                 className={`cat-secondary-button cursor-pointer ${
//                                   taskImageBusyId !== null ? 'pointer-events-none opacity-50' : ''
//                                 }`}
//                               >
//                                 <Upload className="h-3.5 w-3.5" />
//                                 {taskImageBusyId === String(task.id)
//                                   ? 'Working...'
//                                   : 'Upload Image'}
//                                 <input
//                                   type="file"
//                                   accept="image/png,image/jpeg"
//                                   className="hidden"
//                                   disabled={taskImageBusyId !== null}
//                                   onChange={(e) => {
//                                     const file = e.target.files?.[0]
//                                     if (file) {
//                                       void handleTaskImage(task, file)
//                                     }
//                                     e.target.value = ''
//                                   }}
//                                 />
//                               </label>

//                               <button
//                                 type="button"
//                                 onClick={() => void handleTaskImageRemove(task)}
//                                 disabled={taskImageBusyId !== null}
//                                 className="cat-secondary-button text-red-600"
//                               >
//                                 <Trash2 className="h-3.5 w-3.5" />
//                                 Remove Image
//                               </button>

//                               <button
//                                 type="button"
//                                 onClick={() => openTaskEditor(task)}
//                                 className="cat-action"
//                                 title="Edit task"
//                                 aria-label={`Edit ${task.name}`}
//                               >
//                                 <Edit2 className="h-4 w-4" />
//                               </button>
//                             </div>
//                           </article>
//                         ))}
//                       </div>
//                     )}
//                   </div>
//                 </div>

//                 <div className="cat-modal-footer justify-end">
//                   <button
//                     type="button"
//                     onClick={closeTasksModal}
//                     className="cat-secondary-button min-w-24"
//                   >
//                     Close
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>,
//           document.body,
//         )}
//     </section>
//   )
// }

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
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

import type {
  CategoryStatusFilter,
  CategoryTask,
  ServiceCategory,
} from '../../types/category.types'

import { ROUTE_PATHS } from '../../routes/routePaths'
import { API_BASE_URL } from '../../api/apiBaseUrl'
import { ENDPOINTS } from '../../api/endpoints'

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

const MAX_IMAGE_SIZE = 5 * 1024 * 1024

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

function getCategoryImageUrl(id: string, imageKey?: string) {
  const base = API_BASE_URL.replace(/\/+$/, '')
  const url = `${base}${ENDPOINTS.categories.publicImage(id)}`
  return imageKey ? `${url}?v=${encodeURIComponent(imageKey)}` : url
}

function getTaskImageUrl(id: string, imageKey?: string) {
  const base = API_BASE_URL.replace(/\/+$/, '')
  const url = `${base}${ENDPOINTS.categories.publicTaskImage(id)}`
  return imageKey ? `${url}?v=${encodeURIComponent(imageKey)}` : url
}

function CatalogMediaImage({
  src,
  alt,
  fallback,
  loading = 'lazy',
}: {
  src: string
  alt: string
  fallback: React.ReactNode
  loading?: 'lazy' | 'eager'
}) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading')

  useEffect(() => {
    setStatus('loading')
  }, [src])

  if (status === 'error') {
    return <>{fallback}</>
  }

  return (
    <div className="relative h-full w-full">
      {status === 'loading' && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-slate-200/70 dark:bg-slate-700/60"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        className={`h-full w-full object-cover transition-opacity duration-200 ${
          status === 'loaded' ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
}

function validateImage(file: File): string | null {
  if (!['image/png', 'image/jpeg'].includes(file.type)) {
    return 'Please select a PNG or JPEG image.'
  }

  if (file.size > MAX_IMAGE_SIZE) {
    return 'Image size must not exceed 5 MB.'
  }

  if (file.size === 0) {
    return 'The selected image is empty.'
  }

  return null
}

function formatCurrency(value: number) {
  return `₹${Number.isFinite(value) ? value.toLocaleString('en-IN') : '0'}`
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

  // Category modal
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [deletingCategoryId, setDeletingCategoryId] = useState<string | null>(null)
  const [statusBusyId, setStatusBusyId] = useState<string | null>(null)
  const [editingCategory, setEditingCategory] = useState<ServiceCategory | null>(null)
  const [formDisplayOrder, setFormDisplayOrder] = useState(0)
  const [formImage, setFormImage] = useState<File | null>(null)
  const [categoryImageBusy, setCategoryImageBusy] = useState(false)

  // Task management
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
  const taskRequestRef = useRef(0)

  // Category form
  const [formName, setFormName] = useState('')
  const [formNameError, setFormNameError] = useState('')
  const [formError, setFormError] = useState<string | null>(null)
  const [formDesc, setFormDesc] = useState('')
  const [formRate, setFormRate] = useState(350)
  const [formMinHours, setFormMinHours] = useState(1)
  const [formCommission, setFormCommission] = useState<number | ''>('')
  const [formActive, setFormActive] = useState(true)
  const [acceptPolicies, setAcceptPolicies] = useState(false)

  const loadData = useCallback(async (showLoader = true) => {
    if (showLoader) setLoading(true)
    setError(null)

    try {
      const data = await fetchCategories()
      setCategories(data)
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'Failed to load categories.'))
    } finally {
      if (showLoader) setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadData()
  }, [loadData])

  // Keep the background page from scrolling while either modal is open.
  useEffect(() => {
    const modalOpen = isModalOpen || Boolean(tasksModalCategory)
    if (!modalOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return

      if (isTaskFormOpen) {
        setIsTaskFormOpen(false)
        setTaskEditor(null)
        setTaskError(null)
      } else if (tasksModalCategory) {
        closeTasksModal()
      } else if (isModalOpen && !isSubmitting) {
        closeCategoryModal()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isModalOpen, isSubmitting, tasksModalCategory, isTaskFormOpen])

  const filteredCategories = useMemo(() => {
    const searchText = search.toLowerCase().trim()

    return categories
      .filter((cat) => {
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
        if (sortBy === 'rate-desc') return b.baseHourlyRate - a.baseHourlyRate
        if (sortBy === 'rate-asc') return a.baseHourlyRate - b.baseHourlyRate
        if (sortBy === 'commission') return b.commissionPercent - a.commissionPercent
        return 0
      })
  }, [categories, search, statusFilter, sortBy])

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

  const calcHelperRate = (rate: number, commission: number | '') => {
    if (commission === '' || !Number.isFinite(rate)) return 0
    return Math.round(rate * (1 - commission / 100))
  }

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
    setFormDisplayOrder(categories.length)
    setFormImage(null)
    setAcceptPolicies(false)
    setNotice(null)
    setIsModalOpen(true)
  }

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

  const toggleStatus = async (id: string) => {
    if (statusBusyId) return

    const target = categories.find((category) => category.id === id)
    if (!target) return

    const nextStatus = !target.active
    setStatusBusyId(id)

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
    } finally {
      setStatusBusyId(null)
    }
  }

  const handleCategoryImageRemove = async () => {
    if (!editingCategory || categoryImageBusy || isSubmitting) return

    const category = editingCategory
    setCategoryImageBusy(true)

    try {
      await deleteCategoryImage(category.id)

      setCategories((prev) =>
        prev.map((item) =>
          item.id === category.id
            ? { ...item, imageObjectKey: undefined, imageMediaType: undefined }
            : item,
        ),
      )

      setEditingCategory((prev) =>
        prev ? { ...prev, imageObjectKey: undefined, imageMediaType: undefined } : null,
      )

      setNotice(`Image removed from "${category.name}".`)
    } catch (err: unknown) {
      setFormError(getApiErrorMessage(err, 'Could not remove category image.'))
    } finally {
      setCategoryImageBusy(false)
    }
  }

  const openTasksModal = async (category: ServiceCategory) => {
    const requestId = ++taskRequestRef.current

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

      if (taskRequestRef.current === requestId) {
        setCategoryTasks(tasks)
      }
    } catch (err: unknown) {
      if (taskRequestRef.current === requestId) {
        setTaskError(getApiErrorMessage(err, 'Could not load category tasks.'))
      }
    } finally {
      if (taskRequestRef.current === requestId) {
        setTasksLoading(false)
      }
    }
  }

  const refreshTasks = async () => {
    const category = tasksModalCategory
    if (!category || tasksLoading) return

    const requestId = ++taskRequestRef.current
    setTasksLoading(true)
    setTaskError(null)

    try {
      const tasks = await fetchCategoryTasks(category.id)

      if (taskRequestRef.current === requestId) {
        setCategoryTasks(tasks)
      }
    } catch (err: unknown) {
      if (taskRequestRef.current === requestId) {
        setTaskError(getApiErrorMessage(err, 'Could not refresh category tasks.'))
      }
    } finally {
      if (taskRequestRef.current === requestId) {
        setTasksLoading(false)
      }
    }
  }

  const openTaskEditor = (task?: CategoryTask) => {
    setTaskEditor(task ?? null)
    setTaskName(task?.name ?? '')
    setTaskDescription(task?.description ?? '')
    setTaskActive(task?.active ?? true)
    setTaskDisplayOrder(task?.displayOrder ?? categoryTasks.length)
    setTaskError(null)
    setIsTaskFormOpen(true)
  }

  const closeTasksModal = () => {
    taskRequestRef.current += 1
    setTasksModalCategory(null)
    setCategoryTasks([])
    setTaskEditor(null)
    setTaskName('')
    setTaskDescription('')
    setTaskActive(true)
    setTaskDisplayOrder(0)
    setIsTaskFormOpen(false)
    setTasksLoading(false)
    setTaskImageBusyId(null)
    setTaskError(null)
  }

  const saveTask = async () => {
    const category = tasksModalCategory
    if (!category || tasksLoading) return

    if (!taskName.trim()) {
      setTaskError('Task name is required.')
      return
    }

    const requestId = ++taskRequestRef.current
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
        await updateCategoryTask(category.id, taskEditor.id, payload)
      } else {
        await createCategoryTask(category.id, payload)
      }

      const tasks = await fetchCategoryTasks(category.id)

      if (taskRequestRef.current !== requestId) return

      setCategoryTasks(tasks)
      setTaskEditor(null)
      setTaskName('')
      setTaskDescription('')
      setTaskActive(true)
      setTaskDisplayOrder(tasks.length)
      setIsTaskFormOpen(false)
      setNotice(`Task saved for "${category.name}".`)
    } catch (err: unknown) {
      if (taskRequestRef.current === requestId) {
        setTaskError(getApiErrorMessage(err, 'Could not save task.'))
      }
    } finally {
      if (taskRequestRef.current === requestId) {
        setTasksLoading(false)
      }
    }
  }

  const handleTaskImage = async (task: CategoryTask, file: File) => {
    const category = tasksModalCategory
    if (!category || taskImageBusyId) return

    const validationError = validateImage(file)
    if (validationError) {
      setTaskError(validationError)
      return
    }

    const requestId = taskRequestRef.current
    setTaskImageBusyId(String(task.id))
    setTaskError(null)

    try {
      await uploadTaskImage(category.id, task.id, file)
      const tasks = await fetchCategoryTasks(category.id)

      if (taskRequestRef.current !== requestId) return

      setCategoryTasks(tasks)
      setNotice(`Image uploaded for "${task.name}".`)
    } catch (err: unknown) {
      if (taskRequestRef.current === requestId) {
        setTaskError(getApiErrorMessage(err, 'Could not upload task image.'))
      }
    } finally {
      setTaskImageBusyId(null)
    }
  }

  const handleTaskImageRemove = async (task: CategoryTask) => {
    const category = tasksModalCategory
    if (!category || taskImageBusyId) return

    if (!task.imageObjectKey) {
      setTaskError(`No image is available to remove for "${task.name}".`)
      return
    }

    const confirmed = window.confirm(`Remove the image for "${task.name}"?`)
    if (!confirmed) return

    const requestId = taskRequestRef.current
    setTaskImageBusyId(String(task.id))
    setTaskError(null)

    try {
      await deleteTaskImage(category.id, task.id)
      const tasks = await fetchCategoryTasks(category.id)

      if (taskRequestRef.current !== requestId) return

      setCategoryTasks(tasks)
      setNotice(`Image removed from "${task.name}".`)
    } catch (err: unknown) {
      if (taskRequestRef.current === requestId) {
        setTaskError(getApiErrorMessage(err, 'Could not remove task image.'))
      }
    } finally {
      setTaskImageBusyId(null)
    }
  }

  const handleDeleteCategory = async (category: ServiceCategory) => {
    if (deletingCategoryId) return

    const confirmed = window.confirm(
      `Permanently delete "${category.name}"? This action cannot be undone.`,
    )

    if (!confirmed) return

    setDeletingCategoryId(category.id)
    setError(null)

    try {
      await deleteCategory(category.id)

      setCategories((prev) => prev.filter((item) => item.id !== category.id))
      setNotice(`Category "${category.name}" deleted successfully.`)
    } catch (err: unknown) {
      const message = getApiErrorMessage(err, 'Could not delete category.')
      setError(`Could not delete "${category.name}": ${message}`)
    } finally {
      setDeletingCategoryId(null)
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (isSubmitting) return

    const trimmedName = formName.trim()

    if (!acceptPolicies) {
      setFormError('Please accept the Terms & Conditions and Privacy Policy before continuing.')
      return
    }

    if (!trimmedName) {
      setFormNameError('Category name is required.')
      setFormError(null)
      return
    }

    setFormNameError('')

    if (trimmedName.length > 100) {
      setFormNameError('Category name cannot exceed 100 characters.')
      return
    }

    // Permit common category-name characters such as &, apostrophes and hyphens.
    if (!/^[\p{L}\p{M}\p{N}][\p{L}\p{M}\p{N}\s&'’().-]*$/u.test(trimmedName)) {
      setFormNameError('Please enter a valid category name.')
      return
    }

    if (
      formCommission === '' ||
      !Number.isFinite(formCommission) ||
      formCommission < 0 ||
      formCommission > 100
    ) {
      setFormError('Commission is required and must be between 0 and 100.')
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
      !Number.isFinite(formRate) ||
      formRate <= 0 ||
      !Number.isFinite(formMinHours) ||
      formMinHours <= 0
    ) {
      setFormError('Please enter a valid base rate and minimum hours.')
      return
    }

    if (formImage) {
      const imageError = validateImage(formImage)
      if (imageError) {
        setFormError(imageError)
        return
      }
    }

    setIsSubmitting(true)
    setNotice(null)
    setFormError(null)

    try {
      if (editingCategory) {
        const categoryId = editingCategory.id

        // Save category details first. Pricing is published separately by the API.
        await updateCategory(categoryId, {
          name: trimmedName,
          description: formDesc.trim(),
          active: formActive,
          displayOrder: formDisplayOrder,
        })

        let partialFailure: string | null = null

        if (formImage) {
          try {
            await uploadCategoryImage(categoryId, formImage)
          } catch (imageError: unknown) {
            partialFailure = `Category details were saved, but the image upload failed: ${getApiErrorMessage(imageError, 'Image upload failed.')}`
          }
        }

        const pricingChanged =
          editingCategory.baseHourlyRate !== Number(formRate) ||
          editingCategory.minimumHours !== Number(formMinHours) ||
          editingCategory.commissionPercent !== Number(formCommission)

        if (pricingChanged) {
          try {
            await publishCategoryRate(categoryId, {
              hourlyRate: Number(formRate),
              minimumHours: Number(formMinHours),
              commissionPercent: Number(formCommission),
            })
          } catch (rateError: unknown) {
            const rateMessage = getApiErrorMessage(rateError, 'Pricing could not be published.')
            partialFailure = partialFailure
              ? `${partialFailure} Pricing also failed: ${rateMessage}`
              : `Category details were saved, but pricing could not be published: ${rateMessage}`
          }
        }

        await loadData(false)

        setNotice(partialFailure || `Category "${trimmedName}" updated successfully.`)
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

        let partialFailure: string | null = null

        if (formImage) {
          try {
            await uploadCategoryImage(created.id, formImage)
          } catch (imageError: unknown) {
            partialFailure = `Category was created, but its image upload failed: ${getApiErrorMessage(imageError, 'Image upload failed.')}`
          }
        }

        if (created.ratePublishError) {
          partialFailure = partialFailure
            ? `${partialFailure} Pricing was also not saved: ${created.ratePublishError}`
            : `Category created, but its pricing was not saved: ${created.ratePublishError}. Edit the category to set the rate.`
        }

        await loadData(false)

        setNotice(partialFailure || `Category "${trimmedName}" created successfully.`)
      }

      setIsModalOpen(false)
      setAcceptPolicies(false)
      setFormImage(null)
    } catch (err: unknown) {
      const message = getApiErrorMessage(err, 'Could not save category.')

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

  const closeCategoryModal = () => {
    if (isSubmitting || categoryImageBusy) return

    setIsModalOpen(false)
    setAcceptPolicies(false)
    setFormError(null)
    setFormNameError('')
    setFormImage(null)
  }

  return (
    <section className="categories-page space-y-6">
      <style>{`
        .categories-page {
          --cat-bg: #FAF7FA;
          --cat-card: #FFFFFF;
          --cat-text: #29232B;
          --cat-muted: #79717B;
          --cat-primary: var(--primary-color, #D9468F);
          --cat-primary-hover: color-mix(in srgb, var(--cat-primary) 82%, #000000);
          --cat-primary-soft: color-mix(in srgb, var(--cat-primary) 10%, #FFFFFF);
          --cat-ember: #C68A26;
          --cat-ember-soft: #FFF5E3;
          --cat-border: #EDE5EC;
          position: relative;
          isolation: isolate;
          display: flow-root;
          width: 100%;
          min-width: 0;
          min-height: 100%;
          height: auto;
          overflow: visible;
          padding: 8px;
          border-radius: 20px;
          color: var(--cat-text);
          background:
            radial-gradient(circle at 5% 3%, color-mix(in srgb, var(--cat-primary) 10%, transparent), transparent 30rem),
            radial-gradient(circle at 95% 12%, rgba(217,154,36,.075), transparent 25rem),
            var(--cat-bg);
          animation: cat-page-enter .45s ease both;
        }

        .dark .categories-page {
          --cat-bg: #17151C;
          --cat-card: #211E27;
          --cat-text: #F5EFF5;
          --cat-muted: #B8ADB9;
          --cat-primary-soft: color-mix(in srgb, var(--cat-primary) 17%, #211E27);
          --cat-ember: #F0C477;
          --cat-ember-soft: #392E20;
          --cat-border: #39313D;
        }

        @keyframes cat-page-enter {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes cat-modal-enter {
          from { opacity: 0; transform: translateY(10px) scale(.985); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .categories-page::before,
        .categories-page::after {
          position: absolute;
          z-index: -1;
          content: '';
          pointer-events: none;
          border-radius: 50%;
          filter: blur(2px);
          opacity: .55;
        }

        .categories-page::before {
          top: 5%;
          right: -90px;
          width: 250px;
          height: 250px;
          background: radial-gradient(circle, color-mix(in srgb, var(--cat-primary) 13%, transparent), transparent 70%);
        }

        .categories-page::after {
          bottom: 5%;
          left: -110px;
          width: 280px;
          height: 280px;
          background: radial-gradient(circle, rgba(217,154,36,.09), transparent 70%);
        }

        .categories-page .cat-surface,
        .categories-page .cat-card {
          background: var(--cat-card);
          border: 1px solid var(--cat-border);
          border-radius: 18px;
          box-shadow: 0 4px 18px rgba(37,36,58,.035);
        }

        .categories-page .cat-card {
          position: relative;
          min-width: 0;
          overflow: hidden;
          transition: border-color .22s ease, transform .22s ease, box-shadow .22s ease;
        }

        .categories-page .cat-card:hover {
          border-color: var(--cat-primary);
          transform: translateY(-3px);
          box-shadow: 0 12px 26px color-mix(in srgb, var(--cat-primary) 12%, transparent);
        }

        .categories-page .cat-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          border-radius: 13px;
          background: var(--cat-primary-soft);
          color: var(--cat-primary);
        }

        .categories-page .cat-icon-ember {
          background: var(--cat-ember-soft);
          color: var(--cat-ember);
        }

        .categories-page .cat-primary-button,
        .categories-page .cat-secondary-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 40px;
          padding: 9px 15px;
          border-radius: 11px;
          font-size: 12px;
          font-weight: 750;
          cursor: pointer;
          transition: transform .2s ease, box-shadow .2s ease, background .2s ease;
        }

        .categories-page .cat-primary-button {
          border: 1px solid var(--cat-primary);
          background: var(--cat-primary);
          color: #FFFFFF;
          box-shadow: 0 4px 12px color-mix(in srgb, var(--cat-primary) 20%, transparent);
        }

        .categories-page .cat-primary-button:hover:not(:disabled) {
          background: var(--cat-primary-hover);
          transform: translateY(-1px);
          box-shadow: 0 7px 17px color-mix(in srgb, var(--cat-primary) 27%, transparent);
        }

        .categories-page .cat-secondary-button {
          border: 1px solid var(--cat-border);
          background: var(--cat-card);
          color: var(--cat-text);
        }

        .categories-page .cat-secondary-button:hover:not(:disabled) {
          border-color: var(--cat-primary);
          background: var(--cat-primary-soft);
          color: var(--cat-primary);
          transform: translateY(-1px);
        }

        .categories-page .cat-input {
          display: block;
          width: 100%;
          min-height: 41px;
          padding: 9px 12px;
          border: 1px solid var(--cat-border);
          border-radius: 11px;
          outline: none;
          background: var(--cat-card);
          color: var(--cat-text);
          font-size: 13px;
          transition: border-color .2s ease, box-shadow .2s ease;
        }

        .categories-page .cat-input:focus {
          border-color: var(--cat-primary);
          box-shadow: 0 0 0 3px color-mix(in srgb, var(--cat-primary) 17%, transparent);
        }

        .categories-page .cat-input::placeholder {
          color: var(--cat-muted);
          opacity: .8;
        }

        .categories-page .cat-input option {
          background: var(--cat-card);
          color: var(--cat-text);
        }

        .categories-page .cat-search-wrap {
          position: relative;
          width: 100%;
          min-width: 0;
        }

        .categories-page .cat-search-input {
          padding-left: 46px !important;
          padding-right: 14px !important;
        }

        .categories-page .cat-search-icon {
          position: absolute;
          z-index: 2;
          top: 50%;
          left: 15px;
          width: 17px;
          height: 17px;
          color: var(--cat-muted);
          pointer-events: none;
          transform: translateY(-50%);
        }

        .categories-page .cat-label {
          display: block;
          margin-bottom: 7px;
          color: var(--cat-text);
          font-size: 12px;
          font-weight: 750;
        }

        .categories-page .cat-muted { color: var(--cat-muted); }
        .categories-page .cat-heading {
          color: var(--cat-text);
          font-weight: 850;
          letter-spacing: -.65px;
        }

        .categories-page .cat-primary-text { color: var(--cat-primary) !important; }
        .categories-page .cat-ember-text { color: var(--cat-ember) !important; }

        .categories-page .cat-metric {
          min-width: 0;
          min-height: 128px;
          padding: 18px;
          transition: transform .2s ease, border-color .2s ease, box-shadow .2s ease;
        }

        .categories-page .cat-metric:hover {
          transform: translateY(-2px);
          border-color: var(--cat-primary);
          box-shadow: 0 9px 22px color-mix(in srgb, var(--cat-primary) 10%, transparent);
        }

        .categories-page .cat-metric-value {
          color: var(--cat-text);
          font-size: clamp(23px, 2.5vw, 29px);
          font-weight: 850;
          letter-spacing: -.8px;
          line-height: 1.2;
        }

        .categories-page .cat-metric-label {
          color: var(--cat-muted);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .75px;
          text-transform: uppercase;
        }

        .categories-page .cat-notice {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 12px 15px;
          border: 1px solid color-mix(in srgb, var(--cat-primary) 25%, transparent);
          border-radius: 12px;
          background: var(--cat-primary-soft);
          color: var(--cat-primary);
          font-size: 13px;
          animation: cat-page-enter .25s ease both;
        }

        .categories-page .cat-action {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 35px;
          height: 35px;
          border: 1px solid transparent;
          border-radius: 9px;
          color: var(--cat-primary);
          transition: background .18s ease, border-color .18s ease, transform .18s ease;
        }

        .categories-page .cat-action:hover {
          border-color: var(--cat-border);
          background: var(--cat-primary-soft);
          transform: translateY(-1px);
        }

        .categories-page .cat-action-danger { color: #D64545; }
        .categories-page .cat-action-danger:hover {
          border-color: #F3CACA;
          background: #FDECEC;
        }

        .dark .categories-page .cat-action-danger:hover {
          border-color: #6C3434;
          background: #432323;
          color: #FF8585;
        }

        .categories-page .cat-table-wrap {
          width: 100%;
          max-width: 100%;
          overflow-x: auto;
          overflow-y: visible;
          border: 1px solid var(--cat-border);
          border-radius: 17px;
          background: var(--cat-card);
          -webkit-overflow-scrolling: touch;
        }

        .categories-page .cat-table {
          width: 100%;
          min-width: 850px;
          border-collapse: collapse;
          text-align: left;
          color: var(--cat-text);
          font-size: 13px;
        }

        .categories-page .cat-table thead {
          background: var(--cat-primary-soft);
          color: var(--cat-text);
        }

        .categories-page .cat-table th {
          padding: 14px 16px;
          font-size: 10px;
          font-weight: 850;
          letter-spacing: .65px;
          text-transform: uppercase;
          white-space: nowrap;
        }

        .categories-page .cat-table td {
          padding: 14px 16px;
          border-top: 1px solid var(--cat-border);
          white-space: nowrap;
        }

        .categories-page .cat-table tbody tr:hover {
          background: var(--cat-primary-soft);
        }

        .categories-page .cat-status-active {
          border: 1px solid #B9E9D0;
          background: #E8F7EF;
          color: #168653;
        }

        .categories-page .cat-status-inactive {
          border: 1px solid var(--cat-border);
          background: var(--cat-bg);
          color: var(--cat-muted);
        }

        .dark .categories-page .cat-status-active {
          border-color: #285B46;
          background: #17392D;
          color: #68D6A0;
        }

        .categories-page .cat-error {
          border-color: #F3CACA;
          background: #FDECEC;
          color: #D64545;
        }

        .dark .categories-page .cat-error {
          border-color: #6C3434;
          background: #432323;
          color: #FF8585;
        }

        .categories-page .cat-soft-panel {
          border: 1px solid var(--cat-border);
          border-radius: 13px;
          background: var(--cat-bg);
        }

        .categories-page button:disabled {
          cursor: not-allowed;
          opacity: .55;
          transform: none !important;
          box-shadow: none !important;
        }

        .categories-page button:focus-visible,
        .categories-page a:focus-visible,
        .categories-page input:focus-visible,
        .categories-page select:focus-visible,
        .categories-page textarea:focus-visible {
          outline: 2px solid var(--cat-primary);
          outline-offset: 3px;
        }

        .categories-page input[type="checkbox"] {
          accent-color: var(--cat-primary);
        }

        .categories-page.cat-modal-portal {
          position: fixed !important;
          inset: 0 !important;
          z-index: 99999 !important;
          display: block !important;
          width: 100% !important;
          height: 100% !important;
          min-width: 0 !important;
          min-height: 0 !important;
          margin: 0 !important;
          padding: 0 !important;
          border: 0 !important;
          border-radius: 0 !important;
          background: transparent !important;
          box-shadow: none !important;
          animation: none !important;
          transform: none !important;
          isolation: auto !important;
          overflow: visible !important;
          pointer-events: none !important;
        }

        .categories-page.cat-modal-portal::before,
        .categories-page.cat-modal-portal::after {
          display: none !important;
        }

        .categories-page.cat-modal-portal.cat-task-modal-portal {
          z-index: 100000 !important;
        }

        .categories-page .cat-modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 99999;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          min-height: 100vh;
          min-height: 100dvh;
          padding: 20px;
          background: rgba(12, 10, 18, .68);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          overflow-x: hidden;
          overflow-y: auto;
          overscroll-behavior: contain;
          -webkit-overflow-scrolling: touch;
          pointer-events: auto;
        }

        .categories-page .cat-modal-overlay.cat-task-overlay {
          z-index: 100000;
        }

        .categories-page .cat-modal-panel {
          position: relative;
          display: flex;
          flex: 0 0 auto;
          flex-direction: column;
          width: min(100%, 720px);
          max-height: calc(100vh - 40px);
          max-height: calc(100dvh - 40px);
          min-height: 0;
          margin: auto;
          overflow: hidden;
          border: 1px solid var(--cat-border);
          border-radius: 18px;
          background: var(--cat-card);
          color: var(--cat-text);
          box-shadow: 0 25px 80px rgba(0,0,0,.35);
          animation: cat-modal-enter .22s ease-out both;
          pointer-events: auto;
        }

        .categories-page .cat-modal-panel.cat-task-panel {
          width: min(100%, 900px);
        }

        .categories-page .cat-modal-header {
          position: relative;
          z-index: 2;
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          min-height: 70px;
          padding: 15px 22px;
          border-bottom: 1px solid var(--cat-border);
          background: var(--cat-card);
        }

        .categories-page .cat-modal-body {
          flex: 1 1 auto;
          min-height: 0;
          overflow-x: hidden;
          overflow-y: auto;
          padding: 20px 22px;
          overscroll-behavior: contain;
          -webkit-overflow-scrolling: touch;
        }

        .categories-page .cat-modal-form {
          display: flex;
          flex: 1 1 auto;
          flex-direction: column;
          min-height: 0;
          overflow: hidden;
        }

        .categories-page .cat-modal-footer {
          position: relative;
          z-index: 2;
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: flex-end;
          gap: 10px;
          padding: 14px 22px;
          border-top: 1px solid var(--cat-border);
          background: var(--cat-card);
        }

        @media (max-width: 640px) {
          .categories-page {
            padding: 5px;
            border-radius: 14px;
          }

          .categories-page .cat-metric {
            min-height: 112px;
            padding: 13px;
          }

          .categories-page .cat-modal-overlay {
            align-items: center;
            padding: 10px;
          }

          .categories-page .cat-modal-panel,
          .categories-page .cat-modal-panel.cat-task-panel {
            width: 100%;
            max-height: calc(100vh - 20px);
            max-height: calc(100dvh - 20px);
            border-radius: 15px;
          }

          .categories-page .cat-modal-header {
            min-height: 60px;
            padding: 12px 15px;
          }

          .categories-page .cat-modal-body {
            padding: 15px;
          }

          .categories-page .cat-modal-footer {
            padding: 12px 15px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .categories-page,
          .categories-page *,
          .categories-page *::before,
          .categories-page *::after {
            animation: none !important;
            transition: none !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      {/* Page header */}
      <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <div className="cat-icon h-12 w-12">
            <Tag className="h-6 w-6" />
          </div>

          <div className="min-w-0">
            <h1 className="cat-heading text-2xl">Categories &amp; Pricing</h1>
            <p className="cat-muted mt-1 max-w-2xl text-xs leading-5 sm:text-sm">
              Manage service categories, hourly base pricing, platform commissions and tasks.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
          <button
            type="button"
            onClick={() => void loadData()}
            disabled={loading}
            className="cat-secondary-button flex-1 sm:flex-none"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>

          <button
            type="button"
            onClick={openAddModal}
            className="cat-primary-button flex-1 sm:flex-none"
          >
            <Plus size={16} />
            Add Category
          </button>
        </div>
      </header>

      {notice && (
        <div className="cat-notice">
          <div className="flex min-w-0 items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span className="break-words">{notice}</span>
          </div>

          <button
            type="button"
            onClick={() => setNotice(null)}
            className="cat-action shrink-0"
            aria-label="Dismiss notification"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {error && (
        <div className="cat-error flex items-start gap-3 rounded-xl border p-4 text-sm">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span className="min-w-0 flex-1">{error}</span>
          <button
            type="button"
            onClick={() => void loadData()}
            className="shrink-0 font-semibold underline underline-offset-2"
          >
            Retry
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <div className="cat-surface cat-metric">
          <div className="flex items-center justify-between gap-2">
            <span className="cat-metric-label">Total Categories</span>
            <div className="cat-icon h-10 w-10">
              <Layers className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-baseline gap-2">
            <span className="cat-metric-value">{loading ? '—' : totalCategories}</span>
            <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
              {activeCategoriesCount} active
            </span>
          </div>
        </div>

        <div className="cat-surface cat-metric">
          <div className="flex items-center justify-between gap-2">
            <span className="cat-metric-label">Average Hourly Rate</span>
            <div className="cat-icon cat-icon-ember h-10 w-10">
              <DollarSign className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <span className="cat-metric-value">
              {loading ? '—' : formatCurrency(avgHourlyRate)}
            </span>
            <span className="cat-muted ml-1 text-[11px]">/ hour</span>
          </div>
        </div>

        <div className="cat-surface cat-metric">
          <div className="flex items-center justify-between gap-2">
            <span className="cat-metric-label">Average Commission</span>
            <div className="cat-icon cat-icon-ember h-10 w-10">
              <Percent className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <span className="cat-metric-value">{loading ? '—' : `${avgCommission}%`}</span>
            <span className="cat-muted ml-1 text-[11px]">platform fee</span>
          </div>
        </div>

        <div className="cat-surface cat-metric">
          <div className="flex items-center justify-between gap-2">
            <span className="cat-metric-label">Active Helpers</span>
            <div className="cat-icon h-10 w-10">
              <Users className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <span className="cat-metric-value">{loading ? '—' : totalHelpers}</span>
            <span className="cat-muted ml-1 text-[11px]">across services</span>
          </div>
        </div>
      </div>

      {/* Search and filters */}
      <div className="cat-surface flex flex-col gap-3 p-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="cat-search-wrap xl:max-w-sm">
          <Search className="cat-search-icon" aria-hidden="true" />
          <input
            type="text"
            placeholder="Search categories..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="cat-input cat-search-input"
            aria-label="Search categories"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="flex rounded-xl border p-1"
            style={{ borderColor: 'var(--cat-border)', background: 'var(--cat-bg)' }}
          >
            {(['ALL', 'ACTIVE', 'INACTIVE'] as CategoryStatusFilter[]).map((tab) => (
              <button
                type="button"
                key={tab}
                onClick={() => setStatusFilter(tab)}
                className={`rounded-lg px-3 py-2 text-[11px] font-bold transition ${
                  statusFilter === tab
                    ? 'bg-primary-soft text-primary shadow-sm'
                    : 'cat-muted hover:text-primary'
                }`}
              >
                {tab === 'ALL' ? 'All' : tab === 'ACTIVE' ? 'Active' : 'Inactive'}
              </button>
            ))}
          </div>

          <div className="relative">
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as typeof sortBy)}
              className="cat-input min-w-[145px] appearance-none pr-9"
              aria-label="Sort categories"
            >
              <option value="name">Sort by Name</option>
              <option value="rate-desc">Highest Rate</option>
              <option value="rate-asc">Lowest Rate</option>
              <option value="commission">Commission</option>
            </select>
            <ArrowUpDown className="cat-muted pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2" />
          </div>

          <div
            className="flex rounded-xl border p-1"
            style={{ borderColor: 'var(--cat-border)', background: 'var(--cat-bg)' }}
          >
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`cat-action ${
                viewMode === 'grid' ? 'bg-primary-soft text-primary' : 'cat-muted'
              }`}
              title="Grid view"
              aria-label="Grid view"
              aria-pressed={viewMode === 'grid'}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`cat-action ${
                viewMode === 'table' ? 'bg-primary-soft text-primary' : 'cat-muted'
              }`}
              title="Table view"
              aria-label="Table view"
              aria-pressed={viewMode === 'table'}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Category content */}
      {loading ? (
        <div className="cat-surface flex min-h-64 flex-col items-center justify-center p-10 text-center">
          <RefreshCw className="mb-3 h-7 w-7 animate-spin text-primary" />
          <p className="text-sm font-semibold" style={{ color: 'var(--cat-text)' }}>
            Loading categories and pricing...
          </p>
          <p className="cat-muted mt-1 text-xs">Please wait while we retrieve the latest data.</p>
        </div>
      ) : filteredCategories.length === 0 ? (
        <div className="cat-surface flex min-h-64 flex-col items-center justify-center p-8 text-center">
          <div className="cat-icon mb-3 h-14 w-14">
            <Tag className="h-6 w-6" />
          </div>
          <h3 className="text-base font-bold" style={{ color: 'var(--cat-text)' }}>
            No categories found
          </h3>
          <p className="cat-muted mt-1 max-w-sm text-xs leading-5">
            {search || statusFilter !== 'ALL'
              ? 'Try clearing or updating your search and filters.'
              : 'Get started by creating your first service category.'}
          </p>
          {!search && statusFilter === 'ALL' && (
            <button type="button" onClick={openAddModal} className="cat-primary-button mt-4">
              <Plus className="h-4 w-4" />
              Add Category
            </button>
          )}
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {filteredCategories.map((cat) => {
            const IconComp = getIconComponent(cat.iconName)
            const helperRate = calcHelperRate(cat.baseHourlyRate, cat.commissionPercent)

            return (
              <article key={cat.id} className="cat-card flex min-w-0 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="cat-icon h-12 w-12 overflow-hidden">
                      {cat.imageObjectKey ? (
                        <CatalogMediaImage
                          src={getCategoryImageUrl(cat.id, cat.imageObjectKey)}
                          alt={`${cat.name} category`}
                          fallback={<IconComp className="h-5 w-5" />}
                        />
                      ) : (
                        <IconComp className="h-5 w-5" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3
                        className="truncate text-sm font-extrabold"
                        style={{ color: 'var(--cat-text)' }}
                      >
                        {cat.name}
                      </h3>
                      <p className="cat-muted mt-1 truncate text-[11px]">ID: #{cat.id}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => void toggleStatus(cat.id)}
                    disabled={statusBusyId !== null}
                    className={`shrink-0 rounded-full px-3 py-1 text-[10px] font-bold ${
                      cat.active ? 'cat-status-active' : 'cat-status-inactive'
                    }`}
                    aria-label={`Set ${cat.name} ${cat.active ? 'inactive' : 'active'}`}
                  >
                    {statusBusyId === cat.id ? 'Updating...' : cat.active ? 'Active' : 'Inactive'}
                  </button>
                </div>

                <p className="cat-muted mt-4 min-h-10 text-xs leading-5">
                  {cat.description || 'No description provided.'}
                </p>

                <div
                  className="mt-4 grid grid-cols-2 gap-2 rounded-xl p-3.5"
                  style={{ background: 'var(--cat-bg)' }}
                >
                  <div className="min-w-0">
                    <p className="cat-muted text-[10px] font-semibold uppercase tracking-wide">
                      Hourly Rate
                    </p>
                    <p className="mt-1 text-sm font-extrabold" style={{ color: 'var(--cat-text)' }}>
                      {formatCurrency(cat.baseHourlyRate)}
                      <span className="cat-muted text-[10px]">/hr</span>
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="cat-muted text-[10px] font-semibold uppercase tracking-wide">
                      Commission
                    </p>
                    <p className="cat-ember-text mt-1 text-sm font-extrabold">
                      {cat.commissionPercent}%
                    </p>
                  </div>

                  <div
                    className="min-w-0 border-t pt-2"
                    style={{ borderColor: 'var(--cat-border)' }}
                  >
                    <p className="cat-muted text-[10px] font-semibold uppercase tracking-wide">
                      Minimum Hours
                    </p>
                    <p className="mt-1 text-sm font-bold" style={{ color: 'var(--cat-text)' }}>
                      {cat.minimumHours} hr(s)
                    </p>
                  </div>

                  <div
                    className="min-w-0 border-t pt-2"
                    style={{ borderColor: 'var(--cat-border)' }}
                  >
                    <p className="cat-muted text-[10px] font-semibold uppercase tracking-wide">
                      Helper Payout
                    </p>
                    <p className="mt-1 text-sm font-extrabold text-emerald-700 dark:text-emerald-400">
                      {formatCurrency(helperRate)}/hr
                    </p>
                  </div>
                </div>

                <div
                  className="mt-auto flex items-center justify-between gap-2 border-t pt-4"
                  style={{ borderColor: 'var(--cat-border)' }}
                >
                  <span className="cat-muted min-w-0 truncate text-[11px]">
                    <Users className="mr-1 inline h-3.5 w-3.5" />
                    {cat.activeHelpersCount} Helpers
                  </span>

                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => void openTasksModal(cat)}
                      className="cat-action"
                      title="Manage tasks"
                      aria-label={`Manage tasks for ${cat.name}`}
                    >
                      <Layers className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditModal(cat)}
                      className="cat-action"
                      title="Edit category"
                      aria-label={`Edit ${cat.name}`}
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteCategory(cat)}
                      disabled={deletingCategoryId !== null}
                      className="cat-action cat-action-danger"
                      title="Delete category"
                      aria-label={`Delete ${cat.name}`}
                    >
                      {deletingCategoryId === cat.id ? (
                        <RefreshCw className="h-4 w-4 animate-spin" />
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        <div className="cat-table-wrap">
          <table className="cat-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Base Rate</th>
                <th>Min. Hours</th>
                <th>Commission</th>
                <th>Helper Payout</th>
                <th>Order</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCategories.map((cat) => {
                const helperRate = calcHelperRate(cat.baseHourlyRate, cat.commissionPercent)

                return (
                  <tr key={cat.id}>
                    <td>
                      <div className="font-bold" style={{ color: 'var(--cat-text)' }}>
                        {cat.name}
                      </div>
                      <div className="cat-muted mt-1 text-[10px]">#{cat.id}</div>
                    </td>
                    <td className="font-bold">{formatCurrency(cat.baseHourlyRate)}</td>
                    <td>{cat.minimumHours} hrs</td>
                    <td className="cat-ember-text font-bold">{cat.commissionPercent}%</td>
                    <td className="font-semibold text-emerald-700 dark:text-emerald-400">
                      {formatCurrency(helperRate)}
                    </td>
                    <td>{cat.displayOrder ?? 0}</td>
                    <td>
                      <button
                        type="button"
                        onClick={() => void toggleStatus(cat.id)}
                        disabled={statusBusyId !== null}
                        className={`rounded-full px-3 py-1 text-[10px] font-bold ${
                          cat.active ? 'cat-status-active' : 'cat-status-inactive'
                        }`}
                      >
                        {statusBusyId === cat.id
                          ? 'Updating...'
                          : cat.active
                            ? 'Active'
                            : 'Inactive'}
                      </button>
                    </td>
                    <td>
                      <div className="flex justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => void openTasksModal(cat)}
                          className="cat-action"
                          title="Manage tasks"
                          aria-label={`Manage tasks for ${cat.name}`}
                        >
                          <Layers className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditModal(cat)}
                          className="cat-action"
                          title="Edit category"
                          aria-label={`Edit ${cat.name}`}
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDeleteCategory(cat)}
                          disabled={deletingCategoryId !== null}
                          className="cat-action cat-action-danger"
                          title="Delete category"
                          aria-label={`Delete ${cat.name}`}
                        >
                          {deletingCategoryId === cat.id ? (
                            <RefreshCw className="h-4 w-4 animate-spin" />
                          ) : (
                            <Trash2 className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Add / Edit Category Modal */}
      {isModalOpen &&
        createPortal(
          <div className="categories-page cat-modal-portal cat-category-modal-portal">
            <div
              className="cat-modal-overlay"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) closeCategoryModal()
              }}
            >
              <div
                className="cat-modal-panel"
                role="dialog"
                aria-modal="true"
                aria-labelledby="category-modal-title"
              >
                <div className="cat-modal-header">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="cat-icon h-10 w-10">
                      <Tag className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h2
                        id="category-modal-title"
                        className="text-base font-extrabold"
                        style={{ color: 'var(--cat-text)' }}
                      >
                        {editingCategory ? 'Edit Category & Pricing' : 'Add New Category'}
                      </h2>
                      <p className="cat-muted mt-0.5 text-[11px]">
                        Configure service details and pricing information.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={closeCategoryModal}
                    disabled={isSubmitting}
                    className="cat-action"
                    aria-label="Close category modal"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="cat-modal-form">
                  <div className="cat-modal-body space-y-5">
                    <div>
                      <label htmlFor="category-name" className="cat-label">
                        Category Name *
                      </label>
                      <input
                        id="category-name"
                        type="text"
                        required
                        maxLength={100}
                        value={formName}
                        onChange={(event) => {
                          const value = event.target.value
                          setFormName(value)
                          setFormError(null)

                          if (value.trim().length > 100) {
                            setFormNameError('Category name cannot exceed 100 characters.')
                          } else if (
                            value.trim() &&
                            !/^[\p{L}\p{M}\p{N}][\p{L}\p{M}\p{N}\s&'’().-]*$/u.test(value.trim())
                          ) {
                            setFormNameError('Please enter a valid category name.')
                          } else {
                            setFormNameError('')
                          }
                        }}
                        placeholder="e.g. Electrician, Home & Cleaning"
                        className="cat-input"
                        aria-invalid={Boolean(formNameError)}
                      />
                      {formNameError && (
                        <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                          {formNameError}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="category-description" className="cat-label">
                        Description
                      </label>
                      <textarea
                        id="category-description"
                        rows={3}
                        value={formDesc}
                        onChange={(event) => {
                          setFormDesc(event.target.value)
                          setFormError(null)
                        }}
                        placeholder="Summary of service tasks and scope..."
                        className="cat-input resize-y"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="category-order" className="cat-label">
                          Display Order
                        </label>
                        <input
                          id="category-order"
                          type="number"
                          min={0}
                          step={1}
                          value={formDisplayOrder}
                          onChange={(event) =>
                            setFormDisplayOrder(Math.max(0, Number(event.target.value) || 0))
                          }
                          className="cat-input"
                        />
                      </div>
                      <div>
                        <label className="cat-label" htmlFor="category-image">
                          Category Image
                        </label>
                        <label className="cat-secondary-button w-full cursor-pointer">
                          <Upload className="h-4 w-4" />
                          <span className="max-w-[200px] truncate">
                            {formImage
                              ? formImage.name
                              : editingCategory
                                ? 'Replace image'
                                : 'Upload image'}
                          </span>
                          <input
                            id="category-image"
                            type="file"
                            accept="image/png,image/jpeg"
                            className="hidden"
                            onChange={(event) => {
                              const file = event.target.files?.[0] ?? null
                              event.target.value = ''

                              if (!file) return

                              const validationError = validateImage(file)
                              if (validationError) {
                                setFormError(validationError)
                                setFormImage(null)
                                return
                              }

                              setFormError(null)
                              setFormImage(file)
                            }}
                          />
                        </label>
                        <p className="cat-muted mt-1 text-[10px]">PNG or JPEG · Maximum 5 MB</p>
                      </div>
                    </div>

                    {editingCategory && (
                      <div className="cat-soft-panel flex flex-wrap items-center gap-3 p-3">
                        <div className="cat-icon h-14 w-14 overflow-hidden">
                          {editingCategory.imageObjectKey ? (
                            <CatalogMediaImage
                              src={getCategoryImageUrl(
                                editingCategory.id,
                                editingCategory.imageObjectKey,
                              )}
                              alt={`${editingCategory.name} category`}
                              loading="eager"
                              fallback={<ImageIcon className="h-5 w-5" />}
                            />
                          ) : (
                            <ImageIcon className="h-5 w-5" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold" style={{ color: 'var(--cat-text)' }}>
                            Current category image
                          </p>
                          <p className="cat-muted mt-1 text-[10px]">Catalog media image</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const category = editingCategory
                            if (!category || isSubmitting) return
                            setIsModalOpen(false)
                            void openTasksModal(category)
                          }}
                          disabled={isSubmitting}
                          className="cat-secondary-button"
                        >
                          <Layers className="h-3.5 w-3.5" />
                          Manage Tasks
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleCategoryImageRemove()}
                          disabled={
                            categoryImageBusy || isSubmitting || !editingCategory.imageObjectKey
                          }
                          className="cat-secondary-button text-red-600"
                        >
                          {categoryImageBusy ? 'Removing...' : 'Remove Image'}
                        </button>
                      </div>
                    )}

                    {/* Pricing configuration */}
                    <div className="cat-soft-panel p-4">
                      <div className="mb-3 flex items-center gap-2">
                        <div className="cat-icon h-8 w-8">
                          <DollarSign className="h-4 w-4" />
                        </div>
                        <h3 className="text-sm font-extrabold" style={{ color: 'var(--cat-text)' }}>
                          Pricing Configuration
                        </h3>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <div>
                          <label htmlFor="category-rate" className="cat-label">
                            Base Rate (₹/hr) *
                          </label>
                          <input
                            id="category-rate"
                            type="number"
                            min={1}
                            step="0.01"
                            required
                            value={formRate}
                            onChange={(event) => {
                              setFormRate(
                                event.target.value === '' ? 0 : Number(event.target.value),
                              )
                              setFormError(null)
                            }}
                            className="cat-input"
                          />
                        </div>
                        <div>
                          <label htmlFor="category-min-hours" className="cat-label">
                            Min Hours *
                          </label>
                          <input
                            id="category-min-hours"
                            type="number"
                            min={0.5}
                            step={0.5}
                            required
                            value={formMinHours}
                            onChange={(event) => {
                              setFormMinHours(
                                event.target.value === '' ? 0 : Number(event.target.value),
                              )
                              setFormError(null)
                            }}
                            className="cat-input"
                          />
                        </div>
                        <div>
                          <label htmlFor="category-commission" className="cat-label">
                            Commission % *
                          </label>
                          <input
                            id="category-commission"
                            type="number"
                            min={0}
                            max={100}
                            step={1}
                            required
                            value={formCommission}
                            onChange={(event) => {
                              const value = event.target.value
                              setFormCommission(value === '' ? '' : Number(value))
                              setFormError(null)
                            }}
                            className="cat-input"
                          />
                        </div>
                      </div>

                      <div
                        className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3"
                        style={{ borderColor: 'var(--cat-border)', background: 'var(--cat-card)' }}
                      >
                        <span className="cat-muted text-xs font-semibold">
                          Calculated Helper Payout
                        </span>
                        <span className="text-sm font-extrabold text-emerald-700 dark:text-emerald-400">
                          {formCommission === '' || formRate <= 0
                            ? '—'
                            : `${formatCurrency(calcHelperRate(formRate, formCommission))} / hr`}
                        </span>
                      </div>
                    </div>

                    <label
                      className="flex cursor-pointer items-center gap-2 text-xs font-semibold"
                      style={{ color: 'var(--cat-text)' }}
                    >
                      <input
                        type="checkbox"
                        checked={formActive}
                        onChange={(event) => {
                          setFormActive(event.target.checked)
                          setFormError(null)
                        }}
                        className="h-4 w-4 rounded"
                      />
                      Active — available for customer booking
                    </label>

                    {/* Existing policy acceptance requirement retained */}
                    <div className="cat-soft-panel p-3.5">
                      <div className="flex items-start gap-2.5">
                        <input
                          type="checkbox"
                          id="accept-policies"
                          checked={acceptPolicies}
                          onChange={(event) => {
                            setAcceptPolicies(event.target.checked)
                            setFormError(null)
                          }}
                          required
                          className="mt-0.5 h-4 w-4 shrink-0 rounded"
                        />
                        <div className="min-w-0 text-xs leading-5">
                          <p style={{ color: 'var(--cat-text)' }}>
                            <label htmlFor="accept-policies">I agree to the </label>
                            <Link
                              to={ROUTE_PATHS.termsAndConditions}
                              className="cat-primary-text font-bold underline underline-offset-2"
                            >
                              Terms &amp; Conditions
                            </Link>
                            {' and '}
                            <Link
                              to={ROUTE_PATHS.privacyPolicy}
                              className="cat-primary-text font-bold underline underline-offset-2"
                            >
                              Privacy Policy
                            </Link>
                            .
                          </p>
                          <p className="cat-muted mt-1 text-[10px]">
                            The official policy documents have not been published in this app yet.
                          </p>
                        </div>
                      </div>
                      {!acceptPolicies && (
                        <p className="cat-muted mt-2 pl-6 text-[10px]">
                          Please accept both policies before submitting the form.
                        </p>
                      )}
                    </div>

                    {formError && (
                      <div className="cat-error rounded-xl border p-3 text-xs">{formError}</div>
                    )}
                  </div>

                  <div className="cat-modal-footer flex-col-reverse sm:flex-row">
                    <button
                      type="button"
                      onClick={closeCategoryModal}
                      disabled={isSubmitting || categoryImageBusy}
                      className="cat-secondary-button w-full sm:w-auto"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting || categoryImageBusy || !acceptPolicies}
                      className="cat-primary-button w-full sm:w-auto"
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
          </div>,
          document.body,
        )}

      {/* Task Management Modal */}
      {tasksModalCategory &&
        createPortal(
          <div className="categories-page cat-modal-portal cat-task-modal-portal">
            <div
              className="cat-modal-overlay cat-task-overlay"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget && !tasksLoading && !taskImageBusyId) {
                  closeTasksModal()
                }
              }}
            >
              <div
                className="cat-modal-panel cat-task-panel"
                role="dialog"
                aria-modal="true"
                aria-labelledby="task-modal-title"
              >
                <div className="cat-modal-header">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="cat-icon h-10 w-10">
                      <Layers className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h2
                        id="task-modal-title"
                        className="text-base font-extrabold"
                        style={{ color: 'var(--cat-text)' }}
                      >
                        Task Management
                      </h2>
                      <p className="cat-muted mt-0.5 truncate text-[11px]">
                        Category: {tasksModalCategory.name}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={closeTasksModal}
                    disabled={tasksLoading || taskImageBusyId !== null}
                    className="cat-action"
                    aria-label="Close task management"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="cat-modal-body space-y-5">
                  {taskError && (
                    <div className="cat-error flex items-start justify-between gap-3 rounded-xl border p-3 text-xs">
                      <div className="flex min-w-0 items-start gap-2">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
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

                  {!isTaskFormOpen && (
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-extrabold" style={{ color: 'var(--cat-text)' }}>
                          Category Tasks
                        </h3>
                        <p className="cat-muted mt-1 text-[11px]">
                          Add and maintain the tasks available under this category.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => openTaskEditor()}
                        className="cat-primary-button"
                      >
                        <Plus className="h-4 w-4" />
                        Add Task
                      </button>
                    </div>
                  )}

                  {/* Task editor */}
                  {isTaskFormOpen && (
                    <div className="cat-soft-panel space-y-4 p-4">
                      <div className="flex items-center gap-2">
                        <div className="cat-icon h-8 w-8">
                          <Edit2 className="h-4 w-4" />
                        </div>
                        <h3 className="text-sm font-extrabold" style={{ color: 'var(--cat-text)' }}>
                          {taskEditor ? 'Edit Task' : 'Create New Task'}
                        </h3>
                      </div>

                      <div>
                        <label htmlFor="task-name" className="cat-label">
                          Task Name *
                        </label>
                        <input
                          id="task-name"
                          type="text"
                          value={taskName}
                          onChange={(event) => {
                            setTaskName(event.target.value)
                            setTaskError(null)
                          }}
                          placeholder="Enter task name"
                          maxLength={120}
                          className="cat-input"
                        />
                      </div>

                      <div>
                        <label htmlFor="task-description" className="cat-label">
                          Description
                        </label>
                        <textarea
                          id="task-description"
                          rows={3}
                          value={taskDescription}
                          onChange={(event) => setTaskDescription(event.target.value)}
                          placeholder="Describe this task..."
                          className="cat-input resize-y"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label htmlFor="task-order" className="cat-label">
                            Display Order
                          </label>
                          <input
                            id="task-order"
                            type="number"
                            min={0}
                            step={1}
                            value={taskDisplayOrder}
                            onChange={(event) =>
                              setTaskDisplayOrder(Math.max(0, Number(event.target.value) || 0))
                            }
                            className="cat-input"
                          />
                        </div>
                        <label
                          className="flex cursor-pointer items-center gap-2 self-center pt-2 text-xs font-semibold"
                          style={{ color: 'var(--cat-text)' }}
                        >
                          <input
                            type="checkbox"
                            checked={taskActive}
                            onChange={(event) => setTaskActive(event.target.checked)}
                            className="h-4 w-4"
                          />
                          Active Task
                        </label>
                      </div>

                      <div
                        className="flex flex-col-reverse gap-2 border-t pt-4 sm:flex-row sm:justify-end"
                        style={{ borderColor: 'var(--cat-border)' }}
                      >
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
                          className="cat-secondary-button"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => void saveTask()}
                          disabled={tasksLoading || !taskName.trim()}
                          className="cat-primary-button"
                        >
                          {tasksLoading ? 'Saving...' : taskEditor ? 'Update Task' : 'Create Task'}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Existing tasks */}
                  <div>
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-extrabold" style={{ color: 'var(--cat-text)' }}>
                          Existing Tasks
                        </h3>
                        <p className="cat-muted mt-1 text-[11px]">
                          {categoryTasks.length} task{categoryTasks.length === 1 ? '' : 's'}{' '}
                          configured
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void refreshTasks()}
                        disabled={tasksLoading}
                        className="cat-secondary-button"
                      >
                        <RefreshCw
                          className={`h-3.5 w-3.5 ${tasksLoading ? 'animate-spin' : ''}`}
                        />
                        Refresh
                      </button>
                    </div>

                    {tasksLoading && categoryTasks.length === 0 ? (
                      <div className="flex min-h-40 flex-col items-center justify-center">
                        <RefreshCw className="mb-2 h-6 w-6 animate-spin text-primary" />
                        <p className="cat-muted text-xs">Loading tasks...</p>
                      </div>
                    ) : categoryTasks.length === 0 ? (
                      <div className="cat-soft-panel flex min-h-40 flex-col items-center justify-center p-6 text-center">
                        <div className="cat-icon mb-3 h-12 w-12">
                          <Layers className="h-5 w-5" />
                        </div>
                        <p className="text-sm font-bold" style={{ color: 'var(--cat-text)' }}>
                          No tasks found
                        </p>
                        <p className="cat-muted mt-1 text-xs">
                          Add your first task to this category.
                        </p>
                        {!isTaskFormOpen && (
                          <button
                            type="button"
                            onClick={() => openTaskEditor()}
                            className="cat-primary-button mt-4"
                          >
                            <Plus className="h-4 w-4" />
                            Add Task
                          </button>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {categoryTasks.map((task) => (
                          <article
                            key={task.id}
                            className="cat-card flex min-w-0 flex-col gap-3 p-4 sm:flex-row sm:items-center"
                          >
                            <div className="cat-icon h-14 w-14 overflow-hidden">
                              {task.imageObjectKey ? (
                                <CatalogMediaImage
                                  src={getTaskImageUrl(task.id, task.imageObjectKey)}
                                  alt={`${task.name} task`}
                                  fallback={<ImageIcon className="h-5 w-5" />}
                                />
                              ) : (
                                <ImageIcon className="h-5 w-5" />
                              )}
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <h4
                                  className="text-sm font-extrabold"
                                  style={{ color: 'var(--cat-text)' }}
                                >
                                  {task.name}
                                </h4>
                                <span
                                  className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                                    task.active ? 'cat-status-active' : 'cat-status-inactive'
                                  }`}
                                >
                                  {task.active ? 'Active' : 'Inactive'}
                                </span>
                              </div>
                              <p className="cat-muted mt-1 break-words text-xs leading-5">
                                {task.description || 'No description provided.'}
                              </p>
                              <p className="cat-muted mt-1 text-[10px]">
                                Display order: {task.displayOrder ?? 0}
                              </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                              <label
                                className={`cat-secondary-button cursor-pointer ${
                                  taskImageBusyId !== null ? 'pointer-events-none opacity-50' : ''
                                }`}
                              >
                                <Upload className="h-3.5 w-3.5" />
                                {taskImageBusyId === String(task.id)
                                  ? 'Working...'
                                  : 'Upload Image'}
                                <input
                                  type="file"
                                  accept="image/png,image/jpeg"
                                  className="hidden"
                                  disabled={taskImageBusyId !== null}
                                  onChange={(event) => {
                                    const file = event.target.files?.[0]
                                    event.target.value = ''
                                    if (file) void handleTaskImage(task, file)
                                  }}
                                />
                              </label>

                              <button
                                type="button"
                                onClick={() => void handleTaskImageRemove(task)}
                                disabled={taskImageBusyId !== null || !task.imageObjectKey}
                                className="cat-secondary-button text-red-600"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                Remove Image
                              </button>

                              <button
                                type="button"
                                onClick={() => openTaskEditor(task)}
                                disabled={tasksLoading || taskImageBusyId !== null}
                                className="cat-action"
                                title="Edit task"
                                aria-label={`Edit ${task.name}`}
                              >
                                <Edit2 className="h-4 w-4" />
                              </button>
                            </div>
                          </article>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="cat-modal-footer justify-end">
                  <button
                    type="button"
                    onClick={closeTasksModal}
                    disabled={tasksLoading || taskImageBusyId !== null}
                    className="cat-secondary-button min-w-24"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  )
}
