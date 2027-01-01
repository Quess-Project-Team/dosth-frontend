// import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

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
//   publishServiceConfiguration,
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

// const PRICING_MODELS: PricingModel[] = ['HOURLY', 'FIXED', 'QUANTITY', 'PACKAGE']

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
//   pricingModel: string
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
//   return value !== null && typeof value === 'object' && !Array.isArray(value)
// }

// function extractArray<T>(value: unknown): T[] {
//   if (Array.isArray(value)) return value as T[]

//   if (!isRecord(value)) return []

//   const possibleArrayKeys = [
//     'data',
//     'content',
//     'items',
//     'configurations',
//     'results',
//     'categories',
//     'tasks',
//   ]

//   for (const key of possibleArrayKeys) {
//     if (Array.isArray(value[key])) {
//       return value[key] as T[]
//     }
//   }

//   for (const key of ['data', 'result']) {
//     if (isRecord(value[key])) {
//       const result = extractArray<T>(value[key])
//       if (result.length > 0) return result
//     }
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

//   return error instanceof Error ? error.message : 'Something went wrong. Please try again.'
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
//     .filter(isRecord)
//     .map((item) => ({
//       id: getOptionId(item),
//       name: getOptionName(item),
//     }))
//     .filter(
//       (item): item is { id: string | number; name: string } =>
//         item.id !== null && item.name.trim().length > 0,
//     )
// }

// function getRevision(configuration: ServiceConfiguration | null): number | null {
//   if (configuration?.revision === undefined || configuration.revision === null) {
//     return null
//   }

//   const revision = Number(configuration.revision)

//   return Number.isInteger(revision) && revision >= 0 ? revision : null
// }

// /**
//  * Only use the configuration-level expectedVersion.
//  * Do not infer it from revision history.
//  */
// function getExpectedVersion(configuration: ServiceConfiguration | null): number | null {
//   const rawVersion = configuration?.expectedVersion ?? configuration?.version

//   if (rawVersion === undefined || rawVersion === null) {
//     return null
//   }

//   const version = Number(rawVersion)

//   if (!Number.isSafeInteger(version) || version < 0) {
//     return null
//   }

//   return version
// }

// function getDraftRevision(
//   configuration: ServiceConfiguration | null,
//   revisions: ServiceConfigurationRevision[],
// ): number | null {
//   const configState = String(configuration?.state ?? '').toUpperCase()
//   const configRevision = getRevision(configuration)

//   if (configState === 'DRAFT' && configRevision !== null) {
//     return configRevision
//   }

//   const draftEntry = revisions.find(
//     (item) =>
//       String(item.state ?? item.status ?? '').toUpperCase() === 'DRAFT' &&
//       item.revision !== undefined &&
//       item.revision !== null,
//   )

//   if (!draftEntry) return null

//   const parsed = Number(draftEntry.revision)
//   return Number.isInteger(parsed) && parsed >= 0 ? parsed : null
// }

// function toDateTimeLocal(value?: string | null): string {
//   if (!value) return ''

//   const date = new Date(value)

//   if (Number.isNaN(date.getTime())) return ''

//   const offset = date.getTimezoneOffset() * 60000

//   return new Date(date.getTime() - offset).toISOString().slice(0, 16)
// }

// function toIsoDate(value: string): string | null {
//   if (!value) return null

//   const date = new Date(value)

//   return Number.isNaN(date.getTime()) ? null : date.toISOString()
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
//   return revision.revision === undefined || revision.revision === null
//     ? 'Revision'
//     : `Revision ${revision.revision}`
// }

// function normalizeConfigurationList(response: unknown): ConfigurationListItem[] {
//   return extractArray<unknown>(response)
//     .filter(isRecord)
//     .map((item) => {
//       const category = isRecord(item.category) ? item.category : {}
//       const task = isRecord(item.task) ? item.task : {}

//       const categoryId = item.categoryId ?? category.id
//       const taskId = item.taskId ?? task.id
//       const categoryName = item.categoryName ?? category.name
//       const taskName = item.taskName ?? task.name

//       const parsedRevision = Number(item.revision)

//       return {
//         categoryId:
//           typeof categoryId === 'string' || typeof categoryId === 'number' ? categoryId : '',
//         taskId: typeof taskId === 'string' || typeof taskId === 'number' ? taskId : '',
//         categoryName: typeof categoryName === 'string' ? categoryName : 'Category',
//         taskName: typeof taskName === 'string' ? taskName : 'Task',
//         pricingModel: String(item.pricingModel ?? item.model ?? '—'),
//         state: String(item.state ?? item.status ?? 'UNKNOWN'),
//         revision: Number.isInteger(parsedRevision) && parsedRevision >= 0 ? parsedRevision : null,
//       }
//     })
//     .filter((item) => item.categoryId !== '' && item.taskId !== '')
// }

// function normalizeFields(value: unknown): ConfigurationField[] {
//   if (!Array.isArray(value)) return []

//   return value.filter(isRecord).map((field, index) => {
//     const rawType = String(field.type ?? 'TEXT').toUpperCase() as ConfigurationFieldType

//     const type = FIELD_TYPES.includes(rawType) ? rawType : 'TEXT'

//     const options = Array.isArray(field.options) ? field.options.map(String) : undefined

//     return {
//       id: String(field.id ?? `field_${index + 1}`),
//       label: String(field.label ?? ''),
//       type,
//       required: Boolean(field.required),
//       ...(type === 'SELECT' || type === 'MULTI_SELECT' ? { options: options ?? [] } : {}),
//     }
//   })
// }

// export default function ServiceConfigurations() {
//   const [categories, setCategories] = useState<CategoryOption[]>([])
//   const [tasks, setTasks] = useState<TaskOption[]>([])

//   const [configurationList, setConfigurationList] = useState<ConfigurationListItem[]>([])
//   const [listSearch, setListSearch] = useState('')
//   const [listStateFilter, setListStateFilter] = useState('ALL')
//   const [listModelFilter, setListModelFilter] = useState('ALL')

//   const [selectedCategoryId, setSelectedCategoryId] = useState('')
//   const [selectedTaskId, setSelectedTaskId] = useState('')

//   const [configuration, setConfiguration] = useState<ServiceConfiguration | null>(null)

//   const [revisions, setRevisions] = useState<ServiceConfigurationRevision[]>([])

//   const [pricingModel, setPricingModel] = useState<PricingModel>('FIXED')
//   const [currency, setCurrency] = useState('INR')
//   const [priceMinor, setPriceMinor] = useState('0')

//   const [duration, setDuration] = useState<HourlyDuration>({
//     minimum: 1,
//     maximum: 8,
//     step: 1,
//     defaultValue: 1,
//     unitLabel: 'hours',
//   })

//   const [quantityJson, setQuantityJson] = useState('{}')
//   const [unitPriceMinor, setUnitPriceMinor] = useState('0')

//   const [packages, setPackages] = useState<ServiceConfigurationPackage[]>([])

//   const [executionDurationHours, setExecutionDurationHours] = useState('')
//   const [fields, setFields] = useState<ConfigurationField[]>([])

//   const [supportsInstant, setSupportsInstant] = useState(true)
//   const [supportsScheduled, setSupportsScheduled] = useState(true)

//   const [effectiveFrom, setEffectiveFrom] = useState('')
//   const [effectiveUntil, setEffectiveUntil] = useState('')

//   const [expectedVersion, setExpectedVersion] = useState<number | null>(null)

//   const [loadingCategories, setLoadingCategories] = useState(false)
//   const [loadingTasks, setLoadingTasks] = useState(false)
//   const [loadingConfiguration, setLoadingConfiguration] = useState(false)
//   const [loadingList, setLoadingList] = useState(false)
//   const [saving, setSaving] = useState(false)

//   const [error, setError] = useState('')
//   const [message, setMessage] = useState('')

//   const detailRequestId = useRef(0)

//   const selectedCategory = useMemo(
//     () => categories.find((category) => String(category.id) === selectedCategoryId),
//     [categories, selectedCategoryId],
//   )

//   const selectedTask = useMemo(
//     () => tasks.find((task) => String(task.id) === selectedTaskId),
//     [tasks, selectedTaskId],
//   )

//   const revision = getRevision(configuration)
//   const draftRevision = useMemo(
//     () => getDraftRevision(configuration, revisions),
//     [configuration, revisions],
//   )
//   const publishRevision = draftRevision ?? revision

//   const filteredConfigurationList = useMemo(() => {
//     const query = listSearch.trim().toLowerCase()

//     return configurationList.filter((item) => {
//       const matchesQuery =
//         !query ||
//         item.categoryName.toLowerCase().includes(query) ||
//         item.taskName.toLowerCase().includes(query) ||
//         String(item.categoryId).toLowerCase().includes(query) ||
//         String(item.taskId).toLowerCase().includes(query)

//       const matchesState = listStateFilter === 'ALL' || item.state.toUpperCase() === listStateFilter

//       const matchesModel =
//         listModelFilter === 'ALL' || item.pricingModel.toUpperCase() === listModelFilter

//       return matchesQuery && matchesState && matchesModel
//     })
//   }, [configurationList, listSearch, listStateFilter, listModelFilter])

//   const previewPayload = useMemo(() => {
//     if (!selectedCategoryId || !selectedTaskId) return null

//     const definition: ServiceConfigurationDraftRequest['definition'] = {
//       currency: currency.trim().toUpperCase(),
//       fields: fields.map((field) => ({
//         id: field.id.trim(),
//         label: field.label.trim(),
//         type: field.type,
//         required: Boolean(field.required),
//         ...(field.type === 'SELECT' || field.type === 'MULTI_SELECT'
//           ? {
//               options: (field.options ?? []).map((option) => option.trim()).filter(Boolean),
//             }
//           : {}),
//       })),
//     }

//     if (executionDurationHours.trim() && pricingModel !== 'HOURLY') {
//       const parsedExec = Number(executionDurationHours)
//       if (Number.isFinite(parsedExec) && parsedExec > 0) {
//         definition.executionDurationHours = parsedExec
//       }
//     }

//     if (pricingModel === 'HOURLY') {
//       definition.duration = {
//         minimum: duration.minimum,
//         maximum: duration.maximum,
//         step: duration.step,
//         defaultValue: duration.defaultValue,
//         unitLabel: duration.unitLabel.trim(),
//       }
//     } else if (pricingModel === 'FIXED') {
//       definition.priceMinor = Number(priceMinor)
//     } else if (pricingModel === 'QUANTITY') {
//       let parsedQuantity: unknown = {}
//       try {
//         const candidate: unknown = JSON.parse(quantityJson)
//         if (isRecord(candidate)) parsedQuantity = candidate
//       } catch {
//         parsedQuantity = '(invalid JSON)'
//       }
//       definition.quantity = parsedQuantity
//       definition.unitPriceMinor = Number(unitPriceMinor)
//     } else if (pricingModel === 'PACKAGE') {
//       definition.packages = packages.map((item, index) => ({
//         id: item.id.trim(),
//         name: item.name.trim(),
//         active: Boolean(item.active),
//         priceMinor: Number(item.priceMinor),
//         ...(item.description?.trim() ? { description: item.description.trim() } : {}),
//         displayOrder: Number(item.displayOrder ?? index),
//         ...(item.estimatedDurationMinutes !== undefined
//           ? { estimatedDurationMinutes: Number(item.estimatedDurationMinutes) }
//           : {}),
//         ...(item.inclusions?.length
//           ? {
//               inclusions: item.inclusions.map((value) => value.trim()).filter(Boolean),
//             }
//           : {}),
//       }))
//     }

//     return {
//       pricingModel,
//       definition,
//       supportsInstant,
//       supportsScheduled,
//       ...(effectiveFrom ? { effectiveFrom: toIsoDate(effectiveFrom) } : {}),
//       ...(effectiveUntil ? { effectiveUntil: toIsoDate(effectiveUntil) } : {}),
//       ...(expectedVersion !== null ? { expectedVersion } : {}),
//     }
//   }, [
//     selectedCategoryId,
//     selectedTaskId,
//     pricingModel,
//     currency,
//     fields,
//     executionDurationHours,
//     duration,
//     priceMinor,
//     quantityJson,
//     unitPriceMinor,
//     packages,
//     supportsInstant,
//     supportsScheduled,
//     effectiveFrom,
//     effectiveUntil,
//     expectedVersion,
//   ])

//   const configurationStatus =
//     configuration?.state || (configuration?.active ? 'ACTIVE' : 'NOT CONFIGURED')

//   const statusUpper = String(configurationStatus).toUpperCase()

//   const statusIsActive = statusUpper === 'ACTIVE'

//   const statusIsPending = statusUpper.includes('PENDING') || statusUpper.includes('REVIEW')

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

//     setExpectedVersion(null)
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
//       const requestId = ++detailRequestId.current

//       resetConfigurationForm()

//       if (!categoryId || !taskId) {
//         setLoadingConfiguration(false)
//         return
//       }

//       try {
//         setLoadingConfiguration(true)
//         setError('')
//         setMessage('')

//         const result = await fetchServiceConfiguration(categoryId, taskId)

//         if (requestId !== detailRequestId.current) return

//         const config = result.configuration ?? null

//         const revisionList = Array.isArray(result.revisions) ? result.revisions : []

//         setConfiguration(config)
//         setRevisions(revisionList)

//         // Version must come from the configuration itself.
//         setExpectedVersion(getExpectedVersion(config))

//         if (!config) return

//         const rawModel = String(config.pricingModel ?? 'FIXED').toUpperCase() as PricingModel

//         const model = PRICING_MODELS.includes(rawModel) ? rawModel : 'FIXED'

//         setPricingModel(model)
//         setCurrency(config.definition?.currency ?? 'INR')
//         setPriceMinor(String(config.definition?.priceMinor ?? 0))

//         const savedDuration = config.definition?.duration

//         if (savedDuration) {
//           setDuration({
//             minimum: Number(savedDuration.minimum ?? 1),
//             maximum: Number(savedDuration.maximum ?? 8),
//             step: Number(savedDuration.step ?? 1),
//             defaultValue: Number(savedDuration.defaultValue ?? 1),
//             unitLabel: String(savedDuration.unitLabel ?? 'hours'),
//           })
//         }

//         setQuantityJson(JSON.stringify(config.definition?.quantity ?? {}, null, 2))

//         setUnitPriceMinor(String(config.definition?.unitPriceMinor ?? 0))

//         setPackages(Array.isArray(config.definition?.packages) ? config.definition.packages : [])

//         setExecutionDurationHours(
//           config.definition?.executionDurationHours === undefined
//             ? ''
//             : String(config.definition.executionDurationHours),
//         )

//         setFields(normalizeFields(config.definition?.fields))

//         setSupportsInstant(Boolean(config.supportsInstant))
//         setSupportsScheduled(Boolean(config.supportsScheduled))

//         setEffectiveFrom(toDateTimeLocal(config.effectiveFrom))
//         setEffectiveUntil(toDateTimeLocal(config.effectiveUntil))
//       } catch (err) {
//         if (requestId === detailRequestId.current) {
//           setError(getErrorMessage(err))
//         }
//       } finally {
//         if (requestId === detailRequestId.current) {
//           setLoadingConfiguration(false)
//         }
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

//         const response = await axiosClient.get(ENDPOINTS.categories.list)

//         if (!active) return

//         const responseData = isRecord(response) && 'data' in response ? response.data : response

//         setCategories(normalizeOptions(extractArray<unknown>(responseData)))
//       } catch (err) {
//         if (active) {
//           setError(getErrorMessage(err))
//         }
//       } finally {
//         if (active) {
//           setLoadingCategories(false)
//         }
//       }
//     }

//     void loadCategories()

//     return () => {
//       active = false
//     }
//   }, [])

//   // Load configuration list.
//   useEffect(() => {
//     void refreshConfigurationList()
//   }, [refreshConfigurationList])

//   // Load tasks when the category changes.
//   // Do not clear selectedTaskId here because the existing-list Open
//   // action can select category and task together.
//   useEffect(() => {
//     let active = true

//     setTasks([])
//     resetConfigurationForm()

//     setError('')
//     setMessage('')

//     if (!selectedCategoryId) {
//       setLoadingTasks(false)

//       return () => {
//         active = false
//       }
//     }

//     async function loadTasks() {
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
//         if (active) {
//           setLoadingTasks(false)
//         }
//       }
//     }

//     void loadTasks()

//     return () => {
//       active = false
//     }
//   }, [selectedCategoryId, resetConfigurationForm])

//   // Load configuration detail when category/task selection changes.
//   useEffect(() => {
//     void loadConfigurationDetail(selectedCategoryId, selectedTaskId)

//     return () => {
//       detailRequestId.current += 1
//     }
//   }, [selectedCategoryId, selectedTaskId, loadConfigurationDetail])

//   function updateField(index: number, updates: Partial<ConfigurationField>) {
//     setFields((current) =>
//       current.map((field, fieldIndex) => (fieldIndex === index ? { ...field, ...updates } : field)),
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
//     setFields((current) => current.filter((_, fieldIndex) => fieldIndex !== index))
//   }

//   function updatePackage(index: number, updates: Partial<ServiceConfigurationPackage>) {
//     setPackages((current) =>
//       current.map((item, itemIndex) => (itemIndex === index ? { ...item, ...updates } : item)),
//     )
//   }

//   function validateFields(): boolean {
//     const ids = new Set<string>()

//     for (const field of fields) {
//       const fieldId = field.id.trim()
//       const fieldLabel = field.label.trim()

//       if (!fieldId) {
//         setError('Every custom field must have an ID.')
//         return false
//       }

//       if (!fieldLabel) {
//         setError('Every custom field must have a label.')
//         return false
//       }

//       if (ids.has(fieldId)) {
//         setError(`Duplicate custom field ID: ${fieldId}`)
//         return false
//       }

//       ids.add(fieldId)

//       if (!FIELD_TYPES.includes(field.type)) {
//         setError(`Invalid field type for ${fieldLabel}.`)
//         return false
//       }

//       if (field.type === 'SELECT' || field.type === 'MULTI_SELECT') {
//         const options = (field.options ?? []).map((option) => option.trim()).filter(Boolean)

//         if (options.length === 0) {
//           setError(`Please add at least one option for ${fieldLabel}.`)
//           return false
//         }

//         if (new Set(options).size !== options.length) {
//           setError(`Duplicate options are not allowed for ${fieldLabel}.`)
//           return false
//         }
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
//       new Date(effectiveFrom).getTime() >= new Date(effectiveUntil).getTime()
//     ) {
//       setError('Effective Until must be later than Effective From.')
//       return null
//     }

//     if (!validateFields()) return null

//     // Existing configurations require the server-supplied lock version.
//     // For a brand-new configuration (no existing record yet), allow draft creation
//     // without inventing an expectedVersion.
//     if (configuration !== null && expectedVersion === null) {
//       setError(
//         'The backend has not supplied an expected version for this configuration. Refresh the detail response before saving.',
//       )
//       return null
//     }

//     const definition: ServiceConfigurationDraftRequest['definition'] = {
//       currency: currency.trim().toUpperCase(),

//       fields: fields.map((field) => ({
//         id: field.id.trim(),
//         label: field.label.trim(),
//         type: field.type,
//         required: Boolean(field.required),

