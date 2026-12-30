// import { useEffect, useState, type FormEvent } from 'react'
// import axios from 'axios'
// import { Eye, EyeOff, LogOut, ShieldCheck } from 'lucide-react'
// import { useNavigate } from 'react-router-dom'
// import axiosClient from '../../api/axiosClient'
// import { ENDPOINTS } from '../../api/endpoints'
// import { useAuthContext } from '../../context/useAuthContext'
// import { changePassword } from '../../services/passwordService'
// import { getAdminProfile } from '../../services/profileService'
// import { getApiErrorMessage } from '../../utils/apiError'
// import type { AdminTokenResponse } from '../../types/auth.types'
// import { tokenStorage } from '../../utils/tokenStorage'

// interface ChangePasswordProps {
//   forced?: boolean
// }

// type FieldErrors = Record<string, string>

// const passwordPolicyHint =
//   'Use 8–72 characters with uppercase, lowercase, a number, and a special character. No spaces; do not include your username.'

// function getFieldErrors(error: unknown): FieldErrors {
//   if (!axios.isAxiosError(error)) return {}
//   const data = error.response?.data
//   if (typeof data !== 'object' || data === null || !('fieldErrors' in data)) return {}
//   const { fieldErrors } = data
//   if (!Array.isArray(fieldErrors)) return {}

//   return fieldErrors.reduce<FieldErrors>((errors, fieldError) => {
//     if (
//       typeof fieldError === 'object' &&
//       fieldError !== null &&
//       'field' in fieldError &&
//       'message' in fieldError &&
//       typeof fieldError.field === 'string' &&
//       typeof fieldError.message === 'string'
//     ) {
//       errors[fieldError.field] = fieldError.message
//     }
//     return errors
//   }, {})
// }

// function getRetryMessage(error: unknown): string | null {
//   if (!axios.isAxiosError(error) || error.response?.status !== 429) return null
//   const retryAfter = Number(error.response.headers['retry-after'])
//   return retryAfter > 0
//     ? `Too many attempts, try again in ${Math.ceil(retryAfter)} seconds.`
//     : 'Too many attempts, try again shortly.'
// }

// function isTokenResponse(value: unknown): value is AdminTokenResponse {
//   return (
//     typeof value === 'object' &&
//     value !== null &&
//     'accessToken' in value &&
//     typeof value.accessToken === 'string' &&
//     'refreshToken' in value &&
//     typeof value.refreshToken === 'string' &&
//     'mustChangePassword' in value &&
//     typeof value.mustChangePassword === 'boolean' &&
//     'tokenType' in value &&
//     typeof value.tokenType === 'string' &&
//     value.tokenType.toLowerCase() === 'bearer' &&
//     'expiresIn' in value &&
//     typeof value.expiresIn === 'number' &&
//     Number.isFinite(value.expiresIn) &&
//     value.expiresIn > 0
//   )
// }

// export default function ChangePassword({ forced = false }: ChangePasswordProps) {
//   const navigate = useNavigate()
//   const { setAdminSession, clearSession } = useAuthContext()
//   const [username, setUsername] = useState('')
//   const [currentPassword, setCurrentPassword] = useState('')
//   const [newPassword, setNewPassword] = useState('')
//   const [confirmPassword, setConfirmPassword] = useState('')
//   const [totpCode, setTotpCode] = useState('')
//   const [visible, setVisible] = useState({
//     current: false,
//     newPassword: false,
//     confirmPassword: false,
//   })
//   const [error, setError] = useState('')
//   const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
//   const [usernameLoadError, setUsernameLoadError] = useState('')
//   const [submitting, setSubmitting] = useState(false)

//   useEffect(() => {
//     let active = true
//     getAdminProfile()
//       .then((profile) => {
//         if (active) setUsername(profile.username)
//       })
//       .catch((caught: unknown) => {
//         if (!active) return
//         const code =
//           axios.isAxiosError(caught) &&
//           typeof caught.response?.data === 'object' &&
//           caught.response.data !== null &&
//           'code' in caught.response.data
//             ? caught.response.data.code
//             : null
//         if (code !== 'PASSWORD_CHANGE_REQUIRED') {
//           setUsernameLoadError(
//             getApiErrorMessage(caught, 'Could not load your username. Enter it manually.'),
//           )
//         }
//       })
//     return () => {
//       active = false
//     }
//   }, [])

