// import axiosClient from '../api/axiosClient'
// import { ENDPOINTS } from '../api/endpoints'

// import type {
//   CategoryOption,
//   ConfigurationFieldPayload,
//   DeactivateServiceConfigurationRequest,
//   PublishServiceConfigurationRequest,
//   ServiceConfiguration,
//   ServiceConfigurationDefinition,
//   ServiceConfigurationDetailResponse,
//   ServiceConfigurationDraftRequest,
//   ServiceConfigurationRevision,
//   TaskOption,
// } from '../types/serviceConfiguration.types'

// type ApiRecord = Record<string, unknown>
// type Id = string | number

// /* -------------------------------------------------------------------------- */
// /* Basic response helpers                                                     */
// /* -------------------------------------------------------------------------- */

// function isRecord(value: unknown): value is ApiRecord {
//   return (
//     value !== null &&
//     typeof value === 'object' &&
//     !Array.isArray(value)
//   )
// }

// function unwrapResponse(response: unknown): unknown {
//   let value = response

//   for (let index = 0; index < 5; index += 1) {
//     if (!isRecord(value)) break

//     if ('data' in value) {
//       value = value.data
//       continue
//     }

//     if (
//       'result' in value &&
//       Object.keys(value).length === 1
//     ) {
//       value = value.result
//       continue
//     }

//     break
//   }

//   return value
// }

// /* -------------------------------------------------------------------------- */
// /* Validation helpers                                                         */
// /* -------------------------------------------------------------------------- */

// function validateId(value: Id, field: string): void {
//   if (
//     (typeof value !== 'string' && typeof value !== 'number') ||
//     String(value).trim() === ''
//   ) {
//     throw new Error(`A valid ${field} is required.`)
//   }

//   if (
//     typeof value === 'number' &&
//     (!Number.isSafeInteger(value) || value <= 0)
//   ) {
//     throw new Error(`A valid ${field} is required.`)
//   }

//   if (
//     typeof value === 'string' &&
//     !/^[1-9]\d*$/.test(value.trim())
//   ) {
//     throw new Error(`A valid ${field} is required.`)
//   }
// }

// function validateRevisionId(value: Id): string {
//   const id = String(value).trim()

//   if (!/^[1-9]\d*$/.test(id)) {
//     throw new Error(
//       'A valid revision database ID is required. Refresh the configuration and try again.',
//     )
//   }

//   const maximum = '9223372036854775807'

//   if (
//     id.length > maximum.length ||
//     (id.length === maximum.length && id > maximum)
//   ) {
//     throw new Error(
//       'The revision database ID is outside the supported range.',
//     )
//   }

//   return id
// }

// function validateExpectedVersion(
//   value: number | undefined,
// ): asserts value is number {
//   if (
//     value === undefined ||
//     !Number.isSafeInteger(value) ||
//     value < 0
//   ) {
//     throw new Error(
//       'A valid backend expectedVersion is required. Refresh the configuration and try again.',
//     )
//   }
// }

// /* -------------------------------------------------------------------------- */
// /* Value conversion helpers                                                   */
// /* -------------------------------------------------------------------------- */

// function asStringOrNumber(
//   value: unknown,
// ): string | number | undefined {
//   if (
//     typeof value === 'string' &&
//     value.trim() !== ''
//   ) {
//     return value
//   }

//   if (
//     typeof value === 'number' &&
//     Number.isFinite(value)
//   ) {
//     return value
//   }

//   return undefined
// }

// function asOptionalString(value: unknown): string | undefined {
//   return typeof value === 'string' ? value : undefined
// }

// function asNullableString(value: unknown): string | null {
//   return typeof value === 'string' ? value : null
// }

// function asOptionalBoolean(value: unknown): boolean | undefined {
//   return typeof value === 'boolean' ? value : undefined
// }

// function asOptionalNumber(value: unknown): number | undefined {
//   if (value === undefined || value === null || value === '') {
//     return undefined
//   }

//   const parsed = Number(value)

//   return Number.isFinite(parsed) ? parsed : undefined
// }

// function asOptionalVersion(value: unknown): number | undefined {
//   const parsed = asOptionalNumber(value)

//   if (
//     parsed === undefined ||
//     !Number.isSafeInteger(parsed) ||
//     parsed < 0
//   ) {
//     return undefined
//   }

//   return parsed
// }

// /* -------------------------------------------------------------------------- */
// /* Configuration field normalization                                         */
// /* -------------------------------------------------------------------------- */

// function normalizeFieldOptions(
//   value: unknown,
// ): ConfigurationFieldPayload['options'] {
//   if (!Array.isArray(value)) {
//     return undefined
//   }

//   return value
//     .map((option): { value: string; label: string } | null => {
//       if (typeof option === 'string') {
//         const normalized = option.trim()

//         if (!normalized) return null

//         return {
//           value: normalized,
//           label: normalized,
//         }
//       }

//       if (!isRecord(option)) return null

//       const optionValue = String(option.value ?? '').trim()
//       const optionLabel = String(
//         option.label ?? option.value ?? '',
//       ).trim()

//       if (!optionValue) return null

//       return {
//         value: optionValue,
//         label: optionLabel || optionValue,
//       }
//     })
//     .filter(
//       (
//         option,
//       ): option is { value: string; label: string } =>
//         option !== null,
//     )
// }

// function normalizeConfigurationField(
//   value: unknown,
// ): ConfigurationFieldPayload | null {
//   if (!isRecord(value)) return null

//   const id = String(value.id ?? '').trim()
//   const label = String(value.label ?? '').trim()
//   const type = String(value.type ?? '').trim()

//   if (!id || !label || !type) return null

//   const field: ConfigurationFieldPayload = {
//     id,
//     label,
//     type: type as ConfigurationFieldPayload['type'],
//     required: value.required === true,
//   }

//   const options = normalizeFieldOptions(value.options)

//   if (options !== undefined) {
//     field.options = options
//   }

//   const description = asOptionalString(value.description)
//   const placeholder = asOptionalString(value.placeholder)
//   const displayOrder = asOptionalNumber(value.displayOrder)
//   const maxLength = asOptionalNumber(value.maxLength)
//   const minimum = asOptionalNumber(value.minimum)
//   const maximum = asOptionalNumber(value.maximum)
//   const step = asOptionalNumber(value.step)

//   if (description !== undefined) field.description = description
//   if (placeholder !== undefined) field.placeholder = placeholder
//   if (displayOrder !== undefined) field.displayOrder = displayOrder
//   if (maxLength !== undefined) field.maxLength = maxLength
//   if (minimum !== undefined) field.minimum = minimum
//   if (maximum !== undefined) field.maximum = maximum
//   if (step !== undefined) field.step = step

//   if ('defaultValue' in value) {
//     field.defaultValue = value.defaultValue
//   }

//   return field
// }

// /* -------------------------------------------------------------------------- */
// /* Definition normalization                                                   */
// /* -------------------------------------------------------------------------- */

// function parseDefinition(
//   value: unknown,
// ): ServiceConfigurationDefinition | undefined {
//   let raw = value

//   if (typeof raw === 'string') {
//     try {
//       raw = JSON.parse(raw) as unknown
//     } catch {
//       return undefined
//     }
//   }

//   if (!isRecord(raw)) return undefined

//   const fields = Array.isArray(raw.fields)
//     ? raw.fields
//         .map(normalizeConfigurationField)
//         .filter(
//           (
//             field,
//           ): field is ConfigurationFieldPayload =>
//             field !== null,
//         )
//     : []

//   return {
//     ...raw,
//     currency:
//       typeof raw.currency === 'string' && raw.currency.trim()
//         ? raw.currency
//         : 'INR',
//     fields,
//   } as ServiceConfigurationDefinition
// }

// /* -------------------------------------------------------------------------- */
// /* Configuration normalization                                                */
// /* -------------------------------------------------------------------------- */

// function normalizeConfiguration(
//   value: unknown,
// ): ServiceConfiguration | null {
//   if (!isRecord(value)) return null

//   const rawVersion =
//     value.lock_version ??
//     value.lockVersion ??
//     value.expectedVersion ??
//     value.expected_version ??
//     value.version

