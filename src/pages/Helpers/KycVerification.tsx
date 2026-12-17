// import { useCallback, useEffect, useMemo, useState } from 'react'
// import { RefreshCw, ShieldCheck } from 'lucide-react'

// import KycStats from '../KYC/KycStats'
// import KycFilters from '../KYC/KycFilters'
// import KycTable from '../KYC/KycTable'

// import KycDetails from './KycDetails'

// import { getKycApplications } from '../../services/kycService'

// import type { KycApplication } from '../KYC/kyc.types'

// // Safely check whether a value is an object.
// function isRecord(value: unknown): value is Record<string, unknown> {
//   return typeof value === 'object' && value !== null && !Array.isArray(value)
// }

// // Safely convert API values into strings.
// function getString(value: unknown, fallback = ''): string {
//   return typeof value === 'string' || typeof value === 'number' ? String(value) : fallback
// }

// // Extract and format KYC applications from the API response.
// function extractApplications(response: unknown): KycApplication[] {
//   let data: unknown = response

//   // Handle Axios response format.
//   if (isRecord(data) && 'data' in data) {
//     data = data.data
//   }

//   // Handle nested API response format.
//   if (isRecord(data) && 'data' in data) {
//     data = data.data
//   }

//   let records: unknown[] = []

//   if (Array.isArray(data)) {
//     records = data
//   } else if (isRecord(data)) {
//     const possibleRecords = data.content ?? data.applications ?? data.items ?? data.records

//     if (Array.isArray(possibleRecords)) {
//       records = possibleRecords
//     }
//   }

//   return records.filter(isRecord).map((item) => {
//     const documents = Array.isArray(item.documents) ? item.documents : []

//     const firstDocument = documents.find(isRecord)

//     return {
//       id: getString(item.id ?? item.applicationId ?? item.helperId),
//       helperId: getString(item.helperId ?? item.id),
//       helperName: getString(item.helperName ?? item.name, 'Unknown Helper'),
//       email: getString(item.email),
//       phone: getString(item.phone ?? item.mobileNumber),
//       documentType: getString(item.documentType ?? firstDocument?.documentType, 'KYC Documents'),
//       submittedDate: getString(item.submittedDate ?? item.createdAt),
//       status: getString(item.status, 'PENDING').toUpperCase(),
//       documents,
//     } as KycApplication
//   })
// }

// export default function KycVerification() {
//   const [applications, setApplications] = useState<KycApplication[]>([])
//   const [selectedApplication, setSelectedApplication] = useState<KycApplication | null>(null)

//   const [search, setSearch] = useState('')
//   const [status, setStatus] = useState('ALL')

//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState('')

//   // Fetch KYC applications.
//   const fetchApplications = useCallback(async () => {
//     try {
//       setLoading(true)
//       setError('')

//       const response = await getKycApplications()

//       setApplications(extractApplications(response))
//     } catch (err) {
//       console.error('KYC applications error:', err)
//       setError('Unable to load KYC applications.')
//     } finally {
//       setLoading(false)
//     }
//   }, [])

//   useEffect(() => {
//     void fetchApplications()
//   }, [fetchApplications])

//   // Search and filter applications.
//   const filteredApplications = useMemo(() => {
//     return applications.filter((application) => {
//       const searchValue = search.toLowerCase()

//       const matchesSearch = [application.helperName, application.email, application.helperId].some(
//         (value) => value.toLowerCase().includes(searchValue),
//       )

//       const matchesStatus = status === 'ALL' || application.status === status

//       return matchesSearch && matchesStatus
//     })
//   }, [applications, search, status])

//   return (
//     <div className="min-h-screen space-y-6 bg-gray-50 p-4 dark:bg-gray-950 md:p-6">
//       {/* Header */}
//       <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//         <div className="flex items-center gap-3">
//           <div className="rounded-xl bg-blue-100 p-3 dark:bg-blue-900/30">
//             <ShieldCheck className="text-blue-600 dark:text-blue-400" size={27} />
//           </div>

//           <div>
//             <h1 className="text-2xl font-bold text-gray-900 dark:text-white">KYC Verification</h1>