//   async function submit(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault()
//     setError('')
//     setFieldErrors({})

//     const errors: FieldErrors = {}
//     if (!username.trim()) errors.username = 'Username is required.'
//     if (!currentPassword) errors.currentPassword = 'Current password is required.'
//     if (!newPassword) errors.newPassword = 'New password is required.'
//     if (!confirmPassword) errors.confirmPassword = 'Confirm your new password.'
//     if (!/^\d{6}$/.test(totpCode)) errors.totpCode = 'Enter a valid 6-digit authenticator code.'
//     if (newPassword && newPassword.length < 8) {
//       errors.newPassword = 'Password must be at least 8 characters.'
//     } else if (newPassword.length > 72) {
//       errors.newPassword = 'Password must be no more than 72 characters.'
//     } else if (/\s/.test(newPassword)) {
//       errors.newPassword = 'Password must not contain spaces.'
//     } else if (
//       !/[A-Z]/.test(newPassword) ||
//       !/[a-z]/.test(newPassword) ||
//       !/\d/.test(newPassword) ||
//       !/[^A-Za-z0-9]/.test(newPassword)
//     ) {
//       errors.newPassword =
//         'Password must include uppercase, lowercase, numeric, and special characters.'
//     } else if (username && newPassword.toLowerCase().includes(username.trim().toLowerCase())) {
//       errors.newPassword = 'Password must not contain your username.'
//     }
//     if (newPassword && currentPassword && newPassword === currentPassword) {
//       errors.newPassword = 'New password must differ from the current password.'
//     }
//     if (newPassword && confirmPassword && newPassword !== confirmPassword) {
//       errors.confirmPassword = 'Passwords do not match.'
//     }
//     if (Object.keys(errors).length > 0) {
//       setFieldErrors(errors)
//       return
//     }

//     setSubmitting(true)
//     try {
//       const response = await changePassword({
//         username: username.trim(),
//         currentPassword,
//         newPassword,
//         totpCode,
//       })
//       if (!isTokenResponse(response)) {
//         setError('The server returned an invalid password-change response.')
//         return
//       }
//       tokenStorage.setMustChangePassword(response.mustChangePassword)
//       setAdminSession(response.accessToken, response.refreshToken)
//       setCurrentPassword('')
//       setNewPassword('')
//       setConfirmPassword('')
//       setTotpCode('')
//       if (response.mustChangePassword) {
//         setError('The account still requires a password change. Please retry.')
//         return
//       }
//       navigate('/dashboard', { replace: true })
//     } catch (caught) {
//       setFieldErrors(getFieldErrors(caught))
//       const retryMessage = getRetryMessage(caught)
//       if (retryMessage) {
//         setError(retryMessage)
//       } else if (axios.isAxiosError(caught) && caught.response?.status === 503) {
//         setError('Password service is temporarily unavailable. Please try again.')
//       } else {
//         setError(getApiErrorMessage(caught, 'Could not change the password.'))
//       }
//     } finally {
//       setSubmitting(false)
//     }
//   }

//   async function signOut() {
//     const refreshToken = tokenStorage.getRefreshToken()
//     try {
//       if (refreshToken) {
//         await axiosClient.post(ENDPOINTS.auth.logout, { refreshToken })
//       }
//     } catch {
//       window.alert('Could not invalidate the server session. Your local session will be cleared.')
//     } finally {
//       clearSession()
//       navigate('/login', { replace: true })
//     }
//   }

//   function passwordField(
//     label: string,
//     value: string,
//     setValue: (value: string) => void,
//     key: 'current' | 'newPassword' | 'confirmPassword',
//     name: string,
//   ) {
//     return (
//       <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
//         {label}
//         <div className="relative mt-2">
//           <input
//             required
//             disabled={submitting}
//             type={visible[key] ? 'text' : 'password'}
//             value={value}
//             onChange={(event) => setValue(event.target.value)}
//             autoComplete={key === 'current' ? 'current-password' : 'new-password'}
//             className="w-full rounded-lg border border-slate-300 px-4 py-3 pr-11 outline-none focus:border-[var(--primary-color)] focus:ring-2 focus:ring-[var(--primary-color-soft)] disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950"
//           />
//           <button
//             type="button"
//             disabled={submitting}
//             aria-label={`${visible[key] ? 'Hide' : 'Show'} ${label}`}
//             onClick={() => setVisible((current) => ({ ...current, [key]: !current[key] }))}
//             className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
//           >
//             {visible[key] ? <EyeOff size={18} /> : <Eye size={18} />}
//           </button>
//         </div>
//         {fieldErrors[name] && (
//           <span role="alert" className="mt-1 block text-xs text-rose-600">
//             {fieldErrors[name]}
//           </span>
//         )}
//       </label>
//     )
//   }

