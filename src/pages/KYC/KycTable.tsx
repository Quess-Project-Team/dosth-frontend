// import { Eye, FileText } from 'lucide-react'

// import KycStatusBadge from './KycStatusBadge'
// import type { KycTableProps } from './kyc.types'

// export default function KycTable({ applications, onView }: KycTableProps) {
//   if (applications.length === 0) {
//     return (
//       <div className="rounded-xl border border-gray-200 bg-white p-10 text-center dark:border-gray-700 dark:bg-gray-800">
//         <FileText size={40} className="mx-auto mb-3 text-gray-400" />
//         <h3 className="font-semibold text-gray-900 dark:text-white">No KYC applications found</h3>
//         <p className="mt-1 text-sm text-gray-500">Applications will appear here when available.</p>
//       </div>
//     )
//   }

//   return (
//     <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
//       <div className="overflow-x-auto">
//         <table className="w-full min-w-[750px] text-left text-sm">
//           <thead className="bg-gray-50 text-gray-600 dark:bg-gray-700 dark:text-gray-300">
//             <tr>
//               <th className="px-5 py-4">Helper</th>
//               <th className="px-5 py-4">Phone Number</th>
//               <th className="px-5 py-4">Document</th>
//               <th className="px-5 py-4">Submitted Date</th>
//               <th className="px-5 py-4">Status</th>
//               <th className="px-5 py-4">Action</th>
//             </tr>
//           </thead>

//           <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
//             {applications.map((application) => {
//               const documentNames = application.documents
//                 ?.map(
//                   (document) =>
//                     document.document_name || document.file_name || document.document_type,
//                 )
//                 .filter((name): name is string => Boolean(name?.trim()))
//                 .join(', ')

//               return (
//                 <tr
//                   key={`${application.helper_id}-${application.submission_number}`}
//                   className="hover:bg-gray-50 dark:hover:bg-gray-700/40"
//                 >
//                   <td className="px-5 py-4 font-medium text-gray-900 dark:text-white">
//                     {application.full_legal_name || 'Unknown Helper'}
//                     <p className="mt-1 text-xs text-gray-500">ID: {application.helper_id}</p>
//                   </td>

//                   {/* <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
//                     {/* {application.email?.trim() || 'N/A'}
//                     <td>{application.phone || 'N/A'}</td>
//                   </td> */}

//                   <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
//                     {application.phone || 'N/A'}
//                   </td>

//                   <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
//                     {documentNames || 'No documents'}
//                   </td>

//                   <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
//                     {application.submitted_at
//                       ? new Date(application.submitted_at).toLocaleDateString()
//                       : 'N/A'}
//                   </td>

//                   <td className="px-5 py-4">
//                     <KycStatusBadge status={application.status} />
//                   </td>

//                   <td className="px-5 py-4">
//                     <button
//                       type="button"
//                       onClick={() => onView(application)}
//                       // className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400"
//                       className="inline-flex items-center gap-2 rounded-lg bg-primary-soft px-3 py-2 text-primary transition-colors hover:opacity-80"
//                     >
//                       <Eye size={16} />
//                       View
//                     </button>
//                   </td>
//                 </tr>
//               )
//             })}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   )
// }

import { Eye, FileText } from 'lucide-react'

import KycStatusBadge from './KycStatusBadge'
import type { KycTableProps } from './kyc.types'

export default function KycTable({ applications, onView }: KycTableProps) {
  if (applications.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500">
          <FileText size={26} />
        </div>

        <h3 className="text-base font-semibold text-slate-900 dark:text-white">
          No KYC applications found
        </h3>

        <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
          Applications will appear here when available.
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-left text-sm">
          {/* Table Header */}
          <thead className="bg-slate-50 dark:bg-slate-800/80">
            <tr className="border-b border-slate-200 dark:border-slate-700">
              <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
                Helper
              </th>

              <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
                Phone Number
              </th>

              <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
                Document
              </th>

              <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
                Submitted Date
              </th>

              <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
                Status
              </th>

              <th className="px-5 py-4 text-center text-[11px] font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
                Action
              </th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {applications.map((application) => {
              const documentNames = application.documents
                ?.map(
                  (document) =>
                    document.document_name || document.file_name || document.document_type,
                )
                .filter((name): name is string => Boolean(name?.trim()))
                .join(', ')

              const helperName = application.full_legal_name?.trim() || 'Unknown Helper'

              const initials = helperName
                .split(/\s+/)
                .filter(Boolean)
                .slice(0, 2)
                .map((part) => part.charAt(0).toUpperCase())
                .join('')

              return (
                <tr
                  key={`${application.helper_id}-${application.submission_number}`}
                  className="group transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/50"
                >
                  {/* Helper */}
                  <td className="px-5 py-4">
                    <div className="flex min-w-[170px] items-center gap-3">
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white shadow-sm"
                        style={{
                          background:
                            'linear-gradient(135deg, var(--primary-color), color-mix(in srgb, var(--primary-color) 65%, #0f172a))',
                        }}
                      >
                        {initials || 'NA'}
                      </div>

                      <div className="min-w-0">
                        <p className="truncate font-semibold text-slate-900 dark:text-slate-100">
                          {helperName}
                        </p>

                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          ID: {application.helper_id}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Phone Number */}
                  <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600 dark:text-slate-300">
                    {application.phone || 'N/A'}
                  </td>

                  {/* Documents */}
                  <td className="max-w-[260px] px-5 py-4">
                    <p
                      className="truncate text-xs font-medium text-slate-600 dark:text-slate-300"
                      title={documentNames || 'No documents'}
                    >
                      {documentNames || 'No documents'}
                    </p>
                  </td>

                  {/* Submitted Date */}
                  <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600 dark:text-slate-300">
                    {application.submitted_at
                      ? new Date(application.submitted_at).toLocaleDateString()
                      : 'N/A'}
                  </td>

                  {/* Status */}
                  <td className="whitespace-nowrap px-5 py-4">
                    <KycStatusBadge status={application.status} />
                  </td>

                  {/* Action */}
                  <td className="px-5 py-4 text-center">
                    <button
                      type="button"
                      onClick={() => onView(application)}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all duration-200 hover:bg-[var(--primary-color)] hover:text-white focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] focus:ring-offset-2 dark:focus:ring-offset-slate-900"
                      style={{
                        color: 'var(--primary-color)',
                        borderColor: 'var(--primary-color-soft)',
                      }}
                    >
                      <Eye size={15} />
                      View
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
