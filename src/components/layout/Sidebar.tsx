// import { useState } from 'react'
// import { NavLink } from 'react-router-dom'
// import DosthLogo from '../common/DosthLogo'

// type SidebarIconName =
//   | 'dashboard'
//   | 'users'
//   | 'shield'
//   | 'customer'
//   | 'categories'
//   | 'bookings'
//   | 'disputes'
//   | 'payments'
//   | 'reports'
//   | 'notifications'
//   | 'audit'
//   | 'settings'

// type SidebarItem = {
//   label: string
//   icon: SidebarIconName
//   path?: string
// }

// const sidebarItems: SidebarItem[] = [
//   { label: 'Dashboard', icon: 'dashboard', path: '/dashboard' },
//   { label: 'KYC Verification', icon: 'shield', path: '/kyc' },
//   { label: 'Helper Management', icon: 'users' },
//   { label: 'Customer Management', icon: 'customer' },
//   { label: 'User Management', icon: 'users', path: '/users' },
//   { label: 'Categories & Pricing', icon: 'categories' },
//   { label: 'Booking Management', icon: 'bookings' },
//   { label: 'Dispute Management', icon: 'disputes' },
//   { label: 'Payment Management', icon: 'payments' },
//   { label: 'Reports & Analytics', icon: 'reports' },
//   { label: 'Notifications & Activity', icon: 'notifications' },
//   { label: 'Audit Logs', icon: 'audit' },
//   { label: 'Settings', icon: 'settings' },
// ]

// function SidebarIcon({ name }: { name: SidebarIconName }) {
//   const iconProps = {
//     'aria-hidden': true as const,
//     className: 'h-4.5 w-4.5 shrink-0',
//     fill: 'none',
//     stroke: 'currentColor',
//     strokeLinecap: 'round' as const,
//     strokeLinejoin: 'round' as const,
//     strokeWidth: 1.7,
//     viewBox: '0 0 24 24',
//   }

//   switch (name) {
//     case 'dashboard':
//       return (
//         <svg {...iconProps}>
//           <rect x="3.5" y="3.5" width="7" height="7" rx="1" />
//           <rect x="13.5" y="3.5" width="7" height="5" rx="1" />
//           <rect x="13.5" y="11.5" width="7" height="9" rx="1" />
//           <rect x="3.5" y="13.5" width="7" height="7" rx="1" />
//         </svg>
//       )
//     case 'users':
//       return (
//         <svg {...iconProps}>
//           <circle cx="9" cy="8" r="3.25" />
//           <path d="M3.5 20v-1.6A4.4 4.4 0 0 1 7.9 14h2.2a4.4 4.4 0 0 1 4.4 4.4V20M16 5.2a3.3 3.3 0 0 1 0 6.4M17 14.2a4.2 4.2 0 0 1 3.5 4.2V20" />
//         </svg>
//       )
//     case 'shield':
//       return (
//         <svg {...iconProps}>
//           <path d="M12 3 19 6v5c0 4.3-2.8 7.6-7 9.5C7.8 18.6 5 15.3 5 11V6l7-3Z" />
//           <path d="m9.5 12 1.7 1.7 3.6-3.8" />
//         </svg>
//       )
//     case 'customer':
//       return (
//         <svg {...iconProps}>
//           <circle cx="12" cy="8" r="3.25" />
//           <path d="M5.5 20v-1.2a6.5 6.5 0 0 1 13 0V20" />
//         </svg>
//       )
//     case 'categories':
//       return (
//         <svg {...iconProps}>
//           <path d="M20.5 13.5 13 21l-10-10V3h8l9.5 10.5Z" />
//           <circle cx="7.5" cy="7.5" r="1" />
//         </svg>
//       )
//     case 'bookings':
//       return (
//         <svg {...iconProps}>
//           <rect x="5" y="4.5" width="14" height="16" rx="2" />
//           <path d="M9 4.5v-2m6 2v-2M8.5 10h7m-7 4h7m-7 4h4" />
//         </svg>
//       )
//     case 'disputes':
//       return (
//         <svg {...iconProps}>
//           <path d="M12 3 19 6v5c0 4.3-2.8 7.6-7 9.5C7.8 18.6 5 15.3 5 11V6l7-3Z" />
//           <path d="M12 8v4m0 3h.01" />
//         </svg>
//       )
//     case 'payments':
//       return (
//         <svg {...iconProps}>
//           <path d="M4 6.5h15a2 2 0 0 1 2 2V19H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h13v3.5" />
//           <path d="M16 12h5v4h-5a2 2 0 0 1 0-4Z" />
//         </svg>
//       )
//     case 'reports':
//       return (
//         <svg {...iconProps}>
//           <path d="M4 20V4m0 16h17" />
//           <path d="M8 16v-5m5 5V7m5 9v-8" />
//         </svg>
//       )
//     case 'notifications':
//       return (
//         <svg {...iconProps}>
//           <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
//         </svg>
//       )
//     case 'audit':
//       return (
//         <svg {...iconProps}>
//           <path d="M3.5 12a8.5 8.5 0 1 0 2.4-5.9L3.5 8.5" />
//           <path d="M3.5 3.5v5h5M12 7v5l3 2" />
//         </svg>
//       )
//     case 'settings':
//       return (
//         <svg {...iconProps}>
//           <path d="m10 3 .5 2.1a7.5 7.5 0 0 1 3 0L14 3l2.4 1.4-.9 2a7.5 7.5 0 0 1 2.1 2.1l2-.9L21 10l-2.1.5a7.5 7.5 0 0 1 0 3l2.1.5-1.4 2.4-2-.9a7.5 7.5 0 0 1-2.1 2.1l.9 2L14 21l-.5-2.1a7.5 7.5 0 0 1-3 0L10 21l-2.4-1.4.9-2a7.5 7.5 0 0 1-2.1-2.1l-2 .9L3 14l2.1-.5a7.5 7.5 0 0 1 0-3L3 10l1.4-2.4 2 .9a7.5 7.5 0 0 1 2.1-2.1l-.9-2L10 3Z" />
//           <circle cx="12" cy="12" r="3" />
//         </svg>
//       )
//   }
// }

