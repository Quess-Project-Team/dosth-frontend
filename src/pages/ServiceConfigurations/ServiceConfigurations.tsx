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

// import { useEffect, useState } from 'react'

// import {
//   CalendarClock,
//   CheckCircle2,
//   ChevronDown,
//   Clock3,
//   Code2,
//   Info,
//   Layers3,
//   Loader2,
//   Power,
//   Save,
//   Send,
//   Settings2,
//   XCircle,
//   Zap,
// } from 'lucide-react'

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

// // Shared input styling.
// // The focus colour comes from the saved primary colour.
// const inputClass = `
//   w-full appearance-none rounded-xl
//   border border-[#DCE4F0] dark:border-[#37445B]
//   bg-[#F8FAFE] dark:bg-[#18243A]
//   px-4 py-3
//   text-sm text-[#17243D] dark:text-[#F1F5FC]
//   placeholder:text-[#8A96AA] dark:placeholder:text-[#8997AD]
//   outline-none transition-all duration-200
//   focus:border-[var(--primary-color)]
//   focus:ring-4 focus:ring-[var(--primary-color-soft)]
//   disabled:cursor-not-allowed disabled:opacity-60
// `

// const labelClass = `
//   mb-2 block text-sm font-semibold
//   text-[#263653] dark:text-[#E4EAF5]
// `

// const cardClass = `
//   rounded-2xl
//   border border-[#E1E8F2] dark:border-[#34415A]
//   bg-white dark:bg-[#202D43]
//   shadow-[0_3px_12px_rgba(31,54,88,0.06)]
//   dark:shadow-[0_3px_12px_rgba(0,0,0,0.15)]
// `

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

//   const statusIsActive = configurationStatus.toUpperCase() === 'ACTIVE'

//   const statusIsPending =
//     configurationStatus.toUpperCase().includes('PENDING') ||
//     configurationStatus.toUpperCase().includes('REVIEW')

//   const statusClass = statusIsActive
//     ? 'border-green-200 bg-green-50 text-green-700 dark:border-green-500/30 dark:bg-green-500/10 dark:text-green-400'
//     : statusIsPending
//       ? 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-400'
//       : 'border-[#E0E6EF] bg-[#F1F4F9] text-[#64748B] dark:border-[#45536A] dark:bg-[#303D53] dark:text-[#B5C1D3]'

//   const selectedCategory = categories.find((category) => String(category.id) === selectedCategoryId)

//   const selectedTask = tasks.find((task) => String(task.id) === selectedTaskId)

//   return (
//     <div className="min-h-full space-y-6 bg-[#F3F7FD] p-4 dark:bg-[#17243A] md:p-6">
//       {/* Page Header */}
//       <div className="relative overflow-hidden rounded-2xl border border-[#E2EAF5] bg-gradient-to-r from-white via-[#F4F8FF] to-[#EAF2FF] p-5 dark:border-[#34445E] dark:from-[#202D43] dark:via-[#202D43] dark:to-[#263954] md:p-6">
//         <div
//           className="pointer-events-none absolute -right-10 -top-20 h-56 w-56 rounded-full blur-3xl"
//           style={{ backgroundColor: 'var(--primary-color-soft)' }}
//         />

//         <div className="relative flex items-center gap-4">
//           {/* Main Page Icon - Dynamic Primary Colour */}
//           <div
//             className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
//             style={{
//               backgroundColor: 'var(--primary-color-soft)',
//               color: 'var(--primary-color)',
//             }}
//           >
//             <Settings2 size={28} strokeWidth={2.2} />
//           </div>

//           <div>
//             <h1 className="text-2xl font-bold tracking-tight text-[#14233D] dark:text-white">
//               Service Configurations
//             </h1>

//             <p className="mt-1 text-sm text-[#65738B] dark:text-[#AAB8CC]">
//               Manage task pricing, booking modes, and configuration revisions.
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Error Message */}
//       {error && (
//         <div
//           role="alert"
//           className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
//         >
//           <XCircle size={19} className="mt-0.5 shrink-0" />
//           <p>{error}</p>
//         </div>
//       )}

//       {/* Success Message */}
//       {message && (
//         <div
//           role="status"
//           className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700 dark:border-green-500/30 dark:bg-green-500/10 dark:text-green-300"
//         >
//           <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
//           <p>{message}</p>
//         </div>
//       )}

//       {/* Category and Task Selection */}
//       <section className={`${cardClass} p-5 md:p-6`}>
//         <div className="mb-5 flex items-center gap-3">
//           <div
//             className="flex h-10 w-10 items-center justify-center rounded-xl"
//             style={{
//               backgroundColor: 'var(--primary-color-soft)',
//               color: 'var(--primary-color)',
//             }}
//           >
//             <Layers3 size={21} />
//           </div>

//           <div>
//             <h2 className="text-lg font-bold text-[#17243D] dark:text-white">
//               Select Category and Task
//             </h2>

//             <p className="mt-0.5 text-sm text-[#718097] dark:text-[#AAB8CC]">
//               Choose the service category and task to manage its configuration.
//             </p>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
//           {/* Category */}
//           <div>
//             <label htmlFor="category" className={labelClass}>
//               Category <span className="text-red-500">*</span>
//             </label>

//             <div className="relative">
//               <select
//                 id="category"
//                 value={selectedCategoryId}
//                 onChange={(event) => setSelectedCategoryId(event.target.value)}
//                 disabled={loadingCategories}
//                 className={`${inputClass} pr-11`}
//               >
//                 <option value="">
//                   {loadingCategories ? 'Loading categories...' : 'Select category'}
//                 </option>

//                 {categories.map((category) => (
//                   <option key={category.id} value={String(category.id)}>
//                     {category.name}
//                   </option>
//                 ))}
//               </select>

//               <ChevronDown
//                 size={18}
//                 className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
//                 style={{ color: 'var(--primary-color)' }}
//               />
//             </div>

//             {loadingCategories && (
//               <p className="mt-2 flex items-center gap-2 text-xs text-[#718097] dark:text-[#AAB8CC]">
//                 <Loader2 size={13} className="animate-spin" />
//                 Loading available categories...
//               </p>
//             )}
//           </div>

//           {/* Task */}
//           <div>
//             <label htmlFor="task" className={labelClass}>
//               Task <span className="text-red-500">*</span>
//             </label>

//             <div className="relative">
//               <select
//                 id="task"
//                 value={selectedTaskId}
//                 onChange={(event) => setSelectedTaskId(event.target.value)}
//                 disabled={!selectedCategoryId || loadingTasks}
//                 className={`${inputClass} pr-11`}
//               >
//                 <option value="">{loadingTasks ? 'Loading tasks...' : 'Select task'}</option>

//                 {tasks.map((task) => (
//                   <option key={task.id} value={String(task.id)}>
//                     {task.name}
//                   </option>
//                 ))}
//               </select>

//               <ChevronDown
//                 size={18}
//                 className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
//                 style={{ color: 'var(--primary-color)' }}
//               />
//             </div>

//             {loadingTasks && (
//               <p className="mt-2 flex items-center gap-2 text-xs text-[#718097] dark:text-[#AAB8CC]">
//                 <Loader2 size={13} className="animate-spin" />
//                 Loading available tasks...
//               </p>
//             )}
//           </div>
//         </div>
//       </section>

//       {/* Configuration Form */}
//       {selectedCategoryId && selectedTaskId && (
//         <section className={`${cardClass} overflow-hidden`}>
//           {/* Configuration Header */}
//           <div className="flex flex-col justify-between gap-4 border-b border-[#E6ECF4] bg-[#F8FAFE] p-5 dark:border-[#34415A] dark:bg-[#24334B] sm:flex-row sm:items-center md:p-6">
//             <div className="flex items-center gap-3">
//               <div
//                 className="flex h-11 w-11 items-center justify-center rounded-xl"
//                 style={{
//                   backgroundColor: 'var(--primary-color-soft)',
//                   color: 'var(--primary-color)',
//                 }}
//               >
//                 <Settings2 size={23} />
//               </div>

//               <div>
//                 <h2 className="text-lg font-bold text-[#17243D] dark:text-white">
//                   Pricing and Booking Configuration
//                 </h2>

//                 <p className="mt-1 text-sm text-[#718097] dark:text-[#AAB8CC]">
//                   Configure pricing and booking options for the selected task.
//                 </p>
//               </div>
//             </div>

//             <div className="flex flex-wrap items-center gap-2">
//               <span className="rounded-lg border border-[#DCE5F1] bg-white px-3 py-2 text-xs font-semibold text-[#64748B] dark:border-[#46556C] dark:bg-[#1B293F] dark:text-[#C1CDDC]">
//                 {selectedCategory?.name}
//               </span>

//               <span className="rounded-lg border border-[#DCE5F1] bg-white px-3 py-2 text-xs font-semibold text-[#64748B] dark:border-[#46556C] dark:bg-[#1B293F] dark:text-[#C1CDDC]">
//                 {selectedTask?.name}
//               </span>

//               <span className={`rounded-lg border px-3 py-2 text-xs font-semibold ${statusClass}`}>
//                 {configurationStatus}
//               </span>
//             </div>
//           </div>

//           {loadingConfiguration ? (
//             <div className="flex min-h-64 flex-col items-center justify-center gap-3 p-8">
//               <Loader2
//                 size={32}
//                 className="animate-spin"
//                 style={{ color: 'var(--primary-color)' }}
//               />

//               <p className="text-sm font-medium text-[#718097] dark:text-[#AAB8CC]">
//                 Loading service configuration...
//               </p>
//             </div>
//           ) : (
//             <div className="space-y-7 p-5 md:p-6">
//               {/* Pricing Details */}
//               <div>
//                 <div className="mb-5 flex items-center gap-3">
//                   <div
//                     className="flex h-9 w-9 items-center justify-center rounded-lg"
//                     style={{
//                       backgroundColor: 'var(--primary-color-soft)',
//                       color: 'var(--primary-color)',
//                     }}
//                   >
//                     <Layers3 size={19} />
//                   </div>

//                   <div>
//                     <h3 className="font-bold text-[#17243D] dark:text-white">Pricing Details</h3>

//                     <p className="text-xs text-[#8190A6] dark:text-[#AAB8CC]">
//                       Set the pricing model and service price.
//                     </p>
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
//                   <div>
//                     <label htmlFor="pricingModel" className={labelClass}>
//                       Pricing Model
//                     </label>

//                     <div className="relative">
//                       <select
//                         id="pricingModel"
//                         value={pricingModel}
//                         onChange={(event) => setPricingModel(event.target.value as PricingModel)}
//                         className={`${inputClass} pr-10`}
//                       >
//                         {PRICING_MODELS.map((model) => (
//                           <option key={model} value={model}>
//                             {model}
//                           </option>
//                         ))}
//                       </select>

//                       <ChevronDown
//                         size={17}
//                         className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
//                         style={{ color: 'var(--primary-color)' }}
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label htmlFor="currency" className={labelClass}>
//                       Currency
//                     </label>

//                     <input
//                       id="currency"
//                       type="text"
//                       value={currency}
//                       onChange={(event) => setCurrency(event.target.value)}
//                       maxLength={3}
//                       placeholder="INR"
//                       className={inputClass}
//                     />
//                   </div>

//                   <div>
//                     <label htmlFor="priceMinor" className={labelClass}>
//                       Price (Minor Units / Paise)
//                     </label>

//                     <input
//                       id="priceMinor"
//                       type="number"
//                       min="0"
//                       value={priceMinor}
//                       onChange={(event) => setPriceMinor(event.target.value)}
//                       placeholder="100000"
//                       className={inputClass}
//                     />

//                     <p className="mt-2 text-xs text-[#8190A6] dark:text-[#AAB8CC]">
//                       Example: ₹1,000 = 100000 paise.
//                     </p>
//                   </div>

//                   <div>
//                     <label htmlFor="expectedVersion" className={labelClass}>
//                       Expected Version
//                     </label>

//                     <input
//                       id="expectedVersion"
//                       type="number"
//                       min="0"
//                       value={expectedVersion}
//                       onChange={(event) => setExpectedVersion(event.target.value)}
//                       className={inputClass}
//                     />

//                     <p className="mt-2 text-xs text-[#8190A6] dark:text-[#AAB8CC]">
//                       Backend version control.
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               <div className="border-t border-[#E6ECF4] dark:border-[#34415A]" />

//               {/* Booking Modes */}
//               <div>
//                 <div className="mb-5 flex items-center gap-3">
//                   <div
//                     className="flex h-9 w-9 items-center justify-center rounded-lg"
//                     style={{
//                       backgroundColor: 'var(--primary-color-soft)',
//                       color: 'var(--primary-color)',
//                     }}
//                   >
//                     <CalendarClock size={19} />
//                   </div>

//                   <div>
//                     <h3 className="font-bold text-[#17243D] dark:text-white">Booking Modes</h3>

//                     <p className="text-xs text-[#8190A6] dark:text-[#AAB8CC]">
//                       Select the booking options available for this task.
//                     </p>
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
//                   <label
//                     className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-all ${
//                       supportsInstant
//                         ? 'border-primary bg-primary-soft'
//                         : 'border-[#E1E8F2] bg-[#FAFBFE] hover:border-primary dark:border-[#34415A] dark:bg-[#1B293F]'
//                     }`}
//                   >
//                     <input
//                       type="checkbox"
//                       checked={supportsInstant}
//                       onChange={(event) => setSupportsInstant(event.target.checked)}
//                       className="h-5 w-5 shrink-0 cursor-pointer accent-[var(--primary-color)]"
//                     />

//                     <div
//                       className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm dark:bg-[#293951]"
//                       style={{ color: 'var(--primary-color)' }}
//                     >
//                       <Zap size={21} />
//                     </div>

//                     <div>
//                       <p className="text-sm font-semibold text-[#263653] dark:text-white">
//                         Instant Booking
//                       </p>

//                       <p className="mt-1 text-xs text-[#8190A6] dark:text-[#AAB8CC]">
//                         Allow customers to book immediately.
//                       </p>
//                     </div>
//                   </label>

//                   <label
//                     className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-all ${
//                       supportsScheduled
//                         ? 'border-primary bg-primary-soft'
//                         : 'border-[#E1E8F2] bg-[#FAFBFE] hover:border-primary dark:border-[#34415A] dark:bg-[#1B293F]'
//                     }`}
//                   >
//                     <input
//                       type="checkbox"
//                       checked={supportsScheduled}
//                       onChange={(event) => setSupportsScheduled(event.target.checked)}
//                       className="h-5 w-5 shrink-0 cursor-pointer accent-[var(--primary-color)]"
//                     />

//                     <div
//                       className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm dark:bg-[#293951]"
//                       style={{ color: 'var(--primary-color)' }}
//                     >
//                       <Clock3 size={21} />
//                     </div>

//                     <div>
//                       <p className="text-sm font-semibold text-[#263653] dark:text-white">
//                         Scheduled Booking
//                       </p>

//                       <p className="mt-1 text-xs text-[#8190A6] dark:text-[#AAB8CC]">
//                         Allow customers to schedule bookings.
//                       </p>
//                     </div>
//                   </label>
//                 </div>
//               </div>

//               <div className="border-t border-[#E6ECF4] dark:border-[#34415A]" />

//               {/* Definition Fields */}
//               <div>
//                 <div className="mb-5 flex items-center gap-3">
//                   <div
//                     className="flex h-9 w-9 items-center justify-center rounded-lg"
//                     style={{
//                       backgroundColor: 'var(--primary-color-soft)',
//                       color: 'var(--primary-color)',
//                     }}
//                   >
//                     <Code2 size={19} />
//                   </div>

//                   <div>
//                     <h3 className="font-bold text-[#17243D] dark:text-white">Definition Fields</h3>

//                     <p className="text-xs text-[#8190A6] dark:text-[#AAB8CC]">
//                       Manage task-specific configuration fields.
//                     </p>
//                   </div>
//                 </div>

//                 <div className="overflow-hidden rounded-xl border border-[#DCE4F0] dark:border-[#37445B]">
//                   <div className="flex items-center justify-between border-b border-[#DCE4F0] bg-[#F5F8FD] px-4 py-3 dark:border-[#37445B] dark:bg-[#24334B]">
//                     <div className="flex items-center gap-2">
//                       <Code2 size={16} style={{ color: 'var(--primary-color)' }} />

//                       <span className="text-sm font-semibold text-[#40516C] dark:text-[#D5DFED]">
//                         JSON Editor
//                       </span>
//                     </div>

//                     <span className="rounded-md bg-white px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#718097] dark:bg-[#19263B] dark:text-[#AAB8CC]">
//                       JSON
//                     </span>
//                   </div>

//                   <textarea
//                     id="fieldsJson"
//                     rows={9}
//                     value={fieldsJson}
//                     onChange={(event) => setFieldsJson(event.target.value)}
//                     spellCheck={false}
//                     placeholder="[]"
//                     className="w-full resize-y bg-white px-4 py-4 font-mono text-sm leading-6 text-[#24334B] outline-none transition-colors focus:bg-[#FBFDFF] focus:ring-2 focus:ring-inset focus:ring-[var(--primary-color-soft)] dark:bg-[#18243A] dark:text-[#DCE6F4] dark:focus:bg-[#1B293F]"
//                   />
//                 </div>

//                 <div className="mt-3 flex items-start gap-2 text-xs text-[#718097] dark:text-[#AAB8CC]">
//                   <Info
//                     size={15}
//                     className="mt-0.5 shrink-0"
//                     style={{ color: 'var(--primary-color)' }}
//                   />

//                   <p>
//                     Enter the task-specific configuration fields using the JSON structure agreed
//                     with the backend team.
//                   </p>
//                 </div>
//               </div>

//               {/* Action Buttons */}
//               <div className="flex flex-col gap-3 border-t border-[#E6ECF4] pt-5 dark:border-[#34415A] sm:flex-row sm:flex-wrap">
//                 {/* Save Draft */}
//                 <button
//                   type="button"
//                   onClick={handleSaveDraft}
//                   disabled={saving}
//                   className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-50"
//                   style={{
//                     backgroundColor: 'var(--primary-color)',
//                   }}
//                 >
//                   {saving ? <Loader2 size={17} className="animate-spin" /> : <Save size={17} />}

//                   {saving ? 'Processing...' : 'Save Draft'}
//                 </button>

//                 {/* Publish Revision */}
//                 <button
//                   type="button"
//                   onClick={handlePublish}
//                   disabled={saving || revision === null}
//                   className="inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-all hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-50"
//                   style={{
//                     borderColor: 'var(--primary-color)',
//                     backgroundColor: 'var(--primary-color-soft)',
//                     color: 'var(--primary-color)',
//                   }}
//                 >
//                   <Send size={17} />
//                   Publish Revision
//                 </button>

