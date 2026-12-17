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

// const PRICING_MODELS: PricingModel[] = [
//   'HOURLY',
//   'FIXED',
//   'QUANTITY',
//   'PACKAGE',
// ]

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
//       response?.data?.message ||
//       response?.data?.detail ||
//       'Something went wrong. Please try again.'
//     )
//   }

//   return error instanceof Error
//     ? error.message
//     : 'Something went wrong. Please try again.'
// }

// function getRevision(
//   configuration: ServiceConfiguration | null
// ): number | null {
//   if (configuration?.revision === undefined || configuration.revision === null) {
//     return null
//   }

//   const revision = Number(configuration.revision)
//   return Number.isFinite(revision) ? revision : null
// }

// function getOptionId(item: ApiRecord): string | number | null {
//   const id = item.id ?? item.categoryId ?? item.taskId

//   return typeof id === 'string' || typeof id === 'number'
//     ? id
//     : null
// }

// function getOptionName(item: ApiRecord): string {
//   const name =
//     item.name ??
//     item.categoryName ??
//     item.taskName ??
//     item.label

//   return typeof name === 'string' ? name : ''
// }

// function normalizeOptions(
//   items: unknown[]
// ): Array<{ id: string | number; name: string }> {
//   return items
//     .filter(
//       (item): item is ApiRecord =>
//         Boolean(item) && typeof item === 'object'
//     )
//     .map((item) => ({
//       id: getOptionId(item),
//       name: getOptionName(item),
//     }))
//     .filter(
//       (item): item is { id: string | number; name: string } =>
//         item.id !== null && item.name.length > 0
//     )
// }

// export default function ServiceConfigurations() {
//   const [categories, setCategories] = useState<CategoryOption[]>([])
//   const [tasks, setTasks] = useState<TaskOption[]>([])

//   const [selectedCategoryId, setSelectedCategoryId] = useState('')
//   const [selectedTaskId, setSelectedTaskId] = useState('')

//   const [configuration, setConfiguration] =
//     useState<ServiceConfiguration | null>(null)

//   const [pricingModel, setPricingModel] =
//     useState<PricingModel>('FIXED')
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

//         setCategories(
//           normalizeOptions(extractArray<unknown>(responseData))
//         )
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

//         const result = await fetchServiceConfiguration(
//           selectedCategoryId,
//           selectedTaskId
//         )

//         if (!active) return

//         setConfiguration(result)
//         setPricingModel(
//           (result.pricingModel || 'FIXED') as PricingModel
//         )
//         setCurrency(result.definition?.currency || 'INR')
//         setPriceMinor(String(result.definition?.priceMinor ?? 0))
//         setFieldsJson(
//           JSON.stringify(result.definition?.fields ?? [], null, 2)
//         )
//         setSupportsInstant(Boolean(result.supportsInstant))
//         setSupportsScheduled(Boolean(result.supportsScheduled))

//         // Use the backend's expectedVersion field.
//         // Do not assume schemaVersion is interchangeable with it.
//         setExpectedVersion(String(result.expectedVersion ?? 0))
//       } catch (err) {
//         if (!active) return

//         resetConfigurationForm()

//         const errorMessage = getErrorMessage(err)

//         if (
//           errorMessage !==
//           'No service configuration found for this task yet.'
//         ) {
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

//       const result = revision !== null
//         ? await updateServiceConfigurationDraft(
//             selectedCategoryId,
//             selectedTaskId,
//             revision,
//             payload
//           )
//         : await createServiceConfigurationDraft(
//             selectedCategoryId,
//             selectedTaskId,
//             payload
//           )

//       setConfiguration(result)
//       setExpectedVersion(
//         String(result.expectedVersion ?? payload.expectedVersion)
//       )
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

//       await publishServiceConfigurationRevision(
//         selectedCategoryId,
//         selectedTaskId,
//         revision,
//         { expectedVersion: version }
//       )

//       setMessage(
//         'Publish request submitted successfully. Activation may require approval.'
//       )

//       const latest = await fetchServiceConfiguration(
//         selectedCategoryId,
//         selectedTaskId
//       )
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

//     if (
//       !window.confirm(
//         'Are you sure you want to deactivate this service configuration?'
//       )
//     ) {
//       return
//     }

//     try {
//       setSaving(true)
//       setError('')
//       setMessage('')

//       await deactivateServiceConfiguration(
//         selectedCategoryId,
//         selectedTaskId
//       )

//       setMessage('Deactivation request submitted successfully.')

//       const latest = await fetchServiceConfiguration(
//         selectedCategoryId,
//         selectedTaskId
//       )
//       setConfiguration(latest)
//     } catch (err) {
//       setError(getErrorMessage(err))
//     } finally {
//       setSaving(false)
//     }
//   }

//   const revision = getRevision(configuration)

