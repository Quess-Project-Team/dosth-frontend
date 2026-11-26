export interface DisputeRaisedBy {
  userId: number
  role: string
  fullName: string
}

export interface DisputeListItem {
  id: number
  bookingId: number
  status: 'OPEN' | 'UNDER_REVIEW' | 'RESOLVED' | 'REJECTED' | string
  raisedBy: DisputeRaisedBy
  reasonSummary: string
  createdAt: string
  updatedAt: string
  resolvedAt?: string | null
  bookingStatus?: string | null
  categoryName?: string | null
}

export interface DisputePageResponse {
  content: DisputeListItem[]
  page: number
  size: number
  totalElements: number
  totalPages: number
  statusCounts?: Record<string, number>
}

export interface DisputeDetailResponse {
  dispute: {
    id: number
    bookingId: number
    status: string
    reason: string
    resolution?: string | null
    resolvedBy?: number | null
    resolvedAt?: string | null
    createdAt: string
    raisedBy: DisputeRaisedBy
  }
  allowedNextStatuses: string[]
  booking?: {
    id: number
    status: string
    bookingType: string
    addressText?: string | null
    estimateAmount?: number | null
  } | null
  evidence?: {
    timeline?: Array<{ id: number; eventType: string; occurredAt: string }>
    bill?: { totalAmount?: number | null; commissionAmount?: number | null } | null
  } | null
}

export interface UpdateDisputePayload {
  status: string
  outcome?: string
  note?: string
  expectedStatus?: string
}
