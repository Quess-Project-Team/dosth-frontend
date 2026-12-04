import { useEffect, useState } from 'react'

import KycStats from '../KYC/KycStats'
import KycFilters from '../KYC/KycFilters'
import KycTable from '../KYC/KycTable'
import KycDocumentViewer from '../KYC/KycDocumentViewer'
import type { KycApplication, KycFilterStatus, KycStatus } from '../KYC/kyc.types'
import {
  claimKycReview,
  getKycApplications,
  getKycDetails,
  getKycHistory,
  submitKycDecision,
  type KycDecisionRequest,
} from '../../services/kycService'

const PAGE_SIZE = 10
type JsonRecord = Record<string, unknown>

const asRecord = (value: unknown): JsonRecord | undefined =>
  value !== null && typeof value === 'object' && !Array.isArray(value)
    ? (value as JsonRecord)
    : undefined

const firstText = (...values: unknown[]): string | undefined => {
  const value = values.find(
    (candidate) =>
      (typeof candidate === 'string' && candidate.trim().length > 0) ||
      (typeof candidate === 'number' && Number.isFinite(candidate)),
  )

  return value === undefined ? undefined : String(value)
}

const normalizeStatus = (value: unknown): KycStatus => {
  switch (firstText(value)?.toUpperCase()) {
    case 'APPROVED':
      return 'Approved'
    case 'REJECTED':
      return 'Rejected'
    default:
      return 'Pending'
  }
}

const normalizeApplication = (value: unknown): KycApplication => {
  const record = asRecord(value)
  const helper = asRecord(record?.helper)
  const documents = Array.isArray(record?.documents) ? record.documents : []
  const document = asRecord(documents[0])
  const helperId = firstText(record?.helperId, helper?.id)
  const id = firstText(record?.applicationId, record?.kycApplicationId, record?.id, helperId)

  if (!id || !helperId) {
    throw new Error('A KYC queue item is missing its application ID or helper ID.')
  }

  return {
    id,
    helperId,
    helperName: firstText(record?.helperName, helper?.name, record?.name) ?? 'Not provided',
    email: firstText(record?.email, helper?.email) ?? 'Not provided',
    phone: firstText(record?.phone, helper?.phone) ?? 'Not provided',
    documentType:
      firstText(record?.documentType, document?.documentType, document?.type) ?? 'Not provided',
    documentId: firstText(record?.documentId, document?.documentId, document?.id),
    submittedDate:
      firstText(record?.submittedDate, record?.submissionDate, record?.submittedAt) ??
      'Not provided',
    status: normalizeStatus(record?.status),
  }
}

const parseApplicationPage = (payload: unknown) => {
  const record = asRecord(payload)
  const page = asRecord(record?.data) ?? record
  const items = Array.isArray(payload)
    ? payload
    : Array.isArray(page?.content)
      ? page.content
      : Array.isArray(page?.applications)
        ? page.applications
        : Array.isArray(page?.data)
          ? page.data
          : undefined

  if (!items) {
    throw new Error('The KYC applications API returned an unsupported response.')
  }

  const totalElements = typeof page?.totalElements === 'number' ? page.totalElements : items.length
  const totalPages =
    typeof page?.totalPages === 'number' ? page.totalPages : Math.ceil(totalElements / PAGE_SIZE)

  return {
    applications: items.map(normalizeApplication),
    totalElements,
    totalPages,
  }
}

const findDocumentId = (value: unknown): string | undefined => {
  const record = asRecord(value)
  const details = asRecord(record?.data) ?? asRecord(record?.kyc) ?? record
  const documents = Array.isArray(details?.documents) ? details.documents : []
  const document = asRecord(documents[0])

  return firstText(details?.documentId, document?.documentId, document?.id)
}

