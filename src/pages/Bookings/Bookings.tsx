
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import BookingStats from "../../components/bookings/BookingStats";
import BookingFilters from "../../components/bookings/BookingFilters";
import BookingTable from "../../components/bookings/BookingTable";
import BookingActionModal from "../../components/bookings/BookingActionModal";

import { bookingData } from "../../data/bookingData";

import type {
  Booking,
  BookingStatus,
} from "../../types/booking.types";

const Bookings = () => {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState<Booking[]>(bookingData);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [service, setService] = useState("All");
  const [date, setDate] = useState("");

  const [selectedBooking, setSelectedBooking] =
    useState<Booking | null>(null);

  const [action, setAction] =
    useState<"Approved" | "Rejected">("Approved");

  const [modalOpen, setModalOpen] = useState(false);

  // Search and filter bookings
  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const matchesSearch =
        booking.id.toLowerCase().includes(search.toLowerCase()) ||
        booking.customerName.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        status === "All" || booking.status === status;

      const matchesService =
        service === "All" || booking.service === service;

      const matchesDate =
        !date || booking.bookingDate === date;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesService &&
        matchesDate
      );
    });
  }, [bookings, search, status, service, date]);

  // Open confirmation popup
  const openActionModal = (
    booking: Booking,
    newStatus: "Approved" | "Rejected"
  ) => {
    setSelectedBooking(booking);
    setAction(newStatus);
    setModalOpen(true);
  };

  // Update booking status
  const handleConfirmAction = () => {
    if (!selectedBooking) return;

    setBookings((previous) =>
      previous.map((booking) =>
        booking.id === selectedBooking.id
          ? { ...booking, status: action }
          : booking
      )
    );

    setModalOpen(false);
    setSelectedBooking(null);
  };

  return (
    <div className="min-h-full space-y-6 bg-[#f7f6ff] p-4 md:p-6">

      {/* Page Heading */}
      <div className="flex items-center gap-3">
        <div className="bg-purple-100 p-3 rounded-xl">
          <span className="text-purple-700 text-2xl">
            📅
          </span>
        </div>

        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Booking Management
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            View and manage all customer bookings
          </p>
        </div>
      </div>

      {/* Statistics */}
      <BookingStats bookings={bookings} />

      {/* Filters */}
      <BookingFilters
        search={search}
        status={status}
        service={service}
        date={date}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
        onServiceChange={setService}
        onDateChange={setDate}
      />

      {/* Booking Table */}
      <BookingTable
        bookings={filteredBookings}
        onView={(booking) =>
          navigate(`/bookings/${booking.id}`)
        }
        onApprove={(booking) =>
          openActionModal(booking, "Approved")
        }
        onReject={(booking) =>
          openActionModal(booking, "Rejected")
        }
      />

      {/* Approve / Reject Modal */}
      <BookingActionModal
        isOpen={modalOpen}
        action={action}
        bookingId={selectedBooking?.id ?? ""}
        onConfirm={handleConfirmAction}
        onCancel={() => setModalOpen(false)}
      />

    </div>
  );
};

export default Bookings;