//   const version = asOptionalVersion(rawVersion)

//   const publishedRevisionId = asStringOrNumber(
//     value.publishedRevisionId ??
//       value.published_revision_id,
//   )

//   const rawActive =
//     value.active ??
//     value.isActive ??
//     value.is_active

//   const active = rawActive === true
//   const rawState = value.state ?? value.status

//   let state: string

//   if (
//     typeof rawState === 'string' &&
//     rawState.trim() !== ''
//   ) {
//     state = rawState
//   } else if (active) {
//     state = 'ACTIVE'
//   } else if (publishedRevisionId !== undefined) {
//     state = 'INACTIVE'
//   } else {
//     state = 'DRAFT'
//   }

//   const rawRevision = value.revision

//   const revision =
//     typeof rawRevision === 'string' ||
//     typeof rawRevision === 'number'
//       ? rawRevision
//       : undefined

//   const rawPricingModel =
//     value.pricingModel ?? value.pricing_model

//   return {
//     id: asStringOrNumber(value.id),

//     categoryId: asStringOrNumber(
//       value.categoryId ?? value.category_id,
//     ),

//     taskId: asStringOrNumber(
//       value.taskId ?? value.task_id,
//     ),

//     categoryName: asOptionalString(
//       value.categoryName ?? value.category_name,
//     ),

//     taskName: asOptionalString(
//       value.taskName ?? value.task_name,
//     ),

//     revision,

//     schemaVersion: asOptionalNumber(
//       value.schemaVersion ?? value.schema_version,
//     ),

//     expectedVersion: version,
//     version,
//     lock_version: version,
//     configVersion: version,

//     publishedRevisionId: publishedRevisionId ?? null,

//     state,
//     active,

//     pricingModel:
//       typeof rawPricingModel === 'string'
//         ? (rawPricingModel as ServiceConfiguration['pricingModel'])
//         : undefined,

//     definition: parseDefinition(value.definition),

//     supportsInstant: asOptionalBoolean(
//       value.supportsInstant ?? value.supports_instant,
//     ),

//     supportsScheduled: asOptionalBoolean(
//       value.supportsScheduled ?? value.supports_scheduled,
//     ),

//     effectiveFrom: asNullableString(
//       value.effectiveFrom ?? value.effective_from,
//     ),

//     effectiveUntil: asNullableString(
//       value.effectiveUntil ?? value.effective_until,
//     ),
//   }
// }

// /* -------------------------------------------------------------------------- */
// /* Revision normalization                                                     */
// /* -------------------------------------------------------------------------- */

// function normalizeRevision(
//   value: unknown,
// ): ServiceConfigurationRevision | null {
//   if (!isRecord(value)) return null

//   const rawRevision = value.revision

//   const revision =
//     typeof rawRevision === 'string' ||
//     typeof rawRevision === 'number'
//       ? rawRevision
//       : undefined

//   const rawPricingModel =
//     value.pricingModel ?? value.pricing_model

//   const rawState = value.state ?? value.status

//   const rawRevisionId =
//     value.id ??
//     value.revisionId ??
//     value.revision_id

//   const normalized: ServiceConfigurationRevision = {
//     ...value,

//     id: asStringOrNumber(rawRevisionId),

//     revision,

//     state:
//       typeof rawState === 'string'
//         ? rawState
//         : '',

//     status:
//       typeof rawState === 'string'
//         ? rawState
//         : undefined,

//     pricingModel:
//       typeof rawPricingModel === 'string'
//         ? (rawPricingModel as ServiceConfigurationRevision['pricingModel'])
//         : undefined,

//     definition: parseDefinition(value.definition),

//     supportsInstant: asOptionalBoolean(
//       value.supportsInstant ?? value.supports_instant,
//     ),

//     supportsScheduled: asOptionalBoolean(
//       value.supportsScheduled ?? value.supports_scheduled,
//     ),

//     createdAt: asOptionalString(
//       value.createdAt ?? value.created_at,
//     ),

//     updatedAt: asOptionalString(
//       value.updatedAt ?? value.updated_at,
//     ),

//     publishedAt: asOptionalString(
//       value.publishedAt ?? value.published_at,
//     ),

//     effectiveFrom: asNullableString(
//       value.effectiveFrom ?? value.effective_from,
//     ),

//     effectiveUntil: asNullableString(
//       value.effectiveUntil ?? value.effective_until,
//     ),
//   }

//   return normalized
// }

// /* -------------------------------------------------------------------------- */
// /* Collection normalization                                                   */
// /* -------------------------------------------------------------------------- */

// function extractArray(
//   value: unknown,
//   keys: string[],
//   label: string,
// ): unknown[] {
//   const result = unwrapResponse(value)

//   if (Array.isArray(result)) {
//     return result
//   }

//   if (isRecord(result)) {
//     for (const key of keys) {
//       if (Array.isArray(result[key])) {
//         return result[key] as unknown[]
//       }
//     }
//   }

//   throw new Error(
//     `The server returned an invalid ${label} response.`,
//   )
// }

// /* -------------------------------------------------------------------------- */
// /* Revision ordering                                                          */
// /* -------------------------------------------------------------------------- */

// function getSequentialRevision(
//   revision: ServiceConfigurationRevision,
// ): number {
//   const value = Number(revision.revision ?? 0)

//   return Number.isFinite(value) ? value : 0
// }

// function sortRevisions(
//   revisions: ServiceConfigurationRevision[],
// ): ServiceConfigurationRevision[] {
//   return [...revisions].sort(
//     (a, b) =>
//       getSequentialRevision(b) -
//       getSequentialRevision(a),
//   )
// }

// /* -------------------------------------------------------------------------- */
// /* Detail response normalization                                              */
// /* -------------------------------------------------------------------------- */

// function normalizeDetail(
//   value: unknown,
// ): ServiceConfigurationDetailResponse {
//   const result = unwrapResponse(value)

//   if (!isRecord(result)) {
//     throw new Error(
//       'Invalid service configuration detail response.',
//     )
//   }

//   const configurationValue =
//     'configuration' in result
//       ? result.configuration
//       : result

//   const configuration = normalizeConfiguration(
//     configurationValue,
//   )

//   const revisions = Array.isArray(result.revisions)
//     ? result.revisions
//         .map(normalizeRevision)
//         .filter(
//           (
//             item,
//           ): item is ServiceConfigurationRevision =>
//             item !== null,
//         )
//     : []

//   return {
//     configuration,
//     revisions: sortRevisions(revisions),
//   }
// }

// /* -------------------------------------------------------------------------- */
// /* List row normalization                                                     */
// /* -------------------------------------------------------------------------- */

// function normalizeConfigurationListRow(
//   value: unknown,
// ): ServiceConfiguration | null {
//   if (!isRecord(value)) return null

//   return normalizeConfiguration(value)
// }

// /* -------------------------------------------------------------------------- */
// /* GET: all service configurations                                            */
// /* -------------------------------------------------------------------------- */

// export async function fetchServiceConfigurations(): Promise<
//   ServiceConfiguration[]
// > {
//   const all: ServiceConfiguration[] = []

//   /*
//    * No outer totalPages variable.
//    * Each response provides its own page count.
//    */
//   for (let page = 0; page < 10000; page += 1) {
//     const response = await axiosClient.get(
//       ENDPOINTS.serviceConfigurations.list,
//       {
//         params: {
//           page,
//           size: 100,
//           sort: 'id,asc',
//         },
//       },
//     )

//     const result = unwrapResponse(response)

//     if (!isRecord(result) || !Array.isArray(result.content)) {
//       throw new Error(
//         'The server returned an invalid service configuration page.',
//       )
//     }

//     const rows = result.content
//       .map(normalizeConfigurationListRow)
//       .filter(
//         (
//           item,
//         ): item is ServiceConfiguration =>
//           item !== null,
//       )

//     all.push(...rows)

//     const pageCount = Number(
//       result.totalPages ?? result.total_pages ?? 1,
//     )

//     if (
//       !Number.isSafeInteger(pageCount) ||
//       pageCount < 0
//     ) {
//       throw new Error(
//         'The server returned an invalid pagination count.',
//       )
//     }

