// import { useEffect, useState } from 'react'
// import axiosClient from '../../api/axiosClient'
// import { ENDPOINTS } from '../../api/endpoints'

// import {
//   createServiceConfigurationDraft,
//   fetchCategoryTasks,
//   fetchServiceConfiguration,
//   updateServiceConfigurationDraft,
//   publishServiceConfigurationRevision,
//   deactivateServiceConfiguration,
// } from '../../services/serviceConfigurationService'

// import type {
//   CategoryOption,
//   TaskOption,
//   PricingModel,
//   ServiceConfiguration,
//   ServiceConfigurationDraftRequest,
// } from '../../types/serviceConfiguration.types'

// const PRICING_MODELS: PricingModel[] = ['HOURLY', 'FIXED', 'QUANTITY', 'PACKAGE']

// const INITIAL_FIELDS_JSON = '[]'

// type ApiRecord = Record<string, unknown>

// function extractArray<T>(value: unknown): T[] {
//   if (Array.isArray(value)) return value as T[]

//   if (!value || typeof value !== 'object') return []

//   const record = value as ApiRecord

//   if (Array.isArray(record.data)) return record.data as T[]
//   if (Array.isArray(record.content)) return record.content as T[]
//   if (Array.isArray(record.items)) return record.items as T[]

//   if (record.data && typeof record.data === 'object') {
//     return extractArray<T>(record.data)
//   }

//   return []
// }

// function getErrorMessage(error: unknown): string {
//   if (error && typeof error === 'object' && 'response' in error) {
//     const response = (
//       error as {
//         response?: {
//           status?: number
//           data?: {
//             message?: string
//             detail?: string
//           }
//         }
//       }
//     ).response

//     if (response?.status === 404) {
//       return 'No service configuration found for this task yet.'
//     }

//     return (
//       response?.data?.message || response?.data?.detail || 'Something went wrong. Please try again.'
//     )
//   }

//   return error instanceof Error ? error.message : 'Something went wrong. Please try again.'
// }

// function getRevision(configuration: ServiceConfiguration | null): number | null {
//   if (configuration?.revision === undefined || configuration.revision === null) {
//     return null
//   }

//   const revision = Number(configuration.revision)
//   return Number.isFinite(revision) ? revision : null
// }

// function getOptionId(item: ApiRecord): string | number | null {
//   const id = item.id ?? item.categoryId ?? item.taskId

//   return typeof id === 'string' || typeof id === 'number' ? id : null
// }

// function getOptionName(item: ApiRecord): string {
//   const name = item.name ?? item.categoryName ?? item.taskName ?? item.label

//   return typeof name === 'string' ? name : ''
// }

// function normalizeOptions(items: unknown[]): Array<{ id: string | number; name: string }> {
//   return items
//     .filter((item): item is ApiRecord => Boolean(item) && typeof item === 'object')
//     .map((item) => ({
//       id: getOptionId(item),
//       name: getOptionName(item),
//     }))
//     .filter(
//       (item): item is { id: string | number; name: string } =>
//         item.id !== null && item.name.length > 0,
//     )
// }

// export default function ServiceConfigurations() {
//   const [categories, setCategories] = useState<CategoryOption[]>([])
//   const [tasks, setTasks] = useState<TaskOption[]>([])

//   const [selectedCategoryId, setSelectedCategoryId] = useState('')
//   const [selectedTaskId, setSelectedTaskId] = useState('')

//   const [configuration, setConfiguration] = useState<ServiceConfiguration | null>(null)

//   const [pricingModel, setPricingModel] = useState<PricingModel>('FIXED')
//   const [currency, setCurrency] = useState('INR')
//   const [priceMinor, setPriceMinor] = useState('0')
//   const [fieldsJson, setFieldsJson] = useState(INITIAL_FIELDS_JSON)

//   const [supportsInstant, setSupportsInstant] = useState(true)
//   const [supportsScheduled, setSupportsScheduled] = useState(true)
//   const [expectedVersion, setExpectedVersion] = useState('0')

//   const [loadingCategories, setLoadingCategories] = useState(false)
//   const [loadingTasks, setLoadingTasks] = useState(false)
//   const [loadingConfiguration, setLoadingConfiguration] = useState(false)
//   const [saving, setSaving] = useState(false)

//   const [error, setError] = useState('')
//   const [message, setMessage] = useState('')

//   function resetConfigurationForm() {
//     setConfiguration(null)
//     setPricingModel('FIXED')
//     setCurrency('INR')
//     setPriceMinor('0')
//     setFieldsJson(INITIAL_FIELDS_JSON)
//     setSupportsInstant(true)
//     setSupportsScheduled(true)
//     setExpectedVersion('0')
//   }

//   // Load categories.
//   useEffect(() => {
//     let active = true

//     async function loadCategories() {
//       try {
//         setLoadingCategories(true)
//         setError('')

//         const response = await axiosClient.get(ENDPOINTS.categories.list)

//         if (!active) return

//         const responseData =
//           response && typeof response === 'object' && 'data' in response
//             ? (response as { data: unknown }).data
//             : response

//         setCategories(normalizeOptions(extractArray<unknown>(responseData)))
//       } catch (err) {
//         if (active) setError(getErrorMessage(err))
//       } finally {
//         if (active) setLoadingCategories(false)
//       }
//     }

//     void loadCategories()

//     return () => {
//       active = false
//     }
//   }, [])

//   // Load tasks whenever the category changes.
//   useEffect(() => {
//     let active = true

//     async function loadTasks() {
//       setTasks([])
//       setSelectedTaskId('')
//       resetConfigurationForm()
//       setError('')
//       setMessage('')

//       if (!selectedCategoryId) return

//       try {
//         setLoadingTasks(true)

//         const response = await fetchCategoryTasks(selectedCategoryId)