//             <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
//               Review and verify helper identity documents.
//             </p>
//           </div>
//         </div>

//         <button
//           type="button"
//           onClick={() => void fetchApplications()}
//           disabled={loading}
//           className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
//         >
//           <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
//           Refresh
//         </button>
//       </div>

//       {/* Statistics */}
//       <KycStats applications={applications} />

//       {/* Filters */}
//       <KycFilters
//         search={search}
//         status={status}
//         onSearchChange={setSearch}
//         onStatusChange={setStatus}
//       />

//       {/* Applications */}
//       <div className="space-y-4">
//         <div>
//           <h2 className="text-lg font-semibold text-gray-900 dark:text-white">KYC Applications</h2>

//           <p className="text-sm text-gray-500">{filteredApplications.length} applications found</p>
//         </div>

//         {loading ? (
//           <div className="rounded-xl border bg-white p-12 text-center dark:border-gray-700 dark:bg-gray-800">
//             <RefreshCw className="mx-auto animate-spin text-blue-500" />

//             <p className="mt-3 text-sm text-gray-500">Loading applications...</p>
//           </div>
//         ) : error ? (
//           <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-900 dark:bg-red-950/30">
//             <p className="text-sm text-red-600 dark:text-red-400">{error}</p>

//             <button
//               type="button"
//               onClick={() => void fetchApplications()}
//               className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm text-white"
//             >
//               Try Again
//             </button>
//           </div>
//         ) : (
//           <KycTable applications={filteredApplications} onView={setSelectedApplication} />
//         )}
//       </div>

//       {/* Details Modal */}
//       {selectedApplication && (
//         <KycDetails
//           application={selectedApplication}
//           onClose={() => setSelectedApplication(null)}
//           onUpdated={() => void fetchApplications()}
//         />
//       )}
//     </div>
//   )
// }

import { useCallback, useEffect, useMemo, useState } from 'react'
import { RefreshCw, ShieldCheck } from 'lucide-react'

import KycStats from '../KYC/KycStats'
import KycFilters from '../KYC/KycFilters'
import KycTable from '../KYC/KycTable'
import KycDetails from './KycDetails'

// import { getKycApplications, getKycErrorMessage } from '../../services/kycService'
import { getKycApplications, getKycDetails, getKycErrorMessage } from '../../services/kycService'

import type { KycApplication } from '../KYC/kyc.types'

// Check whether API data is an object.
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

// Safely convert API values into strings.
function getString(value: unknown, fallback = ''): string {
  if (typeof value === 'string' || typeof value === 'number') {
    return String(value)
  }

  return fallback
}

// Safely convert API values into numbers.
function getNumber(value: unknown): number {
  const number = Number(value)
  return Number.isFinite(number) ? number : 0
}

