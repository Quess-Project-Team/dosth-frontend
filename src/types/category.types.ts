export interface CategoryTask {
  id: string
  name: string
  description?: string
  active: boolean
  displayOrder?: number
  imageObjectKey?: string
  imageMediaType?: string
}

export interface CategoryRate {
  hourlyRate: number
  minimumHours: number
  commissionPercent: number
  effectiveFrom: string
  effectiveTo?: string
}

export interface ServiceCategory {
  id: string
  name: string
  slug: string
  description: string
  iconName: string
  active: boolean
  baseHourlyRate: number
  minimumHours: number
  commissionPercent: number
  popular: boolean
  tasksCount: number
  activeHelpersCount: number
  totalBookings: number
  tasks: CategoryTask[]
  displayOrder?: number
  imageObjectKey?: string
  imageMediaType?: string
  rateHistory?: CategoryRate[]
  createdAt: string
  updatedAt: string
}

export type CategoryStatusFilter = 'ALL' | 'ACTIVE' | 'INACTIVE'
