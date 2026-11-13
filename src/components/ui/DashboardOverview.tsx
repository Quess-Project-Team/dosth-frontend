
import type { LucideIcon } from "lucide-react";

import {
  Users,
  UserRoundCheck,
  ShieldCheck,
  Clock,
  Wifi,
  CalendarCheck,
  ClipboardList,
  BriefcaseBusiness,
  CheckCircle,
  XCircle,
} from "lucide-react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import { useState } from "react";

// 1. Statistics Data

const stats = [
  {
    title: "Total Customers",
    value: 56,
    icon: Users,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Registered Helpers",
    value: 48,
    icon: UserRoundCheck,
    color: "bg-purple-50 text-purple-600",
  },
  {
    title: "Verified Helpers",
    value: 32,
    icon: ShieldCheck,
    color: "bg-green-50 text-green-600",
  },
  {
    title: "Pending KYC",
    value: 13,
    icon: Clock,
    color: "bg-yellow-50 text-yellow-600",
  },
  {
    title: "Online Helpers",
    value: 14,
    icon: Wifi,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Active Bookings",
    value: 18,
    icon: CalendarCheck,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Pending Assignments",
    value: 2,
    icon: ClipboardList,
    color: "bg-yellow-50 text-yellow-600",
  },
  {
    title: "Ongoing Jobs",
    value: 5,
    icon: BriefcaseBusiness,
    color: "bg-purple-50 text-purple-600",
  },
  {
    title: "Completed Bookings",
    value: 53,
    icon: CheckCircle,
    color: "bg-green-50 text-green-600",
  },
  {
    title: "Cancelled Bookings",
    value: 16,
    icon: XCircle,
    color: "bg-red-50 text-red-600",
  },
];

// 2. Booking Trends Data

const bookingData = [
  { day: "Mon", bookings: 10 },
  { day: "Tue", bookings: 15 },
  { day: "Wed", bookings: 20 },
  { day: "Thu", bookings: 12 },
  { day: "Fri", bookings: 25 },
  { day: "Sat", bookings: 35 },
  { day: "Sun", bookings: 45 },
];

// 3. Booking Status Data

const statusData = [
  { name: "Pending", value: 13 },
  { name: "Confirmed", value: 18 },
  { name: "Ongoing", value: 5 },
  { name: "Completed", value: 53 },
  { name: "Cancelled", value: 16 },
];

const COLORS = [
  "#F59E0B",
  "#2563EB",
  "#8B5CF6",
  "#16A34A",
  "#DC2626",
];

// 4. Reusable Statistics Card

interface StatCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  color: string;
}

function StatCard({
  title,
  value,
  icon: Icon,
  color,
}: StatCardProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium text-slate-500">
          {title}
        </p>
        <div className={`rounded-md p-1.5 ${color}`}>
          <Icon size={15} />
        </div>
      </div>
      <h2 className="mt-2 text-xl font-bold leading-none text-slate-800">
        {value}
      </h2>
    </div>
  );
}

// 5. Main Dashboard Overview

function DashboardOverview() {

  const [dateRange, setDateRange] = useState("30");

  return (

    <div className="space-y-3">
      {/* Dashboard Heading and Date Filter */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-lg font-bold leading-tight text-slate-800">
            Dashboard
          </h1>
          <p className="mt-0.5 text-xs text-slate-500">
            Marketplace overview and operational snapshot
          </p>
        </div>
        {/* Last 30 Days Dropdown */}
        <div>
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            aria-label="Dashboard date range"
            className="cursor-pointer rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm outline-none focus:border-blue-500"
          >
            <option value="7">Last 7 Days</option>
            <option value="30">Last 30 Days</option>
            <option value="90">Last 90 Days</option>
            <option value="365">Last 1 Year</option>
          </select>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
        {stats.map((item) => (
          <StatCard
            key={item.title}
            title={item.title}
            value={item.value}
            icon={item.icon}
            color={item.color}
          />
        ))}
      </div>

      {/* Revenue Section */}
      <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
        <div className="rounded-lg bg-gradient-to-r from-blue-700 to-blue-900 p-4 text-white shadow-sm">
          <p className="text-xs text-blue-100">
            Total Revenue
          </p>
          <h2 className="mt-1.5 text-2xl font-bold leading-tight">
            ₹29,372
          </h2>
          <p className="mt-1 text-[11px] text-blue-100">
            Total revenue generated from bookings
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">
            Platform Commission
          </p>
          <h2 className="mt-1.5 text-2xl font-bold leading-tight text-slate-800">
            ₹5,771
          </h2>
          <p className="mt-1 text-[11px] text-slate-500">
            Commission earned from bookings
          </p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
        {/* Booking Trends */}
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm md:col-span-3">
          <h2 className="text-sm font-semibold text-slate-800">
            Booking Trends
          </h2>
          <p className="mt-0.5 text-[11px] text-slate-500">
            Daily booking volume
          </p>
          <div className="mt-2 h-56 sm:h-60">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={bookingData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="#eef2f7" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#64748b" }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#64748b" }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="bookings"
                  stroke="#2563eb"
                  strokeWidth={2}
                  dot={{ r: 2, fill: "#2563eb", strokeWidth: 0 }}
                  activeDot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Booking Status */}
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm md:col-span-2">
          <h2 className="text-sm font-semibold text-slate-800">
            Booking Status Distribution
          </h2>
          <div className="mt-2 h-56 sm:h-60">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={48}
                  outerRadius={74}
                  paddingAngle={3}
                  stroke="white"
                  strokeWidth={2}
                >
                  {statusData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: "10px" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardOverview;
