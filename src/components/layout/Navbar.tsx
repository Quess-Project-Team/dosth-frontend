import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import axiosClient from '../../api/axiosClient'
import { ENDPOINTS } from '../../api/endpoints'
import { useAuthContext } from '../../context/useAuthContext'
import type { AdminLogoutRequest } from '../../types/auth.types'
import { tokenStorage } from '../../utils/tokenStorage'
import { Bell } from 'lucide-react'
const pageTitles: Record<string, string> = {
  '/users': 'User Management',
}

export default function Navbar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { clearSession } = useAuthContext()

  const [signingOut, setSigningOut] = useState(false)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const [logoutError, setLogoutError] = useState('')

  const pageTitle = pageTitles[pathname] ?? 'Admin'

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
      const request: AdminLogoutRequest = { refreshToken }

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
    <header className="relative flex h-15.5 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-5 transition-colors duration-200 dark:border-slate-700 dark:bg-slate-950">
      {/* Page Title */}
      <div>
        <p className="text-[11px] leading-4 text-slate-400 dark:text-slate-500">
          Admin <span className="px-1 text-slate-300 dark:text-slate-600">/</span>
          {pageTitle}
        </p>

        <p className="text-sm font-semibold leading-5 text-slate-900 dark:text-white">
          {pageTitle}
        </p>
      </div>

      {/* Right Section */}
      {/* <div className="flex items-center gap-3"> */}
      {/* Notifications */}
      {/* <div
          aria-label="Notifications, 9 or more unread"
          className="relative grid h-8 w-8 place-items-center text-slate-500 dark:text-slate-300"
          role="img"
        >
          <svg
            aria-hidden="true"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
            viewBox="0 0 24 24"
          >
            <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
          </svg>

          <span
            aria-hidden="true"
            className="absolute right-0 top-0 grid h-3.5 min-w-3.5 place-items-center rounded-full bg-red-600 px-0.5 text-[8px] font-semibold leading-none text-white"
          >
            9+
          </span>
        </div>  */}

      {/* Right Section */}
      <div className="flex items-center gap-3">
        {/* Notifications */}
        <button
          type="button"
          aria-label="View notifications and activity"
          title="Notifications and activity"
          onClick={() => navigate('/notifications')}
          className="grid h-8 w-8 place-items-center rounded-md text-slate-500 transition hover:bg-slate-100 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-blue-400"
        >
          <Bell aria-hidden="true" size={18} strokeWidth={1.7} />
        </button>

        {/* Admin Profile */}

        {/* Admin Profile */}
        <div className="relative">
          <button
            aria-expanded={profileMenuOpen}
            aria-haspopup="menu"
            className="flex items-center gap-2 rounded-md py-1 pl-1 pr-1.5 transition hover:bg-[var(--primary-color-soft)]"
            onClick={() => setProfileMenuOpen((isOpen) => !isOpen)}
            type="button"
          >
            <span
              aria-hidden="true"
              className="grid h-7.5 w-7.5 place-items-center rounded-full bg-[var(--primary-color)] text-[10px] font-semibold text-white"
            >
              AD
            </span>

            <span className="hidden text-xs font-medium text-slate-800 dark:text-slate-200 sm:inline">
              Admin
            </span>

            <svg
              aria-hidden="true"
              className={`h-3 w-3 text-slate-400 transition-transform ${
                profileMenuOpen ? 'rotate-180' : ''
              }`}
              fill="none"
              viewBox="0 0 16 16"
            >
              <path
                d="m4 6 4 4 4-4"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.5"
              />
            </svg>
          </button>

          {/* Profile Dropdown */}
          {profileMenuOpen && (
            <div
              className="absolute right-0 top-full z-20 mt-2 w-40 rounded-lg border border-slate-200 bg-white p-1.5 shadow-lg dark:border-slate-700 dark:bg-slate-900"
              role="menu"
            >
              <button
                className="w-full rounded-md px-3 py-2 text-left text-xs font-medium text-slate-700 transition hover:bg-[var(--primary-color-soft)] hover:text-[var(--primary-color)] disabled:opacity-60 dark:text-slate-200"
                disabled={signingOut}
                onClick={() => void signOut()}
                role="menuitem"
                type="button"
              >
                {signingOut ? 'Signing outâ€¦' : 'Sign out'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Logout Error */}
      {logoutError && (
        <p
          role="alert"
          className="absolute right-4 top-full z-10 mt-1 rounded-md border border-rose-200 bg-white px-3 py-2 text-xs text-rose-700 shadow-sm dark:border-rose-900 dark:bg-slate-900 dark:text-rose-300"
        >
          {logoutError}
        </p>
      )}
    </header>
  )
}
