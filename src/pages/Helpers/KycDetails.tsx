import { useCallback, useEffect, useState } from 'react'
import { CheckCircle, X, FileText, Clock, XCircle, Eye, Loader2, AlertCircle } from 'lucide-react'

import KycStatusBadge from '../KYC/KycStatusBadge'
import KycDocumentViewer from '../KYC/KycDocumentViewer'

import {
  getKycDetails,
  getKycHistory,
  claimKycReview,
  submitKycDecision,
  getKycErrorMessage,
} from '../../services/kycService'

// import type { KycApplication, KycDetailsResponse } from '../KYC/kyc.types'
// import type { KycApplication, KycDetailsResponse, KycStatus } from '../KYC/kyc.types'

import type { KycApplication, KycDetailsResponse, KycStatus } from '../KYC/kyc.types'

interface Props {
  application: KycApplication
  onClose: () => void
  onUpdated: () => void
}

interface ApiRecord {
  [key: string]: unknown
}

interface HistoryItem {
  id?: string | number
  action?: string
  remarks?: string
  reason?: string
  reviewed_by?: string
  reviewed_at?: string
}

function isRecord(value: unknown): value is ApiRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

// Handles Axios response and backend response wrappers.
function getResponseData(response: unknown): unknown {
  let data = response

  for (let i = 0; i < 2; i += 1) {
    if (isRecord(data) && 'data' in data) {
      data = data.data
    } else {
      break
    }
  }

  return data
}

function extractHistory(response: unknown): HistoryItem[] {
  const data = getResponseData(response)

  if (Array.isArray(data)) {
    return data.filter(isRecord) as HistoryItem[]
  }

  if (isRecord(data) && Array.isArray(data.content)) {
    return data.content.filter(isRecord) as HistoryItem[]
  }

  return []
}

