// import { useEffect, useState } from 'react'
// import { getDisputes } from '../../services/disputeService'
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
//   Settings2,
//   Megaphone,
//   FileText,
// } from 'lucide-react'

// interface MenuItem {
//   label: string
//   path: string
//   icon: typeof LayoutDashboard
// }

// interface MenuSection {
//   title: string
//   items: MenuItem[]
// }

// const menuSections: MenuSection[] = [
//   {
//     title: 'Overview',
//     items: [
//       {
//         label: 'Dashboard',
//         path: '/dashboard',
//         icon: LayoutDashboard,
//       },
//     ],
//   },
//   {
//     title: 'Operations',
//     items: [
//       {
//         label: 'Helper Management',
//         path: '/helpers',
//         icon: Users,
//       },
//       {
//         label: 'KYC Verification',
//         path: '/kyc',
//         icon: ShieldCheck,
//       },
//       {
//         label: 'Customer Management',
//         path: '/customers',
//         icon: UserRound,
//       },
//       {
//         label: 'User Management',
//         path: '/users',
//         icon: Users,
//       },
//       {
//         label: 'Categories & Pricing',
//         path: '/categories',
//         icon: Tags,
//       },
//     ],
//   },
//   {
//     title: 'Services',
//     items: [
//       {
//         label: 'Service Configurations',
//         path: '/service-configurations',
//         icon: Settings2,
//       },
//       {
//         label: 'Promotions & Offers',
//         path: '/promotions',
//         icon: Megaphone,
//       },
//       {
//         label: 'Booking Management',
//         path: '/bookings',
//         icon: CalendarDays,
//       },
//       {
//         label: 'Dispute Management',
//         path: '/disputes',
//         icon: MessageSquareWarning,
//       },
//       {
//         label: 'Payment Management',
//         path: '/payments',
//         icon: CreditCard,
//       },
//     ],
//   },
//   {
//     title: 'Insights',
//     items: [
//       {
//         label: 'Reports & Analytics',
//         path: '/reports',
//         icon: ChartNoAxesCombined,
//       },
//       {
//         label: 'Notifications & Activity',
//         path: '/notifications',
//         icon: Bell,
//       },
//       {
//         label: 'Audit Logs',
//         path: '/audit-logs',
//         icon: ClipboardList,
//       },
//     ],
//   },
//   {
//     title: 'Admin',
//     items: [
//       {
//         label: 'Admin Management',
//         path: '/admins',
//         icon: UserCog,
//       },
//       {
//         label: 'Legal Content',
//         path: '/legal-content',
//         icon: FileText,
//       },
//       {
//         label: 'Settings',
//         path: '/settings',
//         icon: Settings,
//       },
//     ],
//   },
// ]

// // export default function Sidebar() {
// //   const [collapsed, setCollapsed] = useState(false)

// export default function Sidebar() {
//   const [collapsed, setCollapsed] = useState(false)
//   const [openDisputeCount, setOpenDisputeCount] = useState(0)

//   const toggleSidebar = () => {
//     setCollapsed((previous) => !previous)
//   }

//   // Fetch and periodically refresh the OPEN dispute count.
//   useEffect(() => {
//     let isMounted = true

//     const fetchOpenDisputesCount = async () => {
//       try {
//         const response = await getDisputes({
//           status: ['OPEN'],
//           page: 0,
//           size: 1,
//         })

//         if (isMounted) {
//           setOpenDisputeCount(Number.isFinite(Number(count)) ? Math.max(0, Number(count)) : 0)
//         }
//       } catch {
//         // Keep the sidebar usable if the count request fails.
//         // Do not log API response data or personal information.
//       }
//     }

//     // Fetch count immediately when Sidebar loads.
//     void fetchOpenDisputesCount()

//     // Refresh the count every 30 seconds.
//     const intervalId = window.setInterval(() => {
//       void fetchOpenDisputesCount()
//     }, 30_000)

//     return () => {
//       isMounted = false
//       window.clearInterval(intervalId)
//     }
//   }, [])

//   return (
//     <>
//       <style>
//         {`
//           .admin-sidebar {
//             --sidebar-primary: var(--primary-color, #315D9E);

//             position: relative;
//             width: 260px;
//             height: 100%;
//             min-height: 0;
//             display: flex;
//             flex-direction: column;
//             flex-shrink: 0;
//             overflow: hidden;
//             box-sizing: border-box;
//             isolation: isolate;

//             background: linear-gradient(
//               180deg,
//               #102744 0%,
//               #0D2340 55%,
//               #0A1D36 100%
//             );