//         if (!active) return

//         setTasks(normalizeOptions(extractArray<unknown>(response)))
//       } catch (err) {
//         if (active) {
//           setTasks([])
//           setError(getErrorMessage(err))
//         }
//       } finally {
//         if (active) setLoadingTasks(false)
//       }
//     }

//     void loadTasks()

//     return () => {
//       active = false
//     }
//   }, [selectedCategoryId])

//   // Load configuration whenever the task changes.
//   useEffect(() => {
//     let active = true

//     async function loadConfiguration() {
//       resetConfigurationForm()
//       setError('')
//       setMessage('')

//       if (!selectedCategoryId || !selectedTaskId) return

//       try {
//         setLoadingConfiguration(true)

//         const result = await fetchServiceConfiguration(selectedCategoryId, selectedTaskId)

//         if (!active) return

//         setConfiguration(result)
//         setPricingModel((result.pricingModel || 'FIXED') as PricingModel)
//         setCurrency(result.definition?.currency || 'INR')
//         setPriceMinor(String(result.definition?.priceMinor ?? 0))
//         setFieldsJson(JSON.stringify(result.definition?.fields ?? [], null, 2))
//         setSupportsInstant(Boolean(result.supportsInstant))
//         setSupportsScheduled(Boolean(result.supportsScheduled))

//         // Use the backend's expectedVersion field.
//         // Do not assume schemaVersion is interchangeable with it.
//         setExpectedVersion(String(result.expectedVersion ?? 0))
//       } catch (err) {
//         if (!active) return

//         resetConfigurationForm()

//         const errorMessage = getErrorMessage(err)

//         if (errorMessage !== 'No service configuration found for this task yet.') {
//           setError(errorMessage)
//         }
//       } finally {
//         if (active) setLoadingConfiguration(false)
//       }
//     }

//     void loadConfiguration()

//     return () => {
//       active = false
//     }
//   }, [selectedCategoryId, selectedTaskId])

//   function buildPayload(): ServiceConfigurationDraftRequest | null {
//     const parsedPrice = Number(priceMinor)
//     const parsedVersion = Number(expectedVersion)

//     if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
//       setError('Please enter a valid price.')
//       return null
//     }

//     if (!Number.isInteger(parsedVersion) || parsedVersion < 0) {
//       setError('Please enter a valid expected version.')
//       return null
//     }

//     if (!currency.trim()) {
//       setError('Please enter the currency.')
//       return null
//     }

//     if (!supportsInstant && !supportsScheduled) {
//       setError('Select at least one booking mode.')
//       return null
//     }

//     let parsedFields: unknown[]

//     try {
//       const parsed: unknown = JSON.parse(fieldsJson)

//       if (!Array.isArray(parsed)) {
//         setError('Definition fields must be a JSON array.')
//         return null
//       }

//       parsedFields = parsed
//     } catch {
//       setError('Please enter valid JSON in the fields section.')
//       return null
//     }

//     return {
//       pricingModel,
//       definition: {
//         currency: currency.trim().toUpperCase(),
//         priceMinor: Math.round(parsedPrice),
//         fields: parsedFields,
//       },
//       supportsInstant,
//       supportsScheduled,
//       expectedVersion: parsedVersion,
//     }
//   }

//   async function handleSaveDraft() {
//     if (!selectedCategoryId || !selectedTaskId) {
//       setError('Please select a category and task.')
//       return
//     }

//     const payload = buildPayload()
//     if (!payload) return

//     try {
//       setSaving(true)
//       setError('')
//       setMessage('')

//       const revision = getRevision(configuration)

//       const result =
//         revision !== null
//           ? await updateServiceConfigurationDraft(
//               selectedCategoryId,
//               selectedTaskId,
//               revision,
//               payload,
//             )
//           : await createServiceConfigurationDraft(selectedCategoryId, selectedTaskId, payload)

//       setConfiguration(result)
//       setExpectedVersion(String(result.expectedVersion ?? payload.expectedVersion))
//       setMessage('Service configuration draft saved successfully.')
//     } catch (err) {
//       setError(getErrorMessage(err))
//     } finally {
//       setSaving(false)
//     }
//   }

//   async function handlePublish() {
//     if (!selectedCategoryId || !selectedTaskId) {
//       setError('Please select a category and task.')
//       return
//     }

//     const revision = getRevision(configuration)

//     if (revision === null) {
//       setError('Please save a draft before publishing.')
//       return
//     }

//     const version = Number(expectedVersion)

//     if (!Number.isInteger(version) || version < 0) {
//       setError('Please enter a valid expected version.')
//       return
//     }

//     if (!window.confirm('Are you sure you want to publish this revision?')) {
//       return
//     }

//     try {
//       setSaving(true)
//       setError('')
//       setMessage('')

//       await publishServiceConfigurationRevision(selectedCategoryId, selectedTaskId, revision, {
//         expectedVersion: version,
//       })

//       setMessage('Publish request submitted successfully. Activation may require approval.')

//       const latest = await fetchServiceConfiguration(selectedCategoryId, selectedTaskId)
//       setConfiguration(latest)
//     } catch (err) {
//       setError(getErrorMessage(err))
//     } finally {
//       setSaving(false)
//     }
//   }

//   async function handleDeactivate() {
//     if (!selectedCategoryId || !selectedTaskId) {
//       setError('Please select a category and task.')
//       return
//     }

//     if (!window.confirm('Are you sure you want to deactivate this service configuration?')) {
//       return
//     }

//     try {
//       setSaving(true)
//       setError('')
//       setMessage('')

//       await deactivateServiceConfiguration(selectedCategoryId, selectedTaskId)

//       setMessage('Deactivation request submitted successfully.')

