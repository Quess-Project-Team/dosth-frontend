
import { useState } from "react";
import { CalendarDays, ChevronDown } from "lucide-react";

interface DateRangeFilterProps {
  onChange?: (value: string) => void;
}

export default function DateRangeFilter({
  onChange,
}: DateRangeFilterProps) {
  const [selectedRange, setSelectedRange] = useState("30");

  const handleChange = (value: string) => {
    setSelectedRange(value);
    onChange?.(value);
  };

  return (
    <div className="relative inline-flex items-center">

      <CalendarDays
        size={16}
        className="absolute left-3 text-gray-500 pointer-events-none"
      />

      <select
        value={selectedRange}
        onChange={(e) => handleChange(e.target.value)}
        className="appearance-none cursor-pointer rounded-lg border border-gray-200 bg-white py-2 pl-9 pr-9 text-sm font-medium text-gray-700 shadow-sm outline-none transition hover:border-blue-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      >
        <option value="7">Last 7 days</option>
        <option value="30">Last 30 days</option>
        <option value="90">Last 90 days</option>
        <option value="365">Last 365 days</option>
      </select>

      <ChevronDown
        size={16}
        className="absolute right-3 text-gray-500 pointer-events-none"
      />

    </div>
  );
}