//             border-right: 1px solid rgba(255, 255, 255, 0.08);
//             color: #FFFFFF;

//             transition:
//               width 280ms cubic-bezier(0.22, 1, 0.36, 1),
//               box-shadow 200ms ease;
//           }

//           .admin-sidebar.collapsed {
//             width: 76px;
//           }

//           .admin-sidebar::before {
//             content: "";
//             position: absolute;
//             width: 300px;
//             height: 300px;
//             left: -180px;
//             bottom: -80px;
//             border-radius: 50%;

//             background: radial-gradient(
//               circle,
//               color-mix(
//                 in srgb,
//                 var(--sidebar-primary) 35%,
//                 transparent
//               ),
//               transparent 70%
//             );

//             filter: blur(18px);
//             pointer-events: none;
//             z-index: -1;

//             animation: sidebarGlow 12s ease-in-out infinite alternate;
//           }

//           .admin-sidebar::after {
//             content: "";
//             position: absolute;
//             width: 260px;
//             height: 260px;
//             right: -180px;
//             top: 25%;
//             border-radius: 50%;

//             background: radial-gradient(
//               circle,
//               rgba(95, 150, 220, 0.15),
//               transparent 70%
//             );

//             filter: blur(20px);
//             pointer-events: none;
//             z-index: -1;

//             animation: sidebarGlow 16s ease-in-out infinite alternate-reverse;
//           }

//           @keyframes sidebarGlow {
//             from {
//               transform: translate3d(0, 0, 0) scale(0.9);
//             }
//             to {
//               transform: translate3d(22px, -24px, 0) scale(1.12);
//             }
//           }

//           /* Brand and logo */

//           .admin-sidebar-brand {
//             position: relative;
//             z-index: 2;
//             height: 64px;
//             min-height: 64px;
//             display: flex;
//             align-items: center;
//             gap: 11px;
//             padding: 0 22px;
//             border-bottom: 1px solid rgba(255, 255, 255, 0.09);
//             box-sizing: border-box;
//             overflow: hidden;
//           }

//           .admin-sidebar-logo {
//             width: 50px;
//             height: 50px;
//             min-width: 50px;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             flex-shrink: 0;
//             overflow: hidden;
//             border-radius: 0;
//             background: transparent;
//             box-shadow: none;
//             text-decoration: none;

//             transition: transform 200ms ease;
//           }

//           .admin-sidebar-logo:hover {
//             transform: translateY(-2px);
//             background: transparent;
//             box-shadow: none;
//           }

//           .admin-sidebar-logo img {
//             display: block;
//             width: 100%;
//             height: 100%;
//             object-fit: contain;
//             object-position: center;
//             background: transparent;
//           }

//           .admin-sidebar-brand-text {
//             min-width: 0;
//             overflow: hidden;
//             white-space: nowrap;
//             animation: sidebarTextIn 220ms ease both;
//           }

//           .admin-sidebar-brand-name {
//             color: #FFFFFF;
//             font-size: 22px;
//             line-height: 1.2;
//             font-weight: 750;
//             letter-spacing: -0.7px;
//           }

//           .admin-sidebar-brand-subtitle {
//             display: none;
//           }

//           .admin-sidebar.collapsed .admin-sidebar-brand {
//             justify-content: center;
//             padding: 0;
//           }

//           .admin-sidebar.collapsed .admin-sidebar-logo {
//             width: 46px;
//             height: 46px;
//             min-width: 46px;
//           }

//           /* Navigation */

//           .admin-sidebar-nav {
//             position: relative;
//             z-index: 1;
//             flex: 1;
//             min-height: 0;
//             display: flex;
//             flex-direction: column;
//             padding: 9px 13px 16px;
//             overflow-x: hidden;
//             overflow-y: auto;
//             scrollbar-width: none;
//             -ms-overflow-style: none;
//             scroll-behavior: smooth;
//           }

//           .admin-sidebar-nav::-webkit-scrollbar {
//             display: none;
//             width: 0;
//             height: 0;
//           }

//           .admin-sidebar-group {
//             display: flex;
//             flex-direction: column;
//             gap: 3px;
//           }

//           .admin-sidebar-group + .admin-sidebar-group {
//             margin-top: 10px;
//             padding-top: 7px;
//             border-top: 1px solid rgba(210, 225, 245, 0.17);
//           }

//           .admin-sidebar-section {
//             min-height: 37px;
//             display: flex;
//             align-items: center;
//             padding: 10px 13px 5px;
//             color: #A8B9CE;
//             font-size: 10px;
//             font-weight: 750;
//             letter-spacing: 0.75px;
//             text-transform: uppercase;
//             white-space: nowrap;
//             box-sizing: border-box;
//           }