//         ...(field.type === 'SELECT' || field.type === 'MULTI_SELECT'
//           ? {
//               options: (field.options ?? []).map((option) => option.trim()).filter(Boolean),
//             }
//           : {}),
//       })),
//     }

//     const optionalExecutionDuration = Number(executionDurationHours)

//     if (
//       executionDurationHours.trim() &&
//       (!Number.isFinite(optionalExecutionDuration) || optionalExecutionDuration <= 0)
//     ) {
//       setError('Execution duration must be greater than zero.')
//       return null
//     }

//     if (executionDurationHours.trim() && pricingModel !== 'HOURLY') {
//       definition.executionDurationHours = optionalExecutionDuration
//     }

//     // HOURLY pricing.
//     if (pricingModel === 'HOURLY') {
//       const values = [duration.minimum, duration.maximum, duration.step, duration.defaultValue]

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

//       const stepCount = (duration.defaultValue - duration.minimum) / duration.step

//       if (Math.abs(stepCount - Math.round(stepCount)) > 0.000001) {
//         setError('Default duration must align with the configured duration step.')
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

//     // FIXED pricing.
//     if (pricingModel === 'FIXED') {
//       const price = Number(priceMinor)

//       if (!Number.isSafeInteger(price) || price < 0) {
//         setError('Enter a valid fixed price in minor currency units.')
//         return null
//       }

//       definition.priceMinor = price
//     }

//     // QUANTITY pricing.
//     if (pricingModel === 'QUANTITY') {
//       const unitPrice = Number(unitPriceMinor)

//       if (!Number.isSafeInteger(unitPrice) || unitPrice < 0) {
//         setError('Enter a valid unit price in minor currency units.')
//         return null
//       }

//       let quantityDefinition: unknown

//       try {
//         quantityDefinition = JSON.parse(quantityJson)
//       } catch {
//         setError('Quantity must contain valid JSON.')
//         return null
//       }

//       if (!isRecord(quantityDefinition)) {
//         setError('Quantity definition must be a JSON object.')
//         return null
//       }

//       definition.quantity = quantityDefinition
//       definition.unitPriceMinor = unitPrice
//     }

//     // PACKAGE pricing.
//     if (pricingModel === 'PACKAGE') {
//       if (packages.length === 0) {
//         setError('Add at least one package.')
//         return null
//       }

//       const packageIds = new Set<string>()

//       for (const item of packages) {
//         const id = item.id.trim()
//         const name = item.name.trim()
//         const packagePrice = Number(item.priceMinor)
//         const displayOrder = Number(item.displayOrder ?? 0)

//         if (!id || !name) {
//           setError('Every package must have an ID and a name.')
//           return null
//         }

//         if (packageIds.has(id)) {
//           setError(`Duplicate package ID: ${id}`)
//           return null
//         }

//         packageIds.add(id)

//         if (!Number.isSafeInteger(packagePrice) || packagePrice < 0) {
//           setError(`Enter a valid price for package "${name}".`)
//           return null
//         }

//         if (!Number.isInteger(displayOrder) || displayOrder < 0) {
//           setError(`Enter a valid display order for package "${name}".`)
//           return null
//         }

//         if (
//           item.estimatedDurationMinutes !== undefined &&
//           (!Number.isInteger(Number(item.estimatedDurationMinutes)) ||
//             Number(item.estimatedDurationMinutes) <= 0)
//         ) {
//           setError(`Enter a valid estimated duration for package "${name}".`)
//           return null
//         }
//       }

//       definition.packages = packages.map((item, index) => ({
//         id: item.id.trim(),
//         name: item.name.trim(),
//         active: Boolean(item.active),
//         priceMinor: Number(item.priceMinor),

//         ...(item.description?.trim() ? { description: item.description.trim() } : {}),

//         displayOrder: Number(item.displayOrder ?? index),

//         ...(item.estimatedDurationMinutes !== undefined
//           ? {
//               estimatedDurationMinutes: Number(item.estimatedDurationMinutes),
//             }
//           : {}),

//         ...(item.inclusions?.length
//           ? {
//               inclusions: item.inclusions.map((value) => value.trim()).filter(Boolean),
//             }
//           : {}),
//       }))
//     }

//     return {
//       pricingModel,
//       definition,
//       supportsInstant,
//       supportsScheduled,

//       ...(effectiveFrom ? { effectiveFrom: toIsoDate(effectiveFrom) } : {}),

//       ...(effectiveUntil ? { effectiveUntil: toIsoDate(effectiveUntil) } : {}),

//       ...(expectedVersion !== null ? { expectedVersion } : {}),
//     }
//   }

//   async function reloadCurrentConfiguration() {
//     await loadConfigurationDetail(selectedCategoryId, selectedTaskId)

//     await refreshConfigurationList()
//   }

//   async function handleSaveDraft() {
//     const payload = buildPayload()

//     if (!payload) return

//     try {
//       setSaving(true)
//       setError('')
//       setMessage('')

//       const result =
//         draftRevision !== null
//           ? await updateServiceConfigurationDraft(
//               selectedCategoryId,
//               selectedTaskId,
//               draftRevision,
//               payload,
//             )
//           : await createServiceConfigurationDraft(selectedCategoryId, selectedTaskId, payload)

//       if (result) {
//         setConfiguration(result)

//         const returnedVersion = getExpectedVersion(result)

//         if (returnedVersion !== null) {
//           setExpectedVersion(returnedVersion)
//         }
//       }

//       await reloadCurrentConfiguration()

//       setMessage('Service configuration draft saved successfully.')
//     } catch (err) {
//       setError(getErrorMessage(err))
//     } finally {
//       setSaving(false)
//     }
//   }

//   async function handlePublish() {
//     if (!configuration || publishRevision === null) {
//       setError('Please save a draft before publishing.')
//       return
//     }

//     if (expectedVersion === null) {
//       setError(
//         'The backend has not supplied an expected version. Refresh the configuration before publishing.',
//       )
//       return
//     }

//     if (!window.confirm(`Are you sure you want to publish revision ${publishRevision}?`)) {
//       return
//     }

//     try {
//       setSaving(true)
//       setError('')
//       setMessage('')

//       await publishServiceConfiguration(selectedCategoryId, selectedTaskId, publishRevision, {
//         expectedVersion,
//       })

//       await reloadCurrentConfiguration()

//       setMessage('Publish request submitted successfully. Activation may require approval.')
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

//     if (expectedVersion === null) {
//       setError(
//         'The backend has not supplied an expected version. Refresh the configuration before deactivating.',
//       )
//       return
//     }

//     if (!window.confirm('Are you sure you want to deactivate this service configuration?')) {
//       return
//     }

//     try {
//       setSaving(true)
//       setError('')
//       setMessage('')

//       await deactivateServiceConfiguration(selectedCategoryId, selectedTaskId, { expectedVersion })

//       await reloadCurrentConfiguration()

//       setMessage('Service configuration deactivated successfully.')
//     } catch (err) {
//       setError(getErrorMessage(err))
//     } finally {
//       setSaving(false)
//     }
//   }

//   function handleCategoryChange(value: string) {
//     setSelectedCategoryId(value)
//     setSelectedTaskId('')
//   }

//   function handleListItemSelect(item: ConfigurationListItem) {
//     setSelectedCategoryId(String(item.categoryId))
//     setSelectedTaskId(String(item.taskId))
//   }

//   return (
//     <div className="min-h-full space-y-6 bg-[#F3F7FD] p-4 dark:bg-[#17243A] md:p-6">
//       <div className="relative overflow-hidden rounded-2xl border border-[#E2EAF5] bg-gradient-to-r from-white via-[#F4F8FF] to-[#EAF2FF] p-5 dark:border-[#34445E] dark:from-[#202D43] dark:via-[#202D43] dark:to-[#263954] md:p-6">
//         <div
//           className="pointer-events-none absolute -right-10 -top-20 h-56 w-56 rounded-full blur-3xl"
//           style={{
//             backgroundColor: 'var(--primary-color-soft)',
//           }}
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

//       {error && (
//         <div
//           role="alert"
//           className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
//         >
//           <XCircle size={19} className="mt-0.5 shrink-0" />
//           <p>{error}</p>
//         </div>
//       )}

//       {message && (
//         <div
//           role="status"
//           className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700 dark:border-green-500/30 dark:bg-green-500/10 dark:text-green-300"
//         >
//           <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
//           <p>{message}</p>
//         </div>
//       )}

//       {/* Existing configurations */}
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
//             {loadingList ? <Loader2 size={16} className="animate-spin" /> : <Layers3 size={16} />}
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
//             No existing configurations were returned. You can select a category and task below to
//             create a draft.
//           </p>
//         ) : (
//           <div className="space-y-4">
//             <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
//               <input
//                 type="search"
//                 value={listSearch}
//                 onChange={(event) => setListSearch(event.target.value)}
//                 placeholder="Search category or task..."
//                 aria-label="Search existing configurations"
//                 className={inputClass}
//               />

//               <select
//                 value={listStateFilter}
//                 onChange={(event) => setListStateFilter(event.target.value)}
//                 aria-label="Filter configurations by status"
//                 className={inputClass}
//               >
//                 <option value="ALL">All Statuses</option>
//                 <option value="DRAFT">DRAFT</option>
//                 <option value="PUBLISHED">PUBLISHED</option>
//                 <option value="ACTIVE">ACTIVE</option>
//                 <option value="INACTIVE">INACTIVE</option>
//               </select>

//               <select
//                 value={listModelFilter}
//                 onChange={(event) => setListModelFilter(event.target.value)}
//                 aria-label="Filter configurations by pricing model"
//                 className={inputClass}
//               >
//                 <option value="ALL">All Pricing Models</option>
//                 {PRICING_MODELS.map((model) => (
//                   <option key={model} value={model}>
//                     {model}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             {filteredConfigurationList.length === 0 ? (
//               <p className="rounded-xl border border-dashed border-[#DCE4F0] bg-[#F8FAFE] px-4 py-5 text-sm text-[#718097] dark:border-[#46556C] dark:bg-[#18243A] dark:text-[#AAB8CC]">
//                 No configurations match the current search or filters.
//               </p>
//             ) : (
//               <div className="overflow-x-auto rounded-xl border border-[#E1E8F2] dark:border-[#34415A]">
//                 <table className="w-full min-w-[680px] text-left text-sm">
//                   <thead className="bg-[#F5F8FD] text-xs uppercase tracking-wide text-[#718097] dark:bg-[#26364E] dark:text-[#B5C1D3]">
//                     <tr>
//                       <th className="px-4 py-3 font-semibold">Category</th>
//                       <th className="px-4 py-3 font-semibold">Task</th>
//                       <th className="px-4 py-3 font-semibold">Pricing Model</th>
//                       <th className="px-4 py-3 font-semibold">Status</th>
//                       <th className="px-4 py-3 font-semibold">Revision</th>
//                       <th className="px-4 py-3 text-right font-semibold">Action</th>
//                     </tr>
//                   </thead>

//                   <tbody className="divide-y divide-[#E8EDF5] dark:divide-[#34415A]">
//                     {filteredConfigurationList.map((item, index) => (
//                       <tr
//                         key={`${item.categoryId}-${item.taskId}-${index}`}
//                         className="bg-white dark:bg-[#202D43]"
//                       >
//                         <td className="px-4 py-3 font-semibold text-[#263653] dark:text-white">
//                           {item.categoryName}
//                         </td>

//                         <td className="px-4 py-3 text-[#52627B] dark:text-[#C4D0DF]">
//                           {item.taskName}
//                         </td>

//                         <td className="px-4 py-3 text-[#52627B] dark:text-[#C4D0DF]">
//                           {item.pricingModel}
//                         </td>

//                         <td className="px-4 py-3">
//                           <span className="rounded-lg border border-[#E0E6EF] bg-[#F1F4F9] px-2.5 py-1 text-xs font-semibold text-[#64748B] dark:border-[#45536A] dark:bg-[#303D53] dark:text-[#B5C1D3]">
//                             {item.state}
//                           </span>
//                         </td>

//                         <td className="px-4 py-3 text-[#52627B] dark:text-[#C4D0DF]">
//                           {item.revision ?? '—'}
//                         </td>

//                         <td className="px-4 py-3 text-right">
//                           <button
//                             type="button"
//                             onClick={() => handleListItemSelect(item)}
//                             className="rounded-lg px-3 py-2 text-xs font-bold transition-colors hover:bg-[#F0F4FB] dark:hover:bg-[#30415B]"
//                             style={{
//                               color: 'var(--primary-color)',
//                             }}
//                           >
//                             Open
//                           </button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             )}
//           </div>
//         )}
//       </section>

//       {/* Category and task selection */}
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
//                 onChange={(event) => handleCategoryChange(event.target.value)}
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
//                 style={{
//                   color: 'var(--primary-color)',
//                 }}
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
//                 style={{
//                   color: 'var(--primary-color)',
//                 }}
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Configuration editor */}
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
//                 style={{
//                   color: 'var(--primary-color)',
//                 }}
//               />

//               <p className="text-sm font-medium text-[#718097] dark:text-[#AAB8CC]">
//                 Loading configuration and revision history...
//               </p>
//             </div>
//           ) : (
//             <div className="space-y-7 p-5 md:p-6">
//               {/* Pricing details */}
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
//                         style={{
//                           color: 'var(--primary-color)',
//                         }}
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
//                       onChange={(event) => setCurrency(event.target.value.toUpperCase())}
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
//                         onChange={(event) => setPriceMinor(event.target.value)}
//                         className={inputClass}
//                       />

//                       <p className="mt-2 text-xs text-[#8190A6] dark:text-[#AAB8CC]">
//                         Example: ₹1,000 = 100000 paise.
//                       </p>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {/* Hourly pricing */}
//               {pricingModel === 'HOURLY' && (
//                 <div className="rounded-xl border border-[#DCE7F5] bg-[#F7FAFF] p-4 dark:border-[#344A67] dark:bg-[#243650]">
//                   <div className="mb-4 flex items-center gap-2">
//                     <Clock3
//                       size={19}
//                       style={{
//                         color: 'var(--primary-color)',
//                       }}
//                     />

//                     <h3 className="font-bold text-[#263653] dark:text-white">Hourly Duration</h3>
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
//                     The default value must fall between minimum and maximum and align with the
//                     configured step.
//                   </p>
//                 </div>
//               )}

//               {/* Quantity pricing */}
//               {pricingModel === 'QUANTITY' && (
//                 <div className="rounded-xl border border-[#DCE7F5] bg-[#F7FAFF] p-4 dark:border-[#344A67] dark:bg-[#243650]">
//                   <div className="mb-4 flex items-center gap-2">
//                     <Layers3
//                       size={19}
//                       style={{
//                         color: 'var(--primary-color)',
//                       }}
//                     />

//                     <h3 className="font-bold text-[#263653] dark:text-white">Quantity Pricing</h3>
//                   </div>

//                   <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
//                     <div>
//                       <label htmlFor="unitPriceMinor" className={labelClass}>
//                         Unit Price (Minor Units)
//                       </label>

//                       <input
//                         id="unitPriceMinor"
//                         type="number"
//                         min="0"
//                         step="1"
//                         value={unitPriceMinor}
//                         onChange={(event) => setUnitPriceMinor(event.target.value)}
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
//                       onChange={(event) => setQuantityJson(event.target.value)}
//                       spellCheck={false}
//                       className="w-full rounded-xl border border-[#DCE4F0] bg-white px-4 py-3 font-mono text-sm leading-6 text-[#24334B] outline-none focus:border-[var(--primary-color)] dark:border-[#37445B] dark:bg-[#18243A] dark:text-[#DCE6F4]"
//                     />

//                     <p className="mt-2 text-xs text-[#718097] dark:text-[#B5C1D3]">
//                       Enter the quantity object using the exact property structure supported by the
//                       backend.
//                     </p>
//                   </div>
//                 </div>
//               )}

//               {/* Package pricing */}
//               {pricingModel === 'PACKAGE' && (
//                 <div className="rounded-xl border border-[#DCE7F5] bg-[#F7FAFF] p-4 dark:border-[#344A67] dark:bg-[#243650]">
//                   <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
//                     <div className="flex items-center gap-2">
//                       <Package
//                         size={19}
//                         style={{
//                           color: 'var(--primary-color)',
//                         }}
//                       />

//                       <h3 className="font-bold text-[#263653] dark:text-white">Packages</h3>
//                     </div>

//                     <button
//                       type="button"
//                       onClick={() => setPackages((current) => [...current, makeEmptyPackage()])}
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
//                         key={index}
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
//                                 current.filter((_, itemIndex) => itemIndex !== index),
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
//                             <label className={labelClass}>Package ID</label>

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
//                             <label className={labelClass}>Package Name</label>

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
//                             <label className={labelClass}>Price (Minor Units)</label>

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
//                             <label className={labelClass}>Display Order</label>

//                             <input
//                               type="number"
//                               min="0"
//                               value={item.displayOrder ?? index}
//                               onChange={(event) =>
//                                 updatePackage(index, {
//                                   displayOrder: Number(event.target.value),
//                                 })
//                               }
//                               className={inputClass}
//                             />
//                           </div>

//                           <div>
//                             <label className={labelClass}>Estimated Duration (Minutes)</label>

//                             <input
//                               type="number"
//                               min="1"
//                               value={item.estimatedDurationMinutes ?? ''}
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
//                           <label className={labelClass}>Description</label>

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
//                           <label className={labelClass}>Inclusions (one per line)</label>

//                           <textarea
//                             rows={3}
//                             value={(item.inclusions ?? []).join('\n')}
//                             onChange={(event) =>
//                               updatePackage(index, {
//                                 inclusions: event.target.value.split('\n'),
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
//                   <label htmlFor="executionDurationHours" className={labelClass}>
//                     Execution Duration (Hours) - Optional
//                   </label>

//                   <input
//                     id="executionDurationHours"
//                     type="number"
//                     min="0.01"
//                     step="0.01"
//                     value={executionDurationHours}
//                     onChange={(event) => setExecutionDurationHours(event.target.value)}
//                     placeholder="Enter execution duration"
//                     className={`${inputClass} max-w-md`}
//                   />

//                   <p className="mt-2 text-xs text-[#8190A6] dark:text-[#AAB8CC]">
//                     Optional for non-hourly configurations.
//                   </p>
//                 </div>
//               )}

//               <div className="border-t border-[#E6ECF4] dark:border-[#34415A]" />

//               {/* Booking modes */}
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
//                       style={{
//                         color: 'var(--primary-color)',
//                       }}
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
//                       style={{
//                         color: 'var(--primary-color)',
//                       }}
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

//               {/* Effective period */}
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
//                     <h3 className="font-bold text-[#17243D] dark:text-white">Effective Period</h3>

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
//                       onChange={(event) => setEffectiveFrom(event.target.value)}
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
//                       onChange={(event) => setEffectiveUntil(event.target.value)}
//                       min={effectiveFrom || undefined}
//                       className={inputClass}
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="border-t border-[#E6ECF4] dark:border-[#34415A]" />