//                 {/* Deactivate */}
//                 <button
//                   type="button"
//                   onClick={handleDeactivate}
//                   disabled={saving || !configuration}
//                   className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-semibold text-red-600 transition-all hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20"
//                 >
//                   <Power size={17} />
//                   Deactivate
//                 </button>
//               </div>

//               {/* Revision Information */}
//               <div className="flex flex-col gap-3 rounded-xl border border-[#DCE7F5] bg-[#F3F7FD] p-4 dark:border-[#344A67] dark:bg-[#243650] sm:flex-row sm:items-start">
//                 <div
//                   className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white dark:bg-[#1B293F]"
//                   style={{ color: 'var(--primary-color)' }}
//                 >
//                   <Info size={19} />
//                 </div>

//                 <div>
//                   <p className="text-sm font-semibold text-[#263653] dark:text-white">
//                     Current Revision:{' '}
//                     <span style={{ color: 'var(--primary-color)' }}>
//                       {revision ?? 'No draft revision'}
//                     </span>
//                   </p>

//                   <p className="mt-1 text-xs leading-5 text-[#718097] dark:text-[#B0BDD0]">
//                     Publishing a revision does not automatically activate the configuration. Backend
//                     approval policies must still be satisfied.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           )}
//         </section>
//       )}

//       {/* Empty State */}
//       {!selectedCategoryId && (
//         <div
//           className={`${cardClass} flex flex-col items-center justify-center px-5 py-14 text-center`}
//         >
//           <div
//             className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl"
//             style={{
//               backgroundColor: 'var(--primary-color-soft)',
//               color: 'var(--primary-color)',
//             }}
//           >
//             <Settings2 size={30} />
//           </div>

//           <h3 className="text-lg font-bold text-[#17243D] dark:text-white">Select a Category</h3>

//           <p className="mt-2 max-w-md text-sm leading-6 text-[#718097] dark:text-[#AAB8CC]">
//             Choose a category and task above to view and manage its service configuration, pricing
//             details, and booking options.
//           </p>
//         </div>
//       )}
//     </div>
//   )
// }


// import { useCallback, useEffect, useMemo, useState } from 'react'

// import {
//   CalendarClock,
//   CheckCircle2,
//   ChevronDown,
//   Clock3,
//   Code2,
//   Info,
//   Layers3,
//   Loader2,
//   Package,
//   Plus,
//   Power,
//   Save,
//   Send,
//   Settings2,
//   Trash2,
//   XCircle,
//   Zap,
// } from 'lucide-react'

// import axiosClient from '../../api/axiosClient'
// import { ENDPOINTS } from '../../api/endpoints'

// import {
//   createServiceConfigurationDraft,
//   deactivateServiceConfiguration,
//   fetchCategoryTasks,
//   fetchServiceConfiguration,
//   fetchServiceConfigurations,
//   publishServiceConfigurationRevision,
//   updateServiceConfigurationDraft,
// } from '../../services/serviceConfigurationService'

// import type {
//   CategoryOption,
//   ConfigurationField,
//   ConfigurationFieldType,
//   HourlyDuration,
//   PricingModel,
//   ServiceConfiguration,
//   ServiceConfigurationDraftRequest,
//   ServiceConfigurationPackage,
//   ServiceConfigurationRevision,
//   TaskOption,
// } from '../../types/serviceConfiguration.types'

// const PRICING_MODELS: PricingModel[] = [
//   'HOURLY',
//   'FIXED',
//   'QUANTITY',
//   'PACKAGE',
// ]

// const FIELD_TYPES: ConfigurationFieldType[] = [
//   'TEXT',
//   'TEXTAREA',
//   'NUMBER',
//   'SELECT',
//   'MULTI_SELECT',
//   'BOOLEAN',
// ]

// type ApiRecord = Record<string, unknown>

// interface ConfigurationListItem {
//   categoryId: string | number
//   taskId: string | number
//   categoryName: string
//   taskName: string
//   state: string
//   revision: number | null
// }

// const inputClass = `
//   w-full appearance-none rounded-xl
//   border border-[#DCE4F0] dark:border-[#37445B]
//   bg-[#F8FAFE] dark:bg-[#18243A]
//   px-4 py-3
//   text-sm text-[#17243D] dark:text-[#F1F5FC]
//   placeholder:text-[#8A96AA] dark:placeholder:text-[#8997AD]
//   outline-none transition-all duration-200
//   focus:border-[var(--primary-color)]
//   focus:ring-4 focus:ring-[var(--primary-color-soft)]
//   disabled:cursor-not-allowed disabled:opacity-60
// `

// const labelClass = `
//   mb-2 block text-sm font-semibold
//   text-[#263653] dark:text-[#E4EAF5]
// `

// const cardClass = `
//   rounded-2xl
//   border border-[#E1E8F2] dark:border-[#34415A]
//   bg-white dark:bg-[#202D43]
//   shadow-[0_3px_12px_rgba(31,54,88,0.06)]
//   dark:shadow-[0_3px_12px_rgba(0,0,0,0.15)]
// `

// const secondaryButtonClass = `
//   inline-flex items-center justify-center gap-2
//   rounded-xl border border-[#DCE4F0] dark:border-[#46556C]
//   bg-white dark:bg-[#26364E]
//   px-4 py-2.5 text-sm font-semibold
//   text-[#40516C] dark:text-[#E0E8F3]
//   transition-all hover:border-[var(--primary-color)]
//   disabled:cursor-not-allowed disabled:opacity-50
// `

// function isRecord(value: unknown): value is ApiRecord {
//   return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
// }

// function extractArray<T>(value: unknown): T[] {
//   if (Array.isArray(value)) {
//     return value as T[]
//   }

//   if (!isRecord(value)) {
//     return []
//   }

//   if (Array.isArray(value.data)) {
//     return value.data as T[]
//   }

//   if (Array.isArray(value.content)) {
//     return value.content as T[]
//   }

//   if (Array.isArray(value.items)) {
//     return value.items as T[]
//   }

//   if (isRecord(value.data)) {
//     return extractArray<T>(value.data)
//   }

//   if (isRecord(value.result)) {
//     return extractArray<T>(value.result)
//   }

//   return []
// }

// function getErrorMessage(error: unknown): string {
//   if (isRecord(error) && isRecord(error.response)) {
//     const response = error.response
//     const responseData = isRecord(response.data) ? response.data : {}

//     if (response.status === 404) {
//       return 'No service configuration was found for this task yet.'
//     }

//     if (response.status === 409) {
//       return (
//         String(responseData.message ?? '') ||
//         'The configuration has changed. Refresh it and try again.'
//       )
//     }

//     return (
//       String(responseData.message ?? '') ||
//       String(responseData.detail ?? '') ||
//       String(responseData.error ?? '') ||
//       'Something went wrong. Please try again.'
//     )
//   }

//   return error instanceof Error
//     ? error.message
//     : 'Something went wrong. Please try again.'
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
//   items: unknown[],
// ): Array<{ id: string | number; name: string }> {
//   return items
//     .filter(isRecord)
//     .map((item) => ({
//       id: getOptionId(item),
//       name: getOptionName(item),
//     }))
//     .filter(
//       (item): item is { id: string | number; name: string } =>
//         item.id !== null && item.name.length > 0,
//     )
// }

// function getRevision(
//   configuration: ServiceConfiguration | null,
// ): number | null {
//   if (
//     configuration?.revision === undefined ||
//     configuration.revision === null
//   ) {
//     return null
//   }

//   const revision = Number(configuration.revision)

//   return Number.isFinite(revision) ? revision : null
// }

// function getExpectedVersion(
//   configuration: ServiceConfiguration | null,
// ): number {
//   if (!configuration) return 0

//   const version =
//     configuration.expectedVersion ??
//     configuration.version ??
//     configuration.configVersion

//   const parsed = Number(version)

//   return Number.isInteger(parsed) && parsed >= 0 ? parsed : 0
// }

// function toDateTimeLocal(value?: string | null): string {
//   if (!value) return ''

//   const date = new Date(value)

//   if (Number.isNaN(date.getTime())) {
//     return ''
//   }

//   const offset = date.getTimezoneOffset() * 60000

//   return new Date(date.getTime() - offset)
//     .toISOString()
//     .slice(0, 16)
// }

// function toIsoDate(value: string): string | null {
//   if (!value) return null

//   const date = new Date(value)

//   return Number.isNaN(date.getTime())
//     ? null
//     : date.toISOString()
// }

// function makeEmptyField(): ConfigurationField {
//   return {
//     id: `field_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
//     label: '',
//     type: 'TEXT',
//     required: false,
//   }
// }

// function makeEmptyPackage(): ServiceConfigurationPackage {
//   return {
//     id: `package_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
//     name: '',
//     active: true,
//     priceMinor: 0,
//     description: '',
//     displayOrder: 0,
//     estimatedDurationMinutes: undefined,
//     inclusions: [],
//   }
// }

// function getRevisionLabel(revision: ServiceConfigurationRevision): string {
//   const value = revision.revision

//   return value === undefined || value === null
//     ? 'Revision'
//     : `Revision ${value}`
// }

// function normalizeConfigurationList(
//   response: unknown,
// ): ConfigurationListItem[] {
//   return extractArray<unknown>(response)
//     .filter(isRecord)
//     .map((item) => {
//       const categoryId =
//         item.categoryId ??
//         (isRecord(item.category) ? item.category.id : undefined)

//       const taskId =
//         item.taskId ??
//         (isRecord(item.task) ? item.task.id : undefined)

//       const categoryName =
//         item.categoryName ??
//         (isRecord(item.category) ? item.category.name : undefined)

//       const taskName =
//         item.taskName ??
//         (isRecord(item.task) ? item.task.name : undefined)

//       const revision = Number(item.revision)

//       return {
//         categoryId:
//           typeof categoryId === 'string' || typeof categoryId === 'number'
//             ? categoryId
//             : '',
//         taskId:
//           typeof taskId === 'string' || typeof taskId === 'number'
//             ? taskId
//             : '',
//         categoryName:
//           typeof categoryName === 'string' ? categoryName : 'Category',
//         taskName:
//           typeof taskName === 'string' ? taskName : 'Task',
//         state: String(item.state ?? item.status ?? 'UNKNOWN'),
//         revision: Number.isFinite(revision) ? revision : null,
//       }
//     })
//     .filter((item) => item.categoryId !== '' && item.taskId !== '')
// }

// export default function ServiceConfigurations() {
//   const [categories, setCategories] = useState<CategoryOption[]>([])
//   const [tasks, setTasks] = useState<TaskOption[]>([])
//   const [configurationList, setConfigurationList] = useState<
//     ConfigurationListItem[]
//   >([])

//   const [selectedCategoryId, setSelectedCategoryId] = useState('')
//   const [selectedTaskId, setSelectedTaskId] = useState('')

//   const [configuration, setConfiguration] =
//     useState<ServiceConfiguration | null>(null)

//   const [revisions, setRevisions] = useState<
//     ServiceConfigurationRevision[]
//   >([])

//   const [pricingModel, setPricingModel] =
//     useState<PricingModel>('FIXED')

//   const [currency, setCurrency] = useState('INR')

//   // FIXED
//   const [priceMinor, setPriceMinor] = useState('0')

//   // HOURLY
//   const [duration, setDuration] = useState<HourlyDuration>({
//     minimum: 1,
//     maximum: 8,
//     step: 1,
//     defaultValue: 1,
//     unitLabel: 'hours',
//   })

//   // QUANTITY
//   // The backend audit does not specify the nested quantity structure.
//   // Keep this JSON editable rather than inventing its property names.
//   const [quantityJson, setQuantityJson] = useState('{}')
//   const [unitPriceMinor, setUnitPriceMinor] = useState('0')

//   // PACKAGE
//   const [packages, setPackages] = useState<
//     ServiceConfigurationPackage[]
//   >([])

//   // Optional non-hourly execution duration
//   const [executionDurationHours, setExecutionDurationHours] =
//     useState('')

//   // Custom fields
//   const [fields, setFields] = useState<ConfigurationField[]>([])

//   const [supportsInstant, setSupportsInstant] = useState(true)
//   const [supportsScheduled, setSupportsScheduled] = useState(true)

//   const [effectiveFrom, setEffectiveFrom] = useState('')
//   const [effectiveUntil, setEffectiveUntil] = useState('')

//   const [expectedVersion, setExpectedVersion] = useState(0)

//   const [loadingCategories, setLoadingCategories] = useState(false)
//   const [loadingTasks, setLoadingTasks] = useState(false)
//   const [loadingConfiguration, setLoadingConfiguration] = useState(false)
//   const [loadingList, setLoadingList] = useState(false)

//   const [saving, setSaving] = useState(false)

//   const [error, setError] = useState('')
//   const [message, setMessage] = useState('')

//   const selectedCategory = useMemo(
//     () =>
//       categories.find(
//         (category) => String(category.id) === selectedCategoryId,
//       ),
//     [categories, selectedCategoryId],
//   )

//   const selectedTask = useMemo(
//     () =>
//       tasks.find((task) => String(task.id) === selectedTaskId),
//     [tasks, selectedTaskId],
//   )

//   const revision = getRevision(configuration)

//   const configurationStatus =
//     configuration?.state ||
//     (configuration?.active ? 'ACTIVE' : 'NOT CONFIGURED')

//   const statusUpper = configurationStatus.toUpperCase()

//   const statusIsActive = statusUpper === 'ACTIVE'

//   const statusIsPending =
//     statusUpper.includes('PENDING') ||
//     statusUpper.includes('REVIEW')

//   const statusClass = statusIsActive
//     ? 'border-green-200 bg-green-50 text-green-700 dark:border-green-500/30 dark:bg-green-500/10 dark:text-green-400'
//     : statusIsPending
//       ? 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-400'
//       : 'border-[#E0E6EF] bg-[#F1F4F9] text-[#64748B] dark:border-[#45536A] dark:bg-[#303D53] dark:text-[#B5C1D3]'

//   const resetConfigurationForm = useCallback(() => {
//     setConfiguration(null)
//     setRevisions([])
//     setPricingModel('FIXED')
//     setCurrency('INR')
//     setPriceMinor('0')

//     setDuration({
//       minimum: 1,
//       maximum: 8,
//       step: 1,
//       defaultValue: 1,
//       unitLabel: 'hours',
//     })

//     setQuantityJson('{}')
//     setUnitPriceMinor('0')
//     setPackages([])
//     setExecutionDurationHours('')
//     setFields([])

//     setSupportsInstant(true)
//     setSupportsScheduled(true)

//     setEffectiveFrom('')
//     setEffectiveUntil('')
//     setExpectedVersion(0)
//   }, [])

//   const refreshConfigurationList = useCallback(async () => {
//     try {
//       setLoadingList(true)

//       const result = await fetchServiceConfigurations()

//       setConfigurationList(normalizeConfigurationList(result))
//     } catch (err) {
//       setError(getErrorMessage(err))
//     } finally {
//       setLoadingList(false)
//     }
//   }, [])

//   const loadConfigurationDetail = useCallback(
//     async (categoryId: string, taskId: string) => {
//       resetConfigurationForm()

//       if (!categoryId || !taskId) return

//       try {
//         setLoadingConfiguration(true)
//         setError('')
//         setMessage('')

//         const result = await fetchServiceConfiguration(
//           categoryId,
//           taskId,
//         )

//         const config = result.configuration

//         setConfiguration(config)
//         setRevisions(result.revisions ?? [])

//         if (!config) return

//         const model = String(
//           config.pricingModel ?? 'FIXED',
//         ).toUpperCase() as PricingModel

//         setPricingModel(
//           PRICING_MODELS.includes(model) ? model : 'FIXED',
//         )

//         setCurrency(config.definition?.currency ?? 'INR')

//         setPriceMinor(
//           String(config.definition?.priceMinor ?? 0),
//         )

//         const savedDuration = config.definition?.duration

//         if (savedDuration && typeof savedDuration === 'object') {
//           setDuration({
//             minimum: Number(savedDuration.minimum ?? 1),
//             maximum: Number(savedDuration.maximum ?? 8),
//             step: Number(savedDuration.step ?? 1),
//             defaultValue: Number(savedDuration.defaultValue ?? 1),
//             unitLabel: String(savedDuration.unitLabel ?? 'hours'),
//           })
//         }

//         setQuantityJson(
//           JSON.stringify(config.definition?.quantity ?? {}, null, 2),
//         )

//         setUnitPriceMinor(
//           String(config.definition?.unitPriceMinor ?? 0),
//         )

//         setPackages(
//           Array.isArray(config.definition?.packages)
//             ? config.definition.packages
//             : [],
//         )

//         setExecutionDurationHours(
//           config.definition?.executionDurationHours === undefined
//             ? ''
//             : String(config.definition.executionDurationHours),
//         )

//         const savedFields = Array.isArray(config.definition?.fields)
//           ? config.definition.fields
//           : []

//         setFields(
//           savedFields.filter(isRecord).map((field, index) => ({
//             id: String(field.id ?? `field_${index + 1}`),
//             label: String(field.label ?? ''),
//             type: FIELD_TYPES.includes(
//               String(field.type).toUpperCase() as ConfigurationFieldType,
//             )
//               ? (String(field.type).toUpperCase() as ConfigurationFieldType)
//               : 'TEXT',
//             required: Boolean(field.required),
//             ...(Array.isArray(field.options)
//               ? {
//                   options: field.options.map(String),
//                 }
//               : {}),
//           })),
//         )

//         setSupportsInstant(Boolean(config.supportsInstant))
//         setSupportsScheduled(Boolean(config.supportsScheduled))

//         setEffectiveFrom(toDateTimeLocal(config.effectiveFrom))
//         setEffectiveUntil(toDateTimeLocal(config.effectiveUntil))

//         setExpectedVersion(getExpectedVersion(config))
//       } catch (err) {
//         setError(getErrorMessage(err))
//       } finally {
//         setLoadingConfiguration(false)
//       }
//     },
//     [resetConfigurationForm],
//   )

//   // Load categories.
//   useEffect(() => {
//     let active = true

//     async function loadCategories() {
//       try {
//         setLoadingCategories(true)

//         const response = await axiosClient.get(
//           ENDPOINTS.categories.list,
//         )

//         if (!active) return

//         const responseData =
//           isRecord(response) && 'data' in response
//             ? response.data
//             : response