//           /* Navigation links */

//           .admin-nav-link {
//             position: relative;
//             width: 100%;
//             min-height: 38px;
//             display: flex;
//             align-items: center;
//             gap: 13px;
//             padding: 0 13px;
//             border-radius: 9px;
//             color: #E1EAF5;
//             text-decoration: none;
//             font-size: 12.5px;
//             font-weight: 500;
//             white-space: nowrap;
//             box-sizing: border-box;
//             overflow: hidden;

//             transition:
//               background-color 180ms ease,
//               color 180ms ease,
//               transform 180ms ease,
//               box-shadow 180ms ease;
//           }

//           .admin-nav-link::before {
//             content: "";
//             position: absolute;
//             top: 7px;
//             bottom: 7px;
//             left: 0;
//             width: 3px;
//             border-radius: 0 5px 5px 0;
//             background: #FFFFFF;
//             opacity: 0;
//             transform: scaleY(0.5);

//             transition:
//               opacity 180ms ease,
//               transform 180ms ease;
//           }

//           .admin-nav-link:hover {
//             color: #FFFFFF;
//             background: color-mix(
//               in srgb,
//               var(--sidebar-primary) 20%,
//               transparent
//             );
//             transform: translateX(2px);
//           }

//           .admin-nav-link.active {
//             color: #FFFFFF;
//             background: var(--sidebar-primary);
//             font-weight: 700;

//             box-shadow:
//               0 3px 12px color-mix(
//                 in srgb,
//                 var(--sidebar-primary) 25%,
//                 transparent
//               ),
//               inset 0 1px 0 rgba(255, 255, 255, 0.12);
//           }

//           .admin-nav-link.active::before {
//             opacity: 1;
//             transform: scaleY(1);
//           }

//           .admin-nav-icon {
//             width: 19px;
//             height: 19px;
//             min-width: 19px;
//             stroke-width: 1.9;
//             color: #DCE8F7;

//             transition:
//               transform 180ms ease,
//               color 180ms ease;
//           }

//           .admin-nav-link:hover .admin-nav-icon {
//             color: #FFFFFF;
//             transform: scale(1.08);
//           }

//           .admin-nav-link.active .admin-nav-icon {
//             color: #FFFFFF;
//           }

//           .admin-nav-label {
//             min-width: 0;
//             overflow: hidden;
//             text-overflow: ellipsis;
//             animation: sidebarTextIn 200ms ease both;
//           }

//           /* Open dispute count badge */

//           .admin-dispute-badge {
//             flex-shrink: 0;
//             min-width: 21px;
//             height: 21px;
//             display: inline-flex;
//             align-items: center;
//             justify-content: center;
//             margin-left: auto;
//             padding: 0 6px;
//             box-sizing: border-box;
//             border-radius: 999px;
//             background: #DC3545;
//             color: #FFFFFF;
//             font-size: 10px;
//             font-weight: 800;
//             line-height: 1;
//             font-variant-numeric: tabular-nums;
//             border: 1px solid rgba(255, 255, 255, 0.24);
//             box-shadow: 0 2px 7px rgba(220, 53, 69, 0.25);

//             transition:
//               transform 180ms ease,
//               background-color 180ms ease;
//           }

//           .admin-nav-link:hover .admin-dispute-badge {
//             transform: scale(1.08);
//           }

//           .admin-nav-link.active .admin-dispute-badge {
//             background: #FFFFFF;
//             color: #DC3545;
//             border-color: #FFFFFF;
//           }

//           /* Collapsed sidebar */

//           .admin-sidebar.collapsed .admin-sidebar-nav {
//             padding-left: 10px;
//             padding-right: 10px;
//           }

//           .admin-sidebar.collapsed .admin-sidebar-section {
//             justify-content: center;
//             min-height: 22px;
//             padding: 0;
//             overflow: hidden;
//           }

//           .admin-sidebar.collapsed .admin-sidebar-group + .admin-sidebar-group {
//             margin-top: 9px;
//             padding-top: 8px;
//           }

//           .admin-sidebar.collapsed .admin-nav-link {
//             justify-content: center;
//             padding: 0;
//           }

//           .admin-sidebar.collapsed .admin-nav-icon {
//             width: 21px;
//             height: 21px;
//           }

//           .admin-sidebar.collapsed .admin-dispute-badge {
//             position: absolute;
//             top: 1px;
//             right: 1px;
//             min-width: 16px;
//             height: 16px;
//             padding: 0 3px;
//             font-size: 9px;
//             border: 1px solid #102744;
//           }

