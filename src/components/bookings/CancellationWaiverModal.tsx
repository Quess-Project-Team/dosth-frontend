// import { useState } from 'react'
// import type { CancellationWaiverReason } from '../../services/bookingService'

// interface CancellationWaiverModalProps {
//   isOpen: boolean
//   onClose: () => void
//   onSubmit: (data: {
//     reason: CancellationWaiverReason
//     justification: string
//   }) => Promise<void>
// }

// const cancellationReasons: {
//   label: string
//   value: CancellationWaiverReason
// }[] = [
//   { label: 'Platform Failure', value: 'PLATFORM_FAILURE' },
//   { label: 'Helper Unavailable', value: 'HELPER_UNAVAILABLE' },
// ]

// const CancellationWaiverModal = ({
//   isOpen,
//   onClose,
//   onSubmit,
// }: CancellationWaiverModalProps) => {
//   const [reason, setReason] = useState<CancellationWaiverReason | ''>('')
//   const [justification, setJustification] = useState('')
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState('')

//   if (!isOpen) return null

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault()
//     setError('')

//     if (!reason) {
//       setError('Please select a cancellation reason.')
//       return
//     }

//     if (!justification.trim()) {
//       setError('Please enter a justification.')
//       return
//     }

//     try {
//       setLoading(true)

//       await onSubmit({
//         reason,
//         justification: justification.trim(),
//       })

//       setReason('')
//       setJustification('')
//       onClose()
//     } catch {
//       setError('Failed to submit waiver. Please try again.')
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
//       <div
//         role="dialog"
//         aria-modal="true"
//         aria-labelledby="waiver-title"
// className="w-full max-w-lg rounded-xl border border-gray-200 bg-white p-6 shadow-xl dark:border-slate-700 dark:bg-slate-800"
//       >
// <h2 id="waiver-title" className="mb-2 text-xl font-semibold text-primary">
//           Cancellation Waiver
//         </h2>

//         {/* <p className="mb-5 text-sm text-gray-500"> */}
//         <p className="mb-5 text-sm text-gray-500 dark:text-gray-400">
//           Provide the reason and justification for the cancellation waiver.
//         </p>

//         <form onSubmit={handleSubmit}>
//           <div className="mb-4">
//             {/* <label className="mb-2 block text-sm font-medium text-gray-700"> */}
//             className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200"
//               Cancellation Reason *
//             </label>

//             <select
//               value={reason}
//               onChange={(e) =>
//                 setReason(e.target.value as CancellationWaiverReason | '')
//               }
//               disabled={loading}
//               className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
//             >
//               <option value="">Select a reason</option>

//               {cancellationReasons.map((item) => (
//                 <option key={item.value} value={item.value}>
//                   {item.label}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="mb-4">
//              <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">

//               Justification *
//             </label>

//             <textarea
//               value={justification}
//               onChange={(e) => setJustification(e.target.value)}
//               placeholder="Enter the reason for requesting a cancellation waiver..."
//               maxLength={500}
//               rows={4}
//               disabled={loading}
//               className="w-full resize-none rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
//             />

//             <p className="mt-1 text-right text-xs text-gray-500">
//               {justification.length}/500
//             </p>
//           </div>

//           {error && (
//             <p className="mb-4 text-sm text-red-600" role="alert">
//               {error}
//             </p>
//           )}

//           <div className="flex justify-end gap-3">
//             <button
//               type="button"
//               onClick={onClose}
//               disabled={loading}
//               className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-primary hover:bg-primary/5 hover:text-primary disabled:opacity-50 dark:border-slate-600 dark:text-gray-200 dark:hover:border-primary dark:hover:bg-primary/10 dark:hover:text-primary"
//             >
//               Cancel
//             </button>

//             <button
//               type="submit"
//               disabled={loading}
//               className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
//             >
//               {loading ? 'Submitting...' : 'Submit Waiver'}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   )
// }

// export default CancellationWaiverModal

import { useState } from 'react'
import type { FormEvent } from 'react'
import type { CancellationWaiverReason } from '../../services/bookingService'

interface CancellationWaiverModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: { reason: CancellationWaiverReason; justification: string }) => Promise<void>
}

