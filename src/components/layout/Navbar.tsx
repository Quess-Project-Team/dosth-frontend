// export default function Navbar() {
//   return <header className="border-b p-4">Admin Portal</header>;
// }

import { useState } from "react";
import {
  Bell,
  ChevronDown,
  User,
  Settings,
  LogOut,
} from "lucide-react";

export default function Header() {
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6">

      {/* Left Section - Breadcrumb */}

      <div className="flex flex-col">
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <span>Admin</span>
          <span>/</span>
          <span className="text-gray-600">Dashboard</span>
        </div>

        <h2 className="text-lg font-semibold text-gray-800">
          Dashboard
        </h2>
      </div>

      {/* Right Section */}

      <div className="flex items-center gap-5">

        {/* Notification Button */}

        <div className="relative">
          <button
            type="button"
            onClick={() =>
              setNotificationOpen(!notificationOpen)
            }
            className="relative rounded-full p-2 text-gray-600 hover:bg-gray-100"
            aria-label="Notifications"
          >
            <Bell size={21} />

            {/* Notification Dot */}

            <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-red-500"></span>
          </button>

          {notificationOpen && (
            <div className="absolute right-0 top-12 z-50 w-72 rounded-xl border bg-white p-4 shadow-lg">
              <h3 className="font-semibold text-gray-800">
                Notifications
              </h3>

              <p className="mt-3 text-sm text-gray-500">
                You have new notifications.
              </p>

              <p className="mt-2 text-xs text-gray-400">
                No additional notification details available.
              </p>
            </div>
          )}
        </div>

        {/* Admin Profile */}

        <div className="relative">
          <button
            type="button"
            onClick={() =>
              setProfileOpen(!profileOpen)
            }
            className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-gray-50"
          >
            {/* Profile Icon */}

            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
              P
            </div>

            {/* Admin Name */}

            <span className="text-sm font-medium text-gray-700">
              Priya Sharma
            </span>

            <ChevronDown
              size={16}
              className="text-gray-500"
            />
          </button>

          {/* Profile Dropdown */}

          {profileOpen && (
            <div className="absolute right-0 top-12 z-50 w-48 rounded-xl border border-gray-200 bg-white p-2 shadow-lg">

              <button
                type="button"
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-100"
              >
                <User size={17} />
                My Profile
              </button>

              <button
                type="button"
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-100"
              >
                <Settings size={17} />
                Settings
              </button>

              <hr className="my-2" />

              <button
                type="button"
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                <LogOut size={17} />
                Logout
              </button>

            </div>
          )}
        </div>

      </div>
    </header>
  );
}
