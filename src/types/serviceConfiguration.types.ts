// export type PricingModel = 'HOURLY' | 'FIXED' | 'QUANTITY' | 'PACKAGE'

// export type ServiceConfigurationState = 'DRAFT' | 'PUBLISHED' | 'ACTIVE' | 'INACTIVE' | string

// export type ConfigurationFieldType =
//   'TEXT' | 'TEXTAREA' | 'NUMBER' | 'SELECT' | 'MULTI_SELECT' | 'BOOLEAN'

// export interface ConfigurationField {
//   id: string
//   label: string
//   type: ConfigurationFieldType
//   required: boolean
//   options?: string[]
// }

// export interface HourlyDuration {
//   minimum: number
//   maximum: number
//   step: number
//   defaultValue: number
//   unitLabel: string
// }

// export interface ServiceConfigurationPackage {
//   id: string
//   name: string
//   active: boolean
//   priceMinor: number
//   description?: string
//   displayOrder?: number
//   estimatedDurationMinutes?: number
//   inclusions?: string[]
// }

// export interface ServiceConfigurationDefinition {
//   currency: string
//   fields: ConfigurationField[]

//   // HOURLY pricing
//   duration?: HourlyDuration

//   // FIXED pricing
//   priceMinor?: number

//   // QUANTITY pricing
//   // Keep flexible until the backend validator confirms its exact structure.
//   quantity?: unknown
//   unitPriceMinor?: number

//   // PACKAGE pricing
//   packages?: ServiceConfigurationPackage[]

//   // Optional for non-hourly pricing models
//   executionDurationHours?: number
// }

// export interface ServiceConfiguration {
//   id?: string | number
//   categoryId?: string | number
//   taskId?: string | number

//   categoryName?: string
//   taskName?: string

//   revision?: number | string
//   schemaVersion?: number

//   // Must come from the backend.
//   expectedVersion?: number
//   version?: number

//   state?: ServiceConfigurationState
//   active?: boolean

//   pricingModel?: PricingModel
//   definition?: ServiceConfigurationDefinition

//   supportsInstant?: boolean
//   supportsScheduled?: boolean

//   effectiveFrom?: string | null
//   effectiveUntil?: string | null
// }

// export interface ServiceConfigurationRevision {
//   revision?: number | string
//   state?: string
//   status?: string

//   createdAt?: string
//   updatedAt?: string
//   publishedAt?: string

//   effectiveFrom?: string | null
//   effectiveUntil?: string | null

//   expectedVersion?: number

//   [key: string]: unknown
// }

// export interface ServiceConfigurationDetailResponse {
//   configuration: ServiceConfiguration | null
//   revisions: ServiceConfigurationRevision[]
// }

// export interface ServiceConfigurationListResponse {
//   configurations: ServiceConfiguration[]
// }

// export interface ServiceConfigurationDraftRequest {
//   pricingModel: PricingModel
//   definition: ServiceConfigurationDefinition

//   supportsInstant: boolean
//   supportsScheduled: boolean

//   effectiveFrom?: string | null
//   effectiveUntil?: string | null

//   expectedVersion?: number
// }

// export interface PublishServiceConfigurationRequest {
//   expectedVersion: number
// }

// export interface DeactivateServiceConfigurationRequest {
//   expectedVersion: number
// }

// export interface CategoryOption {
//   id: string | number
//   name: string
// }

// export interface TaskOption {
//   id: string | number
//   name: string
// }

//  export type PricingModel = 'HOURLY' | 'FIXED' | 'QUANTITY' | 'PACKAGE'

// export type ServiceConfigurationState =
//   | 'DRAFT'
//   | 'PUBLISHED'
//   | 'ACTIVE'
//   | 'INACTIVE'
//   | 'SUSPENDED'
//   | string

// export type ConfigurationFieldType =
//   | 'TEXT'
//   | 'TEXTAREA'
//   | 'NUMBER'
//   | 'SELECT'
//   | 'MULTI_SELECT'
//   | 'BOOLEAN'

// export interface ConfigurationFieldOption {
//   value: string
//   label: string
// }

// /** Frontend editor representation. */
// export interface ConfigurationField {
//   id: string
//   label: string
//   type: ConfigurationFieldType
//   required: boolean
//   options?: string[]
//   description?: string
//   placeholder?: string
//   displayOrder?: number
//   maxLength?: number
//   minimum?: number
//   maximum?: number
//   step?: number
//   defaultValue?: unknown
// }