//               {/* Custom fields */}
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
//                     No custom fields added. Add a field if customers need to provide task-specific
//                     information.
//                   </div>
//                 ) : (
//                   <div className="space-y-4">
//                     {fields.map((field, index) => (
//                       <div
//                         key={index}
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
//                               onChange={(event) => {
//                                 const nextType = event.target.value as ConfigurationFieldType

//                                 updateField(index, {
//                                   type: nextType,

//                                   options:
//                                     nextType === 'SELECT' || nextType === 'MULTI_SELECT'
//                                       ? (field.options ?? [])
//                                       : undefined,
//                                 })
//                               }}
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

//                         {(field.type === 'SELECT' || field.type === 'MULTI_SELECT') && (
//                           <div className="mt-4">
//                             <label className={labelClass}>Options (one per line)</label>

//                             <textarea
//                               rows={3}
//                               value={(field.options ?? []).join('\n')}
//                               onChange={(event) =>
//                                 updateField(index, {
//                                   options: event.target.value.split('\n'),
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
//                     style={{
//                       color: 'var(--primary-color)',
//                     }}
//                   />

//                   <p>
//                     Field IDs must be unique. Labels are required. SELECT and MULTI_SELECT fields
//                     need at least one option.
//                   </p>
//                 </div>
//               </div>

//               {/* Backend version */}
//               <div className="rounded-xl border border-[#DCE7F5] bg-[#F3F7FD] p-4 dark:border-[#344A67] dark:bg-[#243650]">
//                 <div className="flex items-start gap-3">
//                   <div
//                     className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white dark:bg-[#1B293F]"
//                     style={{
//                       color: 'var(--primary-color)',
//                     }}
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
//                         {expectedVersion ?? 'Not supplied'}
//                       </strong>
//                       . This value is read from the configuration returned by the backend and sent
//                       automatically when saving, publishing, or deactivating. It cannot be edited
//                       manually.
//                     </p>

//                     {configuration !== null && expectedVersion === null && (
//                       <p className="mt-2 text-xs font-semibold text-amber-700 dark:text-amber-400">
//                         A server version is required before updating, publishing, or deactivating
//                         this existing configuration.
//                       </p>
//                     )}
//                     {configuration === null && (
//                       <p className="mt-2 text-xs font-medium text-[#718097] dark:text-[#B0BDD0]">
//                         No existing configuration found yet. Creating the first draft will omit
//                         expectedVersion until the server assigns one.
//                       </p>
//                     )}
//                   </div>
//                 </div>
//               </div>

//               {/* Read-only generated JSON payload preview */}
//               {previewPayload && (
//                 <details className="rounded-xl border border-[#DCE4F0] bg-[#F8FAFE] p-4 dark:border-[#34415A] dark:bg-[#18243A]">
//                   <summary className="cursor-pointer text-sm font-semibold text-[#263653] dark:text-white">
//                     Generated Payload Preview (Read-Only JSON)
//                   </summary>
//                   <pre className="mt-3 max-h-72 overflow-auto rounded-lg border border-[#DCE4F0] bg-white p-3 font-mono text-xs leading-5 text-[#24334B] dark:border-[#34415A] dark:bg-[#111B2D] dark:text-[#DCE6F4]">
//                     {JSON.stringify(previewPayload, null, 2)}
//                   </pre>
//                 </details>
//               )}

//               {/* Actions */}
//               <div className="flex flex-col gap-3 border-t border-[#E6ECF4] pt-5 dark:border-[#34415A] sm:flex-row sm:flex-wrap">
//                 <button
//                   type="button"
//                   onClick={() => void handleSaveDraft()}
//                   disabled={saving || loadingConfiguration}
//                   className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-50"
//                   style={{
//                     backgroundColor: 'var(--primary-color)',
//                   }}
//                 >
//                   {saving ? <Loader2 size={17} className="animate-spin" /> : <Save size={17} />}

//                   {saving
//                     ? 'Processing...'
//                     : draftRevision !== null
//                       ? `Update Draft (Rev ${draftRevision})`
//                       : 'Create New Draft'}
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() => void handlePublish()}
//                   disabled={saving || loadingConfiguration || publishRevision === null}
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
//                   onClick={() => void handleDeactivate()}
//                   disabled={saving || loadingConfiguration || !configuration}
//                   className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-semibold text-red-600 transition-all hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20"
//                 >
//                   <Power size={17} />
//                   Deactivate
//                 </button>
//               </div>

//               {/* Revision history */}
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
//                     <h3 className="font-bold text-[#17243D] dark:text-white">Revision History</h3>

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
//                           <th className="px-4 py-3 font-semibold">Revision</th>

//                           <th className="px-4 py-3 font-semibold">Status</th>

//                           <th className="px-4 py-3 font-semibold">Created</th>

//                           <th className="px-4 py-3 font-semibold">Published</th>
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
//                               {item.createdAt ? new Date(item.createdAt).toLocaleString() : '—'}
//                             </td>

//                             <td className="px-4 py-3 text-[#52627B] dark:text-[#C4D0DF]">
//                               {item.publishedAt ? new Date(item.publishedAt).toLocaleString() : '—'}
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                 )}
//               </div>

//               {/* Current revision information */}
//               <div className="flex flex-col gap-3 rounded-xl border border-[#DCE7F5] bg-[#F3F7FD] p-4 dark:border-[#344A67] dark:bg-[#243650] sm:flex-row sm:items-start">
//                 <div
//                   className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white dark:bg-[#1B293F]"
//                   style={{
//                     color: 'var(--primary-color)',
//                   }}
//                 >
//                   <Info size={19} />
//                 </div>

//                 <div>
//                   <p className="text-sm font-semibold text-[#263653] dark:text-white">
//                     Current Revision:{' '}
//                     <span
//                       style={{
//                         color: 'var(--primary-color)',
//                       }}
//                     >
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
//   AlertCircle,
//   CalendarClock,
//   CheckCircle2,
//   Clock3,
//   Loader2,
//   Package,
//   Plus,
//   Power,
//   RefreshCw,
//   Save,
//   Send,
//   Settings2,
//   Trash2,
//   X,
//   Zap,
// } from 'lucide-react'

// import {
//   createServiceConfigurationDraft,
//   deactivateServiceConfiguration,
//   fetchCategoryTasks,
//   fetchConfigurationCategories,
//   fetchServiceConfiguration,
//   fetchServiceConfigurations,
//   publishServiceConfiguration,
//   updateServiceConfigurationDraft,
// } from '../../services/serviceConfigurationService'

// import type {
//   CategoryOption,
//   ConfigurationField,
//   ConfigurationFieldOption,
//   ConfigurationFieldType,
//   HourlyDuration,
//   PricingModel,
//   ServiceConfiguration,
//   ServiceConfigurationDefinition,
//   ServiceConfigurationDraftRequest,
//   ServiceConfigurationPackage,
//   ServiceConfigurationRevision,
//   TaskOption,
// } from '../../types/serviceConfiguration.types'

// type Id = string | number

// type RevisionWithId = ServiceConfigurationRevision & {
//   id?: string | number
//   revisionId?: string | number
// }

// type ListConfiguration = ServiceConfiguration & {
//   categoryName?: string
//   taskName?: string
//   categoryId?: string | number
//   taskId?: string | number
// }

// /**
//  * The editor uses string[] for select options.
//  * The backend payload uses ConfigurationFieldOption[].
//  */
// type EditorDefinition = Omit<
//   ServiceConfigurationDefinition,
//   'fields'
// > & {
//   fields: ConfigurationField[]
// }

// const PRICING_MODELS: Array<{
//   value: PricingModel
//   label: string
//   description: string
// }> = [
//   {
//     value: 'HOURLY',
//     label: 'Hourly',
//     description: 'Charge based on service duration.',
//   },
//   {
//     value: 'FIXED',
//     label: 'Fixed price',
//     description: 'Charge one fixed amount per service.',
//   },
//   {
//     value: 'QUANTITY',
//     label: 'Quantity',
//     description: 'Charge according to quantity or units.',
//   },
//   {
//     value: 'PACKAGE',
//     label: 'Packages',
//     description: 'Offer multiple service packages.',
//   },
// ]

// const FIELD_TYPES: ConfigurationFieldType[] = [
//   'TEXT',
//   'TEXTAREA',
//   'NUMBER',
//   'SELECT',
//   'MULTI_SELECT',
//   'BOOLEAN',
// ]

// const inputClass =
//   'w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100'

// const labelClass =
//   'mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-200'

// const cardClass =
//   'rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900'

// const primaryButton =
//   'inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50'

// const secondaryButton =
//   'inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'

// const emptyDefinition = (): EditorDefinition => ({
//   currency: 'INR',
//   fields: [],
//   duration: {
//     minimum: 1,
//     maximum: 8,
//     step: 1,
//     defaultValue: 1,
//     unitLabel: 'hours',
//   },
//   priceMinor: 0,
//   quantity: {
//     minimum: 1,
//     maximum: 10,
//     step: 1,
//     defaultValue: 1,
//     unitLabel: 'unit',
//   },
//   unitPriceMinor: 0,
//   packages: [],
// })

// function isRecord(value: unknown): value is Record<string, unknown> {
//   return (
//     value !== null &&
//     typeof value === 'object' &&
//     !Array.isArray(value)
//   )
// }

// function getErrorMessage(error: unknown): string {
//   if (isRecord(error) && isRecord(error.response)) {
//     const response = error.response
//     const data = isRecord(response.data) ? response.data : {}

//     if (response.status === 404) {
//       return 'No service configuration was found for this task.'
//     }

//     if (response.status === 409) {
//       return (
//         String(data.message ?? data.detail ?? '') ||
//         'The configuration has changed. Refresh the data and try again.'
//       )
//     }

//     return (
//       String(data.message ?? data.detail ?? data.error ?? '') ||
//       'Something went wrong. Please try again.'
//     )
//   }

//   return error instanceof Error
//     ? error.message
//     : 'Something went wrong. Please try again.'
// }

// function getId(value: unknown): Id | null {
//   if (
//     (typeof value === 'string' && value.trim() !== '') ||
//     (typeof value === 'number' && Number.isSafeInteger(value))
//   ) {
//     return value
//   }

//   return null
// }

// /**
//  * The backend revision ID is the database primary key.
//  * The sequential revision number must never be used as a fallback.
//  */
// function getRevisionId(
//   revision: RevisionWithId | null,
// ): Id | null {
//   if (!revision) return null

//   return getId(revision.id) ?? getId(revision.revisionId)
// }

// function getExpectedVersion(
//   configuration: ServiceConfiguration | null,
// ): number | null {
//   if (!configuration) return 0

//   const raw =
//     configuration.lock_version ??
//     configuration.expectedVersion ??
//     configuration.configVersion ??
//     configuration.version

//   if (raw === undefined || raw === null) return null

//   const version = Number(raw)

//   return Number.isSafeInteger(version) && version >= 0
//     ? version
//     : null
// }

// function getRevisionNumber(
//   revision: RevisionWithId | null,
// ): number | string {
//   return revision?.revision ?? '—'
// }

// function getRevisionState(revision: RevisionWithId): string {
//   return String(
//     revision.state ?? revision.status ?? '',
//   ).toUpperCase()
// }

// function getSequentialRevision(
//   revision: RevisionWithId,
// ): number {
//   const value = Number(revision.revision ?? 0)

//   return Number.isFinite(value) ? value : 0
// }

// function sortRevisions(
//   revisions: RevisionWithId[],
// ): RevisionWithId[] {
//   return [...revisions].sort(
//     (a, b) =>
//       getSequentialRevision(b) -
//       getSequentialRevision(a),
//   )
// }

// /**
//  * Always select the newest DRAFT by sequential revision number.
//  */
// function getDraftRevision(
//   revisions: RevisionWithId[],
// ): RevisionWithId | null {
//   return (
//     sortRevisions(revisions).find(
//       (revision) => getRevisionState(revision) === 'DRAFT',
//     ) ?? null
//   )
// }

// function getCurrencySymbol(currency: string): string {
//   try {
//     return (
//       new Intl.NumberFormat('en-IN', {
//         style: 'currency',
//         currency,
//         maximumFractionDigits: 0,
//       })
//         .formatToParts(0)
//         .find((part) => part.type === 'currency')?.value ??
//       currency
//     )
//   } catch {
//     return currency
//   }
// }

// function toDateInput(value?: string | null): string {
//   if (!value) return ''

//   const date = new Date(value)

//   if (Number.isNaN(date.getTime())) return ''

//   const year = date.getFullYear()
//   const month = String(date.getMonth() + 1).padStart(2, '0')
//   const day = String(date.getDate()).padStart(2, '0')

//   return `${year}-${month}-${day}`
// }

// /**
//  * Convert a date input into an ISO timestamp without shifting
//  * the selected calendar date because of the local timezone.
//  */
// function toIsoDate(value: string): string | null {
//   if (!value) return null

//   if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
//     return null
//   }

//   const date = new Date(`${value}T00:00:00.000Z`)

//   return Number.isNaN(date.getTime())
//     ? null
//     : date.toISOString()
// }

// function createField(): ConfigurationField {
//   return {
//     id: `field_${Date.now().toString(36)}`,
//     label: '',
//     type: 'TEXT',
//     required: false,
//     options: [],
//   }
// }

// function createPackage(index: number): ServiceConfigurationPackage {
//   return {
//     id: `package_${Date.now().toString(36)}_${index}`,
//     name: '',
//     active: true,
//     priceMinor: 0,
//     description: '',
//     displayOrder: index,
//   }
// }

// /**
//  * Convert backend options [{value,label}] to editor strings.
//  */
// function normalizeEditorDefinition(
//   definition: ServiceConfigurationDefinition | undefined,
// ): EditorDefinition {
//   if (!definition) return emptyDefinition()

//   const rawFields = Array.isArray(definition.fields)
//     ? definition.fields
//     : []

//   const fields: ConfigurationField[] = rawFields.map((field) => {
//     const rawOptions = (
//       field as unknown as {
//         options?: unknown[]
//       }
//     ).options

//     const options = Array.isArray(rawOptions)
//       ? rawOptions
//           .map((option) => {
//             if (typeof option === 'string') return option

//             if (isRecord(option)) {
//               return String(
//                 option.value ?? option.label ?? '',
//               )
//             }

//             return ''
//           })
//           .filter(Boolean)
//       : []

//     return {
//       ...field,
//       options,
//     } as ConfigurationField
//   })

//   return {
//     ...emptyDefinition(),
//     ...definition,
//     fields,
//     duration: definition.duration
//       ? { ...definition.duration }
//       : emptyDefinition().duration,
//     quantity: definition.quantity
//       ? { ...definition.quantity }
//       : emptyDefinition().quantity,
//     packages: definition.packages
//       ? definition.packages.map((item) => ({ ...item }))
//       : [],
//   }
// }

// /**
//  * Convert editor strings to the backend's {value,label}[] format.
//  */
// function buildBackendDefinition(
//   definition: EditorDefinition,
//   pricingModel: PricingModel,
// ): ServiceConfigurationDefinition {
//   const cleanDefinition: ServiceConfigurationDefinition = {
//     currency: definition.currency.trim().toUpperCase(),
//     fields: definition.fields.map((field) => {
//       const options: ConfigurationFieldOption[] = (
//         field.options ?? []
//       )
//         .map((option) => option.trim())
//         .filter(Boolean)
//         .map((option) => ({
//           value: option,
//           label: option,
//         }))

//       return {
//         id: field.id.trim(),
//         label: field.label.trim(),
//         type: field.type,
//         required: Boolean(field.required),
//         ...(field.description?.trim()
//           ? { description: field.description.trim() }
//           : {}),
//         ...(field.placeholder?.trim()
//           ? { placeholder: field.placeholder.trim() }
//           : {}),
//         ...(field.displayOrder !== undefined
//           ? { displayOrder: field.displayOrder }
//           : {}),
//         ...(field.maxLength !== undefined
//           ? { maxLength: field.maxLength }
//           : {}),
//         ...(field.minimum !== undefined
//           ? { minimum: field.minimum }
//           : {}),
//         ...(field.maximum !== undefined
//           ? { maximum: field.maximum }
//           : {}),
//         ...(field.step !== undefined
//           ? { step: field.step }
//           : {}),
//         ...(field.defaultValue !== undefined
//           ? { defaultValue: field.defaultValue }
//           : {}),
//         ...(field.type === 'SELECT' ||
//         field.type === 'MULTI_SELECT'
//           ? { options }
//           : {}),
//       }
//     }),
//   }

//   if (pricingModel === 'HOURLY') {
//     cleanDefinition.duration = {
//       minimum: Number(definition.duration?.minimum),
//       maximum: Number(definition.duration?.maximum),
//       step: Number(definition.duration?.step),
//       defaultValue: Number(definition.duration?.defaultValue),
//       unitLabel: definition.duration?.unitLabel || 'hours',
//     }
//   }

//   if (pricingModel === 'FIXED') {
//     cleanDefinition.priceMinor = Number(definition.priceMinor)
//   }

//   if (pricingModel === 'QUANTITY') {
//     cleanDefinition.quantity = {
//       minimum: Number(definition.quantity?.minimum),
//       maximum: Number(definition.quantity?.maximum),
//       step: Number(definition.quantity?.step),
//       defaultValue: Number(definition.quantity?.defaultValue),
//       unitLabel: definition.quantity?.unitLabel || 'unit',
//     }

//     cleanDefinition.unitPriceMinor = Number(
//       definition.unitPriceMinor,
//     )
//   }

//   if (pricingModel === 'PACKAGE') {
//     cleanDefinition.packages = (
//       definition.packages ?? []
//     ).map((item, index) => ({
//       id: item.id.trim(),
//       name: item.name.trim(),
//       active: Boolean(item.active),
//       priceMinor: Number(item.priceMinor),
//       description: item.description?.trim() || undefined,
//       displayOrder: index,
//       ...(item.estimatedDurationMinutes !== undefined
//         ? {
//             estimatedDurationMinutes:
//               item.estimatedDurationMinutes,
//           }
//         : {}),
//       ...(item.inclusions
//         ? { inclusions: item.inclusions }
//         : {}),
//     }))
//   }

//   if (
//     pricingModel !== 'HOURLY' &&
//     definition.executionDurationHours !== undefined &&
//     definition.executionDurationHours > 0
//   ) {
//     cleanDefinition.executionDurationHours = Number(
//       definition.executionDurationHours,
//     )
//   }

//   return cleanDefinition
// }

// function normalizeConfigurationList(
//   values: ServiceConfiguration[],
// ): ListConfiguration[] {
//   return values.map((value) => value as ListConfiguration)
// }

// export default function ServiceConfigurations() {
//   const [categories, setCategories] = useState<CategoryOption[]>([])
//   const [tasks, setTasks] = useState<TaskOption[]>([])
//   const [configurations, setConfigurations] = useState<
//     ListConfiguration[]
//   >([])

//   const [selectedCategoryId, setSelectedCategoryId] = useState('')
//   const [selectedTaskId, setSelectedTaskId] = useState('')

//   const [configuration, setConfiguration] =
//     useState<ServiceConfiguration | null>(null)

//   const [revisions, setRevisions] = useState<RevisionWithId[]>([])

//   const [pricingModel, setPricingModel] =
//     useState<PricingModel>('HOURLY')

//   const [definition, setDefinition] =
//     useState<EditorDefinition>(emptyDefinition())