//         setCategories(
//           normalizeOptions(extractArray<unknown>(responseData)),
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

//   // Load the backend configuration list.
//   useEffect(() => {
//     void refreshConfigurationList()
//   }, [refreshConfigurationList])

//   // Load tasks when category changes.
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

//         const response = await fetchCategoryTasks(
//           selectedCategoryId,
//         )

//         if (!active) return

//         setTasks(
//           normalizeOptions(extractArray<unknown>(response)),
//         )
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
//   }, [selectedCategoryId, resetConfigurationForm])

//   // Load detail and revisions when task changes.
//   useEffect(() => {
//     void loadConfigurationDetail(
//       selectedCategoryId,
//       selectedTaskId,
//     )
//   }, [
//     selectedCategoryId,
//     selectedTaskId,
//     loadConfigurationDetail,
//   ])

//   function updateField(
//     index: number,
//     updates: Partial<ConfigurationField>,
//   ) {
//     setFields((current) =>
//       current.map((field, fieldIndex) =>
//         fieldIndex === index
//           ? { ...field, ...updates }
//           : field,
//       ),
//     )
//   }

//   function addField() {
//     if (fields.length >= 100) {
//       setError('A maximum of 100 custom fields is allowed.')
//       return
//     }

//     setFields((current) => [...current, makeEmptyField()])
//     setError('')
//   }

//   function removeField(index: number) {
//     setFields((current) =>
//       current.filter((_, fieldIndex) => fieldIndex !== index),
//     )
//   }

//   function updatePackage(
//     index: number,
//     updates: Partial<ServiceConfigurationPackage>,
//   ) {
//     setPackages((current) =>
//       current.map((item, itemIndex) =>
//         itemIndex === index
//           ? { ...item, ...updates }
//           : item,
//       ),
//     )
//   }

//   function validateFields(): boolean {
//     const ids = new Set<string>()

//     for (const field of fields) {
//       if (!field.id.trim()) {
//         setError('Every custom field must have an ID.')
//         return false
//       }

//       if (!field.label.trim()) {
//         setError('Every custom field must have a label.')
//         return false
//       }

//       if (ids.has(field.id.trim())) {
//         setError(`Duplicate custom field ID: ${field.id}`)
//         return false
//       }

//       ids.add(field.id.trim())

//       if (!FIELD_TYPES.includes(field.type)) {
//         setError(`Invalid field type for ${field.label}.`)
//         return false
//       }

//       if (
//         (field.type === 'SELECT' ||
//           field.type === 'MULTI_SELECT') &&
//         (!field.options || field.options.length === 0)
//       ) {
//         setError(
//           `Please add at least one option for ${field.label}.`,
//         )
//         return false
//       }
//     }

//     return true
//   }

//   function buildPayload(): ServiceConfigurationDraftRequest | null {
//     if (!selectedCategoryId || !selectedTaskId) {
//       setError('Please select a category and task.')
//       return null
//     }

//     if (!/^[A-Z]{3}$/.test(currency.trim().toUpperCase())) {
//       setError('Currency must be a valid 3-letter code, such as INR.')
//       return null
//     }

//     if (!supportsInstant && !supportsScheduled) {
//       setError('Select at least one booking mode.')
//       return null
//     }

//     if (
//       effectiveFrom &&
//       effectiveUntil &&
//       new Date(effectiveFrom).getTime() >=
//         new Date(effectiveUntil).getTime()
//     ) {
//       setError('Effective Until must be later than Effective From.')
//       return null
//     }

//     if (!validateFields()) return null

//     const parsedVersion = Number(expectedVersion)

//     if (
//       !Number.isInteger(parsedVersion) ||
//       parsedVersion < 0
//     ) {
//       setError('The configuration version is invalid. Reload the configuration.')
//       return null
//     }

//     const definition: ServiceConfigurationDraftRequest['definition'] = {
//       currency: currency.trim().toUpperCase(),
//       fields: fields.map((field) => ({
//         ...field,
//         id: field.id.trim(),
//         label: field.label.trim(),
//         ...(field.type === 'SELECT' ||
//         field.type === 'MULTI_SELECT'
//           ? { options: field.options ?? [] }
//           : { options: undefined }),
//       })),
//     }

//     const optionalExecutionDuration = Number(
//       executionDurationHours,
//     )

//     if (
//       executionDurationHours.trim() &&
//       (!Number.isFinite(optionalExecutionDuration) ||
//         optionalExecutionDuration <= 0)
//     ) {
//       setError('Execution duration must be greater than zero.')
//       return null
//     }

//     if (
//       executionDurationHours.trim() &&
//       pricingModel !== 'HOURLY'
//     ) {
//       definition.executionDurationHours =
//         optionalExecutionDuration
//     }

//     if (pricingModel === 'HOURLY') {
//       const values = [
//         duration.minimum,
//         duration.maximum,
//         duration.step,
//         duration.defaultValue,
//       ]

//       if (
//         values.some((value) => !Number.isFinite(value)) ||
//         duration.minimum <= 0 ||
//         duration.maximum < duration.minimum ||
//         duration.step <= 0 ||
//         duration.defaultValue < duration.minimum ||
//         duration.defaultValue > duration.maximum ||
//         !duration.unitLabel.trim()
//       ) {
//         setError('Please enter valid hourly duration settings.')
//         return null
//       }

//       const stepCount =
//         (duration.defaultValue - duration.minimum) /
//         duration.step

//       if (Math.abs(stepCount - Math.round(stepCount)) > 0.000001) {
//         setError(
//           'Default duration must align with the configured duration step.',
//         )
//         return null
//       }

//       definition.duration = {
//         minimum: duration.minimum,
//         maximum: duration.maximum,
//         step: duration.step,
//         defaultValue: duration.defaultValue,
//         unitLabel: duration.unitLabel.trim(),
//       }
//     }

//     if (pricingModel === 'FIXED') {
//       const price = Number(priceMinor)

//       if (!Number.isSafeInteger(price) || price < 0) {
//         setError('Enter a valid fixed price in minor currency units.')
//         return null
//       }

//       definition.priceMinor = price
//     }

//     if (pricingModel === 'QUANTITY') {
//       const unitPrice = Number(unitPriceMinor)

//       if (!Number.isSafeInteger(unitPrice) || unitPrice < 0) {
//         setError('Enter a valid unit price in minor currency units.')
//         return null
//       }

//       try {
//         definition.quantity = JSON.parse(quantityJson)
//       } catch {
//         setError('Quantity must contain valid JSON.')
//         return null
//       }

//       definition.unitPriceMinor = unitPrice
//     }

//     if (pricingModel === 'PACKAGE') {
//       if (packages.length === 0) {
//         setError('Add at least one package.')
//         return null
//       }

//       for (const item of packages) {
//         if (!item.id.trim() || !item.name.trim()) {
//           setError('Every package must have an ID and a name.')
//           return null
//         }

//         if (
//           !Number.isSafeInteger(Number(item.priceMinor)) ||
//           Number(item.priceMinor) < 0
//         ) {
//           setError(`Enter a valid price for package "${item.name}".`)
//           return null
//         }
//       }

//       definition.packages = packages.map((item, index) => ({
//         id: item.id.trim(),
//         name: item.name.trim(),
//         active: Boolean(item.active),
//         priceMinor: Number(item.priceMinor),
//         ...(item.description?.trim()
//           ? { description: item.description.trim() }
//           : {}),
//         displayOrder: Number(item.displayOrder ?? index),
//         ...(item.estimatedDurationMinutes !== undefined &&
//         Number.isFinite(Number(item.estimatedDurationMinutes))
//           ? {
//               estimatedDurationMinutes: Number(
//                 item.estimatedDurationMinutes,
//               ),
//             }
//           : {}),
//         ...(item.inclusions?.length
//           ? { inclusions: item.inclusions }
//           : {}),
//       }))
//     }

//     return {
//       pricingModel,
//       definition,
//       supportsInstant,
//       supportsScheduled,
//       effectiveFrom: toIsoDate(effectiveFrom),
//       effectiveUntil: toIsoDate(effectiveUntil),
//       expectedVersion: parsedVersion,
//     }
//   }

//   async function handleSaveDraft() {
//     const payload = buildPayload()

//     if (!payload) return

//     try {
//       setSaving(true)
//       setError('')
//       setMessage('')

//       const currentRevision = getRevision(configuration)

//       const result =
//         currentRevision !== null
//           ? await updateServiceConfigurationDraft(
//               selectedCategoryId,
//               selectedTaskId,
//               currentRevision,
//               payload,
//             )
//           : await createServiceConfigurationDraft(
//               selectedCategoryId,
//               selectedTaskId,
//               payload,
//             )

//       setConfiguration(result)
//       setExpectedVersion(getExpectedVersion(result))

//       await loadConfigurationDetail(
//         selectedCategoryId,
//         selectedTaskId,
//       )

//       await refreshConfigurationList()

//       setMessage('Service configuration draft saved successfully.')
//     } catch (err) {
//       setError(getErrorMessage(err))
//     } finally {
//       setSaving(false)
//     }
//   }

//   async function handlePublish() {
//     if (!configuration || revision === null) {
//       setError('Please save a draft before publishing.')
//       return
//     }

//     if (
//       !window.confirm(
//         'Are you sure you want to publish this revision?',
//       )
//     ) {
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
//         {
//           expectedVersion,
//         },
//       )

//       await loadConfigurationDetail(
//         selectedCategoryId,
//         selectedTaskId,
//       )

//       await refreshConfigurationList()

//       setMessage(
//         'Publish request submitted successfully. Activation may require approval.',
//       )
//     } catch (err) {
//       setError(getErrorMessage(err))
//     } finally {
//       setSaving(false)
//     }
//   }

//   async function handleDeactivate() {
//     if (!configuration) {
//       setError('There is no configuration to deactivate.')
//       return
//     }

//     if (
//       !window.confirm(
//         'Are you sure you want to deactivate this service configuration?',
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
//         selectedTaskId,
//         {
//           expectedVersion,
//         },
//       )

//       await loadConfigurationDetail(
//         selectedCategoryId,
//         selectedTaskId,
//       )

//       await refreshConfigurationList()

//       setMessage('Service configuration deactivated successfully.')
//     } catch (err) {
//       setError(getErrorMessage(err))
//     } finally {
//       setSaving(false)
//     }
//   }

//   function handleListItemSelect(item: ConfigurationListItem) {
//     setSelectedCategoryId(String(item.categoryId))
//     setSelectedTaskId(String(item.taskId))
//   }

//   return (
//     <div className="min-h-full space-y-6 bg-[#F3F7FD] p-4 dark:bg-[#17243A] md:p-6">
//       {/* Page Header */}
//       <div className="relative overflow-hidden rounded-2xl border border-[#E2EAF5] bg-gradient-to-r from-white via-[#F4F8FF] to-[#EAF2FF] p-5 dark:border-[#34445E] dark:from-[#202D43] dark:via-[#202D43] dark:to-[#263954] md:p-6">
//         <div
//           className="pointer-events-none absolute -right-10 -top-20 h-56 w-56 rounded-full blur-3xl"
//           style={{ backgroundColor: 'var(--primary-color-soft)' }}
//         />

//         <div className="relative flex items-center gap-4">
//           <div
//             className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
//             style={{
//               backgroundColor: 'var(--primary-color-soft)',
//               color: 'var(--primary-color)',
//             }}
//           >
//             <Settings2 size={28} strokeWidth={2.2} />
//           </div>

//           <div>
//             <h1 className="text-2xl font-bold tracking-tight text-[#14233D] dark:text-white">
//               Service Configurations
//             </h1>

//             <p className="mt-1 text-sm text-[#65738B] dark:text-[#AAB8CC]">
//               Manage task pricing, booking modes, effective dates, and revisions.
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Error */}
//       {error && (
//         <div
//           role="alert"
//           className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
//         >
//           <XCircle size={19} className="mt-0.5 shrink-0" />
//           <p>{error}</p>
//         </div>
//       )}

//       {/* Success */}
//       {message && (
//         <div
//           role="status"
//           className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700 dark:border-green-500/30 dark:bg-green-500/10 dark:text-green-300"
//         >
//           <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
//           <p>{message}</p>
//         </div>
//       )}

//       {/* Existing Configuration List */}
//       <section className={`${cardClass} p-5 md:p-6`}>
//         <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
//           <div className="flex items-center gap-3">
//             <div
//               className="flex h-10 w-10 items-center justify-center rounded-xl"
//               style={{
//                 backgroundColor: 'var(--primary-color-soft)',
//                 color: 'var(--primary-color)',
//               }}
//             >
//               <Layers3 size={21} />
//             </div>

//             <div>
//               <h2 className="text-lg font-bold text-[#17243D] dark:text-white">
//                 Existing Configurations
//               </h2>

//               <p className="mt-0.5 text-sm text-[#718097] dark:text-[#AAB8CC]">
//                 Configurations returned by the backend list endpoint.
//               </p>
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={() => void refreshConfigurationList()}
//             disabled={loadingList}
//             className={secondaryButtonClass}
//           >
//             {loadingList ? (
//               <Loader2 size={16} className="animate-spin" />
//             ) : (
//               <Layers3 size={16} />
//             )}
//             Refresh List
//           </button>
//         </div>

//         {loadingList ? (
//           <div className="flex items-center gap-2 py-5 text-sm text-[#718097] dark:text-[#AAB8CC]">
//             <Loader2 size={17} className="animate-spin" />
//             Loading configurations...
//           </div>
//         ) : configurationList.length === 0 ? (
//           <p className="rounded-xl border border-dashed border-[#DCE4F0] bg-[#F8FAFE] px-4 py-5 text-sm text-[#718097] dark:border-[#46556C] dark:bg-[#18243A] dark:text-[#AAB8CC]">
//             No existing configurations were returned. You can select a category and task below to create a draft.
//           </p>
//         ) : (
//           <div className="overflow-x-auto rounded-xl border border-[#E1E8F2] dark:border-[#34415A]">
//             <table className="w-full min-w-[600px] text-left text-sm">
//               <thead className="bg-[#F5F8FD] text-xs uppercase tracking-wide text-[#718097] dark:bg-[#26364E] dark:text-[#B5C1D3]">
//                 <tr>
//                   <th className="px-4 py-3 font-semibold">Category</th>
//                   <th className="px-4 py-3 font-semibold">Task</th>
//                   <th className="px-4 py-3 font-semibold">Status</th>
//                   <th className="px-4 py-3 font-semibold">Revision</th>
//                   <th className="px-4 py-3 text-right font-semibold">Action</th>
//                 </tr>
//               </thead>

//               <tbody className="divide-y divide-[#E8EDF5] dark:divide-[#34415A]">
//                 {configurationList.map((item, index) => (
//                   <tr
//                     key={`${item.categoryId}-${item.taskId}-${index}`}
//                     className="bg-white dark:bg-[#202D43]"
//                   >
//                     <td className="px-4 py-3 font-semibold text-[#263653] dark:text-white">
//                       {item.categoryName}
//                     </td>

//                     <td className="px-4 py-3 text-[#52627B] dark:text-[#C4D0DF]">
//                       {item.taskName}
//                     </td>

//                     <td className="px-4 py-3">
//                       <span className="rounded-lg border border-[#E0E6EF] bg-[#F1F4F9] px-2.5 py-1 text-xs font-semibold text-[#64748B] dark:border-[#45536A] dark:bg-[#303D53] dark:text-[#B5C1D3]">
//                         {item.state}
//                       </span>
//                     </td>

//                     <td className="px-4 py-3 text-[#52627B] dark:text-[#C4D0DF]">
//                       {item.revision ?? '—'}
//                     </td>

//                     <td className="px-4 py-3 text-right">
//                       <button
//                         type="button"
//                         onClick={() => handleListItemSelect(item)}
//                         className="rounded-lg px-3 py-2 text-xs font-bold transition-colors hover:bg-[#F0F4FB] dark:hover:bg-[#30415B]"
//                         style={{ color: 'var(--primary-color)' }}
//                       >
//                         Open
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </section>

//       {/* Category and Task Selection */}
//       <section className={`${cardClass} p-5 md:p-6`}>
//         <div className="mb-5 flex items-center gap-3">
//           <div
//             className="flex h-10 w-10 items-center justify-center rounded-xl"
//             style={{
//               backgroundColor: 'var(--primary-color-soft)',
//               color: 'var(--primary-color)',
//             }}
//           >
//             <Layers3 size={21} />
//           </div>

//           <div>
//             <h2 className="text-lg font-bold text-[#17243D] dark:text-white">
//               Select Category and Task
//             </h2>

//             <p className="mt-0.5 text-sm text-[#718097] dark:text-[#AAB8CC]">
//               Choose the service category and task to manage its configuration.
//             </p>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
//           <div>
//             <label htmlFor="category" className={labelClass}>
//               Category <span className="text-red-500">*</span>
//             </label>

//             <div className="relative">
//               <select
//                 id="category"
//                 value={selectedCategoryId}
//                 onChange={(event) =>
//                   setSelectedCategoryId(event.target.value)
//                 }
//                 disabled={loadingCategories}
//                 className={`${inputClass} pr-11`}
//               >
//                 <option value="">
//                   {loadingCategories
//                     ? 'Loading categories...'
//                     : 'Select category'}
//                 </option>

//                 {categories.map((category) => (
//                   <option
//                     key={category.id}
//                     value={String(category.id)}
//                   >
//                     {category.name}
//                   </option>
//                 ))}
//               </select>

//               <ChevronDown
//                 size={18}
//                 className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
//                 style={{ color: 'var(--primary-color)' }}
//               />
//             </div>
//           </div>

//           <div>
//             <label htmlFor="task" className={labelClass}>
//               Task <span className="text-red-500">*</span>
//             </label>

//             <div className="relative">
//               <select
//                 id="task"
//                 value={selectedTaskId}
//                 onChange={(event) =>
//                   setSelectedTaskId(event.target.value)
//                 }
//                 disabled={!selectedCategoryId || loadingTasks}
//                 className={`${inputClass} pr-11`}
//               >
//                 <option value="">
//                   {loadingTasks ? 'Loading tasks...' : 'Select task'}
//                 </option>

//                 {tasks.map((task) => (
//                   <option key={task.id} value={String(task.id)}>
//                     {task.name}
//                   </option>
//                 ))}
//               </select>