// export default function Sidebar() {
//   const [collapsed, setCollapsed] = useState(false)

//   return (
//     <aside
//       className={`sticky top-0 flex h-screen shrink-0 flex-col border-r border-slate-200 bg-white transition-[width] ${
//         collapsed ? 'w-14' : 'w-57.5'
//       }`}
//     >
//       <div
//         className={`flex h-15.5 shrink-0 items-center border-b border-slate-200 ${
//           collapsed ? 'justify-center px-2' : 'gap-2.5 px-3'
//         }`}
//       >
//         <DosthLogo />
//         {!collapsed && <span className="text-sm font-semibold text-slate-900">Dosth</span>}
//       </div>

//       <nav
//         aria-label="Main navigation"
//         className="scrollbar-hidden flex-1 overflow-y-auto px-2 py-3"
//       >
//         {sidebarItems.map((item) => {
//           const itemContent = (
//             <>
//               <SidebarIcon name={item.icon} />
//               {!collapsed && <span className="truncate">{item.label}</span>}
//             </>
//           )
//           const className =
//             'flex min-h-9 w-full items-center rounded-md text-[13px] font-medium transition ' +
//             (collapsed ? 'justify-center px-2' : 'gap-2.5 px-2.5')

//           if (item.path) {
//             return (
//               <NavLink
//                 aria-label={collapsed ? item.label : undefined}
//                 className={({ isActive }) =>
//                   `${className} ${
//                     isActive
//                       ? 'bg-blue-50 text-blue-700'
//                       : 'text-slate-700 hover:bg-slate-50 hover:text-slate-950'
//                   }`
//                 }
//                 end
//                 key={item.label}
//                 title={collapsed ? item.label : undefined}
//                 to={item.path}
//               >
//                 {itemContent}
//               </NavLink>
//             )
//           }

//           return (
//             <div
//               aria-disabled="true"
//               className={`${className} cursor-default text-slate-900`}
//               key={item.label}
//               title={collapsed ? item.label : 'Not available yet'}
//             >
//               {itemContent}
//             </div>
//           )
//         })}
//       </nav>

