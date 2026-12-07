import axios from 'axios'
import api from './api'
import { ENDPOINTS } from '../api/endpoints'

export interface KycDecisionRequest {
  decision: 'APPROVED' | 'REJECTED'
  reason: string
}

export interface KycApplicationsParams {
  page?: number
  size?: number
  status?: string
  [key: string]: unknown
}

export function getKycErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status
    const data = error.response?.data as Record<string, unknown> | string | undefined

    let serverMessage = ''
    if (typeof data === 'string') {
      serverMessage = data.trim()
    } else if (data && typeof data === 'object') {
      const candidate = data.message ?? data.error ?? data.detail
      if (typeof candidate === 'string') {
        serverMessage = candidate.trim()
      }
    }

    if (status === 401) {
      return 'Authentication required. Please sign in as an admin to access KYC applications.'
    }
    if (status === 403) {
      return 'Access denied. Administrator permissions are required for KYC review.'
    }
    if (status === 404) {
      return serverMessage || 'The requested KYC record or document was not found.'
    }
    if (status === 409) {
      return serverMessage || 'This KYC application has already been claimed or updated.'
    }
    if (!error.response && error.request) {
      return 'Unable to reach the backend server. Please verify the API server is running.'
    }
    if (serverMessage) {
      return serverMessage
    }
    if (error.message) {
      return error.message
    }
  }

  if (error instanceof Error && error.message) {
    return error.message
  }

  return fallback
}

// API014: Paginated KYC queue
export const getKycApplications = (params?: KycApplicationsParams) =>
  api.get<unknown>(ENDPOINTS.kyc.applications, { params })

// API015: KYC application detail
export const getKycDetails = (helperId: string) =>
  api.get<unknown>(ENDPOINTS.kyc.helperKyc(encodeURIComponent(helperId)))

// API016: Submitted KYC document binary content
export const getKycDocument = (helperId: string, documentId: string) =>
  api.get<Blob>(
    ENDPOINTS.kyc.documentContent(encodeURIComponent(helperId), encodeURIComponent(documentId)),
    {
      responseType: 'blob',
    },
  )

// API017: Claim / start manual KYC review
export const claimKycReview = (helperId: string) =>
  api.post<unknown>(ENDPOINTS.kyc.review(encodeURIComponent(helperId)))

// API018: Submit KYC approval or rejection decision
export const submitKycDecision = (helperId: string, data: KycDecisionRequest) =>
  api.post<unknown>(ENDPOINTS.kyc.decision(encodeURIComponent(helperId)), data)

// API019: KYC decision & snapshot history
export const getKycHistory = (helperId: string) =>
  api.get<unknown>(ENDPOINTS.kyc.history(encodeURIComponent(helperId)))