// /** Backend JSON representation. */
// export interface ConfigurationFieldPayload {
//   id: string
//   label: string
//   type: ConfigurationFieldType
//   required: boolean
//   options?: ConfigurationFieldOption[]
//   description?: string
//   placeholder?: string
//   displayOrder?: number
//   maxLength?: number
//   minimum?: number
//   maximum?: number
//   step?: number
//   defaultValue?: unknown
// }

// export interface HourlyDuration {
//   minimum: number
//   maximum: number
//   step: number
//   defaultValue: number
//   unitLabel: string
// }

// export interface QuantityConfiguration {
//   minimum: number
//   maximum: number
//   step: number
//   defaultValue: number
//   unitLabel: string
// }

// export interface ServiceConfigurationPackage {
//   id: string
//   name: string
//   active: boolean
//   priceMinor: number
//   description?: string
//   displayOrder?: number
//   estimatedDurationMinutes?: number
//   inclusions?: string[]
// }

// export interface ServiceConfigurationDefinition {
//   currency: string
//   fields: ConfigurationFieldPayload[]

//   duration?: HourlyDuration
//   priceMinor?: number

//   quantity?: QuantityConfiguration
//   unitPriceMinor?: number

//   packages?: ServiceConfigurationPackage[]

//   executionDurationHours?: number
// }

// /** Row from service_configurations. */
// export interface ServiceConfiguration {
//   id?: string | number

//   categoryId?: string | number
//   taskId?: string | number

//   categoryName?: string
//   taskName?: string

//   /** Sequential revision number for display. */
//   revision?: number | string

//   schemaVersion?: number

//   /** Configuration-level concurrency version from backend lock_version. */
//   expectedVersion?: number
//   lock_version?: number
//   version?: number
//   configVersion?: number

//   /** Database ID of the published revision. */
//   publishedRevisionId?: string | number | null

//   state?: ServiceConfigurationState
//   active?: boolean

//   pricingModel?: PricingModel
//   definition?: ServiceConfigurationDefinition

//   supportsInstant?: boolean
//   supportsScheduled?: boolean

//   effectiveFrom?: string | null
//   effectiveUntil?: string | null
// }

// /** Row from service_configuration_revisions. */
// export interface ServiceConfigurationRevision {
//   /** Database primary key; used in update and publish URL paths. */
//   id?: string | number

//   /** Sequential revision number; used for display. */
//   revision?: number | string

//   state?: string
//   status?: string

//   pricingModel?: PricingModel
//   definition?: ServiceConfigurationDefinition

//   supportsInstant?: boolean
//   supportsScheduled?: boolean

//   createdAt?: string
//   updatedAt?: string
//   publishedAt?: string

//   effectiveFrom?: string | null
//   effectiveUntil?: string | null

//   lock_version?: number

//   [key: string]: unknown
// }

// export interface ServiceConfigurationDetailResponse {
//   configuration: ServiceConfiguration | null
//   revisions: ServiceConfigurationRevision[]
// }

// /** Backend list endpoint returns a paginated content array. */
// export interface ServiceConfigurationListResponse {
//   content: ServiceConfiguration[]
//   page: number
//   size: number
//   totalElements: number
//   totalPages: number
// }

// export interface ServiceConfigurationDraftRequest {
//   pricingModel: PricingModel
//   definition: ServiceConfigurationDefinition

//   supportsInstant: boolean
//   supportsScheduled: boolean

//   effectiveFrom?: string | null
//   effectiveUntil?: string | null

//   /** 0 for a new configuration; otherwise current configuration lock_version. */
//   expectedVersion: number
// }

// export interface PublishServiceConfigurationRequest {
//   expectedVersion: number
// }

// export interface DeactivateServiceConfigurationRequest {
//   expectedVersion: number
// }

// export interface CategoryOption {
//   id: string | number
//   name: string
// }

// export interface TaskOption {
//   id: string | number
//   name: string
// }

export type PricingModel = 'HOURLY' | 'FIXED' | 'QUANTITY' | 'PACKAGE'

export type ServiceConfigurationState =
  'DRAFT' | 'PUBLISHED' | 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | string

export type ConfigurationFieldType =
  'TEXT' | 'TEXTAREA' | 'NUMBER' | 'SELECT' | 'MULTI_SELECT' | 'BOOLEAN'