//     const hasNextPage = page + 1 < Math.max(1, pageCount)

//     if (!hasNextPage) {
//       return all
//     }
//   }

//   throw new Error(
//     'The service configuration list returned an invalid pagination count.',
//   )
// }

// /* -------------------------------------------------------------------------- */
// /* GET: configuration categories                                              */
// /* -------------------------------------------------------------------------- */

// export async function fetchConfigurationCategories(): Promise<
//   CategoryOption[]
// > {
//   const response = await axiosClient.get(
//     ENDPOINTS.categories.list,
//   )

//   return extractArray(
//     response,
//     ['categories', 'items', 'content', 'results'],
//     'category',
//   )
//     .filter(isRecord)
//     .map((item) => ({
//       id:
//         asStringOrNumber(
//           item.id ?? item.category_id,
//         ) ?? '',

//       name: String(
//         item.name ?? item.category_name ?? '',
//       ).trim(),
//     }))
//     .filter(
//       (item) =>
//         item.id !== '' &&
//         item.name !== '',
//     )
// }

// /* -------------------------------------------------------------------------- */
// /* GET: tasks for a category                                                  */
// /* -------------------------------------------------------------------------- */

// export async function fetchCategoryTasks(
//   categoryId: Id,
// ): Promise<TaskOption[]> {
//   validateId(categoryId, 'category ID')

//   const response = await axiosClient.get(
//     ENDPOINTS.categories.tasks(categoryId),
//   )

//   return extractArray(
//     response,
//     ['tasks', 'items', 'content', 'results'],
//     'task',
//   )
//     .filter(isRecord)
//     .map((item) => ({
//       id:
//         asStringOrNumber(
//           item.id ?? item.task_id,
//         ) ?? '',

//       name: String(
//         item.name ?? item.task_name ?? '',
//       ).trim(),
//     }))
//     .filter(
//       (item) =>
//         item.id !== '' &&
//         item.name !== '',
//     )
// }

// /* -------------------------------------------------------------------------- */
// /* GET: configuration detail and revision history                             */
// /* -------------------------------------------------------------------------- */

// export async function fetchServiceConfiguration(
//   categoryId: Id,
//   taskId: Id,
// ): Promise<ServiceConfigurationDetailResponse> {
//   validateId(categoryId, 'category ID')
//   validateId(taskId, 'task ID')

//   const response = await axiosClient.get(
//     ENDPOINTS.serviceConfigurations.detail(
//       categoryId,
//       taskId,
//     ),
//   )

//   return normalizeDetail(response)
// }

// /* -------------------------------------------------------------------------- */
// /* POST: create a new configuration draft                                     */
// /* -------------------------------------------------------------------------- */

// export async function createServiceConfigurationDraft(
//   categoryId: Id,
//   taskId: Id,
//   payload: ServiceConfigurationDraftRequest,
// ): Promise<ServiceConfiguration> {
//   validateId(categoryId, 'category ID')
//   validateId(taskId, 'task ID')

//   if (!payload) {
//     throw new Error(
//       'Service configuration draft data is required.',
//     )
//   }

//   validateExpectedVersion(payload.expectedVersion)

//   const response = await axiosClient.post(
//     ENDPOINTS.serviceConfigurations.createDraft(
//       categoryId,
//       taskId,
//     ),
//     {
//       ...payload,
//       expectedVersion: payload.expectedVersion,
//     },
//   )

//   const detail = normalizeDetail(response)

//   if (!detail.configuration) {
//     throw new Error(
//       'The server did not return the saved configuration.',
//     )
//   }

//   return detail.configuration
// }

// /* -------------------------------------------------------------------------- */
// /* PUT: update an existing draft                                              */
// /* -------------------------------------------------------------------------- */

// export async function updateServiceConfigurationDraft(
//   categoryId: Id,
//   taskId: Id,
//   revisionId: Id,
//   payload: ServiceConfigurationDraftRequest,
// ): Promise<ServiceConfiguration> {
//   validateId(categoryId, 'category ID')
//   validateId(taskId, 'task ID')

//   const databaseRevisionId = validateRevisionId(revisionId)

//   if (!payload) {
//     throw new Error(
//       'Service configuration draft data is required.',
//     )
//   }

//   validateExpectedVersion(payload.expectedVersion)

//   const response = await axiosClient.put(
//     ENDPOINTS.serviceConfigurations.editDraft(
//       categoryId,
//       taskId,
//       databaseRevisionId,
//     ),
//     {
//       ...payload,
//       expectedVersion: payload.expectedVersion,
//     },
//   )

//   const detail = normalizeDetail(response)

//   if (!detail.configuration) {
//     throw new Error(
//       'The server did not return the updated configuration.',
//     )
//   }

//   return detail.configuration
// }

// /* -------------------------------------------------------------------------- */
// /* POST: publish a configuration revision                                    */
// /* -------------------------------------------------------------------------- */

// export async function publishServiceConfiguration(
//   categoryId: Id,
//   taskId: Id,
//   revisionId: Id,
//   payload: PublishServiceConfigurationRequest,
// ): Promise<ServiceConfigurationDetailResponse> {
//   validateId(categoryId, 'category ID')
//   validateId(taskId, 'task ID')

//   const databaseRevisionId = validateRevisionId(revisionId)

//   if (!payload) {
//     throw new Error(
//       'Publish configuration data is required.',
//     )
//   }

//   validateExpectedVersion(payload.expectedVersion)

//   const response = await axiosClient.post(
//     ENDPOINTS.serviceConfigurations.publish(
//       categoryId,
//       taskId,
//       databaseRevisionId,
//     ),
//     {
//       expectedVersion: payload.expectedVersion,
//     },
//   )

//   return normalizeDetail(response)
// }

// /* -------------------------------------------------------------------------- */
// /* POST: deactivate a configuration                                           */
// /* -------------------------------------------------------------------------- */

// export async function deactivateServiceConfiguration(
//   categoryId: Id,
//   taskId: Id,
//   payload: DeactivateServiceConfigurationRequest,
// ): Promise<ServiceConfigurationDetailResponse> {
//   validateId(categoryId, 'category ID')
//   validateId(taskId, 'task ID')

//   if (!payload) {
//     throw new Error(
//       'Deactivate configuration data is required.',
//     )
//   }

//   validateExpectedVersion(payload.expectedVersion)

//   const response = await axiosClient.post(
//     ENDPOINTS.serviceConfigurations.deactivate(
//       categoryId,
//       taskId,
//     ),
//     {
//       expectedVersion: payload.expectedVersion,
//     },
//   )

//   return normalizeDetail(response)
// }

// import axiosClient from '../api/axiosClient'
// import { ENDPOINTS } from '../api/endpoints'

// import type {
//   CategoryOption,
//   ConfigurationFieldPayload,
//   DeactivateServiceConfigurationRequest,
//   PublishServiceConfigurationRequest,
//   ServiceConfiguration,
//   ServiceConfigurationDefinition,
//   ServiceConfigurationDetailResponse,
//   ServiceConfigurationDraftRequest,
//   ServiceConfigurationRevision,
//   TaskOption,
// } from '../types/serviceConfiguration.types'

// type ApiRecord = Record<string, unknown>
// type Id = string | number

// /* -------------------------------------------------------------------------- */
// /* Basic response helpers                                                     */
// /* -------------------------------------------------------------------------- */

// function isRecord(value: unknown): value is ApiRecord {
//   return (
//     value !== null &&
//     typeof value === 'object' &&
//     !Array.isArray(value)
//   )
// }

// function unwrapResponse(response: unknown): unknown {
//   let value = response

//   for (let index = 0; index < 5; index += 1) {
//     if (!isRecord(value)) break

//     if ('data' in value) {
//       value = value.data
//       continue
//     }

//     if (
//       'result' in value &&
//       Object.keys(value).length === 1
//     ) {
//       value = value.result
//       continue
//     }

//     break
//   }

//   return value
// }

// /* -------------------------------------------------------------------------- */
// /* Validation helpers                                                         */
// /* -------------------------------------------------------------------------- */

// function validateId(value: Id, field: string): void {
//   if (
//     (typeof value !== 'string' && typeof value !== 'number') ||
//     String(value).trim() === ''
//   ) {
//     throw new Error(`A valid ${field} is required.`)
//   }

