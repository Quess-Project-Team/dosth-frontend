export type LegalAudience = 'customer' | 'helper'

export type LegalDocumentType = 'terms' | 'privacy'

export interface LegalDocument {
  audience: LegalAudience
  type: LegalDocumentType
  content: string
  version: number
  updatedAt: string | null
  updatedBy: number | string | null
}

export interface LegalDocumentsResponse {
  documents: LegalDocument[]
}

export interface UpdateLegalDocumentRequest {
  content: string
  expectedVersion: number
}