//       const latest = await fetchServiceConfiguration(selectedCategoryId, selectedTaskId)
//       setConfiguration(latest)
//     } catch (err) {
//       setError(getErrorMessage(err))
//     } finally {
//       setSaving(false)
//     }
//   }

//   const revision = getRevision(configuration)

//   const configurationStatus =
//     configuration?.state || (configuration?.active ? 'ACTIVE' : 'NOT CONFIGURED')

//   return (
//     <div className="space-y-6 p-4 md:p-6">
//       <div>
//         <h1 className="text-2xl font-semibold text-gray-900">Service Configurations</h1>
//         <p className="mt-1 text-sm text-gray-500">
//           Manage task pricing, booking modes, and configuration revisions.
//         </p>
//       </div>

//       {error && (
//         <div
//           role="alert"
//           className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
//         >
//           {error}
//         </div>
//       )}

//       {message && (
//         <div
//           role="status"
//           className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700"
//         >
//           {message}
//         </div>
//       )}

//       <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
//         <h2 className="mb-4 text-lg font-semibold text-gray-800">Select Category and Task</h2>

//         <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
//           <div>
//             <label htmlFor="category" className="mb-1 block text-sm font-medium text-gray-700">
//               Category
//             </label>

//             <select
//               id="category"
//               value={selectedCategoryId}
//               onChange={(event) => setSelectedCategoryId(event.target.value)}
//               disabled={loadingCategories}
//               className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
//             >
//               <option value="">
//                 {loadingCategories ? 'Loading categories...' : 'Select category'}
//               </option>
//               {categories.map((category) => (
//                 <option key={category.id} value={String(category.id)}>
//                   {category.name}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div>
//             <label htmlFor="task" className="mb-1 block text-sm font-medium text-gray-700">
//               Task
//             </label>

//             <select
//               id="task"
//               value={selectedTaskId}
//               onChange={(event) => setSelectedTaskId(event.target.value)}
//               disabled={!selectedCategoryId || loadingTasks}
//               className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
//             >
//               <option value="">{loadingTasks ? 'Loading tasks...' : 'Select task'}</option>
//               {tasks.map((task) => (
//                 <option key={task.id} value={String(task.id)}>
//                   {task.name}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </div>
//       </section>

//       {selectedCategoryId && selectedTaskId && (
//         <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
//           <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
//             <div>
//               <h2 className="text-lg font-semibold text-gray-800">
//                 Pricing and Booking Configuration
//               </h2>
//               <p className="mt-1 text-sm text-gray-500">
//                 Configure pricing and booking options for the selected task.
//               </p>
//             </div>

//             <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
//               {configurationStatus}
//             </span>
//           </div>

//           {loadingConfiguration ? (
//             <div className="py-8 text-center text-sm text-gray-500">
//               Loading service configuration...
//             </div>
//           ) : (
//             <div className="space-y-6">
//               <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
//                 <div>
//                   <label
//                     htmlFor="pricingModel"
//                     className="mb-1 block text-sm font-medium text-gray-700"
//                   >
//                     Pricing Model
//                   </label>
//                   <select
//                     id="pricingModel"
//                     value={pricingModel}
//                     onChange={(event) => setPricingModel(event.target.value as PricingModel)}
//                     className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
//                   >
//                     {PRICING_MODELS.map((model) => (
//                       <option key={model} value={model}>
//                         {model}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="currency"
//                     className="mb-1 block text-sm font-medium text-gray-700"
//                   >
//                     Currency
//                   </label>
//                   <input
//                     id="currency"
//                     type="text"
//                     value={currency}
//                     onChange={(event) => setCurrency(event.target.value)}
//                     maxLength={3}
//                     placeholder="INR"
//                     className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="priceMinor"
//                     className="mb-1 block text-sm font-medium text-gray-700"
//                   >
//                     Price (Minor Units / Paise)
//                   </label>
//                   <input
//                     id="priceMinor"
//                     type="number"
//                     min="0"
//                     value={priceMinor}
//                     onChange={(event) => setPriceMinor(event.target.value)}
//                     placeholder="100000"
//                     className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
//                   />
//                   <p className="mt-1 text-xs text-gray-500">Example: ₹1,000 = 100000 paise.</p>
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="expectedVersion"
//                     className="mb-1 block text-sm font-medium text-gray-700"
//                   >
//                     Expected Version
//                   </label>
//                   <input
//                     id="expectedVersion"
//                     type="number"
//                     min="0"
//                     value={expectedVersion}
//                     onChange={(event) => setExpectedVersion(event.target.value)}
//                     className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
//                   />
//                 </div>
//               </div>

//               <div className="space-y-3">
//                 <h3 className="text-sm font-semibold text-gray-800">Booking Modes</h3>

//                 <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-700">
//                   <input
//                     type="checkbox"
//                     checked={supportsInstant}
//                     onChange={(event) => setSupportsInstant(event.target.checked)}
//                     className="h-4 w-4 accent-blue-600"
//                   />
//                   Supports Instant Booking
//                 </label>

//                 <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-700">
//                   <input
//                     type="checkbox"
//                     checked={supportsScheduled}
//                     onChange={(event) => setSupportsScheduled(event.target.checked)}
//                     className="h-4 w-4 accent-blue-600"
//                   />
//                   Supports Scheduled Booking
//                 </label>
//               </div>

//               <div>
//                 <label
//                   htmlFor="fieldsJson"
//                   className="mb-1 block text-sm font-medium text-gray-700"
//                 >
//                   Definition Fields (JSON)
//                 </label>
//                 <textarea
//                   id="fieldsJson"
//                   rows={7}
//                   value={fieldsJson}
//                   onChange={(event) => setFieldsJson(event.target.value)}
//                   spellCheck={false}
//                   placeholder="[]"
//                   className="w-full rounded-lg border border-gray-300 px-3 py-2 font-mono text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
//                 />
//                 <p className="mt-1 text-xs text-gray-500">
//                   Enter the task-specific configuration fields using the JSON structure agreed with
//                   the backend team.
//                 </p>
//               </div>

