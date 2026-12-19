import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  ShieldCheck,
  UserRound,
  Tags,
  ClipboardList,
  CreditCard,
  ChartNoAxesCombined,
  Bell,
  Settings,
  ChevronsLeft,
  ChevronsRight,
  CalendarDays,
  MessageSquareWarning,
  UserCog,
  Plus,
  Settings2,
  Megaphone,
} from 'lucide-react'

const menuItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Helper Management', path: '/helpers', icon: Users },
  { name: 'KYC Verification', path: '/kyc', icon: ShieldCheck },
  { name: 'Customer Management', path: '/customers', icon: UserRound },
  { name: 'User Management', path: '/users', icon: Users },
  { name: 'Categories & Pricing', path: '/categories', icon: Tags },
  { name: 'Service Configurations', path: '/service-configurations', icon: Settings2 },
  { name: 'Promotions & Offers', path: '/promotions', icon: Megaphone },
  { name: 'Booking Management', path: '/bookings', icon: CalendarDays },
  { name: 'Dispute Management', path: '/disputes', icon: MessageSquareWarning },
  { name: 'Payment Management', path: '/payments', icon: CreditCard },
  { name: 'Reports & Analytics', path: '/reports', icon: ChartNoAxesCombined },
  { name: 'Notifications & Activity', path: '/notifications', icon: Bell },
  { name: 'Audit Logs', path: '/audit-logs', icon: ClipboardList },
  { name: 'Admin Management', path: '/admins', icon: UserCog },
  { name: 'Legal Content', path: '/legal-content', icon: Plus },
  { name: 'Settings', path: '/settings', icon: Settings },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={`
        sticky top-0 flex h-screen shrink-0 flex-col
        border-r border-gray-200 bg-white
        transition-[width] duration-300 ease-in-out
        dark:border-slate-700 dark:bg-slate-900
        ${collapsed ? 'w-20' : 'w-[284px]'}
      `}
    >
      {/* Logo Section */}
      <Link
        to="/dashboard"
        aria-label="Dosth dashboard"
        title="Dashboard"
        className={`
          flex h-[82px] shrink-0 items-center
          border-b border-gray-200 dark:border-slate-700
          ${collapsed ? 'justify-center' : 'gap-3 px-[18px]'}
        `}
      >
        <img
          src="/dosth-logo.png"
          alt=""
          className="h-12 w-12 shrink-0 rounded-xl object-contain"
        />

        {!collapsed && (
          <span className="whitespace-nowrap text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
            MyDosth
          </span>
        )}
      </Link>

      {/* Navigation Menu */}
      <nav
        aria-label="Admin navigation"
        className="scrollbar-hidden min-h-0 flex-1 space-y-1 overflow-x-hidden overflow-y-auto px-2 py-4"
      >
        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/dashboard'}
              title={collapsed ? item.name : undefined}
              className={({ isActive }) => `
                group flex min-h-[45px] items-center
                rounded-lg text-sm
                transition-colors duration-200
                ${collapsed ? 'justify-center px-2' : 'gap-3 px-3'}
                ${
                  isActive
                    ? 'bg-[var(--primary-color-soft)] font-semibold text-[var(--primary-color)]'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-[var(--primary-color)] dark:text-slate-300 dark:hover:bg-slate-800'
                }
              `}
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={19}
                    strokeWidth={1.9}
                    className={`
                      shrink-0 transition-colors
                      ${
                        isActive
                          ? 'text-[var(--primary-color)]'
                          : 'text-gray-700 group-hover:text-[var(--primary-color)] dark:text-slate-400'
                      }
                    `}
                  />

                  {!collapsed && <span className="whitespace-nowrap">{item.name}</span>}
                </>
              )}
            </NavLink>
          )
        })}
      </nav>

      {/* Collapse / Expand Button */}
      <div className="h-[58px] shrink-0 border-t border-gray-200 px-3 py-2 dark:border-slate-700">
        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className={`
            flex h-full w-full items-center
            rounded-lg text-sm text-gray-500
            transition-colors duration-200
            hover:bg-gray-100 hover:text-[var(--primary-color)]
            dark:text-slate-400 dark:hover:bg-slate-800
            ${collapsed ? 'justify-center' : 'gap-2 px-1'}
          `}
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

// import { useState } from 'react'
// import { Link, NavLink } from 'react-router-dom'
// import {
//   LayoutDashboard,
//   Users,
//   ShieldCheck,
//   UserRound,
//   Tags,
//   ClipboardList,
//   CreditCard,
//   ChartNoAxesCombined,
//   Bell,
//   Settings,
//   ChevronsLeft,
//   ChevronsRight,
//   CalendarDays,
//   MessageSquareWarning,
//   UserCog,
// } from 'lucide-react'

