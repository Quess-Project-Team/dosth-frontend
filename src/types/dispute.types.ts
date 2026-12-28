// export interface DisputeRaisedBy {
//   userId: number
//   role: string
//   fullName: string
// }

// export interface DisputeListItem {
//   id: number
//   bookingId: number
//   status: 'OPEN' | 'IN_REVIEW' | 'RESOLVED' | 'REJECTED' | string
//   raisedBy: DisputeRaisedBy
//   reasonSummary: string
//   createdAt: string
//   updatedAt: string
//   resolvedAt?: string | null
//   bookingStatus?: string | null
//   categoryName?: string | null
// }

// export interface DisputePageResponse {
//   content: DisputeListItem[]
//   page: number
//   size: number
//   totalElements: number
//   totalPages: number
//   statusCounts?: Record<string, number>
// }

// export interface DisputeDetailResponse {
//   dispute: {
//     id: number
//     bookingId: number
//     status: string
//     reason: string
//     resolution?: string | null
//     resolvedBy?: number | null
//     resolvedAt?: string | null
//     createdAt: string
//     raisedBy: DisputeRaisedBy
//   }
//   allowedNextStatuses: string[]
//   booking?: {
//     id: number
//     status: string
//     bookingType: string
//     addressText?: string | null
//     estimateAmount?: number | null
//   } | null
//   evidence?: {
//     timeline?: Array<{ id: number; eventType: string; occurredAt: string }>
//     bill?: { totalAmount?: number | null; commissionAmount?: number | null } | null
//   } | null
// }

// export interface UpdateDisputePayload {
//   status: string
//   outcome?: string
//   note?: string
//   expectedStatus?: string
// }

// export type DisputeCategory =
//   | 'GENERAL'
//   | 'SAFETY'
//   | 'BEHAVIOR'
//   | 'SERVICE_QUALITY'
//   | 'BILLING_OVERTIME'
//   | 'DAMAGE'
//   | 'OTHER'

// export interface DisputeRaisedBy {
//   userId: number
//   role: string
//   fullName: string
// }

// export interface DisputeListItem {
//   id: number
//   bookingId: number
//   status: 'OPEN' | 'IN_REVIEW' | 'RESOLVED' | 'REJECTED' | string
//   raisedBy: DisputeRaisedBy
//   reasonSummary: string
//   createdAt: string
//   updatedAt: string
//   resolvedAt?: string | null

//   // Existing fields
//   bookingStatus?: string | null
//   categoryName?: string | null

//   // New backend fields
//   category?: DisputeCategory | null
//   raisedAtBookingStatus?: string | null
// }

// export interface DisputePageResponse {
//   content: DisputeListItem[]
//   page: number
//   size: number
//   totalElements: number
//   totalPages: number
//   statusCounts?: Record<string, number>
// }

// export interface DisputeDetailResponse {
//   dispute: {
//     id: number
//     bookingId: number
//     status: string
//     reason: string
//     resolution?: string | null
//     resolvedBy?: number | null
//     resolvedAt?: string | null
//     createdAt: string
//     raisedBy: DisputeRaisedBy

//     // New backend fields
//     category?: DisputeCategory | null
//     raisedAtBookingStatus?: string | null

//     // Existing field, retained for compatibility
//     bookingStatus?: string | null
//     categoryName?: string | null
//   }
//   allowedNextStatuses: string[]
//   booking?: {
//     id: number
//     status: string
//     bookingType: string
//     addressText?: string | null
//     estimateAmount?: number | null
//   } | null
//   evidence?: {
//     timeline?: Array<{ id: number; eventType: string; occurredAt: string }>
//     bill?: {
//       totalAmount?: number | null
//       commissionAmount?: number | null
//     } | null
//   } | null
// }

// export interface UpdateDisputePayload {
//   status: string
//   outcome?: string
//   note?: string
//   expectedStatus?: string
// }

export type DisputeCategory =
  'GENERAL' | 'SAFETY' | 'BEHAVIOR' | 'SERVICE_QUALITY' | 'BILLING_OVERTIME' | 'DAMAGE' | 'OTHER'

