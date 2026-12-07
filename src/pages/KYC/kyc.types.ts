export type KycStatus = 'PENDING' | 'APPROVED' | 'REJECTED'

export interface KycDocument {
  documentId: string
  documentType: string
  documentName?: string
  fileName?: string
}

export interface KycApplication {
  id: string
  helperId: string
  helperName: string
  email: string
  phone: string
  documentType: string
  submittedDate: string
  status: KycStatus
  documents?: KycDocument[]
}

export interface KycDetailsResponse {
  helperId: string
  helperName: string
  email: string
  phone: string
  documents: KycDocument[]
  status: KycStatus
}

export interface KycDecisionRequest {
  decision: 'APPROVED' | 'REJECTED'
  reason?: string
}

export interface KycHistoryItem {
  id: string
  action: string
  reason?: string
  reviewedBy?: string
  reviewedAt?: string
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