const cancellationReasons: {
  label: string
  value: CancellationWaiverReason
}[] = [
  { label: 'Platform Failure', value: 'PLATFORM_FAILURE' },
  { label: 'Helper Unavailable', value: 'HELPER_UNAVAILABLE' },
]

const CancellationWaiverModal = ({ isOpen, onClose, onSubmit }: CancellationWaiverModalProps) => {
  const [reason, setReason] = useState<CancellationWaiverReason | ''>('')
  const [justification, setJustification] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  if (!isOpen) return null

  //   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')

    if (!reason) {
      setError('Please select a cancellation reason.')
      return
    }

    if (!justification.trim()) {
      setError('Please enter a justification.')
      return
    }

    try {
      setLoading(true)

      await onSubmit({
        reason,
        justification: justification.trim(),
      })

      setReason('')
      setJustification('')
      onClose()
    } catch {
      setError('Failed to submit waiver. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Shared styling for both input boxes
  const inputClasses = `
    w-full rounded-xl border px-4 py-3 text-sm
    transition-all duration-200
    outline-none
    border-gray-300 bg-white text-gray-800
    hover:border-[var(--primary-color)]
    hover:shadow-[0_0_0_2px_var(--primary-color-soft)]
    focus:border-[var(--primary-color)]
    focus:ring-4 focus:ring-[var(--primary-color-soft)]
    disabled:cursor-not-allowed disabled:opacity-50
    dark:border-slate-600 dark:bg-slate-700 dark:text-white
    dark:hover:border-[var(--primary-color)]
    dark:hover:shadow-[0_0_0_2px_var(--primary-color-soft)]
    dark:focus:border-[var(--primary-color)]
    dark:focus:ring-[var(--primary-color-soft)]
  `

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="waiver-title"
        className="w-full max-w-lg rounded-xl border border-gray-200 bg-white p-6 shadow-xl dark:border-slate-700 dark:bg-slate-800"
      >
        <h2 id="waiver-title" className="mb-2 text-xl font-semibold text-[var(--primary-color)]">
          Cancellation Waiver
        </h2>

        <p className="mb-5 text-sm text-gray-500 dark:text-gray-400">
          Provide the reason and justification for the cancellation waiver.
        </p>

        <form onSubmit={handleSubmit}>
          {/* Cancellation Reason */}
          <div className="mb-4">
            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">
              Cancellation Reason *
            </label>

            <select
              value={reason}
              onChange={(e) => setReason(e.target.value as CancellationWaiverReason | '')}
              disabled={loading}
              className={inputClasses}
            >
              <option value="">Select a reason</option>

              {cancellationReasons.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          {/* Justification */}
          <div className="mb-4">
            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">
              Justification *
            </label>

            <textarea
              value={justification}
              onChange={(e) => setJustification(e.target.value)}
              placeholder="Enter the reason for requesting a cancellation waiver..."
              maxLength={500}
              rows={4}
              disabled={loading}
              className={`${inputClasses} resize-none placeholder:text-gray-400 dark:placeholder:text-gray-400`}
            />

            <p className="mt-1 text-right text-xs text-gray-500 dark:text-gray-400">
              {justification.length}/500
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <p className="mb-4 text-sm text-red-600 dark:text-red-400" role="alert">
              {error}
            </p>
          )}

          {/* Buttons */}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="
                inline-flex h-11 items-center justify-center
                rounded-xl border border-gray-300 px-5
                text-sm font-semibold text-gray-700
                transition-all duration-200
                hover:border-[var(--primary-color)]
                hover:bg-[var(--primary-color-soft)]
                hover:text-[var(--primary-color)]
                disabled:cursor-not-allowed disabled:opacity-50
                dark:border-slate-600 dark:text-gray-200
                dark:hover:border-[var(--primary-color)]
                dark:hover:text-[var(--primary-color)]
              "
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="
                inline-flex h-11 items-center justify-center
                rounded-xl px-5 text-sm font-semibold text-white
                shadow-sm transition-all duration-200
                bg-[var(--primary-color)]
                hover:brightness-95 active:scale-[0.98]
                disabled:cursor-not-allowed disabled:opacity-50
                focus:outline-none focus:ring-4
                focus:ring-[var(--primary-color-soft)]
              "
            >
              {loading ? 'Submitting...' : 'Submit Waiver'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CancellationWaiverModal
