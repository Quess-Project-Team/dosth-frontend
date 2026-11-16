
// import { useState } from "react";

// import {
//   LayoutDashboard,
//   Users,
//   ShieldCheck,
//   UserRound,
//   Tags,
//   CalendarDays,
//   MessageSquareWarning,
//   CreditCard,
//   ChartNoAxesCombined,
//   Bell,
//   ClipboardList,
//   Settings,
//   PanelLeftClose,
//   PanelLeftOpen,
// } from "lucide-react";

// import { NavLink } from "react-router-dom";

// // Main Sidebar Menu
// const menuItems = [
//   {
//     name: "Dashboard",
//     path: "/dashboard",
//     icon: LayoutDashboard,
//   },
//   {
//     name: "Helper Management",
//     path: "/helpers",
//     icon: Users,
//   },
//   {
//     name: "KYC Verification",
//     path: "/kyc",
//     icon: ShieldCheck,
//   },
//   {
//     name: "Customer Management",
//     path: "/customers",
//     icon: UserRound,
//   },
//   {
//     name: "Categories & Pricing",
//     path: "/categories",
//     icon: Tags,
//   },
//   {
//     name: "Booking Management",
//     path: "/bookings",
//     icon: CalendarDays,
//   },
//   {
//     name: "Dispute Management",
//     path: "/disputes",
//     icon: MessageSquareWarning,
//   },
//   {
//     name: "Payment Management",
//     path: "/payments",
//     icon: CreditCard,
//   },
//   {
//     name: "Reports & Analytics",
//     path: "/reports",
//     icon: ChartNoAxesCombined,
//   },
// ];

// // Other Sidebar Modules
// const upcomingItems = [
//   {
//     name: "Notifications & Activity",
//     path: "/notifications",
//     icon: Bell,
//   },
//   {
//     name: "Audit Logs",
//     path: "/audit-logs",
//     icon: ClipboardList,
//   },
//   {
//     name: "Settings",
//     path: "/settings",
//     icon: Settings,
//   },
// ];

// export default function Sidebar() {
//   const [collapsed, setCollapsed] = useState(false);

//   return (
//     <aside
//       className={`flex min-h-screen flex-col border-r border-gray-200 bg-white transition-all duration-300 ${
//         collapsed ? "w-20" : "w-64"
//       }`}
//     >
//       {/* Logo Section */}

//       <div className={`flex h-16 items-center border-b border-gray-200 ${collapsed ? "justify-center px-3" : "gap-2.5 px-3"}`}>
//         <img src="/dosth-logo.svg" alt="Dosth" className="h-10 w-10 shrink-0 object-contain" />

//         {!collapsed && (
//           <div className="flex items-center">
//             <h1 className="text-[22px] font-semibold tracking-tight text-gray-900">
//               Dosth
//             </h1>
//           </div>
//         )}
//       </div>

//       {/* Navigation Menu */}

//       <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">

//         {/* Main Menu Heading */}

//         {!collapsed && (
//           <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
//             Main Menu
//           </p>
//         )}

//         {/* Main Menu Items */}

//         {menuItems.map((item) => {
//           const Icon = item.icon;

//           return (
//             <NavLink
//               key={item.name}
//               to={item.path}
//               end={item.path === "/dashboard"}
//               title={collapsed ? item.name : undefined}
//               className={({ isActive }) =>
//                 `flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-colors ${
//                   isActive
//                     ? "bg-blue-50 font-semibold text-blue-700"
//                     : "text-gray-600 hover:bg-gray-100 hover:text-blue-700"
//                 }`
//               }
//             >
//               <Icon size={19} className="shrink-0" />

//               {!collapsed && (
//                 <span>{item.name}</span>
//               )}
//             </NavLink>
//           );
//         })}

//         {upcomingItems.map((item) => {
//           const Icon = item.icon;

