import { Eye, FileText } from 'lucide-react'
import KycStatusBadge from './KycStatusBadge'
import type { KycApplication } from './kyc.types'

interface KycTableProps {
  applications: KycApplication[]
  onView: (application: KycApplication) => void
}

const formatSubmittedDate = (value?: string) => {
  if (!value) return '-'
  if (value === 'Not provided') return value
  const parsed = Date.parse(value)
  return Number.isNaN(parsed) ? value : new Date(parsed).toLocaleDateString()
}

const KycTable = ({ applications, onView }: KycTableProps) => {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead className="bg-gray-50 text-xs uppercase text-gray-500 dark:bg-gray-900 dark:text-gray-400">
            <tr>
              <th className="px-6 py-4 font-semibold">Helper Name</th>
              <th className="px-6 py-4 font-semibold">Email</th>
              <th className="px-6 py-4 font-semibold">Phone</th>
              <th className="px-6 py-4 font-semibold">Document Type</th>
              <th className="px-6 py-4 font-semibold">Submitted Date</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 text-center font-semibold">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {applications.length > 0 ? (
              applications.map((application) => (
                <tr
                  key={application.id}
                  className="transition hover:bg-gray-50 dark:hover:bg-gray-700/50"
                >
                  <td className="whitespace-nowrap px-6 py-4 font-medium text-gray-900 dark:text-white">
                    {application.helperName}
                  </td>

                  <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                    {application.email || '-'}
                  </td>

                  <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                    {application.phone || '-'}
                  </td>

                  <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-blue-500" />
                      {application.documentType || 'KYC Document'}
                    </div>
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-gray-600 dark:text-gray-300">
                    {formatSubmittedDate(application.submittedDate)}
                  </td>

                  <td className="px-6 py-4">
                    <KycStatusBadge status={application.status} />
                  </td>

                  <td className="px-6 py-4 text-center">
                    <button
                      type="button"
                      onClick={() => onView(application)}
                      className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-900/50"
                    >
                      <Eye className="h-4 w-4" />
                      View
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                  No KYC applications found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default KycTable