// Extract KYC applications from the backend response.
function extractApplications(response: unknown): KycApplication[] {
  let data: unknown = response

  // Handle Axios response.
  if (isRecord(data) && 'data' in data) {
    data = data.data
  }

  // Handle nested backend response.
  if (isRecord(data) && 'data' in data) {
    data = data.data
  }

  // Find application records.
  let records: unknown[] = []

  if (Array.isArray(data)) {
    records = data
  } else if (isRecord(data)) {
    const possibleRecords = data.content ?? data.applications ?? data.items ?? data.records

    if (Array.isArray(possibleRecords)) {
      records = possibleRecords
    }
  }

  // Convert backend snake_case data into KYC application objects.
  //   return records.filter(isRecord).map((item) => {
  //     const documents: KycApplication['documents'] = Array.isArray(item.documents)
  //       ? item.documents.filter(isRecord).map((document) => ({
  //           document_id: getString(document.document_id),
  //           document_type: getString(document.document_type),
  //           document_name: getString(document.document_name),
  //           file_name: getString(document.file_name),
  //         }))
  //       : []

  //     const rawStatus = getString(item.status).toUpperCase()

  //     // const status: KycApplication['status'] =
  //     //   rawStatus === 'APPROVED' || rawStatus === 'REJECTED' || rawStatus === 'PENDING_APPROVAL'
  //     //     ? rawStatus
  //     //     : 'PENDING_APPROVAL'

  //     const status: KycApplication['status'] =
  //       rawStatus === 'APPROVED'
  //         ? 'APPROVED'
  //         : rawStatus === 'REJECTED'
  //           ? 'REJECTED'
  //           : rawStatus === 'DRAFT'
  //             ? 'DRAFT'
  //             : rawStatus === 'IN_REVIEW'
  //               ? 'IN_REVIEW'
  //               : 'SUBMITTED'

  //     return {
  //       helper_id: getString(item.helper_id),
  //       full_legal_name: getString(item.full_legal_name, 'Unknown Helper'),
  //       submitted_at: getString(item.submitted_at),

  //       version: getNumber(item.version),
  //       submission_number: getNumber(item.submission_number),

  //       status,

  //       personal_information: isRecord(item.personal_information) ? item.personal_information : {},

  //       selected_categories: Array.isArray(item.selected_categories) ? item.selected_categories : [],

  //       documents,

  //       review_history: Array.isArray(item.review_history)
  //         ? item.review_history.filter(isRecord)
  //         : [],

  //       // email: getString(item.email),
  //       // phone: getString(item.phone),

  // const personalInfo = isRecord(item.personal_information)
  //   ? item.personal_information
  //   : {}

  // const email = getString(
  //   item.email ?? personalInfo.email ?? personalInfo.email_address,
  // )

  // const phone = getString(
  //   item.phone ?? personalInfo.phone ?? personalInfo.mobile_number,
  // )

  //     }
  //   })

  return records.filter(isRecord).map((item) => {
    console.log('COMPLETE KYC ITEM:', JSON.stringify(item, null, 2))

    // console.log('KYC ITEM:', item)
    // console.log('AVAILABLE FIELDS:', Object.keys(item))
    // console.log('EMAIL:', item.email)
    // console.log('PERSONAL INFORMATION:', item.personal_information)
    // console.log('DOCUMENTS:', item.documents)

    const documents: KycApplication['documents'] = Array.isArray(item.documents)
      ? item.documents.filter(isRecord).map((document) => ({
          document_id: getString(document.document_id),
          document_type: getString(document.document_type),
          document_name: getString(document.document_name),
          file_name: getString(document.file_name),
        }))
      : []

    const rawStatus = getString(item.status).toUpperCase()

    const status: KycApplication['status'] =
      rawStatus === 'APPROVED'
        ? 'APPROVED'
        : rawStatus === 'REJECTED'
          ? 'REJECTED'
          : rawStatus === 'DRAFT'
            ? 'DRAFT'
            : rawStatus === 'IN_REVIEW'
              ? 'IN_REVIEW'
              : 'SUBMITTED'

    // Extract personal information
    const personalInfo = isRecord(item.personal_information) ? item.personal_information : {}

    // Extract email
    const email = getString(item.email ?? personalInfo.email ?? personalInfo.email_address)

    // Extract phone
    const phone = getString(item.phone ?? personalInfo.phone ?? personalInfo.mobile_number)

    // Return formatted application
    return {
      helper_id: getString(item.helper_id),
      full_legal_name: getString(item.full_legal_name, 'Unknown Helper'),
      submitted_at: getString(item.submitted_at),

      version: getNumber(item.version),
      submission_number: getNumber(item.submission_number),

      status,

      personal_information: personalInfo,

      selected_categories: Array.isArray(item.selected_categories) ? item.selected_categories : [],

      documents,

      review_history: Array.isArray(item.review_history)
        ? item.review_history.filter(isRecord)
        : [],

      email,
      phone,
    }
  })
}