//       <div className="shrink-0 border-t border-slate-200 p-2">
//         <button
//           aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
//           className={`flex min-h-8 w-full items-center rounded-md text-xs text-slate-500 transition hover:bg-slate-50 hover:text-slate-800 ${
//             collapsed ? 'justify-center px-2' : 'gap-2 px-2.5'
//           }`}
//           onClick={() => setCollapsed((value) => !value)}
//           type="button"
//         >
//           <svg
//             aria-hidden="true"
//             className={`h-4 w-4 transition-transform ${collapsed ? 'rotate-180' : ''}`}
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="1.5"
//             viewBox="0 0 20 20"
//           >
//             <path d="m11 5-5 5 5 5m8-10-5 5 5 5" />
//           </svg>
//           {!collapsed && 'Collapse'}
//         </button>
//       </div>
//     </aside>
//   )
// }
import { useState } from 'react'
import { NavLink } from 'react-router-dom'

type SidebarIconName =
  | 'dashboard'
  | 'users'
  | 'shield'
  | 'customer'
  | 'categories'
  | 'bookings'
  | 'disputes'
  | 'payments'
  | 'reports'
  | 'notifications'
  | 'audit'
  | 'settings'

type SidebarItem = {
  label: string
  icon: SidebarIconName
  path?: string
}

const sidebarItems: SidebarItem[] = [
  { label: 'Dashboard', icon: 'dashboard', path: '/dashboard' },
  { label: 'KYC Verification', icon: 'shield', path: '/kyc' },
  { label: 'Helper Management', icon: 'users' },
  { label: 'Customer Management', icon: 'customer' },
  { label: 'User Management', icon: 'users', path: '/users' },
  { label: 'Categories & Pricing', icon: 'categories' },
  { label: 'Booking Management', icon: 'bookings' },
  { label: 'Dispute Management', icon: 'disputes' },
  { label: 'Payment Management', icon: 'payments' },
  { label: 'Reports & Analytics', icon: 'reports' },
  { label: 'Notifications & Activity', icon: 'notifications' },
  { label: 'Audit Logs', icon: 'audit' },
  { label: 'Settings', icon: 'settings' },
]