//   return (
//     <main
//       className={
//         forced
//           ? 'flex min-h-screen items-center justify-center bg-slate-50 p-4 dark:bg-slate-950'
//           : ''
//       }
//     >
//       <section
//         className={`w-full rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-7 ${forced ? 'max-w-xl' : 'mx-auto max-w-xl'}`}
//       >
//         {forced && (
//           <div className="mb-5 flex items-center justify-between">
//             <div className="flex items-center gap-2 text-amber-700">
//               <ShieldCheck size={20} />
//               <span className="text-sm font-semibold">Password change required</span>
//             </div>
//             <button
//               type="button"
//               onClick={() => void signOut()}
//               className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-700"
//             >
//               <LogOut size={15} /> Sign out
//             </button>
//           </div>
//         )}
//         <h1 className="text-xl font-bold text-slate-900 dark:text-white">
//           {forced ? 'Set your new password' : 'Change Password'}
//         </h1>
//         <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
//           {forced
//             ? 'Your account must change its temporary password before you can continue.'
//             : 'Verify your current password and authenticator code to continue.'}
//         </p>

//         <form onSubmit={submit} className="mt-6 space-y-5">
//           <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
//             Username
//             <input
//               required
//               disabled={submitting}
//               autoComplete="username"
//               value={username}
//               onChange={(event) => setUsername(event.target.value)}
//               className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[var(--primary-color)] focus:ring-2 focus:ring-[var(--primary-color-soft)] disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950"
//             />
//             {(fieldErrors.username || usernameLoadError) && (
//               <span role="alert" className="mt-1 block text-xs text-rose-600">
//                 {fieldErrors.username || usernameLoadError}
//               </span>
//             )}
//           </label>
//           {passwordField(
//             'Current Password',
//             currentPassword,
//             setCurrentPassword,
//             'current',
//             'currentPassword',
//           )}
//           {passwordField('New Password', newPassword, setNewPassword, 'newPassword', 'newPassword')}
//           <p className="-mt-3 text-xs text-slate-500">{passwordPolicyHint}</p>
//           {passwordField(
//             'Confirm New Password',
//             confirmPassword,
//             setConfirmPassword,
//             'confirmPassword',
//             'confirmPassword',
//           )}
//           <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
//             Authenticator code
//             <input
//               required
//               disabled={submitting}
//               inputMode="numeric"
//               autoComplete="one-time-code"
//               maxLength={6}
//               value={totpCode}
//               onChange={(event) => setTotpCode(event.target.value.replace(/\D/g, '').slice(0, 6))}
//               className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-center text-lg tracking-[0.4em] outline-none focus:border-[var(--primary-color)] focus:ring-2 focus:ring-[var(--primary-color-soft)] disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950"
//             />
//             <span className="mt-1 block text-xs text-slate-500">
//               Use a new code. If you just used one, wait for the next 30-second code.
//             </span>
//             {fieldErrors.totpCode && (
//               <span role="alert" className="mt-1 block text-xs text-rose-600">
//                 {fieldErrors.totpCode}
//               </span>
//             )}
//           </label>
//           {error && (
//             <p
//               role="alert"
//               className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700"
//             >
//               {error}
//             </p>
//           )}
//           <div className="flex gap-3">
//             {!forced && (
//               <button
//                 type="button"
//                 disabled={submitting}
//                 onClick={() => navigate(-1)}
//                 className="flex-1 rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold disabled:opacity-60 dark:border-slate-700"
//               >
//                 Cancel
//               </button>
//             )}
//             <button
//               type="submit"
//               disabled={submitting}
//               className="flex-1 rounded-lg bg-[var(--primary-color)] px-4 py-3 text-sm font-semibold text-white disabled:opacity-60"
//             >
//               {submitting ? 'Updating…' : forced ? 'Change Password' : 'Update Password'}
//             </button>
//           </div>
//         </form>
//       </section>
//     </main>
//   )
// }