export interface DisputeRaisedBy {
  userId: number
  role: string
  fullName: string
}

export interface DisputeListItem {
  id: number
  bookingId: number
  status: 'OPEN' | 'IN_REVIEW' | 'RESOLVED' | 'REJECTED' | string
  raisedBy: DisputeRaisedBy
  reasonSummary: string
  createdAt: string
  updatedAt: string
  resolvedAt?: string | null
  bookingStatus?: string | null
  categoryName?: string | null
  category?: DisputeCategory | null
  raisedAtBookingStatus?: string | null
}

// export interface DisputePageResponse {
//   content: DisputeListItem[]
//   page: number
//   size: number
//   totalElements: number
//   totalPages: number
//   first?: boolean
//   last?: boolean
//   statusCounts?: Record<string, number>
// }

export interface DisputePageResponse {
  content: DisputeListItem[]
  page: number
  size: number
  totalElements: number
  first?: boolean
  last?: boolean
  statusCounts?: Record<string, number>
}

export interface DisputeTimelineActor {
  userId: number
  role: string
}

export interface DisputeTimelineEvent {
  id: number
  eventType: string
  actor: DisputeTimelineActor
  occurredAt: string
  payload?: Record<string, unknown> | null
}

export interface DisputeBooking {
  id: number
  status: string
  bookingType: string
  category?: {
    id: number
    name: string
  } | null
  addressText?: string | null
  scheduledAt?: string | null
  estimatedHours?: number | null
  hourlyRateSnapshot?: number | null
  minimumHoursSnapshot?: number | null
  commissionPercentSnapshot?: number | null
  estimateAmount?: number | null
  assignedAt?: string | null
  createdAt?: string | null
  updatedAt?: string | null
}

export interface DisputeJobSession {
  startedAt?: string | null
  endedAt?: string | null
  otpVerified?: boolean | null
  durationMinutes?: number | null
}

export interface DisputeBill {
  actualMinutes?: number | null
  billableMinutes?: number | null
  hourlyRateSnapshot?: number | null
  minimumHoursSnapshot?: number | null
  subtotalAmount?: number | null
  commissionPercentSnapshot?: number | null
  commissionAmount?: number | null
  totalAmount?: number | null
  calculatedAt?: string | null
}

export interface DisputePayment {
  id: number
  status: string
  amount: number
  currency: string
  provider?: string | null
  gatewayOrderId?: string | null
  gatewayPaymentId?: string | null
  method?: string | null
  paidAt?: string | null
  feeAmount?: number | null
  feeTaxAmount?: number | null
  failureReason?: string | null
}

export interface DisputeRating {
  id: number
  fromUserId: number
  toUserId: number
  score: number
  comment?: string | null
  helperReply?: string | null
  helperRepliedAt?: string | null
  createdAt: string
}

export interface DisputeEvidence {
  timeline?: DisputeTimelineEvent[]
  jobSession?: DisputeJobSession | null
  bill?: DisputeBill | null
  payments?: DisputePayment[]
  ratings?: DisputeRating[]
  otherDisputes?: unknown[]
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
    category?: DisputeCategory | null
    raisedAtBookingStatus?: string | null
    bookingStatus?: string | null
    categoryName?: string | null
  }

  allowedNextStatuses: string[]

  booking?: DisputeBooking | null

  customer?: DisputePerson | null

  helper?: DisputeHelper | null

  timeline?: DisputeTimelineEvent[]

  jobSession?: DisputeJobSession | null

  bill?: DisputeBill | null

  payments?: DisputePayment[]

  ratings?: DisputeRating[]

  ledger?: unknown[]

  disputes?: unknown[]

  evidence?: DisputeEvidence | null
}

export interface UpdateDisputePayload {
  status: string
  outcome?: string
  note?: string
  expectedStatus?: string
}
export interface DisputePerson {
  id: number
  fullName: string
  maskedPhone?: string | null
}

export interface DisputeHelper extends DisputePerson {
  approvalStatus?: string | null
}
