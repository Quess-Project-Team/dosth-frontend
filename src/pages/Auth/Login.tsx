// import { useState, type FormEvent } from 'react'
// import axios from 'axios'
// import { Navigate, useLocation, useNavigate } from 'react-router-dom'
// import axiosClient from '../../api/axiosClient'
// import { ENDPOINTS } from '../../api/endpoints'
// import { useAuthContext } from '../../context/AuthContext'

// import type {
//   AdminLoginChallenge,
//   AdminLoginRequest,
//   AdminRecoveryVerifyRequest,
//   AdminTokenResponse,
//   AdminTotpEnrollment,
//   AdminTotpEnrollmentRequest,
//   AdminTotpEnrollmentVerifyRequest,
//   AdminTotpEnrollmentVerifyResponse,
//   AdminTotpVerifyRequest,
// } from '../../types/auth.types'

// type LoginStep = 'credentials' | 'enrollment' | 'recovery-codes' | 'totp' | 'recovery'

// function isRecord(value: unknown): value is Record<string, unknown> {
//   return typeof value === 'object' && value !== null
// }

// function isLoginChallenge(value: unknown): value is AdminLoginChallenge {
//   return (
//     isRecord(value) &&
//     typeof value.challenge === 'string' &&
//     value.challenge.trim() !== '' &&
//     (value.nextStep === 'TOTP_ENROLLMENT' || value.nextStep === 'TOTP_VERIFICATION')
//   )
// }

// function isTotpEnrollment(value: unknown): value is AdminTotpEnrollment {
//   return (
//     isRecord(value) &&
//     typeof value.secret === 'string' &&
//     value.secret.trim() !== '' &&
//     typeof value.otpAuthUri === 'string' &&
//     value.otpAuthUri.startsWith('otpauth://') &&
//     value.nextStep === 'VERIFY_TOTP'
//   )
// }

// function isEnrollmentVerified(value: unknown): value is AdminTotpEnrollmentVerifyResponse {
//   return (
//     isRecord(value) &&
//     typeof value.message === 'string' &&
//     Array.isArray(value.recoveryCodes) &&
//     value.recoveryCodes.length === 10 &&
//     value.recoveryCodes.every((code) => typeof code === 'string' && code.trim() !== '')
//   )
// }

// function isTokenResponse(value: unknown): value is AdminTokenResponse {
//   return (
//     isRecord(value) &&
//     typeof value.accessToken === 'string' &&
//     value.accessToken.trim() !== '' &&
//     typeof value.refreshToken === 'string' &&
//     value.refreshToken.trim() !== '' &&
//     typeof value.tokenType === 'string' &&
//     value.tokenType.toLowerCase() === 'bearer' &&
//     typeof value.expiresIn === 'number' &&
//     Number.isFinite(value.expiresIn) &&
//     value.expiresIn > 0
//   )
// }

// function getRedirectPath(state: unknown) {
//   if (!isRecord(state) || !isRecord(state.from)) return '/'

//   const { pathname, search, hash } = state.from
//   if (typeof pathname !== 'string' || !pathname.startsWith('/') || pathname.startsWith('//')) {
//     return '/'
//   }

//   return `${pathname}${typeof search === 'string' ? search : ''}${typeof hash === 'string' ? hash : ''}`
// }

// function getErrorMessage(error: unknown, fallback: string) {
//   if (!axios.isAxiosError<{ message?: string; error?: string; detail?: string }>(error)) {
//     return error instanceof Error ? error.message : fallback
//   }

//   if (!error.response) {
//     return 'Cannot reach the API server. Check that the backend is running and VITE_API_BASE_URL is correct.'
//   }

//   if (error.response.status === 429) {
//     const retryAfter = Number(error.response.headers['retry-after'])
//     return retryAfter > 0
//       ? `Too many sign-in attempts. Try again in ${Math.ceil(retryAfter)} seconds.`
//       : 'Too many sign-in attempts. Please wait before trying again.'
//   }

//   const message =
//     error.response.data?.message ?? error.response.data?.error ?? error.response.data?.detail
//   if (message) return message

//   if (error.response.status === 401) {
//     return 'Those details could not be verified. Check your information and try again.'
//   }
//   if (error.response.status === 403) {
//     return 'This administrator account is not permitted to sign in.'
//   }
//   if (error.response.status === 404) {
//     return 'The admin sign-in endpoint was not found. Check VITE_API_BASE_URL.'
//   }
//   if (error.response.status >= 500) {
//     return 'The server encountered an error. Please try again later.'
//   }

//   return fallback
// }

// const fieldClassName =
//   'mt-2 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-base text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 disabled:bg-slate-100'

// const buttonClassName =
//   'flex min-h-12 w-full items-center justify-center rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60'