import { useEffect, useState, type FormEvent } from 'react'
import axios from 'axios'
import { Eye, EyeOff, LogOut, ShieldCheck } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import axiosClient from '../../api/axiosClient'
import { ENDPOINTS } from '../../api/endpoints'
import { useAuthContext } from '../../context/useAuthContext'
import { changePassword } from '../../services/passwordService'
import { getAdminProfile } from '../../services/profileService'
import { getApiErrorMessage } from '../../utils/apiError'
import type { AdminTokenResponse } from '../../types/auth.types'
import { tokenStorage } from '../../utils/tokenStorage'

interface ChangePasswordProps {
  forced?: boolean
}

type FieldErrors = Record<string, string>

const passwordPolicyHint =
  'Use 8–72 characters with uppercase, lowercase, a number, and a special character. No spaces; do not include your username.'

function getFieldErrors(error: unknown): FieldErrors {
  if (!axios.isAxiosError(error)) return {}

  const data: unknown = error.response?.data

  if (typeof data !== 'object' || data === null || !('fieldErrors' in data)) {
    return {}
  }

  const { fieldErrors } = data

  if (!Array.isArray(fieldErrors)) return {}

  return fieldErrors.reduce<FieldErrors>((errors, fieldError) => {
    if (
      typeof fieldError === 'object' &&
      fieldError !== null &&
      'field' in fieldError &&
      'message' in fieldError &&
      typeof fieldError.field === 'string' &&
      typeof fieldError.message === 'string'
    ) {
      errors[fieldError.field] = fieldError.message
    }

    return errors
  }, {})
}

function getRetryAfterSeconds(error: unknown): number {
  if (!axios.isAxiosError(error) || error.response?.status !== 429) {
    return 0
  }

  const headers = error.response.headers

  const retryAfter =
    typeof headers.get === 'function'
      ? headers.get('Retry-After')
      : (headers['retry-after'] ?? headers['Retry-After'])

  const seconds = Number(retryAfter)

  return Number.isFinite(seconds) && seconds > 0 ? Math.ceil(seconds) : 0
}

function getBackendMessage(error: unknown): string | undefined {
  if (!axios.isAxiosError(error)) return undefined

  const data: unknown = error.response?.data

  if (typeof data === 'string') {
    return data.trim() || undefined
  }

  if (typeof data === 'object' && data !== null) {
    if ('message' in data && typeof data.message === 'string' && data.message.trim()) {
      return data.message.trim()
    }

    if ('error' in data && typeof data.error === 'string' && data.error.trim()) {
      return data.error.trim()
    }

    if ('detail' in data && typeof data.detail === 'string' && data.detail.trim()) {
      return data.detail.trim()
    }
  }

  return undefined
}

function isTokenResponse(value: unknown): value is AdminTokenResponse {
  return (
    typeof value === 'object' &&
    value !== null &&
    'accessToken' in value &&
    typeof value.accessToken === 'string' &&
    'refreshToken' in value &&
    typeof value.refreshToken === 'string' &&
    (!('mustChangePassword' in value) || typeof value.mustChangePassword === 'boolean') &&
    'tokenType' in value &&
    typeof value.tokenType === 'string' &&
    value.tokenType.toLowerCase() === 'bearer' &&
    'expiresIn' in value &&
    typeof value.expiresIn === 'number' &&
    Number.isFinite(value.expiresIn) &&
    value.expiresIn > 0
  )
}

function getCountdownText(seconds: number): string {
  return `Try again in ${Math.ceil(seconds / 60)} min.`
}

