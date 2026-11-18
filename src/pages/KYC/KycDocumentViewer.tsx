import { useEffect, useState } from 'react'
import { CheckCircle, FileText, X, XCircle } from 'lucide-react'

import type { KycApplication } from './kyc.types'
import KycStatusBadge from './KycStatusBadge'
import { getKycDocument, type KycDecisionRequest } from '../../services/kycService'

interface Props {
  application: KycApplication | null
  documentId?: string
  details: unknown
  history: unknown
  detailsLoading: boolean
  detailsError: string
  actionError: string
  isSubmitting: boolean
  onClose: () => void
  onDecision: (decision: KycDecisionRequest['decision'], reason: string) => Promise<void>
}

export default function KycDocumentViewer({
  application,
  documentId,
  details,
  history,
  detailsLoading,
  detailsError,
  actionError,
  isSubmitting,
  onClose,
  onDecision,
}: Props) {
  const [documentUrl, setDocumentUrl] = useState('')
  const [contentType, setContentType] = useState('')
  const [documentLoading, setDocumentLoading] = useState(false)
  const [documentError, setDocumentError] = useState('')
  const [reason, setReason] = useState('')
  const helperId = application?.helperId

  useEffect(() => {
    setReason('')
  }, [application?.id])

  useEffect(() => {
    if (!helperId || !documentId) {
      setDocumentUrl('')
      setContentType('')
      setDocumentLoading(false)
      setDocumentError('')
      return
    }

    let active = true
    let objectUrl: string | undefined

    const fetchDocument = async () => {
      try {
        setDocumentLoading(true)
        setDocumentError('')

        const response = await getKycDocument(helperId, documentId)
        if (!active) return

        const headerContentType = response.headers['content-type']
        const type = typeof headerContentType === 'string' ? headerContentType : response.data.type
        const blob =
          response.data instanceof Blob ? response.data : new Blob([response.data], { type })

        objectUrl = URL.createObjectURL(blob)
        setContentType(type)
        setDocumentUrl(objectUrl)
      } catch (error) {
        console.error('KYC document API error:', error)
        if (active) setDocumentError('Unable to load the submitted document.')
      } finally {
        if (active) setDocumentLoading(false)
      }
    }

    void fetchDocument()

    return () => {
      active = false
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [documentId, helperId])

  if (!application) return null

  const submitDecision = (decision: KycDecisionRequest['decision']) => {
    void onDecision(decision, reason.trim())
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="kyc-application-title"
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b p-5">
          <div>
            <h2 id="kyc-application-title" className="text-xl font-semibold text-gray-800">
              KYC Application Details
            </h2>
            <p className="mt-1 text-sm text-gray-500">Review helper information and documents.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="rounded-lg p-2 hover:bg-gray-100 disabled:opacity-50"
            aria-label="Close details"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-800">Helper Information</h3>
            <KycStatusBadge status={application.status} />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <p className="text-sm text-gray-500">Application ID</p>
              <p className="mt-1 font-medium">{application.id}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Helper ID</p>
              <p className="mt-1 font-medium">{application.helperId}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Helper Name</p>
              <p className="mt-1 font-medium">{application.helperName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="mt-1 font-medium">{application.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Phone</p>
              <p className="mt-1 font-medium">{application.phone}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Document Type</p>
              <p className="mt-1 font-medium">{application.documentType}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Submitted Date</p>
              <p className="mt-1 font-medium">{application.submittedDate}</p>
            </div>
          </div>

          <section className="rounded-xl border border-gray-200 p-5">
            <h3 className="mb-3 font-semibold text-gray-800">Submitted Document</h3>
            {documentLoading && <p className="text-gray-500">Loading document...</p>}
            {documentError && <p className="text-red-600">{documentError}</p>}
            {!documentId && !documentLoading && (
              <p className="text-gray-500">No document ID was returned for this application.</p>
            )}
            {documentUrl && contentType.startsWith('image/') && (
              <img
                src={documentUrl}
                alt="Submitted KYC document"
                className="max-h-[500px] max-w-full object-contain"
              />
            )}
            {documentUrl && contentType.includes('application/pdf') && (
              <iframe
                src={documentUrl}
                title="Submitted KYC document"
                className="h-[500px] w-full"
              />
            )}
            {documentUrl &&
              !contentType.startsWith('image/') &&
              !contentType.includes('application/pdf') && (
                <a
                  href={documentUrl}
                  download
                  className="inline-flex items-center gap-2 text-blue-600 hover:underline"
                >
                  <FileText size={20} />
                  Download submitted document
                </a>
              )}
          </section>

          <section className="rounded-xl border border-gray-200 p-5">
            <h3 className="mb-3 font-semibold text-gray-800">Submitted KYC Details</h3>
            {detailsLoading && <p className="text-gray-500">Loading application details...</p>}
            {detailsError && <p className="text-red-600">{detailsError}</p>}
            {!detailsLoading && details !== null && (
              <pre className="max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-gray-50 p-4 text-sm">
                {JSON.stringify(details, null, 2)}
              </pre>
            )}
          </section>

          <section className="rounded-xl border border-gray-200 p-5">
            <h3 className="mb-3 font-semibold text-gray-800">Review History</h3>
            {detailsLoading && <p className="text-gray-500">Loading review history...</p>}
            {!detailsLoading && history !== null && (
              <pre className="max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-gray-50 p-4 text-sm">
                {JSON.stringify(history, null, 2)}
              </pre>
            )}
            {!detailsLoading && history === null && !detailsError && (
              <p className="text-gray-500">No review history is available.</p>
            )}
          </section>

          {application.status === 'Pending' && (
            <section>
              <label htmlFor="kyc-decision-reason" className="mb-2 block font-medium text-gray-700">
                Decision reason
              </label>
              <textarea
                id="kyc-decision-reason"
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                rows={3}
                required
                className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter the reason to record with this decision"
              />
            </section>
          )}

          {actionError && <p className="text-sm text-red-600">{actionError}</p>}
        </div>

        {application.status === 'Pending' && (
          <div className="flex flex-wrap justify-end gap-3 border-t p-5">
            <button
              type="button"
              onClick={() => submitDecision('REJECTED')}
              disabled={isSubmitting || !reason.trim()}
              className="flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <XCircle size={17} />
              {isSubmitting ? 'Submitting...' : 'Reject'}
            </button>
            <button
              type="button"
              onClick={() => submitDecision('APPROVED')}
              disabled={isSubmitting || !reason.trim()}
              className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <CheckCircle size={17} />
              {isSubmitting ? 'Submitting...' : 'Approve'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