//   if (
//     typeof value === 'number' &&
//     (!Number.isSafeInteger(value) || value <= 0)
//   ) {
//     throw new Error(`A valid ${field} is required.`)
//   }

//   if (
//     typeof value === 'string' &&
//     !/^[1-9]\d*$/.test(value.trim())
//   ) {
//     throw new Error(`A valid ${field} is required.`)
//   }
// }

// function validateRevisionId(value: Id): string {
//   const id = String(value).trim()

//   if (!/^[1-9]\d*$/.test(id)) {
//     throw new Error(
//       'A valid revision database ID is required. Refresh the configuration and try again.',
//     )
//   }

//   const maximum = '9223372036854775807'

//   if (
//     id.length > maximum.length ||
//     (id.length === maximum.length && id > maximum)
//   ) {
//     throw new Error(
//       'The revision database ID is outside the supported range.',
//     )
//   }

//   return id
// }

// function validateExpectedVersion(
//   value: number | undefined,
// ): asserts value is number {
//   if (
//     value === undefined ||
//     !Number.isSafeInteger(value) ||
//     value < 0
//   ) {
//     throw new Error(
//       'A valid backend expectedVersion is required. Refresh the configuration and try again.',
//     )
//   }
// }

// /* -------------------------------------------------------------------------- */
// /* Value conversion helpers                                                   */
// /* -------------------------------------------------------------------------- */

// function asStringOrNumber(
//   value: unknown,
// ): string | number | undefined {
//   if (
//     typeof value === 'string' &&
//     value.trim() !== ''
//   ) {
//     return value
//   }

//   if (
//     typeof value === 'number' &&
//     Number.isFinite(value)
//   ) {
//     return value
//   }

//   return undefined
// }

// function asOptionalString(value: unknown): string | undefined {
//   return typeof value === 'string' ? value : undefined
// }

// function asNullableString(value: unknown): string | null {
//   return typeof value === 'string' ? value : null
// }

// function asOptionalBoolean(value: unknown): boolean | undefined {
//   return typeof value === 'boolean' ? value : undefined
// }

// function asOptionalNumber(value: unknown): number | undefined {
//   if (value === undefined || value === null || value === '') {
//     return undefined
//   }

//   const parsed = Number(value)

//   return Number.isFinite(parsed) ? parsed : undefined
// }

// function asOptionalVersion(value: unknown): number | undefined {
//   const parsed = asOptionalNumber(value)

//   if (
//     parsed === undefined ||
//     !Number.isSafeInteger(parsed) ||
//     parsed < 0
//   ) {
//     return undefined
//   }

//   return parsed
// }

// /* -------------------------------------------------------------------------- */
// /* Configuration field normalization                                         */
// /* -------------------------------------------------------------------------- */

// function normalizeFieldOptions(
//   value: unknown,
// ): ConfigurationFieldPayload['options'] {
//   if (!Array.isArray(value)) {
//     return undefined
//   }

//   return value
//     .map((option): { value: string; label: string } | null => {
//       if (typeof option === 'string') {
//         const normalized = option.trim()

//         if (!normalized) return null

//         return {
//           value: normalized,
//           label: normalized,
//         }
//       }

//       if (!isRecord(option)) return null

//       const optionValue = String(option.value ?? '').trim()
//       const optionLabel = String(
//         option.label ?? option.value ?? '',
//       ).trim()

//       if (!optionValue) return null

//       return {
//         value: optionValue,
//         label: optionLabel || optionValue,
//       }
//     })
//     .filter(
//       (
//         option,
//       ): option is { value: string; label: string } =>
//         option !== null,
//     )
// }

// function normalizeConfigurationField(
//   value: unknown,
// ): ConfigurationFieldPayload | null {
//   if (!isRecord(value)) return null

//   const id = String(value.id ?? '').trim()
//   const label = String(value.label ?? '').trim()
//   const type = String(value.type ?? '').trim()

//   if (!id || !label || !type) return null

//   const field: ConfigurationFieldPayload = {
//     id,
//     label,
//     type: type as ConfigurationFieldPayload['type'],
//     required: value.required === true,
//   }

//   const options = normalizeFieldOptions(value.options)

//   if (options !== undefined) {
//     field.options = options
//   }

//   const description = asOptionalString(value.description)
//   const placeholder = asOptionalString(value.placeholder)
//   const displayOrder = asOptionalNumber(value.displayOrder)
//   const maxLength = asOptionalNumber(value.maxLength)
//   const minimum = asOptionalNumber(value.minimum)
//   const maximum = asOptionalNumber(value.maximum)
//   const step = asOptionalNumber(value.step)

//   if (description !== undefined) field.description = description
//   if (placeholder !== undefined) field.placeholder = placeholder
//   if (displayOrder !== undefined) field.displayOrder = displayOrder
//   if (maxLength !== undefined) field.maxLength = maxLength
//   if (minimum !== undefined) field.minimum = minimum
//   if (maximum !== undefined) field.maximum = maximum
//   if (step !== undefined) field.step = step

//   if ('defaultValue' in value) {
//     field.defaultValue = value.defaultValue
//   }

//   return field
// }

// /* -------------------------------------------------------------------------- */
// /* Definition normalization                                                   */
// /* -------------------------------------------------------------------------- */

// function parseDefinition(
//   value: unknown,
// ): ServiceConfigurationDefinition | undefined {
//   let raw = value

//   if (typeof raw === 'string') {
//     try {
//       raw = JSON.parse(raw) as unknown
//     } catch {
//       return undefined
//     }
//   }

//   if (!isRecord(raw)) return undefined

//   const fields = Array.isArray(raw.fields)
//     ? raw.fields
//         .map(normalizeConfigurationField)
//         .filter(
//           (
//             field,
//           ): field is ConfigurationFieldPayload =>
//             field !== null,
//         )
//     : []

//   return {
//     ...raw,
//     currency:
//       typeof raw.currency === 'string' && raw.currency.trim()
//         ? raw.currency
//         : 'INR',
//     fields,
//   } as ServiceConfigurationDefinition
// }

// /* -------------------------------------------------------------------------- */
// /* Configuration normalization                                                */
// /* -------------------------------------------------------------------------- */

// function normalizeConfiguration(
//   value: unknown,
// ): ServiceConfiguration | null {
//   if (!isRecord(value)) return null

//   const rawVersion =
//     value.lock_version ??
//     value.lockVersion ??
//     value.expectedVersion ??
//     value.expected_version ??
//     value.version

//   const version = asOptionalVersion(rawVersion)

//   const publishedRevisionId = asStringOrNumber(
//     value.publishedRevisionId ??
//       value.published_revision_id,
//   )

//   /*
//    * IMPORTANT:
//    * Some backend responses return state/status instead of active.
//    * Recognize ACTIVE from either source.
//    */
//   const rawState = value.state ?? value.status

//   const rawActive =
//     value.active ??
//     value.isActive ??
//     value.is_active

//   const normalizedState =
//     typeof rawState === 'string'
//       ? rawState.trim().toUpperCase()
//       : ''

//   const active =
//     rawActive === true ||
//     normalizedState === 'ACTIVE'

//   let state: string

//   if (normalizedState !== '') {
//     state = normalizedState
//   } else if (active) {
//     state = 'ACTIVE'
//   } else if (publishedRevisionId !== undefined) {
//     state = 'INACTIVE'
//   } else {
//     state = 'DRAFT'
//   }

//   const rawRevision = value.revision

//   const revision =
//     typeof rawRevision === 'string' ||
//     typeof rawRevision === 'number'
//       ? rawRevision
//       : undefined

//   const rawPricingModel =
//     value.pricingModel ?? value.pricing_model

//   return {
//     id: asStringOrNumber(value.id),

//     categoryId: asStringOrNumber(
//       value.categoryId ?? value.category_id,
//     ),

//     taskId: asStringOrNumber(
//       value.taskId ?? value.task_id,
//     ),

//     categoryName: asOptionalString(
//       value.categoryName ?? value.category_name,
//     ),

//     taskName: asOptionalString(
//       value.taskName ?? value.task_name,
//     ),

