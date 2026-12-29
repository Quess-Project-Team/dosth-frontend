import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Bell, LockKeyhole, LogOut, ChevronDown, ShieldCheck } from 'lucide-react'

import axiosClient from '../../api/axiosClient'
import { ENDPOINTS } from '../../api/endpoints'
import { useAuthContext } from '../../context/useAuthContext'
import type { AdminLogoutRequest } from '../../types/auth.types'
import { tokenStorage } from '../../utils/tokenStorage'

const pageTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/helpers': 'Helper Management',
  '/kyc': 'KYC Verifications',
  '/customers': 'Customer Management',
  '/categories': 'Categories & Pricing',
  '/disputes': 'Disputes & Complaints',
  '/payments': 'Payments & Transactions',
  '/service-configurations': 'Service Configurations',
  '/promotions': 'Promotions & Offers',
  '/users': 'User Management',
  '/bookings': 'Bookings & Scheduling',
  '/reports': 'Reports & Analytics',
  '/audit-logs': 'Audit Logs',
  '/admins': 'Admin Management',
  '/legal-content': 'Legal Content',
  '/change-password': 'Change Password',
  '/notifications': 'Notifications & Activity',
  '/settings': 'Settings',
}
export default function Navbar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { clearSession } = useAuthContext()

  const [signingOut, setSigningOut] = useState(false)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const [logoutError, setLogoutError] = useState('')

  const pageTitle =
    pageTitles[pathname] ??
    (pathname.startsWith('/helpers/')
      ? 'Helper Management'
      : pathname.startsWith('/customers/')
        ? 'Customer Management'
        : pathname.startsWith('/disputes/')
          ? 'Disputes & Complaints'
          : pathname.startsWith('/payments/')
            ? 'Payments & Transactions'
            : pathname.startsWith('/bookings/')
              ? 'Bookings & Scheduling'
              : pathname.startsWith('/reports/')
                ? 'Reports & Analytics'
                : pathname.startsWith('/audit-logs/')
                  ? 'Audit Logs'
                  : pathname.startsWith('/settings/')
                    ? 'Settings'
                    : 'Dashboard')

  async function signOut() {
    setLogoutError('')

    const refreshToken = tokenStorage.getRefreshToken()

    if (!refreshToken) {
      clearSession()
      navigate('/login', { replace: true })
      return
    }

    setSigningOut(true)

    try {
      const request: AdminLogoutRequest = {
        refreshToken,
      }

      await axiosClient.post(ENDPOINTS.auth.logout, request)

      clearSession()
      navigate('/login', { replace: true })
    } catch (error) {
      setLogoutError(
        error instanceof Error ? error.message : 'Could not sign out. Please try again.',
      )
    } finally {
      setSigningOut(false)
    }
  }

  return (
    <header className="admin-navbar relative z-30 flex h-16 shrink-0 items-center justify-between border-b px-4 transition-colors duration-300 sm:px-5">
      <style>{`
        /* ==========================================
           NAVBAR THEME
           Uses Settings --primary-color
        ========================================== */

        .admin-navbar {
          --navbar-primary: var(--primary-color, #2563EB);
          --navbar-primary-soft: color-mix(
            in srgb,
            var(--primary-color, #2563EB) 10%,
            transparent
          );
          --navbar-primary-hover: color-mix(
            in srgb,
            var(--primary-color, #2563EB) 15%,
            transparent
          );

          --navbar-bg: #FFFFFF;
          --navbar-text: #17243A;
          --navbar-muted: #68778D;
          --navbar-border: #E1E8F1;
          --navbar-card: #FFFFFF;
          --navbar-shadow: rgba(22, 45, 78, 0.06);

          isolation: isolate;
          overflow: visible;
          background:
            linear-gradient(
              105deg,
              color-mix(in srgb, var(--primary-color, #2563EB) 7%, transparent),
              transparent 45%
            ),
            var(--navbar-bg);
          color: var(--navbar-text);
          border-color: var(--navbar-border);
          box-shadow: 0 3px 16px var(--navbar-shadow);

          transition:
            background 250ms ease,
            color 250ms ease,
            border-color 250ms ease,
            box-shadow 250ms ease;
        }

        /* ==========================================
           ANIMATED BACKGROUND
        ========================================== */

        .admin-navbar::before {
          content: "";
          position: absolute;
          z-index: 0;
          inset: 0;
          pointer-events: none;
          background:
            radial-gradient(
              circle at 12% 50%,
              color-mix(
                in srgb,
                var(--primary-color, #2563EB) 13%,
                transparent
              ),
              transparent 32%
            ),
            radial-gradient(
              circle at 85% 20%,
              color-mix(
                in srgb,
                var(--primary-color, #2563EB) 8%,
                transparent
              ),
              transparent 35%
            );
          animation: navbarAmbient 14s ease-in-out infinite alternate;
        }

        .admin-navbar::after {
          content: "";
          position: absolute;
          z-index: 0;
          left: 0;
          bottom: -1px;
          width: 100%;
          height: 1px;
          pointer-events: none;
          background: linear-gradient(
            90deg,
            transparent,
            var(--navbar-primary),
            transparent
          );
          opacity: .35;
        }

        .admin-navbar > * {
          position: relative;
          z-index: 1;
        }

        /* ==========================================
           DARK MODE
        ========================================== */

        .dark .admin-navbar,
        .admin-navbar.dark {
          --navbar-bg: #0F1B2D;
          --navbar-text: #F1F5FB;
          --navbar-muted: #A8B7CC;
          --navbar-border: #263750;
          --navbar-card: #14243A;
          --navbar-shadow: rgba(0, 0, 0, .22);

          background:
            linear-gradient(
              105deg,
              color-mix(
                in srgb,
                var(--primary-color, #78A8FF) 13%,
                transparent
              ),
              transparent 55%
            ),
            var(--navbar-bg);

          color: var(--navbar-text);
        }

        .dark .admin-navbar::before,
        .admin-navbar.dark::before {
          background:
            radial-gradient(
              circle at 12% 50%,
              color-mix(
                in srgb,
                var(--primary-color, #78A8FF) 18%,
                transparent
              ),
              transparent 32%
            ),
            radial-gradient(
              circle at 85% 20%,
              color-mix(
                in srgb,
                var(--primary-color, #78A8FF) 11%,
                transparent
              ),
              transparent 35%
            );
        }

        /* ==========================================
           BREADCRUMB
        ========================================== */

        .admin-navbar .navbar-breadcrumb {
          color: var(--navbar-muted);
          transition: color 220ms ease;
        }

        .admin-navbar .navbar-breadcrumb-current {
          color: var(--navbar-primary);
          font-weight: 600;
        }

        /* ==========================================
           NOTIFICATION BUTTON
        ========================================== */

        .admin-navbar .navbar-icon-button {
          position: relative;
          display: grid;
          place-items: center;
          color: var(--navbar-muted);
          background: transparent;
          border: 1px solid transparent;
          transition:
            color 220ms ease,
            background 220ms ease,
            transform 220ms ease,
            border-color 220ms ease,
            box-shadow 220ms ease;
        }

        .admin-navbar .navbar-icon-button:hover {
          color: var(--navbar-primary);
          background: var(--navbar-primary-soft);
          border-color: color-mix(
            in srgb,
            var(--primary-color, #2563EB) 18%,
            transparent
          );
          transform: translateY(-2px);
          box-shadow: 0 5px 12px color-mix(
            in srgb,
            var(--primary-color, #2563EB) 12%,
            transparent
          );
        }

        .admin-navbar .navbar-icon-button:active {
          transform: scale(.94);
        }

        .admin-navbar .navbar-icon-button:focus-visible,
        .admin-navbar .navbar-profile-button:focus-visible,
        .admin-navbar .navbar-menu-item:focus-visible {
          outline: 2px solid var(--navbar-primary);
          outline-offset: 3px;
        }

        /* ==========================================
           DIVIDER
        ========================================== */

        .admin-navbar .navbar-divider {
          background: var(--navbar-border);
        }

        /* ==========================================
           PROFILE BUTTON
        ========================================== */

        .admin-navbar .navbar-profile-button {
          color: var(--navbar-text);
          border: 1px solid transparent;
          transition:
            background 220ms ease,
            border-color 220ms ease,
            transform 220ms ease;
        }

        .admin-navbar .navbar-profile-button:hover,
        .admin-navbar .navbar-profile-button[aria-expanded="true"] {
          background: var(--navbar-primary-soft);
          border-color: color-mix(
            in srgb,
            var(--primary-color, #2563EB) 20%,
            transparent
          );
        }

        .admin-navbar .navbar-profile-button:active {
          transform: scale(.98);
        }

        /* ==========================================
           ADMIN AVATAR
        ========================================== */

        .admin-navbar .navbar-avatar {
          color: #FFFFFF;
          background: var(--navbar-primary);
          box-shadow: 0 4px 11px color-mix(
            in srgb,
            var(--primary-color, #2563EB) 27%,
            transparent
          );
          transition:
            transform 220ms ease,
            box-shadow 220ms ease;
        }

        .admin-navbar .navbar-profile-button:hover .navbar-avatar {
          transform: scale(1.07);
          box-shadow: 0 5px 15px color-mix(
            in srgb,
            var(--primary-color, #2563EB) 38%,
            transparent
          );
        }

        /* ==========================================
           PROFILE DROPDOWN
        ========================================== */

        .admin-navbar .navbar-dropdown {
          color: var(--navbar-text);
          background: var(--navbar-card);
          border: 1px solid var(--navbar-border);
          box-shadow:
            0 14px 35px rgba(20, 35, 60, .13),
            0 3px 10px rgba(20, 35, 60, .05);
          animation: navbarDropdownIn 190ms cubic-bezier(.2,.7,.2,1) both;
          transform-origin: top right;
        }

        .dark .admin-navbar .navbar-dropdown,
        .admin-navbar.dark .navbar-dropdown {
          box-shadow: 0 14px 35px rgba(0, 0, 0, .32);
        }

        .admin-navbar .navbar-menu-item {
          color: var(--navbar-text);
          transition:
            background 180ms ease,
            color 180ms ease,
            padding-left 180ms ease;
        }

        .admin-navbar .navbar-menu-item:hover {
          color: var(--navbar-primary);
          background: var(--navbar-primary-soft);
          padding-left: 15px;
        }

        .admin-navbar .navbar-menu-item:disabled {
          opacity: .5;
          cursor: not-allowed;
        }

        .admin-navbar .navbar-menu-item:disabled:hover {
          padding-left: 12px;
          background: transparent;
          color: var(--navbar-text);
        }

        .admin-navbar .navbar-dropdown-heading {
          color: var(--navbar-muted);
        }

        /* ==========================================
           LOGOUT ERROR
        ========================================== */

        .admin-navbar .navbar-error {
          color: #BE3434;
          background: #FFF1F1;
          border-color: #F5CACA;
        }

        .dark .admin-navbar .navbar-error,
        .admin-navbar.dark .navbar-error {
          color: #FF9999;
          background: #3A2026;
          border-color: #63333D;
        }

        /* ==========================================
           ANIMATIONS
        ========================================== */

        @keyframes navbarAmbient {
          0% {
            background-position: 0% 50%, 100% 20%;
            opacity: .7;
          }

          100% {
            background-position: 25% 50%, 75% 80%;
            opacity: 1;
          }
        }

        @keyframes navbarDropdownIn {
          from {
            opacity: 0;
            transform: translateY(-7px) scale(.975);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        /* ==========================================
           RESPONSIVE DESIGN
        ========================================== */

        @media (max-width: 480px) {
          .admin-navbar {
            padding-left: 12px;
            padding-right: 12px;
          }

          .admin-navbar .navbar-dropdown {
            width: 190px;
          }
        }

        /* ==========================================
           ACCESSIBILITY
        ========================================== */

        @media (prefers-reduced-motion: reduce) {
          .admin-navbar,
          .admin-navbar *,
          .admin-navbar::before,
          .admin-navbar::after,
          .admin-navbar *::before,
          .admin-navbar *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* ==========================================
          NAVBAR BREADCRUMB
          Only one breadcrumb row - no duplicate Admin title
      ========================================== */}

      <div className="min-w-0 flex-1">
        <nav
          aria-label="Breadcrumb"
          className="flex min-w-0 items-center gap-2 text-[11px] leading-4"
        >
          <span className="navbar-breadcrumb shrink-0 font-medium">Admin</span>

          <span className="navbar-breadcrumb shrink-0 opacity-50">/</span>

          <span aria-current="page" className="navbar-breadcrumb-current truncate">
            {pageTitle}
          </span>
        </nav>
      </div>

      {/* ==========================================
          RIGHT SECTION
      ========================================== */}

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        {/* NOTIFICATIONS */}

        <button
          type="button"
          aria-label="View notifications and activity"
          title="Notifications and activity"
          onClick={() => navigate('/notifications')}
          className="navbar-icon-button grid h-9 w-9 place-items-center rounded-xl"
        >
          <Bell aria-hidden="true" size={19} strokeWidth={1.9} />
        </button>

        {/* DIVIDER */}

        <div aria-hidden="true" className="navbar-divider h-7 w-px" />

        {/* ADMIN PROFILE */}

        <div className="relative">
          <button
            aria-expanded={profileMenuOpen}
            aria-haspopup="menu"
            aria-label="Open admin profile menu"
            className="navbar-profile-button flex items-center gap-2 rounded-xl px-1.5 py-1.5 sm:gap-2.5 sm:px-2"
            onClick={() => setProfileMenuOpen((isOpen) => !isOpen)}
            type="button"
          >
            <span
              aria-hidden="true"
              className="navbar-avatar grid h-8 w-8 place-items-center rounded-full text-[10px] font-bold tracking-wide"
            >
              AD
            </span>

            <span className="hidden text-xs font-semibold sm:inline">Admin</span>

            <ChevronDown
              aria-hidden="true"
              size={15}
              className={`transition-transform duration-200 ${profileMenuOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {/* PROFILE DROPDOWN */}

          {profileMenuOpen && (
            <>
              <button
                type="button"
                aria-label="Close profile menu"
                className="fixed inset-0 z-10 cursor-default"
                onClick={() => setProfileMenuOpen(false)}
              />

              <div
                className="navbar-dropdown absolute right-0 top-full z-20 mt-3 w-52 overflow-hidden rounded-xl p-1.5"
                role="menu"
              >
                {/* PROFILE INFORMATION */}

                <div className="flex items-center gap-3 px-3 py-3">
                  <span className="navbar-avatar grid h-9 w-9 shrink-0 place-items-center rounded-full">
                    <ShieldCheck size={18} />
                  </span>

                  <div className="min-w-0">
                    <p className="navbar-dropdown-heading text-[10px] font-semibold uppercase tracking-wider">
                      Signed in as
                    </p>

                    <p className="mt-0.5 truncate text-xs font-bold">Administrator</p>
                  </div>
                </div>

                <div className="navbar-divider mx-1 h-px" />

                {/* CHANGE PASSWORD */}

                <button
                  className="navbar-menu-item flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-xs font-medium"
                  onClick={() => {
                    setProfileMenuOpen(false)
                    navigate('/change-password')
                  }}
                  role="menuitem"
                  type="button"
                >
                  <LockKeyhole size={16} strokeWidth={1.9} />
                  Change Password
                </button>

                {/* SIGN OUT */}

                <button
                  className="navbar-menu-item flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-xs font-medium disabled:cursor-not-allowed disabled:opacity-50"
                  disabled={signingOut}
                  onClick={() => void signOut()}
                  role="menuitem"
                  type="button"
                >
                  <LogOut size={16} strokeWidth={1.9} />

                  {signingOut ? 'Signing out…' : 'Sign out'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ==========================================
          LOGOUT ERROR
      ========================================== */}

      {logoutError && (
        <p
          role="alert"
          className="navbar-error absolute right-4 top-full z-30 mt-2 max-w-[calc(100vw-2rem)] rounded-lg border px-3 py-2 text-xs shadow-lg"
        >
          {logoutError}
        </p>
      )}
    </header>
  )
}
