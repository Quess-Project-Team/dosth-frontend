export type HelperApprovalStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'SUSPENDED' | string

export type HelperAccountStatus = 'ACTIVE' | 'DEACTIVATED' | 'SUSPENDED' | string

export interface HelperCategory {
  id: string
  name: string
}

export interface AdminHelper {
  id: string
  userId?: string | number
  fullName: string
  email?: string
  phone?: string
  city?: string
  photoObjectKey?: string
  approvalStatus: HelperApprovalStatus
  accountStatus: HelperAccountStatus
  isDeactivated: boolean
  ratingAverage: number
  ratingCount: number
  acceptanceRate: number
  totalBookings?: number
  categories: string[]
  createdAt?: string
  approvedAt?: string
  updatedAt?: string
  lastActive?: string
  bio?: string
  experience?: string
}

export interface UpdateHelperPayload {
  full_name?: string
  photo_object_key?: string
}

export type HelperStatusFilter =
  'ALL' | 'APPROVED' | 'PENDING' | 'DEACTIVATED' | 'SUSPENDED' | 'REJECTED'

export interface Helper {
  id: string
  fullName: string
  email: string
  phone: string
  city: string
  approvalStatus: HelperApprovalStatus
  rating: number
  ratingCount: number
  acceptanceRate: number
  totalBookings: number
  totalEarnings: number
  categories: HelperCategory[]
  joinedAt: string
  lastActive: string
  kycVerified: boolean
  avatarColor: string
  bio: string
  experience: string
}
