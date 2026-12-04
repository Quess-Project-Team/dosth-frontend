// import { useCallback, useEffect, useMemo, useState } from 'react'
// import { RefreshCw, ShieldCheck } from 'lucide-react'

// import KycStats from '../KYC/KycStats'
// import KycFilters from '../KYC/KycFilters'
// import KycTable from '../KYC/KycTable'

// import KycDetails from './KycDetails'

// import { getKycApplications } from '../../services/kycService'

// import type { KycApplication } from '../KYC/kyc.types'

// // function extractApplications(response: any): KycApplication[] {
// function extractApplications(response: unknown): KycApplication[] {
//   const data = response?.data?.data ?? response?.data ?? response

//   const records = Array.isArray(data)
//     ? data
//     : (data?.content ?? data?.applications ?? data?.items ?? data?.records ?? [])

//   return records.map((item: any) => ({
//     id: String(item.id ?? item.applicationId ?? item.helperId),
//     helperId: String(item.helperId ?? item.id),
//     helperName: item.helperName ?? item.name ?? 'Unknown Helper',
//     email: item.email ?? '',
//     phone: item.phone ?? item.mobileNumber ?? '',
//     documentType: item.documentType ?? item.documents?.[0]?.documentType ?? 'KYC Documents',
//     submittedDate: item.submittedDate ?? item.createdAt ?? '',
//     status: String(item.status ?? 'PENDING').toUpperCase(),
//     documents: item.documents ?? [],
//   }))
// }

// export default function KycVerification() {
//   const [applications, setApplications] = useState<KycApplication[]>([])

//   const [selectedApplication, setSelectedApplication] = useState<KycApplication | null>(null)

//   const [search, setSearch] = useState('')
//   const [status, setStatus] = useState('ALL')

//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState('')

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

//   const filteredApplications = useMemo(() => {
//     return applications.filter((application) => {
//       const matchesSearch = [application.helperName, application.email, application.helperId].some(
//         (value) => value.toLowerCase().includes(search.toLowerCase()),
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

import { getKycApplications } from '../../services/kycService'

import type { KycApplication } from '../KYC/kyc.types'

// Safely check whether a value is an object.
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

// Safely convert API values into strings.
function getString(value: unknown, fallback = ''): string {
  return typeof value === 'string' || typeof value === 'number' ? String(value) : fallback
}

// Extract and format KYC applications from the API response.
function extractApplications(response: unknown): KycApplication[] {
  let data: unknown = response

  // Handle Axios response format.
  if (isRecord(data) && 'data' in data) {
    data = data.data
  }

  // Handle nested API response format.
  if (isRecord(data) && 'data' in data) {
    data = data.data
  }

  let records: unknown[] = []

  if (Array.isArray(data)) {
    records = data
  } else if (isRecord(data)) {
    const possibleRecords = data.content ?? data.applications ?? data.items ?? data.records

    if (Array.isArray(possibleRecords)) {
      records = possibleRecords
    }
  }

  return records.filter(isRecord).map((item) => {
    const documents = Array.isArray(item.documents) ? item.documents : []

    const firstDocument = documents.find(isRecord)

    return {
      id: getString(item.id ?? item.applicationId ?? item.helperId),
      helperId: getString(item.helperId ?? item.id),
      helperName: getString(item.helperName ?? item.name, 'Unknown Helper'),
      email: getString(item.email),
      phone: getString(item.phone ?? item.mobileNumber),
      documentType: getString(item.documentType ?? firstDocument?.documentType, 'KYC Documents'),
      submittedDate: getString(item.submittedDate ?? item.createdAt),
      status: getString(item.status, 'PENDING').toUpperCase(),
      documents,
    } as KycApplication
  })
}

export default function KycVerification() {
  const [applications, setApplications] = useState<KycApplication[]>([])
  const [selectedApplication, setSelectedApplication] = useState<KycApplication | null>(null)

  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('ALL')

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch KYC applications.
  const fetchApplications = useCallback(async () => {
    try {
      setLoading(true)
      setError('')

      const response = await getKycApplications()

      setApplications(extractApplications(response))
    } catch (err) {
      console.error('KYC applications error:', err)
      setError('Unable to load KYC applications.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void fetchApplications()
  }, [fetchApplications])

  // Search and filter applications.
  const filteredApplications = useMemo(() => {
    return applications.filter((application) => {
      const searchValue = search.toLowerCase()

      const matchesSearch = [application.helperName, application.email, application.helperId].some(
        (value) => value.toLowerCase().includes(searchValue),
      )

      const matchesStatus = status === 'ALL' || application.status === status

      return matchesSearch && matchesStatus
    })
  }, [applications, search, status])

  return (
    <div className="min-h-screen space-y-6 bg-gray-50 p-4 dark:bg-gray-950 md:p-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-100 p-3 dark:bg-blue-900/30">
            <ShieldCheck className="text-blue-600 dark:text-blue-400" size={27} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">KYC Verification</h1>

            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Review and verify helper identity documents.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void fetchApplications()}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
        >
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <KycStats applications={applications} />

      {/* Filters */}
      <KycFilters
        search={search}
        status={status}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
      />

      {/* Applications */}
      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">KYC Applications</h2>

          <p className="text-sm text-gray-500">{filteredApplications.length} applications found</p>
        </div>

        {loading ? (
          <div className="rounded-xl border bg-white p-12 text-center dark:border-gray-700 dark:bg-gray-800">
            <RefreshCw className="mx-auto animate-spin text-blue-500" />

            <p className="mt-3 text-sm text-gray-500">Loading applications...</p>
          </div>
        ) : error ? (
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
          <KycTable applications={filteredApplications} onView={setSelectedApplication} />
        )}
      </div>

      {/* Details Modal */}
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
