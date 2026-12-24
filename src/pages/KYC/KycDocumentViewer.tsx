// import { useEffect, useState } from 'react'
// import { Download, FileText, Loader2, X, AlertCircle } from 'lucide-react'

// import { getKycDocument, getKycErrorMessage } from '../../services/kycService'

// interface Props {
//   helperId: string
//   documentId: string
//   documentName?: string
//   onClose: () => void
// }

// export default function KycDocumentViewer({ helperId, documentId, documentName, onClose }: Props) {
//   const [url, setUrl] = useState('')
//   const [contentType, setContentType] = useState('')
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState('')

//   useEffect(() => {
//     let objectUrl = ''
//     let cancelled = false

//     const loadDocument = async () => {
//       try {
//         setLoading(true)
//         setError('')
//         setUrl('')
//         setContentType('')

//         if (!helperId || !documentId) {
//           throw new Error('Helper ID or document ID is missing.')
//         }

//         const response = await getKycDocument(helperId, documentId)

//         // Axios response contains the actual file in response.data.
//         const blob = response.data

//         if (!(blob instanceof Blob) || blob.size === 0) {
//           throw new Error('The server returned an empty or invalid document.')
//         }

//         if (cancelled) return

//         // const type =
//         //   blob.type ||
//         //   response.headers['content-type'] ||
//         //   'application/octet-stream'

//         // const documentBlob = blob.type
//         //   ? blob
//         //   : new Blob([blob], { type })

//         // objectUrl = URL.createObjectURL(documentBlob)

//         // setContentType(type)
//         // setUrl(objectUrl)

//         const headerContentType = response.headers['content-type']

//         const mimeType: string =
//           blob.type ||
//           (typeof headerContentType === 'string' ? headerContentType : 'application/octet-stream')

//         const documentBlob = blob.type ? blob : new Blob([blob], { type: mimeType })

//         objectUrl = URL.createObjectURL(documentBlob)

//         setContentType(mimeType)
//         setUrl(objectUrl)
//       } catch (err) {
//         console.error('KYC document loading error:', err)

//         if (!cancelled) {
//           setError(getKycErrorMessage(err, 'Unable to load KYC document.'))
//         }
//       } finally {
//         if (!cancelled) {
//           setLoading(false)
//         }
//       }
//     }

//     void loadDocument()

//     return () => {
//       cancelled = true

//       if (objectUrl) {
//         URL.revokeObjectURL(objectUrl)
//       }
//     }
//   }, [helperId, documentId])

//   const isImage = contentType.startsWith('image/')
//   const isPdf = contentType === 'application/pdf'

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
//       <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl bg-white shadow-xl dark:bg-gray-900">
//         {/* Header */}
//         <div className="flex items-center justify-between border-b border-gray-200 p-4 dark:border-gray-700">
//           <div className="flex items-center gap-2">
//             <FileText className="text-primary" size={22} />

//             <h2 className="font-semibold text-gray-900 dark:text-white">
//               {documentName || 'KYC Document'}
//             </h2>
//           </div>

//           <div className="flex items-center gap-4">
//             {url && (
//               <a
//                 href={url}
//                 download={documentName || 'kyc-document'}
//                 className=" text-primary transition    hover:opacity-80  dark:text-primary  "
//                 title="Download document"
//                 aria-label="Download document"
//               >
//                 <Download size={20} />
//               </a>
//             )}

//             <button
//               type="button"
//               onClick={onClose}
//               className="rounded-lg p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-gray-800 dark:hover:text-white"
//               aria-label="Close document viewer"
//             >
//               <X size={22} />
//             </button>
//           </div>
//         </div>

//         {/* Document Content */}
//         <div className="flex min-h-[400px] flex-1 items-center justify-center overflow-auto p-4">
//           {loading ? (
//             <div className="text-center">
//               <Loader2 size={35} className="mx-auto animate-spin text-blue-500" />