export default function KycVerification() {
  // Store KYC applications.
  const [applications, setApplications] = useState<KycApplication[]>([])

  // Store selected application.
  const [selectedApplication, setSelectedApplication] = useState<KycApplication | null>(null)

  // Search and filter states.
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('ALL')

  // Loading and error states.
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch applications from backend.
  const fetchApplications = useCallback(async () => {
    try {
      setLoading(true)
      setError('')

      // const response = await getKycApplications()
      //       const response = await getKycApplications()

      // console.log('API014 FULL RESPONSE:', response.data)

      // const formattedApplications = extractApplications(response)

      // console.log('FORMATTED KYC APPLICATIONS:', formattedApplications)

      // setApplications(formattedApplications)

      const response = await getKycApplications()

      const formattedApplications = extractApplications(response)

      // Fetch detailed information for each helper
      const applicationsWithDetails = await Promise.all(
        formattedApplications.map(async (application) => {
          try {
            const detailsResponse = await getKycDetails(application.helper_id)

            let details: unknown = detailsResponse.data

            // Handle an optional nested data response
            if (isRecord(details) && isRecord(details.data)) {
              details = details.data
            }

            if (!isRecord(details)) {
              return application
            }

            const personalInfo = isRecord(details.personal_information)
              ? details.personal_information
              : {}

            const documents: KycApplication['documents'] = Array.isArray(details.documents)
              ? details.documents.filter(isRecord).map((document) => ({
                  document_id: getString(document.document_id),
                  document_type: getString(document.document_type),
                  document_name: getString(document.document_name),
                  file_name: getString(document.file_name),
                }))
              : application.documents

            return {
              ...application,
              phone: getString(details.registered_mobile),
              email: getString(details.email ?? personalInfo.email ?? personalInfo.email_address),
              documents,
            }
          } catch (error) {
            console.error(`Failed to fetch KYC details for helper ${application.helper_id}:`, error)

            return application
          }
        }),
      )

      console.log('APPLICATIONS WITH DETAILS:', applicationsWithDetails)

      setApplications(applicationsWithDetails)
    } catch (err: unknown) {
      console.error('KYC applications error:', err)

      setError(getKycErrorMessage(err, 'Unable to load KYC applications.'))
    } finally {
      setLoading(false)
    }
  }, [])

  // Load applications when page opens.
  useEffect(() => {
    void fetchApplications()
  }, [fetchApplications])

  // Search and filter applications.
  const filteredApplications = useMemo(() => {
    return applications.filter((application) => {
      const searchValue = search.toLowerCase()

      const matchesSearch = [
        application.full_legal_name,
        application.helper_id,
        application.email ?? '',
      ].some((value) => value.toLowerCase().includes(searchValue))

      const matchesStatus = status === 'ALL' || application.status === status

      return matchesSearch && matchesStatus
    })
  }, [applications, search, status])

  return (
    <div className="min-h-screen space-y-6 bg-gray-50 p-4 dark:bg-gray-950 md:p-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-primary-soft">
            <ShieldCheck className="text-primary" size={27} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">KYC Verification</h1>

            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Review and verify helper identity documents.
            </p>
          </div>
        </div>

        {/* Refresh Button */}
        {/* <button
          type="button"
          onClick={() => void fetchApplications()}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
        >
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button> */}

        <button
          type="button"
          onClick={() => void fetchApplications()}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 disabled:opacity-50 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:hover:bg-slate-700"
        >
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {/* KYC Statistics */}
      <KycStats applications={applications} />

      {/* Search and Status Filters */}
      <KycFilters
        search={search}
        status={status}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
      />

      {/* KYC Applications */}
      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">KYC Applications</h2>

          <p className="text-sm text-gray-500">{filteredApplications.length} applications found</p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="rounded-xl border bg-white p-12 text-center dark:border-gray-700 dark:bg-gray-800">
            <RefreshCw className="mx-auto animate-spin text-primary" />

            <p className="mt-3 text-sm text-gray-500">Loading applications...</p>
          </div>
        ) : error ? (
          /* Error State */
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-900 dark:bg-red-950/30">
            <p className="text-sm text-red-600 dark:text-red-400">{error}</p>

            <button
              type="button"
              onClick={() => void fetchApplications()}
              className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm text-white"
            >
              Try Again
            </button>
          </div>
        ) : (
          /* Application Table */
          <KycTable applications={filteredApplications} onView={setSelectedApplication} />
        )}
      </div>

      {/* KYC Details Modal */}
      {selectedApplication && (
        <KycDetails
          application={selectedApplication}
          onClose={() => setSelectedApplication(null)}
          onUpdated={() => void fetchApplications()}
        />
      )}
    </div>
  )
}