//           return (
//             <NavLink
//               key={item.name}
//               to={item.path}
//               title={collapsed ? item.name : undefined}
//               className={({ isActive }) =>
//                 `flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-colors ${
//                   isActive
//                     ? "bg-blue-50 font-semibold text-blue-700"
//                     : "text-gray-600 hover:bg-gray-100 hover:text-blue-700"
//                 }`
//               }
//             >
//               <Icon size={19} className="shrink-0" />

//               {!collapsed && (
//                 <span>{item.name}</span>
//               )}
//             </NavLink>
//           );
//         })}

//       </nav>

//       {/* Collapse Sidebar Button */}

//       <div className="border-t border-gray-200 p-3">
//         <button
//           type="button"
//           onClick={() => setCollapsed(!collapsed)}
//           className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-500 transition hover:bg-gray-100 hover:text-blue-700"
//         >
//           {collapsed ? (
//             <PanelLeftOpen size={19} />
//           ) : (
//             <PanelLeftClose size={19} />
//           )}

//           {!collapsed && (
//             <span>Collapse Sidebar</span>
//           )}
//         </button>
//       </div>

//     </aside>
//   );
// }



import { useState } from "react";
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  ShieldCheck,
  UserRound,
  Tags,
  CalendarDays,
  MessageSquareWarning,
  CreditCard,
  ChartNoAxesCombined,
  Bell,
  ClipboardList,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

// Main Sidebar Menu
const menuItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Helper Management", path: "/helpers", icon: Users },
  { name: "KYC Verification", path: "/kyc", icon: ShieldCheck },
  { name: "Customer Management", path: "/customers", icon: UserRound },
  { name: "Categories & Pricing", path: "/categories", icon: Tags },
  { name: "Booking Management", path: "/bookings", icon: CalendarDays },
  { name: "Dispute Management", path: "/disputes", icon: MessageSquareWarning },
  { name: "Payment Management", path: "/payments", icon: CreditCard },
  { name: "Reports & Analytics", path: "/reports", icon: ChartNoAxesCombined },
];

// Other Sidebar Modules
const upcomingItems = [
  { name: "Notifications & Activity", path: "/notifications", icon: Bell },
  { name: "Audit Logs", path: "/audit-logs", icon: ClipboardList },
  { name: "Settings", path: "/settings", icon: Settings },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`flex min-h-screen flex-col border-r border-gray-200 bg-white transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Logo Section */}
      <div
        className={`flex h-16 items-center border-b border-gray-200 ${
          collapsed ? "justify-center px-3" : "gap-3 px-4"
        }`}
      >
        <img
          src="/dosth-logo.png"
          alt="DOSTH Logo"
          className="h-10 w-10 shrink-0 rounded-xl object-contain"
        />

        {!collapsed && (
          <h1 className="text-[22px] font-semibold tracking-tight text-gray-900">
            Dosth
          </h1>
        )}
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
        {!collapsed && (
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Main Menu
          </p>
        )}

        {/* Main Menu Items */}
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/dashboard"}
              title={collapsed ? item.name : undefined}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-colors ${
                  isActive
                    ? "bg-blue-50 font-semibold text-blue-700"
                    : "text-gray-600 hover:bg-gray-100 hover:text-blue-700"
                }`
              }
            >
              <Icon size={19} className="shrink-0" />
              {!collapsed && <span>{item.name}</span>}
            </NavLink>
          );
        })}

        {/* Other Sidebar Modules */}
        {upcomingItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              title={collapsed ? item.name : undefined}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-colors ${
                  isActive
                    ? "bg-blue-50 font-semibold text-blue-700"
                    : "text-gray-600 hover:bg-gray-100 hover:text-blue-700"
                }`
              }
            >
              <Icon size={19} className="shrink-0" />
              {!collapsed && <span>{item.name}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* Collapse Sidebar Button */}
      <div className="border-t border-gray-200 p-3">
        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-500 transition hover:bg-gray-100 hover:text-blue-700"
        >
          {collapsed ? (
            <PanelLeftOpen size={19} />
          ) : (
            <PanelLeftClose size={19} />
          )}

          {!collapsed && <span>Collapse Sidebar</span>}
        </button>
      </div>
    </aside>
  );
}

