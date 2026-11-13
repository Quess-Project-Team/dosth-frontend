
import type { ReactNode } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Sidebar and Main Content */}

      <div className="flex min-h-screen">

        {/* Left Sidebar */}
        <Sidebar />

        {/* Right Content */}
        <div className="min-w-0 flex-1">

          {/* Top Navbar */}
          <Navbar />

          {/* Dashboard Page */}
          <main className="bg-slate-50 p-3 sm:p-4 lg:p-5">
            {children}
          </main>

        </div>

      </div>

    </div>
  );
}
