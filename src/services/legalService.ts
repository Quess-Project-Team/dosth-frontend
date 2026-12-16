import axiosClient from '../api/axiosClient'
import { ENDPOINTS } from '../api/endpoints'
import type {
  LegalAudience,
  LegalDocument,
  LegalDocumentType,
  LegalDocumentsResponse,
  UpdateLegalDocumentRequest,
} from '../types/legal.types'

function isLegalDocument(value: unknown): value is LegalDocument {
  if (typeof value !== 'object' || value === null) return false

  const document = value as Partial<LegalDocument>

  return (
    (document.audience === 'customer' || document.audience === 'helper') &&
    (document.type === 'terms' || document.type === 'privacy') &&
    typeof document.content === 'string' &&
    typeof document.version === 'number' &&
    (document.updatedAt === undefined ||
      document.updatedAt === null ||
      typeof document.updatedAt === 'string') &&
    (document.updatedBy === undefined ||
      document.updatedBy === null ||
      typeof document.updatedBy === 'number' ||
      typeof document.updatedBy === 'string')
  )
}

function normalizeLegalDocument(document: LegalDocument): LegalDocument {
  return {
    ...document,
    updatedAt: document.updatedAt ?? null,
    updatedBy: document.updatedBy ?? null,
  }
}

function parseLegalDocuments(data: unknown): LegalDocumentsResponse {
  if (typeof data !== 'object' || data === null || !('documents' in data)) {
    throw new Error('The legal documents response did not contain a documents list.')
  }

  const documents = (data as { documents: unknown }).documents

  if (!Array.isArray(documents) || !documents.every(isLegalDocument)) {
    throw new Error('The legal documents response contained invalid document fields.')
  }

  const expectedKeys = new Set([
    'customer:terms',
    'customer:privacy',
    'helper:terms',
    'helper:privacy',
  ])

  const receivedKeys = new Set(documents.map((document) => `${document.audience}:${document.type}`))

  if (documents.length !== 4 || receivedKeys.size !== 4) {
    throw new Error('The legal documents response did not include all four unique documents.')
  }

  for (const key of expectedKeys) {
    if (!receivedKeys.has(key)) {
      throw new Error('The legal documents response did not include all four unique documents.')
    }
  }

  return { documents: documents.map(normalizeLegalDocument) }
}

export async function getLegalDocuments(): Promise<LegalDocument[]> {
  const response = await axiosClient.get<unknown>(ENDPOINTS.legal.list, {
    headers: {
      'Cache-Control': 'no-store',
    },
  })

  return parseLegalDocuments(response.data).documents
}

export async function updateLegalDocument(
  audience: LegalAudience,
  type: LegalDocumentType,
  request: UpdateLegalDocumentRequest,
): Promise<LegalDocument> {
  const response = await axiosClient.put<unknown>(ENDPOINTS.legal.update(audience, type), request)

  if (!isLegalDocument(response.data)) {
    throw new Error('The legal document update response contained invalid document fields.')
  }

  return normalizeLegalDocument(response.data)
}