//   const [supportsInstant, setSupportsInstant] = useState(false)
//   const [supportsScheduled, setSupportsScheduled] = useState(true)

//   const [effectiveFrom, setEffectiveFrom] = useState('')
//   const [effectiveUntil, setEffectiveUntil] = useState('')

//   const [loading, setLoading] = useState(true)
//   const [loadingTasks, setLoadingTasks] = useState(false)
//   const [loadingDetail, setLoadingDetail] = useState(false)
//   const [saving, setSaving] = useState(false)

//   const [error, setError] = useState('')
//   const [message, setMessage] = useState('')
//   const [search, setSearch] = useState('')
//   const [showEditor, setShowEditor] = useState(false)

//   const selectedCategory = useMemo(
//     () =>
//       categories.find(
//         (item) => String(item.id) === selectedCategoryId,
//       ),
//     [categories, selectedCategoryId],
//   )

//   const selectedTask = useMemo(
//     () =>
//       tasks.find(
//         (item) => String(item.id) === selectedTaskId,
//       ),
//     [tasks, selectedTaskId],
//   )

//   const sortedRevisions = useMemo(
//     () => sortRevisions(revisions),
//     [revisions],
//   )

//   const draftRevision = useMemo(
//     () => getDraftRevision(revisions),
//     [revisions],
//   )

//   const expectedVersion = getExpectedVersion(configuration)

//   const filteredConfigurations = useMemo(() => {
//     const term = search.trim().toLowerCase()

//     if (!term) return configurations

//     return configurations.filter((item) =>
//       `${item.categoryName ?? ''} ${item.taskName ?? ''} ${item.pricingModel ?? ''} ${item.state ?? ''}`
//         .toLowerCase()
//         .includes(term),
//     )
//   }, [configurations, search])

//   const loadConfigurations = useCallback(async () => {
//     const result = await fetchServiceConfigurations()

//     setConfigurations(normalizeConfigurationList(result))
//   }, [])

//   const loadInitialData = useCallback(async () => {
//     setLoading(true)
//     setError('')

//     try {
//       const [categoryResult, configurationResult] =
//         await Promise.all([
//           fetchConfigurationCategories(),
//           fetchServiceConfigurations(),
//         ])

//       setCategories(categoryResult)
//       setConfigurations(
//         normalizeConfigurationList(configurationResult),
//       )
//     } catch (err) {
//       setError(getErrorMessage(err))
//     } finally {
//       setLoading(false)
//     }
//   }, [])

//   useEffect(() => {
//     void loadInitialData()
//   }, [loadInitialData])

//   /**
//    * Category selection loads tasks.
//    * A ref-like request token prevents older requests from overwriting
//    * the latest category's task list.
//    */
//   useEffect(() => {
//     let active = true

//     if (!selectedCategoryId) {
//       setTasks([])
//       setSelectedTaskId('')
//       setLoadingTasks(false)

//       return () => {
//         active = false
//       }
//     }

//     async function loadTasks() {
//       setLoadingTasks(true)
//       setTasks([])

//       try {
//         const result = await fetchCategoryTasks(
//           selectedCategoryId,
//         )

//         if (active) {
//           setTasks(result)
//         }
//       } catch (err) {
//         if (active) {
//           setError(getErrorMessage(err))
//         }
//       } finally {
//         if (active) {
//           setLoadingTasks(false)
//         }
//       }
//     }

//     void loadTasks()

//     return () => {
//       active = false
//     }
//   }, [selectedCategoryId])

//   const resetEditor = useCallback(() => {
//     setConfiguration(null)
//     setRevisions([])
//     setPricingModel('HOURLY')
//     setDefinition(emptyDefinition())
//     setSupportsInstant(false)
//     setSupportsScheduled(true)
//     setEffectiveFrom('')
//     setEffectiveUntil('')
//   }, [])

//   const applyConfigurationDetail = useCallback(
//     (currentConfiguration: ServiceConfiguration | null,
//       revisionList: RevisionWithId[]) => {
//       const ordered = sortRevisions(revisionList)
//       const draft = getDraftRevision(ordered)

//       /*
//        * Prefer the newest DRAFT for editing.
//        * Otherwise use the latest revision for viewing.
//        */
//       const selectedRevision =
//         draft ?? ordered[0] ?? null

//       setConfiguration(currentConfiguration)
//       setRevisions(ordered)

//       setPricingModel(
//         selectedRevision?.pricingModel ??
//           currentConfiguration?.pricingModel ??
//           'HOURLY',
//       )

//       setDefinition(
//         normalizeEditorDefinition(
//           selectedRevision?.definition ??
//             currentConfiguration?.definition,
//         ),
//       )

//       setSupportsInstant(
//         selectedRevision?.supportsInstant ??
//           currentConfiguration?.supportsInstant ??
//           false,
//       )

//       setSupportsScheduled(
//         selectedRevision?.supportsScheduled ??
//           currentConfiguration?.supportsScheduled ??
//           true,
//       )

//       setEffectiveFrom(
//         toDateInput(
//           selectedRevision?.effectiveFrom ??
//             currentConfiguration?.effectiveFrom,
//         ),
//       )

//       setEffectiveUntil(
//         toDateInput(
//           selectedRevision?.effectiveUntil ??
//             currentConfiguration?.effectiveUntil,
//         ),
//       )
//     },
//     [],
//   )

//   const loadConfiguration = useCallback(
//     async (
//       categoryId: Id,
//       taskId: Id,
//       openEditor = true,
//     ) => {
//       setLoadingDetail(true)
//       setError('')
//       setMessage('')

//       try {
//         const result = await fetchServiceConfiguration(
//           categoryId,
//           taskId,
//         )

//         const revisionList = (
//           result.revisions ?? []
//         ) as RevisionWithId[]

//         applyConfigurationDetail(
//           result.configuration,
//           revisionList,
//         )

//         if (openEditor) {
//           setShowEditor(true)
//         }
//       } catch (err) {
//         setError(getErrorMessage(err))
//         resetEditor()
//       } finally {
//         setLoadingDetail(false)
//       }
//     },
//     [applyConfigurationDetail, resetEditor],
//   )

//   const selectTask = async (taskId: string) => {
//     setSelectedTaskId(taskId)
//     setError('')
//     setMessage('')

//     if (!selectedCategoryId || !taskId) {
//       resetEditor()
//       setShowEditor(false)
//       return
//     }

//     await loadConfiguration(
//       selectedCategoryId,
//       taskId,
//     )
//   }

//   const startNewConfiguration = () => {
//     if (!selectedCategoryId || !selectedTaskId) {
//       setError('Please select a category and task first.')
//       return
//     }

//     resetEditor()
//     setShowEditor(true)
//     setError('')
//     setMessage('')
//   }

//   const updateDefinition = <
//     K extends keyof EditorDefinition,
//   >(
//     key: K,
//     value: EditorDefinition[K],
//   ) => {
//     setDefinition((previous) => ({
//       ...previous,
//       [key]: value,
//     }))
//   }

//   const updateDuration = (
//     key: keyof HourlyDuration,
//     value: number | string,
//   ) => {
//     setDefinition((previous) => ({
//       ...previous,
//       duration: {
//         minimum: 1,
//         maximum: 8,
//         step: 1,
//         defaultValue: 1,
//         unitLabel: 'hours',
//         ...previous.duration,
//         [key]: value,
//       } as HourlyDuration,
//     }))
//   }

//   const updateQuantity = (
//     key:
//       | 'minimum'
//       | 'maximum'
//       | 'step'
//       | 'defaultValue'
//       | 'unitLabel',
//     value: number | string,
//   ) => {
//     setDefinition((previous) => ({
//       ...previous,
//       quantity: {
//         minimum: 1,
//         maximum: 10,
//         step: 1,
//         defaultValue: 1,
//         unitLabel: 'unit',
//         ...previous.quantity,
//         [key]: value,
//       },
//     }))
//   }

//   const addField = () => {
//     setDefinition((previous) => ({
//       ...previous,
//       fields: [
//         ...previous.fields,
//         createField(),
//       ],
//     }))
//   }

//   const updateField = (
//     index: number,
//     key: keyof ConfigurationField,
//     value: unknown,
//   ) => {
//     setDefinition((previous) => ({
//       ...previous,
//       fields: previous.fields.map(
//         (field, fieldIndex) =>
//           fieldIndex === index
//             ? { ...field, [key]: value }
//             : field,
//       ),
//     }))
//   }

//   const removeField = (index: number) => {
//     setDefinition((previous) => ({
//       ...previous,
//       fields: previous.fields.filter(
//         (_, fieldIndex) => fieldIndex !== index,
//       ),
//     }))
//   }

//   const addPackage = () => {
//     setDefinition((previous) => ({
//       ...previous,
//       packages: [
//         ...(previous.packages ?? []),
//         createPackage(previous.packages?.length ?? 0),
//       ],
//     }))
//   }

//   const updatePackage = (
//     index: number,
//     key: keyof ServiceConfigurationPackage,
//     value: unknown,
//   ) => {
//     setDefinition((previous) => ({
//       ...previous,
//       packages: (previous.packages ?? []).map(
//         (item, itemIndex) =>
//           itemIndex === index
//             ? { ...item, [key]: value }
//             : item,
//       ),
//     }))
//   }

//   const removePackage = (index: number) => {
//     setDefinition((previous) => ({
//       ...previous,
//       packages: (previous.packages ?? []).filter(
//         (_, itemIndex) => itemIndex !== index,
//       ),
//     }))
//   }

//   const validateForm = (): string | null => {
//     if (!selectedCategoryId || !selectedTaskId) {
//       return 'Select a category and task before saving.'
//     }

//     if (
//       !definition.currency ||
//       !/^[A-Z]{3}$/.test(definition.currency)
//     ) {
//       return 'Currency must be a three-letter uppercase code, such as INR.'
//     }

//     if (!supportsInstant && !supportsScheduled) {
//       return 'Enable at least one booking mode.'
//     }

//     if (
//       effectiveFrom &&
//       effectiveUntil &&
//       effectiveUntil < effectiveFrom
//     ) {
//       return 'Effective until date cannot be earlier than effective from date.'
//     }

//     const fieldIds = new Set<string>()

//     for (const field of definition.fields) {
//       if (
//         !/^[A-Za-z][A-Za-z0-9_]{0,63}$/.test(field.id)
//       ) {
//         return `Field ID "${field.id}" is invalid. Use letters, numbers and underscores, starting with a letter.`
//       }

//       if (fieldIds.has(field.id)) {
//         return `Field ID "${field.id}" is duplicated.`
//       }

//       fieldIds.add(field.id)

//       if (!field.label.trim()) {
//         return 'Every custom field must have a label.'
//       }

//       if (
//         (field.type === 'SELECT' ||
//           field.type === 'MULTI_SELECT') &&
//         (!field.options ||
//           field.options.filter((option) => option.trim()).length === 0)
//       ) {
//         return `Add at least one option to "${field.label}".`
//       }

//       if (
//         field.maxLength !== undefined &&
//         (!Number.isSafeInteger(field.maxLength) ||
//           field.maxLength <= 0)
//       ) {
//         return `Enter a valid maximum length for "${field.label}".`
//       }

//       if (
//         field.minimum !== undefined &&
//         field.maximum !== undefined &&
//         field.minimum > field.maximum
//       ) {
//         return `Minimum cannot exceed maximum for "${field.label}".`
//       }

//       if (
//         field.step !== undefined &&
//         field.step <= 0
//       ) {
//         return `Step must be greater than zero for "${field.label}".`
//       }
//     }

//     if (pricingModel === 'HOURLY') {
//       const duration = definition.duration

//       if (
//         !duration ||
//         duration.minimum <= 0 ||
//         duration.maximum < duration.minimum ||
//         duration.step <= 0 ||
//         duration.defaultValue < duration.minimum ||
//         duration.defaultValue > duration.maximum
//       ) {
//         return 'Enter valid minimum, maximum, step and default hourly duration values.'
//       }
//     }

//     if (pricingModel === 'FIXED') {
//       if (
//         !Number.isSafeInteger(definition.priceMinor) ||
//         Number(definition.priceMinor) < 0
//       ) {
//         return 'Enter a valid fixed price in minor currency units.'
//       }
//     }

//     if (pricingModel === 'QUANTITY') {
//       const quantity = definition.quantity

//       if (
//         !quantity ||
//         quantity.minimum <= 0 ||
//         quantity.maximum < quantity.minimum ||
//         quantity.step <= 0 ||
//         quantity.defaultValue < quantity.minimum ||
//         quantity.defaultValue > quantity.maximum ||
//         !Number.isSafeInteger(definition.unitPriceMinor) ||
//         Number(definition.unitPriceMinor) < 0
//       ) {
//         return 'Enter valid quantity limits and a valid unit price.'
//       }
//     }

//     if (pricingModel === 'PACKAGE') {
//       if (!definition.packages?.length) {
//         return 'Add at least one package.'
//       }

//       const packageIds = new Set<string>()
//       const packageNames = new Set<string>()

//       for (const item of definition.packages) {
//         const packageId = item.id.trim()
//         const packageName = item.name.trim()

//         if (!packageId || !packageName) {
//           return 'Every package must have an ID and a name.'
//         }

//         if (packageIds.has(packageId)) {
//           return `Package ID "${packageId}" is duplicated.`
//         }

//         if (
//           packageNames.has(packageName.toLowerCase())
//         ) {
//           return `Package name "${packageName}" is duplicated.`
//         }

//         packageIds.add(packageId)
//         packageNames.add(packageName.toLowerCase())

//         if (
//           !Number.isSafeInteger(item.priceMinor) ||
//           item.priceMinor < 0
//         ) {
//           return `Enter a valid price for package "${packageName}".`
//         }
//       }
//     }

//     if (
//       definition.executionDurationHours !== undefined &&
//       definition.executionDurationHours < 0
//     ) {
//       return 'Execution duration cannot be negative.'
//     }

//     return null
//   }

//   const buildPayload = ():
//     ServiceConfigurationDraftRequest | null => {
//     const validationError = validateForm()

//     if (validationError) {
//       setError(validationError)
//       return null
//     }

//     const version = getExpectedVersion(configuration)

//     if (version === null) {
//       setError(
//         'The backend did not return the configuration lock version. Refresh the configuration before saving.',
//       )
//       return null
//     }

//     return {
//       pricingModel,
//       definition: buildBackendDefinition(
//         definition,
//         pricingModel,
//       ),
//       supportsInstant,
//       supportsScheduled,
//       effectiveFrom: toIsoDate(effectiveFrom),
//       effectiveUntil: toIsoDate(effectiveUntil),
//       expectedVersion: version,
//     }
//   }

//   const reloadCurrentConfiguration = async () => {
//     await loadConfigurations()

//     if (!selectedCategoryId || !selectedTaskId) {
//       return
//     }

//     const result = await fetchServiceConfiguration(
//       selectedCategoryId,
//       selectedTaskId,
//     )

//     applyConfigurationDetail(
//       result.configuration,
//       (result.revisions ?? []) as RevisionWithId[],
//     )
//   }

//   const handleSaveDraft = async () => {
//     const payload = buildPayload()

//     if (!payload) return

//     setSaving(true)
//     setError('')
//     setMessage('')

//     try {
//       const currentDraft = draftRevision
//       const currentDraftId = getRevisionId(currentDraft)

//       if (currentDraft) {
//         if (currentDraftId === null) {
//           setError(
//             'The draft revision database ID is missing. Refresh the configuration before updating it.',
//           )
//           return
//         }

//         await updateServiceConfigurationDraft(
//           selectedCategoryId,
//           selectedTaskId,
//           currentDraftId,
//           payload,
//         )
//       } else {
//         await createServiceConfigurationDraft(
//           selectedCategoryId,
//           selectedTaskId,
//           payload,
//         )
//       }

//       await reloadCurrentConfiguration()

//       setMessage('Draft saved successfully.')
//       setShowEditor(true)
//     } catch (err) {
//       setError(getErrorMessage(err))
//     } finally {
//       setSaving(false)
//     }
//   }

//   const handlePublish = async () => {
//     if (!configuration) {
//       setError('Save a draft before publishing.')
//       return
//     }

//     if (!draftRevision) {
//       setError('There is no draft revision available to publish.')
//       return
//     }

//     const revisionId = getRevisionId(draftRevision)

//     if (revisionId === null) {
//       setError(
//         'The draft revision database ID is missing. Refresh the configuration before publishing.',
//       )
//       return
//     }

//     if (expectedVersion === null) {
//       setError(
//         'The backend did not return a configuration version. Refresh before publishing.',
//       )
//       return
//     }

//     if (
//       !window.confirm(
//         `Publish revision ${getRevisionNumber(draftRevision)}?`,
//       )
//     ) {
//       return
//     }

//     setSaving(true)
//     setError('')
//     setMessage('')

//     try {
//       await publishServiceConfiguration(
//         selectedCategoryId,
//         selectedTaskId,
//         revisionId,
//         { expectedVersion },
//       )

//       await reloadCurrentConfiguration()

//       setMessage(
//         'Publish request submitted successfully. Activation may require approval.',
//       )
//     } catch (err) {
//       setError(getErrorMessage(err))
//     } finally {
//       setSaving(false)
//     }
//   }

//   const handleDeactivate = async () => {
//     if (!configuration) {
//       setError('There is no configuration to deactivate.')
//       return
//     }

//     if (expectedVersion === null) {
//       setError(
//         'The backend did not return a configuration version. Refresh before deactivating.',
//       )
//       return
//     }

//     if (
//       !window.confirm(
//         'Are you sure you want to deactivate this service configuration?',
//       )
//     ) {
//       return
//     }

//     setSaving(true)
//     setError('')
//     setMessage('')

//     try {
//       await deactivateServiceConfiguration(
//         selectedCategoryId,
//         selectedTaskId,
//         { expectedVersion },
//       )

//       await reloadCurrentConfiguration()

//       setMessage(
//         'Service configuration deactivated successfully.',
//       )
//     } catch (err) {
//       setError(getErrorMessage(err))
//     } finally {
//       setSaving(false)
//     }
//   }

//   const handleRefresh = async () => {
//     setError('')
//     setMessage('')

//     try {
//       await loadConfigurations()

//       if (selectedCategoryId && selectedTaskId) {
//         await loadConfiguration(
//           selectedCategoryId,
//           selectedTaskId,
//         )
//       }
//     } catch (err) {
//       setError(getErrorMessage(err))
//     }
//   }

//   const handleOpenListItem = async (
//     item: ListConfiguration,
//   ) => {
//     const categoryId = getId(item.categoryId)
//     const taskId = getId(item.taskId)

//     if (categoryId === null || taskId === null) {
//       setError(
//         'This list entry is missing its category or task ID.',
//       )
//       return
//     }

//     setError('')
//     setMessage('')
//     setShowEditor(false)

//     setSelectedCategoryId(String(categoryId))
//     setSelectedTaskId(String(taskId))

//     setLoadingDetail(true)

//     try {
//       /*
//        * Load task options directly here. The category effect
//        * also runs, but it no longer clears the selected task.
//        */
//       const [taskResult, detailResult] = await Promise.all([
//         fetchCategoryTasks(categoryId),
//         fetchServiceConfiguration(categoryId, taskId),
//       ])

