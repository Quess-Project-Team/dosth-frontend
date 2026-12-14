export type AdminStatus = 'ACTIVE' | 'DEACTIVATED'

export interface AdminAccount {
  userId: number | string
  username: string
  status: AdminStatus
  mustChangePassword: boolean
  totpEnabled: boolean
  createdAt: string
  createdBy: {
    userId: number | string
    username: string
  } | null
  lastLoginAt?: string
  deletedAt?: string | null
  isCurrent: boolean
}

export interface CreateAdminRequest {
  username: string
}

export interface CreateAdminResponse {
  userId: number | string
  username: string
  status: AdminStatus
  mustChangePassword: boolean
  createdAt: string
  temporaryPassword: string
}

export interface AdminPage {
  items: AdminAccount[]
  page: number
  size: number
  totalElements: number
  totalPages: number
}
