// import axios from 'axios'
// import api from './api'
// import { ENDPOINTS } from '../api/endpoints'
// // import type {
// //   KycDecisionRequest,
// //   KycReviewRequest,
// // } from '../types/kyc.types'

// import type { KycDecisionRequest, KycReviewRequest } from '../pages/KYC/kyc.types'

// export interface KycApplicationsParams {
//   page?: number
//   size?: number
//   status?: string
//   [key: string]: unknown
// }

// export function getKycErrorMessage(error: unknown, fallback: string): string {
//   if (axios.isAxiosError(error)) {
//     const status = error.response?.status
//     const data = error.response?.data as Record<string, unknown> | string | undefined

//     let serverMessage = ''

//     if (typeof data === 'string') {
//       serverMessage = data.trim()
//     } else if (data && typeof data === 'object') {
//       const candidate = data.message ?? data.error ?? data.detail

//       if (typeof candidate === 'string') {
//         serverMessage = candidate.trim()
//       }
//     }

//     if (status === 401) {
//       return 'Authentication required. Please sign in as an admin.'
//     }

//     if (status === 403) {
//       return 'Administrator permissions are required for KYC review.'
//     }

//     if (status === 404) {
//       return serverMessage || 'KYC record or document not found.'
//     }

//     if (status === 409) {
//       return serverMessage || 'KYC application has already been updated.'
//     }

//     if (!error.response && error.request) {
//       return 'Unable to reach the backend server. Check whether the API server is running.'
//     }

//     if (serverMessage) {
//       return serverMessage
//     }

//     if (error.message) {
//       return error.message
//     }
//   }

//   if (error instanceof Error && error.message) {
//     return error.message
//   }

//   return fallback
// }

// // API014: Get paginated KYC applications
// export const getKycApplications = (params?: KycApplicationsParams) =>
//   api.get<unknown>(ENDPOINTS.kyc.applications, { params })

// // API015: Get helper KYC details
// export const getKycDetails = (helperId: string) =>
//   api.get<unknown>(ENDPOINTS.kyc.helperKyc(encodeURIComponent(helperId)))

// // API016: Get KYC document content
// export const getKycDocument = (helperId: string, documentId: string) =>
//   api.get<Blob>(
//     ENDPOINTS.kyc.documentContent(encodeURIComponent(helperId), encodeURIComponent(documentId)),
//     {
//       responseType: 'blob',
//     },
//   )

// // API017: Claim / start KYC review
// export const claimKycReview = (helperId: string, data: KycReviewRequest) =>
//   api.post<unknown>(ENDPOINTS.kyc.review(encodeURIComponent(helperId)), {
//     expected_version: data.expected_version,
//     submission_number: data.submission_number,
//   })

// // API018: Submit KYC approval / rejection
// export const submitKycDecision = (helperId: string, data: KycDecisionRequest) =>
//   api.post<unknown>(ENDPOINTS.kyc.decision(encodeURIComponent(helperId)), {
//     expected_version: data.expected_version,
//     submission_number: data.submission_number,
//     decision: data.decision,
//     remarks: data.remarks,
//     document_decisions: data.document_decisions,
//     correction_fields: data.correction_fields,
//   })

// // API019: Get KYC review history
// export const getKycHistory = (helperId: string) =>
//   api.get<unknown>(ENDPOINTS.kyc.history(encodeURIComponent(helperId)))

import axios from 'axios'
import api from './api'
import { ENDPOINTS } from '../api/endpoints'

import type { KycDecisionRequest, KycReviewRequest } from '../pages/KYC/kyc.types'

export interface KycApplicationsParams {
  page?: number
  size?: number
  status?: string
  [key: string]: unknown
}

// Common API error handler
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
      return 'Authentication required. Please sign in as an admin.'
    }

    if (status === 403) {
      return 'Administrator permissions are required for KYC review.'
    }

    if (status === 404) {
      return serverMessage || 'KYC record or document not found.'
    }

    if (status === 409) {
      return serverMessage || 'KYC application has already been updated.'
    }

    if (!error.response && error.request) {
      return 'Unable to reach the backend server. Check whether the API server is running.'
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

// API014: Get paginated KYC applications
export const getKycApplications = (params?: KycApplicationsParams) =>
  api.get<unknown>(ENDPOINTS.kyc.applications, { params })

// API015: Get helper KYC details
export const getKycDetails = (helperId: string) =>
  api.get<unknown>(ENDPOINTS.kyc.helperKyc(encodeURIComponent(helperId)))

// API016: Get KYC document content
export const getKycDocument = (helperId: string, documentId: string) =>
  api.get<Blob>(
    ENDPOINTS.kyc.documentContent(encodeURIComponent(helperId), encodeURIComponent(documentId)),
    {
      responseType: 'blob',
    },
  )

// API017: Claim / start KYC review
export const claimKycReview = (helperId: string, data: KycReviewRequest) =>
  api.post<unknown>(ENDPOINTS.kyc.review(encodeURIComponent(helperId)), {
    expected_version: data.expected_version,
    submission_number: data.submission_number,
  })

// API018: Submit KYC approval / rejection decision
// export const submitKycDecision = (
//   helperId: string,
//   data: KycDecisionRequest,
// ) =>
//   api.post<unknown>(
//     ENDPOINTS.kyc.decision(encodeURIComponent(helperId)),
//     {
//       expected_version: data.expected_version,
//       submission_number: data.submission_number,
//       decision: data.decision,
//       remarks: data.remarks,
//       document_decisions: data.document_decisions,
//       correction_fields: data.correction_fields,
//     },
//   )

// // API018: Submit KYC approval / rejection decision
// export const submitKycDecision = (
//   helperId: string,
//   data: KycDecisionRequest,
// ) =>
//   api.post<unknown>(
//     ENDPOINTS.kyc.decision(encodeURIComponent(helperId)),
//     {
//       decision: data.decision,
//       reason: data.remarks,
//     },
//   )

// API018: Submit KYC approval / rejection decision
export const submitKycDecision = (helperId: string, data: KycDecisionRequest) =>
  api.post<unknown>(ENDPOINTS.kyc.decision(encodeURIComponent(helperId)), {
    expected_version: data.expected_version,
    submission_number: data.submission_number,
    decision: data.decision,
    remarks: data.remarks,
    document_decisions: data.document_decisions,
    correction_fields: data.correction_fields,
  })

// API019: Get KYC review history
export const getKycHistory = (helperId: string) =>
  api.get<unknown>(ENDPOINTS.kyc.history(encodeURIComponent(helperId)))
