<<<<<<< HEAD
=======
// import { useState } from 'react'
// import { NavLink } from 'react-router-dom'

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
// } from 'lucide-react'

// // Main Sidebar Menu
// const menuItems = [
//   { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
//   { name: 'Helper Management', path: '/helpers', icon: Users },
//   { name: 'KYC Verification', path: '/kyc', icon: ShieldCheck },
//   { name: 'Customer Management', path: '/customers', icon: UserRound },
//   { name: 'Categories & Pricing', path: '/categories', icon: Tags },
//   { name: 'Booking Management', path: '/bookings', icon: CalendarDays },
//   { name: 'Dispute Management', path: '/disputes', icon: MessageSquareWarning },
//   { name: 'Payment Management', path: '/payments', icon: CreditCard },
//   { name: 'Reports & Analytics', path: '/reports', icon: ChartNoAxesCombined },
// ]

// // Other Sidebar Modules
// const upcomingItems = [
//   { name: 'Notifications & Activity', path: '/notifications', icon: Bell },
//   { name: 'Audit Logs', path: '/audit-logs', icon: ClipboardList },
//   { name: 'Settings', path: '/settings', icon: Settings },
// ]

// export default function Sidebar() {
//   const [collapsed, setCollapsed] = useState(false)

//   return (
//     <aside
//       className={`flex min-h-screen flex-col border-r border-gray-200 bg-white transition-all duration-300 ${
//         collapsed ? 'w-20' : 'w-64'
//       }`}
//     >
//       {/* Logo Section */}
//       <div
//         className={`flex h-16 items-center border-b border-gray-200 ${
//           collapsed ? 'justify-center px-3' : 'gap-3 px-4'
//         }`}
//       >
//         <img
//           src="/dosth-logo.png"
//           alt="DOSTH Logo"
//           className="h-10 w-10 shrink-0 rounded-xl object-contain"
//         />

//         {!collapsed && (
//           <h1 className="text-[22px] font-semibold tracking-tight text-gray-900">Dosth</h1>
//         )}
//       </div>

//       {/* Navigation Menu */}
//       <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
//         {!collapsed && (
//           <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
//             Main Menu
//           </p>
//         )}

//         {/* Main Menu Items */}
//         {menuItems.map((item) => {
//           const Icon = item.icon

//           return (
//             <NavLink
//               key={item.name}
//               to={item.path}
//               end={item.path === '/dashboard'}
//               title={collapsed ? item.name : undefined}
//               className={({ isActive }) =>
//                 `flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-colors ${
//                   isActive
//                     ? 'bg-blue-50 font-semibold text-blue-700'
//                     : 'text-gray-600 hover:bg-gray-100 hover:text-blue-700'
//                 }`
//               }
//             >
//               <Icon size={19} className="shrink-0" />
//               {!collapsed && <span>{item.name}</span>}
//             </NavLink>
//           )
//         })}

//         {/* Other Sidebar Modules */}
//         {upcomingItems.map((item) => {
//           const Icon = item.icon

//           return (
//             <NavLink
//               key={item.name}
//               to={item.path}
//               title={collapsed ? item.name : undefined}
//               className={({ isActive }) =>
//                 `flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-colors ${
//                   isActive
//                     ? 'bg-blue-50 font-semibold text-blue-700'
//                     : 'text-gray-600 hover:bg-gray-100 hover:text-blue-700'
//                 }`
//               }
//             >
//               <Icon size={19} className="shrink-0" />
//               {!collapsed && <span>{item.name}</span>}
//             </NavLink>
//           )
//         })}
//       </nav>

//       {/* Collapse Sidebar Button */}
//       <div className="border-t border-gray-200 p-3">
//         <button
//           type="button"
//           onClick={() => setCollapsed((prev) => !prev)}
//           className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-500 transition hover:bg-gray-100 hover:text-blue-700"
//         >
//           {collapsed ? <PanelLeftOpen size={19} /> : <PanelLeftClose size={19} />}

//           {!collapsed && <span>Collapse Sidebar</span>}
//         </button>
//       </div>
//     </aside>
//   )
// }

>>>>>>> 706e333 (Update sidebar UI and collapse functionality)

import { useState } from 'react'
import { NavLink } from 'react-router-dom'

import {
  LayoutDashboard,
  Users,
  ShieldCheck,
  UserRound,
  Tags,
  ClipboardList,
<<<<<<< HEAD
  CalendarDays,
  MessageSquareWarning,
=======
>>>>>>> 706e333 (Update sidebar UI and collapse functionality)
  CreditCard,
  ChartNoAxesCombined,
  Bell,
  Settings,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react'

const menuItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'KYC Verification', path: '/kyc', icon: ShieldCheck },
  { name: 'Helper Management', path: '/helpers', icon: Users },
  { name: 'Customer Management', path: '/customers', icon: UserRound },
  { name: 'User Management', path: '/users', icon: Users },
  { name: 'Categories & Pricing', path: '/categories', icon: Tags },
  { name: 'Booking Management', path: '/bookings', icon: ClipboardList },
  { name: 'Dispute Management', path: '/disputes', icon: ShieldCheck },
  { name: 'Payment Management', path: '/payments', icon: CreditCard },
  { name: 'Reports & Analytics', path: '/reports', icon: ChartNoAxesCombined },
  { name: 'Notifications & Activity', path: '/notifications', icon: Bell },
  { name: 'Audit Logs', path: '/audit-logs', icon: ClipboardList },
  { name: 'Settings', path: '/settings', icon: Settings },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