export default function KycDetails({ application, onClose, onUpdated }: Props) {
  const [details, setDetails] = useState<KycDetailsResponse | null>(null)
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState('')
  const [remarks, setRemarks] = useState('')

  const [document, setDocument] = useState<{
    id: string
    name?: string
  } | null>(null)

  const helperId = application.helper_id

  const currentStatus = details?.status ?? application.status

  const normalizedStatus = String(currentStatus ?? '').toUpperCase()

  const isSubmitted = normalizedStatus === 'SUBMITTED'
  const isInReview = normalizedStatus === 'IN_REVIEW'

  const badgeStatus: KycStatus =
    normalizedStatus === 'DRAFT' ||
    normalizedStatus === 'SUBMITTED' ||
    normalizedStatus === 'IN_REVIEW' ||
    normalizedStatus === 'APPROVED' ||
    normalizedStatus === 'REJECTED'
      ? (normalizedStatus as KycStatus)
      : 'SUBMITTED'

  // const currentStatus = details?.status ?? application.status

  // const normalizedStatus = String(currentStatus ?? '').toUpperCase()

  // const isSubmitted = normalizedStatus === 'SUBMITTED'
  // const isInReview = normalizedStatus === 'IN_REVIEW'

  // Load KYC details and review history.
  const loadDetails = useCallback(async () => {
    try {
      setLoading(true)
      setError('')

      const [detailsResponse, historyResponse] = await Promise.all([
        getKycDetails(helperId),
        getKycHistory(helperId),
      ])

      const detailData = getResponseData(detailsResponse)

      if (!isRecord(detailData)) {
        throw new Error('Invalid KYC details response')
      }

      const kycDetails = detailData as unknown as KycDetailsResponse

      setDetails(kycDetails)

      const historyData = extractHistory(historyResponse)

      setHistory(
        historyData.length > 0 ? historyData : (kycDetails.review_history as HistoryItem[]) || [],
      )
    } catch (err) {
      console.error('KYC details loading error:', err)
      setError(getKycErrorMessage(err, 'Unable to load helper KYC details.'))
    } finally {
      setLoading(false)
    }
  }, [helperId])

  useEffect(() => {
    void loadDetails()
  }, [loadDetails])

  // Claim / start manual KYC review.
  //   const handleClaim = async () => {

  // if (processing) return

  // if (!details || !isSubmitted) {
  //   setError('This application is not available for claiming.')
  //   return
  // }

  //     if (!details) {
  //       setError('KYC details are not available.')
  //       return
  //     }

  //     if (!Number.isFinite(details.version) || !Number.isFinite(details.submission_number)) {
  //       setError('Version or submission number is missing from the backend response.')
  //       return
  //     }

  //     try {
  //       setProcessing(true)
  //       setError('')

  //       await claimKycReview(helperId, {
  //         expected_version: details.version,
  //         submission_number: details.submission_number,
  //       })

  //       await loadDetails()
  //       onUpdated()
  //     } catch (err) {
  //       console.error('KYC claim error:', err)
  //       setError(getKycErrorMessage(err, 'Unable to claim KYC review.'))
  //     } finally {
  //       setProcessing(false)
  //     }
  //   }

  const handleClaim = async () => {
    if (processing) return

    if (!details || !isSubmitted) {
      setError('This application is not available for claiming.')
      return
    }

    if (!Number.isFinite(details.version) || !Number.isFinite(details.submission_number)) {
      setError('Version or submission number is missing from the backend response.')
      return
    }

    try {
      setProcessing(true)
      setError('')

      await claimKycReview(helperId, {
        expected_version: details.version,
        submission_number: details.submission_number,
      })

      await loadDetails()
      onUpdated()
    } catch (err) {
      console.error('KYC claim error:', err)
      setError(getKycErrorMessage(err, 'Unable to claim KYC review.'))
    } finally {
      setProcessing(false)
    }
  }

  // Approve or reject KYC application.
  //   const handleDecision = async (decision: 'APPROVED' | 'REJECTED') => {

  // if (processing) return

  // if (!details || !isInReview) {
  //   setError('This application is not currently under review.')
  //   return
  // }

  //     if (!details) {
  //       setError('KYC details are not available.')
  //       return
  //     }

  //     if (!Number.isFinite(details.version) || !Number.isFinite(details.submission_number)) {
  //       setError('Version or submission number is missing from the backend response.')
  //       return
  //     }

  //     if (decision === 'REJECTED' && !remarks.trim()) {
  //       setError('Please provide remarks before rejecting this application.')
  //       return
  //     }

  //     const confirmed = window.confirm(
  //       `Are you sure you want to ${decision.toLowerCase()} this application?`,
  //     )

  //     if (!confirmed) return

  //     try {
  //       setProcessing(true)
  //       setError('')

  //       // Apply the selected decision to each document returned by the API.
  //       const documentDecisions: Record<string, string> = {}

  //       details.documents?.forEach((doc) => {
  //         documentDecisions[doc.document_type] = decision
  //       })

  //       await submitKycDecision(helperId, {
  //         expected_version: details.version,
  //         submission_number: details.submission_number,
  //         decision,
  //         remarks: remarks.trim(),
  //         document_decisions: documentDecisions,
  //         correction_fields: [],
  //       })

  //       // onUpdated()
  //       // onClose()

  // await loadDetails()
  // onUpdated()

  //     } catch (err) {
  //       console.error('KYC decision error:', err)
  //       setError(getKycErrorMessage(err, 'Unable to submit KYC decision.'))
  //     } finally {
  //       setProcessing(false)
  //     }
  //   }

  const handleDecision = async (decision: 'APPROVED' | 'REJECTED') => {
    if (processing) return

    if (!details || !isInReview) {
      setError('This application is not currently under review.')
      return
    }

    if (!Number.isFinite(details.version) || !Number.isFinite(details.submission_number)) {
      setError('Version or submission number is missing from the backend response.')
      return
    }

    // if (decision === 'REJECTED' && !remarks.trim()) {
    //   setError('Please provide remarks before rejecting this application.')
    //   return
    // }

    if (!remarks.trim()) {
      setError('Please provide review remarks before submitting the decision.')
      return
    }

    const confirmed = window.confirm(
      `Are you sure you want to ${decision.toLowerCase()} this application?`,
    )

    if (!confirmed) return

    try {
      setProcessing(true)
      setError('')

      // const documentDecisions: Record<string, string> = {}

      // details.documents?.forEach((doc) => {
      //   documentDecisions[doc.document_type] = decision
      // })

      const documentDecisions = details.documents.map((doc) => ({
        document_id: Number(doc.document_id),
        status: decision,
        reason: decision === 'REJECTED' ? remarks.trim() : null,
      }))

      await submitKycDecision(helperId, {
        expected_version: details.version,
        submission_number: details.submission_number,
        decision,
        remarks: remarks.trim(),
        document_decisions: documentDecisions,
        correction_fields: [],
      })

      //     await submitKycDecision(helperId, {
      //   decision,
      //   remarks: remarks.trim(),
      // })

      await loadDetails()
      onUpdated()
    } catch (err) {
      console.error('KYC decision error:', err)
      setError(getKycErrorMessage(err, 'Unable to submit KYC decision.'))
    } finally {
      setProcessing(false)
    }
  }

  // const documents = details?.documents ?? []
  // const currentStatus = details?.status ?? application.status

  //   const currentStatus = details?.status ?? application.status

  // const normalizedStatus = String(currentStatus ?? '').toUpperCase()

  // const isSubmitted = normalizedStatus === 'SUBMITTED'
  // const isInReview = normalizedStatus === 'IN_REVIEW'

  // const badgeStatus: KycStatus =
  //   normalizedStatus === 'DRAFT' ||
  //   normalizedStatus === 'SUBMITTED' ||
  //   normalizedStatus === 'IN_REVIEW' ||
  //   normalizedStatus === 'APPROVED' ||
  //   normalizedStatus === 'REJECTED'
  //     ? normalizedStatus
  //     : 'SUBMITTED'
  const documents = details?.documents ?? []
  return (
    <>
      <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 p-3">
        <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl dark:bg-gray-900">
          {/* Header */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">KYC Details</h2>

              <p className="text-sm text-gray-500">Helper ID: {helperId}</p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close KYC details"
              className="rounded-lg p-1 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <X size={22} />
            </button>
          </div>

          {/* Loading */}
          {loading ? (
            <div className="py-12 text-center">
              <Loader2 size={32} className="mx-auto animate-spin text-primary" />
              <p className="mt-3 text-sm text-gray-500">Loading KYC details...</p>
            </div>
          ) : error && !details ? (
            <div className="rounded-lg bg-red-50 p-5 text-center dark:bg-red-950/30">
              <AlertCircle className="mx-auto text-red-500" />
              <p className="mt-2 text-sm text-red-600">{error}</p>

              <button
                type="button"
                onClick={() => void loadDetails()}
                // className="mt-3 rounded-lg px-4 py-2 text-sm text-white"
                className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:opacity-90"
              >
                Try Again
              </button>
            </div>
          ) : (
            <>
              {/* Helper Information */}
              <div className="grid gap-4 rounded-lg bg-gray-50 p-4 dark:bg-gray-800 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-gray-500">Helper Name</p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {details?.full_legal_name || application.full_legal_name || 'N/A'}
                  </p>
                </div>

                {/* <div>
                  <p className="text-xs text-gray-500">Email</p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {details?.email || application.email || 'N/A'}
                  </p>
                </div> */}

                <div>
                  <p className="text-xs text-gray-500">Phone</p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {details?.phone || application.phone || 'N/A'}
                  </p>
                </div>

                <div>
                  <p className="mb-1 text-xs text-gray-500">Current Status</p>
                  {/* <KycStatusBadge status={currentStatus} /> */}
                  <KycStatusBadge status={badgeStatus} />
                </div>
              </div>

              {/* Uploaded Documents */}
              <div className="mt-6">
                <h3 className="mb-3 font-semibold text-gray-900 dark:text-white">
                  Uploaded Documents
                </h3>

                {documents.length === 0 ? (
                  <p className="text-sm text-gray-500">No documents available.</p>
                ) : (
                  <div className="space-y-3">
                    {documents.map((doc) => (
                      <div
                        key={doc.document_id}
                        className="flex items-center justify-between gap-3 rounded-lg border p-3 dark:border-gray-700"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <FileText className="shrink-0 text-primary" size={22} />

                          <div className="min-w-0">
                            <p className="truncate font-medium text-gray-900 dark:text-white">
                              {doc.document_name || doc.file_name || doc.document_type}
                            </p>

                            <p className="text-xs text-gray-500">{doc.document_type}</p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setDocument({
                              id: doc.document_id,
                              name: doc.document_name || doc.file_name,
                            })
                          }
                          className="flex shrink-0 items-center gap-1 text-sm  text-primary hover:opacity-80  "
                        >
                          <Eye size={16} />
                          View
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Review History */}
              <div className="mt-6">
                <h3 className="mb-3 font-semibold text-gray-900 dark:text-white">Review History</h3>

                {history.length === 0 ? (
                  <p className="text-sm text-gray-500">No review history available.</p>
                ) : (
                  <div className="space-y-3">
                    {history.map((item, index) => (
                      <div
                        key={item.id ?? index}
                        className="rounded-lg border p-3 dark:border-gray-700"
                      >
                        <div className="flex items-center gap-2">
                          <Clock size={16} className="text-blue-500" />
                          <p className="font-medium text-gray-900 dark:text-white">
                            {item.action || 'Review update'}
                          </p>
                        </div>

                        {(item.remarks || item.reason) && (
                          <p className="mt-1 text-sm text-gray-500">
                            {item.remarks || item.reason}
                          </p>
                        )}

                        <p className="mt-1 text-xs text-gray-400">
                          {item.reviewed_by || 'Admin'}
                          {item.reviewed_at
                            ? ` · ${new Date(item.reviewed_at).toLocaleString()}`
                            : ''}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Approve / Reject Actions */}
              {/* {currentStatus === 'PENDING_APPROVAL' && (
                <div className="mt-6 border-t pt-5 dark:border-gray-700">
                  <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Review remarks (required for rejection)
                  </label>

                  <textarea
                    value={remarks}
                    onChange={(event) => setRemarks(event.target.value)}
                    placeholder="Enter review remarks or rejection reason..."
                    rows={3}
                    disabled={processing}
                    className="w-full rounded-lg border border-gray-300 bg-transparent p-3 text-sm text-gray-900 outline-none focus:border-blue-500 dark:border-gray-600 dark:text-white"
                  />

                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      type="button"
                      disabled={processing || loading}
                      onClick={() => void handleClaim()}
                      className="rounded-lg border px-4 py-2 text-sm text-gray-700 disabled:opacity-50 dark:border-gray-600 dark:text-white"
                    >
                      Claim Review
                    </button>

                    <button
                      type="button"
                      disabled={processing || loading}
                      onClick={() => void handleDecision('APPROVED')}
                      className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm text-white disabled:opacity-50"
                    >
                      <CheckCircle size={16} />
                      Approve
                    </button>

                    <button
                      type="button"
                      disabled={processing || loading}
                      onClick={() => void handleDecision('REJECTED')}
                      className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm text-white disabled:opacity-50"
                    >
                      <XCircle size={16} />
                      Reject
                    </button>
                  </div>

                  {processing && <p className="mt-3 text-sm text-gray-500">Processing...</p>}
                </div>
              )}*/}

              {/* KYC Review Actions */}

              {/* Claim Review: only for SUBMITTED applications */}
              {isSubmitted && (
                <div className="mt-6 border-t pt-5 dark:border-gray-700">
                  <button
                    type="button"
                    disabled={processing || loading}
                    onClick={() => void handleClaim()}
                    className="rounded-lg border px-4 py-2 text-sm text-gray-700 disabled:opacity-50 dark:border-gray-600 dark:text-white"
                  >
                    Claim Review
                  </button>
                </div>
              )}

              {/* Approve and Reject: only for IN_REVIEW applications */}
              {isInReview && (
                <div className="mt-6 border-t pt-5 dark:border-gray-700">
                  <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    {/* Review remarks (required for rejection) */}
                    Review remarks (required for approval and rejection)
                  </label>

                  <textarea
                    value={remarks}
                    onChange={(event) => setRemarks(event.target.value)}
                    placeholder="Enter review remarks or rejection reason..."
                    rows={3}
                    disabled={processing || loading}
                    className="w-full rounded-lg border border-gray-300 bg-transparent p-3 text-sm text-gray-900 outline-none    focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color-soft)] focus:outline-none    dark:border-gray-600 dark:text-white"
                  />

                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      type="button"
                      disabled={processing || loading}
                      onClick={() => void handleDecision('APPROVED')}
                      className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm text-white disabled:opacity-50"
                    >
                      <CheckCircle size={16} />
                      Approve
                    </button>

                    <button
                      type="button"
                      disabled={processing || loading || !remarks.trim()}
                      onClick={() => void handleDecision('REJECTED')}
                      className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm text-white disabled:opacity-50"
                    >
                      <XCircle size={16} />
                      Reject
                    </button>
                  </div>

                  {processing && <p className="mt-3 text-sm text-gray-500">Processing...</p>}
                </div>
              )}

              {error && <p className="mt-3 text-sm text-red-500">{error}</p>}
            </>
          )}
        </div>
      </div>

      {/* Document Viewer */}
      {document && (
        <KycDocumentViewer
          helperId={helperId}
          documentId={document.id}
          documentName={document.name}
          onClose={() => setDocument(null)}
        />
      )}
    </>
  )
}
