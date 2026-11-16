

import { AlertTriangle, CheckCircle, X } from "lucide-react";

interface Props {
  isOpen: boolean;
  action: "Approved" | "Rejected";
  bookingId: string;
  onConfirm: () => void;
  onCancel: () => void;
}

const BookingActionModal = ({
  isOpen,
  action,
  bookingId,
  onConfirm,
  onCancel,
}: Props) => {
  if (!isOpen) return null;

  const isApprove = action === "Approved";

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">

      <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl">

        <div className="flex justify-between items-center mb-4">

          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center ${
              isApprove ? "bg-green-100" : "bg-red-100"
            }`}
          >
            {isApprove ? (
              <CheckCircle className="text-green-600" size={25} />
            ) : (
              <AlertTriangle className="text-red-600" size={25} />
            )}
          </div>

          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-700"
          >
            <X size={20} />
          </button>

        </div>

        <h2 className="text-xl font-bold text-gray-800">
          {isApprove ? "Approve Booking?" : "Reject Booking?"}
        </h2>

        <p className="text-sm text-gray-500 mt-2">
          Are you sure you want to {action.toLowerCase()} booking{" "}
          <span className="font-semibold text-gray-700">
            {bookingId}
          </span>?
        </p>

        <div className="flex justify-end gap-3 mt-6">

          <button
            onClick={onCancel}
            className="px-4 py-2 border border-gray-200 rounded-lg text-sm hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className={`px-4 py-2 rounded-lg text-sm font-medium text-white ${
              isApprove
                ? "bg-green-600 hover:bg-green-700"
                : "bg-red-600 hover:bg-red-700"
            }`}
          >
            Confirm {action}
          </button>

        </div>

      </div>
    </div>
  );
};

export default BookingActionModal;