//               <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-5">
//                 <button
//                   type="button"
//                   onClick={handleSaveDraft}
//                   disabled={saving}
//                   className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
//                 >
//                   {saving ? 'Processing...' : 'Save Draft'}
//                 </button>

//                 <button
//                   type="button"
//                   onClick={handlePublish}
//                   disabled={saving || revision === null}
//                   className="rounded-lg border border-blue-600 px-5 py-2.5 text-sm font-medium text-blue-700 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
//                 >
//                   Publish Revision
//                 </button>

//                 <button
//                   type="button"
//                   onClick={handleDeactivate}
//                   disabled={saving || !configuration}
//                   className="rounded-lg border border-red-300 px-5 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
//                 >
//                   Deactivate
//                 </button>
//               </div>

//               <div className="rounded-lg bg-gray-50 p-4">
//                 <p className="text-sm text-gray-700">
//                   Current Revision: <strong>{revision ?? 'No draft revision'}</strong>
//                 </p>
//                 <p className="mt-2 text-xs text-gray-500">
//                   Publishing a revision does not automatically activate the configuration. Backend
//                   approval policies must still be satisfied.
//                 </p>
//               </div>
//             </div>
//           )}
//         </section>
//       )}

//       {!selectedCategoryId && (
//         <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
//           <h3 className="text-base font-semibold text-gray-700">Select a Category</h3>
//           <p className="mt-2 text-sm text-gray-500">
//             Choose a category and task to manage its service configuration.
//           </p>
//         </div>
//       )}
//     </div>
//   )
// }

import { useEffect, useState } from 'react'

import {
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Code2,
  Info,
  Layers3,
  Loader2,
  Power,
  Save,
  Send,
  Settings2,
  XCircle,
  Zap,
} from 'lucide-react'

import axiosClient from '../../api/axiosClient'
import { ENDPOINTS } from '../../api/endpoints'

import {
  createServiceConfigurationDraft,
  fetchCategoryTasks,
  fetchServiceConfiguration,
  updateServiceConfigurationDraft,
  publishServiceConfigurationRevision,
  deactivateServiceConfiguration,
} from '../../services/serviceConfigurationService'

import type {
  CategoryOption,
  TaskOption,
  PricingModel,
  ServiceConfiguration,
  ServiceConfigurationDraftRequest,
} from '../../types/serviceConfiguration.types'

const PRICING_MODELS: PricingModel[] = ['HOURLY', 'FIXED', 'QUANTITY', 'PACKAGE']

const INITIAL_FIELDS_JSON = '[]'

type ApiRecord = Record<string, unknown>

function extractArray<T>(value: unknown): T[] {
  if (Array.isArray(value)) return value as T[]

  if (!value || typeof value !== 'object') return []

  const record = value as ApiRecord

  if (Array.isArray(record.data)) return record.data as T[]
  if (Array.isArray(record.content)) return record.content as T[]
  if (Array.isArray(record.items)) return record.items as T[]

  if (record.data && typeof record.data === 'object') {
    return extractArray<T>(record.data)
  }

  return []
}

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

    if (response?.status === 404) {
      return 'No service configuration found for this task yet.'
    }

    return (
      response?.data?.message || response?.data?.detail || 'Something went wrong. Please try again.'
    )
  }

  return error instanceof Error ? error.message : 'Something went wrong. Please try again.'
}

function getRevision(configuration: ServiceConfiguration | null): number | null {
  if (configuration?.revision === undefined || configuration.revision === null) {
    return null
  }

  const revision = Number(configuration.revision)

  return Number.isFinite(revision) ? revision : null
}

function getOptionId(item: ApiRecord): string | number | null {
  const id = item.id ?? item.categoryId ?? item.taskId

  return typeof id === 'string' || typeof id === 'number' ? id : null
}

function getOptionName(item: ApiRecord): string {
  const name = item.name ?? item.categoryName ?? item.taskName ?? item.label

  return typeof name === 'string' ? name : ''
}

function normalizeOptions(items: unknown[]): Array<{ id: string | number; name: string }> {
  return items
    .filter((item): item is ApiRecord => Boolean(item) && typeof item === 'object')
    .map((item) => ({
      id: getOptionId(item),
      name: getOptionName(item),
    }))
    .filter(
      (item): item is { id: string | number; name: string } =>
        item.id !== null && item.name.length > 0,
    )
}

// Shared input styling.
// The focus colour comes from the saved primary colour.
const inputClass = `
  w-full appearance-none rounded-xl
  border border-[#DCE4F0] dark:border-[#37445B]
  bg-[#F8FAFE] dark:bg-[#18243A]
  px-4 py-3
  text-sm text-[#17243D] dark:text-[#F1F5FC]
  placeholder:text-[#8A96AA] dark:placeholder:text-[#8997AD]
  outline-none transition-all duration-200
  focus:border-[var(--primary-color)]
  focus:ring-4 focus:ring-[var(--primary-color-soft)]
  disabled:cursor-not-allowed disabled:opacity-60
`

const labelClass = `
  mb-2 block text-sm font-semibold
  text-[#263653] dark:text-[#E4EAF5]
`

const cardClass = `
  rounded-2xl
  border border-[#E1E8F2] dark:border-[#34415A]
  bg-white dark:bg-[#202D43]
  shadow-[0_3px_12px_rgba(31,54,88,0.06)]
  dark:shadow-[0_3px_12px_rgba(0,0,0,0.15)]
`

