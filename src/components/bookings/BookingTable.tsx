
import { Eye, Check, X } from "lucide-react";

import type { Booking, BookingStatus } from "../../types/booking.types";
import BookingStatusBadge from "./BookingStatusBadge";

interface Props {
  bookings: Booking[];
  onView: (booking: Booking) => void;
  onApprove: (booking: Booking) => void;
  onReject: (booking: Booking) => void;
}

const BookingTable = ({
  bookings,
  onView,
  onApprove,
  onReject,
}: Props) => {
  if (bookings.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-[#eeeafa] p-10 text-center">
        <p className="text-gray-500 font-medium">
          No bookings found.
        </p>
        <p className="text-gray-400 text-sm mt-1">
          Try changing your search or filters.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-[#eeeafa] shadow-sm overflow-hidden">

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[1100px]">

          <thead className="bg-[#f5f3ff]">
            <tr>
              {[
                "Booking ID",
                "Customer Name",
                "Helper Name",
                "Service",
                "Booking Date",
                "Booking Time",
                "Amount",
                "Status",
                "Action",
              ].map((heading) => (
                <th
                  key={heading}
                  className="px-4 py-4 text-xs font-bold text-gray-600 whitespace-nowrap"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">

            {bookings.map((booking) => (
              <tr
                key={booking.id}
                className="hover:bg-[#faf9ff] transition-colors"
              >

                <td className="px-4 py-4 text-sm font-semibold text-gray-800">
                  {booking.id}
                </td>

                <td className="px-4 py-4 text-sm text-gray-700">
                  {booking.customerName}
                </td>

                <td className="px-4 py-4 text-sm text-gray-700">
                  {booking.helperName}
                </td>

                <td className="px-4 py-4 text-sm text-gray-700">
                  {booking.service}
                </td>

                <td className="px-4 py-4 text-sm text-gray-700 whitespace-nowrap">
                  {new Date(
                    `${booking.bookingDate}T00:00:00`
                  ).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </td>

                <td className="px-4 py-4 text-sm text-gray-700 whitespace-nowrap">
                  {booking.bookingTime}
                </td>

                <td className="px-4 py-4 text-sm font-medium text-gray-800">
                  ₹{booking.amount}
                </td>

                <td className="px-4 py-4">
                  <BookingStatusBadge status={booking.status} />
                </td>

                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">

                    <button
                      onClick={() => onView(booking)}
                      title="View booking"
                      className="border border-purple-200 text-purple-600 hover:bg-purple-50 p-2 rounded-lg"
                    >
                      <Eye size={17} />
                    </button>

                    {booking.status === "Pending" && (
                      <>
                        <button
                          onClick={() => onApprove(booking)}
                          title="Approve booking"
                          className="bg-green-100 text-green-700 hover:bg-green-200 p-2 rounded-lg"
                        >
                          <Check size={17} />
                        </button>

                        <button
                          onClick={() => onReject(booking)}
                          title="Reject booking"
                          className="bg-red-100 text-red-600 hover:bg-red-200 p-2 rounded-lg"
                        >
                          <X size={17} />
                        </button>
                      </>
                    )}

                  </div>
                </td>

              </tr>
            ))}

          </tbody>
        </table>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-3 px-5 py-4 border-t border-gray-100">
        <p className="text-sm text-gray-500">
          Showing {bookings.length} bookings
        </p>

        <span className="text-xs text-gray-400">
          DOSTH Booking Management
        </span>
      </div>

    </div>
  );
};

export default BookingTable;