// export default function Login() {
//   const navigate = useNavigate()
//   const location = useLocation()
//   const { isAdminAuthenticated, setAdminSession } = useAuthContext()
//   const [step, setStep] = useState<LoginStep>('credentials')
//   const [username, setUsername] = useState('')
//   const [password, setPassword] = useState('')
//   const [challenge, setChallenge] = useState('')
//   const [enrollment, setEnrollment] = useState<AdminTotpEnrollment | null>(null)
//   const [recoveryCodes, setRecoveryCodes] = useState<string[]>([])
//   const [code, setCode] = useState('')
//   const [recoveryCode, setRecoveryCode] = useState('')
//   const [showPassword, setShowPassword] = useState(false)
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [errorMessage, setErrorMessage] = useState('')

//   async function submitCredentials(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault()
//     setErrorMessage('')

//     if (!username.trim() || !password) {
//       setErrorMessage('Enter your admin username and password.')
//       return
//     }

//     setIsSubmitting(true)
//     try {
//       const request: AdminLoginRequest = { username: username.trim(), password }
//       const { data } = await axiosClient.post<unknown>(ENDPOINTS.auth.adminLogin, request)
//       if (!isLoginChallenge(data)) {
//         setErrorMessage('The server returned an invalid sign-in response. Please try again.')
//         return
//       }

//       if (data.nextStep === 'TOTP_ENROLLMENT') {
//         const enrollmentRequest: AdminTotpEnrollmentRequest = { challenge: data.challenge }
//         const response = await axiosClient.post<unknown>(
//           ENDPOINTS.auth.enrollAdminTotp,
//           enrollmentRequest,
//         )
//         if (!isTotpEnrollment(response.data)) {
//           setErrorMessage('The server returned invalid authenticator setup details.')
//           return
//         }
//         setEnrollment(response.data)
//         setStep('enrollment')
//       } else {
//         setStep('totp')
//       }