// const menuItems = [
//   { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
//   { name: 'Helper Management', path: '/helpers', icon: Users },
//   { name: 'KYC Verification', path: '/kyc', icon: ShieldCheck },
//   { name: 'Customer Management', path: '/customers', icon: UserRound },
//   { name: 'User Management', path: '/users', icon: Users },
//   { name: 'Categories & Pricing', path: '/categories', icon: Tags },
//   { name: 'Booking Management', path: '/bookings', icon: CalendarDays },
//   { name: 'Dispute Management', path: '/disputes', icon: MessageSquareWarning },
//   { name: 'Payment Management', path: '/payments', icon: CreditCard },
//   { name: 'Reports & Analytics', path: '/reports', icon: ChartNoAxesCombined },
//   { name: 'Notifications & Activity', path: '/notifications', icon: Bell },
//   { name: 'Audit Logs', path: '/audit-logs', icon: ClipboardList },
//   { name: 'Settings', path: '/settings', icon: Settings },
//   { name: 'Admin Management', path: '/admins', icon: UserCog },
// ]

// const workspaceItems = menuItems.slice(0, 12)
// const systemItems = menuItems.slice(12)

// export default function Sidebar() {
//   const [collapsed, setCollapsed] = useState(false)

//   const renderMenuItem = (item: (typeof menuItems)[number]) => {
//     const Icon = item.icon

//     return (
//       <NavLink
//         key={item.path}
//         to={item.path}
//         end={item.path === '/dashboard'}
//         title={collapsed ? item.name : undefined}
//         className={({ isActive }) => `
//           group relative flex min-h-[46px] items-center
//           rounded-xl text-[13px] font-medium
//           transition-all duration-200
//           ${collapsed ? 'justify-center px-2' : 'gap-3 px-3'}
//           ${
//             isActive
//               ? 'bg-primary-soft text-primary font-semibold'
//               : 'text-slate-600 hover:bg-primary-soft hover:text-primary dark:text-slate-300 dark:hover:bg-slate-800'
//           }
//         `}
//       >
//         {({ isActive }) => (
//           <>
//             {/* Active menu indicator */}
//             {isActive && (
//               <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-primary" />
//             )}

//             <Icon
//               size={19}
//               strokeWidth={isActive ? 2.2 : 1.8}
//               className={`
//                 shrink-0 transition-colors duration-200
//                 ${
//                   isActive
//                     ? 'text-primary'
//                     : 'text-slate-500 group-hover:text-primary dark:text-slate-400'
//                 }
//               `}
//             />

//             {!collapsed && (
//               <span className="min-w-0 flex-1 truncate">
//                 {item.name}
//               </span>
//             )}
//           </>
//         )}
//       </NavLink>
//     )
//   }

//   return (
//     <aside
//       className={`
//         sticky top-0 z-30 flex h-screen shrink-0 flex-col
//         border-r border-slate-200 bg-white
//         transition-[width] duration-300 ease-in-out
//         dark:border-slate-700 dark:bg-slate-900
//         ${collapsed ? 'w-[76px]' : 'w-[270px]'}
//       `}
//     >
//       {/* Brand Header */}
//       <Link
//         to="/dashboard"
//         aria-label="DOSTH Dashboard"
//         title="DOSTH Dashboard"
//         className={`
//           flex h-[82px] shrink-0 items-center
//           border-b border-slate-200 dark:border-slate-700
//           ${collapsed ? 'justify-center' : 'gap-3 px-5'}
//         `}
//       >
//         <img
//           src="/dosth-logo.png"
//           alt="DOSTH"
//           className="h-11 w-11 shrink-0 rounded-xl object-contain"
//         />

//         {!collapsed && (
//           <div className="min-w-0">
//             <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
//               DOSTH
//             </h1>
//             <p className="text-[10px] font-semibold tracking-[0.16em] text-slate-400">
//               ADMIN CONSOLE
//             </p>
//           </div>
//         )}
//       </Link>

//       {/* Navigation */}
//       <nav
//         aria-label="Admin navigation"
//         className="scrollbar-hidden min-h-0 flex-1 space-y-5 overflow-x-hidden overflow-y-auto px-3 py-5"
//       >
//         {/* Workspace */}
//         <div className="space-y-2">
//           {!collapsed && (
//             <p className="px-3 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
//               Workspace
//             </p>
//           )}

//           <div className="space-y-1">
//             {workspaceItems.map(renderMenuItem)}
//           </div>
//         </div>

//         {/* System */}
//         <div className="space-y-2">
//           {!collapsed && (
//             <p className="px-3 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
//               System
//             </p>
//           )}

//           <div className="space-y-1">
//             {systemItems.map(renderMenuItem)}
//           </div>
//         </div>
//       </nav>

//       {/* Collapse Button */}
//       <div className="shrink-0 border-t border-slate-200 p-3 dark:border-slate-700">
//         <button
//           type="button"
//           onClick={() => setCollapsed((prev) => !prev)}
//           aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
//           title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
//           className={`
//             flex h-10 w-full items-center rounded-xl
//             text-sm font-medium text-slate-500
//             transition-all duration-200
//             hover:bg-primary-soft hover:text-primary
//             dark:text-slate-400 dark:hover:bg-slate-800
//             ${collapsed ? 'justify-center' : 'gap-3 px-3'}
//           `}
//         >
//           {collapsed ? (
//             <ChevronsRight size={20} />
//           ) : (
//             <>
//               <ChevronsLeft size={20} />
//               <span>Collapse sidebar</span>
//             </>
//           )}
//         </button>
//       </div>
//     </aside>
//   )
// }