//               <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">Loading document...</p>
//             </div>
//           ) : error ? (
//             <div className="text-center">
//               <AlertCircle size={40} className="mx-auto text-red-500" />

//               <p className="mt-3 text-sm text-red-500">{error}</p>

//               <p className="mt-1 text-xs text-gray-500">
//                 Please close and try opening the document again.
//               </p>
//             </div>
//           ) : url && isImage ? (
//             <img
//               src={url}
//               alt={documentName || 'KYC document'}
//               className="max-h-[65vh] max-w-full rounded-lg object-contain"
//             />
//           ) : url && (isPdf || contentType.startsWith('text/')) ? (
//             <iframe
//               src={url}
//               title="KYC Document Preview"
//               className="h-[65vh] w-full rounded-lg border border-gray-200 dark:border-gray-700"
//             />
//           ) : url ? (
//             <div className="text-center">
//               <FileText size={40} className="mx-auto text-gray-400" />

//               <p className="mt-3 text-gray-600 dark:text-gray-300">
//                 Preview is not available for this file type.
//               </p>

//               <a
//                 href={url}
//                 download={documentName || 'kyc-document'}
//                 className="mt-3 inline-block text-sm text-blue-600 hover:underline"
//               >
//                 Download document
//               </a>
//             </div>
//           ) : (
//             <div className="text-center">
//               <FileText size={40} className="mx-auto text-gray-400" />

//               <p className="mt-3 text-gray-500">No document available.</p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }

import { useEffect, useState } from 'react'
import { Download, FileText, Loader2, X, AlertCircle, ExternalLink } from 'lucide-react'

import { getKycDocument, getKycErrorMessage } from '../../services/kycService'

interface Props {
  helperId: string
  documentId: string
  documentName?: string
  onClose: () => void
}

