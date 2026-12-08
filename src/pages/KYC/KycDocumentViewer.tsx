// import { useEffect, useState } from 'react'
// import { Download, FileText, Loader2, X } from 'lucide-react'

// import { getKycDocument } from '../../services/kycService'

// interface Props {
//   helperId: string
//   documentId: string
//   documentName?: string
//   onClose: () => void
// }

// export default function KycDocumentViewer({ helperId, documentId, documentName, onClose }: Props) {
//   const [url, setUrl] = useState('')
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState('')

//   useEffect(() => {
//     let objectUrl = ''

//     const loadDocument = async () => {
//       try {
//         setLoading(true)
//         setError('')

//         const response = await getKycDocument(helperId, documentId)

//         // const blob =
//         //   response instanceof Blob
//         //     ? response
//         //     : new Blob([response])
//         const blob: Blob = response

//         objectUrl = URL.createObjectURL(blob)
//         setUrl(objectUrl)

//         objectUrl = URL.createObjectURL(blob)
//         setUrl(objectUrl)
//       } catch (err) {
//         console.error('Document loading error:', err)
//         setError('Unable to load document.')
//       } finally {
//         setLoading(false)
//       }
//     }

//     void loadDocument()

//     return () => {
//       if (objectUrl) {
//         URL.revokeObjectURL(objectUrl)
//       }
//     }
//   }, [helperId, documentId])

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
//       <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl bg-white dark:bg-gray-900">
//         <div className="flex items-center justify-between border-b p-4 dark:border-gray-700">
//           <div className="flex items-center gap-2">
//             <FileText className="text-blue-500" />
//             <h2 className="font-semibold text-gray-900 dark:text-white">
//               {documentName || 'KYC Document'}
//             </h2>
//           </div>

//           <div className="flex items-center gap-3">
//             {url && (
//               <a href={url} download={documentName || 'kyc-document'} className="text-blue-600">
//                 <Download size={20} />
//               </a>
//             )}

//             <button type="button" onClick={onClose}>
//               <X size={22} />
//             </button>
//           </div>
//         </div>

//         <div className="flex min-h-[400px] flex-1 items-center justify-center overflow-auto p-4">
//           {loading ? (
//             <div className="text-center">
//               <Loader2 className="mx-auto animate-spin" />
//               <p className="mt-2 text-gray-500">Loading document...</p>
//             </div>
//           ) : error ? (
//             <p className="text-red-500">{error}</p>
//           ) : url ? (
//             <iframe src={url} title="KYC Document" className="h-[65vh] w-full rounded-lg" />
//           ) : (
//             <p>No document available.</p>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }

import { useEffect, useState } from 'react'
import { Download, FileText, Loader2, X, AlertCircle } from 'lucide-react'

import { getKycDocument } from '../../services/kycService'

interface Props {
  helperId: string
  documentId: string
  documentName?: string
  onClose: () => void
}

export default function KycDocumentViewer({ helperId, documentId, documentName, onClose }: Props) {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let objectUrl = ''
    let cancelled = false

    const loadDocument = async () => {
      try {
        setLoading(true)
        setError('')
        setUrl('')

        const response = await getKycDocument(helperId, documentId)

        if (!(response instanceof Blob)) {
          throw new Error('Invalid document response')
        }

        if (cancelled) return

        objectUrl = URL.createObjectURL(response)
        setUrl(objectUrl)
      } catch (err) {
        console.error('Document loading error:', err)

        if (!cancelled) {
          setError('Unable to load document.')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    void loadDocument()

    return () => {
      cancelled = true

      if (objectUrl) {
        URL.revokeObjectURL(objectUrl)
      }
    }
  }, [helperId, documentId])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl bg-white shadow-xl dark:bg-gray-900">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 p-4 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <FileText className="text-blue-500" size={22} />

            <h2 className="font-semibold text-gray-900 dark:text-white">
              {documentName || 'KYC Document'}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            {url && (
              <a
                href={url}
                download={documentName || 'kyc-document'}
                className="text-blue-600 transition hover:text-blue-800 dark:text-blue-400"
                title="Download document"
              >
                <Download size={20} />
              </a>
            )}

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-gray-800 dark:hover:text-white"
              aria-label="Close document viewer"
            >
              <X size={22} />
            </button>
          </div>
        </div>

        {/* Document Content */}
        <div className="flex min-h-[400px] flex-1 items-center justify-center overflow-auto p-4">
          {loading ? (
            <div className="text-center">
              <Loader2 size={35} className="mx-auto animate-spin text-blue-500" />

              <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">Loading document...</p>
            </div>
          ) : error ? (
            <div className="text-center">
              <AlertCircle size={40} className="mx-auto text-red-500" />

              <p className="mt-3 text-sm text-red-500">{error}</p>

              <p className="mt-1 text-xs text-gray-500">
                Please close and try opening the document again.
              </p>
            </div>
          ) : url ? (
            <iframe
              src={url}
              title="KYC Document Preview"
              className="h-[65vh] w-full rounded-lg border border-gray-200 dark:border-gray-700"
            />
          ) : (
            <div className="text-center">
              <FileText size={40} className="mx-auto text-gray-400" />

              <p className="mt-3 text-gray-500">No document available.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