//               <ChevronDown
//                 size={18}
//                 className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
//                 style={{ color: 'var(--primary-color)' }}
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Configuration Form */}
//       {selectedCategoryId && selectedTaskId && (
//         <section className={`${cardClass} overflow-hidden`}>
//           <div className="flex flex-col justify-between gap-4 border-b border-[#E6ECF4] bg-[#F8FAFE] p-5 dark:border-[#34415A] dark:bg-[#24334B] sm:flex-row sm:items-center md:p-6">
//             <div className="flex items-center gap-3">
//               <div
//                 className="flex h-11 w-11 items-center justify-center rounded-xl"
//                 style={{
//                   backgroundColor: 'var(--primary-color-soft)',
//                   color: 'var(--primary-color)',
//                 }}
//               >
//                 <Settings2 size={23} />
//               </div>

//               <div>
//                 <h2 className="text-lg font-bold text-[#17243D] dark:text-white">
//                   Pricing and Booking Configuration
//                 </h2>

//                 <p className="mt-1 text-sm text-[#718097] dark:text-[#AAB8CC]">
//                   Configure pricing, custom fields, and booking options.
//                 </p>
//               </div>
//             </div>

//             <div className="flex flex-wrap items-center gap-2">
//               <span className="rounded-lg border border-[#DCE5F1] bg-white px-3 py-2 text-xs font-semibold text-[#64748B] dark:border-[#46556C] dark:bg-[#1B293F] dark:text-[#C1CDDC]">
//                 {selectedCategory?.name}
//               </span>

//               <span className="rounded-lg border border-[#DCE5F1] bg-white px-3 py-2 text-xs font-semibold text-[#64748B] dark:border-[#46556C] dark:bg-[#1B293F] dark:text-[#C1CDDC]">
//                 {selectedTask?.name}
//               </span>

//               <span className={`rounded-lg border px-3 py-2 text-xs font-semibold ${statusClass}`}>
//                 {configurationStatus}
//               </span>
//             </div>
//           </div>

//           {loadingConfiguration ? (
//             <div className="flex min-h-64 flex-col items-center justify-center gap-3 p-8">
//               <Loader2
//                 size={32}
//                 className="animate-spin"
//                 style={{ color: 'var(--primary-color)' }}
//               />

//               <p className="text-sm font-medium text-[#718097] dark:text-[#AAB8CC]">
//                 Loading configuration and revision history...
//               </p>
//             </div>
//           ) : (
//             <div className="space-y-7 p-5 md:p-6">
//               {/* Pricing Model */}
//               <div>
//                 <div className="mb-5 flex items-center gap-3">
//                   <div
//                     className="flex h-9 w-9 items-center justify-center rounded-lg"
//                     style={{
//                       backgroundColor: 'var(--primary-color-soft)',
//                       color: 'var(--primary-color)',
//                     }}
//                   >
//                     <Layers3 size={19} />
//                   </div>

//                   <div>
//                     <h3 className="font-bold text-[#17243D] dark:text-white">
//                       Pricing Details
//                     </h3>

//                     <p className="text-xs text-[#8190A6] dark:text-[#AAB8CC]">
//                       Select the pricing model and configure its required values.
//                     </p>
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
//                   <div>
//                     <label htmlFor="pricingModel" className={labelClass}>
//                       Pricing Model
//                     </label>

//                     <div className="relative">
//                       <select
//                         id="pricingModel"
//                         value={pricingModel}
//                         onChange={(event) =>
//                           setPricingModel(
//                             event.target.value as PricingModel,
//                           )
//                         }
//                         className={`${inputClass} pr-10`}
//                       >
//                         {PRICING_MODELS.map((model) => (
//                           <option key={model} value={model}>
//                             {model}
//                           </option>
//                         ))}
//                       </select>

//                       <ChevronDown
//                         size={17}
//                         className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
//                         style={{ color: 'var(--primary-color)' }}
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label htmlFor="currency" className={labelClass}>
//                       Currency (3 letters)
//                     </label>

//                     <input
//                       id="currency"
//                       type="text"
//                       value={currency}
//                       onChange={(event) =>
//                         setCurrency(event.target.value.toUpperCase())
//                       }
//                       maxLength={3}
//                       placeholder="INR"
//                       className={inputClass}
//                     />
//                   </div>

//                   {pricingModel === 'FIXED' && (
//                     <div>
//                       <label htmlFor="priceMinor" className={labelClass}>
//                         Fixed Price (Minor Units)
//                       </label>

//                       <input
//                         id="priceMinor"
//                         type="number"
//                         min="0"
//                         step="1"
//                         value={priceMinor}
//                         onChange={(event) =>
//                           setPriceMinor(event.target.value)
//                         }
//                         className={inputClass}
//                       />

//                       <p className="mt-2 text-xs text-[#8190A6] dark:text-[#AAB8CC]">
//                         Example: ₹1,000 = 100000 paise.
//                       </p>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {/* HOURLY */}
//               {pricingModel === 'HOURLY' && (
//                 <div className="rounded-xl border border-[#DCE7F5] bg-[#F7FAFF] p-4 dark:border-[#344A67] dark:bg-[#243650]">
//                   <div className="mb-4 flex items-center gap-2">
//                     <Clock3
//                       size={19}
//                       style={{ color: 'var(--primary-color)' }}
//                     />

//                     <h3 className="font-bold text-[#263653] dark:text-white">
//                       Hourly Duration
//                     </h3>
//                   </div>

//                   <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
//                     {(
//                       [
//                         ['minimum', 'Minimum'],
//                         ['maximum', 'Maximum'],
//                         ['step', 'Step'],
//                         ['defaultValue', 'Default Value'],
//                       ] as const
//                     ).map(([key, label]) => (
//                       <div key={key}>
//                         <label className={labelClass}>{label}</label>

//                         <input
//                           type="number"
//                           min="0.01"
//                           step="0.01"
//                           value={duration[key]}
//                           onChange={(event) =>
//                             setDuration((current) => ({
//                               ...current,
//                               [key]: Number(event.target.value),
//                             }))
//                           }
//                           className={inputClass}
//                         />
//                       </div>
//                     ))}

//                     <div>
//                       <label className={labelClass}>Unit Label</label>

//                       <input
//                         type="text"
//                         value={duration.unitLabel}
//                         onChange={(event) =>
//                           setDuration((current) => ({
//                             ...current,
//                             unitLabel: event.target.value,
//                           }))
//                         }
//                         placeholder="hours"
//                         className={inputClass}
//                       />
//                     </div>
//                   </div>

//                   <p className="mt-3 text-xs text-[#718097] dark:text-[#B5C1D3]">
//                     The default value must fall between minimum and maximum and align with the configured step.
//                   </p>
//                 </div>
//               )}

//               {/* QUANTITY */}
//               {pricingModel === 'QUANTITY' && (
//                 <div className="rounded-xl border border-[#DCE7F5] bg-[#F7FAFF] p-4 dark:border-[#344A67] dark:bg-[#243650]">
//                   <div className="mb-4 flex items-center gap-2">
//                     <Layers3
//                       size={19}
//                       style={{ color: 'var(--primary-color)' }}
//                     />

//                     <h3 className="font-bold text-[#263653] dark:text-white">
//                       Quantity Pricing
//                     </h3>
//                   </div>

//                   <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
//                     <div>
//                       <label
//                         htmlFor="unitPriceMinor"
//                         className={labelClass}
//                       >
//                         Unit Price (Minor Units)
//                       </label>

//                       <input
//                         id="unitPriceMinor"
//                         type="number"
//                         min="0"
//                         step="1"
//                         value={unitPriceMinor}
//                         onChange={(event) =>
//                           setUnitPriceMinor(event.target.value)
//                         }
//                         className={inputClass}
//                       />
//                     </div>
//                   </div>

//                   <div className="mt-4">
//                     <label htmlFor="quantityJson" className={labelClass}>
//                       Quantity Definition (JSON)
//                     </label>

//                     <textarea
//                       id="quantityJson"
//                       rows={6}
//                       value={quantityJson}
//                       onChange={(event) =>
//                         setQuantityJson(event.target.value)
//                       }
//                       spellCheck={false}
//                       className="w-full rounded-xl border border-[#DCE4F0] bg-white px-4 py-3 font-mono text-sm leading-6 text-[#24334B] outline-none focus:border-[var(--primary-color)] dark:border-[#37445B] dark:bg-[#18243A] dark:text-[#DCE6F4]"
//                     />

//                     <p className="mt-2 text-xs text-[#718097] dark:text-[#B5C1D3]">
//                       Enter the quantity object using the exact property structure supported by the backend.
//                     </p>
//                   </div>
//                 </div>
//               )}

//               {/* PACKAGE */}
//               {pricingModel === 'PACKAGE' && (
//                 <div className="rounded-xl border border-[#DCE7F5] bg-[#F7FAFF] p-4 dark:border-[#344A67] dark:bg-[#243650]">
//                   <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
//                     <div className="flex items-center gap-2">
//                       <Package
//                         size={19}
//                         style={{ color: 'var(--primary-color)' }}
//                       />

//                       <h3 className="font-bold text-[#263653] dark:text-white">
//                         Packages
//                       </h3>
//                     </div>

//                     <button
//                       type="button"
//                       onClick={() =>
//                         setPackages((current) => [
//                           ...current,
//                           makeEmptyPackage(),
//                         ])
//                       }
//                       className={secondaryButtonClass}
//                     >
//                       <Plus size={16} />
//                       Add Package
//                     </button>
//                   </div>

//                   {packages.length === 0 && (
//                     <p className="rounded-xl border border-dashed border-[#DCE4F0] bg-white p-5 text-sm text-[#718097] dark:border-[#46556C] dark:bg-[#1B293F] dark:text-[#AAB8CC]">
//                       No packages added yet. Add a package to configure package pricing.
//                     </p>
//                   )}

//                   <div className="space-y-4">
//                     {packages.map((item, index) => (
//                       <div
//                         key={item.id}
//                         className="rounded-xl border border-[#DCE4F0] bg-white p-4 dark:border-[#46556C] dark:bg-[#1B293F]"
//                       >
//                         <div className="mb-4 flex items-center justify-between">
//                           <p className="text-sm font-bold text-[#263653] dark:text-white">
//                             Package {index + 1}
//                           </p>

//                           <button
//                             type="button"
//                             onClick={() =>
//                               setPackages((current) =>
//                                 current.filter(
//                                   (_, itemIndex) =>
//                                     itemIndex !== index,
//                                 ),
//                               )
//                             }
//                             className="rounded-lg p-2 text-red-500 transition-colors hover:bg-red-50 dark:hover:bg-red-500/10"
//                             aria-label={`Remove package ${index + 1}`}
//                           >
//                             <Trash2 size={17} />
//                           </button>
//                         </div>

//                         <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
//                           <div>
//                             <label className={labelClass}>
//                               Package ID
//                             </label>

//                             <input
//                               value={item.id}
//                               onChange={(event) =>
//                                 updatePackage(index, {
//                                   id: event.target.value,
//                                 })
//                               }
//                               className={inputClass}
//                             />
//                           </div>

//                           <div>
//                             <label className={labelClass}>
//                               Package Name
//                             </label>

//                             <input
//                               value={item.name}
//                               onChange={(event) =>
//                                 updatePackage(index, {
//                                   name: event.target.value,
//                                 })
//                               }
//                               className={inputClass}
//                             />
//                           </div>

//                           <div>
//                             <label className={labelClass}>
//                               Price (Minor Units)
//                             </label>

//                             <input
//                               type="number"
//                               min="0"
//                               step="1"
//                               value={item.priceMinor}
//                               onChange={(event) =>
//                                 updatePackage(index, {
//                                   priceMinor: Number(event.target.value),
//                                 })
//                               }
//                               className={inputClass}
//                             />
//                           </div>

//                           <div>
//                             <label className={labelClass}>
//                               Display Order
//                             </label>

//                             <input
//                               type="number"
//                               min="0"
//                               value={item.displayOrder ?? index}
//                               onChange={(event) =>
//                                 updatePackage(index, {
//                                   displayOrder: Number(
//                                     event.target.value,
//                                   ),
//                                 })
//                               }
//                               className={inputClass}
//                             />
//                           </div>

//                           <div>
//                             <label className={labelClass}>
//                               Estimated Duration (Minutes)
//                             </label>

//                             <input
//                               type="number"
//                               min="1"
//                               value={
//                                 item.estimatedDurationMinutes ?? ''
//                               }
//                               onChange={(event) =>
//                                 updatePackage(index, {
//                                   estimatedDurationMinutes:
//                                     event.target.value === ''
//                                       ? undefined
//                                       : Number(event.target.value),
//                                 })
//                               }
//                               className={inputClass}
//                             />
//                           </div>

//                           <div className="flex items-center">
//                             <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#263653] dark:text-white">
//                               <input
//                                 type="checkbox"
//                                 checked={item.active}
//                                 onChange={(event) =>
//                                   updatePackage(index, {
//                                     active: event.target.checked,
//                                   })
//                                 }
//                                 className="h-4 w-4 accent-[var(--primary-color)]"
//                               />
//                               Active Package
//                             </label>
//                           </div>
//                         </div>

//                         <div className="mt-4">
//                           <label className={labelClass}>
//                             Description
//                           </label>

//                           <textarea
//                             rows={2}
//                             value={item.description ?? ''}
//                             onChange={(event) =>
//                               updatePackage(index, {
//                                 description: event.target.value,
//                               })
//                             }
//                             className={inputClass}
//                           />
//                         </div>

//                         <div className="mt-4">
//                           <label className={labelClass}>
//                             Inclusions (one per line)
//                           </label>

//                           <textarea
//                             rows={3}
//                             value={(item.inclusions ?? []).join('\n')}
//                             onChange={(event) =>
//                               updatePackage(index, {
//                                 inclusions: event.target.value
//                                   .split('\n')
//                                   .map((value) => value.trim())
//                                   .filter(Boolean),
//                               })
//                             }
//                             className={inputClass}
//                           />
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               )}

//               {/* Optional execution duration */}
//               {pricingModel !== 'HOURLY' && (
//                 <div>
//                   <label
//                     htmlFor="executionDurationHours"
//                     className={labelClass}
//                   >
//                     Execution Duration (Hours) - Optional
//                   </label>

//                   <input
//                     id="executionDurationHours"
//                     type="number"
//                     min="0.01"
//                     step="0.01"
//                     value={executionDurationHours}
//                     onChange={(event) =>
//                       setExecutionDurationHours(event.target.value)
//                     }
//                     placeholder="Enter execution duration"
//                     className={`${inputClass} max-w-md`}
//                   />

//                   <p className="mt-2 text-xs text-[#8190A6] dark:text-[#AAB8CC]">
//                     Optional for non-hourly configurations.
//                   </p>
//                 </div>
//               )}

//               <div className="border-t border-[#E6ECF4] dark:border-[#34415A]" />

//               {/* Booking Modes */}
//               <div>
//                 <div className="mb-5 flex items-center gap-3">
//                   <div
//                     className="flex h-9 w-9 items-center justify-center rounded-lg"
//                     style={{
//                       backgroundColor: 'var(--primary-color-soft)',
//                       color: 'var(--primary-color)',
//                     }}
//                   >
//                     <CalendarClock size={19} />
//                   </div>

//                   <div>
//                     <h3 className="font-bold text-[#17243D] dark:text-white">
//                       Booking Modes
//                     </h3>

//                     <p className="text-xs text-[#8190A6] dark:text-[#AAB8CC]">
//                       Select the booking options available for this task.
//                     </p>
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
//                   <label
//                     className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-all ${
//                       supportsInstant
//                         ? 'border-primary bg-primary-soft'
//                         : 'border-[#E1E8F2] bg-[#FAFBFE] hover:border-primary dark:border-[#34415A] dark:bg-[#1B293F]'
//                     }`}
//                   >
//                     <input
//                       type="checkbox"
//                       checked={supportsInstant}
//                       onChange={(event) =>
//                         setSupportsInstant(event.target.checked)
//                       }
//                       className="h-5 w-5 shrink-0 cursor-pointer accent-[var(--primary-color)]"
//                     />

//                     <div
//                       className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm dark:bg-[#293951]"
//                       style={{ color: 'var(--primary-color)' }}
//                     >
//                       <Zap size={21} />
//                     </div>

//                     <div>
//                       <p className="text-sm font-semibold text-[#263653] dark:text-white">
//                         Instant Booking
//                       </p>

//                       <p className="mt-1 text-xs text-[#8190A6] dark:text-[#AAB8CC]">
//                         Allow customers to book immediately.
//                       </p>
//                     </div>
//                   </label>

//                   <label
//                     className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-all ${
//                       supportsScheduled
//                         ? 'border-primary bg-primary-soft'
//                         : 'border-[#E1E8F2] bg-[#FAFBFE] hover:border-primary dark:border-[#34415A] dark:bg-[#1B293F]'
//                     }`}
//                   >
//                     <input
//                       type="checkbox"
//                       checked={supportsScheduled}
//                       onChange={(event) =>
//                         setSupportsScheduled(event.target.checked)
//                       }
//                       className="h-5 w-5 shrink-0 cursor-pointer accent-[var(--primary-color)]"
//                     />

//                     <div
//                       className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm dark:bg-[#293951]"
//                       style={{ color: 'var(--primary-color)' }}
//                     >
//                       <Clock3 size={21} />
//                     </div>

//                     <div>
//                       <p className="text-sm font-semibold text-[#263653] dark:text-white">
//                         Scheduled Booking
//                       </p>

//                       <p className="mt-1 text-xs text-[#8190A6] dark:text-[#AAB8CC]">
//                         Allow customers to schedule bookings.
//                       </p>
//                     </div>
//                   </label>
//                 </div>
//               </div>

//               <div className="border-t border-[#E6ECF4] dark:border-[#34415A]" />

//               {/* Effective Dates */}
//               <div>
//                 <div className="mb-5 flex items-center gap-3">
//                   <div
//                     className="flex h-9 w-9 items-center justify-center rounded-lg"
//                     style={{
//                       backgroundColor: 'var(--primary-color-soft)',
//                       color: 'var(--primary-color)',
//                     }}
//                   >
//                     <CalendarClock size={19} />
//                   </div>

//                   <div>
//                     <h3 className="font-bold text-[#17243D] dark:text-white">
//                       Effective Period
//                     </h3>

//                     <p className="text-xs text-[#8190A6] dark:text-[#AAB8CC]">
//                       Optional start and end dates for this configuration.
//                     </p>
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
//                   <div>
//                     <label htmlFor="effectiveFrom" className={labelClass}>
//                       Effective From
//                     </label>

//                     <input
//                       id="effectiveFrom"
//                       type="datetime-local"
//                       value={effectiveFrom}
//                       onChange={(event) =>
//                         setEffectiveFrom(event.target.value)
//                       }
//                       className={inputClass}
//                     />
//                   </div>

