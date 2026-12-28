export type KycStatus = 'DRAFT' | 'SUBMITTED' | 'IN_REVIEW' | 'APPROVED' | 'REJECTED'

// export interface KycDocument {
//   document_id: string
//   document_type: string
//   document_name?: string
//   file_name?: string
// }

// export interface KycDocument {
//   document_id: string | number
//   document_type: string

export type KycDocumentType =
  'ADDRESS_PROOF' | 'GOVERNMENT_ID_FRONT' | 'GOVERNMENT_ID_BACK' | 'SELFIE_WITH_ID' | string

export interface KycDocument {
  document_id: string | number
  document_type: KycDocumentType

  revision?: number
  status?: string
  rejection_reason?: string | null
  media_type?: string
  size_bytes?: number
  uploaded_at?: string
  reviewer_user_id?: number | null
  reviewed_at?: string | null
  application_version?: number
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
