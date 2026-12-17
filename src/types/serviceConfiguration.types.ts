export type PricingModel = 'HOURLY' | 'FIXED' | 'QUANTITY' | 'PACKAGE'

export type ServiceConfigurationState = 'DRAFT' | 'PUBLISHED' | 'ACTIVE' | 'INACTIVE' | string

export interface ServiceConfigurationDefinition {
  currency: string
  priceMinor: number
  fields: unknown[]
}

export interface ServiceConfiguration {
  id?: string | number
  categoryId?: string | number
  taskId?: string | number
  revision?: number | string
  schemaVersion?: number
  expectedVersion?: number
  state?: ServiceConfigurationState
  active?: boolean
  pricingModel?: PricingModel | string
  definition?: ServiceConfigurationDefinition
  supportsInstant?: boolean
  supportsScheduled?: boolean
}

export interface ServiceConfigurationDraftRequest {
  pricingModel: PricingModel
  definition: ServiceConfigurationDefinition
  supportsInstant: boolean
  supportsScheduled: boolean
  expectedVersion: number
}

export interface PublishServiceConfigurationRequest {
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