export default function KycDocumentViewer({ helperId, documentId, documentName, onClose }: Props) {
  const [url, setUrl] = useState('')
  const [contentType, setContentType] = useState('')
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
        setContentType('')

        if (!helperId || !documentId) {
          throw new Error('Helper ID or document ID is missing.')
        }

        const response = await getKycDocument(helperId, documentId)

        const blob = response.data

        if (!(blob instanceof Blob) || blob.size === 0) {
          throw new Error('The server returned an empty or invalid document.')
        }

        if (cancelled) return

        const headerContentType = response.headers['content-type']

        const mimeType: string =
          blob.type ||
          (typeof headerContentType === 'string' ? headerContentType : 'application/octet-stream')

        const documentBlob = blob.type ? blob : new Blob([blob], { type: mimeType })

        objectUrl = URL.createObjectURL(documentBlob)

        setContentType(mimeType)
        setUrl(objectUrl)
      } catch (err) {
        console.error('KYC document loading error:', err)

        if (!cancelled) {
          setError(getKycErrorMessage(err, 'Unable to load KYC document.'))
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

  const isImage = contentType.startsWith('image/')
  const isPdf = contentType === 'application/pdf'

  const downloadName = documentName || 'kyc-document'

  return (
    <div
      className="
        fixed inset-0 z-50 flex items-center justify-center
        bg-slate-950/65 p-3 backdrop-blur-sm
        sm:p-5
      "
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="KYC document viewer"
        className="
          flex max-h-[92vh] w-full max-w-5xl flex-col
          overflow-hidden rounded-2xl
          border border-slate-200 bg-white shadow-2xl
          dark:border-slate-700 dark:bg-slate-900
        "
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="
            flex shrink-0 items-center justify-between gap-4
            border-b border-slate-200 px-5 py-4
            dark:border-slate-700
          "
        >
          <div className="flex min-w-0 items-center gap-3">
            <div
              className="
                flex h-10 w-10 shrink-0 items-center justify-center
                rounded-xl
              "
              style={{
                backgroundColor: 'var(--primary-color-soft)',
                color: 'var(--primary-color)',
              }}
            >
              <FileText size={21} />
            </div>

            <div className="min-w-0">
              <h2 className="truncate text-base font-bold text-slate-900 dark:text-white">
                {documentName || 'KYC Document'}
              </h2>

              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Document Preview</p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {url && (
              <>
                <a
                  href={url}
                  download={downloadName}
                  title="Download document"
                  aria-label="Download document"
                  className="
                    inline-flex h-9 items-center justify-center gap-2
                    rounded-lg px-3 text-sm font-semibold
                    text-white shadow-sm transition
                    hover:opacity-90
                  "
                  style={{
                    backgroundColor: 'var(--primary-color)',
                  }}
                >
                  <Download size={16} />
                  <span className="hidden sm:inline">Download</span>
                </a>

                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open in new tab"
                  aria-label="Open document in new tab"
                  className="
                    flex h-9 w-9 items-center justify-center
                    rounded-lg border border-slate-200
                    text-slate-500 transition
                    hover:bg-slate-100 hover:text-slate-800
                    dark:border-slate-700 dark:text-slate-400
                    dark:hover:bg-slate-800 dark:hover:text-white
                  "
                >
                  <ExternalLink size={16} />
                </a>
              </>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close document viewer"
              className="
                flex h-9 w-9 items-center justify-center
                rounded-lg text-slate-500 transition
                hover:bg-slate-100 hover:text-slate-900
                dark:text-slate-400
                dark:hover:bg-slate-800 dark:hover:text-white
              "
            >
              <X size={19} />
            </button>
          </div>
        </div>

        {/* Document Content */}
        <div
          className="
            flex min-h-[400px] flex-1 items-center justify-center
            overflow-auto bg-slate-50 p-4
            dark:bg-slate-950
            sm:p-6
          "
        >
          {loading ? (
            <div className="text-center">
              <div
                className="
                  mx-auto flex h-14 w-14 items-center justify-center
                  rounded-2xl
                "
                style={{
                  backgroundColor: 'var(--primary-color-soft)',
                  color: 'var(--primary-color)',
                }}
              >
                <Loader2 size={28} className="animate-spin" />
              </div>

              <p className="mt-4 text-sm font-semibold text-slate-700 dark:text-slate-200">
                Loading document...
              </p>

              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Please wait while we prepare the preview.
              </p>
            </div>
          ) : error ? (
            <div className="max-w-md text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-500 dark:bg-red-500/10 dark:text-red-400">
                <AlertCircle size={27} />
              </div>

              <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">
                Unable to load document
              </h3>

              <p className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>

              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                Please close and try opening the document again.
              </p>
            </div>
          ) : url && isImage ? (
            <img
              src={url}
              alt={documentName || 'KYC document'}
              className="
                max-h-[70vh] max-w-full rounded-xl
                object-contain shadow-sm
              "
            />
          ) : // ) : url && (isPdf || contentType.startsWith('text/')) ? (
          url && isPdf ? (
            <iframe
              src={url}
              title="KYC Document Preview"
              className="
                h-[70vh] w-full rounded-xl
                border border-slate-200 bg-white
                dark:border-slate-700 dark:bg-slate-900
              "
            />
          ) : url ? (
            <div className="max-w-md text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                <FileText size={28} />
              </div>

              <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">
                Preview not available
              </h3>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                This file type cannot be previewed in the browser. Download the document to view it.
              </p>

              <a
                href={url}
                download={downloadName}
                className="
                  mt-4 inline-flex items-center gap-2 rounded-lg
                  px-4 py-2.5 text-sm font-semibold text-white
                  transition hover:opacity-90
                "
                style={{
                  backgroundColor: 'var(--primary-color)',
                }}
              >
                <Download size={16} />
                Download Document
              </a>
            </div>
          ) : (
            <div className="text-center">
              <FileText size={38} className="mx-auto text-slate-400 dark:text-slate-500" />

              <p className="mt-3 text-sm font-medium text-slate-500 dark:text-slate-400">
                No document available.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