<<<<<<< HEAD
      className={`
        flex h-screen shrink-0 flex-col
        border-r border-gray-200 bg-white
        transition-[width] duration-300 ease-in-out
        ${collapsed ? 'w-20' : 'w-[284px]'}
      `}
    >
      {/* Logo Section */}
      <div
        className={`
          flex h-[82px] shrink-0 items-center
          border-b border-gray-200
          ${collapsed ? 'justify-center' : 'gap-3 px-[18px]'}
        `}
=======
      className={`flex h-screen shrink-0 flex-col border-r border-gray-200 bg-white transition-all duration-300 ${
        collapsed ? 'w-20' : 'w-[284px]'
      }`}
    >
      {/* Logo Section */}
      <div
        className={`flex h-[82px] shrink-0 items-center border-b border-gray-200 ${
          collapsed ? 'justify-center' : 'gap-4 px-[18px]'
        }`}
>>>>>>> 706e333 (Update sidebar UI and collapse functionality)
      >
        {/* Dosth Blue Heart Logo */}
        <img
          src="/dosth-logo.png"
          alt="Dosth Logo"
<<<<<<< HEAD
          className="
            h-12 w-12 shrink-0
            rounded-xl object-contain
          "
=======
          className="h-[38px] w-[38px] shrink-0 rounded-xl object-contain"
>>>>>>> 706e333 (Update sidebar UI and collapse functionality)
        />

        {/* Brand Name */}
        {!collapsed && (
<<<<<<< HEAD
          <span className="
            whitespace-nowrap
            text-lg font-semibold
            tracking-tight text-slate-900
          ">
            Dosth
          </span>
        )}
      </div>

      {/* Navigation Menu */}
      <nav
        aria-label="Admin navigation"
        className="
          min-h-0 flex-1 space-y-1
          overflow-x-hidden overflow-y-auto
          px-2 py-4
          [scrollbar-width:none]
          [-ms-overflow-style:none]
=======
          <h1 className="text-[18px] font-semibold tracking-tight text-gray-900">
            Dosth
          </h1>
        )}
      </div>

      {/* Navigation Menu - Hidden Scrollbar */}
      <nav
        className="
          min-h-0 flex-1 space-y-0.5
          overflow-y-auto overflow-x-hidden
          px-[6px] py-[12px]
          [scrollbar-width:none]
>>>>>>> 706e333 (Update sidebar UI and collapse functionality)
          [&::-webkit-scrollbar]:hidden
        "
      >
        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/dashboard'}
              title={collapsed ? item.name : undefined}
<<<<<<< HEAD
              className={({ isActive }) => `
                group flex min-h-[45px] items-center
                rounded-lg text-sm
                transition-colors duration-200

                ${collapsed
                  ? 'justify-center px-2'
                  : 'gap-3 px-3'
                }

                ${
                  isActive
                    ? 'bg-blue-50 font-semibold text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-blue-700'
                }
              `}
=======
              className={({ isActive }) =>
                `flex min-h-[45px] items-center gap-3 rounded-lg px-4 py-2.5 text-[14px] transition-colors duration-200 ${
                  isActive
                    ? 'bg-blue-50 font-semibold text-blue-700'
                    : 'text-gray-900 hover:bg-gray-50 hover:text-blue-700'
                } ${collapsed ? 'justify-center px-2' : ''}`
              }
>>>>>>> 706e333 (Update sidebar UI and collapse functionality)
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={19}
                    strokeWidth={1.9}
<<<<<<< HEAD
                    className={`
                      shrink-0 transition-colors
                      ${
                        isActive
                          ? 'text-blue-600'
                          : 'text-gray-700 group-hover:text-blue-700'
                      }
                    `}
=======
                    className={`shrink-0 ${
                      isActive ? 'text-blue-600' : 'text-gray-800'
                    }`}
>>>>>>> 706e333 (Update sidebar UI and collapse functionality)
                  />

                  {!collapsed && (
                    <span className="whitespace-nowrap">
                      {item.name}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          )
        })}
      </nav>

<<<<<<< HEAD
      {/* Bottom Collapse Section */}
      <div
        className="
          h-[58px] shrink-0
          border-t border-gray-200
          px-3 py-2
        "
      >
        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          aria-label={
            collapsed ? 'Expand sidebar' : 'Collapse sidebar'
          }
          title={
            collapsed ? 'Expand sidebar' : 'Collapse sidebar'
          }
          className={`
            flex h-full w-full items-center
            rounded-lg text-sm text-gray-500
            transition-colors duration-200
            hover:bg-gray-100 hover:text-blue-700

            ${collapsed
              ? 'justify-center'
              : 'gap-2 px-1'
            }
          `}
=======
      {/* Bottom Collapse Section - Screenshot Style */}
      <div className="h-[55px] shrink-0 border-t border-gray-200 px-3 py-2">
        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className={`flex h-full w-full items-center gap-2 rounded-lg text-sm text-gray-500 transition-colors hover:bg-gray-100 hover:text-blue-700 ${
            collapsed ? 'justify-center' : 'px-1'
          }`}
>>>>>>> 706e333 (Update sidebar UI and collapse functionality)
        >
          {collapsed ? (
            <ChevronsRight size={20} strokeWidth={2} />
          ) : (
            <>
              <ChevronsLeft size={20} strokeWidth={2} />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  )
}