//       setChallenge(data.challenge)
//       setPassword('')
//       setCode('')
//     } catch (error) {
//       setErrorMessage(getErrorMessage(error, 'Could not sign in. Please try again.'))
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   async function verifyEnrollment(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault()
//     setErrorMessage('')

//     if (!/^\d{6}$/.test(code)) {
//       setErrorMessage('Enter the 6-digit code from your authenticator app.')
//       return
//     }

//     setIsSubmitting(true)
//     try {
//       const request: AdminTotpEnrollmentVerifyRequest = { challenge, code }
//       const { data } = await axiosClient.post<unknown>(
//         ENDPOINTS.auth.verifyAdminTotpEnrollment,
//         request,
//       )
//       if (!isEnrollmentVerified(data)) {
//         setErrorMessage(
//           'The server did not return all 10 recovery codes. Contact your administrator.',
//         )
//         return
//       }

//       setRecoveryCodes(data.recoveryCodes)
//       setCode('')
//       setStep('recovery-codes')
//     } catch (error) {
//       setErrorMessage(getErrorMessage(error, 'Authenticator setup could not be verified.'))
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   async function completeSignIn(
//     request: AdminTotpVerifyRequest | AdminRecoveryVerifyRequest,
//     endpoint: string,
//   ) {
//     setErrorMessage('')
//     setIsSubmitting(true)
//     try {
//       const { data } = await axiosClient.post<unknown>(endpoint, request)
//       if (!isTokenResponse(data)) {
//         setErrorMessage('The server returned an invalid sign-in response. Please try again.')
//         return
//       }

//       setAdminSession(data.accessToken, data.refreshToken)
//       navigate(getRedirectPath(location.state), { replace: true })
//     } catch (error) {
//       setErrorMessage(getErrorMessage(error, 'Could not verify your sign-in. Please try again.'))
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   async function verifyTotp(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault()
//     if (!/^\d{6}$/.test(code)) {
//       setErrorMessage('Enter the 6-digit code from your authenticator app.')
//       return
//     }

//     const request: AdminTotpVerifyRequest = { challenge, code }
//     await completeSignIn(request, ENDPOINTS.auth.verifyAdminTotp)
//   }

//   async function verifyRecoveryCode(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault()
//     if (!recoveryCode.trim()) {
//       setErrorMessage('Enter one of your unused recovery codes.')
//       return
//     }

//     const request: AdminRecoveryVerifyRequest = {
//       challenge,
//       recoveryCode: recoveryCode.trim(),
//     }
//     await completeSignIn(request, ENDPOINTS.auth.verifyAdminRecovery)
//   }

//   function restartLogin() {
//     setStep('credentials')
//     setChallenge('')
//     setEnrollment(null)
//     setRecoveryCodes([])
//     setCode('')
//     setRecoveryCode('')
//     setPassword('')
//     setErrorMessage('')
//   }

//   function switchVerificationMethod(nextStep: 'totp' | 'recovery') {
//     setStep(nextStep)
//     setCode('')
//     setRecoveryCode('')
//     setErrorMessage('')
//   }

//   if (isAdminAuthenticated) return <Navigate to="/" replace />

//   const headings: Record<LoginStep, string> = {
//     credentials: 'Welcome back',
//     enrollment: 'Set up your authenticator',
//     'recovery-codes': 'Save your recovery codes',
//     totp: 'Verify it’s you',
//     recovery: 'Use a recovery code',
//   }

//   const descriptions: Record<LoginStep, string> = {
//     credentials: 'Sign in to your Dosth administrator account.',
//     enrollment: 'Add an authenticator app, then enter its current 6-digit code.',
//     'recovery-codes': 'These single-use codes are shown once. Save them somewhere secure.',
//     totp: 'Enter the current 6-digit code from your authenticator app.',
//     recovery: 'Enter one unused recovery code to finish signing in.',
//   }

//   return (
//     <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-8 text-slate-900">
//       <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl shadow-black/30 md:grid-cols-2">
//         <section className="relative hidden min-h-161.5 flex-col justify-between overflow-hidden bg-linear-to-br from-blue-700 via-blue-700 to-blue-600 p-10 text-white md:flex">
//           <div
//             aria-hidden="true"
//             className="absolute -right-24 -top-20 h-80 w-80 rounded-full border-40 border-white/10"
//           />
//           <div
//             aria-hidden="true"
//             className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-cyan-400/20 blur-2xl"
//           />
//           <div className="relative">
//             <img
//               alt="Dosth"
//               className="h-16 w-16 rounded-xl bg-white object-contain"
//               height={64}
//               src="/dosth-logo.png"
//               width={64}
//             />
//             <p className="mt-8 text-sm font-semibold uppercase tracking-[0.24em] text-blue-100">
//               Dosth Admin
//             </p>
//             <h2 className="mt-4 max-w-sm text-4xl font-semibold leading-tight">
//               A clearer view of your operations.
//             </h2>
//           </div>
//           <div className="relative rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
//             <p className="text-sm leading-6 text-blue-50">
//               Manage bookings and customers with secure, two-step administrator sign-in.
//             </p>
//           </div>
//         </section>

//         <section className="flex min-h-145 flex-col justify-center px-6 py-10 sm:px-10 md:px-12 lg:px-14">
//           <div className="mb-8 md:hidden">
//             <img
//               alt="Dosth"
//               className="h-14 w-14 rounded-xl bg-white object-contain"
//               height={56}
//               src="/dosth-logo.png"
//               width={56}
//             />
//             <p className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">
//               Dosth Admin
//             </p>
//           </div>

//           <header className="mb-8">
//             <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">
//               Secure administrator access
//             </p>
//             <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
//               {headings[step]}
//             </h1>
//             <p className="mt-2 text-sm leading-6 text-slate-500">{descriptions[step]}</p>
//           </header>

//           {step === 'recovery-codes' ? (
//             <div className="space-y-5">
//               <ul
//                 aria-label="One-time recovery codes"
//                 className="grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-4"
//               >
//                 {recoveryCodes.map((recovery) => (
//                   <li
//                     key={recovery}
//                     className="rounded-md bg-white px-2 py-2 text-center font-mono text-sm text-slate-800"
//                   >
//                     {recovery}
//                   </li>
//                 ))}
//               </ul>
//               <p className="text-sm leading-5 text-amber-800">
//                 Keep these codes private. Each code works once, and they cannot be viewed again.
//               </p>
//               <button
//                 className={buttonClassName}
//                 onClick={() => {
//                   setRecoveryCodes([])
//                   restartLogin()
//                 }}
//                 type="button"
//               >
//                 Continue to sign in
//               </button>
//             </div>
//           ) : (
//             <form
//               className="space-y-5"
//               noValidate
//               onSubmit={
//                 step === 'credentials'
//                   ? submitCredentials
//                   : step === 'enrollment'
//                     ? verifyEnrollment
//                     : step === 'totp'
//                       ? verifyTotp
//                       : verifyRecoveryCode
//               }
//             >
//               {step === 'credentials' && (
//                 <>
//                   <label className="block text-sm font-medium text-slate-700" htmlFor="username">
//                     Admin username
//                     <input
//                       autoComplete="username"
//                       autoFocus
//                       className={fieldClassName}
//                       disabled={isSubmitting}
//                       id="username"
//                       name="username"
//                       onChange={(event) => setUsername(event.target.value)}
//                       placeholder="Enter your username"
//                       required
//                       value={username}
//                     />
//                   </label>

//                   <label className="block text-sm font-medium text-slate-700" htmlFor="password">
//                     Password
//                     <span className="mt-2 flex rounded-xl border border-slate-300 focus-within:border-blue-600 focus-within:ring-4 focus-within:ring-blue-100">
//                       <input
//                         autoComplete="current-password"
//                         className="min-w-0 flex-1 rounded-l-xl bg-transparent px-4 py-3.5 text-base text-slate-950 outline-none placeholder:text-slate-400 disabled:bg-slate-100"
//                         disabled={isSubmitting}
//                         id="password"
//                         name="password"
//                         onChange={(event) => setPassword(event.target.value)}
//                         placeholder="Enter your password"
//                         required
//                         type={showPassword ? 'text' : 'password'}
//                         value={password}
//                       />
//                       <button
//                         aria-label={showPassword ? 'Hide password' : 'Show password'}
//                         className="rounded-r-xl px-3 text-xs font-medium text-slate-600 hover:text-slate-950 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-600 disabled:opacity-50"
//                         disabled={isSubmitting}
//                         onClick={() => setShowPassword((visible) => !visible)}
//                         type="button"
//                       >
//                         {showPassword ? 'Hide' : 'Show'}
//                       </button>
//                     </span>
//                   </label>
//                 </>
//               )}

//               {step === 'enrollment' && enrollment && (
//                 <>
//                   <div className="space-y-2 rounded-xl border border-blue-100 bg-blue-50 p-4">
//                     <p className="text-xs font-semibold uppercase tracking-wide text-blue-900">
//                       Manual setup key
//                     </p>
//                     <code className="block break-all rounded-lg bg-white px-3 py-2 font-mono text-sm text-slate-900">
//                       {enrollment.secret}
//                     </code>
//                     <details>
//                       <summary className="cursor-pointer text-xs font-medium text-blue-800">
//                         Show setup URI
//                       </summary>
//                       <code className="mt-2 block break-all text-xs text-slate-600">
//                         {enrollment.otpAuthUri}
//                       </code>
//                     </details>
//                   </div>
//                   <label
//                     className="block text-sm font-medium text-slate-700"
//                     htmlFor="enrollment-code"
//                   >
//                     Authenticator code
//                     <input
//                       autoComplete="one-time-code"
//                       autoFocus
//                       className={fieldClassName}
//                       disabled={isSubmitting}
//                       id="enrollment-code"
//                       inputMode="numeric"
//                       maxLength={6}
//                       onChange={(event) => setCode(event.target.value.replace(/\D/g, ''))}
//                       placeholder="000000"
//                       required
//                       value={code}
//                     />
//                   </label>
//                 </>
//               )}

//               {step === 'totp' && (
//                 <label className="block text-sm font-medium text-slate-700" htmlFor="totp-code">
//                   Authenticator code
//                   <input
//                     autoComplete="one-time-code"
//                     autoFocus
//                     className={fieldClassName}
//                     disabled={isSubmitting}
//                     id="totp-code"
//                     inputMode="numeric"
//                     maxLength={6}
//                     onChange={(event) => setCode(event.target.value.replace(/\D/g, ''))}
//                     placeholder="000000"
//                     required
//                     value={code}
//                   />
//                 </label>
//               )}

//               {step === 'recovery' && (
//                 <label className="block text-sm font-medium text-slate-700" htmlFor="recovery-code">
//                   Recovery code
//                   <input
//                     autoComplete="one-time-code"
//                     autoFocus
//                     className={fieldClassName}
//                     disabled={isSubmitting}
//                     id="recovery-code"
//                     onChange={(event) => setRecoveryCode(event.target.value)}
//                     placeholder="Enter an unused recovery code"
//                     required
//                     value={recoveryCode}
//                   />
//                 </label>
//               )}

//               {step === 'totp' && (
//                 <button
//                   className="text-sm font-medium text-blue-700 hover:text-blue-800"
//                   disabled={isSubmitting}
//                   onClick={() => switchVerificationMethod('recovery')}
//                   type="button"
//                 >
//                   Use a recovery code instead
//                 </button>
//               )}

//               {step === 'recovery' && (
//                 <button
//                   className="text-sm font-medium text-blue-700 hover:text-blue-800"
//                   disabled={isSubmitting}
//                   onClick={() => switchVerificationMethod('totp')}
//                   type="button"
//                 >
//                   Use authenticator code instead
//                 </button>
//               )}

//               {errorMessage && (
//                 <p
//                   aria-live="polite"
//                   className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800"
//                   role="alert"
//                 >
//                   {errorMessage}
//                 </p>
//               )}

//               <button className={buttonClassName} disabled={isSubmitting} type="submit">
//                 {isSubmitting
//                   ? 'Please wait…'
//                   : step === 'credentials'
//                     ? 'Continue to authenticator'
//                     : step === 'enrollment'
//                       ? 'Verify authenticator'
//                       : step === 'totp'
//                         ? 'Verify and sign in'
//                         : 'Verify recovery code'}
//               </button>

//               {step !== 'credentials' && (
//                 <button
//                   className="block w-full text-center text-sm text-slate-500 hover:text-slate-800 disabled:opacity-50"
//                   disabled={isSubmitting}
//                   onClick={restartLogin}
//                   type="button"
//                 >
//                   Back to username and password
//                 </button>
//               )}
//             </form>
//           )}

//           <p className="mt-8 text-center text-xs leading-5 text-slate-400">
//             Access is limited to authorized administrator accounts.
//           </p>
//         </section>
//       </div>
//     </main>
//   )
// }

import { useState, type FormEvent } from 'react'
import axios from 'axios'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'

import axiosClient from '../../api/axiosClient'
import { ENDPOINTS } from '../../api/endpoints'
import { useAuthContext } from '../../context/useAuthContext'

import type {
  AdminLoginChallenge,
  AdminLoginRequest,
  AdminRecoveryVerifyRequest,
  AdminTokenResponse,
  AdminTotpEnrollment,
  AdminTotpEnrollmentRequest,
  AdminTotpEnrollmentVerifyRequest,
  AdminTotpEnrollmentVerifyResponse,
  AdminTotpVerifyRequest,
} from '../../types/auth.types'

type LoginStep =
  | 'credentials'
  | 'enrollment'
  | 'recovery-codes'
  | 'totp'
  | 'recovery'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isLoginChallenge(value: unknown): value is AdminLoginChallenge {
  return (
    isRecord(value) &&
    typeof value.challenge === 'string' &&
    value.challenge.trim() !== '' &&
    (value.nextStep === 'TOTP_ENROLLMENT' ||
      value.nextStep === 'TOTP_VERIFICATION')
  )
}

function isTotpEnrollment(value: unknown): value is AdminTotpEnrollment {
  return (
    isRecord(value) &&
    typeof value.secret === 'string' &&
    value.secret.trim() !== '' &&
    typeof value.otpAuthUri === 'string' &&
    value.otpAuthUri.startsWith('otpauth://') &&
    value.nextStep === 'VERIFY_TOTP'
  )
}

function isEnrollmentVerified(
  value: unknown,
): value is AdminTotpEnrollmentVerifyResponse {
  return (
    isRecord(value) &&
    typeof value.message === 'string' &&
    Array.isArray(value.recoveryCodes) &&
    value.recoveryCodes.length === 10 &&
    value.recoveryCodes.every(
      (code) => typeof code === 'string' && code.trim() !== '',
    )
  )
}

function isTokenResponse(value: unknown): value is AdminTokenResponse {
  return (
    isRecord(value) &&
    typeof value.accessToken === 'string' &&
    value.accessToken.trim() !== '' &&
    typeof value.refreshToken === 'string' &&
    value.refreshToken.trim() !== '' &&
    typeof value.tokenType === 'string' &&
    value.tokenType.toLowerCase() === 'bearer' &&
    typeof value.expiresIn === 'number' &&
    Number.isFinite(value.expiresIn) &&
    value.expiresIn > 0
  )
}

function getRedirectPath(state: unknown): string {
  if (!isRecord(state) || !isRecord(state.from)) {
    return '/'
  }

  const { pathname, search, hash } = state.from

  if (
    typeof pathname !== 'string' ||
    !pathname.startsWith('/') ||
    pathname.startsWith('//')
  ) {
    return '/'
  }

  return (
    pathname +
    (typeof search === 'string' ? search : '') +
    (typeof hash === 'string' ? hash : '')
  )
}

function getErrorMessage(error: unknown, fallback: string): string {
  if (!axios.isAxiosError<{
    message?: string
    error?: string
    detail?: string
  }>(error)) {
    return error instanceof Error ? error.message : fallback
  }

  if (!error.response) {
    return 'Cannot reach the API server. Check that the backend is running and VITE_API_BASE_URL is correct.'
  }

  if (error.response.status === 429) {
    const retryAfter = Number(error.response.headers['retry-after'])

    return retryAfter > 0
      ? `Too many sign-in attempts. Try again in ${Math.ceil(retryAfter)} seconds.`
      : 'Too many sign-in attempts. Please wait before trying again.'
  }

  const message =
    error.response.data?.message ??
    error.response.data?.error ??
    error.response.data?.detail

  if (message) return message

  if (error.response.status === 401) {
    return 'Those details could not be verified. Check your information and try again.'
  }

  if (error.response.status === 403) {
    return 'This administrator account is not permitted to sign in.'
  }

  if (error.response.status === 404) {
    return 'The admin sign-in endpoint was not found. Check VITE_API_BASE_URL.'
  }

  if (error.response.status >= 500) {
    return 'The server encountered an error. Please try again later.'
  }

  return fallback
}

const fieldClassName =
  'mt-2 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-base text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 disabled:bg-slate-100'

const buttonClassName =
  'flex min-h-12 w-full items-center justify-center rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()

  const { isAdminAuthenticated, setAdminSession } = useAuthContext()

  const [step, setStep] = useState<LoginStep>('credentials')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [challenge, setChallenge] = useState('')
  const [enrollment, setEnrollment] =
    useState<AdminTotpEnrollment | null>(null)
  const [recoveryCodes, setRecoveryCodes] = useState<string[]>([])
  const [code, setCode] = useState('')
  const [recoveryCode, setRecoveryCode] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  async function submitCredentials(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage('')

    if (!username.trim() || !password) {
      setErrorMessage('Enter your admin username and password.')
      return
    }

    setIsSubmitting(true)

    try {
      const request: AdminLoginRequest = {
        username: username.trim(),
        password,
      }

      const { data } = await axiosClient.post<unknown>(
        ENDPOINTS.auth.adminLogin,
        request,
      )

      if (!isLoginChallenge(data)) {
        setErrorMessage(
          'The server returned an invalid sign-in response. Please try again.',
        )
        return
      }

      setChallenge(data.challenge)

      if (data.nextStep === 'TOTP_ENROLLMENT') {
        const enrollmentRequest: AdminTotpEnrollmentRequest = {
          challenge: data.challenge,
        }

        const response = await axiosClient.post<unknown>(
          ENDPOINTS.auth.enrollAdminTotp,
          enrollmentRequest,
        )

        if (!isTotpEnrollment(response.data)) {
          setErrorMessage(
            'The server returned invalid authenticator setup details.',
          )
          return
        }

        setEnrollment(response.data)
        setStep('enrollment')
      } else {
        setEnrollment(null)
        setStep('totp')
      }

      setPassword('')
      setCode('')
    } catch (error) {
      setErrorMessage(
        getErrorMessage(error, 'Could not sign in. Please try again.'),
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  async function verifyEnrollment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage('')

    if (!enrollment) {
      setErrorMessage('Authenticator setup details are missing. Start again.')
      return
    }

    if (!/^\d{6}$/.test(code)) {
      setErrorMessage(
        'Enter the 6-digit code from your authenticator app.',
      )
      return
    }

    setIsSubmitting(true)

    try {
      const request: AdminTotpEnrollmentVerifyRequest = {
        challenge,
        code,
      }

      const { data } = await axiosClient.post<unknown>(
        ENDPOINTS.auth.verifyAdminTotpEnrollment,
        request,
      )

      if (!isEnrollmentVerified(data)) {
        setErrorMessage(
          'The server did not return all 10 recovery codes. Contact your administrator.',
        )
        return
      }

      setRecoveryCodes(data.recoveryCodes)
      setCode('')
      setStep('recovery-codes')
    } catch (error) {
      setErrorMessage(
        getErrorMessage(
          error,
          'Authenticator setup could not be verified.',
        ),
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  async function completeSignIn(
    request: AdminTotpVerifyRequest | AdminRecoveryVerifyRequest,
    endpoint: string,
  ) {
    setErrorMessage('')
    setIsSubmitting(true)

    try {
      const { data } = await axiosClient.post<unknown>(
        endpoint,
        request,
      )

      if (!isTokenResponse(data)) {
        setErrorMessage(
          'The server returned an invalid sign-in response. Please try again.',
        )
        return
      }

      setAdminSession(data.accessToken, data.refreshToken)

      navigate(getRedirectPath(location.state), {
        replace: true,
      })
    } catch (error) {
      setErrorMessage(
        getErrorMessage(
          error,
          'Could not verify your sign-in. Please try again.',
        ),
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  async function verifyTotp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage('')

    if (!/^\d{6}$/.test(code)) {
      setErrorMessage(
        'Enter the 6-digit code from your authenticator app.',
      )
      return
    }

    const request: AdminTotpVerifyRequest = {
      challenge,
      code,
    }

    await completeSignIn(
      request,
      ENDPOINTS.auth.verifyAdminTotp,
    )
  }

  async function verifyRecoveryCode(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault()
    setErrorMessage('')

    if (!recoveryCode.trim()) {
      setErrorMessage('Enter one of your unused recovery codes.')
      return
    }

    const request: AdminRecoveryVerifyRequest = {
      challenge,
      recoveryCode: recoveryCode.trim(),
    }

    await completeSignIn(
      request,
      ENDPOINTS.auth.verifyAdminRecovery,
    )
  }

  function restartLogin() {
    setStep('credentials')
    setChallenge('')
    setEnrollment(null)
    setRecoveryCodes([])
    setCode('')
    setRecoveryCode('')
    setPassword('')
    setErrorMessage('')
  }

  function switchVerificationMethod(
    nextStep: 'totp' | 'recovery',
  ) {
    setStep(nextStep)
    setCode('')
    setRecoveryCode('')
    setErrorMessage('')
  }

  if (isAdminAuthenticated) {
    return <Navigate to="/" replace />
  }

  const headings: Record<LoginStep, string> = {
    credentials: 'Welcome back',
    enrollment: 'Set up your authenticator',
    'recovery-codes': 'Save your recovery codes',
    totp: 'Verify it’s you',
    recovery: 'Use a recovery code',
  }

  const descriptions: Record<LoginStep, string> = {
    credentials: 'Sign in to your Dosth administrator account.',
    enrollment:
      'Add an authenticator app, then enter its current 6-digit code.',
    'recovery-codes':
      'These single-use codes are shown once. Save them somewhere secure.',
    totp:
      'Enter the current 6-digit code from your authenticator app.',
    recovery:
      'Enter one unused recovery code to finish signing in.',
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-8 text-slate-900">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl shadow-black/30 md:grid-cols-2">

        {/* Left branding section */}
        <section className="relative hidden min-h-[646px] flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-700 via-blue-700 to-blue-600 p-10 text-white md:flex">
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-20 h-80 w-80 rounded-full border-[40px] border-white/10"
          />

          <div
            aria-hidden="true"
            className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-cyan-400/20 blur-2xl"
          />

          <div className="relative">
            <img
              alt="Dosth"
              className="h-16 w-16 rounded-xl bg-white object-contain"
              height={64}
              src="/dosth-logo.png"
              width={64}
            />

            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.24em] text-blue-100">
              Dosth Admin
            </p>

            <h2 className="mt-4 max-w-sm text-4xl font-semibold leading-tight">
              A clearer view of your operations.
            </h2>
          </div>

          <div className="relative rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
            <p className="text-sm leading-6 text-blue-50">
              Manage bookings and customers with secure, two-step administrator sign-in.
            </p>
          </div>
        </section>

        {/* Right login section */}
        <section className="flex min-h-[580px] flex-col justify-center px-6 py-10 sm:px-10 md:px-12 lg:px-14">

          <div className="mb-8 md:hidden">
            <img
              alt="Dosth"
              className="h-14 w-14 rounded-xl bg-white object-contain"
              height={56}
              src="/dosth-logo.png"
              width={56}
            />

            <p className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">
              Dosth Admin
            </p>
          </div>

          <header className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">
              Secure administrator access
            </p>

            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
              {headings[step]}
            </h1>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              {descriptions[step]}
            </p>
          </header>

          {/* Recovery codes screen */}
          {step === 'recovery-codes' ? (
            <div className="space-y-5">
              <ul
                aria-label="One-time recovery codes"
                className="grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                {recoveryCodes.map((recovery) => (
                  <li
                    key={recovery}
                    className="rounded-md bg-white px-2 py-2 text-center font-mono text-sm text-slate-800"
                  >
                    {recovery}
                  </li>
                ))}
              </ul>

              <p className="text-sm leading-5 text-amber-800">
                Keep these codes private. Each code works once, and they cannot be viewed again.
              </p>

              <button
                className={buttonClassName}
                onClick={restartLogin}
                type="button"
              >
                Continue to sign in
              </button>
            </div>
          ) : (

            /* Login and verification forms */
            <form
              className="space-y-5"
              noValidate
              onSubmit={
                step === 'credentials'
                  ? submitCredentials
                  : step === 'enrollment'
                    ? verifyEnrollment
                    : step === 'totp'
                      ? verifyTotp
                      : verifyRecoveryCode
              }
            >

              {/* Username and password */}
              {step === 'credentials' && (
                <>
                  <label
                    className="block text-sm font-medium text-slate-700"
                    htmlFor="username"
                  >
                    Admin username

                    <input
                      autoComplete="username"
                      autoFocus
                      className={fieldClassName}
                      disabled={isSubmitting}
                      id="username"
                      name="username"
                      onChange={(event) =>
                        setUsername(event.target.value)
                      }
                      placeholder="Enter your username"
                      required
                      value={username}
                    />
                  </label>

                  <label
                    className="block text-sm font-medium text-slate-700"
                    htmlFor="password"
                  >
                    Password

                    <span className="mt-2 flex rounded-xl border border-slate-300 focus-within:border-blue-600 focus-within:ring-4 focus-within:ring-blue-100">
                      <input
                        autoComplete="current-password"
                        className="min-w-0 flex-1 rounded-l-xl bg-transparent px-4 py-3.5 text-base text-slate-950 outline-none placeholder:text-slate-400 disabled:bg-slate-100"
                        disabled={isSubmitting}
                        id="password"
                        name="password"
                        onChange={(event) =>
                          setPassword(event.target.value)
                        }
                        placeholder="Enter your password"
                        required
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                      />

                      <button
                        aria-label={
                          showPassword ? 'Hide password' : 'Show password'
                        }
                        className="rounded-r-xl px-3 text-xs font-medium text-slate-600 hover:text-slate-950 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-600 disabled:opacity-50"
                        disabled={isSubmitting}
                        onClick={() =>
                          setShowPassword((visible) => !visible)
                        }
                        type="button"
                      >
                        {showPassword ? 'Hide' : 'Show'}
                      </button>
                    </span>
                  </label>
                </>
              )}

              {/* Authenticator enrollment */}
              {step === 'enrollment' && enrollment && (
                <>
                  <div className="space-y-2 rounded-xl border border-blue-100 bg-blue-50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-blue-900">
                      Manual setup key
                    </p>

                    <code className="block break-all rounded-lg bg-white px-3 py-2 font-mono text-sm text-slate-900">
                      {enrollment.secret}
                    </code>

                    <details>
                      <summary className="cursor-pointer text-xs font-medium text-blue-800">
                        Show setup URI
                      </summary>

                      <code className="mt-2 block break-all text-xs text-slate-600">
                        {enrollment.otpAuthUri}
                      </code>
                    </details>
                  </div>

                  <label
                    className="block text-sm font-medium text-slate-700"
                    htmlFor="enrollment-code"
                  >
                    Authenticator code

                    <input
                      autoComplete="one-time-code"
                      autoFocus
                      className={fieldClassName}
                      disabled={isSubmitting}
                      id="enrollment-code"
                      inputMode="numeric"
                      maxLength={6}
                      onChange={(event) =>
                        setCode(event.target.value.replace(/\D/g, ''))
                      }
                      placeholder="000000"
                      required
                      value={code}
                    />
                  </label>
                </>
              )}

              {/* TOTP verification */}
              {step === 'totp' && (
                <label
                  className="block text-sm font-medium text-slate-700"
                  htmlFor="totp-code"
                >
                  Authenticator code

                  <input
                    autoComplete="one-time-code"
                    autoFocus
                    className={fieldClassName}
                    disabled={isSubmitting}
                    id="totp-code"
                    inputMode="numeric"
                    maxLength={6}
                    onChange={(event) =>
                      setCode(event.target.value.replace(/\D/g, ''))
                    }
                    placeholder="000000"
                    required
                    value={code}
                  />
                </label>
              )}

              {/* Recovery code verification */}
              {step === 'recovery' && (
                <label
                  className="block text-sm font-medium text-slate-700"
                  htmlFor="recovery-code"
                >
                  Recovery code

                  <input
                    autoComplete="one-time-code"
                    autoFocus
                    className={fieldClassName}
                    disabled={isSubmitting}
                    id="recovery-code"
                    onChange={(event) =>
                      setRecoveryCode(event.target.value)
                    }
                    placeholder="Enter an unused recovery code"
                    required
                    value={recoveryCode}
                  />
                </label>
              )}

              {/* Switch verification method */}
              {step === 'totp' && (
                <button
                  className="text-sm font-medium text-blue-700 hover:text-blue-800"
                  disabled={isSubmitting}
                  onClick={() =>
                    switchVerificationMethod('recovery')
                  }
                  type="button"
                >
                  Use a recovery code instead
                </button>
              )}

              {step === 'recovery' && (
                <button
                  className="text-sm font-medium text-blue-700 hover:text-blue-800"
                  disabled={isSubmitting}
                  onClick={() =>
                    switchVerificationMethod('totp')
                  }
                  type="button"
                >
                  Use authenticator code instead
                </button>
              )}

              {/* Error message */}
              {errorMessage && (
                <p
                  aria-live="polite"
                  className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800"
                  role="alert"
                >
                  {errorMessage}
                </p>
              )}

              {/* Submit button */}
              <button
                className={buttonClassName}
                disabled={isSubmitting}
                type="submit"
              >
                {isSubmitting
                  ? 'Please wait…'
                  : step === 'credentials'
                    ? 'Continue to authenticator'
                    : step === 'enrollment'
                      ? 'Verify authenticator'
                      : step === 'totp'
                        ? 'Verify and sign in'
                        : 'Verify recovery code'}
              </button>

              {/* Back to credentials */}
              {step !== 'credentials' && (
                <button
                  className="block w-full text-center text-sm text-slate-500 hover:text-slate-800 disabled:opacity-50"
                  disabled={isSubmitting}
                  onClick={restartLogin}
                  type="button"
                >
                  Back to username and password
                </button>
              )}
            </form>
          )}

          <p className="mt-8 text-center text-xs leading-5 text-slate-400">
            Access is limited to authorized administrator accounts.
          </p>
        </section>
      </div>
    </main>
  )
}
