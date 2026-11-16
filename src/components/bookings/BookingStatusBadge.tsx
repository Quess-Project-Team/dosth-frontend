
import type { BookingStatus } from "../../types/booking.types";

interface Props {
  status: BookingStatus;
}

const BookingStatusBadge = ({ status }: Props) => {
  const styles: Record<BookingStatus, string> = {
    Pending: "bg-amber-100 text-amber-700",
    Approved: "bg-green-100 text-green-700",
    Rejected: "bg-red-100 text-red-600",
    Completed: "bg-blue-100 text-blue-700",
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
};

export default BookingStatusBadge;
