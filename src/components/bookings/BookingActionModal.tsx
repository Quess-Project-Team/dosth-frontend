// import { AlertTriangle, CheckCircle, X } from 'lucide-react'

// interface Props {
//   isOpen: boolean
//   action: 'Approved' | 'Rejected'
//   bookingId: string
//   onConfirm: () => void
//   onCancel: () => void
// }

// const BookingActionModal = ({ isOpen, action, bookingId, onConfirm, onCancel }: Props) => {
//   if (!isOpen) return null

//   const isApprove = action === 'Approved'

//   return (
//     <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
//       <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl">
//         <div className="flex justify-between items-center mb-4">
//           <div
//             className={`w-12 h-12 rounded-full flex items-center justify-center ${
//               isApprove ? 'bg-green-100' : 'bg-red-100'
//             }`}
//           >
//             {isApprove ? (
//               <CheckCircle className="text-green-600" size={25} />
//             ) : (
//               <AlertTriangle className="text-red-600" size={25} />
//             )}
//           </div>

//           <button onClick={onCancel} className="text-gray-400 hover:text-gray-700">
//             <X size={20} />
//           </button>
//         </div>

//         <h2 className="text-xl font-bold text-gray-800">
//           {isApprove ? 'Approve Booking?' : 'Reject Booking?'}
//         </h2>

//         <p className="text-sm text-gray-500 mt-2">
//           Are you sure you want to {action.toLowerCase()} booking{' '}
//           <span className="font-semibold text-gray-700">{bookingId}</span>?
//         </p>

//         <div className="flex justify-end gap-3 mt-6">
//           <button
//             onClick={onCancel}
//             className="px-4 py-2 border border-gray-200 rounded-lg text-sm hover:bg-gray-50"
//           >
//             Cancel
//           </button>

//           <button
//             onClick={onConfirm}
//             className={`px-4 py-2 rounded-lg text-sm font-medium text-white ${
//               isApprove ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'
//             }`}
//           >
//             Confirm {action}
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default BookingActionModal

import { AlertTriangle, CheckCircle, X } from 'lucide-react'

interface Props {
  isOpen: boolean
  action: 'Approved' | 'Rejected'
  bookingId: string
  onConfirm: () => void
  onCancel: () => void
}

const BookingActionModal = ({ isOpen, action, bookingId, onConfirm, onCancel }: Props) => {
  if (!isOpen) return null

  const isApprove = action === 'Approved'

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101827]/50 p-4 backdrop-blur-[3px]"
      onClick={onCancel}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-action-title"
        className="
          w-full max-w-md overflow-hidden rounded-2xl
          border border-[#E2EAF5] bg-white
          p-6 shadow-[0_20px_60px_rgba(15,35,65,0.20)]
          dark:border-[#3B4B64] dark:bg-[#202D43]
          dark:shadow-[0_20px_60px_rgba(0,0,0,0.40)]
        "
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="mb-5 flex items-center justify-between">
          <div
            className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
              isApprove ? 'bg-green-100 dark:bg-green-500/15' : 'bg-red-100 dark:bg-red-500/15'
            }`}
          >
            {isApprove ? (
              <CheckCircle size={27} className="text-green-600 dark:text-green-400" />
            ) : (
              <AlertTriangle size={27} className="text-red-600 dark:text-red-400" />
            )}
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Close modal"
            className="
              flex h-9 w-9 items-center justify-center rounded-xl
              text-[#718097] transition-colors
              hover:bg-[#F0F4FA] hover:text-[#17243D]
              dark:text-[#AAB8CC] dark:hover:bg-[#34445E]
              dark:hover:text-white
            "
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <h2 id="booking-action-title" className="text-xl font-bold text-[#17243D] dark:text-white">
          {isApprove ? 'Approve Booking?' : 'Reject Booking?'}
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#718097] dark:text-[#AAB8CC]">
          Are you sure you want to{' '}
          <span
            className={`font-semibold ${
              isApprove ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
            }`}
          >
            {action.toLowerCase()}
          </span>{' '}
          booking <span className="font-bold text-[#263653] dark:text-white">#{bookingId}</span>?
        </p>

        {/* Booking Information */}
        <div className="mt-5 rounded-xl border border-[#E5EBF3] bg-[#F7F9FD] p-4 dark:border-[#3B4B64] dark:bg-[#1B293F]">
          <p className="text-xs font-medium text-[#8A96AA] dark:text-[#AAB8CC]">Booking ID</p>

          <p className="mt-1 text-sm font-bold text-[#263653] dark:text-white">#{bookingId}</p>

          <p className="mt-2 text-xs text-[#718097] dark:text-[#AAB8CC]">
            {isApprove
              ? 'This booking will be marked as approved.'
              : 'This booking will be marked as rejected.'}
          </p>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="
              rounded-xl border border-[#DCE5F1] bg-white
              px-5 py-2.5 text-sm font-semibold text-[#40516C]
              transition-colors hover:bg-[#F4F7FC]
              dark:border-[#465771] dark:bg-[#263750]
              dark:text-[#D5DFED] dark:hover:bg-[#34445E]
            "
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className={`rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-95 active:scale-[0.98] ${
              isApprove ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'
            }`}
          >
            Confirm {action}
          </button>
        </div>
      </div>
    </div>
  )
}

export default BookingActionModal