export default function ChangePassword({ forced = false }: ChangePasswordProps) {
  const navigate = useNavigate()
  const { setAdminSession, clearSession } = useAuthContext()

  const [username, setUsername] = useState('')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [totpCode, setTotpCode] = useState('')

  const [visible, setVisible] = useState({
    current: false,
    newPassword: false,
    confirmPassword: false,
  })

  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [usernameLoadError, setUsernameLoadError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [retryAfterSeconds, setRetryAfterSeconds] = useState(0)

  useEffect(() => {
    let active = true

    getAdminProfile()
      .then((profile) => {
        if (active) {
          setUsername(profile.username)
        }
      })
      .catch((caught: unknown) => {
        if (!active) return

        const code =
          axios.isAxiosError(caught) &&
          typeof caught.response?.data === 'object' &&
          caught.response.data !== null &&
          'code' in caught.response.data
            ? caught.response.data.code
            : null

        if (code !== 'PASSWORD_CHANGE_REQUIRED') {
          setUsernameLoadError(
            getApiErrorMessage(caught, 'Could not load your username. Enter it manually.'),
          )
        }
      })

    return () => {
      active = false
    }
  }, [])

  // Countdown: update once per second and clean up the previous timeout.
  useEffect(() => {
    if (retryAfterSeconds <= 0) return

    const timer = window.setTimeout(() => {
      setRetryAfterSeconds((current) => Math.max(0, current - 1))
    }, 1000)

    return () => window.clearTimeout(timer)
  }, [retryAfterSeconds])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setError('')
    setFieldErrors({})

    if (retryAfterSeconds > 0) return

    const errors: FieldErrors = {}

    if (!username.trim()) {
      errors.username = 'Username is required.'
    }

    if (!currentPassword) {
      errors.currentPassword = 'Current password is required.'
    }

    if (!newPassword) {
      errors.newPassword = 'New password is required.'
    }

    if (!confirmPassword) {
      errors.confirmPassword = 'Confirm your new password.'
    }

    if (!/^\d{6}$/.test(totpCode)) {
      errors.totpCode = 'Enter a valid 6-digit authenticator code.'
    }

    if (newPassword && newPassword.length < 8) {
      errors.newPassword = 'Password must be at least 8 characters.'
    } else if (newPassword.length > 72) {
      errors.newPassword = 'Password must be no more than 72 characters.'
    } else if (/\s/.test(newPassword)) {
      errors.newPassword = 'Password must not contain spaces.'
    } else if (
      !/[A-Z]/.test(newPassword) ||
      !/[a-z]/.test(newPassword) ||
      !/\d/.test(newPassword) ||
      !/[^A-Za-z0-9]/.test(newPassword)
    ) {
      errors.newPassword =
        'Password must include uppercase, lowercase, numeric, and special characters.'
    } else if (username && newPassword.toLowerCase().includes(username.trim().toLowerCase())) {
      errors.newPassword = 'Password must not contain your username.'
    }

    if (newPassword && currentPassword && newPassword === currentPassword) {
      errors.newPassword = 'New password must differ from the current password.'
    }

    if (newPassword && confirmPassword && newPassword !== confirmPassword) {
      errors.confirmPassword = 'Passwords do not match.'
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      return
    }

    setSubmitting(true)

    try {
      const response = await changePassword({
        username: username.trim(),
        currentPassword,
        newPassword,
        totpCode,
      })

      if (!isTokenResponse(response)) {
        setError('The server returned an invalid password-change response.')
        return
      }

      // mustChangePassword is optional in AdminTokenResponse.
      tokenStorage.setMustChangePassword(response.mustChangePassword ?? false)

      setAdminSession(response.accessToken, response.refreshToken)

      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
      setTotpCode('')

      if (response.mustChangePassword) {
        setError('The account still requires a password change. Please retry.')
        return
      }

      navigate('/dashboard', { replace: true })
    } catch (caught: unknown) {
      setFieldErrors(getFieldErrors(caught))

      if (axios.isAxiosError(caught) && caught.response?.status === 429) {
        const retrySeconds = getRetryAfterSeconds(caught)
        const backendMessage =
          getBackendMessage(caught) || 'Too many login attempts. Try again later.'

        if (retrySeconds > 0) {
          setRetryAfterSeconds(retrySeconds)
        }

        setError(backendMessage)
      } else if (axios.isAxiosError(caught) && caught.response?.status === 503) {
        setError('Service temporarily unavailable. Please try again later.')
      } else {
        setError(getApiErrorMessage(caught, 'Could not change the password.'))
      }
    } finally {
      setSubmitting(false)
    }
  }

  async function signOut() {
    const refreshToken = tokenStorage.getRefreshToken()

    try {
      if (refreshToken) {
        await axiosClient.post(ENDPOINTS.auth.logout, { refreshToken })
      }
    } catch {
      window.alert('Could not invalidate the server session. Your local session will be cleared.')
    } finally {
      clearSession()
      navigate('/login', { replace: true })
    }
  }

  function passwordField(
    label: string,
    value: string,
    setValue: (value: string) => void,
    key: 'current' | 'newPassword' | 'confirmPassword',
    name: string,
  ) {
    return (
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
        {label}

        <div className="relative mt-2">
          <input
            required
            disabled={submitting || retryAfterSeconds > 0}
            type={visible[key] ? 'text' : 'password'}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            autoComplete={key === 'current' ? 'current-password' : 'new-password'}
            className="w-full rounded-lg border border-slate-300 px-4 py-3 pr-11 outline-none focus:border-[var(--primary-color)] focus:ring-2 focus:ring-[var(--primary-color-soft)] disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950"
          />

          <button
            type="button"
            disabled={submitting || retryAfterSeconds > 0}
            aria-label={`${visible[key] ? 'Hide' : 'Show'} ${label}`}
            onClick={() => setVisible((current) => ({ ...current, [key]: !current[key] }))}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
          >
            {visible[key] ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {fieldErrors[name] && (
          <span role="alert" className="mt-1 block text-xs text-rose-600">
            {fieldErrors[name]}
          </span>
        )}
      </label>
    )
  }

  const isRateLimited = retryAfterSeconds > 0

  return (
    <main
      className={
        forced
          ? 'flex min-h-screen items-center justify-center bg-slate-50 p-4 dark:bg-slate-950'
          : ''
      }
    >
      <section
        className={`w-full rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-7 ${forced ? 'max-w-xl' : 'mx-auto max-w-xl'}`}
      >
        {forced && (
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2 text-amber-700">
              <ShieldCheck size={20} />
              <span className="text-sm font-semibold">Password change required</span>
            </div>

            <button
              type="button"
              onClick={() => void signOut()}
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-700"
            >
              <LogOut size={15} />
              Sign out
            </button>
          </div>
        )}

        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          {forced ? 'Set your new password' : 'Change Password'}
        </h1>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {forced
            ? 'Your account must change its temporary password before you can continue.'
            : 'Verify your current password and authenticator code to continue.'}
        </p>

        <form onSubmit={submit} className="mt-6 space-y-5">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
            Username
            <input
              required
              disabled={submitting || isRateLimited}
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[var(--primary-color)] focus:ring-2 focus:ring-[var(--primary-color-soft)] disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950"
            />
            {(fieldErrors.username || usernameLoadError) && (
              <span role="alert" className="mt-1 block text-xs text-rose-600">
                {fieldErrors.username || usernameLoadError}
              </span>
            )}
          </label>

          {passwordField(
            'Current Password',
            currentPassword,
            setCurrentPassword,
            'current',
            'currentPassword',
          )}

          {passwordField('New Password', newPassword, setNewPassword, 'newPassword', 'newPassword')}

          <p className="-mt-3 text-xs text-slate-500">{passwordPolicyHint}</p>

          {passwordField(
            'Confirm New Password',
            confirmPassword,
            setConfirmPassword,
            'confirmPassword',
            'confirmPassword',
          )}

          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
            Authenticator code
            <input
              required
              disabled={submitting || isRateLimited}
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              value={totpCode}
              onChange={(event) => setTotpCode(event.target.value.replace(/\D/g, '').slice(0, 6))}
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-center text-lg tracking-[0.4em] outline-none focus:border-[var(--primary-color)] focus:ring-2 focus:ring-[var(--primary-color-soft)] disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950"
            />
            <span className="mt-1 block text-xs text-slate-500">
              Use a new code. If you just used one, wait for the next 30-second code.
            </span>
            {fieldErrors.totpCode && (
              <span role="alert" className="mt-1 block text-xs text-rose-600">
                {fieldErrors.totpCode}
              </span>
            )}
          </label>

          {error && (
            <div
              role="alert"
              aria-live="polite"
              className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700"
            >
              <p>{error}</p>

              {isRateLimited && (
                <p className="mt-1 font-semibold">{getCountdownText(retryAfterSeconds)}</p>
              )}
            </div>
          )}

          <div className="flex gap-3">
            {!forced && (
              <button
                type="button"
                disabled={submitting || isRateLimited}
                onClick={() => navigate(-1)}
                className="flex-1 rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold disabled:opacity-60 dark:border-slate-700"
              >
                Cancel
              </button>
            )}

            <button
              type="submit"
              disabled={submitting || isRateLimited}
              className="flex-1 rounded-lg bg-[var(--primary-color)] px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting
                ? 'Updating…'
                : isRateLimited
                  ? `Please wait (${Math.ceil(retryAfterSeconds / 60)} min)`
                  : forced
                    ? 'Change Password'
                    : 'Update Password'}
            </button>
          </div>
        </form>
      </section>
    </main>
  )
}
