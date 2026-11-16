
import {
  CalendarDays,
  Clock,
  CircleCheck,
  CircleX,
} from "lucide-react";

import type { Booking } from "../../types/booking.types";

interface BookingStatsProps {
  bookings: Booking[];
}

const BookingStats = ({ bookings }: BookingStatsProps) => {
  const total = bookings.length;

  const pending = bookings.filter(
    (b) => b.status === "Pending"
  ).length;

  const approved = bookings.filter(
    (b) => b.status === "Approved"
  ).length;

  const rejected = bookings.filter(
    (b) => b.status === "Rejected"
  ).length;

  const stats = [
    {
      title: "Total Bookings",
      value: total,
      icon: CalendarDays,
      iconColor: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      title: "Pending Review",
      value: pending,
      icon: Clock,
      iconColor: "text-amber-500",
      bgColor: "bg-amber-100",
    },
    {
      title: "Approved",
      value: approved,
      icon: CircleCheck,
      iconColor: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Rejected",
      value: rejected,
      icon: CircleX,
      iconColor: "text-red-500",
      bgColor: "bg-red-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="bg-white rounded-xl border border-[#eeeafa] p-5 flex items-center gap-4 shadow-sm"
          >
            <div
              className={`${item.bgColor} w-14 h-14 rounded-full flex items-center justify-center shrink-0`}
            >
              <Icon
                size={27}
                className={item.iconColor}
              />
            </div>

            <div>
              <p className="text-sm text-gray-500">
                {item.title}
              </p>

              <h2 className="text-2xl font-bold text-gray-800">
                {item.value}
              </h2>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default BookingStats;
