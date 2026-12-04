import { useEffect, useState } from 'react'
import {
  AlertCircle,
  Calendar,
  CheckCircle,
  Download,
  FileText,
  Mail,
  Phone,
  User,
  X,
  XCircle,
} from 'lucide-react'
import type { KycApplication } from './kyc.types'
import KycStatusBadge from './KycStatusBadge'
import { getKycDocument, type KycDecisionRequest } from '../../services/kycService'

interface KycDocumentViewerProps {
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

const formatSubmittedDate = (value?: string) => {
  if (!value) return '-'
  if (value === 'Not provided') return value
  const parsed = Date.parse(value)
  return Number.isNaN(parsed) ? value : new Date(parsed).toLocaleDateString()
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
}: KycDocumentViewerProps) {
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
    if (!application) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isSubmitting) {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [application, isSubmitting, onClose])

  useEffect(() => {
    if (!helperId || !documentId) {
      setDocumentUrl(application?.documentUrl ?? '')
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
  }, [application?.documentUrl, documentId, helperId])

  if (!application) return null

  const submitDecision = (decision: KycDecisionRequest['decision']) => {
    void onDecision(decision, reason.trim())
  }

  const isImage =
    contentType.startsWith('image/') || /\.(png|jpg|jpeg|webp|gif)(\?.*)?$/i.test(documentUrl || '')
  const isPdf = contentType.includes('application/pdf') || /\.pdf(\?.*)?$/i.test(documentUrl || '')

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="kyc-application-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isSubmitting) onClose()
      }}
    >
      <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-2xl dark:bg-gray-800">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
          <div>
            <h2
              id="kyc-application-title"
              className="text-xl font-bold text-gray-900 dark:text-white"
            >
              KYC Application Details
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Review helper information and documents.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close details"
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 disabled:opacity-50 dark:text-gray-400 dark:hover:bg-gray-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          {/* Helper Information */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                Helper Information
              </h3>
              <KycStatusBadge status={application.status} />
            </div>

            <div className="grid grid-cols-1 gap-4 rounded-xl bg-gray-50 p-4 dark:bg-gray-900 sm:grid-cols-2">
              <div className="flex items-center gap-3">
                <User className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Helper Name</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {application.helperName}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Application / Helper ID
                  </p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {application.id} / {application.helperId}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Email</p>
                  <p className="break-all font-medium text-gray-900 dark:text-white">
                    {application.email || '-'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Phone</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {application.phone || '-'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Submitted Date</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {formatSubmittedDate(application.submittedDate)}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Submitted Document */}
          <section className="rounded-xl border border-gray-200 p-5 dark:border-gray-700">
            <h3 className="mb-3 text-base font-semibold text-gray-900 dark:text-white">
              Submitted Document
            </h3>

            <div className="mb-4 flex items-center gap-3 rounded-xl border border-gray-200 p-4 dark:border-gray-700">
              <FileText className="h-8 w-8 text-blue-500" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  {application.documentType || 'KYC Document'}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Verification document</p>
              </div>
            </div>

            <div className="flex min-h-48 items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-900">
              {documentLoading && (
                <p className="text-sm text-gray-500 dark:text-gray-400">Loading document...</p>
              )}

              {!documentLoading && documentError && (
                <p className="text-sm text-red-600 dark:text-red-400">{documentError}</p>
              )}

              {!documentLoading && !documentError && !documentId && !documentUrl && (
                <div className="text-center">
                  <AlertCircle className="mx-auto mb-2 h-10 w-10 text-amber-500" />
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    No document ID was returned for this application.
                  </p>
                </div>
              )}

              {!documentLoading && !documentError && documentUrl && isImage && (
                <img
                  src={documentUrl}
                  alt="Submitted KYC document"
                  className="max-h-[450px] max-w-full rounded-lg object-contain"
                />
              )}

              {!documentLoading && !documentError && documentUrl && isPdf && (
                <iframe
                  src={documentUrl}
                  title="Submitted KYC document"
                  className="h-[450px] w-full rounded-lg"
                />
              )}

              {!documentLoading && !documentError && documentUrl && !isImage && !isPdf && (
                <a
                  href={documentUrl}
                  download
                  className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
                >
                  <Download className="h-4 w-4" />
                  Download submitted document
                </a>
              )}
            </div>
          </section>

          {/* Submitted KYC Details */}
          <section className="rounded-xl border border-gray-200 p-5 dark:border-gray-700">
            <h3 className="mb-3 text-base font-semibold text-gray-900 dark:text-white">
              Submitted KYC Details
            </h3>
            {detailsLoading && (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Loading application details...
              </p>
            )}
            {detailsError && (
              <p className="text-sm text-red-600 dark:text-red-400">{detailsError}</p>
            )}
            {!detailsLoading && details !== null && (
              <pre className="max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-gray-50 p-4 text-sm text-gray-800 dark:bg-gray-900 dark:text-gray-200">
                {JSON.stringify(details, null, 2)}
              </pre>
            )}
            {detailsError && (
              <p className="text-sm text-red-600 dark:text-red-400">{detailsError}</p>
            )}
            {!detailsLoading && details !== null && (
              <pre className="max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-gray-50 p-4 text-sm text-gray-800 dark:bg-gray-900 dark:text-gray-200">
                {JSON.stringify(details, null, 2)}
              </pre>
            )}
          </section>

          {/* Review History */}
          <section className="rounded-xl border border-gray-200 p-5 dark:border-gray-700">
            <h3 className="mb-3 text-base font-semibold text-gray-900 dark:text-white">
              Review History
            </h3>
            {detailsLoading && (
              <p className="text-sm text-gray-500 dark:text-gray-400">Loading review history...</p>
            )}
            {!detailsLoading && history !== null && (
              <pre className="max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-gray-50 p-4 text-sm text-gray-800 dark:bg-gray-900 dark:text-gray-200">
                {JSON.stringify(history, null, 2)}
              </pre>
            )}
            {!detailsLoading && history === null && !detailsError && (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                No review history is available.
              </p>
            )}
          </section>

          {application.status === 'Pending' && (
            <section>
              <label
                htmlFor="kyc-decision-reason"
                className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Decision reason
              </label>
              <textarea
                id="kyc-decision-reason"
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                rows={3}
                required
                className="w-full rounded-lg border border-gray-300 bg-white p-3 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                placeholder="Enter the reason to record with this decision"
              />
            </section>
          )}

          {actionError && <p className="text-sm text-red-600 dark:text-red-400">{actionError}</p>}
        </div>

        {application.status === 'Pending' && (
          <div className="flex flex-wrap justify-end gap-3 border-t border-gray-200 p-5 dark:border-gray-700">
            <button
              type="button"
              onClick={() => submitDecision('REJECTED')}
              disabled={isSubmitting || !reason.trim()}
              className="inline-flex items-center gap-2 rounded-lg border border-red-300 px-5 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-900/20"
            >
              <XCircle className="h-5 w-5" />
              {isSubmitting ? 'Submitting...' : 'Reject'}
            </button>
            <button
              type="button"
              onClick={() => submitDecision('APPROVED')}
              disabled={isSubmitting || !reason.trim()}
              className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <CheckCircle className="h-5 w-5" />
              {isSubmitting ? 'Submitting...' : 'Approve'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