export interface ConfigurationFieldOption {
  value: string
  label: string
}

/**
 * Frontend editor representation.
 * The editor currently stores options as strings because its UI
 * accepts one option per line.
 */
export interface ConfigurationField {
  id: string
  label: string
  type: ConfigurationFieldType
  required: boolean
  options?: string[]
  description?: string
  placeholder?: string
  displayOrder?: number
  maxLength?: number
  minimum?: number
  maximum?: number
  step?: number
  defaultValue?: unknown
}

/**
 * Backend JSON representation.
 * Options retain separate values and display labels.
 */
export interface ConfigurationFieldPayload {
  id: string
  label: string
  type: ConfigurationFieldType
  required: boolean
  options?: ConfigurationFieldOption[]
  description?: string
  placeholder?: string
  displayOrder?: number
  maxLength?: number
  minimum?: number
  maximum?: number
  step?: number
  defaultValue?: unknown
}

export interface HourlyDuration {
  minimum: number
  maximum: number
  step: number
  defaultValue: number
  unitLabel: string
}

export interface QuantityConfiguration {
  minimum: number
  maximum: number
  step: number
  defaultValue: number
  unitLabel: string
}

export interface ServiceConfigurationPackage {
  id: string
  name: string
  active: boolean
  priceMinor: number
  description?: string
  displayOrder?: number
  estimatedDurationMinutes?: number
  inclusions?: string[]
}

export interface ServiceConfigurationDefinition {
  currency: string
  fields: ConfigurationFieldPayload[]

  /** HOURLY pricing configuration. */
  duration?: HourlyDuration

  /** FIXED pricing amount in minor currency units. */
  priceMinor?: number

  /** QUANTITY pricing configuration. */
  quantity?: QuantityConfiguration
  unitPriceMinor?: number

  /** PACKAGE pricing configuration. */
  packages?: ServiceConfigurationPackage[]

  /** Optional execution duration for the service. */
  executionDurationHours?: number
}

/** Row returned from the service_configurations resource. */
export interface ServiceConfiguration {
  id?: string | number

  categoryId?: string | number
  taskId?: string | number

  categoryName?: string
  taskName?: string

  /** Sequential revision number for display. */
  revision?: number | string

  schemaVersion?: number

  /** Configuration concurrency version from backend lock_version. */
  expectedVersion?: number
  lock_version?: number
  version?: number
  configVersion?: number

  /** Database ID of the published revision. */
  publishedRevisionId?: string | number | null

  state?: ServiceConfigurationState
  active?: boolean

  pricingModel?: PricingModel
  definition?: ServiceConfigurationDefinition

  supportsInstant?: boolean
  supportsScheduled?: boolean

  effectiveFrom?: string | null
  effectiveUntil?: string | null
}

/** Row returned from service_configuration_revisions. */
export interface ServiceConfigurationRevision {
  /** Database primary key; used in update and publish URL paths. */
  id?: string | number

  /** Sequential revision number; used for display. */
  revision?: number | string

  state?: string
  status?: string

  pricingModel?: PricingModel
  definition?: ServiceConfigurationDefinition

  supportsInstant?: boolean
  supportsScheduled?: boolean

  createdAt?: string
  updatedAt?: string
  publishedAt?: string

  effectiveFrom?: string | null
  effectiveUntil?: string | null

  lock_version?: number

  [key: string]: unknown
}

export interface ServiceConfigurationDetailResponse {
  configuration: ServiceConfiguration | null
  revisions: ServiceConfigurationRevision[]
}

/** Paginated response from the service configuration list endpoint. */
export interface ServiceConfigurationListResponse {
  content: ServiceConfiguration[]
  page: number
  size: number
  totalElements: number
  totalPages: number
}

export interface ServiceConfigurationDraftRequest {
  pricingModel: PricingModel
  definition: ServiceConfigurationDefinition

  supportsInstant: boolean
  supportsScheduled: boolean

  effectiveFrom?: string | null
  effectiveUntil?: string | null

  /**
   * 0 for a new configuration.
   * Otherwise, send the current configuration lock_version.
   */
  expectedVersion: number
}

export interface PublishServiceConfigurationRequest {
  expectedVersion: number
}

export interface DeactivateServiceConfigurationRequest {
  expectedVersion: number
}

export interface CategoryOption {
  id: string | number
  name: string
}

export interface TaskOption {
  id: string | number
  name: string
}
