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
} from 'lucide-react'

const menuItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Helper Management', path: '/helpers', icon: Users },
  { name: 'KYC Verification', path: '/kyc', icon: ShieldCheck },
  { name: 'Customer Management', path: '/customers', icon: UserRound },
  { name: 'User Management', path: '/users', icon: Users },
  { name: 'Categories & Pricing', path: '/categories', icon: Tags },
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
            Dosth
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