export default function KycVerification() {
  const [applications, setApplications] = useState<KycApplication[]>([])
  const [totalApplications, setTotalApplications] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [page, setPage] = useState(0)
  const [refreshKey, setRefreshKey] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<KycFilterStatus>('All')
  const [selectedApplication, setSelectedApplication] = useState<KycApplication | null>(null)
  const [details, setDetails] = useState<unknown>(null)
  const [history, setHistory] = useState<unknown>(null)
  const [detailsLoading, setDetailsLoading] = useState(false)
  const [detailsError, setDetailsError] = useState('')
  const [actionError, setActionError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    let active = true

    const fetchApplications = async () => {
      try {
        setIsLoading(true)
        setErrorMessage('')

        const response = await getKycApplications({ page, size: PAGE_SIZE })
        const result = parseApplicationPage(response.data)

        if (active) {
          setApplications(result.applications)
          setTotalApplications(result.totalElements)
          setTotalPages(result.totalPages)
        }
      } catch (error) {
        console.error('KYC applications API error:', error)
        if (active) {
          setErrorMessage('Unable to load KYC applications. Please try again.')
        }
      } finally {
        if (active) setIsLoading(false)
      }
    }

    void fetchApplications()
    return () => {
      active = false
    }
  }, [page, refreshKey])

  useEffect(() => {
    if (!selectedApplication) return

    let active = true
    setDetails(null)
    setHistory(null)
    setDetailsError('')
    setDetailsLoading(true)

    const loadDetails = async () => {
      const [detailsResult, historyResult] = await Promise.allSettled([
        getKycDetails(selectedApplication.helperId),
        getKycHistory(selectedApplication.helperId),
      ])

      if (!active) return

      if (detailsResult.status === 'fulfilled') {
        setDetails(detailsResult.value.data)
      } else {
        console.error('KYC details API error:', detailsResult.reason)
        setDetailsError('Unable to load KYC details.')
      }

      if (historyResult.status === 'fulfilled') {
        setHistory(historyResult.value.data)
      } else {
        console.error('KYC history API error:', historyResult.reason)
        setDetailsError((current) =>
          current ? `${current} Unable to load review history.` : 'Unable to load review history.',
        )
      }

      setDetailsLoading(false)
    }

    void loadDetails()
    return () => {
      active = false
    }
  }, [selectedApplication])

  const pending = applications.filter((item) => item.status === 'Pending').length
  const approved = applications.filter((item) => item.status === 'Approved').length
  const rejected = applications.filter((item) => item.status === 'Rejected').length

  const filteredApplications = applications.filter((item) => {
    const searchValue = search.toLowerCase()
    const matchesSearch =
      item.helperName.toLowerCase().includes(searchValue) ||
      item.email.toLowerCase().includes(searchValue) ||
      item.phone.toLowerCase().includes(searchValue) ||
      item.id.toLowerCase().includes(searchValue) ||
      item.helperId.toLowerCase().includes(searchValue)

    return matchesSearch && (status === 'All' || item.status === status)
  })

  const handleDecision = async (decision: KycDecisionRequest['decision'], reason: string) => {
    if (!selectedApplication) return

    try {
      setIsSubmitting(true)
      setActionError('')
      await claimKycReview(selectedApplication.helperId)
      await submitKycDecision(selectedApplication.helperId, { decision, reason })
      setSelectedApplication(null)
      setRefreshKey((current) => current + 1)
    } catch (error) {
      console.error('KYC decision API error:', error)
      setActionError('Unable to submit the KYC decision. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const closeViewer = () => {
    if (isSubmitting) return
    setSelectedApplication(null)
    setActionError('')
  }

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">KYC Verification</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Manage and verify helper identity documents.
        </p>
      </div>

      {isLoading && (
        <p className="text-sm text-blue-600 dark:text-blue-400">Loading KYC applications...</p>
      )}

      {!isLoading && errorMessage && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-700 dark:border-red-900/50 dark:bg-red-900/20 dark:text-red-400">
          <p>{errorMessage}</p>
          <button
            type="button"
            onClick={() => setRefreshKey((current) => current + 1)}
            className="mt-2 text-sm font-medium text-blue-600 underline dark:text-blue-400"
          >
            Try Again
          </button>
        </div>
      )}

      {!isLoading && !errorMessage && (
        <>
          <KycStats
            total={totalApplications}
            pending={pending}
            approved={approved}
            rejected={rejected}
          />

          <KycFilters
            search={search}
            onSearchChange={setSearch}
            status={status}
            onStatusChange={setStatus}
          />

          <KycTable applications={filteredApplications} onView={setSelectedApplication} />

          {totalPages > 1 && (
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Page {page + 1} of {totalPages} ({totalApplications} applications)
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={page === 0}
                  onClick={() => setPage((current) => Math.max(0, current - 1))}
                  className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={page + 1 >= totalPages}
                  onClick={() => setPage((current) => Math.min(totalPages - 1, current + 1))}
                  className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      )}

      <KycDocumentViewer
        application={selectedApplication}
        documentId={
          selectedApplication?.documentId ?? (details ? findDocumentId(details) : undefined)
        }
        details={details}
        history={history}
        detailsLoading={detailsLoading}
        detailsError={detailsError}
        actionError={actionError}
        isSubmitting={isSubmitting}
        onClose={closeViewer}
        onDecision={handleDecision}
      />
    </div>
  )
}