//           /* Footer */

//           .admin-sidebar-footer {
//             position: relative;
//             z-index: 2;
//             min-height: 58px;
//             display: flex;
//             align-items: center;
//             padding: 0 12px;
//             border-top: 1px solid rgba(255, 255, 255, 0.12);
//             background: rgba(7, 24, 45, 0.42);
//             box-sizing: border-box;
//           }

//           .admin-sidebar-toggle {
//             width: 100%;
//             min-height: 40px;
//             display: flex;
//             align-items: center;
//             justify-content: flex-start;
//             gap: 12px;
//             padding: 0 13px;
//             border: 1px solid transparent;
//             border-radius: 9px;
//             background: transparent;
//             color: #C5D3E5;
//             font-family: inherit;
//             font-size: 12px;
//             font-weight: 600;
//             cursor: pointer;

//             transition:
//               background-color 180ms ease,
//               color 180ms ease,
//               border-color 180ms ease;
//           }

//           .admin-sidebar-toggle:hover {
//             background: color-mix(
//               in srgb,
//               var(--sidebar-primary) 24%,
//               transparent
//             );
//             border-color: color-mix(
//               in srgb,
//               var(--sidebar-primary) 35%,
//               transparent
//             );
//             color: #FFFFFF;
//           }

//           .admin-sidebar-toggle svg {
//             width: 19px;
//             height: 19px;
//             min-width: 19px;
//           }

//           .admin-sidebar.collapsed .admin-sidebar-footer {
//             justify-content: center;
//             padding: 0 8px;
//           }

//           .admin-sidebar.collapsed .admin-sidebar-toggle {
//             justify-content: center;
//             padding: 0;
//           }

//           @keyframes sidebarTextIn {
//             from {
//               opacity: 0;
//               transform: translateX(-5px);
//             }
//             to {
//               opacity: 1;
//               transform: translateX(0);
//             }
//           }

//           /* Accessibility */

//           .admin-nav-link:focus-visible,
//           .admin-sidebar-toggle:focus-visible,
//           .admin-sidebar-logo:focus-visible {
//             outline: 2px solid var(--sidebar-primary);
//             outline-offset: 3px;
//           }

//           /* Dark mode */

//           .dark .admin-sidebar {
//             background: linear-gradient(
//               180deg,
//               #102744 0%,
//               #0D2340 55%,
//               #0A1D36 100%
//             );
//             border-right-color: rgba(255, 255, 255, 0.08);
//           }

//           /* Responsive */

//           @media (max-width: 768px) {
//             .admin-sidebar {
//               width: 250px;
//             }

//             .admin-sidebar.collapsed {
//               width: 68px;
//             }

//             .admin-sidebar-brand {
//               height: 60px;
//               min-height: 60px;
//             }

//             .admin-nav-link {
//               min-height: 37px;
//               font-size: 12px;
//             }
//           }

//           @media (max-width: 380px) {
//             .admin-sidebar {
//               width: 225px;
//             }

//             .admin-sidebar.collapsed {
//               width: 64px;
//             }

//             .admin-sidebar-brand {
//               padding: 0 14px;
//             }

//             .admin-sidebar-nav {
//               padding-left: 9px;
//               padding-right: 9px;
//             }
//           }

//           /* Reduced motion */

//           @media (prefers-reduced-motion: reduce) {
//             .admin-sidebar,
//             .admin-sidebar *,
//             .admin-sidebar::before,
//             .admin-sidebar::after {
//               animation: none !important;
//               transition: none !important;
//               scroll-behavior: auto !important;
//             }
//           }
//         `}
//       </style>

//       <aside
//         className={`admin-sidebar ${collapsed ? 'collapsed' : ''}`}
//         aria-label="Admin sidebar"
//         data-collapsed={collapsed}
//       >
//         {/* Brand */}

//         <div className="admin-sidebar-brand">
//           <Link
//             to="/dashboard"
//             className="admin-sidebar-logo"
//             aria-label="MyDosth Admin Dashboard"
//             title="MyDosth Admin Dashboard"
//           >
//             <img src="/Dosth-logo-square.svg" alt="MyDosth" />
//           </Link>

//           {!collapsed && (
//             <div className="admin-sidebar-brand-text">
//               <div className="admin-sidebar-brand-name">MyDosth</div>
//             </div>
//           )}
//         </div>

//         {/* Navigation */}

