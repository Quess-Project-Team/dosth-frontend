
import { Search, SlidersHorizontal } from "lucide-react";

interface Props {
  search: string;
  status: string;
  service: string;
  date: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onServiceChange: (value: string) => void;
  onDateChange: (value: string) => void;
}

const BookingFilters = ({
  search,
  status,
  service,
  date,
  onSearchChange,
  onStatusChange,
  onServiceChange,
  onDateChange,
}: Props) => {
  return (
    <div className="bg-white p-4 rounded-xl border border-[#eeeafa] shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr_1fr_auto] gap-3">

        {/* Search */}
        <div className="relative">
          <Search
            size={19}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search by Booking ID or Customer Name..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full border border-gray-200 rounded-lg pl-10 pr-3 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-400"
          />
        </div>

        {/* Status */}
        <select
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-200"
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
          <option value="Completed">Completed</option>
        </select>

        {/* Service */}
        <select
          value={service}
          onChange={(e) => onServiceChange(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-200"
        >
          <option value="All">All Services</option>
          <option value="Home Cleaning">Home Cleaning</option>
          <option value="Cooking">Cooking</option>
          <option value="Baby Care">Baby Care</option>
          <option value="Gardening">Gardening</option>
        </select>

        {/* Date */}
        <input
          type="date"
          value={date}
          onChange={(e) => onDateChange(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-200"
        />

        {/* Filter Label */}
        <div className="bg-[#4f36c9] text-white rounded-lg px-5 py-3 flex items-center justify-center gap-2 text-sm font-medium">
          <SlidersHorizontal size={17} />
          Filter
        </div>

      </div>
    </div>
  );
};

export default BookingFilters;
