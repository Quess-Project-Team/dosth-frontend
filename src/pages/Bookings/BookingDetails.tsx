
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { bookingData } from "../../data/bookingData";
import BookingStatusBadge from "../../components/bookings/BookingStatusBadge";

const BookingDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const booking = bookingData.find(
    (item) => item.id === id
  );

  if (!booking) {
    return (
      <div className="bg-white rounded-xl p-8 text-center">
        <h2 className="text-xl font-bold">
          Booking Not Found
        </h2>

        <button
          onClick={() => navigate("/bookings")}
          className="mt-4 text-purple-600"
        >
          Back to Bookings
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      <button
        onClick={() => navigate("/bookings")}
        className="flex items-center gap-2 text-purple-700 font-medium"
      >
        <ArrowLeft size={18} />
        Back to Bookings
      </button>

      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Booking Details
        </h1>

        <p className="text-gray-500 text-sm mt-1">
          Booking ID: {booking.id}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        <div className="bg-white border rounded-xl p-6 space-y-4">
          <h2 className="font-bold text-lg">
            Booking Information
          </h2>

          <p>Booking ID: {booking.id}</p>
          <p>Service: {booking.service}</p>
          <p>Date: {booking.bookingDate}</p>
          <p>Time: {booking.bookingTime}</p>
          <p>Amount: ₹{booking.amount}</p>
          <p>Address: {booking.address}</p>
          <p>Payment: {booking.paymentStatus}</p>

          <div className="flex items-center gap-2">
            <span>Booking Status:</span>
            <BookingStatusBadge status={booking.status} />
          </div>
        </div>

        <div className="bg-white border rounded-xl p-6 space-y-5">

          <div>
            <h2 className="font-bold text-lg mb-3">
              Customer Information
            </h2>

            <p>Name: {booking.customerName}</p>
            <p>Phone: {booking.customerPhone}</p>
          </div>

          <hr />

          <div>
            <h2 className="font-bold text-lg mb-3">
              Helper Information
            </h2>

            <p>Name: {booking.helperName}</p>
            <p>Phone: {booking.helperPhone}</p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default BookingDetails;
