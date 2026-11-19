import api from './api'

const ADMIN_KYC_BASE = '/api/v1/admin'

const helperKycPath = (helperId: string) =>
  `${ADMIN_KYC_BASE}/helpers/${encodeURIComponent(helperId)}/kyc`

export interface KycDecisionRequest {
  decision: 'APPROVED' | 'REJECTED'
  reason: string
}

export const getKycApplications = (params?: Record<string, unknown>) =>
  api.get<unknown>(`${ADMIN_KYC_BASE}/kyc/applications`, { params })

export const getKycDetails = (helperId: string) => api.get<unknown>(helperKycPath(helperId))

export const getKycDocument = (helperId: string, documentId: string) =>
  api.get<Blob>(`${helperKycPath(helperId)}/documents/${encodeURIComponent(documentId)}/content`, {
    responseType: 'blob',
  })

export const claimKycReview = (helperId: string) =>
  api.post<void>(`${helperKycPath(helperId)}/review`)

export const submitKycDecision = (helperId: string, data: KycDecisionRequest) =>
  api.post<void>(`${helperKycPath(helperId)}/decision`, data)

export const getKycHistory = (helperId: string) =>
  api.get<unknown>(`${helperKycPath(helperId)}/history`)