//                   <div>
//                     <label htmlFor="effectiveUntil" className={labelClass}>
//                       Effective Until
//                     </label>

//                     <input
//                       id="effectiveUntil"
//                       type="datetime-local"
//                       value={effectiveUntil}
//                       onChange={(event) =>
//                         setEffectiveUntil(event.target.value)
//                       }
//                       min={effectiveFrom || undefined}
//                       className={inputClass}
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="border-t border-[#E6ECF4] dark:border-[#34415A]" />

//               {/* Custom Fields Builder */}
//               <div>
//                 <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
//                   <div className="flex items-center gap-3">
//                     <div
//                       className="flex h-9 w-9 items-center justify-center rounded-lg"
//                       style={{
//                         backgroundColor: 'var(--primary-color-soft)',
//                         color: 'var(--primary-color)',
//                       }}
//                     >
//                       <Code2 size={19} />
//                     </div>

//                     <div>
//                       <h3 className="font-bold text-[#17243D] dark:text-white">
//                         Custom Configuration Fields
//                       </h3>

//                       <p className="text-xs text-[#8190A6] dark:text-[#AAB8CC]">
//                         Add up to 100 task-specific fields.
//                       </p>
//                     </div>
//                   </div>

//                   <button
//                     type="button"
//                     onClick={addField}
//                     disabled={fields.length >= 100}
//                     className={secondaryButtonClass}
//                   >
//                     <Plus size={16} />
//                     Add Field
//                   </button>
//                 </div>

//                 {fields.length === 0 ? (
//                   <div className="rounded-xl border border-dashed border-[#DCE4F0] bg-[#F8FAFE] p-5 text-sm text-[#718097] dark:border-[#46556C] dark:bg-[#18243A] dark:text-[#AAB8CC]">
//                     No custom fields added. Add a field if customers need to provide task-specific information.
//                   </div>
//                 ) : (
//                   <div className="space-y-4">
//                     {fields.map((field, index) => (
//                       <div
//                         key={field.id}
//                         className="rounded-xl border border-[#DCE4F0] bg-[#F8FAFE] p-4 dark:border-[#46556C] dark:bg-[#18243A]"
//                       >
//                         <div className="mb-4 flex items-center justify-between">
//                           <p className="text-sm font-bold text-[#263653] dark:text-white">
//                             Field {index + 1}
//                           </p>

//                           <button
//                             type="button"
//                             onClick={() => removeField(index)}
//                             className="rounded-lg p-2 text-red-500 transition-colors hover:bg-red-50 dark:hover:bg-red-500/10"
//                             aria-label={`Remove field ${index + 1}`}
//                           >
//                             <Trash2 size={17} />
//                           </button>
//                         </div>

//                         <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
//                           <div>
//                             <label className={labelClass}>Field ID</label>

//                             <input
//                               value={field.id}
//                               onChange={(event) =>
//                                 updateField(index, {
//                                   id: event.target.value,
//                                 })
//                               }
//                               className={inputClass}
//                             />
//                           </div>

//                           <div>
//                             <label className={labelClass}>Field Label</label>

//                             <input
//                               value={field.label}
//                               onChange={(event) =>
//                                 updateField(index, {
//                                   label: event.target.value,
//                                 })
//                               }
//                               className={inputClass}
//                             />
//                           </div>

//                           <div>
//                             <label className={labelClass}>Field Type</label>

//                             <select
//                               value={field.type}
//                               onChange={(event) =>
//                                 updateField(index, {
//                                   type: event.target.value as ConfigurationFieldType,
//                                   options:
//                                     event.target.value === 'SELECT' ||
//                                     event.target.value === 'MULTI_SELECT'
//                                       ? field.options ?? []
//                                       : undefined,
//                                 })
//                               }
//                               className={inputClass}
//                             >
//                               {FIELD_TYPES.map((type) => (
//                                 <option key={type} value={type}>
//                                   {type}
//                                 </option>
//                               ))}
//                             </select>
//                           </div>
//                         </div>

//                         {(field.type === 'SELECT' ||
//                           field.type === 'MULTI_SELECT') && (
//                           <div className="mt-4">
//                             <label className={labelClass}>
//                               Options (one per line)
//                             </label>

//                             <textarea
//                               rows={3}
//                               value={(field.options ?? []).join('\n')}
//                               onChange={(event) =>
//                                 updateField(index, {
//                                   options: event.target.value
//                                     .split('\n')
//                                     .map((option) => option.trim())
//                                     .filter(Boolean),
//                                 })
//                               }
//                               className={inputClass}
//                             />
//                           </div>
//                         )}

//                         <label className="mt-4 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#263653] dark:text-white">
//                           <input
//                             type="checkbox"
//                             checked={field.required}
//                             onChange={(event) =>
//                               updateField(index, {
//                                 required: event.target.checked,
//                               })
//                             }
//                             className="h-4 w-4 accent-[var(--primary-color)]"
//                           />
//                           Required field
//                         </label>
//                       </div>
//                     ))}
//                   </div>
//                 )}

//                 <div className="mt-3 flex items-start gap-2 text-xs text-[#718097] dark:text-[#AAB8CC]">
//                   <Info
//                     size={15}
//                     className="mt-0.5 shrink-0"
//                     style={{ color: 'var(--primary-color)' }}
//                   />

//                   <p>
//                     Field IDs must be unique. Labels are required. SELECT and MULTI_SELECT fields need at least one option.
//                   </p>
//                 </div>
//               </div>

//               {/* Server Version */}
//               <div className="rounded-xl border border-[#DCE7F5] bg-[#F3F7FD] p-4 dark:border-[#344A67] dark:bg-[#243650]">
//                 <div className="flex items-start gap-3">
//                   <div
//                     className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white dark:bg-[#1B293F]"
//                     style={{ color: 'var(--primary-color)' }}
//                   >
//                     <Info size={19} />
//                   </div>

//                   <div>
//                     <p className="text-sm font-semibold text-[#263653] dark:text-white">
//                       Server Configuration Version
//                     </p>

//                     <p className="mt-1 text-xs leading-5 text-[#718097] dark:text-[#B0BDD0]">
//                       Current expected version:{' '}
//                       <strong className="text-[#263653] dark:text-white">
//                         {expectedVersion}
//                       </strong>
//                       . This value is read from the backend and is sent automatically when saving, publishing, or deactivating. Do not edit it manually.
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Actions */}
//               <div className="flex flex-col gap-3 border-t border-[#E6ECF4] pt-5 dark:border-[#34415A] sm:flex-row sm:flex-wrap">
//                 <button
//                   type="button"
//                   onClick={handleSaveDraft}
//                   disabled={saving}
//                   className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-50"
//                   style={{
//                     backgroundColor: 'var(--primary-color)',
//                   }}
//                 >
//                   {saving ? (
//                     <Loader2 size={17} className="animate-spin" />
//                   ) : (
//                     <Save size={17} />
//                   )}

//                   {saving ? 'Processing...' : 'Save Draft'}
//                 </button>

//                 <button
//                   type="button"
//                   onClick={handlePublish}
//                   disabled={saving || revision === null}
//                   className="inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-all hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-50"
//                   style={{
//                     borderColor: 'var(--primary-color)',
//                     backgroundColor: 'var(--primary-color-soft)',
//                     color: 'var(--primary-color)',
//                   }}
//                 >
//                   <Send size={17} />
//                   Publish Revision
//                 </button>

//                 <button
//                   type="button"
//                   onClick={handleDeactivate}
//                   disabled={saving || !configuration}
//                   className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-semibold text-red-600 transition-all hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20"
//                 >
//                   <Power size={17} />
//                   Deactivate
//                 </button>
//               </div>

//               {/* Revision History */}
//               <div className="border-t border-[#E6ECF4] pt-5 dark:border-[#34415A]">
//                 <div className="mb-4 flex items-center gap-3">
//                   <div
//                     className="flex h-9 w-9 items-center justify-center rounded-lg"
//                     style={{
//                       backgroundColor: 'var(--primary-color-soft)',
//                       color: 'var(--primary-color)',
//                     }}
//                   >
//                     <Clock3 size={19} />
//                   </div>

//                   <div>
//                     <h3 className="font-bold text-[#17243D] dark:text-white">
//                       Revision History
//                     </h3>

//                     <p className="text-xs text-[#8190A6] dark:text-[#AAB8CC]">
//                       Revisions returned by the configuration detail endpoint.
//                     </p>
//                   </div>
//                 </div>

//                 {revisions.length === 0 ? (
//                   <p className="rounded-xl border border-dashed border-[#DCE4F0] bg-[#F8FAFE] p-4 text-sm text-[#718097] dark:border-[#46556C] dark:bg-[#18243A] dark:text-[#AAB8CC]">
//                     No revision history was returned for this configuration.
//                   </p>
//                 ) : (
//                   <div className="overflow-x-auto rounded-xl border border-[#E1E8F2] dark:border-[#34415A]">
//                     <table className="w-full min-w-[500px] text-left text-sm">
//                       <thead className="bg-[#F5F8FD] text-xs uppercase tracking-wide text-[#718097] dark:bg-[#26364E] dark:text-[#B5C1D3]">
//                         <tr>
//                           <th className="px-4 py-3 font-semibold">
//                             Revision
//                           </th>
//                           <th className="px-4 py-3 font-semibold">
//                             Status
//                           </th>
//                           <th className="px-4 py-3 font-semibold">
//                             Created
//                           </th>
//                           <th className="px-4 py-3 font-semibold">
//                             Published
//                           </th>
//                         </tr>
//                       </thead>

//                       <tbody className="divide-y divide-[#E8EDF5] dark:divide-[#34415A]">
//                         {revisions.map((item, index) => (
//                           <tr
//                             key={`${item.revision ?? 'revision'}-${index}`}
//                             className="bg-white dark:bg-[#202D43]"
//                           >
//                             <td className="px-4 py-3 font-semibold text-[#263653] dark:text-white">
//                               {getRevisionLabel(item)}
//                             </td>

//                             <td className="px-4 py-3 text-[#52627B] dark:text-[#C4D0DF]">
//                               {item.state ?? item.status ?? '—'}
//                             </td>

//                             <td className="px-4 py-3 text-[#52627B] dark:text-[#C4D0DF]">
//                               {item.createdAt
//                                 ? new Date(item.createdAt).toLocaleString()
//                                 : '—'}
//                             </td>

//                             <td className="px-4 py-3 text-[#52627B] dark:text-[#C4D0DF]">
//                               {item.publishedAt
//                                 ? new Date(item.publishedAt).toLocaleString()
//                                 : '—'}
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                 )}
//               </div>

//               {/* Revision Information */}
//               <div className="flex flex-col gap-3 rounded-xl border border-[#DCE7F5] bg-[#F3F7FD] p-4 dark:border-[#344A67] dark:bg-[#243650] sm:flex-row sm:items-start">
//                 <div
//                   className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white dark:bg-[#1B293F]"
//                   style={{ color: 'var(--primary-color)' }}
//                 >
//                   <Info size={19} />
//                 </div>

//                 <div>
//                   <p className="text-sm font-semibold text-[#263653] dark:text-white">
//                     Current Revision:{' '}
//                     <span style={{ color: 'var(--primary-color)' }}>
//                       {revision ?? 'No draft revision'}
//                     </span>
//                   </p>

//                   <p className="mt-1 text-xs leading-5 text-[#718097] dark:text-[#B0BDD0]">
//                     Publishing a revision does not automatically activate the configuration. Backend approval policies must still be satisfied.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           )}
//         </section>
//       )}

//       {/* Empty State */}
//       {!selectedCategoryId && (
//         <div
//           className={`${cardClass} flex flex-col items-center justify-center px-5 py-14 text-center`}
//         >
//           <div
//             className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl"
//             style={{
//               backgroundColor: 'var(--primary-color-soft)',
//               color: 'var(--primary-color)',
//             }}
//           >
//             <Settings2 size={30} />
//           </div>

//           <h3 className="text-lg font-bold text-[#17243D] dark:text-white">
//             Select a Category
//           </h3>

//           <p className="mt-2 max-w-md text-sm leading-6 text-[#718097] dark:text-[#AAB8CC]">
//             Choose a category and task above to view and manage its service configuration, pricing details, and booking options.
//           </p>
//         </div>
//       )}
//     </div>
//   )
// }



import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import {
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Code2,
  Info,
  Layers3,
  Loader2,
  Package,
  Plus,
  Power,
  Save,
  Send,
  Settings2,
  Trash2,
  XCircle,
  Zap,
} from 'lucide-react'

import axiosClient from '../../api/axiosClient'
import { ENDPOINTS } from '../../api/endpoints'

import {
  createServiceConfigurationDraft,
  deactivateServiceConfiguration,
  fetchCategoryTasks,
  fetchServiceConfiguration,
  fetchServiceConfigurations,
  publishServiceConfiguration,
  updateServiceConfigurationDraft,
} from '../../services/serviceConfigurationService'

import type {
  CategoryOption,
  ConfigurationField,
  ConfigurationFieldType,
  HourlyDuration,
  PricingModel,
  ServiceConfiguration,
  ServiceConfigurationDraftRequest,
  ServiceConfigurationPackage,
  ServiceConfigurationRevision,
  TaskOption,
} from '../../types/serviceConfiguration.types'

const PRICING_MODELS: PricingModel[] = [
  'HOURLY',
  'FIXED',
  'QUANTITY',
  'PACKAGE',
]

const FIELD_TYPES: ConfigurationFieldType[] = [
  'TEXT',
  'TEXTAREA',
  'NUMBER',
  'SELECT',
  'MULTI_SELECT',
  'BOOLEAN',
]

type ApiRecord = Record<string, unknown>

interface ConfigurationListItem {
  categoryId: string | number
  taskId: string | number
  categoryName: string
  taskName: string
  pricingModel: string
  state: string
  revision: number | null
}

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

const secondaryButtonClass = `
  inline-flex items-center justify-center gap-2
  rounded-xl border border-[#DCE4F0] dark:border-[#46556C]
  bg-white dark:bg-[#26364E]
  px-4 py-2.5 text-sm font-semibold
  text-[#40516C] dark:text-[#E0E8F3]
  transition-all hover:border-[var(--primary-color)]
  disabled:cursor-not-allowed disabled:opacity-50
`

