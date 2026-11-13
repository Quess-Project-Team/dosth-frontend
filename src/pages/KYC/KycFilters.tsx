
import { Search, Filter, X } from "lucide-react";
import type { KycFilterStatus } from "./kyc.types";

interface Props {
  search: string;
  onSearchChange: (value: string) => void;
  status: KycFilterStatus;
  onStatusChange: (value: KycFilterStatus) => void;
}

export default function KycFilters({
  search,
  onSearchChange,
  status,
  onStatusChange,
}: Props) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5">

      <div className="flex flex-col lg:flex-row gap-4 justify-between">

        {/* Search Input */}

        <div className="relative w-full lg:max-w-md">

          <Search
            size={19}
            className="absolute left-3 top-3 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search by name, email or ID..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full border border-gray-200 rounded-lg py-2.5 pl-10 pr-10 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          />

          {search && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute right-3 top-3 text-gray-400 hover:text-gray-700"
              aria-label="Clear search"
            >
              <X size={17} />
            </button>
          )}

        </div>

        {/* Status Filter */}

        <div className="flex items-center gap-2">

          <Filter size={18} className="text-gray-500" />

          <select
            value={status}
            onChange={(e) =>
              onStatusChange(e.target.value as KycFilterStatus)
            }
            className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>

        </div>

      </div>

    </div>
  );
}