//       setTasks(taskResult)

//       applyConfigurationDetail(
//         detailResult.configuration,
//         (detailResult.revisions ?? []) as RevisionWithId[],
//       )

//       setShowEditor(true)
//     } catch (err) {
//       setError(getErrorMessage(err))
//       resetEditor()
//     } finally {
//       setLoadingDetail(false)
//     }
//   }

//   const isActive = Boolean(configuration?.active)

//   const currencySymbol = getCurrencySymbol(
//     definition.currency || 'INR',
//   )

//   return (
//     <div className="min-h-screen space-y-6 bg-slate-50 p-4 text-slate-900 dark:bg-slate-950 dark:text-slate-100 sm:p-6 lg:p-8">
//       <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
//         <div>
//           <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
//             <Settings2 size={17} />
//             ADMIN MANAGEMENT
//           </div>

//           <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
//             Service Configurations
//           </h1>

//           <p className="mt-2 max-w-2xl text-sm text-slate-500 dark:text-slate-400">
//             Configure pricing models, booking modes, custom fields,
//             packages, and service configuration revisions.
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={() => void handleRefresh()}
//           disabled={loading || saving || loadingDetail}
//           className={secondaryButton}
//         >
//           <RefreshCw size={16} />
//           Refresh
//         </button>
//       </div>

//       {error && (
//         <div
//           role="alert"
//           className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
//         >
//           <AlertCircle
//             className="mt-0.5 shrink-0"
//             size={18}
//           />
//           <span>{error}</span>

//           <button
//             type="button"
//             onClick={() => setError('')}
//             className="ml-auto"
//             aria-label="Dismiss error"
//           >
//             <X size={17} />
//           </button>
//         </div>
//       )}

//       {message && (
//         <div
//           role="status"
//           className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300"
//         >
//           <CheckCircle2
//             className="mt-0.5 shrink-0"
//             size={18}
//           />
//           <span>{message}</span>

//           <button
//             type="button"
//             onClick={() => setMessage('')}
//             className="ml-auto"
//             aria-label="Dismiss message"
//           >
//             <X size={17} />
//           </button>
//         </div>
//       )}

//       <div className={cardClass}>
//         <div className="mb-5 flex items-center gap-2">
//           <Settings2
//             className="text-indigo-600 dark:text-indigo-400"
//             size={19}
//           />
//           <h2 className="font-bold">Select service</h2>
//         </div>

//         <div className="grid gap-4 md:grid-cols-3">
//           <div>
//             <label
//               className={labelClass}
//               htmlFor="service-category"
//             >
//               Service category
//             </label>

//             <select
//               id="service-category"
//               className={inputClass}
//               value={selectedCategoryId}
//               onChange={(event) => {
//                 setSelectedCategoryId(event.target.value)
//                 setSelectedTaskId('')
//                 resetEditor()
//                 setShowEditor(false)
//                 setError('')
//                 setMessage('')
//               }}
//               disabled={loading || saving}
//             >
//               <option value="">Select category</option>

//               {categories.map((category) => (
//                 <option
//                   key={category.id}
//                   value={String(category.id)}
//                 >
//                   {category.name}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div>
//             <label
//               className={labelClass}
//               htmlFor="service-task"
//             >
//               Service task
//             </label>

//             <select
//               id="service-task"
//               className={inputClass}
//               value={selectedTaskId}
//               onChange={(event) =>
//                 void selectTask(event.target.value)
//               }
//               disabled={
//                 !selectedCategoryId ||
//                 loadingTasks ||
//                 saving
//               }
//             >
//               <option value="">
//                 {loadingTasks
//                   ? 'Loading tasks...'
//                   : 'Select task'}
//               </option>

//               {tasks.map((task) => (
//                 <option
//                   key={task.id}
//                   value={String(task.id)}
//                 >
//                   {task.name}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="flex items-end">
//             <button
//               type="button"
//               className={`${primaryButton} w-full`}
//               onClick={startNewConfiguration}
//               disabled={
//                 !selectedCategoryId ||
//                 !selectedTaskId ||
//                 loadingDetail ||
//                 saving
//               }
//             >
//               <Plus size={17} />
//               New configuration draft
//             </button>
//           </div>
//         </div>
//       </div>

//       {loadingDetail && (
//         <div
//           className={`${cardClass} flex items-center justify-center gap-3 py-12`}
//         >
//           <Loader2
//             className="animate-spin text-indigo-600"
//             size={22}
//           />

//           <span className="text-sm text-slate-500 dark:text-slate-400">
//             Loading service configuration...
//           </span>
//         </div>
//       )}

//       {showEditor && !loadingDetail && (
//         <>
//           <div className={cardClass}>
//             <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//               <div>
//                 <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
//                   Configuration editor
//                 </p>

//                 <h2 className="mt-1 text-xl font-bold">
//                   {selectedCategory?.name ?? 'Service'}{' '}
//                   <span className="text-indigo-600 dark:text-indigo-400">
//                     /
//                   </span>{' '}
//                   {selectedTask?.name ?? 'Task'}
//                 </h2>

//                 <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
//                   <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
//                     {configuration?.state ?? 'NEW DRAFT'}
//                   </span>

//                   {configuration && (
//                     <span className="rounded-full bg-indigo-50 px-3 py-1 font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
//                       Version {expectedVersion ?? 'Unknown'}
//                     </span>
//                   )}

//                   {draftRevision && (
//                     <span className="rounded-full bg-amber-50 px-3 py-1 font-semibold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
//                       Draft revision {getRevisionNumber(draftRevision)}
//                     </span>
//                   )}
//                 </div>
//               </div>

//               <div className="flex flex-wrap gap-2">
//                 <button
//                   type="button"
//                   className={secondaryButton}
//                   onClick={() => setShowEditor(false)}
//                   disabled={saving}
//                 >
//                   Close editor
//                 </button>

//                 {configuration && (
//                   <button
//                     type="button"
//                     className={`${secondaryButton} text-red-600 dark:text-red-400`}
//                     onClick={() => void handleDeactivate()}
//                     disabled={saving || !isActive}
//                   >
//                     <Power size={16} />
//                     Deactivate
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>

//           <div className={cardClass}>
//             <div className="mb-5 flex items-center gap-2">
//               <Package
//                 className="text-indigo-600 dark:text-indigo-400"
//                 size={19}
//               />
//               <h2 className="font-bold">Pricing model</h2>
//             </div>

//             <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
//               {PRICING_MODELS.map((model) => (
//                 <button
//                   key={model.value}
//                   type="button"
//                   onClick={() => setPricingModel(model.value)}
//                   className={`rounded-xl border p-4 text-left transition ${
//                     pricingModel === model.value
//                       ? 'border-indigo-500 bg-indigo-50 ring-2 ring-indigo-500/10 dark:border-indigo-400 dark:bg-indigo-950/50'
//                       : 'border-slate-200 bg-white hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800'
//                   }`}
//                 >
//                   <div className="flex items-center justify-between gap-2">
//                     <span className="font-bold">
//                       {model.label}
//                     </span>

//                     {pricingModel === model.value && (
//                       <CheckCircle2
//                         size={18}
//                         className="text-indigo-600 dark:text-indigo-400"
//                       />
//                     )}
//                   </div>

//                   <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">
//                     {model.description}
//                   </p>
//                 </button>
//               ))}
//             </div>
//           </div>

//           <div className={cardClass}>
//             <div className="mb-5 flex items-center gap-2">
//               <Settings2
//                 className="text-indigo-600 dark:text-indigo-400"
//                 size={19}
//               />
//               <h2 className="font-bold">
//                 Pricing configuration
//               </h2>
//             </div>

//             <div className="mb-5 grid gap-4 sm:grid-cols-2">
//               <div>
//                 <label
//                   className={labelClass}
//                   htmlFor="currency"
//                 >
//                   Currency code
//                 </label>

//                 <input
//                   id="currency"
//                   className={inputClass}
//                   maxLength={3}
//                   value={definition.currency}
//                   onChange={(event) =>
//                     updateDefinition(
//                       'currency',
//                       event.target.value.toUpperCase(),
//                     )
//                   }
//                   placeholder="INR"
//                 />
//               </div>

//               {pricingModel !== 'HOURLY' && (
//                 <div>
//                   <label
//                     className={labelClass}
//                     htmlFor="execution-duration"
//                   >
//                     Execution duration (hours)
//                   </label>

//                   <input
//                     id="execution-duration"
//                     type="number"
//                     min="0.5"
//                     max="24"
//                     step="0.5"
//                     className={inputClass}
//                     value={
//                       definition.executionDurationHours ?? ''
//                     }
//                     onChange={(event) =>
//                       updateDefinition(
//                         'executionDurationHours',
//                         event.target.value === ''
//                           ? undefined
//                           : Number(event.target.value),
//                       )
//                     }
//                     placeholder="e.g. 2"
//                   />
//                 </div>
//               )}
//             </div>

//             {pricingModel === 'HOURLY' && (
//               <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
//                 {(
//                   [
//                     ['minimum', 'Minimum duration'],
//                     ['maximum', 'Maximum duration'],
//                     ['step', 'Duration step'],
//                     ['defaultValue', 'Default duration'],
//                   ] as const
//                 ).map(([key, title]) => (
//                   <div key={key}>
//                     <label
//                       className={labelClass}
//                       htmlFor={`duration-${key}`}
//                     >
//                       {title}
//                     </label>

//                     <input
//                       id={`duration-${key}`}
//                       type="number"
//                       min="0.5"
//                       step="0.5"
//                       className={inputClass}
//                       value={
//                         definition.duration?.[key] ?? ''
//                       }
//                       onChange={(event) =>
//                         updateDuration(
//                           key,
//                           Number(event.target.value),
//                         )
//                       }
//                     />
//                   </div>
//                 ))}

//                 <div>
//                   <label
//                     className={labelClass}
//                     htmlFor="duration-unit"
//                   >
//                     Unit label
//                   </label>

//                   <input
//                     id="duration-unit"
//                     className={inputClass}
//                     value={
//                       definition.duration?.unitLabel ?? 'hours'
//                     }
//                     onChange={(event) =>
//                       updateDuration(
//                         'unitLabel',
//                         event.target.value,
//                       )
//                     }
//                   />
//                 </div>

//                 <p className="text-xs text-slate-500 dark:text-slate-400 sm:col-span-2 xl:col-span-5">
//                   Hourly rates are managed through category rate
//                   history. This configuration defines the permitted
//                   duration range.
//                 </p>
//               </div>
//             )}

//             {pricingModel === 'FIXED' && (
//               <div className="max-w-md">
//                 <label
//                   className={labelClass}
//                   htmlFor="fixed-price"
//                 >
//                   Fixed price (minor currency units)
//                 </label>

//                 <input
//                   id="fixed-price"
//                   type="number"
//                   min="0"
//                   step="1"
//                   className={inputClass}
//                   value={definition.priceMinor ?? 0}
//                   onChange={(event) =>
//                     updateDefinition(
//                       'priceMinor',
//                       Number(event.target.value),
//                     )
//                   }
//                 />

//                 <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
//                   Display currency: {currencySymbol}. The API
//                   receives the amount in minor units.
//                 </p>
//               </div>
//             )}

//             {pricingModel === 'QUANTITY' && (
//               <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
//                 {(
//                   [
//                     ['minimum', 'Minimum quantity'],
//                     ['maximum', 'Maximum quantity'],
//                     ['step', 'Quantity step'],
//                     ['defaultValue', 'Default quantity'],
//                   ] as const
//                 ).map(([key, title]) => (
//                   <div key={key}>
//                     <label
//                       className={labelClass}
//                       htmlFor={`quantity-${key}`}
//                     >
//                       {title}
//                     </label>

//                     <input
//                       id={`quantity-${key}`}
//                       type="number"
//                       min="0"
//                       step="1"
//                       className={inputClass}
//                       value={
//                         definition.quantity?.[key] ?? ''
//                       }
//                       onChange={(event) =>
//                         updateQuantity(
//                           key,
//                           Number(event.target.value),
//                         )
//                       }
//                     />
//                   </div>
//                 ))}

//                 <div>
//                   <label
//                     className={labelClass}
//                     htmlFor="quantity-unit"
//                   >
//                     Unit label
//                   </label>

//                   <input
//                     id="quantity-unit"
//                     className={inputClass}
//                     value={
//                       definition.quantity?.unitLabel ?? 'unit'
//                     }
//                     onChange={(event) =>
//                       updateQuantity(
//                         'unitLabel',
//                         event.target.value,
//                       )
//                     }
//                   />
//                 </div>

//                 <div>
//                   <label
//                     className={labelClass}
//                     htmlFor="unit-price"
//                   >
//                     Unit price (minor currency units)
//                   </label>

//                   <input
//                     id="unit-price"
//                     type="number"
//                     min="0"
//                     step="1"
//                     className={inputClass}
//                     value={definition.unitPriceMinor ?? 0}
//                     onChange={(event) =>
//                       updateDefinition(
//                         'unitPriceMinor',
//                         Number(event.target.value),
//                       )
//                     }
//                   />
//                 </div>
//               </div>
//             )}

//             {pricingModel === 'PACKAGE' && (
//               <div className="space-y-4">
//                 <div className="flex flex-wrap items-center justify-between gap-3">
//                   <div>
//                     <h3 className="font-semibold">
//                       Service packages
//                     </h3>

//                     <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
//                       Create the package options customers can
//                       select.
//                     </p>
//                   </div>

//                   <button
//                     type="button"
//                     className={secondaryButton}
//                     onClick={addPackage}
//                   >
//                     <Plus size={16} />
//                     Add package
//                   </button>
//                 </div>

//                 {(definition.packages ?? []).length === 0 && (
//                   <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 dark:border-slate-600">
//                     No packages added yet.
//                   </div>
//                 )}

//                 {(definition.packages ?? []).map(
//                   (item, index) => (
//                     <div
//                       key={item.id}
//                       className="rounded-xl border border-slate-200 p-4 dark:border-slate-700"
//                     >
//                       <div className="mb-4 flex items-center justify-between">
//                         <h4 className="font-semibold">
//                           Package {index + 1}
//                         </h4>

//                         <button
//                           type="button"
//                           onClick={() => removePackage(index)}
//                           className="rounded-lg p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
//                           aria-label={`Remove package ${index + 1}`}
//                         >
//                           <Trash2 size={17} />
//                         </button>
//                       </div>

//                       <div className="grid gap-4 sm:grid-cols-2">
//                         <div>
//                           <label className={labelClass}>
//                             Package ID
//                           </label>

//                           <input
//                             className={inputClass}
//                             value={item.id}
//                             onChange={(event) =>
//                               updatePackage(
//                                 index,
//                                 'id',
//                                 event.target.value,
//                               )
//                             }
//                           />
//                         </div>

//                         <div>
//                           <label className={labelClass}>
//                             Package name
//                           </label>

//                           <input
//                             className={inputClass}
//                             value={item.name}
//                             onChange={(event) =>
//                               updatePackage(
//                                 index,
//                                 'name',
//                                 event.target.value,
//                               )
//                             }
//                           />
//                         </div>

//                         <div>
//                           <label className={labelClass}>
//                             Price (minor currency units)
//                           </label>

//                           <input
//                             type="number"
//                             min="0"
//                             step="1"
//                             className={inputClass}
//                             value={item.priceMinor}
//                             onChange={(event) =>
//                               updatePackage(
//                                 index,
//                                 'priceMinor',
//                                 Number(event.target.value),
//                               )
//                             }
//                           />
//                         </div>

//                         <div>
//                           <label className={labelClass}>
//                             Description
//                           </label>

//                           <input
//                             className={inputClass}
//                             value={item.description ?? ''}
//                             onChange={(event) =>
//                               updatePackage(
//                                 index,
//                                 'description',
//                                 event.target.value,
//                               )
//                             }
//                           />
//                         </div>

//                         <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 sm:col-span-2">
//                           <input
//                             type="checkbox"
//                             checked={item.active}
//                             onChange={(event) =>
//                               updatePackage(
//                                 index,
//                                 'active',
//                                 event.target.checked,
//                               )
//                             }
//                             className="h-4 w-4 rounded accent-indigo-600"
//                           />
//                           Package is active
//                         </label>
//                       </div>
//                     </div>
//                   ),
//                 )}
//               </div>
//             )}
//           </div>

//           <div className={cardClass}>
//             <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
//               <div>
//                 <h2 className="font-bold">
//                   Custom configuration fields
//                 </h2>

//                 <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
//                   Define additional information required from
//                   customers.
//                 </p>
//               </div>

//               <button
//                 type="button"
//                 className={secondaryButton}
//                 onClick={addField}
//               >
//                 <Plus size={16} />
//                 Add field
//               </button>
//             </div>

//             {definition.fields.length === 0 && (
//               <div className="rounded-xl border border-dashed border-slate-300 p-7 text-center text-sm text-slate-500 dark:border-slate-600">
//                 No custom fields added. Add a field if this service
//                 needs additional customer information.
//               </div>
//             )}

//             <div className="space-y-4">
//               {definition.fields.map((field, index) => (
//                 <div
//                   key={`${field.id}-${index}`}
//                   className="rounded-xl border border-slate-200 p-4 dark:border-slate-700"
//                 >
//                   <div className="mb-4 flex items-center justify-between">
//                     <h3 className="font-semibold">
//                       Field {index + 1}
//                     </h3>

//                     <button
//                       type="button"
//                       onClick={() => removeField(index)}
//                       className="rounded-lg p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
//                       aria-label={`Remove field ${index + 1}`}
//                     >
//                       <Trash2 size={17} />
//                     </button>
//                   </div>

//                   <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
//                     <div>
//                       <label className={labelClass}>
//                         Field ID
//                       </label>

//                       <input
//                         className={inputClass}
//                         value={field.id}
//                         onChange={(event) =>
//                           updateField(
//                             index,
//                             'id',
//                             event.target.value,
//                           )
//                         }
//                         placeholder="room_count"
//                       />
//                     </div>

//                     <div>
//                       <label className={labelClass}>
//                         Field label
//                       </label>

//                       <input
//                         className={inputClass}
//                         value={field.label}
//                         onChange={(event) =>
//                           updateField(
//                             index,
//                             'label',
//                             event.target.value,
//                           )
//                         }
//                         placeholder="Number of rooms"
//                       />
//                     </div>

//                     <div>
//                       <label className={labelClass}>
//                         Field type
//                       </label>

//                       <select
//                         className={inputClass}
//                         value={field.type}
//                         onChange={(event) =>
//                           updateField(
//                             index,
//                             'type',
//                             event.target.value as ConfigurationFieldType,
//                           )
//                         }
//                       >
//                         {FIELD_TYPES.map((type) => (
//                           <option key={type} value={type}>
//                             {type.replace('_', ' ')}
//                           </option>
//                         ))}
//                       </select>
//                     </div>

//                     <div className="flex items-end">
//                       <label className="flex min-h-[44px] items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
//                         <input
//                           type="checkbox"
//                           checked={field.required}
//                           onChange={(event) =>
//                             updateField(
//                               index,
//                               'required',
//                               event.target.checked,
//                             )
//                           }
//                           className="h-4 w-4 rounded accent-indigo-600"
//                         />
//                         Required field
//                       </label>
//                     </div>