//     revision,

//     schemaVersion: asOptionalNumber(
//       value.schemaVersion ?? value.schema_version,
//     ),

//     expectedVersion: version,
//     version,
//     lock_version: version,
//     configVersion: version,

//     publishedRevisionId: publishedRevisionId ?? null,

//     state,
//     active,

//     pricingModel:
//       typeof rawPricingModel === 'string'
//         ? (rawPricingModel as ServiceConfiguration['pricingModel'])
//         : undefined,

//     definition: parseDefinition(value.definition),

//     supportsInstant: asOptionalBoolean(
//       value.supportsInstant ?? value.supports_instant,
//     ),

//     supportsScheduled: asOptionalBoolean(
//       value.supportsScheduled ?? value.supports_scheduled,
//     ),

//     effectiveFrom: asNullableString(
//       value.effectiveFrom ?? value.effective_from,
//     ),

//     effectiveUntil: asNullableString(
//       value.effectiveUntil ?? value.effective_until,
//     ),
//   }
// }

// /* -------------------------------------------------------------------------- */
// /* Revision normalization                                                     */
// /* -------------------------------------------------------------------------- */

// function normalizeRevision(
//   value: unknown,
// ): ServiceConfigurationRevision | null {
//   if (!isRecord(value)) return null

//   const rawRevision = value.revision

//   const revision =
//     typeof rawRevision === 'string' ||
//     typeof rawRevision === 'number'
//       ? rawRevision
//       : undefined

//   const rawPricingModel =
//     value.pricingModel ?? value.pricing_model

//   const rawState = value.state ?? value.status

//   const rawRevisionId =
//     value.id ??
//     value.revisionId ??
//     value.revision_id

//   const normalized: ServiceConfigurationRevision = {
//     ...value,

//     id: asStringOrNumber(rawRevisionId),

//     revision,

//     state:
//       typeof rawState === 'string'
//         ? rawState
//         : '',

//     status:
//       typeof rawState === 'string'
//         ? rawState
//         : undefined,

//     pricingModel:
//       typeof rawPricingModel === 'string'
//         ? (rawPricingModel as ServiceConfigurationRevision['pricingModel'])
//         : undefined,

//     definition: parseDefinition(value.definition),

//     supportsInstant: asOptionalBoolean(
//       value.supportsInstant ?? value.supports_instant,
//     ),

//     supportsScheduled: asOptionalBoolean(
//       value.supportsScheduled ?? value.supports_scheduled,
//     ),

//     createdAt: asOptionalString(
//       value.createdAt ?? value.created_at,
//     ),

//     updatedAt: asOptionalString(
//       value.updatedAt ?? value.updated_at,
//     ),

//     publishedAt: asOptionalString(
//       value.publishedAt ?? value.published_at,
//     ),

//     effectiveFrom: asNullableString(
//       value.effectiveFrom ?? value.effective_from,
//     ),

//     effectiveUntil: asNullableString(
//       value.effectiveUntil ?? value.effective_until,
//     ),
//   }

//   return normalized
// }

// /* -------------------------------------------------------------------------- */
// /* Collection normalization                                                   */
// /* -------------------------------------------------------------------------- */

// function extractArray(
//   value: unknown,
//   keys: string[],
//   label: string,
// ): unknown[] {
//   const result = unwrapResponse(value)

//   if (Array.isArray(result)) {
//     return result
//   }

//   if (isRecord(result)) {
//     for (const key of keys) {
//       if (Array.isArray(result[key])) {
//         return result[key] as unknown[]
//       }
//     }
//   }

//   throw new Error(
//     `The server returned an invalid ${label} response.`,
//   )
// }

// /* -------------------------------------------------------------------------- */
// /* Revision ordering                                                          */
// /* -------------------------------------------------------------------------- */

// function getSequentialRevision(
//   revision: ServiceConfigurationRevision,
// ): number {
//   const value = Number(revision.revision ?? 0)

//   return Number.isFinite(value) ? value : 0
// }

// function sortRevisions(
//   revisions: ServiceConfigurationRevision[],
// ): ServiceConfigurationRevision[] {
//   return [...revisions].sort(
//     (a, b) =>
//       getSequentialRevision(b) -
//       getSequentialRevision(a),
//   )
// }

// /* -------------------------------------------------------------------------- */
// /* Detail response normalization                                              */
// /* -------------------------------------------------------------------------- */

// function normalizeDetail(
//   value: unknown,
// ): ServiceConfigurationDetailResponse {
//   const result = unwrapResponse(value)

//   if (!isRecord(result)) {
//     throw new Error(
//       'Invalid service configuration detail response.',
//     )
//   }

//   const configurationValue =
//     'configuration' in result
//       ? result.configuration
//       : result

//   const configuration = normalizeConfiguration(
//     configurationValue,
//   )

//   const revisions = Array.isArray(result.revisions)
//     ? result.revisions
//         .map(normalizeRevision)
//         .filter(
//           (
//             item,
//           ): item is ServiceConfigurationRevision =>
//             item !== null,
//         )
//     : []

//   return {
//     configuration,
//     revisions: sortRevisions(revisions),
//   }
// }

// /* -------------------------------------------------------------------------- */
// /* List row normalization                                                     */
// /* -------------------------------------------------------------------------- */

// function normalizeConfigurationListRow(
//   value: unknown,
// ): ServiceConfiguration | null {
//   if (!isRecord(value)) return null

//   return normalizeConfiguration(value)
// }

// /* -------------------------------------------------------------------------- */
// /* GET: all service configurations                                            */
// /* -------------------------------------------------------------------------- */

// export async function fetchServiceConfigurations(): Promise<
//   ServiceConfiguration[]
// > {
//   const all: ServiceConfiguration[] = []

//   for (let page = 0; page < 10000; page += 1) {
//     const response = await axiosClient.get(
//       ENDPOINTS.serviceConfigurations.list,
//       {
//         params: {
//           page,
//           size: 100,
//           sort: 'id,asc',
//         },
//       },
//     )

//     const result = unwrapResponse(response)

//     if (!isRecord(result) || !Array.isArray(result.content)) {
//       throw new Error(
//         'The server returned an invalid service configuration page.',
//       )
//     }

//     const rows = result.content
//       .map(normalizeConfigurationListRow)
//       .filter(
//         (
//           item,
//         ): item is ServiceConfiguration =>
//           item !== null,
//       )

//     all.push(...rows)

//     const pageCount = Number(
//       result.totalPages ?? result.total_pages ?? 1,
//     )

//     if (
//       !Number.isSafeInteger(pageCount) ||
//       pageCount < 0
//     ) {
//       throw new Error(
//         'The server returned an invalid pagination count.',
//       )
//     }

//     const hasNextPage = page + 1 < Math.max(1, pageCount)

//     if (!hasNextPage) {
//       return all
//     }
//   }

//   throw new Error(
//     'The service configuration list returned an invalid pagination count.',
//   )
// }

// /* -------------------------------------------------------------------------- */
// /* GET: configuration categories                                              */
// /* -------------------------------------------------------------------------- */

// export async function fetchConfigurationCategories(): Promise<
//   CategoryOption[]
// > {
//   const response = await axiosClient.get(
//     ENDPOINTS.categories.list,
//   )

//   return extractArray(
//     response,
//     ['categories', 'items', 'content', 'results'],
//     'category',
//   )
//     .filter(isRecord)
//     .map((item) => ({
//       id:
//         asStringOrNumber(
//           item.id ?? item.category_id,
//         ) ?? '',

//       name: String(
//         item.name ?? item.category_name ?? '',
//       ).trim(),
//     }))
//     .filter(
//       (item) =>
//         item.id !== '' &&
//         item.name !== '',
//     )
// }

// /* -------------------------------------------------------------------------- */
// /* GET: tasks for a category                                                  */
// /* -------------------------------------------------------------------------- */

// export async function fetchCategoryTasks(
//   categoryId: Id,
// ): Promise<TaskOption[]> {
//   validateId(categoryId, 'category ID')

//   const response = await axiosClient.get(
//     ENDPOINTS.categories.tasks(categoryId),
//   )