//         <nav className="admin-sidebar-nav" aria-label="Main navigation">
//           {menuSections.map((section) => (
//             <div key={section.title} className="admin-sidebar-group">
//               <div className="admin-sidebar-section">{!collapsed && section.title}</div>

//               {section.items.map((item) => {
//                 const Icon = item.icon
//                 const isDisputes = item.path === '/disputes'

//                 return (
//                   <NavLink
//                     key={item.path}
//                     to={item.path}
//                     end={item.path === '/dashboard'}
//                     title={
//                       collapsed
//                         ? isDisputes
//                           ? `${item.label} (${openDisputeCount} open)`
//                           : item.label
//                         : undefined
//                     }
//                     aria-label={
//                       isDisputes ? `${item.label}, ${openDisputeCount} open disputes` : item.label
//                     }
//                     className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}
//                   >
//                     <Icon className="admin-nav-icon" aria-hidden="true" />

//                     {!collapsed && <span className="admin-nav-label">{item.label}</span>}

//                     {isDisputes && openDisputeCount > 0 && (
//                       <span
//                         className="admin-dispute-badge"
//                         aria-label={`${openDisputeCount} open disputes`}
//                       >
//                         {openDisputeCount > 99 ? '99+' : openDisputeCount}
//                       </span>
//                     )}
//                   </NavLink>
//                 )
//               })}
//             </div>
//           ))}
//         </nav>

//         {/* Collapse / Expand */}

//         <div className="admin-sidebar-footer">
//           <button
//             type="button"
//             className="admin-sidebar-toggle"
//             onClick={toggleSidebar}
//             aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
//             aria-expanded={!collapsed}
//             title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
//           >
//             {collapsed ? <ChevronsRight aria-hidden="true" /> : <ChevronsLeft aria-hidden="true" />}

//             {!collapsed && <span>Collapse sidebar</span>}
//           </button>
//         </div>
//       </aside>
//     </>
//   )
// }

import { useEffect, useState } from 'react'
import { getDisputes } from '../../services/disputeService'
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
  Settings2,
  Megaphone,
  FileText,
} from 'lucide-react'

interface MenuItem {
  label: string
  path: string
  icon: typeof LayoutDashboard
}

interface MenuSection {
  title: string
  items: MenuItem[]
}