function isRecord(value: unknown): value is ApiRecord {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function extractArray<T>(value: unknown): T[] {
  if (Array.isArray(value)) return value as T[]

  if (!isRecord(value)) return []

  const possibleArrayKeys = [
    'data',
    'content',
    'items',
    'configurations',
    'results',
    'categories',
    'tasks',
  ]

  for (const key of possibleArrayKeys) {
    if (Array.isArray(value[key])) {
      return value[key] as T[]
    }
  }

  for (const key of ['data', 'result']) {
    if (isRecord(value[key])) {
      const result = extractArray<T>(value[key])
      if (result.length > 0) return result
    }
  }

  return []
}

function getErrorMessage(error: unknown): string {
  if (isRecord(error) && isRecord(error.response)) {
    const response = error.response
    const responseData = isRecord(response.data) ? response.data : {}

    if (response.status === 404) {
      return 'No service configuration was found for this task yet.'
    }

    if (response.status === 409) {
      return (
        String(responseData.message ?? '') ||
        'The configuration has changed. Refresh it and try again.'
      )
    }

    return (
      String(responseData.message ?? '') ||
      String(responseData.detail ?? '') ||
      String(responseData.error ?? '') ||
      'Something went wrong. Please try again.'
    )
  }

  return error instanceof Error
    ? error.message
    : 'Something went wrong. Please try again.'
}

function getOptionId(item: ApiRecord): string | number | null {
  const id = item.id ?? item.categoryId ?? item.taskId

  return typeof id === 'string' || typeof id === 'number' ? id : null
}

function getOptionName(item: ApiRecord): string {
  const name = item.name ?? item.categoryName ?? item.taskName ?? item.label

  return typeof name === 'string' ? name : ''
}

function normalizeOptions(
  items: unknown[],
): Array<{ id: string | number; name: string }> {
  return items
    .filter(isRecord)
    .map((item) => ({
      id: getOptionId(item),
      name: getOptionName(item),
    }))
    .filter(
      (item): item is { id: string | number; name: string } =>
        item.id !== null && item.name.trim().length > 0,
    )
}

function getRevision(
  configuration: ServiceConfiguration | null,
): number | null {
  if (
    configuration?.revision === undefined ||
    configuration.revision === null
  ) {
    return null
  }

  const revision = Number(configuration.revision)

  return Number.isInteger(revision) && revision >= 0
    ? revision
    : null
}

/**
 * Only use the configuration-level expectedVersion.
 * Do not infer it from revision history.
 */
function getExpectedVersion(
  configuration: ServiceConfiguration | null,
): number | null {
  const rawVersion = configuration?.expectedVersion ?? configuration?.version

  if (rawVersion === undefined || rawVersion === null) {
    return null
  }

  const version = Number(rawVersion)

  if (!Number.isSafeInteger(version) || version < 0) {
    return null
  }

  return version
}

function getDraftRevision(
  configuration: ServiceConfiguration | null,
  revisions: ServiceConfigurationRevision[],
): number | null {
  const configState = String(configuration?.state ?? '').toUpperCase()
  const configRevision = getRevision(configuration)

  if (configState === 'DRAFT' && configRevision !== null) {
    return configRevision
  }

  const draftEntry = revisions.find(
    (item) =>
      String(item.state ?? item.status ?? '').toUpperCase() === 'DRAFT' &&
      item.revision !== undefined &&
      item.revision !== null,
  )

  if (!draftEntry) return null

  const parsed = Number(draftEntry.revision)
  return Number.isInteger(parsed) && parsed >= 0 ? parsed : null
}

function toDateTimeLocal(value?: string | null): string {
  if (!value) return ''

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return ''

  const offset = date.getTimezoneOffset() * 60000

  return new Date(date.getTime() - offset).toISOString().slice(0, 16)
}

function toIsoDate(value: string): string | null {
  if (!value) return null

  const date = new Date(value)

  return Number.isNaN(date.getTime()) ? null : date.toISOString()
}

function makeEmptyField(): ConfigurationField {
  return {
    id: `field_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    label: '',
    type: 'TEXT',
    required: false,
  }
}

function makeEmptyPackage(): ServiceConfigurationPackage {
  return {
    id: `package_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: '',
    active: true,
    priceMinor: 0,
    description: '',
    displayOrder: 0,
    estimatedDurationMinutes: undefined,
    inclusions: [],
  }
}

function getRevisionLabel(
  revision: ServiceConfigurationRevision,
): string {
  return revision.revision === undefined || revision.revision === null
    ? 'Revision'
    : `Revision ${revision.revision}`
}

function normalizeConfigurationList(
  response: unknown,
): ConfigurationListItem[] {
  return extractArray<unknown>(response)
    .filter(isRecord)
    .map((item) => {
      const category = isRecord(item.category) ? item.category : {}
      const task = isRecord(item.task) ? item.task : {}

      const categoryId = item.categoryId ?? category.id
      const taskId = item.taskId ?? task.id
      const categoryName = item.categoryName ?? category.name
      const taskName = item.taskName ?? task.name

      const parsedRevision = Number(item.revision)

      return {
        categoryId:
          typeof categoryId === 'string' || typeof categoryId === 'number'
            ? categoryId
            : '',
        taskId:
          typeof taskId === 'string' || typeof taskId === 'number'
            ? taskId
            : '',
        categoryName:
          typeof categoryName === 'string' ? categoryName : 'Category',
        taskName: typeof taskName === 'string' ? taskName : 'Task',
        pricingModel: String(item.pricingModel ?? item.model ?? '—'),
        state: String(item.state ?? item.status ?? 'UNKNOWN'),
        revision:
          Number.isInteger(parsedRevision) && parsedRevision >= 0
            ? parsedRevision
            : null,
      }
    })
    .filter((item) => item.categoryId !== '' && item.taskId !== '')
}

function normalizeFields(value: unknown): ConfigurationField[] {
  if (!Array.isArray(value)) return []

  return value.filter(isRecord).map((field, index) => {
    const rawType = String(field.type ?? 'TEXT').toUpperCase() as ConfigurationFieldType

    const type = FIELD_TYPES.includes(rawType) ? rawType : 'TEXT'

    const options = Array.isArray(field.options)
      ? field.options.map(String)
      : undefined

    return {
      id: String(field.id ?? `field_${index + 1}`),
      label: String(field.label ?? ''),
      type,
      required: Boolean(field.required),
      ...(type === 'SELECT' || type === 'MULTI_SELECT'
        ? { options: options ?? [] }
        : {}),
    }
  })
}

export default function ServiceConfigurations() {
  const [categories, setCategories] = useState<CategoryOption[]>([])
  const [tasks, setTasks] = useState<TaskOption[]>([])

  const [configurationList, setConfigurationList] = useState<
    ConfigurationListItem[]
  >([])
  const [listSearch, setListSearch] = useState('')
  const [listStateFilter, setListStateFilter] = useState('ALL')
  const [listModelFilter, setListModelFilter] = useState('ALL')

  const [selectedCategoryId, setSelectedCategoryId] = useState('')
  const [selectedTaskId, setSelectedTaskId] = useState('')

  const [configuration, setConfiguration] =
    useState<ServiceConfiguration | null>(null)

  const [revisions, setRevisions] = useState<
    ServiceConfigurationRevision[]
  >([])

  const [pricingModel, setPricingModel] = useState<PricingModel>('FIXED')
  const [currency, setCurrency] = useState('INR')
  const [priceMinor, setPriceMinor] = useState('0')

  const [duration, setDuration] = useState<HourlyDuration>({
    minimum: 1,
    maximum: 8,
    step: 1,
    defaultValue: 1,
    unitLabel: 'hours',
  })

  const [quantityJson, setQuantityJson] = useState('{}')
  const [unitPriceMinor, setUnitPriceMinor] = useState('0')

  const [packages, setPackages] = useState<
    ServiceConfigurationPackage[]
  >([])

  const [executionDurationHours, setExecutionDurationHours] = useState('')
  const [fields, setFields] = useState<ConfigurationField[]>([])

  const [supportsInstant, setSupportsInstant] = useState(true)
  const [supportsScheduled, setSupportsScheduled] = useState(true)

  const [effectiveFrom, setEffectiveFrom] = useState('')
  const [effectiveUntil, setEffectiveUntil] = useState('')

  const [expectedVersion, setExpectedVersion] = useState<number | null>(null)

  const [loadingCategories, setLoadingCategories] = useState(false)
  const [loadingTasks, setLoadingTasks] = useState(false)
  const [loadingConfiguration, setLoadingConfiguration] = useState(false)
  const [loadingList, setLoadingList] = useState(false)
  const [saving, setSaving] = useState(false)

  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const detailRequestId = useRef(0)

  const selectedCategory = useMemo(
    () =>
      categories.find(
        (category) => String(category.id) === selectedCategoryId,
      ),
    [categories, selectedCategoryId],
  )

  const selectedTask = useMemo(
    () => tasks.find((task) => String(task.id) === selectedTaskId),
    [tasks, selectedTaskId],
  )

  const revision = getRevision(configuration)
  const draftRevision = useMemo(
    () => getDraftRevision(configuration, revisions),
    [configuration, revisions],
  )
  const publishRevision = draftRevision ?? revision

  const filteredConfigurationList = useMemo(() => {
    const query = listSearch.trim().toLowerCase()

    return configurationList.filter((item) => {
      const matchesQuery =
        !query ||
        item.categoryName.toLowerCase().includes(query) ||
        item.taskName.toLowerCase().includes(query) ||
        String(item.categoryId).toLowerCase().includes(query) ||
        String(item.taskId).toLowerCase().includes(query)

      const matchesState =
        listStateFilter === 'ALL' ||
        item.state.toUpperCase() === listStateFilter

      const matchesModel =
        listModelFilter === 'ALL' ||
        item.pricingModel.toUpperCase() === listModelFilter

      return matchesQuery && matchesState && matchesModel
    })
  }, [configurationList, listSearch, listStateFilter, listModelFilter])

  const previewPayload = useMemo(() => {
    if (!selectedCategoryId || !selectedTaskId) return null

    const definition: ServiceConfigurationDraftRequest['definition'] = {
      currency: currency.trim().toUpperCase(),
      fields: fields.map((field) => ({
        id: field.id.trim(),
        label: field.label.trim(),
        type: field.type,
        required: Boolean(field.required),
        ...(field.type === 'SELECT' || field.type === 'MULTI_SELECT'
          ? {
              options: (field.options ?? [])
                .map((option) => option.trim())
                .filter(Boolean),
            }
          : {}),
      })),
    }

    if (executionDurationHours.trim() && pricingModel !== 'HOURLY') {
      const parsedExec = Number(executionDurationHours)
      if (Number.isFinite(parsedExec) && parsedExec > 0) {
        definition.executionDurationHours = parsedExec
      }
    }

    if (pricingModel === 'HOURLY') {
      definition.duration = {
        minimum: duration.minimum,
        maximum: duration.maximum,
        step: duration.step,
        defaultValue: duration.defaultValue,
        unitLabel: duration.unitLabel.trim(),
      }
    } else if (pricingModel === 'FIXED') {
      definition.priceMinor = Number(priceMinor)
    } else if (pricingModel === 'QUANTITY') {
      let parsedQuantity: unknown = {}
      try {
        const candidate: unknown = JSON.parse(quantityJson)
        if (isRecord(candidate)) parsedQuantity = candidate
      } catch {
        parsedQuantity = '(invalid JSON)'
      }
      definition.quantity = parsedQuantity
      definition.unitPriceMinor = Number(unitPriceMinor)
    } else if (pricingModel === 'PACKAGE') {
      definition.packages = packages.map((item, index) => ({
        id: item.id.trim(),
        name: item.name.trim(),
        active: Boolean(item.active),
        priceMinor: Number(item.priceMinor),
        ...(item.description?.trim()
          ? { description: item.description.trim() }
          : {}),
        displayOrder: Number(item.displayOrder ?? index),
        ...(item.estimatedDurationMinutes !== undefined
          ? { estimatedDurationMinutes: Number(item.estimatedDurationMinutes) }
          : {}),
        ...(item.inclusions?.length
          ? {
              inclusions: item.inclusions
                .map((value) => value.trim())
                .filter(Boolean),
            }
          : {}),
      }))
    }

    return {
      pricingModel,
      definition,
      supportsInstant,
      supportsScheduled,
      ...(effectiveFrom ? { effectiveFrom: toIsoDate(effectiveFrom) } : {}),
      ...(effectiveUntil ? { effectiveUntil: toIsoDate(effectiveUntil) } : {}),
      ...(expectedVersion !== null ? { expectedVersion } : {}),
    }
  }, [
    selectedCategoryId,
    selectedTaskId,
    pricingModel,
    currency,
    fields,
    executionDurationHours,
    duration,
    priceMinor,
    quantityJson,
    unitPriceMinor,
    packages,
    supportsInstant,
    supportsScheduled,
    effectiveFrom,
    effectiveUntil,
    expectedVersion,
  ])

  const configurationStatus =
    configuration?.state ||
    (configuration?.active ? 'ACTIVE' : 'NOT CONFIGURED')

  const statusUpper = String(configurationStatus).toUpperCase()

  const statusIsActive = statusUpper === 'ACTIVE'

  const statusIsPending =
    statusUpper.includes('PENDING') || statusUpper.includes('REVIEW')

  const statusClass = statusIsActive
    ? 'border-green-200 bg-green-50 text-green-700 dark:border-green-500/30 dark:bg-green-500/10 dark:text-green-400'
    : statusIsPending
      ? 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-400'
      : 'border-[#E0E6EF] bg-[#F1F4F9] text-[#64748B] dark:border-[#45536A] dark:bg-[#303D53] dark:text-[#B5C1D3]'

  const resetConfigurationForm = useCallback(() => {
    setConfiguration(null)
    setRevisions([])

    setPricingModel('FIXED')
    setCurrency('INR')
    setPriceMinor('0')

    setDuration({
      minimum: 1,
      maximum: 8,
      step: 1,
      defaultValue: 1,
      unitLabel: 'hours',
    })

    setQuantityJson('{}')
    setUnitPriceMinor('0')
    setPackages([])
    setExecutionDurationHours('')
    setFields([])

    setSupportsInstant(true)
    setSupportsScheduled(true)

    setEffectiveFrom('')
    setEffectiveUntil('')

    setExpectedVersion(null)
  }, [])

  const refreshConfigurationList = useCallback(async () => {
    try {
      setLoadingList(true)

      const result = await fetchServiceConfigurations()

      setConfigurationList(normalizeConfigurationList(result))
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoadingList(false)
    }
  }, [])

  const loadConfigurationDetail = useCallback(
    async (categoryId: string, taskId: string) => {
      const requestId = ++detailRequestId.current

      resetConfigurationForm()

      if (!categoryId || !taskId) {
        setLoadingConfiguration(false)
        return
      }

      try {
        setLoadingConfiguration(true)
        setError('')
        setMessage('')

        const result = await fetchServiceConfiguration(
          categoryId,
          taskId,
        )

        if (requestId !== detailRequestId.current) return

        const config = result.configuration ?? null

        const revisionList = Array.isArray(result.revisions)
          ? result.revisions
          : []

        setConfiguration(config)
        setRevisions(revisionList)

        // Version must come from the configuration itself.
        setExpectedVersion(getExpectedVersion(config))

        if (!config) return

        const rawModel = String(
          config.pricingModel ?? 'FIXED',
        ).toUpperCase() as PricingModel

        const model = PRICING_MODELS.includes(rawModel)
          ? rawModel
          : 'FIXED'

        setPricingModel(model)
        setCurrency(config.definition?.currency ?? 'INR')
        setPriceMinor(String(config.definition?.priceMinor ?? 0))

        const savedDuration = config.definition?.duration

        if (savedDuration) {
          setDuration({
            minimum: Number(savedDuration.minimum ?? 1),
            maximum: Number(savedDuration.maximum ?? 8),
            step: Number(savedDuration.step ?? 1),
            defaultValue: Number(savedDuration.defaultValue ?? 1),
            unitLabel: String(savedDuration.unitLabel ?? 'hours'),
          })
        }

        setQuantityJson(
          JSON.stringify(config.definition?.quantity ?? {}, null, 2),
        )

        setUnitPriceMinor(
          String(config.definition?.unitPriceMinor ?? 0),
        )

        setPackages(
          Array.isArray(config.definition?.packages)
            ? config.definition.packages
            : [],
        )

        setExecutionDurationHours(
          config.definition?.executionDurationHours === undefined
            ? ''
            : String(config.definition.executionDurationHours),
        )

        setFields(normalizeFields(config.definition?.fields))

        setSupportsInstant(Boolean(config.supportsInstant))
        setSupportsScheduled(Boolean(config.supportsScheduled))

        setEffectiveFrom(toDateTimeLocal(config.effectiveFrom))
        setEffectiveUntil(toDateTimeLocal(config.effectiveUntil))
      } catch (err) {
        if (requestId === detailRequestId.current) {
          setError(getErrorMessage(err))
        }
      } finally {
        if (requestId === detailRequestId.current) {
          setLoadingConfiguration(false)
        }
      }
    },
    [resetConfigurationForm],
  )

  // Load categories.
  useEffect(() => {
    let active = true

    async function loadCategories() {
      try {
        setLoadingCategories(true)

        const response = await axiosClient.get(
          ENDPOINTS.categories.list,
        )

        if (!active) return

        const responseData =
          isRecord(response) && 'data' in response
            ? response.data
            : response

        setCategories(
          normalizeOptions(extractArray<unknown>(responseData)),
        )
      } catch (err) {
        if (active) {
          setError(getErrorMessage(err))
        }
      } finally {
        if (active) {
          setLoadingCategories(false)
        }
      }
    }

    void loadCategories()

    return () => {
      active = false
    }
  }, [])

  // Load configuration list.
  useEffect(() => {
    void refreshConfigurationList()
  }, [refreshConfigurationList])

  // Load tasks when the category changes.
  // Do not clear selectedTaskId here because the existing-list Open
  // action can select category and task together.
  useEffect(() => {
    let active = true

    setTasks([])
    resetConfigurationForm()

    setError('')
    setMessage('')

    if (!selectedCategoryId) {
      setLoadingTasks(false)

      return () => {
        active = false
      }
    }

    async function loadTasks() {
      try {
        setLoadingTasks(true)

        const response = await fetchCategoryTasks(
          selectedCategoryId,
        )

        if (!active) return

        setTasks(
          normalizeOptions(extractArray<unknown>(response)),
        )
      } catch (err) {
        if (active) {
          setTasks([])
          setError(getErrorMessage(err))
        }
      } finally {
        if (active) {
          setLoadingTasks(false)
        }
      }
    }

    void loadTasks()

    return () => {
      active = false
    }
  }, [selectedCategoryId, resetConfigurationForm])

  // Load configuration detail when category/task selection changes.
  useEffect(() => {
    void loadConfigurationDetail(
      selectedCategoryId,
      selectedTaskId,
    )

    return () => {
      detailRequestId.current += 1
    }
  }, [
    selectedCategoryId,
    selectedTaskId,
    loadConfigurationDetail,
  ])

  function updateField(
    index: number,
    updates: Partial<ConfigurationField>,
  ) {
    setFields((current) =>
      current.map((field, fieldIndex) =>
        fieldIndex === index
          ? { ...field, ...updates }
          : field,
      ),
    )
  }

  function addField() {
    if (fields.length >= 100) {
      setError('A maximum of 100 custom fields is allowed.')
      return
    }

    setFields((current) => [...current, makeEmptyField()])
    setError('')
  }

  function removeField(index: number) {
    setFields((current) =>
      current.filter((_, fieldIndex) => fieldIndex !== index),
    )
  }

  function updatePackage(
    index: number,
    updates: Partial<ServiceConfigurationPackage>,
  ) {
    setPackages((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index
          ? { ...item, ...updates }
          : item,
      ),
    )
  }

  function validateFields(): boolean {
    const ids = new Set<string>()

    for (const field of fields) {
      const fieldId = field.id.trim()
      const fieldLabel = field.label.trim()

      if (!fieldId) {
        setError('Every custom field must have an ID.')
        return false
      }

      if (!fieldLabel) {
        setError('Every custom field must have a label.')
        return false
      }

      if (ids.has(fieldId)) {
        setError(`Duplicate custom field ID: ${fieldId}`)
        return false
      }

      ids.add(fieldId)

      if (!FIELD_TYPES.includes(field.type)) {
        setError(`Invalid field type for ${fieldLabel}.`)
        return false
      }

      if (
        field.type === 'SELECT' ||
        field.type === 'MULTI_SELECT'
      ) {
        const options = (field.options ?? [])
          .map((option) => option.trim())
          .filter(Boolean)

        if (options.length === 0) {
          setError(
            `Please add at least one option for ${fieldLabel}.`,
          )
          return false
        }

        if (new Set(options).size !== options.length) {
          setError(
            `Duplicate options are not allowed for ${fieldLabel}.`,
          )
          return false
        }
      }
    }

    return true
  }

  function buildPayload(): ServiceConfigurationDraftRequest | null {
    if (!selectedCategoryId || !selectedTaskId) {
      setError('Please select a category and task.')
      return null
    }

    if (!/^[A-Z]{3}$/.test(currency.trim().toUpperCase())) {
      setError(
        'Currency must be a valid 3-letter code, such as INR.',
      )
      return null
    }

    if (!supportsInstant && !supportsScheduled) {
      setError('Select at least one booking mode.')
      return null
    }

    if (
      effectiveFrom &&
      effectiveUntil &&
      new Date(effectiveFrom).getTime() >=
        new Date(effectiveUntil).getTime()
    ) {
      setError(
        'Effective Until must be later than Effective From.',
      )
      return null
    }

    if (!validateFields()) return null

    // Existing configurations require the server-supplied lock version.
    // For a brand-new configuration (no existing record yet), allow draft creation
    // without inventing an expectedVersion.
    if (configuration !== null && expectedVersion === null) {
      setError(
        'The backend has not supplied an expected version for this configuration. Refresh the detail response before saving.',
      )
      return null
    }

    const definition: ServiceConfigurationDraftRequest['definition'] = {
      currency: currency.trim().toUpperCase(),

      fields: fields.map((field) => ({
        id: field.id.trim(),
        label: field.label.trim(),
        type: field.type,
        required: Boolean(field.required),

        ...(field.type === 'SELECT' ||
        field.type === 'MULTI_SELECT'
          ? {
              options: (field.options ?? [])
                .map((option) => option.trim())
                .filter(Boolean),
            }
          : {}),
      })),
    }

    const optionalExecutionDuration = Number(
      executionDurationHours,
    )

    if (
      executionDurationHours.trim() &&
      (!Number.isFinite(optionalExecutionDuration) ||
        optionalExecutionDuration <= 0)
    ) {
      setError(
        'Execution duration must be greater than zero.',
      )
      return null
    }

    if (
      executionDurationHours.trim() &&
      pricingModel !== 'HOURLY'
    ) {
      definition.executionDurationHours =
        optionalExecutionDuration
    }

    // HOURLY pricing.
    if (pricingModel === 'HOURLY') {
      const values = [
        duration.minimum,
        duration.maximum,
        duration.step,
        duration.defaultValue,
      ]

      if (
        values.some((value) => !Number.isFinite(value)) ||
        duration.minimum <= 0 ||
        duration.maximum < duration.minimum ||
        duration.step <= 0 ||
        duration.defaultValue < duration.minimum ||
        duration.defaultValue > duration.maximum ||
        !duration.unitLabel.trim()
      ) {
        setError(
          'Please enter valid hourly duration settings.',
        )
        return null
      }

      const stepCount =
        (duration.defaultValue - duration.minimum) /
        duration.step

      if (
        Math.abs(stepCount - Math.round(stepCount)) >
        0.000001
      ) {
        setError(
          'Default duration must align with the configured duration step.',
        )
        return null
      }

      definition.duration = {
        minimum: duration.minimum,
        maximum: duration.maximum,
        step: duration.step,
        defaultValue: duration.defaultValue,
        unitLabel: duration.unitLabel.trim(),
      }
    }

    // FIXED pricing.
    if (pricingModel === 'FIXED') {
      const price = Number(priceMinor)

      if (!Number.isSafeInteger(price) || price < 0) {
        setError(
          'Enter a valid fixed price in minor currency units.',
        )
        return null
      }

      definition.priceMinor = price
    }

    // QUANTITY pricing.
    if (pricingModel === 'QUANTITY') {
      const unitPrice = Number(unitPriceMinor)

      if (
        !Number.isSafeInteger(unitPrice) ||
        unitPrice < 0
      ) {
        setError(
          'Enter a valid unit price in minor currency units.',
        )
        return null
      }

      let quantityDefinition: unknown

      try {
        quantityDefinition = JSON.parse(quantityJson)
      } catch {
        setError('Quantity must contain valid JSON.')
        return null
      }

      if (!isRecord(quantityDefinition)) {
        setError(
          'Quantity definition must be a JSON object.',
        )
        return null
      }

      definition.quantity = quantityDefinition
      definition.unitPriceMinor = unitPrice
    }

    // PACKAGE pricing.
    if (pricingModel === 'PACKAGE') {
      if (packages.length === 0) {
        setError('Add at least one package.')
        return null
      }

      const packageIds = new Set<string>()

      for (const item of packages) {
        const id = item.id.trim()
        const name = item.name.trim()
        const packagePrice = Number(item.priceMinor)
        const displayOrder = Number(item.displayOrder ?? 0)

        if (!id || !name) {
          setError(
            'Every package must have an ID and a name.',
          )
          return null
        }

        if (packageIds.has(id)) {
          setError(`Duplicate package ID: ${id}`)
          return null
        }

        packageIds.add(id)

        if (
          !Number.isSafeInteger(packagePrice) ||
          packagePrice < 0
        ) {
          setError(
            `Enter a valid price for package "${name}".`,
          )
          return null
        }

        if (
          !Number.isInteger(displayOrder) ||
          displayOrder < 0
        ) {
          setError(
            `Enter a valid display order for package "${name}".`,
          )
          return null
        }

        if (
          item.estimatedDurationMinutes !== undefined &&
          (
            !Number.isInteger(
              Number(item.estimatedDurationMinutes),
            ) ||
            Number(item.estimatedDurationMinutes) <= 0
          )
        ) {
          setError(
            `Enter a valid estimated duration for package "${name}".`,
          )
          return null
        }
      }

      definition.packages = packages.map((item, index) => ({
        id: item.id.trim(),
        name: item.name.trim(),
        active: Boolean(item.active),
        priceMinor: Number(item.priceMinor),

        ...(item.description?.trim()
          ? { description: item.description.trim() }
          : {}),

        displayOrder: Number(item.displayOrder ?? index),

        ...(item.estimatedDurationMinutes !== undefined
          ? {
              estimatedDurationMinutes: Number(
                item.estimatedDurationMinutes,
              ),
            }
          : {}),

        ...(item.inclusions?.length
          ? {
              inclusions: item.inclusions
                .map((value) => value.trim())
                .filter(Boolean),
            }
          : {}),
      }))
    }

    return {
      pricingModel,
      definition,
      supportsInstant,
      supportsScheduled,

      ...(effectiveFrom
        ? { effectiveFrom: toIsoDate(effectiveFrom) }
        : {}),

      ...(effectiveUntil
        ? { effectiveUntil: toIsoDate(effectiveUntil) }
        : {}),

      ...(expectedVersion !== null ? { expectedVersion } : {}),
    }
  }

  async function reloadCurrentConfiguration() {
    await loadConfigurationDetail(
      selectedCategoryId,
      selectedTaskId,
    )

    await refreshConfigurationList()
  }

  async function handleSaveDraft() {
    const payload = buildPayload()

    if (!payload) return

    try {
      setSaving(true)
      setError('')
      setMessage('')

      const result =
        draftRevision !== null
          ? await updateServiceConfigurationDraft(
              selectedCategoryId,
              selectedTaskId,
              draftRevision,
              payload,
            )
          : await createServiceConfigurationDraft(
              selectedCategoryId,
              selectedTaskId,
              payload,
            )

      if (result) {
        setConfiguration(result)

        const returnedVersion = getExpectedVersion(result)

        if (returnedVersion !== null) {
          setExpectedVersion(returnedVersion)
        }
      }

      await reloadCurrentConfiguration()

      setMessage(
        'Service configuration draft saved successfully.',
      )
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  async function handlePublish() {
    if (!configuration || publishRevision === null) {
      setError('Please save a draft before publishing.')
      return
    }

    if (expectedVersion === null) {
      setError(
        'The backend has not supplied an expected version. Refresh the configuration before publishing.',
      )
      return
    }

    if (
      !window.confirm(
        `Are you sure you want to publish revision ${publishRevision}?`,
      )
    ) {
      return
    }

    try {
      setSaving(true)
      setError('')
      setMessage('')

      await publishServiceConfiguration(
        selectedCategoryId,
        selectedTaskId,
        publishRevision,
        { expectedVersion },
      )

      await reloadCurrentConfiguration()

      setMessage(
        'Publish request submitted successfully. Activation may require approval.',
      )
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  async function handleDeactivate() {
    if (!configuration) {
      setError(
        'There is no configuration to deactivate.',
      )
      return
    }

    if (expectedVersion === null) {
      setError(
        'The backend has not supplied an expected version. Refresh the configuration before deactivating.',
      )
      return
    }

    if (
      !window.confirm(
        'Are you sure you want to deactivate this service configuration?',
      )
    ) {
      return
    }

    try {
      setSaving(true)
      setError('')
      setMessage('')

      await deactivateServiceConfiguration(
        selectedCategoryId,
        selectedTaskId,
        { expectedVersion },
      )

      await reloadCurrentConfiguration()

      setMessage(
        'Service configuration deactivated successfully.',
      )
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  function handleCategoryChange(value: string) {
    setSelectedCategoryId(value)
    setSelectedTaskId('')
  }

  function handleListItemSelect(
    item: ConfigurationListItem,
  ) {
    setSelectedCategoryId(String(item.categoryId))
    setSelectedTaskId(String(item.taskId))
  }

  return (
    <div className="min-h-full space-y-6 bg-[#F3F7FD] p-4 dark:bg-[#17243A] md:p-6">
      <div className="relative overflow-hidden rounded-2xl border border-[#E2EAF5] bg-gradient-to-r from-white via-[#F4F8FF] to-[#EAF2FF] p-5 dark:border-[#34445E] dark:from-[#202D43] dark:via-[#202D43] dark:to-[#263954] md:p-6">
        <div
          className="pointer-events-none absolute -right-10 -top-20 h-56 w-56 rounded-full blur-3xl"
          style={{
            backgroundColor: 'var(--primary-color-soft)',
          }}
        />

        <div className="relative flex items-center gap-4">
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
              Manage task pricing, booking modes, effective dates, and revisions.
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
        >
          <XCircle size={19} className="mt-0.5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {message && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700 dark:border-green-500/30 dark:bg-green-500/10 dark:text-green-300"
        >
          <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
          <p>{message}</p>
        </div>
      )}

      {/* Existing configurations */}
      <section className={`${cardClass} p-5 md:p-6`}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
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
                Existing Configurations
              </h2>

              <p className="mt-0.5 text-sm text-[#718097] dark:text-[#AAB8CC]">
                Configurations returned by the backend list endpoint.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void refreshConfigurationList()}
            disabled={loadingList}
            className={secondaryButtonClass}
          >
            {loadingList ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Layers3 size={16} />
            )}
            Refresh List
          </button>
        </div>

        {loadingList ? (
          <div className="flex items-center gap-2 py-5 text-sm text-[#718097] dark:text-[#AAB8CC]">
            <Loader2 size={17} className="animate-spin" />
            Loading configurations...
          </div>
        ) : configurationList.length === 0 ? (
          <p className="rounded-xl border border-dashed border-[#DCE4F0] bg-[#F8FAFE] px-4 py-5 text-sm text-[#718097] dark:border-[#46556C] dark:bg-[#18243A] dark:text-[#AAB8CC]">
            No existing configurations were returned. You can select a category and task below to create a draft.
          </p>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              <input
                type="search"
                value={listSearch}
                onChange={(event) => setListSearch(event.target.value)}
                placeholder="Search category or task..."
                aria-label="Search existing configurations"
                className={inputClass}
              />

              <select
                value={listStateFilter}
                onChange={(event) => setListStateFilter(event.target.value)}
                aria-label="Filter configurations by status"
                className={inputClass}
              >
                <option value="ALL">All Statuses</option>
                <option value="DRAFT">DRAFT</option>
                <option value="PUBLISHED">PUBLISHED</option>
                <option value="ACTIVE">ACTIVE</option>
                <option value="INACTIVE">INACTIVE</option>
              </select>

              <select
                value={listModelFilter}
                onChange={(event) => setListModelFilter(event.target.value)}
                aria-label="Filter configurations by pricing model"
                className={inputClass}
              >
                <option value="ALL">All Pricing Models</option>
                {PRICING_MODELS.map((model) => (
                  <option key={model} value={model}>
                    {model}
                  </option>
                ))}
              </select>
            </div>

            {filteredConfigurationList.length === 0 ? (
              <p className="rounded-xl border border-dashed border-[#DCE4F0] bg-[#F8FAFE] px-4 py-5 text-sm text-[#718097] dark:border-[#46556C] dark:bg-[#18243A] dark:text-[#AAB8CC]">
                No configurations match the current search or filters.
              </p>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-[#E1E8F2] dark:border-[#34415A]">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead className="bg-[#F5F8FD] text-xs uppercase tracking-wide text-[#718097] dark:bg-[#26364E] dark:text-[#B5C1D3]">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Category</th>
                      <th className="px-4 py-3 font-semibold">Task</th>
                      <th className="px-4 py-3 font-semibold">Pricing Model</th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                      <th className="px-4 py-3 font-semibold">Revision</th>
                      <th className="px-4 py-3 text-right font-semibold">Action</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#E8EDF5] dark:divide-[#34415A]">
                    {filteredConfigurationList.map((item, index) => (
                      <tr
                        key={`${item.categoryId}-${item.taskId}-${index}`}
                        className="bg-white dark:bg-[#202D43]"
                      >
                        <td className="px-4 py-3 font-semibold text-[#263653] dark:text-white">
                          {item.categoryName}
                        </td>

                        <td className="px-4 py-3 text-[#52627B] dark:text-[#C4D0DF]">
                          {item.taskName}
                        </td>

                        <td className="px-4 py-3 text-[#52627B] dark:text-[#C4D0DF]">
                          {item.pricingModel}
                        </td>

                        <td className="px-4 py-3">
                          <span className="rounded-lg border border-[#E0E6EF] bg-[#F1F4F9] px-2.5 py-1 text-xs font-semibold text-[#64748B] dark:border-[#45536A] dark:bg-[#303D53] dark:text-[#B5C1D3]">
                            {item.state}
                          </span>
                        </td>

                        <td className="px-4 py-3 text-[#52627B] dark:text-[#C4D0DF]">
                          {item.revision ?? '—'}
                        </td>

                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => handleListItemSelect(item)}
                            className="rounded-lg px-3 py-2 text-xs font-bold transition-colors hover:bg-[#F0F4FB] dark:hover:bg-[#30415B]"
                            style={{
                              color: 'var(--primary-color)',
                            }}
                          >
                            Open
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Category and task selection */}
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
          <div>
            <label htmlFor="category" className={labelClass}>
              Category <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <select
                id="category"
                value={selectedCategoryId}
                onChange={(event) =>
                  handleCategoryChange(event.target.value)
                }
                disabled={loadingCategories}
                className={`${inputClass} pr-11`}
              >
                <option value="">
                  {loadingCategories
                    ? 'Loading categories...'
                    : 'Select category'}
                </option>

                {categories.map((category) => (
                  <option
                    key={category.id}
                    value={String(category.id)}
                  >
                    {category.name}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={18}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
                style={{
                  color: 'var(--primary-color)',
                }}
              />
            </div>
          </div>

          <div>
            <label htmlFor="task" className={labelClass}>
              Task <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <select
                id="task"
                value={selectedTaskId}
                onChange={(event) =>
                  setSelectedTaskId(event.target.value)
                }
                disabled={!selectedCategoryId || loadingTasks}
                className={`${inputClass} pr-11`}
              >
                <option value="">
                  {loadingTasks
                    ? 'Loading tasks...'
                    : 'Select task'}
                </option>

                {tasks.map((task) => (
                  <option
                    key={task.id}
                    value={String(task.id)}
                  >
                    {task.name}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={18}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
                style={{
                  color: 'var(--primary-color)',
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Configuration editor */}
      {selectedCategoryId && selectedTaskId && (
        <section className={`${cardClass} overflow-hidden`}>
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
                  Configure pricing, custom fields, and booking options.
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

              <span
                className={`rounded-lg border px-3 py-2 text-xs font-semibold ${statusClass}`}
              >
                {configurationStatus}
              </span>
            </div>
          </div>

          {loadingConfiguration ? (
            <div className="flex min-h-64 flex-col items-center justify-center gap-3 p-8">
              <Loader2
                size={32}
                className="animate-spin"
                style={{
                  color: 'var(--primary-color)',
                }}
              />

              <p className="text-sm font-medium text-[#718097] dark:text-[#AAB8CC]">
                Loading configuration and revision history...
              </p>
            </div>
          ) : (
            <div className="space-y-7 p-5 md:p-6">
              {/* Pricing details */}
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
                    <h3 className="font-bold text-[#17243D] dark:text-white">
                      Pricing Details
                    </h3>

                    <p className="text-xs text-[#8190A6] dark:text-[#AAB8CC]">
                      Select the pricing model and configure its required values.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                  <div>
                    <label htmlFor="pricingModel" className={labelClass}>
                      Pricing Model
                    </label>

                    <div className="relative">
                      <select
                        id="pricingModel"
                        value={pricingModel}
                        onChange={(event) =>
                          setPricingModel(
                            event.target.value as PricingModel,
                          )
                        }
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
                        style={{
                          color: 'var(--primary-color)',
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="currency" className={labelClass}>
                      Currency (3 letters)
                    </label>

                    <input
                      id="currency"
                      type="text"
                      value={currency}
                      onChange={(event) =>
                        setCurrency(event.target.value.toUpperCase())
                      }
                      maxLength={3}
                      placeholder="INR"
                      className={inputClass}
                    />
                  </div>

                  {pricingModel === 'FIXED' && (
                    <div>
                      <label htmlFor="priceMinor" className={labelClass}>
                        Fixed Price (Minor Units)
                      </label>

                      <input
                        id="priceMinor"
                        type="number"
                        min="0"
                        step="1"
                        value={priceMinor}
                        onChange={(event) =>
                          setPriceMinor(event.target.value)
                        }
                        className={inputClass}
                      />

                      <p className="mt-2 text-xs text-[#8190A6] dark:text-[#AAB8CC]">
                        Example: ₹1,000 = 100000 paise.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Hourly pricing */}
              {pricingModel === 'HOURLY' && (
                <div className="rounded-xl border border-[#DCE7F5] bg-[#F7FAFF] p-4 dark:border-[#344A67] dark:bg-[#243650]">
                  <div className="mb-4 flex items-center gap-2">
                    <Clock3
                      size={19}
                      style={{
                        color: 'var(--primary-color)',
                      }}
                    />

                    <h3 className="font-bold text-[#263653] dark:text-white">
                      Hourly Duration
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
                    {(
                      [
                        ['minimum', 'Minimum'],
                        ['maximum', 'Maximum'],
                        ['step', 'Step'],
                        ['defaultValue', 'Default Value'],
                      ] as const
                    ).map(([key, label]) => (
                      <div key={key}>
                        <label className={labelClass}>
                          {label}
                        </label>

                        <input
                          type="number"
                          min="0.01"
                          step="0.01"
                          value={duration[key]}
                          onChange={(event) =>
                            setDuration((current) => ({
                              ...current,
                              [key]: Number(event.target.value),
                            }))
                          }
                          className={inputClass}
                        />
                      </div>
                    ))}

                    <div>
                      <label className={labelClass}>
                        Unit Label
                      </label>

                      <input
                        type="text"
                        value={duration.unitLabel}
                        onChange={(event) =>
                          setDuration((current) => ({
                            ...current,
                            unitLabel: event.target.value,
                          }))
                        }
                        placeholder="hours"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <p className="mt-3 text-xs text-[#718097] dark:text-[#B5C1D3]">
                    The default value must fall between minimum and maximum and align with the configured step.
                  </p>
                </div>
              )}

              {/* Quantity pricing */}
              {pricingModel === 'QUANTITY' && (
                <div className="rounded-xl border border-[#DCE7F5] bg-[#F7FAFF] p-4 dark:border-[#344A67] dark:bg-[#243650]">
                  <div className="mb-4 flex items-center gap-2">
                    <Layers3
                      size={19}
                      style={{
                        color: 'var(--primary-color)',
                      }}
                    />

                    <h3 className="font-bold text-[#263653] dark:text-white">
                      Quantity Pricing
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <label
                        htmlFor="unitPriceMinor"
                        className={labelClass}
                      >
                        Unit Price (Minor Units)
                      </label>

                      <input
                        id="unitPriceMinor"
                        type="number"
                        min="0"
                        step="1"
                        value={unitPriceMinor}
                        onChange={(event) =>
                          setUnitPriceMinor(event.target.value)
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="quantityJson"
                      className={labelClass}
                    >
                      Quantity Definition (JSON)
                    </label>

                    <textarea
                      id="quantityJson"
                      rows={6}
                      value={quantityJson}
                      onChange={(event) =>
                        setQuantityJson(event.target.value)
                      }
                      spellCheck={false}
                      className="w-full rounded-xl border border-[#DCE4F0] bg-white px-4 py-3 font-mono text-sm leading-6 text-[#24334B] outline-none focus:border-[var(--primary-color)] dark:border-[#37445B] dark:bg-[#18243A] dark:text-[#DCE6F4]"
                    />

                    <p className="mt-2 text-xs text-[#718097] dark:text-[#B5C1D3]">
                      Enter the quantity object using the exact property structure supported by the backend.
                    </p>
                  </div>
                </div>
              )}

              {/* Package pricing */}
              {pricingModel === 'PACKAGE' && (
                <div className="rounded-xl border border-[#DCE7F5] bg-[#F7FAFF] p-4 dark:border-[#344A67] dark:bg-[#243650]">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Package
                        size={19}
                        style={{
                          color: 'var(--primary-color)',
                        }}
                      />

                      <h3 className="font-bold text-[#263653] dark:text-white">
                        Packages
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setPackages((current) => [
                          ...current,
                          makeEmptyPackage(),
                        ])
                      }
                      className={secondaryButtonClass}
                    >
                      <Plus size={16} />
                      Add Package
                    </button>
                  </div>

                  {packages.length === 0 && (
                    <p className="rounded-xl border border-dashed border-[#DCE4F0] bg-white p-5 text-sm text-[#718097] dark:border-[#46556C] dark:bg-[#1B293F] dark:text-[#AAB8CC]">
                      No packages added yet. Add a package to configure package pricing.
                    </p>
                  )}

                  <div className="space-y-4">
                    {packages.map((item, index) => (
                      <div
                        key={index}
                        className="rounded-xl border border-[#DCE4F0] bg-white p-4 dark:border-[#46556C] dark:bg-[#1B293F]"
                      >
                        <div className="mb-4 flex items-center justify-between">
                          <p className="text-sm font-bold text-[#263653] dark:text-white">
                            Package {index + 1}
                          </p>

                          <button
                            type="button"
                            onClick={() =>
                              setPackages((current) =>
                                current.filter(
                                  (_, itemIndex) =>
                                    itemIndex !== index,
                                ),
                              )
                            }
                            className="rounded-lg p-2 text-red-500 transition-colors hover:bg-red-50 dark:hover:bg-red-500/10"
                            aria-label={`Remove package ${index + 1}`}
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                          <div>
                            <label className={labelClass}>
                              Package ID
                            </label>

                            <input
                              value={item.id}
                              onChange={(event) =>
                                updatePackage(index, {
                                  id: event.target.value,
                                })
                              }
                              className={inputClass}
                            />
                          </div>

                          <div>
                            <label className={labelClass}>
                              Package Name
                            </label>

                            <input
                              value={item.name}
                              onChange={(event) =>
                                updatePackage(index, {
                                  name: event.target.value,
                                })
                              }
                              className={inputClass}
                            />
                          </div>

                          <div>
                            <label className={labelClass}>
                              Price (Minor Units)
                            </label>

                            <input
                              type="number"
                              min="0"
                              step="1"
                              value={item.priceMinor}
                              onChange={(event) =>
                                updatePackage(index, {
                                  priceMinor: Number(
                                    event.target.value,
                                  ),
                                })
                              }
                              className={inputClass}
                            />
                          </div>

                          <div>
                            <label className={labelClass}>
                              Display Order
                            </label>

                            <input
                              type="number"
                              min="0"
                              value={item.displayOrder ?? index}
                              onChange={(event) =>
                                updatePackage(index, {
                                  displayOrder: Number(
                                    event.target.value,
                                  ),
                                })
                              }
                              className={inputClass}
                            />
                          </div>

                          <div>
                            <label className={labelClass}>
                              Estimated Duration (Minutes)
                            </label>

                            <input
                              type="number"
                              min="1"
                              value={
                                item.estimatedDurationMinutes ?? ''
                              }
                              onChange={(event) =>
                                updatePackage(index, {
                                  estimatedDurationMinutes:
                                    event.target.value === ''
                                      ? undefined
                                      : Number(event.target.value),
                                })
                              }
                              className={inputClass}
                            />
                          </div>

                          <div className="flex items-center">
                            <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#263653] dark:text-white">
                              <input
                                type="checkbox"
                                checked={item.active}
                                onChange={(event) =>
                                  updatePackage(index, {
                                    active: event.target.checked,
                                  })
                                }
                                className="h-4 w-4 accent-[var(--primary-color)]"
                              />
                              Active Package
                            </label>
                          </div>
                        </div>

                        <div className="mt-4">
                          <label className={labelClass}>
                            Description
                          </label>

                          <textarea
                            rows={2}
                            value={item.description ?? ''}
                            onChange={(event) =>
                              updatePackage(index, {
                                description: event.target.value,
                              })
                            }
                            className={inputClass}
                          />
                        </div>

                        <div className="mt-4">
                          <label className={labelClass}>
                            Inclusions (one per line)
                          </label>

                          <textarea
                            rows={3}
                            value={(item.inclusions ?? []).join('\n')}
                            onChange={(event) =>
                              updatePackage(index, {
                                inclusions: event.target.value.split('\n'),
                              })
                            }
                            className={inputClass}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Optional execution duration */}
              {pricingModel !== 'HOURLY' && (
                <div>
                  <label
                    htmlFor="executionDurationHours"
                    className={labelClass}
                  >
                    Execution Duration (Hours) - Optional
                  </label>

                  <input
                    id="executionDurationHours"
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={executionDurationHours}
                    onChange={(event) =>
                      setExecutionDurationHours(event.target.value)
                    }
                    placeholder="Enter execution duration"
                    className={`${inputClass} max-w-md`}
                  />

                  <p className="mt-2 text-xs text-[#8190A6] dark:text-[#AAB8CC]">
                    Optional for non-hourly configurations.
                  </p>
                </div>
              )}

              <div className="border-t border-[#E6ECF4] dark:border-[#34415A]" />

              {/* Booking modes */}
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
                    <h3 className="font-bold text-[#17243D] dark:text-white">
                      Booking Modes
                    </h3>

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
                      onChange={(event) =>
                        setSupportsInstant(event.target.checked)
                      }
                      className="h-5 w-5 shrink-0 cursor-pointer accent-[var(--primary-color)]"
                    />

                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm dark:bg-[#293951]"
                      style={{
                        color: 'var(--primary-color)',
                      }}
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
                      onChange={(event) =>
                        setSupportsScheduled(event.target.checked)
                      }
                      className="h-5 w-5 shrink-0 cursor-pointer accent-[var(--primary-color)]"
                    />

                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm dark:bg-[#293951]"
                      style={{
                        color: 'var(--primary-color)',
                      }}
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

              {/* Effective period */}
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
                    <h3 className="font-bold text-[#17243D] dark:text-white">
                      Effective Period
                    </h3>

                    <p className="text-xs text-[#8190A6] dark:text-[#AAB8CC]">
                      Optional start and end dates for this configuration.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="effectiveFrom"
                      className={labelClass}
                    >
                      Effective From
                    </label>

                    <input
                      id="effectiveFrom"
                      type="datetime-local"
                      value={effectiveFrom}
                      onChange={(event) =>
                        setEffectiveFrom(event.target.value)
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="effectiveUntil"
                      className={labelClass}
                    >
                      Effective Until
                    </label>

                    <input
                      id="effectiveUntil"
                      type="datetime-local"
                      value={effectiveUntil}
                      onChange={(event) =>
                        setEffectiveUntil(event.target.value)
                      }
                      min={effectiveFrom || undefined}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-[#E6ECF4] dark:border-[#34415A]" />

              {/* Custom fields */}
              <div>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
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
                      <h3 className="font-bold text-[#17243D] dark:text-white">
                        Custom Configuration Fields
                      </h3>

                      <p className="text-xs text-[#8190A6] dark:text-[#AAB8CC]">
                        Add up to 100 task-specific fields.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={addField}
                    disabled={fields.length >= 100}
                    className={secondaryButtonClass}
                  >
                    <Plus size={16} />
                    Add Field
                  </button>
                </div>

                {fields.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-[#DCE4F0] bg-[#F8FAFE] p-5 text-sm text-[#718097] dark:border-[#46556C] dark:bg-[#18243A] dark:text-[#AAB8CC]">
                    No custom fields added. Add a field if customers need to provide task-specific information.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {fields.map((field, index) => (
                      <div
                        key={index}
                        className="rounded-xl border border-[#DCE4F0] bg-[#F8FAFE] p-4 dark:border-[#46556C] dark:bg-[#18243A]"
                      >
                        <div className="mb-4 flex items-center justify-between">
                          <p className="text-sm font-bold text-[#263653] dark:text-white">
                            Field {index + 1}
                          </p>

                          <button
                            type="button"
                            onClick={() => removeField(index)}
                            className="rounded-lg p-2 text-red-500 transition-colors hover:bg-red-50 dark:hover:bg-red-500/10"
                            aria-label={`Remove field ${index + 1}`}
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                          <div>
                            <label className={labelClass}>
                              Field ID
                            </label>

                            <input
                              value={field.id}
                              onChange={(event) =>
                                updateField(index, {
                                  id: event.target.value,
                                })
                              }
                              className={inputClass}
                            />
                          </div>

                          <div>
                            <label className={labelClass}>
                              Field Label
                            </label>

                            <input
                              value={field.label}
                              onChange={(event) =>
                                updateField(index, {
                                  label: event.target.value,
                                })
                              }
                              className={inputClass}
                            />
                          </div>

                          <div>
                            <label className={labelClass}>
                              Field Type
                            </label>

                            <select
                              value={field.type}
                              onChange={(event) => {
                                const nextType =
                                  event.target.value as ConfigurationFieldType

                                updateField(index, {
                                  type: nextType,

                                  options:
                                    nextType === 'SELECT' ||
                                    nextType === 'MULTI_SELECT'
                                      ? field.options ?? []
                                      : undefined,
                                })
                              }}
                              className={inputClass}
                            >
                              {FIELD_TYPES.map((type) => (
                                <option key={type} value={type}>
                                  {type}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {(field.type === 'SELECT' ||
                          field.type === 'MULTI_SELECT') && (
                          <div className="mt-4">
                            <label className={labelClass}>
                              Options (one per line)
                            </label>

                            <textarea
                              rows={3}
                              value={(field.options ?? []).join('\n')}
                              onChange={(event) =>
                                updateField(index, {
                                  options: event.target.value.split('\n'),
                                })
                              }
                              className={inputClass}
                            />
                          </div>
                        )}

                        <label className="mt-4 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#263653] dark:text-white">
                          <input
                            type="checkbox"
                            checked={field.required}
                            onChange={(event) =>
                              updateField(index, {
                                required: event.target.checked,
                              })
                            }
                            className="h-4 w-4 accent-[var(--primary-color)]"
                          />

                          Required field
                        </label>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-3 flex items-start gap-2 text-xs text-[#718097] dark:text-[#AAB8CC]">
                  <Info
                    size={15}
                    className="mt-0.5 shrink-0"
                    style={{
                      color: 'var(--primary-color)',
                    }}
                  />

                  <p>
                    Field IDs must be unique. Labels are required. SELECT and MULTI_SELECT fields need at least one option.
                  </p>
                </div>
              </div>

              {/* Backend version */}
              <div className="rounded-xl border border-[#DCE7F5] bg-[#F3F7FD] p-4 dark:border-[#344A67] dark:bg-[#243650]">
                <div className="flex items-start gap-3">
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white dark:bg-[#1B293F]"
                    style={{
                      color: 'var(--primary-color)',
                    }}
                  >
                    <Info size={19} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-[#263653] dark:text-white">
                      Server Configuration Version
                    </p>

                    <p className="mt-1 text-xs leading-5 text-[#718097] dark:text-[#B0BDD0]">
                      Current expected version:{' '}
                      <strong className="text-[#263653] dark:text-white">
                        {expectedVersion ?? 'Not supplied'}
                      </strong>
                      . This value is read from the configuration returned by the backend and sent automatically when saving, publishing, or deactivating. It cannot be edited manually.
                    </p>

                    {configuration !== null && expectedVersion === null && (
                      <p className="mt-2 text-xs font-semibold text-amber-700 dark:text-amber-400">
                        A server version is required before updating, publishing, or deactivating this existing configuration.
                      </p>
                    )}
                    {configuration === null && (
                      <p className="mt-2 text-xs font-medium text-[#718097] dark:text-[#B0BDD0]">
                        No existing configuration found yet. Creating the first draft will omit expectedVersion until the server assigns one.
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Read-only generated JSON payload preview */}
              {previewPayload && (
                <details className="rounded-xl border border-[#DCE4F0] bg-[#F8FAFE] p-4 dark:border-[#34415A] dark:bg-[#18243A]">
                  <summary className="cursor-pointer text-sm font-semibold text-[#263653] dark:text-white">
                    Generated Payload Preview (Read-Only JSON)
                  </summary>
                  <pre className="mt-3 max-h-72 overflow-auto rounded-lg border border-[#DCE4F0] bg-white p-3 font-mono text-xs leading-5 text-[#24334B] dark:border-[#34415A] dark:bg-[#111B2D] dark:text-[#DCE6F4]">
                    {JSON.stringify(previewPayload, null, 2)}
                  </pre>
                </details>
              )}

              {/* Actions */}
              <div className="flex flex-col gap-3 border-t border-[#E6ECF4] pt-5 dark:border-[#34415A] sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  onClick={() => void handleSaveDraft()}
                  disabled={saving || loadingConfiguration}
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-50"
                  style={{
                    backgroundColor: 'var(--primary-color)',
                  }}
                >
                  {saving ? (
                    <Loader2 size={17} className="animate-spin" />
                  ) : (
                    <Save size={17} />
                  )}

                  {saving
                    ? 'Processing...'
                    : draftRevision !== null
                      ? `Update Draft (Rev ${draftRevision})`
                      : 'Create New Draft'}
                </button>

                <button
                  type="button"
                  onClick={() => void handlePublish()}
                  disabled={
                    saving ||
                    loadingConfiguration ||
                    publishRevision === null
                  }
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

                <button
                  type="button"
                  onClick={() => void handleDeactivate()}
                  disabled={
                    saving ||
                    loadingConfiguration ||
                    !configuration
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-semibold text-red-600 transition-all hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20"
                >
                  <Power size={17} />
                  Deactivate
                </button>
              </div>

              {/* Revision history */}
              <div className="border-t border-[#E6ECF4] pt-5 dark:border-[#34415A]">
                <div className="mb-4 flex items-center gap-3">
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: 'var(--primary-color-soft)',
                      color: 'var(--primary-color)',
                    }}
                  >
                    <Clock3 size={19} />
                  </div>

                  <div>
                    <h3 className="font-bold text-[#17243D] dark:text-white">
                      Revision History
                    </h3>

                    <p className="text-xs text-[#8190A6] dark:text-[#AAB8CC]">
                      Revisions returned by the configuration detail endpoint.
                    </p>
                  </div>
                </div>

                {revisions.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-[#DCE4F0] bg-[#F8FAFE] p-4 text-sm text-[#718097] dark:border-[#46556C] dark:bg-[#18243A] dark:text-[#AAB8CC]">
                    No revision history was returned for this configuration.
                  </p>
                ) : (
                  <div className="overflow-x-auto rounded-xl border border-[#E1E8F2] dark:border-[#34415A]">
                    <table className="w-full min-w-[500px] text-left text-sm">
                      <thead className="bg-[#F5F8FD] text-xs uppercase tracking-wide text-[#718097] dark:bg-[#26364E] dark:text-[#B5C1D3]">
                        <tr>
                          <th className="px-4 py-3 font-semibold">
                            Revision
                          </th>

                          <th className="px-4 py-3 font-semibold">
                            Status
                          </th>

                          <th className="px-4 py-3 font-semibold">
                            Created
                          </th>

                          <th className="px-4 py-3 font-semibold">
                            Published
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-[#E8EDF5] dark:divide-[#34415A]">
                        {revisions.map((item, index) => (
                          <tr
                            key={`${item.revision ?? 'revision'}-${index}`}
                            className="bg-white dark:bg-[#202D43]"
                          >
                            <td className="px-4 py-3 font-semibold text-[#263653] dark:text-white">
                              {getRevisionLabel(item)}
                            </td>

                            <td className="px-4 py-3 text-[#52627B] dark:text-[#C4D0DF]">
                              {item.state ?? item.status ?? '—'}
                            </td>

                            <td className="px-4 py-3 text-[#52627B] dark:text-[#C4D0DF]">
                              {item.createdAt
                                ? new Date(
                                    item.createdAt,
                                  ).toLocaleString()
                                : '—'}
                            </td>

                            <td className="px-4 py-3 text-[#52627B] dark:text-[#C4D0DF]">
                              {item.publishedAt
                                ? new Date(
                                    item.publishedAt,
                                  ).toLocaleString()
                                : '—'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Current revision information */}
              <div className="flex flex-col gap-3 rounded-xl border border-[#DCE7F5] bg-[#F3F7FD] p-4 dark:border-[#344A67] dark:bg-[#243650] sm:flex-row sm:items-start">
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white dark:bg-[#1B293F]"
                  style={{
                    color: 'var(--primary-color)',
                  }}
                >
                  <Info size={19} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#263653] dark:text-white">
                    Current Revision:{' '}
                    <span
                      style={{
                        color: 'var(--primary-color)',
                      }}
                    >
                      {revision ?? 'No draft revision'}
                    </span>
                  </p>

                  <p className="mt-1 text-xs leading-5 text-[#718097] dark:text-[#B0BDD0]">
                    Publishing a revision does not automatically activate the configuration. Backend approval policies must still be satisfied.
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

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

          <h3 className="text-lg font-bold text-[#17243D] dark:text-white">
            Select a Category
          </h3>

          <p className="mt-2 max-w-md text-sm leading-6 text-[#718097] dark:text-[#AAB8CC]">
            Choose a category and task above to view and manage its service configuration, pricing details, and booking options.
          </p>
        </div>
      )}
    </div>
  )
}
