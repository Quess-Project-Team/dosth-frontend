// export type PricingModel = 'HOURLY' | 'FIXED' | 'QUANTITY' | 'PACKAGE'

// export type ServiceConfigurationState = 'DRAFT' | 'PUBLISHED' | 'ACTIVE' | 'INACTIVE' | string

// export interface ServiceConfigurationDefinition {
//   currency: string
//   priceMinor: number
//   fields: unknown[]
// }

// export interface ServiceConfiguration {
//   id?: string | number
//   categoryId?: string | number
//   taskId?: string | number
//   revision?: number | string
//   schemaVersion?: number
//   expectedVersion?: number
//   state?: ServiceConfigurationState
//   active?: boolean
//   pricingModel?: PricingModel | string
//   definition?: ServiceConfigurationDefinition
//   supportsInstant?: boolean
//   supportsScheduled?: boolean
// }

// export interface ServiceConfigurationDraftRequest {
//   pricingModel: PricingModel
//   definition: ServiceConfigurationDefinition
//   supportsInstant: boolean
//   supportsScheduled: boolean
//   expectedVersion: number
// }

// export interface PublishServiceConfigurationRequest {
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

// export type PricingModel = 'HOURLY' | 'FIXED' | 'QUANTITY' | 'PACKAGE'

// export type ServiceConfigurationState =
//   | 'DRAFT'
//   | 'PUBLISHED'
//   | 'ACTIVE'
//   | 'INACTIVE'
//   | string

// export type ConfigurationFieldType =
//   | 'TEXT'
//   | 'TEXTAREA'
//   | 'NUMBER'
//   | 'SELECT'
//   | 'MULTI_SELECT'
//   | 'BOOLEAN'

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
//   fields: ConfigurationField[] | unknown[]

//   // HOURLY
//   duration?: HourlyDuration

//   // FIXED
//   priceMinor?: number

//   // QUANTITY
//   quantity?: unknown
//   unitPriceMinor?: number

//   // PACKAGE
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

//   // Server-provided configuration lock version
//   expectedVersion?: number
//   version?: number
//   configVersion?: number

//   state?: ServiceConfigurationState
//   active?: boolean
//   pricingModel?: PricingModel | string
//   definition?: ServiceConfigurationDefinition

//   supportsInstant?: boolean
//   supportsScheduled?: boolean

//   effectiveFrom?: string | null
//   effectiveUntil?: string | null
// }

// export interface ServiceConfigurationDetailResponse {
//   configuration: ServiceConfiguration | null
//   revisions: ServiceConfigurationRevision[]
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

// export interface ServiceConfigurationDraftRequest {
//   pricingModel: PricingModel
//   definition: ServiceConfigurationDefinition
//   supportsInstant: boolean
//   supportsScheduled: boolean
//   effectiveFrom?: string | null
//   effectiveUntil?: string | null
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


export type PricingModel =
  | 'HOURLY'
  | 'FIXED'
  | 'QUANTITY'
  | 'PACKAGE'

export type ServiceConfigurationState =
  | 'DRAFT'
  | 'PUBLISHED'
  | 'ACTIVE'
  | 'INACTIVE'
  | string

export type ConfigurationFieldType =
  | 'TEXT'
  | 'TEXTAREA'
  | 'NUMBER'
  | 'SELECT'
  | 'MULTI_SELECT'
  | 'BOOLEAN'

export interface ConfigurationField {
  id: string
  label: string
  type: ConfigurationFieldType
  required: boolean
  options?: string[]
}

export interface HourlyDuration {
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
  fields: ConfigurationField[]

  // HOURLY pricing
  duration?: HourlyDuration

  // FIXED pricing
  priceMinor?: number

  // QUANTITY pricing
  // Keep flexible until the backend validator confirms its exact structure.
  quantity?: unknown
  unitPriceMinor?: number

  // PACKAGE pricing
  packages?: ServiceConfigurationPackage[]

  // Optional for non-hourly pricing models
  executionDurationHours?: number
}

export interface ServiceConfiguration {
  id?: string | number
  categoryId?: string | number
  taskId?: string | number

  categoryName?: string
  taskName?: string

  revision?: number | string
  schemaVersion?: number

  // Must come from the backend.
  expectedVersion?: number
  version?: number

  state?: ServiceConfigurationState
  active?: boolean

  pricingModel?: PricingModel
  definition?: ServiceConfigurationDefinition

  supportsInstant?: boolean
  supportsScheduled?: boolean

  effectiveFrom?: string | null
  effectiveUntil?: string | null
}

export interface ServiceConfigurationRevision {
  revision?: number | string
  state?: string
  status?: string

  createdAt?: string
  updatedAt?: string
  publishedAt?: string

  effectiveFrom?: string | null
  effectiveUntil?: string | null

  expectedVersion?: number

  [key: string]: unknown
}

export interface ServiceConfigurationDetailResponse {
  configuration: ServiceConfiguration | null
  revisions: ServiceConfigurationRevision[]
}

export interface ServiceConfigurationListResponse {
  configurations: ServiceConfiguration[]
}

export interface ServiceConfigurationDraftRequest {
  pricingModel: PricingModel
  definition: ServiceConfigurationDefinition

  supportsInstant: boolean
  supportsScheduled: boolean

  effectiveFrom?: string | null
  effectiveUntil?: string | null

  expectedVersion?: number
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
