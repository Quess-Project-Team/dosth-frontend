// export type KycStatus = 'PENDING' | 'APPROVED' | 'REJECTED'

// export interface KycDocument {
//   documentId: string
//   documentType: string
//   documentName?: string
//   fileName?: string
// }

// export interface KycApplication {
//   id: string
//   helperId: string
//   helperName: string
//   email: string
//   phone: string
//   documentType: string
//   submittedDate: string
//   status: KycStatus
//   documents?: KycDocument[]
// }

// export interface KycDetailsResponse {
//   helperId: string
//   helperName: string
//   email: string
//   phone: string
//   documents: KycDocument[]
//   status: KycStatus
// }

// export interface KycDecisionRequest {
//   decision: 'APPROVED' | 'REJECTED'
//   reason?: string
// }

// export interface KycHistoryItem {
//   id: string
//   action: string
//   reason?: string
//   reviewedBy?: string
//   reviewedAt?: string
// }

// export interface KycFiltersProps {
//   search: string
//   status: string
//   onSearchChange: (value: string) => void
//   onStatusChange: (value: string) => void
// }

// export interface KycTableProps {
//   applications: KycApplication[]
//   onView: (application: KycApplication) => void
// }

// export interface KycStatsProps {
//   applications: KycApplication[]
// }

// export type KycStatus = 'PENDING_APPROVAL' | 'APPROVED' | 'REJECTED'
export type KycStatus = 'DRAFT' | 'SUBMITTED' | 'IN_REVIEW' | 'APPROVED' | 'REJECTED'

export interface KycDocument {
  document_id: string
  document_type: string
  document_name?: string
  file_name?: string
}

export interface KycApplication {
  helper_id: string
  full_legal_name: string
  submitted_at: string

  version: number
  submission_number: number

  status: KycStatus

  personal_information?: Record<string, unknown>
  selected_categories?: unknown[]
  documents: KycDocument[]
  review_history: Record<string, unknown>[]

  email?: string
  phone?: string
}

// export interface KycDetailsResponse extends KycApplication {}
export type KycDetailsResponse = KycApplication

export interface KycReviewRequest {
  expected_version: number
  submission_number: number
}

// export interface KycDecisionRequest {
//   expected_version: number
//   submission_number: number
//   decision: 'APPROVED' | 'REJECTED'
//   remarks: string
//   document_decisions: Record<string, unknown>
//   correction_fields: unknown[]
// }

// export interface KycDecisionRequest {
//   decision: 'APPROVED' | 'REJECTED'
//   remarks: string
// }

export interface KycDecisionRequest {
  expected_version: number
  submission_number: number
  decision: 'APPROVED' | 'REJECTED'
  remarks: string
  document_decisions: {
    document_id: number
    status: 'APPROVED' | 'REJECTED'
    reason: string | null
  }[]
  correction_fields: string[]
}

export interface KycFiltersProps {
  search: string
  status: string
  onSearchChange: (value: string) => void
  onStatusChange: (value: string) => void
}

export interface KycTableProps {
  applications: KycApplication[]
  onView: (application: KycApplication) => void
}

export interface KycStatsProps {
  applications: KycApplication[]
}