const menuSections: MenuSection[] = [
  {
    title: 'Overview',
    items: [
      {
        label: 'Dashboard',
        path: '/dashboard',
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: 'Operations',
    items: [
      {
        label: 'Helper Management',
        path: '/helpers',
        icon: Users,
      },
      {
        label: 'KYC Verification',
        path: '/kyc',
        icon: ShieldCheck,
      },
      {
        label: 'Customer Management',
        path: '/customers',
        icon: UserRound,
      },
      {
        label: 'User Management',
        path: '/users',
        icon: Users,
      },
      {
        label: 'Categories & Pricing',
        path: '/categories',
        icon: Tags,
      },
    ],
  },
  {
    title: 'Services',
    items: [
      {
        label: 'Service Configurations',
        path: '/service-configurations',
        icon: Settings2,
      },
      {
        label: 'Promotions & Offers',
        path: '/promotions',
        icon: Megaphone,
      },
      {
        label: 'Booking Management',
        path: '/bookings',
        icon: CalendarDays,
      },
      {
        label: 'Dispute Management',
        path: '/disputes',
        icon: MessageSquareWarning,
      },
      {
        label: 'Payment Management',
        path: '/payments',
        icon: CreditCard,
      },
    ],
  },
  {
    title: 'Insights',
    items: [
      {
        label: 'Reports & Analytics',
        path: '/reports',
        icon: ChartNoAxesCombined,
      },
      {
        label: 'Notifications & Activity',
        path: '/notifications',
        icon: Bell,
      },
      {
        label: 'Audit Logs',
        path: '/audit-logs',
        icon: ClipboardList,
      },
    ],
  },
  {
    title: 'Admin',
    items: [
      {
        label: 'Admin Management',
        path: '/admins',
        icon: UserCog,
      },
      {
        label: 'Legal Content',
        path: '/legal-content',
        icon: FileText,
      },
      {
        label: 'Settings',
        path: '/settings',
        icon: Settings,
      },
    ],
  },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const [openDisputeCount, setOpenDisputeCount] = useState(0)

  const toggleSidebar = () => {
    setCollapsed((previous) => !previous)
  }

  // Fetch and periodically refresh the OPEN dispute count.
  useEffect(() => {
    let isMounted = true

    const fetchOpenDisputesCount = async () => {
      try {
        const response = await getDisputes({
          status: ['OPEN'],
          page: 0,
          size: 1,
        })

        if (isMounted) {
          const count = Number(response.totalElements)

          setOpenDisputeCount(Number.isFinite(count) ? Math.max(0, count) : 0)
        }
      } catch {
        // Keep the sidebar usable if the count request fails.
      }
    }

    void fetchOpenDisputesCount()

    const intervalId = window.setInterval(() => {
      void fetchOpenDisputesCount()
    }, 30_000)

    return () => {
      isMounted = false
      window.clearInterval(intervalId)
    }
  }, [])

  return (
    <>
      <style>
        {`
          .admin-sidebar {
            --sidebar-primary: var(--primary-color, #315D9E);
            position: relative;
            width: 260px;
            height: 100%;
            min-height: 0;
            display: flex;
            flex-direction: column;
            flex-shrink: 0;
            overflow: hidden;
            box-sizing: border-box;
            isolation: isolate;
            background: linear-gradient(180deg, #102744 0%, #0D2340 55%, #0A1D36 100%);
            border-right: 1px solid rgba(255, 255, 255, 0.08);
            color: #FFFFFF;
            transition: width 280ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 200ms ease;
          }

          .admin-sidebar.collapsed { width: 76px; }

          .admin-sidebar::before {
            content: "";
            position: absolute;
            width: 300px;
            height: 300px;
            left: -180px;
            bottom: -80px;
            border-radius: 50%;
            background: radial-gradient(circle, color-mix(in srgb, var(--sidebar-primary) 35%, transparent), transparent 70%);
            filter: blur(18px);
            pointer-events: none;
            z-index: -1;
            animation: sidebarGlow 12s ease-in-out infinite alternate;
          }

          .admin-sidebar::after {
            content: "";
            position: absolute;
            width: 260px;
            height: 260px;
            right: -180px;
            top: 25%;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(95, 150, 220, 0.15), transparent 70%);
            filter: blur(20px);
            pointer-events: none;
            z-index: -1;
            animation: sidebarGlow 16s ease-in-out infinite alternate-reverse;
          }

          @keyframes sidebarGlow {
            from { transform: translate3d(0, 0, 0) scale(0.9); }
            to { transform: translate3d(22px, -24px, 0) scale(1.12); }
          }

          .admin-sidebar-brand {
            position: relative;
            z-index: 2;
            height: 64px;
            min-height: 64px;
            display: flex;
            align-items: center;
            gap: 11px;
            padding: 0 22px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.09);
            box-sizing: border-box;
            overflow: hidden;
          }

          .admin-sidebar-logo {
            width: 50px;
            height: 50px;
            min-width: 50px;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            overflow: hidden;
            border-radius: 0;
            background: transparent;
            box-shadow: none;
            text-decoration: none;
            transition: transform 200ms ease;
          }

          .admin-sidebar-logo:hover {
            transform: translateY(-2px);
            background: transparent;
            box-shadow: none;
          }

          .admin-sidebar-logo img {
            display: block;
            width: 100%;
            height: 100%;
            object-fit: contain;
            object-position: center;
            background: transparent;
          }

          .admin-sidebar-brand-text {
            min-width: 0;
            overflow: hidden;
            white-space: nowrap;
            animation: sidebarTextIn 220ms ease both;
          }

          .admin-sidebar-brand-name {
            color: #FFFFFF;
            font-size: 22px;
            line-height: 1.2;
            font-weight: 750;
            letter-spacing: -0.7px;
          }

          .admin-sidebar-brand-subtitle { display: none; }

          .admin-sidebar.collapsed .admin-sidebar-brand {
            justify-content: center;
            padding: 0;
          }

          .admin-sidebar.collapsed .admin-sidebar-logo {
            width: 46px;
            height: 46px;
            min-width: 46px;
          }

          .admin-sidebar-nav {
            position: relative;
            z-index: 1;
            flex: 1;
            min-height: 0;
            display: flex;
            flex-direction: column;
            padding: 9px 13px 16px;
            overflow-x: hidden;
            overflow-y: auto;
            scrollbar-width: none;
            -ms-overflow-style: none;
            scroll-behavior: smooth;
          }

          .admin-sidebar-nav::-webkit-scrollbar {
            display: none;
            width: 0;
            height: 0;
          }

          .admin-sidebar-group {
            display: flex;
            flex-direction: column;
            gap: 3px;
          }

          .admin-sidebar-group + .admin-sidebar-group {
            margin-top: 10px;
            padding-top: 7px;
            border-top: 1px solid rgba(210, 225, 245, 0.17);
          }

          .admin-sidebar-section {
            min-height: 37px;
            display: flex;
            align-items: center;
            padding: 10px 13px 5px;
            color: #A8B9CE;
            font-size: 10px;
            font-weight: 750;
            letter-spacing: 0.75px;
            text-transform: uppercase;
            white-space: nowrap;
            box-sizing: border-box;
          }

          .admin-nav-link {
            position: relative;
            width: 100%;
            min-height: 38px;
            display: flex;
            align-items: center;
            gap: 13px;
            padding: 0 13px;
            border-radius: 9px;
            color: #E1EAF5;
            text-decoration: none;
            font-size: 12.5px;
            font-weight: 500;
            white-space: nowrap;
            box-sizing: border-box;
            overflow: hidden;
            transition: background-color 180ms ease, color 180ms ease, transform 180ms ease, box-shadow 180ms ease;
          }

          .admin-nav-link::before {
            content: "";
            position: absolute;
            top: 7px;
            bottom: 7px;
            left: 0;
            width: 3px;
            border-radius: 0 5px 5px 0;
            background: #FFFFFF;
            opacity: 0;
            transform: scaleY(0.5);
            transition: opacity 180ms ease, transform 180ms ease;
          }

          .admin-nav-link:hover {
            color: #FFFFFF;
            background: color-mix(in srgb, var(--sidebar-primary) 20%, transparent);
            transform: translateX(2px);
          }

          .admin-nav-link.active {
            color: #FFFFFF;
            background: var(--sidebar-primary);
            font-weight: 700;
            box-shadow: 0 3px 12px color-mix(in srgb, var(--sidebar-primary) 25%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.12);
          }

          .admin-nav-link.active::before {
            opacity: 1;
            transform: scaleY(1);
          }

          .admin-nav-icon {
            width: 19px;
            height: 19px;
            min-width: 19px;
            stroke-width: 1.9;
            color: #DCE8F7;
            transition: transform 180ms ease, color 180ms ease;
          }

          .admin-nav-link:hover .admin-nav-icon {
            color: #FFFFFF;
            transform: scale(1.08);
          }

          .admin-nav-link.active .admin-nav-icon { color: #FFFFFF; }

          .admin-nav-label {
            min-width: 0;
            overflow: hidden;
            text-overflow: ellipsis;
            animation: sidebarTextIn 200ms ease both;
          }

          .admin-dispute-badge {
            flex-shrink: 0;
            min-width: 21px;
            height: 21px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            margin-left: auto;
            padding: 0 6px;
            box-sizing: border-box;
            border-radius: 999px;
            background: #DC3545;
            color: #FFFFFF;
            font-size: 10px;
            font-weight: 800;
            line-height: 1;
            font-variant-numeric: tabular-nums;
            border: 1px solid rgba(255, 255, 255, 0.24);
            box-shadow: 0 2px 7px rgba(220, 53, 69, 0.25);
            transition: transform 180ms ease, background-color 180ms ease;
          }

          .admin-nav-link:hover .admin-dispute-badge { transform: scale(1.08); }

          .admin-nav-link.active .admin-dispute-badge {
            background: #FFFFFF;
            color: #DC3545;
            border-color: #FFFFFF;
          }

          .admin-sidebar.collapsed .admin-sidebar-nav {
            padding-left: 10px;
            padding-right: 10px;
          }

          .admin-sidebar.collapsed .admin-sidebar-section {
            justify-content: center;
            min-height: 22px;
            padding: 0;
            overflow: hidden;
          }

          .admin-sidebar.collapsed .admin-sidebar-group + .admin-sidebar-group {
            margin-top: 9px;
            padding-top: 8px;
          }

          .admin-sidebar.collapsed .admin-nav-link {
            justify-content: center;
            padding: 0;
          }

          .admin-sidebar.collapsed .admin-nav-icon {
            width: 21px;
            height: 21px;
          }

          .admin-sidebar.collapsed .admin-dispute-badge {
            position: absolute;
            top: 1px;
            right: 1px;
            min-width: 16px;
            height: 16px;
            padding: 0 3px;
            font-size: 9px;
            border: 1px solid #102744;
          }

          .admin-sidebar-footer {
            position: relative;
            z-index: 2;
            min-height: 58px;
            display: flex;
            align-items: center;
            padding: 0 12px;
            border-top: 1px solid rgba(255, 255, 255, 0.12);
            background: rgba(7, 24, 45, 0.42);
            box-sizing: border-box;
          }

          .admin-sidebar-toggle {
            width: 100%;
            min-height: 40px;
            display: flex;
            align-items: center;
            justify-content: flex-start;
            gap: 12px;
            padding: 0 13px;
            border: 1px solid transparent;
            border-radius: 9px;
            background: transparent;
            color: #C5D3E5;
            font-family: inherit;
            font-size: 12px;
            font-weight: 600;
            cursor: pointer;
            transition: background-color 180ms ease, color 180ms ease, border-color 180ms ease;
          }

          .admin-sidebar-toggle:hover {
            background: color-mix(in srgb, var(--sidebar-primary) 24%, transparent);
            border-color: color-mix(in srgb, var(--sidebar-primary) 35%, transparent);
            color: #FFFFFF;
          }

          .admin-sidebar-toggle svg {
            width: 19px;
            height: 19px;
            min-width: 19px;
          }

          .admin-sidebar.collapsed .admin-sidebar-footer {
            justify-content: center;
            padding: 0 8px;
          }

          .admin-sidebar.collapsed .admin-sidebar-toggle {
            justify-content: center;
            padding: 0;
          }

          @keyframes sidebarTextIn {
            from { opacity: 0; transform: translateX(-5px); }
            to { opacity: 1; transform: translateX(0); }
          }

          .admin-nav-link:focus-visible,
          .admin-sidebar-toggle:focus-visible,
          .admin-sidebar-logo:focus-visible {
            outline: 2px solid var(--sidebar-primary);
            outline-offset: 3px;
          }

          .dark .admin-sidebar {
            background: linear-gradient(180deg, #102744 0%, #0D2340 55%, #0A1D36 100%);
            border-right-color: rgba(255, 255, 255, 0.08);
          }

          @media (max-width: 768px) {
            .admin-sidebar { width: 250px; }
            .admin-sidebar.collapsed { width: 68px; }
            .admin-sidebar-brand {
              height: 60px;
              min-height: 60px;
            }
            .admin-nav-link {
              min-height: 37px;
              font-size: 12px;
            }
          }

          @media (max-width: 380px) {
            .admin-sidebar { width: 225px; }
            .admin-sidebar.collapsed { width: 64px; }
            .admin-sidebar-brand { padding: 0 14px; }
            .admin-sidebar-nav {
              padding-left: 9px;
              padding-right: 9px;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .admin-sidebar,
            .admin-sidebar *,
            .admin-sidebar::before,
            .admin-sidebar::after {
              animation: none !important;
              transition: none !important;
              scroll-behavior: auto !important;
            }
          }
        `}
      </style>

      <aside
        className={`admin-sidebar ${collapsed ? 'collapsed' : ''}`}
        aria-label="Admin sidebar"
        data-collapsed={collapsed}
      >
        <div className="admin-sidebar-brand">
          <Link
            to="/dashboard"
            className="admin-sidebar-logo"
            aria-label="MyDosth Admin Dashboard"
            title="MyDosth Admin Dashboard"
          >
            <img src="/Dosth-logo-square.svg" alt="MyDosth" />
          </Link>

          {!collapsed && (
            <div className="admin-sidebar-brand-text">
              <div className="admin-sidebar-brand-name">MyDosth</div>
            </div>
          )}
        </div>

        <nav className="admin-sidebar-nav" aria-label="Main navigation">
          {menuSections.map((section) => (
            <div key={section.title} className="admin-sidebar-group">
              <div className="admin-sidebar-section">{!collapsed && section.title}</div>

              {section.items.map((item) => {
                const Icon = item.icon
                const isDisputes = item.path === '/disputes'

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/dashboard'}
                    title={
                      collapsed
                        ? isDisputes
                          ? `${item.label} (${openDisputeCount} open)`
                          : item.label
                        : undefined
                    }
                    aria-label={
                      isDisputes ? `${item.label}, ${openDisputeCount} open disputes` : item.label
                    }
                    className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}
                  >
                    <Icon className="admin-nav-icon" aria-hidden="true" />

                    {!collapsed && <span className="admin-nav-label">{item.label}</span>}

                    {isDisputes && openDisputeCount > 0 && (
                      <span
                        className="admin-dispute-badge"
                        aria-label={`${openDisputeCount} open disputes`}
                      >
                        {openDisputeCount > 99 ? '99+' : openDisputeCount}
                      </span>
                    )}
                  </NavLink>
                )
              })}
            </div>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <button
            type="button"
            className="admin-sidebar-toggle"
            onClick={toggleSidebar}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-expanded={!collapsed}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronsRight aria-hidden="true" /> : <ChevronsLeft aria-hidden="true" />}

            {!collapsed && <span>Collapse sidebar</span>}
          </button>
        </div>
      </aside>
    </>
  )
}