//   const configurationStatus =
//     configuration?.state ||
//     (configuration?.active ? 'ACTIVE' : 'NOT CONFIGURED')

//   return (
//     <div className="space-y-6 p-4 md:p-6">
//       <div>
//         <h1 className="text-2xl font-semibold text-gray-900">
//           Service Configurations
//         </h1>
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
//         <h2 className="mb-4 text-lg font-semibold text-gray-800">
//           Select Category and Task
//         </h2>

//         <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
//           <div>
//             <label
//               htmlFor="category"
//               className="mb-1 block text-sm font-medium text-gray-700"
//             >
//               Category
//             </label>

//             <select
//               id="category"
//               value={selectedCategoryId}
//               onChange={(event) => setSelectedCategoryId(event.target.value)}
//               disabled={loadingCategories}
//               className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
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
//             <label
//               htmlFor="task"
//               className="mb-1 block text-sm font-medium text-gray-700"
//             >
//               Task
//             </label>

//             <select
//               id="task"
//               value={selectedTaskId}
//               onChange={(event) => setSelectedTaskId(event.target.value)}
//               disabled={!selectedCategoryId || loadingTasks}
//               className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
//             >
//               <option value="">
//                 {loadingTasks ? 'Loading tasks...' : 'Select task'}
//               </option>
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

//             <span className="rounded-full bg-pink-50 px-3 py-1 text-sm font-medium text-pink-700">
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
//                     onChange={(event) =>
//                       setPricingModel(event.target.value as PricingModel)
//                     }
//                     className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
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
//                     className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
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
//                     className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
//                   />
//                   <p className="mt-1 text-xs text-gray-500">
//                     Example: ₹1,000 = 100000 paise.
//                   </p>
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
//                     className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
//                   />
//                 </div>
//               </div>

//               <div className="space-y-3">
//                 <h3 className="text-sm font-semibold text-gray-800">
//                   Booking Modes
//                 </h3>

//                 <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-700">
//                   <input
//                     type="checkbox"
//                     checked={supportsInstant}
//                     onChange={(event) =>
//                       setSupportsInstant(event.target.checked)
//                     }
//                     className="h-4 w-4 accent-pink-600"
//                   />
//                   Supports Instant Booking
//                 </label>

//                 <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-700">
//                   <input
//                     type="checkbox"
//                     checked={supportsScheduled}
//                     onChange={(event) =>
//                       setSupportsScheduled(event.target.checked)
//                     }
//                     className="h-4 w-4 accent-pink-600"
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
//                   className="w-full rounded-lg border border-gray-300 px-3 py-2 font-mono text-sm outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
//                 />
//                 <p className="mt-1 text-xs text-gray-500">
//                   Enter the task-specific configuration fields using the JSON
//                   structure agreed with the backend team.
//                 </p>
//               </div>

//               <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-5">
//                 <button
//                   type="button"
//                   onClick={handleSaveDraft}
//                   disabled={saving}
//                   className="rounded-lg bg-pink-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-pink-700 disabled:cursor-not-allowed disabled:opacity-60"
//                 >
//                   {saving ? 'Processing...' : 'Save Draft'}
//                 </button>

//                 <button
//                   type="button"
//                   onClick={handlePublish}
//                   disabled={saving || revision === null}
//                   className="rounded-lg border border-pink-600 px-5 py-2.5 text-sm font-medium text-pink-700 transition hover:bg-pink-50 disabled:cursor-not-allowed disabled:opacity-50"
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
//                   Current Revision:{' '}
//                   <strong>{revision ?? 'No draft revision'}</strong>
//                 </p>
//                 <p className="mt-2 text-xs text-gray-500">
//                   Publishing a revision does not automatically activate the
//                   configuration. Backend approval policies must still be
//                   satisfied.
//                 </p>
//               </div>
//             </div>
//           )}
//         </section>
//       )}