export default function ServiceConfigurations() {
  const [categories, setCategories] = useState<CategoryOption[]>([])
  const [tasks, setTasks] = useState<TaskOption[]>([])

  const [selectedCategoryId, setSelectedCategoryId] = useState('')
  const [selectedTaskId, setSelectedTaskId] = useState('')

  const [configuration, setConfiguration] = useState<ServiceConfiguration | null>(null)

  const [pricingModel, setPricingModel] = useState<PricingModel>('FIXED')

  const [currency, setCurrency] = useState('INR')
  const [priceMinor, setPriceMinor] = useState('0')
  const [fieldsJson, setFieldsJson] = useState(INITIAL_FIELDS_JSON)

  const [supportsInstant, setSupportsInstant] = useState(true)
  const [supportsScheduled, setSupportsScheduled] = useState(true)
  const [expectedVersion, setExpectedVersion] = useState('0')

  const [loadingCategories, setLoadingCategories] = useState(false)
  const [loadingTasks, setLoadingTasks] = useState(false)
  const [loadingConfiguration, setLoadingConfiguration] = useState(false)

  const [saving, setSaving] = useState(false)

  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  function resetConfigurationForm() {
    setConfiguration(null)
    setPricingModel('FIXED')
    setCurrency('INR')
    setPriceMinor('0')
    setFieldsJson(INITIAL_FIELDS_JSON)
    setSupportsInstant(true)
    setSupportsScheduled(true)
    setExpectedVersion('0')
  }

  // Load categories.
  useEffect(() => {
    let active = true

    async function loadCategories() {
      try {
        setLoadingCategories(true)
        setError('')

        const response = await axiosClient.get(ENDPOINTS.categories.list)

        if (!active) return

        const responseData =
          response && typeof response === 'object' && 'data' in response
            ? (response as { data: unknown }).data
            : response

        setCategories(normalizeOptions(extractArray<unknown>(responseData)))
      } catch (err) {
        if (active) setError(getErrorMessage(err))
      } finally {
        if (active) setLoadingCategories(false)
      }
    }

    void loadCategories()

    return () => {
      active = false
    }
  }, [])

  // Load tasks whenever the category changes.
  useEffect(() => {
    let active = true

    async function loadTasks() {
      setTasks([])
      setSelectedTaskId('')
      resetConfigurationForm()
      setError('')
      setMessage('')

      if (!selectedCategoryId) return

      try {
        setLoadingTasks(true)

        const response = await fetchCategoryTasks(selectedCategoryId)

        if (!active) return

        setTasks(normalizeOptions(extractArray<unknown>(response)))
      } catch (err) {
        if (active) {
          setTasks([])
          setError(getErrorMessage(err))
        }
      } finally {
        if (active) setLoadingTasks(false)
      }
    }

    void loadTasks()

    return () => {
      active = false
    }
  }, [selectedCategoryId])

  // Load configuration whenever the task changes.
  useEffect(() => {
    let active = true

    async function loadConfiguration() {
      resetConfigurationForm()
      setError('')
      setMessage('')

      if (!selectedCategoryId || !selectedTaskId) return

      try {
        setLoadingConfiguration(true)

        const result = await fetchServiceConfiguration(selectedCategoryId, selectedTaskId)

        if (!active) return

        setConfiguration(result)
        setPricingModel((result.pricingModel || 'FIXED') as PricingModel)
        setCurrency(result.definition?.currency || 'INR')
        setPriceMinor(String(result.definition?.priceMinor ?? 0))
        setFieldsJson(JSON.stringify(result.definition?.fields ?? [], null, 2))
        setSupportsInstant(Boolean(result.supportsInstant))
        setSupportsScheduled(Boolean(result.supportsScheduled))

        setExpectedVersion(String(result.expectedVersion ?? 0))
      } catch (err) {
        if (!active) return

        resetConfigurationForm()

        const errorMessage = getErrorMessage(err)

        if (errorMessage !== 'No service configuration found for this task yet.') {
          setError(errorMessage)
        }
      } finally {
        if (active) setLoadingConfiguration(false)
      }
    }

    void loadConfiguration()

    return () => {
      active = false
    }
  }, [selectedCategoryId, selectedTaskId])

  function buildPayload(): ServiceConfigurationDraftRequest | null {
    const parsedPrice = Number(priceMinor)
    const parsedVersion = Number(expectedVersion)

    if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
      setError('Please enter a valid price.')
      return null
    }

    if (!Number.isInteger(parsedVersion) || parsedVersion < 0) {
      setError('Please enter a valid expected version.')
      return null
    }

    if (!currency.trim()) {
      setError('Please enter the currency.')
      return null
    }

    if (!supportsInstant && !supportsScheduled) {
      setError('Select at least one booking mode.')
      return null
    }

    let parsedFields: unknown[]

    try {
      const parsed: unknown = JSON.parse(fieldsJson)

      if (!Array.isArray(parsed)) {
        setError('Definition fields must be a JSON array.')
        return null
      }

      parsedFields = parsed
    } catch {
      setError('Please enter valid JSON in the fields section.')
      return null
    }

    return {
      pricingModel,
      definition: {
        currency: currency.trim().toUpperCase(),
        priceMinor: Math.round(parsedPrice),
        fields: parsedFields,
      },
      supportsInstant,
      supportsScheduled,
      expectedVersion: parsedVersion,
    }
  }

  async function handleSaveDraft() {
    if (!selectedCategoryId || !selectedTaskId) {
      setError('Please select a category and task.')
      return
    }

    const payload = buildPayload()

    if (!payload) return

    try {
      setSaving(true)
      setError('')
      setMessage('')

      const revision = getRevision(configuration)

      const result =
        revision !== null
          ? await updateServiceConfigurationDraft(
              selectedCategoryId,
              selectedTaskId,
              revision,
              payload,
            )
          : await createServiceConfigurationDraft(selectedCategoryId, selectedTaskId, payload)

      setConfiguration(result)
      setExpectedVersion(String(result.expectedVersion ?? payload.expectedVersion))

      setMessage('Service configuration draft saved successfully.')
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  async function handlePublish() {
    if (!selectedCategoryId || !selectedTaskId) {
      setError('Please select a category and task.')
      return
    }

    const revision = getRevision(configuration)

    if (revision === null) {
      setError('Please save a draft before publishing.')
      return
    }

    const version = Number(expectedVersion)

    if (!Number.isInteger(version) || version < 0) {
      setError('Please enter a valid expected version.')
      return
    }

    if (!window.confirm('Are you sure you want to publish this revision?')) {
      return
    }

    try {
      setSaving(true)
      setError('')
      setMessage('')

      await publishServiceConfigurationRevision(selectedCategoryId, selectedTaskId, revision, {
        expectedVersion: version,
      })

      setMessage('Publish request submitted successfully. Activation may require approval.')

      const latest = await fetchServiceConfiguration(selectedCategoryId, selectedTaskId)

      setConfiguration(latest)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  async function handleDeactivate() {
    if (!selectedCategoryId || !selectedTaskId) {
      setError('Please select a category and task.')
      return
    }

    if (!window.confirm('Are you sure you want to deactivate this service configuration?')) {
      return
    }

    try {
      setSaving(true)
      setError('')
      setMessage('')

      await deactivateServiceConfiguration(selectedCategoryId, selectedTaskId)

      setMessage('Deactivation request submitted successfully.')

      const latest = await fetchServiceConfiguration(selectedCategoryId, selectedTaskId)

      setConfiguration(latest)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  const revision = getRevision(configuration)

  const configurationStatus =
    configuration?.state || (configuration?.active ? 'ACTIVE' : 'NOT CONFIGURED')

  const statusIsActive = configurationStatus.toUpperCase() === 'ACTIVE'

  const statusIsPending =
    configurationStatus.toUpperCase().includes('PENDING') ||
    configurationStatus.toUpperCase().includes('REVIEW')

  const statusClass = statusIsActive
    ? 'border-green-200 bg-green-50 text-green-700 dark:border-green-500/30 dark:bg-green-500/10 dark:text-green-400'
    : statusIsPending
      ? 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-400'
      : 'border-[#E0E6EF] bg-[#F1F4F9] text-[#64748B] dark:border-[#45536A] dark:bg-[#303D53] dark:text-[#B5C1D3]'

  const selectedCategory = categories.find((category) => String(category.id) === selectedCategoryId)

  const selectedTask = tasks.find((task) => String(task.id) === selectedTaskId)

  return (
    <div className="min-h-full space-y-6 bg-[#F3F7FD] p-4 dark:bg-[#17243A] md:p-6">
      {/* Page Header */}
      <div className="relative overflow-hidden rounded-2xl border border-[#E2EAF5] bg-gradient-to-r from-white via-[#F4F8FF] to-[#EAF2FF] p-5 dark:border-[#34445E] dark:from-[#202D43] dark:via-[#202D43] dark:to-[#263954] md:p-6">
        <div
          className="pointer-events-none absolute -right-10 -top-20 h-56 w-56 rounded-full blur-3xl"
          style={{ backgroundColor: 'var(--primary-color-soft)' }}
        />

        <div className="relative flex items-center gap-4">
          {/* Main Page Icon - Dynamic Primary Colour */}
          <div
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
            style={{
              backgroundColor: 'var(--primary-color-soft)',
              color: 'var(--primary-color)',
            }}
          >
            <Settings2 size={28} strokeWidth={2.2} />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#14233D] dark:text-white">
              Service Configurations
            </h1>

            <p className="mt-1 text-sm text-[#65738B] dark:text-[#AAB8CC]">
              Manage task pricing, booking modes, and configuration revisions.
            </p>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
        >
          <XCircle size={19} className="mt-0.5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {/* Success Message */}
      {message && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700 dark:border-green-500/30 dark:bg-green-500/10 dark:text-green-300"
        >
          <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
          <p>{message}</p>
        </div>
      )}

      {/* Category and Task Selection */}
      <section className={`${cardClass} p-5 md:p-6`}>
        <div className="mb-5 flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl"
            style={{
              backgroundColor: 'var(--primary-color-soft)',
              color: 'var(--primary-color)',
            }}
          >
            <Layers3 size={21} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#17243D] dark:text-white">
              Select Category and Task
            </h2>

            <p className="mt-0.5 text-sm text-[#718097] dark:text-[#AAB8CC]">
              Choose the service category and task to manage its configuration.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Category */}
          <div>
            <label htmlFor="category" className={labelClass}>
              Category <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <select
                id="category"
                value={selectedCategoryId}
                onChange={(event) => setSelectedCategoryId(event.target.value)}
                disabled={loadingCategories}
                className={`${inputClass} pr-11`}
              >
                <option value="">
                  {loadingCategories ? 'Loading categories...' : 'Select category'}
                </option>

                {categories.map((category) => (
                  <option key={category.id} value={String(category.id)}>
                    {category.name}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={18}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
                style={{ color: 'var(--primary-color)' }}
              />
            </div>

            {loadingCategories && (
              <p className="mt-2 flex items-center gap-2 text-xs text-[#718097] dark:text-[#AAB8CC]">
                <Loader2 size={13} className="animate-spin" />
                Loading available categories...
              </p>
            )}
          </div>

          {/* Task */}
          <div>
            <label htmlFor="task" className={labelClass}>
              Task <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <select
                id="task"
                value={selectedTaskId}
                onChange={(event) => setSelectedTaskId(event.target.value)}
                disabled={!selectedCategoryId || loadingTasks}
                className={`${inputClass} pr-11`}
              >
                <option value="">{loadingTasks ? 'Loading tasks...' : 'Select task'}</option>

                {tasks.map((task) => (
                  <option key={task.id} value={String(task.id)}>
                    {task.name}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={18}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
                style={{ color: 'var(--primary-color)' }}
              />
            </div>

            {loadingTasks && (
              <p className="mt-2 flex items-center gap-2 text-xs text-[#718097] dark:text-[#AAB8CC]">
                <Loader2 size={13} className="animate-spin" />
                Loading available tasks...
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Configuration Form */}
      {selectedCategoryId && selectedTaskId && (
        <section className={`${cardClass} overflow-hidden`}>
          {/* Configuration Header */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#E6ECF4] bg-[#F8FAFE] p-5 dark:border-[#34415A] dark:bg-[#24334B] sm:flex-row sm:items-center md:p-6">
            <div className="flex items-center gap-3">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: 'var(--primary-color-soft)',
                  color: 'var(--primary-color)',
                }}
              >
                <Settings2 size={23} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-[#17243D] dark:text-white">
                  Pricing and Booking Configuration
                </h2>

                <p className="mt-1 text-sm text-[#718097] dark:text-[#AAB8CC]">
                  Configure pricing and booking options for the selected task.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg border border-[#DCE5F1] bg-white px-3 py-2 text-xs font-semibold text-[#64748B] dark:border-[#46556C] dark:bg-[#1B293F] dark:text-[#C1CDDC]">
                {selectedCategory?.name}
              </span>

              <span className="rounded-lg border border-[#DCE5F1] bg-white px-3 py-2 text-xs font-semibold text-[#64748B] dark:border-[#46556C] dark:bg-[#1B293F] dark:text-[#C1CDDC]">
                {selectedTask?.name}
              </span>

              <span className={`rounded-lg border px-3 py-2 text-xs font-semibold ${statusClass}`}>
                {configurationStatus}
              </span>
            </div>
          </div>

          {loadingConfiguration ? (
            <div className="flex min-h-64 flex-col items-center justify-center gap-3 p-8">
              <Loader2
                size={32}
                className="animate-spin"
                style={{ color: 'var(--primary-color)' }}
              />

              <p className="text-sm font-medium text-[#718097] dark:text-[#AAB8CC]">
                Loading service configuration...
              </p>
            </div>
          ) : (
            <div className="space-y-7 p-5 md:p-6">
              {/* Pricing Details */}
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: 'var(--primary-color-soft)',
                      color: 'var(--primary-color)',
                    }}
                  >
                    <Layers3 size={19} />
                  </div>

                  <div>
                    <h3 className="font-bold text-[#17243D] dark:text-white">Pricing Details</h3>

                    <p className="text-xs text-[#8190A6] dark:text-[#AAB8CC]">
                      Set the pricing model and service price.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
                  <div>
                    <label htmlFor="pricingModel" className={labelClass}>
                      Pricing Model
                    </label>

                    <div className="relative">
                      <select
                        id="pricingModel"
                        value={pricingModel}
                        onChange={(event) => setPricingModel(event.target.value as PricingModel)}
                        className={`${inputClass} pr-10`}
                      >
                        {PRICING_MODELS.map((model) => (
                          <option key={model} value={model}>
                            {model}
                          </option>
                        ))}
                      </select>

                      <ChevronDown
                        size={17}
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                        style={{ color: 'var(--primary-color)' }}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="currency" className={labelClass}>
                      Currency
                    </label>

                    <input
                      id="currency"
                      type="text"
                      value={currency}
                      onChange={(event) => setCurrency(event.target.value)}
                      maxLength={3}
                      placeholder="INR"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="priceMinor" className={labelClass}>
                      Price (Minor Units / Paise)
                    </label>

                    <input
                      id="priceMinor"
                      type="number"
                      min="0"
                      value={priceMinor}
                      onChange={(event) => setPriceMinor(event.target.value)}
                      placeholder="100000"
                      className={inputClass}
                    />

                    <p className="mt-2 text-xs text-[#8190A6] dark:text-[#AAB8CC]">
                      Example: ₹1,000 = 100000 paise.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="expectedVersion" className={labelClass}>
                      Expected Version
                    </label>

                    <input
                      id="expectedVersion"
                      type="number"
                      min="0"
                      value={expectedVersion}
                      onChange={(event) => setExpectedVersion(event.target.value)}
                      className={inputClass}
                    />

                    <p className="mt-2 text-xs text-[#8190A6] dark:text-[#AAB8CC]">
                      Backend version control.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#E6ECF4] dark:border-[#34415A]" />

              {/* Booking Modes */}
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: 'var(--primary-color-soft)',
                      color: 'var(--primary-color)',
                    }}
                  >
                    <CalendarClock size={19} />
                  </div>

                  <div>
                    <h3 className="font-bold text-[#17243D] dark:text-white">Booking Modes</h3>

                    <p className="text-xs text-[#8190A6] dark:text-[#AAB8CC]">
                      Select the booking options available for this task.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <label
                    className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-all ${
                      supportsInstant
                        ? 'border-primary bg-primary-soft'
                        : 'border-[#E1E8F2] bg-[#FAFBFE] hover:border-primary dark:border-[#34415A] dark:bg-[#1B293F]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={supportsInstant}
                      onChange={(event) => setSupportsInstant(event.target.checked)}
                      className="h-5 w-5 shrink-0 cursor-pointer accent-[var(--primary-color)]"
                    />

                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm dark:bg-[#293951]"
                      style={{ color: 'var(--primary-color)' }}
                    >
                      <Zap size={21} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-[#263653] dark:text-white">
                        Instant Booking
                      </p>

                      <p className="mt-1 text-xs text-[#8190A6] dark:text-[#AAB8CC]">
                        Allow customers to book immediately.
                      </p>
                    </div>
                  </label>

                  <label
                    className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-all ${
                      supportsScheduled
                        ? 'border-primary bg-primary-soft'
                        : 'border-[#E1E8F2] bg-[#FAFBFE] hover:border-primary dark:border-[#34415A] dark:bg-[#1B293F]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={supportsScheduled}
                      onChange={(event) => setSupportsScheduled(event.target.checked)}
                      className="h-5 w-5 shrink-0 cursor-pointer accent-[var(--primary-color)]"
                    />

                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm dark:bg-[#293951]"
                      style={{ color: 'var(--primary-color)' }}
                    >
                      <Clock3 size={21} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-[#263653] dark:text-white">
                        Scheduled Booking
                      </p>

                      <p className="mt-1 text-xs text-[#8190A6] dark:text-[#AAB8CC]">
                        Allow customers to schedule bookings.
                      </p>
                    </div>
                  </label>
                </div>
              </div>

              <div className="border-t border-[#E6ECF4] dark:border-[#34415A]" />

              {/* Definition Fields */}
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: 'var(--primary-color-soft)',
                      color: 'var(--primary-color)',
                    }}
                  >
                    <Code2 size={19} />
                  </div>

                  <div>
                    <h3 className="font-bold text-[#17243D] dark:text-white">Definition Fields</h3>

                    <p className="text-xs text-[#8190A6] dark:text-[#AAB8CC]">
                      Manage task-specific configuration fields.
                    </p>
                  </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-[#DCE4F0] dark:border-[#37445B]">
                  <div className="flex items-center justify-between border-b border-[#DCE4F0] bg-[#F5F8FD] px-4 py-3 dark:border-[#37445B] dark:bg-[#24334B]">
                    <div className="flex items-center gap-2">
                      <Code2 size={16} style={{ color: 'var(--primary-color)' }} />

                      <span className="text-sm font-semibold text-[#40516C] dark:text-[#D5DFED]">
                        JSON Editor
                      </span>
                    </div>

                    <span className="rounded-md bg-white px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#718097] dark:bg-[#19263B] dark:text-[#AAB8CC]">
                      JSON
                    </span>
                  </div>

                  <textarea
                    id="fieldsJson"
                    rows={9}
                    value={fieldsJson}
                    onChange={(event) => setFieldsJson(event.target.value)}
                    spellCheck={false}
                    placeholder="[]"
                    className="w-full resize-y bg-white px-4 py-4 font-mono text-sm leading-6 text-[#24334B] outline-none transition-colors focus:bg-[#FBFDFF] focus:ring-2 focus:ring-inset focus:ring-[var(--primary-color-soft)] dark:bg-[#18243A] dark:text-[#DCE6F4] dark:focus:bg-[#1B293F]"
                  />
                </div>

                <div className="mt-3 flex items-start gap-2 text-xs text-[#718097] dark:text-[#AAB8CC]">
                  <Info
                    size={15}
                    className="mt-0.5 shrink-0"
                    style={{ color: 'var(--primary-color)' }}
                  />

                  <p>
                    Enter the task-specific configuration fields using the JSON structure agreed
                    with the backend team.
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 border-t border-[#E6ECF4] pt-5 dark:border-[#34415A] sm:flex-row sm:flex-wrap">
                {/* Save Draft */}
                <button
                  type="button"
                  onClick={handleSaveDraft}
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-50"
                  style={{
                    backgroundColor: 'var(--primary-color)',
                  }}
                >
                  {saving ? <Loader2 size={17} className="animate-spin" /> : <Save size={17} />}

                  {saving ? 'Processing...' : 'Save Draft'}
                </button>

                {/* Publish Revision */}
                <button
                  type="button"
                  onClick={handlePublish}
                  disabled={saving || revision === null}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-all hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-50"
                  style={{
                    borderColor: 'var(--primary-color)',
                    backgroundColor: 'var(--primary-color-soft)',
                    color: 'var(--primary-color)',
                  }}
                >
                  <Send size={17} />
                  Publish Revision
                </button>

                {/* Deactivate */}
                <button
                  type="button"
                  onClick={handleDeactivate}
                  disabled={saving || !configuration}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-semibold text-red-600 transition-all hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20"
                >
                  <Power size={17} />
                  Deactivate
                </button>
              </div>

              {/* Revision Information */}
              <div className="flex flex-col gap-3 rounded-xl border border-[#DCE7F5] bg-[#F3F7FD] p-4 dark:border-[#344A67] dark:bg-[#243650] sm:flex-row sm:items-start">
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white dark:bg-[#1B293F]"
                  style={{ color: 'var(--primary-color)' }}
                >
                  <Info size={19} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#263653] dark:text-white">
                    Current Revision:{' '}
                    <span style={{ color: 'var(--primary-color)' }}>
                      {revision ?? 'No draft revision'}
                    </span>
                  </p>

                  <p className="mt-1 text-xs leading-5 text-[#718097] dark:text-[#B0BDD0]">
                    Publishing a revision does not automatically activate the configuration. Backend
                    approval policies must still be satisfied.
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Empty State */}
      {!selectedCategoryId && (
        <div
          className={`${cardClass} flex flex-col items-center justify-center px-5 py-14 text-center`}
        >
          <div
            className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl"
            style={{
              backgroundColor: 'var(--primary-color-soft)',
              color: 'var(--primary-color)',
            }}
          >
            <Settings2 size={30} />
          </div>

          <h3 className="text-lg font-bold text-[#17243D] dark:text-white">Select a Category</h3>

          <p className="mt-2 max-w-md text-sm leading-6 text-[#718097] dark:text-[#AAB8CC]">
            Choose a category and task above to view and manage its service configuration, pricing
            details, and booking options.
          </p>
        </div>
      )}
    </div>
  )
}