function SidebarIcon({ name }: { name: SidebarIconName }) {
  const iconProps = {
    'aria-hidden': true as const,
    className: 'h-4.5 w-4.5 shrink-0',
    fill: 'none',
    stroke: 'currentColor',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    strokeWidth: 1.7,
    viewBox: '0 0 24 24',
  }

  switch (name) {
    case 'dashboard':
      return (
        <svg {...iconProps}>
          <rect x="3.5" y="3.5" width="7" height="7" rx="1" />
          <rect x="13.5" y="3.5" width="7" height="5" rx="1" />
          <rect x="13.5" y="11.5" width="7" height="9" rx="1" />
          <rect x="3.5" y="13.5" width="7" height="7" rx="1" />
        </svg>
      )
    case 'users':
      return (
        <svg {...iconProps}>
          <circle cx="9" cy="8" r="3.25" />
          <path d="M3.5 20v-1.6A4.4 4.4 0 0 1 7.9 14h2.2a4.4 4.4 0 0 1 4.4 4.4V20M16 5.2a3.3 3.3 0 0 1 0 6.4M17 14.2a4.2 4.2 0 0 1 3.5 4.2V20" />
        </svg>
      )
    case 'shield':
      return (
        <svg {...iconProps}>
          <path d="M12 3 19 6v5c0 4.3-2.8 7.6-7 9.5C7.8 18.6 5 15.3 5 11V6l7-3Z" />
          <path d="m9.5 12 1.7 1.7 3.6-3.8" />
        </svg>
      )
    case 'customer':
      return (
        <svg {...iconProps}>
          <circle cx="12" cy="8" r="3.25" />
          <path d="M5.5 20v-1.2a6.5 6.5 0 0 1 13 0V20" />
        </svg>
      )
    case 'categories':
      return (
        <svg {...iconProps}>
          <path d="M20.5 13.5 13 21l-10-10V3h8l9.5 10.5Z" />
          <circle cx="7.5" cy="7.5" r="1" />
        </svg>
      )
    case 'bookings':
      return (
        <svg {...iconProps}>
          <rect x="5" y="4.5" width="14" height="16" rx="2" />
          <path d="M9 4.5v-2m6 2v-2M8.5 10h7m-7 4h7m-7 4h4" />
        </svg>
      )
    case 'disputes':
      return (
        <svg {...iconProps}>
          <path d="M12 3 19 6v5c0 4.3-2.8 7.6-7 9.5C7.8 18.6 5 15.3 5 11V6l7-3Z" />
          <path d="M12 8v4m0 3h.01" />
        </svg>
      )
    case 'payments':
      return (
        <svg {...iconProps}>
          <path d="M4 6.5h15a2 2 0 0 1 2 2V19H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h13v3.5" />
          <path d="M16 12h5v4h-5a2 2 0 0 1 0-4Z" />
        </svg>
      )
    case 'reports':
      return (
        <svg {...iconProps}>
          <path d="M4 20V4m0 16h17" />
          <path d="M8 16v-5m5 5V7m5 9v-8" />
        </svg>
      )
    case 'notifications':
      return (
        <svg {...iconProps}>
          <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
        </svg>
      )
    case 'audit':
      return (
        <svg {...iconProps}>
          <path d="M3.5 12a8.5 8.5 0 1 0 2.4-5.9L3.5 8.5" />
          <path d="M3.5 3.5v5h5M12 7v5l3 2" />
        </svg>
      )
    case 'settings':
      return (
        <svg {...iconProps}>
          <path d="m10 3 .5 2.1a7.5 7.5 0 0 1 3 0L14 3l2.4 1.4-.9 2a7.5 7.5 0 0 1 2.1 2.1l2-.9L21 10l-2.1.5a7.5 7.5 0 0 1 0 3l2.1.5-1.4 2.4-2-.9a7.5 7.5 0 0 1-2.1 2.1l.9 2L14 21l-.5-2.1a7.5 7.5 0 0 1-3 0L10 21l-2.4-1.4.9-2a7.5 7.5 0 0 1-2.1-2.1l-2 .9L3 14l2.1-.5a7.5 7.5 0 0 1 0-3L3 10l1.4-2.4 2 .9a7.5 7.5 0 0 1 2.1-2.1l-.9-2L10 3Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      )
  }
}

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={`sticky top-0 flex h-screen shrink-0 flex-col border-r border-slate-200 bg-white transition-[width] ${
        collapsed ? 'w-14' : 'w-57.5'
      }`}
    >
      <div
        className={`flex h-15.5 shrink-0 items-center border-b border-slate-200 ${
          collapsed ? 'justify-center px-2' : 'gap-2.5 px-3'
        }`}
      >
        <img
          alt="Dosth"
          className="h-9 w-9 shrink-0 rounded-lg bg-white object-contain"
          height={36}
          src="/dosth-logo.png"
          width={36}
        />
        {!collapsed && <span className="text-sm font-semibold text-slate-900">Dosth</span>}
      </div>

      <nav
        aria-label="Main navigation"
        className="scrollbar-hidden flex-1 overflow-y-auto px-2 py-3"
      >
        {sidebarItems.map((item) => {
          const itemContent = (
            <>
              <SidebarIcon name={item.icon} />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </>
          )
          const className =
            'flex min-h-9 w-full items-center rounded-md text-[13px] font-medium transition ' +
            (collapsed ? 'justify-center px-2' : 'gap-2.5 px-2.5')

          if (item.path) {
            return (
              <NavLink
                aria-label={collapsed ? item.label : undefined}
                className={({ isActive }) =>
                  `${className} ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-slate-950'
                  }`
                }
                end
                key={item.label}
                title={collapsed ? item.label : undefined}
                to={item.path}
              >
                {itemContent}
              </NavLink>
            )
          }

          return (
            <div
              aria-disabled="true"
              className={`${className} cursor-default text-slate-900`}
              key={item.label}
              title={collapsed ? item.label : 'Not available yet'}
            >
              {itemContent}
            </div>
          )
        })}
      </nav>

      <div className="shrink-0 border-t border-slate-200 p-2">
        <button
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className={`flex min-h-8 w-full items-center rounded-md text-xs text-slate-500 transition hover:bg-slate-50 hover:text-slate-800 ${
            collapsed ? 'justify-center px-2' : 'gap-2 px-2.5'
          }`}
          onClick={() => setCollapsed((value) => !value)}
          type="button"
        >
          <svg
            aria-hidden="true"
            className={`h-4 w-4 transition-transform ${collapsed ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 20 20"
          >
            <path d="m11 5-5 5 5 5m8-10-5 5 5 5" />
          </svg>
          {!collapsed && 'Collapse'}
        </button>
      </div>
    </aside>
  )
}