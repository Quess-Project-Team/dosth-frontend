import type { ReactNode } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen"><Navbar /><div className="flex"><Sidebar /><main className="min-w-0 flex-1 p-6">{children}</main></div></div>;
}