//   return extractArray(
//     response,
//     ['tasks', 'items', 'content', 'results'],
//     'task',
//   )
//     .filter(isRecord)
//     .map((item) => ({
//       id:
//         asStringOrNumber(
//           item.id ?? item.task_id,
//         ) ?? '',

//       name: String(
//         item.name ?? item.task_name ?? '',
//       ).trim(),
//     }))
//     .filter(
//       (item) =>
//         item.id !== '' &&
//         item.name !== '',
//     )
// }

// /* -------------------------------------------------------------------------- */
// /* GET: configuration detail and revision history                             */
// /* -------------------------------------------------------------------------- */

// export async function fetchServiceConfiguration(
//   categoryId: Id,
//   taskId: Id,
// ): Promise<ServiceConfigurationDetailResponse> {
//   validateId(categoryId, 'category ID')
//   validateId(taskId, 'task ID')

//   const response = await axiosClient.get(
//     ENDPOINTS.serviceConfigurations.detail(
//       categoryId,
//       taskId,
//     ),
//   )

//   return normalizeDetail(response)
// }

// /* -------------------------------------------------------------------------- */
// /* POST: create a new configuration draft                                     */
// /* -------------------------------------------------------------------------- */

// export async function createServiceConfigurationDraft(
//   categoryId: Id,
//   taskId: Id,
//   payload: ServiceConfigurationDraftRequest,
// ): Promise<ServiceConfiguration> {
//   validateId(categoryId, 'category ID')
//   validateId(taskId, 'task ID')

//   if (!payload) {
//     throw new Error(
//       'Service configuration draft data is required.',
//     )
//   }

//   validateExpectedVersion(payload.expectedVersion)

//   const response = await axiosClient.post(
//     ENDPOINTS.serviceConfigurations.createDraft(
//       categoryId,
//       taskId,
//     ),
//     {
//       ...payload,
//       expectedVersion: payload.expectedVersion,
//     },
//   )

//   const detail = normalizeDetail(response)

//   if (!detail.configuration) {
//     throw new Error(
//       'The server did not return the saved configuration.',
//     )
//   }

//   return detail.configuration
// }

// /* -------------------------------------------------------------------------- */
// /* PUT: update an existing draft                                              */
// /* -------------------------------------------------------------------------- */

// export async function updateServiceConfigurationDraft(
//   categoryId: Id,
//   taskId: Id,
//   revisionId: Id,
//   payload: ServiceConfigurationDraftRequest,
// ): Promise<ServiceConfiguration> {
//   validateId(categoryId, 'category ID')
//   validateId(taskId, 'task ID')

//   const databaseRevisionId = validateRevisionId(revisionId)

//   if (!payload) {
//     throw new Error(
//       'Service configuration draft data is required.',
//     )
//   }

//   validateExpectedVersion(payload.expectedVersion)

//   const response = await axiosClient.put(
//     ENDPOINTS.serviceConfigurations.editDraft(
//       categoryId,
//       taskId,
//       databaseRevisionId,
//     ),
//     {
//       ...payload,
//       expectedVersion: payload.expectedVersion,
//     },
//   )

//   const detail = normalizeDetail(response)

//   if (!detail.configuration) {
//     throw new Error(
//       'The server did not return the updated configuration.',
//     )
//   }

//   return detail.configuration
// }

// /* -------------------------------------------------------------------------- */
// /* POST: publish a configuration revision                                    */
// /* -------------------------------------------------------------------------- */

// export async function publishServiceConfiguration(
//   categoryId: Id,
//   taskId: Id,
//   revisionId: Id,
//   payload: PublishServiceConfigurationRequest,
// ): Promise<ServiceConfigurationDetailResponse> {
//   validateId(categoryId, 'category ID')
//   validateId(taskId, 'task ID')

//   const databaseRevisionId = validateRevisionId(revisionId)

//   if (!payload) {
//     throw new Error(
//       'Publish configuration data is required.',
//     )
//   }

//   validateExpectedVersion(payload.expectedVersion)

//   const response = await axiosClient.post(
//     ENDPOINTS.serviceConfigurations.publish(
//       categoryId,
//       taskId,
//       databaseRevisionId,
//     ),
//     {
//       expectedVersion: payload.expectedVersion,
//     },
//   )

//   return normalizeDetail(response)
// }

// /* -------------------------------------------------------------------------- */
// /* POST: deactivate a configuration                                           */
// /* -------------------------------------------------------------------------- */

// export async function deactivateServiceConfiguration(
//   categoryId: Id,
//   taskId: Id,
//   payload: DeactivateServiceConfigurationRequest,
// ): Promise<ServiceConfigurationDetailResponse> {
//   validateId(categoryId, 'category ID')
//   validateId(taskId, 'task ID')

//   if (!payload) {
//     throw new Error(
//       'Deactivate configuration data is required.',
//     )
//   }

//   validateExpectedVersion(payload.expectedVersion)

//   const response = await axiosClient.post(
//     ENDPOINTS.serviceConfigurations.deactivate(
//       categoryId,
//       taskId,
//     ),
//     {
//       expectedVersion: payload.expectedVersion,
//     },
//   )

//   return normalizeDetail(response)
// }

import axiosClient from '../api/axiosClient'
import { ENDPOINTS } from '../api/endpoints'

import type {
  CategoryOption,
  ConfigurationFieldPayload,
  DeactivateServiceConfigurationRequest,
  PublishServiceConfigurationRequest,
  ServiceConfiguration,
  ServiceConfigurationDefinition,
  ServiceConfigurationDetailResponse,
  ServiceConfigurationDraftRequest,
  ServiceConfigurationRevision,
  TaskOption,
} from '../types/serviceConfiguration.types'

type ApiRecord = Record<string, unknown>
type Id = string | number

/* -------------------------------------------------------------------------- */
/* Basic response helpers                                                     */
/* -------------------------------------------------------------------------- */