//       {!selectedCategoryId && (
//         <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
//           <h3 className="text-base font-semibold text-gray-700">
//             Select a Category
//           </h3>
//           <p className="mt-2 text-sm text-gray-500">
//             Choose a category and task to manage its service configuration.
//           </p>
//         </div>
//       )}
//     </div>
//   )
// }
import { useEffect, useState } from 'react'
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

        // Use the backend's expectedVersion field.
        // Do not assume schemaVersion is interchangeable with it.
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

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Service Configurations</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage task pricing, booking modes, and configuration revisions.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {message && (
        <div
          role="status"
          className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700"
        >
          {message}
        </div>
      )}

      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-gray-800">Select Category and Task</h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="category" className="mb-1 block text-sm font-medium text-gray-700">
              Category
            </label>

            <select
              id="category"
              value={selectedCategoryId}
              onChange={(event) => setSelectedCategoryId(event.target.value)}
              disabled={loadingCategories}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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
          </div>

          <div>
            <label htmlFor="task" className="mb-1 block text-sm font-medium text-gray-700">
              Task
            </label>

            <select
              id="task"
              value={selectedTaskId}
              onChange={(event) => setSelectedTaskId(event.target.value)}
              disabled={!selectedCategoryId || loadingTasks}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="">{loadingTasks ? 'Loading tasks...' : 'Select task'}</option>
              {tasks.map((task) => (
                <option key={task.id} value={String(task.id)}>
                  {task.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {selectedCategoryId && selectedTaskId && (
        <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                Pricing and Booking Configuration
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Configure pricing and booking options for the selected task.
              </p>
            </div>

            <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
              {configurationStatus}
            </span>
          </div>

          {loadingConfiguration ? (
            <div className="py-8 text-center text-sm text-gray-500">
              Loading service configuration...
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="pricingModel"
                    className="mb-1 block text-sm font-medium text-gray-700"
                  >
                    Pricing Model
                  </label>
                  <select
                    id="pricingModel"
                    value={pricingModel}
                    onChange={(event) => setPricingModel(event.target.value as PricingModel)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  >
                    {PRICING_MODELS.map((model) => (
                      <option key={model} value={model}>
                        {model}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="currency"
                    className="mb-1 block text-sm font-medium text-gray-700"
                  >
                    Currency
                  </label>
                  <input
                    id="currency"
                    type="text"
                    value={currency}
                    onChange={(event) => setCurrency(event.target.value)}
                    maxLength={3}
                    placeholder="INR"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="priceMinor"
                    className="mb-1 block text-sm font-medium text-gray-700"
                  >
                    Price (Minor Units / Paise)
                  </label>
                  <input
                    id="priceMinor"
                    type="number"
                    min="0"
                    value={priceMinor}
                    onChange={(event) => setPriceMinor(event.target.value)}
                    placeholder="100000"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                  <p className="mt-1 text-xs text-gray-500">Example: ₹1,000 = 100000 paise.</p>
                </div>

                <div>
                  <label
                    htmlFor="expectedVersion"
                    className="mb-1 block text-sm font-medium text-gray-700"
                  >
                    Expected Version
                  </label>
                  <input
                    id="expectedVersion"
                    type="number"
                    min="0"
                    value={expectedVersion}
                    onChange={(event) => setExpectedVersion(event.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-gray-800">Booking Modes</h3>

                <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-700">
                  <input
                    type="checkbox"
                    checked={supportsInstant}
                    onChange={(event) => setSupportsInstant(event.target.checked)}
                    className="h-4 w-4 accent-blue-600"
                  />
                  Supports Instant Booking
                </label>

                <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-700">
                  <input
                    type="checkbox"
                    checked={supportsScheduled}
                    onChange={(event) => setSupportsScheduled(event.target.checked)}
                    className="h-4 w-4 accent-blue-600"
                  />
                  Supports Scheduled Booking
                </label>
              </div>

              <div>
                <label
                  htmlFor="fieldsJson"
                  className="mb-1 block text-sm font-medium text-gray-700"
                >
                  Definition Fields (JSON)
                </label>
                <textarea
                  id="fieldsJson"
                  rows={7}
                  value={fieldsJson}
                  onChange={(event) => setFieldsJson(event.target.value)}
                  spellCheck={false}
                  placeholder="[]"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 font-mono text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
                <p className="mt-1 text-xs text-gray-500">
                  Enter the task-specific configuration fields using the JSON structure agreed with
                  the backend team.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-5">
                <button
                  type="button"
                  onClick={handleSaveDraft}
                  disabled={saving}
                  className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? 'Processing...' : 'Save Draft'}
                </button>

                <button
                  type="button"
                  onClick={handlePublish}
                  disabled={saving || revision === null}
                  className="rounded-lg border border-blue-600 px-5 py-2.5 text-sm font-medium text-blue-700 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Publish Revision
                </button>

                <button
                  type="button"
                  onClick={handleDeactivate}
                  disabled={saving || !configuration}
                  className="rounded-lg border border-red-300 px-5 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Deactivate
                </button>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <p className="text-sm text-gray-700">
                  Current Revision: <strong>{revision ?? 'No draft revision'}</strong>
                </p>
                <p className="mt-2 text-xs text-gray-500">
                  Publishing a revision does not automatically activate the configuration. Backend
                  approval policies must still be satisfied.
                </p>
              </div>
            </div>
          )}
        </section>
      )}

      {!selectedCategoryId && (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
          <h3 className="text-base font-semibold text-gray-700">Select a Category</h3>
          <p className="mt-2 text-sm text-gray-500">
            Choose a category and task to manage its service configuration.
          </p>
        </div>
      )}
    </div>
  )
}