//                     <div>
//                       <label className={labelClass}>
//                         Description
//                       </label>

//                       <input
//                         className={inputClass}
//                         value={field.description ?? ''}
//                         onChange={(event) =>
//                           updateField(
//                             index,
//                             'description',
//                             event.target.value,
//                           )
//                         }
//                         placeholder="Additional field description"
//                       />
//                     </div>

//                     <div>
//                       <label className={labelClass}>
//                         Placeholder
//                       </label>

//                       <input
//                         className={inputClass}
//                         value={field.placeholder ?? ''}
//                         onChange={(event) =>
//                           updateField(
//                             index,
//                             'placeholder',
//                             event.target.value,
//                           )
//                         }
//                         placeholder="Enter a value"
//                       />
//                     </div>

//                     {(field.type === 'TEXT' ||
//                       field.type === 'TEXTAREA') && (
//                       <div>
//                         <label className={labelClass}>
//                           Maximum length
//                         </label>

//                         <input
//                           type="number"
//                           min="1"
//                           className={inputClass}
//                           value={field.maxLength ?? ''}
//                           onChange={(event) =>
//                             updateField(
//                               index,
//                               'maxLength',
//                               event.target.value === ''
//                                 ? undefined
//                                 : Number(event.target.value),
//                             )
//                           }
//                         />
//                       </div>
//                     )}

//                     {field.type === 'NUMBER' && (
//                       <>
//                         <div>
//                           <label className={labelClass}>
//                             Minimum
//                           </label>

//                           <input
//                             type="number"
//                             className={inputClass}
//                             value={field.minimum ?? ''}
//                             onChange={(event) =>
//                               updateField(
//                                 index,
//                                 'minimum',
//                                 event.target.value === ''
//                                   ? undefined
//                                   : Number(event.target.value),
//                               )
//                             }
//                           />
//                         </div>

//                         <div>
//                           <label className={labelClass}>
//                             Maximum
//                           </label>

//                           <input
//                             type="number"
//                             className={inputClass}
//                             value={field.maximum ?? ''}
//                             onChange={(event) =>
//                               updateField(
//                                 index,
//                                 'maximum',
//                                 event.target.value === ''
//                                   ? undefined
//                                   : Number(event.target.value),
//                               )
//                             }
//                           />
//                         </div>

//                         <div>
//                           <label className={labelClass}>
//                             Step
//                           </label>

//                           <input
//                             type="number"
//                             min="0.01"
//                             step="any"
//                             className={inputClass}
//                             value={field.step ?? ''}
//                             onChange={(event) =>
//                               updateField(
//                                 index,
//                                 'step',
//                                 event.target.value === ''
//                                   ? undefined
//                                   : Number(event.target.value),
//                               )
//                             }
//                           />
//                         </div>
//                       </>
//                     )}

//                     {(field.type === 'SELECT' ||
//                       field.type === 'MULTI_SELECT') && (
//                       <div className="md:col-span-2 xl:col-span-4">
//                         <label className={labelClass}>
//                           Options (one option per line)
//                         </label>

//                         <textarea
//                           rows={3}
//                           className={inputClass}
//                           value={(field.options ?? []).join('\n')}
//                           onChange={(event) =>
//                             updateField(
//                               index,
//                               'options',
//                               event.target.value
//                                 .split('\n')
//                                 .map((option) => option.trim())
//                                 .filter(Boolean),
//                             )
//                           }
//                           placeholder={'Small\nMedium\nLarge'}
//                         />

//                         <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
//                           These options are converted to backend
//                           value/label objects when saved.
//                         </p>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className={cardClass}>
//             <div className="mb-5 flex items-center gap-2">
//               <Zap
//                 className="text-indigo-600 dark:text-indigo-400"
//                 size={19}
//               />

//               <h2 className="font-bold">Booking settings</h2>
//             </div>

//             <div className="grid gap-4 sm:grid-cols-2">
//               <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-700">
//                 <input
//                   type="checkbox"
//                   checked={supportsInstant}
//                   onChange={(event) =>
//                     setSupportsInstant(event.target.checked)
//                   }
//                   className="h-5 w-5 rounded accent-indigo-600"
//                 />

//                 <div>
//                   <p className="font-semibold">
//                     Instant booking
//                   </p>

//                   <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
//                     Allow customers to book immediately.
//                   </p>
//                 </div>
//               </label>

//               <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-700">
//                 <input
//                   type="checkbox"
//                   checked={supportsScheduled}
//                   onChange={(event) =>
//                     setSupportsScheduled(event.target.checked)
//                   }
//                   className="h-5 w-5 rounded accent-indigo-600"
//                 />

//                 <div>
//                   <p className="font-semibold">
//                     Scheduled booking
//                   </p>

//                   <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
//                     Allow customers to select a future time.
//                   </p>
//                 </div>
//               </label>
//             </div>
//           </div>

//           <div className={cardClass}>
//             <div className="mb-5 flex items-center gap-2">
//               <CalendarClock
//                 className="text-indigo-600 dark:text-indigo-400"
//                 size={19}
//               />

//               <h2 className="font-bold">Effective dates</h2>
//             </div>

//             <div className="grid gap-4 sm:grid-cols-2">
//               <div>
//                 <label
//                   className={labelClass}
//                   htmlFor="effective-from"
//                 >
//                   Effective from
//                 </label>

//                 <input
//                   id="effective-from"
//                   type="date"
//                   className={inputClass}
//                   value={effectiveFrom}
//                   onChange={(event) =>
//                     setEffectiveFrom(event.target.value)
//                   }
//                 />
//               </div>

//               <div>
//                 <label
//                   className={labelClass}
//                   htmlFor="effective-until"
//                 >
//                   Effective until
//                 </label>

//                 <input
//                   id="effective-until"
//                   type="date"
//                   className={inputClass}
//                   value={effectiveUntil}
//                   onChange={(event) =>
//                     setEffectiveUntil(event.target.value)
//                   }
//                 />
//               </div>
//             </div>
//           </div>

//           <div className={`${cardClass} sticky bottom-3 z-20`}>
//             <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
//               <div className="text-xs text-slate-500 dark:text-slate-400">
//                 {draftRevision
//                   ? `Editing draft revision ${getRevisionNumber(draftRevision)}`
//                   : configuration
//                     ? 'Create a new draft revision'
//                     : 'Create the first configuration draft'}
//               </div>

//               <div className="flex flex-wrap gap-2">
//                 <button
//                   type="button"
//                   className={secondaryButton}
//                   onClick={() => setShowEditor(false)}
//                   disabled={saving}
//                 >
//                   Cancel
//                 </button>

//                 <button
//                   type="button"
//                   className={primaryButton}
//                   onClick={() => void handleSaveDraft()}
//                   disabled={saving || loadingDetail}
//                 >
//                   {saving ? (
//                     <Loader2
//                       size={17}
//                       className="animate-spin"
//                     />
//                   ) : (
//                     <Save size={17} />
//                   )}

//                   Save draft
//                 </button>

//                 <button
//                   type="button"
//                   className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
//                   onClick={() => void handlePublish()}
//                   disabled={
//                     saving ||
//                     !draftRevision ||
//                     !configuration ||
//                     loadingDetail
//                   }
//                 >
//                   <Send size={16} />
//                   Publish
//                 </button>
//               </div>
//             </div>
//           </div>

//           {sortedRevisions.length > 0 && (
//             <div className={cardClass}>
//               <div className="mb-5 flex items-center gap-2">
//                 <Clock3
//                   className="text-indigo-600 dark:text-indigo-400"
//                   size={19}
//                 />

//                 <h2 className="font-bold">
//                   Revision history
//                 </h2>
//               </div>

//               <div className="overflow-x-auto">
//                 <table className="w-full min-w-[600px] text-left text-sm">
//                   <thead>
//                     <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500 dark:border-slate-700">
//                       <th className="px-3 py-3">
//                         Revision
//                       </th>
//                       <th className="px-3 py-3">
//                         State
//                       </th>
//                       <th className="px-3 py-3">
//                         Pricing model
//                       </th>
//                       <th className="px-3 py-3">
//                         Created
//                       </th>
//                     </tr>
//                   </thead>

//                   <tbody>
//                     {sortedRevisions.map(
//                       (revision, index) => (
//                         <tr
//                           key={String(
//                             getRevisionId(revision) ??
//                               revision.revision ??
//                               index,
//                           )}
//                           className="border-b border-slate-100 last:border-0 dark:border-slate-800"
//                         >
//                           <td className="px-3 py-3 font-semibold">
//                             {revision.revision ?? '—'}
//                           </td>

//                           <td className="px-3 py-3">
//                             <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
//                               {getRevisionState(revision) ||
//                                 'UNKNOWN'}
//                             </span>
//                           </td>

//                           <td className="px-3 py-3">
//                             {revision.pricingModel ?? '—'}
//                           </td>

//                           <td className="px-3 py-3 text-slate-500 dark:text-slate-400">
//                             {revision.createdAt
//                               ? new Date(
//                                   revision.createdAt,
//                                 ).toLocaleString()
//                               : '—'}
//                           </td>
//                         </tr>
//                       ),
//                     )}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           )}
//         </>
//       )}

//       {!showEditor && (
//         <div className={cardClass}>
//           <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
//             <div>
//               <h2 className="font-bold">
//                 Existing configurations
//               </h2>

//               <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
//                 Select a category and task above to open a
//                 configuration.
//               </p>
//             </div>

//             <div className="w-full sm:max-w-xs">
//               <input
//                 className={inputClass}
//                 value={search}
//                 onChange={(event) =>
//                   setSearch(event.target.value)
//                 }
//                 placeholder="Search configurations..."
//                 aria-label="Search configurations"
//               />
//             </div>
//           </div>

//           {loading ? (
//             <div className="flex items-center justify-center gap-3 py-12">
//               <Loader2
//                 className="animate-spin text-indigo-600"
//                 size={22}
//               />

//               <span className="text-sm text-slate-500">
//                 Loading configurations...
//               </span>
//             </div>
//           ) : filteredConfigurations.length === 0 ? (
//             <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center dark:border-slate-700">
//               <Settings2
//                 className="mx-auto mb-3 text-slate-400"
//                 size={28}
//               />

//               <p className="font-semibold">
//                 No configurations found
//               </p>

//               <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
//                 Select a category and task to create or view a
//                 configuration.
//               </p>
//             </div>
//           ) : (
//             <div className="overflow-x-auto">
//               <table className="w-full min-w-[650px] text-left text-sm">
//                 <thead>
//                   <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500 dark:border-slate-700">
//                     <th className="px-3 py-3">
//                       Category
//                     </th>

//                     <th className="px-3 py-3">
//                       Task
//                     </th>

//                     <th className="px-3 py-3">
//                       Pricing model
//                     </th>

//                     <th className="px-3 py-3">
//                       Status
//                     </th>

//                     <th className="px-3 py-3">
//                       Revision
//                     </th>

//                     <th className="px-3 py-3 text-right">
//                       Action
//                     </th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {filteredConfigurations.map(
//                     (item, index) => (
//                       <tr
//                         key={`${item.categoryId}-${item.taskId}-${index}`}
//                         className="border-b border-slate-100 last:border-0 dark:border-slate-800"
//                       >
//                         <td className="px-3 py-4 font-semibold">
//                           {item.categoryName ?? '—'}
//                         </td>

//                         <td className="px-3 py-4">
//                           {item.taskName ?? '—'}
//                         </td>

//                         <td className="px-3 py-4">
//                           {item.pricingModel ?? '—'}
//                         </td>

//                         <td className="px-3 py-4">
//                           <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
//                             {item.state ??
//                               (item.active
//                                 ? 'ACTIVE'
//                                 : 'INACTIVE')}
//                           </span>
//                         </td>

//                         <td className="px-3 py-4">
//                           {item.revision ?? '—'}
//                         </td>

//                         <td className="px-3 py-4 text-right">
//                           <button
//                             type="button"
//                             className={secondaryButton}
//                             disabled={
//                               loadingDetail ||
//                               saving
//                             }
//                             onClick={() =>
//                               void handleOpenListItem(item)
//                             }
//                           >
//                             Open
//                           </button>
//                         </td>
//                       </tr>
//                     ),
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   )
// }

import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import {
  AlertCircle,
  CalendarClock,
  CheckCircle2,
  Clock3,
  Loader2,
  Package,
  Plus,
  Power,
  RefreshCw,
  Save,
  Send,
  Settings2,
  Trash2,
  X,
  Zap,
  Search,
} from 'lucide-react'

import {
  createServiceConfigurationDraft,
  deactivateServiceConfiguration,
  fetchCategoryTasks,
  fetchConfigurationCategories,
  fetchServiceConfiguration,
  fetchServiceConfigurations,
  publishServiceConfiguration,
  updateServiceConfigurationDraft,
} from '../../services/serviceConfigurationService'

import type {
  CategoryOption,
  ConfigurationField,
  ConfigurationFieldOption,
  ConfigurationFieldType,
  PricingModel,
  ServiceConfiguration,
  ServiceConfigurationDefinition,
  ServiceConfigurationDraftRequest,
  ServiceConfigurationPackage,
  ServiceConfigurationRevision,
  TaskOption,
} from '../../types/serviceConfiguration.types'

type Revision = ServiceConfigurationRevision & {
  revisionId?: string | number
}

type EditorDefinition = Omit<ServiceConfigurationDefinition, 'fields'> & {
  fields: ConfigurationField[]
}

type ConfigurationRow = ServiceConfiguration & {
  categoryName?: string
  taskName?: string
  categoryId?: string | number
  taskId?: string | number
}

const inputClass =
  'sc-input w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 outline-none transition dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'

const labelClass = 'mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-200'

const cardClass =
  'rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6'

const primaryButton =
  'sc-primary-button inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-50'

const secondaryButton =
  'sc-secondary-button inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'

const dangerButton =
  'inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-900/50 dark:bg-slate-900 dark:text-red-400 dark:hover:bg-red-950/30'

const pricingModels: {
  value: PricingModel
  label: string
  description: string
}[] = [
  {
    value: 'HOURLY',
    label: 'Hourly',
    description: 'Charge according to service duration.',
  },
  {
    value: 'FIXED',
    label: 'Fixed price',
    description: 'Charge one fixed amount.',
  },
  {
    value: 'QUANTITY',
    label: 'Quantity',
    description: 'Charge according to selected quantity.',
  },
  {
    value: 'PACKAGE',
    label: 'Packages',
    description: 'Offer multiple service packages.',
  },
]

const fieldTypes: ConfigurationFieldType[] = [
  'TEXT',
  'TEXTAREA',
  'NUMBER',
  'SELECT',
  'MULTI_SELECT',
  'BOOLEAN',
]

function emptyDefinition(): EditorDefinition {
  return {
    currency: 'INR',
    fields: [],
    duration: {
      minimum: 1,
      maximum: 8,
      step: 1,
      defaultValue: 1,
      unitLabel: 'hours',
    },
    priceMinor: 0,
    quantity: {
      minimum: 1,
      maximum: 10,
      step: 1,
      defaultValue: 1,
      unitLabel: 'unit',
    },
    unitPriceMinor: 0,
    packages: [],
  }
}

function createField(): ConfigurationField {
  return {
    id: `field_${Date.now().toString(36)}`,
    label: '',
    type: 'TEXT',
    required: false,
    options: [],
  }
}

function createPackage(index: number): ServiceConfigurationPackage {
  return {
    id: `package_${Date.now().toString(36)}_${index}`,
    name: '',
    active: true,
    priceMinor: 0,
    description: '',
    displayOrder: index,
    inclusions: [],
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function getErrorMessage(error: unknown): string {
  if (isRecord(error) && isRecord(error.response)) {
    const response = error.response
    const data = isRecord(response.data) ? response.data : {}

    if (response.status === 401 || response.status === 403) {
      return 'You are not authorized to perform this action.'
    }

    if (response.status === 404) {
      return 'Configuration not found for the selected task.'
    }

    if (response.status === 409) {
      return (
        String(data.message ?? data.detail ?? '') ||
        'Configuration was updated by another user. Refresh and try again.'
      )
    }

    return (
      String(data.message ?? data.detail ?? data.error ?? '') ||
      'Something went wrong. Please try again.'
    )
  }

  return error instanceof Error ? error.message : 'Something went wrong. Please try again.'
}

function normalizeDefinition(source?: ServiceConfigurationDefinition): EditorDefinition {
  const defaults = emptyDefinition()

  if (!source) return defaults

  const fields: ConfigurationField[] = (source.fields ?? []).map((field) => {
    const rawOptions = field.options as unknown as (string | ConfigurationFieldOption)[] | undefined

    return {
      ...field,
      options: (rawOptions ?? [])
        .map((option) =>
          typeof option === 'string' ? option : String(option.value ?? option.label ?? ''),
        )
        .filter(Boolean),
    }
  })

  return {
    ...defaults,
    ...source,
    fields,
    duration: source.duration ? { ...source.duration } : defaults.duration,
    quantity: source.quantity ? { ...source.quantity } : defaults.quantity,
    packages: (source.packages ?? []).map((item) => ({
      ...item,
      inclusions: [...(item.inclusions ?? [])],
    })),
  }
}

function buildBackendDefinition(
  definition: EditorDefinition,
  pricingModel: PricingModel,
): ServiceConfigurationDefinition {
  const fields = definition.fields.map((field) => ({
    id: field.id.trim(),
    label: field.label.trim(),
    type: field.type,
    required: Boolean(field.required),
    ...(field.description?.trim() ? { description: field.description.trim() } : {}),
    ...(field.placeholder?.trim() ? { placeholder: field.placeholder.trim() } : {}),
    ...(field.displayOrder !== undefined ? { displayOrder: Number(field.displayOrder) } : {}),
    ...(field.maxLength !== undefined ? { maxLength: Number(field.maxLength) } : {}),
    ...(field.minimum !== undefined ? { minimum: Number(field.minimum) } : {}),
    ...(field.maximum !== undefined ? { maximum: Number(field.maximum) } : {}),
    ...(field.step !== undefined ? { step: Number(field.step) } : {}),
    ...(field.defaultValue !== undefined ? { defaultValue: field.defaultValue } : {}),
    ...(field.type === 'SELECT' || field.type === 'MULTI_SELECT'
      ? {
          options: (field.options ?? [])
            .map((option) => option.trim())
            .filter(Boolean)
            .map((option) => ({
              value: option,
              label: option,
            })),
        }
      : {}),
  }))

  const result: ServiceConfigurationDefinition = {
    currency: definition.currency.trim().toUpperCase(),
    fields,
  }

  if (pricingModel === 'HOURLY') {
    result.duration = {
      minimum: Number(definition.duration?.minimum),
      maximum: Number(definition.duration?.maximum),
      step: Number(definition.duration?.step),
      defaultValue: Number(definition.duration?.defaultValue),
      unitLabel: definition.duration?.unitLabel || 'hours',
    }
  }

  if (pricingModel === 'FIXED') {
    result.priceMinor = Number(definition.priceMinor)
  }

  if (pricingModel === 'QUANTITY') {
    result.quantity = {
      minimum: Number(definition.quantity?.minimum),
      maximum: Number(definition.quantity?.maximum),
      step: Number(definition.quantity?.step),
      defaultValue: Number(definition.quantity?.defaultValue),
      unitLabel: definition.quantity?.unitLabel || 'unit',
    }

    result.unitPriceMinor = Number(definition.unitPriceMinor)
  }

  if (pricingModel === 'PACKAGE') {
    result.packages = (definition.packages ?? []).map((item, index) => ({
      id: item.id.trim(),
      name: item.name.trim(),
      active: Boolean(item.active),
      priceMinor: Number(item.priceMinor),
      description: item.description?.trim() || undefined,
      displayOrder: index,
      ...(item.estimatedDurationMinutes !== undefined
        ? {
            estimatedDurationMinutes: Number(item.estimatedDurationMinutes),
          }
        : {}),
      ...(item.inclusions?.length ? { inclusions: item.inclusions } : {}),
    }))
  }

  if (pricingModel !== 'HOURLY' && Number(definition.executionDurationHours) > 0) {
    result.executionDurationHours = Number(definition.executionDurationHours)
  }

  return result
}

function getExpectedVersion(configuration: ServiceConfiguration | null): number | null {
  if (!configuration) return null

  const value =
    configuration.lock_version ??
    configuration.expectedVersion ??
    configuration.configVersion ??
    configuration.version

  if (value === undefined || value === null) return null

  const version = Number(value)

  return Number.isSafeInteger(version) && version >= 0 ? version : null
}

function getRevisionId(revision: Revision | null | undefined): string | number | null {
  if (!revision) return null

  const value = revision.id ?? revision.revisionId

  return typeof value === 'string' || typeof value === 'number' ? value : null
}

function toDateInput(value?: string | null): string {
  if (!value) return ''

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return ''

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')
}

function toIsoDate(value: string): string | null {
  if (!value) return null

  const date = new Date(`${value}T00:00:00.000Z`)

  return Number.isNaN(date.getTime()) ? null : date.toISOString()
}

function isInactive(configuration: ServiceConfiguration): boolean {
  const state = String(configuration.state ?? '').toUpperCase()

  return configuration.active === false || state === 'INACTIVE'
}

function SectionHeading({
  icon,
  title,
  description,
}: {
  icon: ReactNode
  title: string
  description?: string
}) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <div className="sc-heading-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
        {icon}
      </div>

      <div>
        <h2 className="text-base font-bold text-slate-900 dark:text-white">{title}</h2>

        {description && (
          <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">{description}</p>
        )}
      </div>
    </div>
  )
}

