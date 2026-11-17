export type HelperApprovalStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'SUSPENDED'

export interface HelperCategory {
  id: string
  name: string
}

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

export type HelperStatusFilter = 'ALL' | HelperApprovalStatus