function isRecord(value: unknown): value is ApiRecord {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function unwrapResponse(response: unknown): unknown {
  let value = response

  for (let index = 0; index < 5; index += 1) {
    if (!isRecord(value)) break

    if ('data' in value) {
      value = value.data
      continue
    }

    if ('result' in value && Object.keys(value).length === 1) {
      value = value.result
      continue
    }

    break
  }

  return value
}

/* -------------------------------------------------------------------------- */
/* Validation helpers                                                         */
/* -------------------------------------------------------------------------- */

function validateId(value: Id, field: string): void {
  if ((typeof value !== 'string' && typeof value !== 'number') || String(value).trim() === '') {
    throw new Error(`A valid ${field} is required.`)
  }

  if (typeof value === 'number' && (!Number.isSafeInteger(value) || value <= 0)) {
    throw new Error(`A valid ${field} is required.`)
  }

  if (typeof value === 'string' && !/^[1-9]\d*$/.test(value.trim())) {
    throw new Error(`A valid ${field} is required.`)
  }
}

function validateRevisionId(value: Id): string {
  const id = String(value).trim()

  if (!/^[1-9]\d*$/.test(id)) {
    throw new Error(
      'A valid revision database ID is required. Refresh the configuration and try again.',
    )
  }

  const maximum = '9223372036854775807'

  if (id.length > maximum.length || (id.length === maximum.length && id > maximum)) {
    throw new Error('The revision database ID is outside the supported range.')
  }

  return id
}

function validateExpectedVersion(value: number | undefined): asserts value is number {
  if (value === undefined || !Number.isSafeInteger(value) || value < 0) {
    throw new Error(
      'A valid backend expectedVersion is required. Refresh the configuration and try again.',
    )
  }
}

/* -------------------------------------------------------------------------- */
/* Value conversion helpers                                                   */
/* -------------------------------------------------------------------------- */

function asStringOrNumber(value: unknown): string | number | undefined {
  if (typeof value === 'string' && value.trim() !== '') {
    return value
  }

  if (typeof value === 'number' && Number.isFinite(value)) {
    return value
  }

  return undefined
}

function asOptionalString(value: unknown): string | undefined {
  return typeof value === 'string' ? value : undefined
}

function asNullableString(value: unknown): string | null {
  return typeof value === 'string' ? value : null
}

function asOptionalBoolean(value: unknown): boolean | undefined {
  return typeof value === 'boolean' ? value : undefined
}

function asOptionalNumber(value: unknown): number | undefined {
  if (value === undefined || value === null || value === '') {
    return undefined
  }

  const parsed = Number(value)

  return Number.isFinite(parsed) ? parsed : undefined
}

function asOptionalVersion(value: unknown): number | undefined {
  const parsed = asOptionalNumber(value)

  if (parsed === undefined || !Number.isSafeInteger(parsed) || parsed < 0) {
    return undefined
  }

  return parsed
}

/* -------------------------------------------------------------------------- */
/* Configuration field normalization                                         */
/* -------------------------------------------------------------------------- */

function normalizeFieldOptions(value: unknown): ConfigurationFieldPayload['options'] {
  if (!Array.isArray(value)) {
    return undefined
  }

  return value
    .map((option): { value: string; label: string } | null => {
      if (typeof option === 'string') {
        const normalized = option.trim()

        if (!normalized) return null

        return {
          value: normalized,
          label: normalized,
        }
      }

      if (!isRecord(option)) return null

      const optionValue = String(option.value ?? '').trim()
      const optionLabel = String(option.label ?? option.value ?? '').trim()

      if (!optionValue) return null

      return {
        value: optionValue,
        label: optionLabel || optionValue,
      }
    })
    .filter((option): option is { value: string; label: string } => option !== null)
}

function normalizeConfigurationField(value: unknown): ConfigurationFieldPayload | null {
  if (!isRecord(value)) return null

  const id = String(value.id ?? '').trim()
  const label = String(value.label ?? '').trim()
  const type = String(value.type ?? '').trim()

  if (!id || !label || !type) return null

  const field: ConfigurationFieldPayload = {
    id,
    label,
    type: type as ConfigurationFieldPayload['type'],
    required: value.required === true,
  }

  const options = normalizeFieldOptions(value.options)

  if (options !== undefined) {
    field.options = options
  }

  const description = asOptionalString(value.description)
  const placeholder = asOptionalString(value.placeholder)
  const displayOrder = asOptionalNumber(value.displayOrder)
  const maxLength = asOptionalNumber(value.maxLength)
  const minimum = asOptionalNumber(value.minimum)
  const maximum = asOptionalNumber(value.maximum)
  const step = asOptionalNumber(value.step)

  if (description !== undefined) field.description = description
  if (placeholder !== undefined) field.placeholder = placeholder
  if (displayOrder !== undefined) field.displayOrder = displayOrder
  if (maxLength !== undefined) field.maxLength = maxLength
  if (minimum !== undefined) field.minimum = minimum
  if (maximum !== undefined) field.maximum = maximum
  if (step !== undefined) field.step = step

  if ('defaultValue' in value) {
    field.defaultValue = value.defaultValue
  }

  return field
}

/* -------------------------------------------------------------------------- */
/* Definition normalization                                                   */
/* -------------------------------------------------------------------------- */

function parseDefinition(value: unknown): ServiceConfigurationDefinition | undefined {
  let raw = value

  if (typeof raw === 'string') {
    try {
      raw = JSON.parse(raw) as unknown
    } catch {
      return undefined
    }
  }

  if (!isRecord(raw)) return undefined

  const fields = Array.isArray(raw.fields)
    ? raw.fields
        .map(normalizeConfigurationField)
        .filter((field): field is ConfigurationFieldPayload => field !== null)
    : []

  return {
    ...raw,
    currency: typeof raw.currency === 'string' && raw.currency.trim() ? raw.currency : 'INR',
    fields,
  } as ServiceConfigurationDefinition
}

/* -------------------------------------------------------------------------- */
/* Configuration normalization                                                */
/* -------------------------------------------------------------------------- */

function normalizeConfiguration(value: unknown): ServiceConfiguration | null {
  if (!isRecord(value)) return null

  const rawVersion =
    value.lock_version ??
    value.lockVersion ??
    value.expectedVersion ??
    value.expected_version ??
    value.version

  const version = asOptionalVersion(rawVersion)

  const publishedRevisionId = asStringOrNumber(
    value.publishedRevisionId ?? value.published_revision_id,
  )

  const rawState = value.state ?? value.status

  const rawActive = value.active ?? value.isActive ?? value.is_active

  const normalizedState = typeof rawState === 'string' ? rawState.trim().toUpperCase() : ''

  const active = rawActive === true || normalizedState === 'ACTIVE'

  let state: string

  if (normalizedState !== '') {
    state = normalizedState
  } else if (active) {
    state = 'ACTIVE'
  } else if (publishedRevisionId !== undefined) {
    state = 'INACTIVE'
  } else {
    state = 'DRAFT'
  }

  const rawRevision = value.revision

  const revision =
    typeof rawRevision === 'string' || typeof rawRevision === 'number' ? rawRevision : undefined

  const rawPricingModel = value.pricingModel ?? value.pricing_model

  return {
    id: asStringOrNumber(value.id),

    categoryId: asStringOrNumber(value.categoryId ?? value.category_id),

    taskId: asStringOrNumber(value.taskId ?? value.task_id),

    categoryName: asOptionalString(value.categoryName ?? value.category_name),

    taskName: asOptionalString(value.taskName ?? value.task_name),

    revision,

    schemaVersion: asOptionalNumber(value.schemaVersion ?? value.schema_version),

    expectedVersion: version,
    version,
    lock_version: version,
    configVersion: version,

    publishedRevisionId: publishedRevisionId ?? null,

    state,
    active,

    pricingModel:
      typeof rawPricingModel === 'string'
        ? (rawPricingModel as ServiceConfiguration['pricingModel'])
        : undefined,

    definition: parseDefinition(value.definition),

    supportsInstant: asOptionalBoolean(value.supportsInstant ?? value.supports_instant),

    supportsScheduled: asOptionalBoolean(value.supportsScheduled ?? value.supports_scheduled),

    effectiveFrom: asNullableString(value.effectiveFrom ?? value.effective_from),

    effectiveUntil: asNullableString(value.effectiveUntil ?? value.effective_until),
  }
}

/* -------------------------------------------------------------------------- */
/* Revision normalization                                                     */
/* -------------------------------------------------------------------------- */

function normalizeRevision(value: unknown): ServiceConfigurationRevision | null {
  if (!isRecord(value)) return null

  const rawRevision = value.revision

  const revision =
    typeof rawRevision === 'string' || typeof rawRevision === 'number' ? rawRevision : undefined

  const rawPricingModel = value.pricingModel ?? value.pricing_model

  const rawState = value.state ?? value.status

  const rawRevisionId = value.id ?? value.revisionId ?? value.revision_id

  const normalized: ServiceConfigurationRevision = {
    ...value,

    id: asStringOrNumber(rawRevisionId),

    revision,

    state: typeof rawState === 'string' ? rawState : '',

    status: typeof rawState === 'string' ? rawState : undefined,

    pricingModel:
      typeof rawPricingModel === 'string'
        ? (rawPricingModel as ServiceConfigurationRevision['pricingModel'])
        : undefined,

    definition: parseDefinition(value.definition),

    supportsInstant: asOptionalBoolean(value.supportsInstant ?? value.supports_instant),

    supportsScheduled: asOptionalBoolean(value.supportsScheduled ?? value.supports_scheduled),

    createdAt: asOptionalString(value.createdAt ?? value.created_at),

    updatedAt: asOptionalString(value.updatedAt ?? value.updated_at),

    publishedAt: asOptionalString(value.publishedAt ?? value.published_at),

    effectiveFrom: asNullableString(value.effectiveFrom ?? value.effective_from),

    effectiveUntil: asNullableString(value.effectiveUntil ?? value.effective_until),
  }

  return normalized
}

/* -------------------------------------------------------------------------- */
/* Collection normalization                                                   */
/* -------------------------------------------------------------------------- */

function extractArray(value: unknown, keys: string[], label: string): unknown[] {
  const result = unwrapResponse(value)

  if (Array.isArray(result)) {
    return result
  }

  if (isRecord(result)) {
    for (const key of keys) {
      if (Array.isArray(result[key])) {
        return result[key] as unknown[]
      }
    }
  }

  throw new Error(`The server returned an invalid ${label} response.`)
}

/* -------------------------------------------------------------------------- */
/* Revision ordering                                                          */
/* -------------------------------------------------------------------------- */

function getSequentialRevision(revision: ServiceConfigurationRevision): number {
  const value = Number(revision.revision ?? 0)

  return Number.isFinite(value) ? value : 0
}

function sortRevisions(revisions: ServiceConfigurationRevision[]): ServiceConfigurationRevision[] {
  return [...revisions].sort((a, b) => getSequentialRevision(b) - getSequentialRevision(a))
}

/* -------------------------------------------------------------------------- */
/* Detail response normalization                                              */
/* -------------------------------------------------------------------------- */

function normalizeDetail(value: unknown): ServiceConfigurationDetailResponse {
  const result = unwrapResponse(value)

  if (!isRecord(result)) {
    throw new Error('Invalid service configuration detail response.')
  }

  const configurationValue = 'configuration' in result ? result.configuration : result

  const configuration = normalizeConfiguration(configurationValue)

  const revisions = Array.isArray(result.revisions)
    ? result.revisions
        .map(normalizeRevision)
        .filter((item): item is ServiceConfigurationRevision => item !== null)
    : []

  return {
    configuration,
    revisions: sortRevisions(revisions),
  }
}

/* -------------------------------------------------------------------------- */
/* List row normalization                                                     */
/* -------------------------------------------------------------------------- */

function normalizeConfigurationListRow(value: unknown): ServiceConfiguration | null {
  if (!isRecord(value)) return null

  return normalizeConfiguration(value)
}

/* -------------------------------------------------------------------------- */
/* GET: all service configurations                                            */
/* -------------------------------------------------------------------------- */

export async function fetchServiceConfigurations(): Promise<ServiceConfiguration[]> {
  const all: ServiceConfiguration[] = []

  for (let page = 0; page < 10000; page += 1) {
    const response = await axiosClient.get(ENDPOINTS.serviceConfigurations.list, {
      params: {
        page,
        size: 100,
        sort: 'id,asc',
      },
    })

    const result = unwrapResponse(response)

    if (!isRecord(result) || !Array.isArray(result.content)) {
      throw new Error('The server returned an invalid service configuration page.')
    }

    const rows = result.content
      .map(normalizeConfigurationListRow)
      .filter((item): item is ServiceConfiguration => item !== null)

    all.push(...rows)

    const pageCount = Number(result.totalPages ?? result.total_pages ?? 1)

    if (!Number.isSafeInteger(pageCount) || pageCount < 0) {
      throw new Error('The server returned an invalid pagination count.')
    }

    const hasNextPage = page + 1 < Math.max(1, pageCount)

    if (!hasNextPage) {
      return all
    }
  }

  throw new Error('The service configuration list returned an invalid pagination count.')
}

/* -------------------------------------------------------------------------- */
/* GET: configuration categories                                              */
/* -------------------------------------------------------------------------- */

export async function fetchConfigurationCategories(): Promise<CategoryOption[]> {
  const response = await axiosClient.get(ENDPOINTS.categories.list)

  return extractArray(response, ['categories', 'items', 'content', 'results'], 'category')
    .filter(isRecord)
    .map((item) => ({
      id: asStringOrNumber(item.id ?? item.category_id) ?? '',

      name: String(item.name ?? item.category_name ?? '').trim(),
    }))
    .filter((item) => item.id !== '' && item.name !== '')
}

/* -------------------------------------------------------------------------- */
/* GET: tasks for a category                                                  */
/* -------------------------------------------------------------------------- */

export async function fetchCategoryTasks(categoryId: Id): Promise<TaskOption[]> {
  validateId(categoryId, 'category ID')

  const response = await axiosClient.get(ENDPOINTS.categories.tasks(categoryId))

  return extractArray(response, ['tasks', 'items', 'content', 'results'], 'task')
    .filter(isRecord)
    .map((item) => ({
      id: asStringOrNumber(item.id ?? item.task_id) ?? '',

      name: String(item.name ?? item.task_name ?? '').trim(),
    }))
    .filter((item) => item.id !== '' && item.name !== '')
}

/* -------------------------------------------------------------------------- */
/* GET: configuration detail and revision history                             */
/* -------------------------------------------------------------------------- */

export async function fetchServiceConfiguration(
  categoryId: Id,
  taskId: Id,
): Promise<ServiceConfigurationDetailResponse> {
  validateId(categoryId, 'category ID')
  validateId(taskId, 'task ID')

  const response = await axiosClient.get(ENDPOINTS.serviceConfigurations.detail(categoryId, taskId))

  return normalizeDetail(response)
}

/* -------------------------------------------------------------------------- */
/* POST: create a new configuration draft                                     */
/* -------------------------------------------------------------------------- */

export async function createServiceConfigurationDraft(
  categoryId: Id,
  taskId: Id,
  payload: ServiceConfigurationDraftRequest,
): Promise<ServiceConfiguration> {
  validateId(categoryId, 'category ID')
  validateId(taskId, 'task ID')

  if (!payload) {
    throw new Error('Service configuration draft data is required.')
  }

  validateExpectedVersion(payload.expectedVersion)

  const response = await axiosClient.post(
    ENDPOINTS.serviceConfigurations.createDraft(categoryId, taskId),
    {
      ...payload,
      expectedVersion: payload.expectedVersion,
    },
  )

  const detail = normalizeDetail(response)

  if (!detail.configuration) {
    throw new Error('The server did not return the saved configuration.')
  }

  return detail.configuration
}

/* -------------------------------------------------------------------------- */
/* PUT: update an existing draft                                              */
/* -------------------------------------------------------------------------- */

export async function updateServiceConfigurationDraft(
  categoryId: Id,
  taskId: Id,
  revisionId: Id,
  payload: ServiceConfigurationDraftRequest,
): Promise<ServiceConfiguration> {
  validateId(categoryId, 'category ID')
  validateId(taskId, 'task ID')

  const databaseRevisionId = validateRevisionId(revisionId)

  if (!payload) {
    throw new Error('Service configuration draft data is required.')
  }

  validateExpectedVersion(payload.expectedVersion)

  const response = await axiosClient.put(
    ENDPOINTS.serviceConfigurations.editDraft(categoryId, taskId, databaseRevisionId),
    {
      ...payload,
      expectedVersion: payload.expectedVersion,
    },
  )

  const detail = normalizeDetail(response)

  if (!detail.configuration) {
    throw new Error('The server did not return the updated configuration.')
  }

  return detail.configuration
}

/* -------------------------------------------------------------------------- */
/* POST: publish a configuration revision                                    */
/* -------------------------------------------------------------------------- */

export async function publishServiceConfiguration(
  categoryId: Id,
  taskId: Id,
  revisionId: Id,
  payload: PublishServiceConfigurationRequest,
): Promise<ServiceConfigurationDetailResponse> {
  validateId(categoryId, 'category ID')
  validateId(taskId, 'task ID')

  const databaseRevisionId = validateRevisionId(revisionId)

  if (!payload) {
    throw new Error('Publish configuration data is required.')
  }

  validateExpectedVersion(payload.expectedVersion)

  const response = await axiosClient.post(
    ENDPOINTS.serviceConfigurations.publish(categoryId, taskId, databaseRevisionId),
    {
      expectedVersion: payload.expectedVersion,
    },
  )

  return normalizeDetail(response)
}

/* -------------------------------------------------------------------------- */
/* POST: deactivate a configuration                                           */
/* -------------------------------------------------------------------------- */

export async function deactivateServiceConfiguration(
  categoryId: Id,
  taskId: Id,
  payload: DeactivateServiceConfigurationRequest,
): Promise<ServiceConfigurationDetailResponse> {
  validateId(categoryId, 'category ID')
  validateId(taskId, 'task ID')

  if (!payload) {
    throw new Error('Deactivate configuration data is required.')
  }

  validateExpectedVersion(payload.expectedVersion)

  const response = await axiosClient.post(
    ENDPOINTS.serviceConfigurations.deactivate(categoryId, taskId),
    {
      expectedVersion: payload.expectedVersion,
    },
  )

  return normalizeDetail(response)
}