export default function ServiceConfigurations() {
  const [categories, setCategories] = useState<CategoryOption[]>([])
  const [tasks, setTasks] = useState<TaskOption[]>([])
  const [configurations, setConfigurations] = useState<ConfigurationRow[]>([])

  const [categoryId, setCategoryId] = useState('')
  const [taskId, setTaskId] = useState('')

  const [configuration, setConfiguration] = useState<ServiceConfiguration | null>(null)

  const [revisions, setRevisions] = useState<Revision[]>([])
  const [pricingModel, setPricingModel] = useState<PricingModel>('HOURLY')
  const [definition, setDefinition] = useState<EditorDefinition>(emptyDefinition())

  const [supportsInstant, setSupportsInstant] = useState(false)
  const [supportsScheduled, setSupportsScheduled] = useState(true)
  const [effectiveFrom, setEffectiveFrom] = useState('')
  const [effectiveUntil, setEffectiveUntil] = useState('')

  const [loading, setLoading] = useState(true)
  const [loadingTasks, setLoadingTasks] = useState(false)
  const [loadingDetail, setLoadingDetail] = useState(false)
  const [saving, setSaving] = useState(false)

  const [showEditor, setShowEditor] = useState(false)
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const selectedCategory = categories.find((item) => String(item.id) === categoryId)

  const selectedTask = tasks.find((item) => String(item.id) === taskId)

  const sortedRevisions = useMemo(
    () => [...revisions].sort((a, b) => Number(b.revision ?? 0) - Number(a.revision ?? 0)),
    [revisions],
  )

  const draftRevision = sortedRevisions.find(
    (item) => String(item.state ?? item.status ?? '').toUpperCase() === 'DRAFT',
  )

  const filteredConfigurations = useMemo(() => {
    const query = search.trim().toLowerCase()

    if (!query) return configurations

    return configurations.filter((item) =>
      [item.categoryName, item.taskName, item.state, item.pricingModel, item.revision]
        .join(' ')
        .toLowerCase()
        .includes(query),
    )
  }, [configurations, search])

  const loadConfigurations = useCallback(async () => {
    setLoading(true)

    try {
      const result = await fetchServiceConfigurations()
      setConfigurations(result as ConfigurationRow[])
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  const loadCategories = useCallback(async () => {
    try {
      const result = await fetchConfigurationCategories()
      setCategories(result)
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }, [])

  const loadDetail = useCallback(async (selectedCategoryId: string, selectedTaskId: string) => {
    if (!selectedCategoryId || !selectedTaskId) return

    setLoadingDetail(true)
    setError('')
    setMessage('')

    try {
      const result = await fetchServiceConfiguration(selectedCategoryId, selectedTaskId)

      setConfiguration(result.configuration)
      setRevisions(result.revisions as Revision[])

      if (result.configuration) {
        const current = result.configuration

        setPricingModel(current.pricingModel ?? 'HOURLY')
        setDefinition(normalizeDefinition(current.definition))
        setSupportsInstant(Boolean(current.supportsInstant))
        setSupportsScheduled(Boolean(current.supportsScheduled))
        setEffectiveFrom(toDateInput(current.effectiveFrom))
        setEffectiveUntil(toDateInput(current.effectiveUntil))
      } else {
        setConfiguration(null)
        setRevisions([])
        setPricingModel('HOURLY')
        setDefinition(emptyDefinition())
        setSupportsInstant(false)
        setSupportsScheduled(true)
        setEffectiveFrom('')
        setEffectiveUntil('')
      }

      setShowEditor(true)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoadingDetail(false)
    }
  }, [])

  useEffect(() => {
    void loadCategories()
    void loadConfigurations()
  }, [loadCategories, loadConfigurations])

  // Load tasks only when the category changes.
  // This avoids repeated task API calls when taskId changes.
  useEffect(() => {
    if (!categoryId) {
      setTasks([])
      return
    }

    let cancelled = false

    const load = async () => {
      setLoadingTasks(true)
      setTasks([])

      try {
        const result = await fetchCategoryTasks(categoryId)

        if (!cancelled) {
          setTasks(result)
        }
      } catch (err) {
        if (!cancelled) {
          setError(getErrorMessage(err))
        }
      } finally {
        if (!cancelled) {
          setLoadingTasks(false)
        }
      }
    }

    void load()

    return () => {
      cancelled = true
    }
  }, [categoryId])

  const updateDefinition = <K extends keyof EditorDefinition>(
    key: K,
    value: EditorDefinition[K],
  ) => {
    setDefinition((previous) => ({
      ...previous,
      [key]: value,
    }))
  }

  const updateField = <K extends keyof ConfigurationField>(
    index: number,
    key: K,
    value: ConfigurationField[K],
  ) => {
    setDefinition((previous) => ({
      ...previous,
      fields: previous.fields.map((field, fieldIndex) =>
        fieldIndex === index ? { ...field, [key]: value } : field,
      ),
    }))
  }

  const updatePackage = <K extends keyof ServiceConfigurationPackage>(
    index: number,
    key: K,
    value: ServiceConfigurationPackage[K],
  ) => {
    setDefinition((previous) => ({
      ...previous,
      packages: (previous.packages ?? []).map((item, itemIndex) =>
        itemIndex === index ? { ...item, [key]: value } : item,
      ),
    }))
  }

  const validateForm = (): string | null => {
    if (!categoryId || !taskId) {
      return 'Please select a category and task.'
    }

    if (!/^[A-Z]{3}$/.test(definition.currency.trim().toUpperCase())) {
      return 'Enter a valid three-letter currency code.'
    }

    if (!supportsInstant && !supportsScheduled) {
      return 'Enable at least one booking method.'
    }

    if (effectiveFrom && effectiveUntil && new Date(effectiveUntil) < new Date(effectiveFrom)) {
      return 'Effective until date cannot be earlier than effective from date.'
    }

    const fieldIds = definition.fields.map((field) => field.id.trim())

    if (new Set(fieldIds).size !== fieldIds.length) {
      return 'Custom field IDs must be unique.'
    }

    for (const field of definition.fields) {
      if (!field.id.trim() || !field.label.trim()) {
        return 'Every custom field must have an ID and label.'
      }

      if (
        (field.type === 'SELECT' || field.type === 'MULTI_SELECT') &&
        !(field.options ?? []).some((option) => option.trim())
      ) {
        return `Add at least one option to "${field.label}".`
      }

      if (
        field.minimum !== undefined &&
        field.maximum !== undefined &&
        field.minimum > field.maximum
      ) {
        return `Minimum cannot exceed maximum for "${field.label}".`
      }

      if (field.step !== undefined && field.step <= 0) {
        return `Step must be greater than zero for "${field.label}".`
      }

      if (field.maxLength !== undefined && field.maxLength < 1) {
        return `Maximum length must be at least 1 for "${field.label}".`
      }
    }

    if (pricingModel === 'HOURLY') {
      const duration = definition.duration

      if (
        !duration ||
        duration.minimum <= 0 ||
        duration.maximum < duration.minimum ||
        duration.step <= 0 ||
        duration.defaultValue < duration.minimum ||
        duration.defaultValue > duration.maximum
      ) {
        return 'Please enter valid hourly duration settings.'
      }
    }

    if (
      pricingModel === 'FIXED' &&
      (!Number.isFinite(Number(definition.priceMinor)) || Number(definition.priceMinor) < 0)
    ) {
      return 'Enter a valid fixed price.'
    }

    if (pricingModel === 'QUANTITY') {
      const quantity = definition.quantity

      if (
        !quantity ||
        quantity.minimum <= 0 ||
        quantity.maximum < quantity.minimum ||
        quantity.step <= 0 ||
        quantity.defaultValue < quantity.minimum ||
        quantity.defaultValue > quantity.maximum
      ) {
        return 'Please enter valid quantity settings.'
      }

      if (
        !Number.isFinite(Number(definition.unitPriceMinor)) ||
        Number(definition.unitPriceMinor) < 0
      ) {
        return 'Unit price cannot be negative.'
      }
    }

    if (pricingModel === 'PACKAGE') {
      if (!definition.packages?.length) {
        return 'Add at least one package.'
      }

      for (const item of definition.packages) {
        if (!item.id.trim() || !item.name.trim()) {
          return 'Every package must have an ID and name.'
        }

        if (!Number.isFinite(Number(item.priceMinor)) || item.priceMinor < 0) {
          return `Enter a valid price for package "${item.name}".`
        }
      }

      const ids = definition.packages.map((item) => item.id.trim())

      if (new Set(ids).size !== ids.length) {
        return 'Package IDs must be unique.'
      }
    }

    return null
  }

  const buildPayload = (): ServiceConfigurationDraftRequest | null => {
    const expectedVersion = configuration ? getExpectedVersion(configuration) : 0

    if (expectedVersion === null) {
      setError('The configuration version is missing. Refresh before saving.')
      return null
    }

    return {
      pricingModel,
      definition: buildBackendDefinition(definition, pricingModel),
      supportsInstant,
      supportsScheduled,
      effectiveFrom: toIsoDate(effectiveFrom),
      effectiveUntil: toIsoDate(effectiveUntil),
      expectedVersion,
    }
  }

  const handleSaveDraft = async () => {
    const validationError = validateForm()

    if (validationError) {
      setError(validationError)
      return
    }

    const payload = buildPayload()

    if (!payload) return

    setSaving(true)
    setError('')
    setMessage('')

    try {
      const revisionId = getRevisionId(draftRevision)

      if (revisionId !== null) {
        await updateServiceConfigurationDraft(categoryId, taskId, revisionId, payload)
      } else {
        await createServiceConfigurationDraft(categoryId, taskId, payload)
      }

      await loadDetail(categoryId, taskId)
      await loadConfigurations()

      setMessage('Configuration draft saved successfully.')
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  const handlePublish = async () => {
    if (!configuration || !draftRevision) {
      setError('Save a draft before publishing.')
      return
    }

    const revisionId = getRevisionId(draftRevision)
    const expectedVersion = getExpectedVersion(configuration)

    if (revisionId === null || expectedVersion === null) {
      setError('Revision or configuration version is missing. Refresh and retry.')
      return
    }

    if (!window.confirm(`Publish revision ${draftRevision.revision ?? ''} for this service?`)) {
      return
    }

    setSaving(true)
    setError('')
    setMessage('')

    try {
      await publishServiceConfiguration(categoryId, taskId, revisionId, {
        expectedVersion,
      })

      await loadDetail(categoryId, taskId)
      await loadConfigurations()

      setMessage('Service configuration published successfully.')
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  const handleDeactivate = async () => {
    if (!categoryId || !taskId) {
      setError('Please select a category and task first.')
      return
    }

    if (!configuration) {
      setError('Load an existing configuration before deactivating.')
      return
    }

    if (isInactive(configuration)) {
      setError('This configuration is already inactive.')
      return
    }

    const expectedVersion = getExpectedVersion(configuration)

    if (expectedVersion === null) {
      setError('Configuration version is missing. Refresh the configuration and try again.')
      return
    }

    const confirmed = window.confirm(
      `Are you sure you want to deactivate ${selectedTask?.name ?? 'this service configuration'}?`,
    )

    if (!confirmed) return

    setSaving(true)
    setError('')
    setMessage('')

    try {
      await deactivateServiceConfiguration(categoryId, taskId, {
        expectedVersion,
      })

      // Update the currently selected configuration immediately.
      setConfiguration((previous) =>
        previous
          ? {
              ...previous,
              active: false,
              state: 'INACTIVE',
            }
          : previous,
      )

      // Update the corresponding row in the configuration listing.
      setConfigurations((previous) =>
        previous.map((item) =>
          String(item.categoryId) === categoryId && String(item.taskId) === taskId
            ? {
                ...item,
                active: false,
                state: 'INACTIVE',
              }
            : item,
        ),
      )

      // Refresh backend state after successful deactivation.
      await loadDetail(categoryId, taskId)
      await loadConfigurations()

      setMessage('Service configuration deactivated successfully.')
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  const openExistingConfiguration = async (item: ConfigurationRow) => {
    if (item.categoryId == null || item.taskId == null) {
      setError('Category or task ID is missing for this configuration.')
      return
    }

    const nextCategoryId = String(item.categoryId)
    const nextTaskId = String(item.taskId)

    setError('')
    setMessage('')
    setTaskId(nextTaskId)
    setCategoryId(nextCategoryId)

    await loadDetail(nextCategoryId, nextTaskId)
  }

  const currencySymbol = useMemo(() => {
    try {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: definition.currency || 'INR',
        maximumFractionDigits: 0,
      })
        .formatToParts(0)
        .find((part) => part.type === 'currency')?.value
    } catch {
      return definition.currency || 'INR'
    }
  }, [definition.currency])

  return (
    <div className="space-y-6 pb-8">
      <style>{`
        /*
         * Theme colours are inherited from DashboardLayout.
         * All configured primary colours are supported.
         */
        .sc-primary-button {
          background-color: var(--primary-color, #5145A5);
        }

        .sc-primary-button:hover:not(:disabled) {
          background-color: var(
            --primary-color-hover,
            var(--primary-color, #403581)
          );
          filter: brightness(0.94);
        }

        .sc-heading-icon {
          color: var(--primary-color, #5145A5);
          background-color: color-mix(
            in srgb,
            var(--primary-color, #5145A5) 10%,
            transparent
          );
        }

        .sc-primary-text {
          color: var(--primary-color, #5145A5);
        }

        .sc-selected-model {
          border-color: var(--primary-color, #5145A5) !important;
          background-color: color-mix(
            in srgb,
            var(--primary-color, #5145A5) 9%,
            white
          );
          box-shadow: 0 0 0 2px color-mix(
            in srgb,
            var(--primary-color, #5145A5) 12%,
            transparent
          );
        }

        .dark .sc-selected-model {
          background-color: color-mix(
            in srgb,
            var(--primary-color, #A99BF5) 14%,
            #211F32
          );
        }

        .sc-input:focus {
          border-color: var(--primary-color, #5145A5);
          box-shadow: 0 0 0 3px color-mix(
            in srgb,
            var(--primary-color, #5145A5) 13%,
            transparent
          );
        }

        .sc-secondary-button:focus-visible,
        .sc-primary-button:focus-visible {
          outline: 2px solid var(--primary-color, #5145A5);
          outline-offset: 2px;
        }
      `}</style>

      {/* Page heading and refresh action */}
      <div className="flex w-full flex-col gap-5 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-7 lg:px-8">
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <div className="sc-heading-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-xl">
            <Settings2 size={25} strokeWidth={2} />
          </div>

          <div className="min-w-0">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Service Configurations
            </h1>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Manage pricing, service fields, booking methods and configuration revisions.
            </p>
          </div>
        </div>

        <button
          type="button"
          className={`${secondaryButton} min-h-10 shrink-0 sm:ml-auto`}
          onClick={() => {
            void loadConfigurations()
            void loadCategories()

            if (categoryId && taskId) {
              void loadDetail(categoryId, taskId)
            }
          }}
          disabled={loading || saving || loadingDetail}
        >
          {loading || loadingDetail ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <RefreshCw size={16} />
          )}
          Refresh
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300"
        >
          <AlertCircle size={19} className="mt-0.5 shrink-0" />
          <span className="flex-1">{error}</span>
          <button type="button" onClick={() => setError('')} aria-label="Dismiss error">
            <X size={17} />
          </button>
        </div>
      )}

      {message && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-300"
        >
          <CheckCircle2 size={19} />
          <span className="flex-1">{message}</span>
          <button type="button" onClick={() => setMessage('')} aria-label="Dismiss message">
            <X size={17} />
          </button>
        </div>
      )}

      {/* Category and task selection */}
      <section className={cardClass}>
        <SectionHeading
          icon={<Settings2 size={19} />}
          title="Select service"
          description="Choose a category and task to create or manage its configuration."
        />

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="service-category">
              Category
            </label>

            <select
              id="service-category"
              className={inputClass}
              value={categoryId}
              onChange={(event) => {
                setCategoryId(event.target.value)
                setTaskId('')
                setConfiguration(null)
                setRevisions([])
                setShowEditor(false)
                setError('')
                setMessage('')
              }}
              disabled={loadingDetail || saving}
            >
              <option value="">Select category</option>

              {categories.map((item) => (
                <option key={String(item.id)} value={String(item.id)}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass} htmlFor="service-task">
              Task
            </label>

            <select
              id="service-task"
              className={inputClass}
              value={taskId}
              onChange={(event) => {
                setTaskId(event.target.value)
                setConfiguration(null)
                setRevisions([])
                setShowEditor(false)
                setError('')
                setMessage('')
              }}
              disabled={!categoryId || loadingTasks || loadingDetail || saving}
            >
              <option value="">{loadingTasks ? 'Loading tasks...' : 'Select task'}</option>

              {tasks.map((item) => (
                <option key={String(item.id)} value={String(item.id)}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            className={primaryButton}
            disabled={!categoryId || !taskId || loadingDetail || saving}
            onClick={() => void loadDetail(categoryId, taskId)}
          >
            {loadingDetail ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Settings2 size={16} />
            )}
            Load configuration
          </button>

          <button
            type="button"
            className={secondaryButton}
            disabled={!categoryId || !taskId || loadingDetail || saving}
            onClick={() => {
              setConfiguration(null)
              setRevisions([])
              setPricingModel('HOURLY')
              setDefinition(emptyDefinition())
              setSupportsInstant(false)
              setSupportsScheduled(true)
              setEffectiveFrom('')
              setEffectiveUntil('')
              setError('')
              setMessage('')
              setShowEditor(true)
            }}
          >
            <Plus size={16} />
            New draft
          </button>
        </div>

        {selectedCategory && selectedTask && (
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            Selected: {selectedCategory.name} / {selectedTask.name}
          </p>
        )}
      </section>

      {showEditor && (
        <>
          {/* Pricing model */}
          <section className={cardClass}>
            <SectionHeading
              icon={<Settings2 size={19} />}
              title="Pricing configuration"
              description="Select the pricing model and configure its values."
            />

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {pricingModels.map((model) => (
                <button
                  type="button"
                  key={model.value}
                  onClick={() => setPricingModel(model.value)}
                  className={`rounded-xl border p-4 text-left transition ${
                    pricingModel === model.value
                      ? 'sc-selected-model'
                      : 'border-slate-200 hover:border-slate-300 dark:border-slate-700 dark:hover:border-slate-600'
                  }`}
                >
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{model.label}</p>

                  <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                    {model.description}
                  </p>
                </button>
              ))}
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="currency">
                  Currency
                </label>

                <input
                  id="currency"
                  className={inputClass}
                  maxLength={3}
                  value={definition.currency}
                  onChange={(event) =>
                    updateDefinition('currency', event.target.value.toUpperCase())
                  }
                />
              </div>

              {pricingModel === 'FIXED' && (
                <div>
                  <label className={labelClass} htmlFor="fixed-price">
                    Fixed price (minor currency units)
                  </label>

                  <input
                    id="fixed-price"
                    type="number"
                    min="0"
                    step="1"
                    className={inputClass}
                    value={definition.priceMinor ?? 0}
                    onChange={(event) => updateDefinition('priceMinor', Number(event.target.value))}
                  />
                </div>
              )}

              {pricingModel === 'HOURLY' && (
                <>
                  {(['minimum', 'maximum', 'step', 'defaultValue'] as const).map((key) => (
                    <div key={key}>
                      <label className={labelClass}>
                        {key === 'defaultValue'
                          ? 'Default duration'
                          : key.charAt(0).toUpperCase() + key.slice(1)}
                      </label>

                      <input
                        type="number"
                        min="0"
                        step="any"
                        className={inputClass}
                        value={definition.duration?.[key] ?? ''}
                        onChange={(event) =>
                          updateDefinition('duration', {
                            ...definition.duration!,
                            [key]: Number(event.target.value),
                          })
                        }
                      />
                    </div>
                  ))}

                  <div>
                    <label className={labelClass}>Duration unit</label>

                    <input
                      className={inputClass}
                      value={definition.duration?.unitLabel ?? 'hours'}
                      onChange={(event) =>
                        updateDefinition('duration', {
                          ...definition.duration!,
                          unitLabel: event.target.value,
                        })
                      }
                    />
                  </div>
                </>
              )}

              {pricingModel === 'QUANTITY' && (
                <>
                  {(['minimum', 'maximum', 'step', 'defaultValue'] as const).map((key) => (
                    <div key={key}>
                      <label className={labelClass}>
                        {key === 'defaultValue'
                          ? 'Default quantity'
                          : key.charAt(0).toUpperCase() + key.slice(1)}
                      </label>

                      <input
                        type="number"
                        min="0"
                        step="any"
                        className={inputClass}
                        value={definition.quantity?.[key] ?? ''}
                        onChange={(event) =>
                          updateDefinition('quantity', {
                            ...definition.quantity!,
                            [key]: Number(event.target.value),
                          })
                        }
                      />
                    </div>
                  ))}

                  <div>
                    <label className={labelClass}>Quantity unit</label>

                    <input
                      className={inputClass}
                      value={definition.quantity?.unitLabel ?? 'unit'}
                      onChange={(event) =>
                        updateDefinition('quantity', {
                          ...definition.quantity!,
                          unitLabel: event.target.value,
                        })
                      }
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Unit price (minor units)</label>

                    <input
                      type="number"
                      min="0"
                      step="1"
                      className={inputClass}
                      value={definition.unitPriceMinor ?? 0}
                      onChange={(event) =>
                        updateDefinition('unitPriceMinor', Number(event.target.value))
                      }
                    />
                  </div>
                </>
              )}

              {pricingModel !== 'HOURLY' && (
                <div>
                  <label className={labelClass}>Execution duration (hours)</label>

                  <input
                    type="number"
                    min="0"
                    step="any"
                    className={inputClass}
                    value={definition.executionDurationHours ?? ''}
                    onChange={(event) =>
                      updateDefinition(
                        'executionDurationHours',
                        event.target.value === '' ? undefined : Number(event.target.value),
                      )
                    }
                  />
                </div>
              )}
            </div>

            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              Currency display: {currencySymbol}. Prices are sent to the backend in minor currency
              units.
            </p>
          </section>

          {/* Packages */}
          {pricingModel === 'PACKAGE' && (
            <section className={cardClass}>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <SectionHeading
                  icon={<Package size={19} />}
                  title="Service packages"
                  description="Configure the packages customers can select."
                />

                <button
                  type="button"
                  className={secondaryButton}
                  onClick={() =>
                    updateDefinition('packages', [
                      ...(definition.packages ?? []),
                      createPackage(definition.packages?.length ?? 0),
                    ])
                  }
                >
                  <Plus size={16} />
                  Add package
                </button>
              </div>

              <div className="space-y-4">
                {(definition.packages ?? []).map((item, index) => (
                  <div
                    key={`${item.id}-${index}`}
                    className="rounded-xl border border-slate-200 p-4 dark:border-slate-700"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="text-sm font-bold text-slate-800 dark:text-white">
                        Package {index + 1}
                      </h3>

                      <button
                        type="button"
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
                        aria-label={`Remove package ${index + 1}`}
                        onClick={() =>
                          updateDefinition(
                            'packages',
                            (definition.packages ?? []).filter(
                              (_, itemIndex) => itemIndex !== index,
                            ),
                          )
                        }
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className={labelClass}>Package ID</label>

                        <input
                          className={inputClass}
                          value={item.id}
                          onChange={(event) => updatePackage(index, 'id', event.target.value)}
                        />
                      </div>

                      <div>
                        <label className={labelClass}>Package name</label>

                        <input
                          className={inputClass}
                          value={item.name}
                          onChange={(event) => updatePackage(index, 'name', event.target.value)}
                        />
                      </div>

                      <div>
                        <label className={labelClass}>Price (minor units)</label>

                        <input
                          type="number"
                          min="0"
                          className={inputClass}
                          value={item.priceMinor}
                          onChange={(event) =>
                            updatePackage(index, 'priceMinor', Number(event.target.value))
                          }
                        />
                      </div>

                      <div>
                        <label className={labelClass}>Estimated duration (minutes)</label>

                        <input
                          type="number"
                          min="0"
                          className={inputClass}
                          value={item.estimatedDurationMinutes ?? ''}
                          onChange={(event) =>
                            updatePackage(
                              index,
                              'estimatedDurationMinutes',
                              event.target.value === '' ? undefined : Number(event.target.value),
                            )
                          }
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className={labelClass}>Description</label>

                        <textarea
                          rows={2}
                          className={inputClass}
                          value={item.description ?? ''}
                          onChange={(event) =>
                            updatePackage(index, 'description', event.target.value)
                          }
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className={labelClass}>Inclusions (one per line)</label>

                        <textarea
                          rows={3}
                          className={inputClass}
                          value={(item.inclusions ?? []).join('\n')}
                          onChange={(event) =>
                            updatePackage(
                              index,
                              'inclusions',
                              event.target.value
                                .split('\n')
                                .map((value) => value.trim())
                                .filter(Boolean),
                            )
                          }
                        />
                      </div>

                      <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                        <input
                          type="checkbox"
                          checked={item.active}
                          onChange={(event) => updatePackage(index, 'active', event.target.checked)}
                        />
                        Active package
                      </label>
                    </div>
                  </div>
                ))}

                {(definition.packages ?? []).length === 0 && (
                  <p className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500 dark:border-slate-700">
                    No packages added yet.
                  </p>
                )}
              </div>
            </section>
          )}

          {/* Custom fields */}
          <section className={cardClass}>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <SectionHeading
                icon={<Settings2 size={19} />}
                title="Custom service fields"
                description="Define the information customers must provide when booking."
              />

              <button
                type="button"
                className={secondaryButton}
                onClick={() => updateDefinition('fields', [...definition.fields, createField()])}
              >
                <Plus size={16} />
                Add field
              </button>
            </div>

            <div className="space-y-4">
              {definition.fields.map((field, index) => (
                <div
                  key={`${field.id}-${index}`}
                  className="rounded-xl border border-slate-200 p-4 dark:border-slate-700"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-800 dark:text-white">
                      Field {index + 1}
                    </h3>

                    <button
                      type="button"
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
                      aria-label={`Remove field ${index + 1}`}
                      onClick={() =>
                        updateDefinition(
                          'fields',
                          definition.fields.filter((_, fieldIndex) => fieldIndex !== index),
                        )
                      }
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <div>
                      <label className={labelClass}>Field ID</label>

                      <input
                        className={inputClass}
                        value={field.id}
                        onChange={(event) => updateField(index, 'id', event.target.value)}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Label</label>

                      <input
                        className={inputClass}
                        value={field.label}
                        onChange={(event) => updateField(index, 'label', event.target.value)}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Field type</label>

                      <select
                        className={inputClass}
                        value={field.type}
                        onChange={(event) =>
                          updateField(index, 'type', event.target.value as ConfigurationFieldType)
                        }
                      >
                        {fieldTypes.map((type) => (
                          <option key={type} value={type}>
                            {type.replace('_', ' ')}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>Display order</label>

                      <input
                        type="number"
                        min="0"
                        className={inputClass}
                        value={field.displayOrder ?? index}
                        onChange={(event) =>
                          updateField(index, 'displayOrder', Number(event.target.value))
                        }
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Placeholder</label>

                      <input
                        className={inputClass}
                        value={field.placeholder ?? ''}
                        onChange={(event) => updateField(index, 'placeholder', event.target.value)}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Description</label>

                      <input
                        className={inputClass}
                        value={field.description ?? ''}
                        onChange={(event) => updateField(index, 'description', event.target.value)}
                      />
                    </div>

                    {(field.type === 'TEXT' || field.type === 'TEXTAREA') && (
                      <div>
                        <label className={labelClass}>Maximum length</label>

                        <input
                          type="number"
                          min="1"
                          className={inputClass}
                          value={field.maxLength ?? ''}
                          onChange={(event) =>
                            updateField(
                              index,
                              'maxLength',
                              event.target.value === '' ? undefined : Number(event.target.value),
                            )
                          }
                        />
                      </div>
                    )}

                    {field.type === 'NUMBER' &&
                      (['minimum', 'maximum', 'step'] as const).map((key) => (
                        <div key={key}>
                          <label className={labelClass}>
                            {key.charAt(0).toUpperCase() + key.slice(1)}
                          </label>

                          <input
                            type="number"
                            step="any"
                            className={inputClass}
                            value={field[key] ?? ''}
                            onChange={(event) =>
                              updateField(
                                index,
                                key,
                                event.target.value === '' ? undefined : Number(event.target.value),
                              )
                            }
                          />
                        </div>
                      ))}

                    {(field.type === 'SELECT' || field.type === 'MULTI_SELECT') && (
                      <div className="sm:col-span-2 xl:col-span-4">
                        <label className={labelClass}>Options (one option per line)</label>

                        <textarea
                          rows={4}
                          className={inputClass}
                          value={(field.options ?? []).join('\n')}
                          onChange={(event) =>
                            updateField(
                              index,
                              'options',
                              event.target.value
                                .split('\n')
                                .map((option) => option.trim())
                                .filter(Boolean),
                            )
                          }
                          placeholder={'Small\nMedium\nLarge'}
                        />
                      </div>
                    )}

                    <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                      <input
                        type="checkbox"
                        checked={field.required}
                        onChange={(event) => updateField(index, 'required', event.target.checked)}
                      />
                      Required field
                    </label>
                  </div>
                </div>
              ))}

              {definition.fields.length === 0 && (
                <p className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500 dark:border-slate-700">
                  No custom fields added.
                </p>
              )}
            </div>
          </section>

          {/* Booking settings */}
          <section className={cardClass}>
            <SectionHeading
              icon={<Zap size={19} />}
              title="Booking settings"
              description="Choose which booking methods customers can use."
            />

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-700">
                <input
                  type="checkbox"
                  checked={supportsInstant}
                  onChange={(event) => setSupportsInstant(event.target.checked)}
                />

                <span>
                  <span className="block text-sm font-semibold text-slate-800 dark:text-white">
                    Instant booking
                  </span>

                  <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">
                    Allow customers to book immediately.
                  </span>
                </span>
              </label>

              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-700">
                <input
                  type="checkbox"
                  checked={supportsScheduled}
                  onChange={(event) => setSupportsScheduled(event.target.checked)}
                />

                <span>
                  <span className="block text-sm font-semibold text-slate-800 dark:text-white">
                    Scheduled booking
                  </span>

                  <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">
                    Allow customers to select a future time.
                  </span>
                </span>
              </label>
            </div>
          </section>

          {/* Effective dates */}
          <section className={cardClass}>
            <SectionHeading
              icon={<CalendarClock size={19} />}
              title="Effective dates"
              description="Set the period during which this configuration applies."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="effective-from">
                  Effective from
                </label>

                <input
                  id="effective-from"
                  type="date"
                  className={inputClass}
                  value={effectiveFrom}
                  onChange={(event) => setEffectiveFrom(event.target.value)}
                />
              </div>

              <div>
                <label className={labelClass} htmlFor="effective-until">
                  Effective until
                </label>

                <input
                  id="effective-until"
                  type="date"
                  className={inputClass}
                  value={effectiveUntil}
                  onChange={(event) => setEffectiveUntil(event.target.value)}
                />
              </div>
            </div>
          </section>

          {/* Action bar */}
          <section className="sticky bottom-3 z-20 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-xl backdrop-blur dark:border-slate-700 dark:bg-slate-900/95">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-bold text-slate-800 dark:text-white">
                  {draftRevision
                    ? `Editing draft revision ${draftRevision.revision ?? ''}`
                    : configuration
                      ? 'Create a new draft revision'
                      : 'Create first configuration draft'}
                </p>

                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Save your changes before publishing.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {configuration && (
                  <button
                    type="button"
                    className={dangerButton}
                    onClick={() => void handleDeactivate()}
                    disabled={
                      saving || loadingDetail || !categoryId || !taskId || isInactive(configuration)
                    }
                    title={
                      isInactive(configuration)
                        ? 'This configuration is already inactive'
                        : 'Deactivate this service configuration'
                    }
                  >
                    {saving ? <Loader2 size={16} className="animate-spin" /> : <Power size={16} />}

                    {isInactive(configuration) ? 'Inactive' : 'Deactivate'}
                  </button>
                )}

                <button
                  type="button"
                  className={secondaryButton}
                  onClick={() => setShowEditor(false)}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  className={primaryButton}
                  onClick={() => void handleSaveDraft()}
                  disabled={saving || loadingDetail}
                >
                  {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                  Save draft
                </button>

                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                  onClick={() => void handlePublish()}
                  disabled={saving || !draftRevision || !configuration}
                >
                  <Send size={16} />
                  Publish
                </button>
              </div>
            </div>
          </section>

          {/* Revision history */}
          {sortedRevisions.length > 0 && (
            <section className={cardClass}>
              <SectionHeading
                icon={<Clock3 size={19} />}
                title="Revision history"
                description="Review the saved revisions for this configuration."
              />

              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                <table className="w-full min-w-[600px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500 dark:border-slate-700">
                      <th className="px-4 py-3">Revision</th>
                      <th className="px-4 py-3">State</th>
                      <th className="px-4 py-3">Pricing model</th>
                      <th className="px-4 py-3">Created</th>
                    </tr>
                  </thead>

                  <tbody>
                    {sortedRevisions.map((revision, index) => (
                      <tr
                        key={String(getRevisionId(revision) ?? revision.revision ?? index)}
                        className="border-b border-slate-100 last:border-0 dark:border-slate-800"
                      >
                        <td className="px-4 py-3 font-semibold text-slate-800 dark:text-white">
                          {revision.revision ?? '—'}
                        </td>

                        <td className="px-4 py-3">
                          {revision.state ?? revision.status ?? 'UNKNOWN'}
                        </td>

                        <td className="px-4 py-3">{revision.pricingModel ?? '—'}</td>

                        <td className="px-4 py-3 text-slate-500 dark:text-slate-400">
                          {revision.createdAt ? new Date(revision.createdAt).toLocaleString() : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </>
      )}

      {/* Configuration listing */}
      {!showEditor && (
        <section className={cardClass}>
          <div className="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Existing configurations
              </h2>

              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Search and open an existing service configuration.
              </p>
            </div>

            <div className="relative w-full lg:max-w-sm">
              <Search
                size={17}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                className={`${inputClass} pl-10`}
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search category, task or status..."
                aria-label="Search configurations"
              />
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center gap-3 py-12 text-sm text-slate-500">
              <Loader2 size={20} className="animate-spin" />
              Loading configurations...
            </div>
          ) : filteredConfigurations.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center dark:border-slate-700">
              <Settings2 className="mx-auto mb-3 text-slate-400" size={30} />

              <p className="font-semibold text-slate-800 dark:text-white">
                No configurations found
              </p>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Select a category and task to create or view a configuration.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
              <table className="w-full min-w-[700px] text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500 dark:border-slate-700">
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Task</th>
                    <th className="px-4 py-3">Pricing model</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Revision</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredConfigurations.map((item, index) => (
                    <tr
                      key={`${item.categoryId}-${item.taskId}-${index}`}
                      className="border-b border-slate-100 last:border-0 dark:border-slate-800"
                    >
                      <td className="px-4 py-3 font-semibold text-slate-800 dark:text-white">
                        {item.categoryName ?? '—'}
                      </td>

                      <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                        {item.taskName ?? '—'}
                      </td>

                      <td className="px-4 py-3">{item.pricingModel ?? '—'}</td>

                      <td className="px-4 py-3">
                        {item.state ?? (item.active ? 'ACTIVE' : 'INACTIVE')}
                      </td>

                      <td className="px-4 py-3">{item.revision ?? '—'}</td>

                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          className={secondaryButton}
                          disabled={loadingDetail || saving}
                          onClick={() => void openExistingConfiguration(item)}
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
        </section>
      )}
    </div>
  )
}
