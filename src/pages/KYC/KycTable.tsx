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
//               <th className="px-5 py-4">Email</th>
//               <th className="px-5 py-4">Document</th>
//               <th className="px-5 py-4">Submitted Date</th>
//               <th className="px-5 py-4">Status</th>
//               <th className="px-5 py-4">Action</th>
//             </tr>
//           </thead>

//           <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
//             {applications.map((application) => (
//               <tr key={application.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/40">
//                 <td className="px-5 py-4 font-medium text-gray-900 dark:text-white">
//                   {application.helperName}
//                   <p className="mt-1 text-xs text-gray-500">ID: {application.helperId}</p>
//                 </td>

//                 <td className="px-5 py-4 text-gray-600 dark:text-gray-300">{application.email}</td>

//                 <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
//                   {application.documentType}
//                 </td>

//                 <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
//                   {application.submittedDate
//                     ? new Date(application.submittedDate).toLocaleDateString()
//                     : 'N/A'}
//                 </td>

//                 <td className="px-5 py-4">
//                   <KycStatusBadge status={application.status} />
//                 </td>

//                 <td className="px-5 py-4">
//                   <button
//                     type="button"
//                     onClick={() => onView(application)}
//                     className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400"
//                   >
//                     <Eye size={16} />
//                     View
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   )
// }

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
//               <th className="px-5 py-4">Email</th>
//               <th className="px-5 py-4">Document</th>
//               <th className="px-5 py-4">Submitted Date</th>
//               <th className="px-5 py-4">Status</th>
//               <th className="px-5 py-4">Action</th>
//             </tr>
//           </thead>

//           <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
//             {applications.map((application) => {

//               // const documentNames = application.documents
//               //   ?.map((document) => document.document_type)
//               //   .filter(Boolean)
//               //   .join(', ')

// const documentNames = application.documents
//   ?.map((document) => document.document_type)
//   .filter((name): name is string => Boolean(name))
//   .join(', ')

//               return (
//                 <tr
//                   key={`${application.helper_id}-${application.submission_number}`}
//                   className="hover:bg-gray-50 dark:hover:bg-gray-700/40"
//                 >
//                   <td className="px-5 py-4 font-medium text-gray-900 dark:text-white">
//                     {application.full_legal_name || 'Unknown Helper'}

//                     <p className="mt-1 text-xs text-gray-500">ID: {application.helper_id}</p>
//                   </td>

//                   <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
//                     {/* {application.email || 'N/A'} */}
//                     {application.email?.trim() || 'N/A'}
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
//                       className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400"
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
      <div className="rounded-xl border border-gray-200 bg-white p-10 text-center dark:border-gray-700 dark:bg-gray-800">
        <FileText size={40} className="mx-auto mb-3 text-gray-400" />
        <h3 className="font-semibold text-gray-900 dark:text-white">No KYC applications found</h3>
        <p className="mt-1 text-sm text-gray-500">Applications will appear here when available.</p>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[750px] text-left text-sm">
          <thead className="bg-gray-50 text-gray-600 dark:bg-gray-700 dark:text-gray-300">
            <tr>
              <th className="px-5 py-4">Helper</th>
              <th className="px-5 py-4">Phone Number</th>
              <th className="px-5 py-4">Document</th>
              <th className="px-5 py-4">Submitted Date</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {applications.map((application) => {
              const documentNames = application.documents
                ?.map(
                  (document) =>
                    document.document_name || document.file_name || document.document_type,
                )
                .filter((name): name is string => Boolean(name?.trim()))
                .join(', ')

              return (
                <tr
                  key={`${application.helper_id}-${application.submission_number}`}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700/40"
                >
                  <td className="px-5 py-4 font-medium text-gray-900 dark:text-white">
                    {application.full_legal_name || 'Unknown Helper'}
                    <p className="mt-1 text-xs text-gray-500">ID: {application.helper_id}</p>
                  </td>

                  {/* <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                    {/* {application.email?.trim() || 'N/A'}
                    <td>{application.phone || 'N/A'}</td>
                  </td> */}

                  <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                    {application.phone || 'N/A'}
                  </td>

                  <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                    {documentNames || 'No documents'}
                  </td>

                  <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                    {application.submitted_at
                      ? new Date(application.submitted_at).toLocaleDateString()
                      : 'N/A'}
                  </td>

                  <td className="px-5 py-4">
                    <KycStatusBadge status={application.status} />
                  </td>

                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => onView(application)}
                      // className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400"
                      className="inline-flex items-center gap-2 rounded-lg bg-primary-soft px-3 py-2 text-primary transition-colors hover:opacity-80"
                    >
                      <Eye size={16} />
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
