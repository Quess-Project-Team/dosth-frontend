// import { useState, type FormEvent } from 'react'
// import axios from 'axios'
// import { Navigate, useLocation, useNavigate } from 'react-router-dom'
// import { QRCodeSVG } from 'qrcode.react'
// import { Copy, Check, Download, AlertTriangle, ShieldCheck } from 'lucide-react'

// import axiosClient from '../../api/axiosClient'
// import { ENDPOINTS } from '../../api/endpoints'
// import { useAuthContext } from '../../context/useAuthContext'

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

// function getRedirectPath(state: unknown): string {
//   if (!isRecord(state) || !isRecord(state.from)) {
//     return '/'
//   }

//   const { pathname, search, hash } = state.from

//   if (typeof pathname !== 'string' || !pathname.startsWith('/') || pathname.startsWith('//')) {
//     return '/'
//   }

//   return (
//     pathname + (typeof search === 'string' ? search : '') + (typeof hash === 'string' ? hash : '')
//   )
// }

// function getErrorMessage(error: unknown, fallback: string): string {
//   if (
//     !axios.isAxiosError<
//       | string
//       | {
//           message?: string
//           error?: string
//           detail?: string
//         }
//     >(error)
//   ) {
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

//   const data = error.response.data
//   const message =
//     typeof data === 'string'
//       ? data.trim() || undefined
//       : (data?.message ?? data?.error ?? data?.detail)

//   if (message) return message

//   if (error.response.status === 401) {
//     return 'Those details could not be verified. Check your information and try again.'
//   }

//   if (error.response.status === 403) {
//     return 'This account is not authorized for admin sign-in. Ask your backend administrator to enable the account and assign the ADMIN role.'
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
//   'flex min-h-[48px] w-full items-center justify-center rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60'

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

//   // TOTP & Recovery UI State
//   const [copiedSecret, setCopiedSecret] = useState(false)
//   const [copiedAllCodes, setCopiedAllCodes] = useState(false)
//   const [copiedCodeIndex, setCopiedCodeIndex] = useState<number | null>(null)
//   const [savedCodesAcknowledged, setSavedCodesAcknowledged] = useState(false)

//   async function submitCredentials(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault()
//     setErrorMessage('')

//     if (!username.trim() || !password) {
//       setErrorMessage('Enter your admin username and password.')
//       return
//     }

//     setIsSubmitting(true)

//     try {
//       const request: AdminLoginRequest = {
//         username: username.trim(),
//         password,
//       }

//       const { data } = await axiosClient.post<unknown>(ENDPOINTS.auth.adminLogin, request)

//       if (!isLoginChallenge(data)) {
//         setErrorMessage('The server returned an invalid sign-in response. Please try again.')
//         return
//       }

//       setChallenge(data.challenge)

//       if (data.nextStep === 'TOTP_ENROLLMENT') {
//         const enrollmentRequest: AdminTotpEnrollmentRequest = {
//           challenge: data.challenge,
//         }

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
//         setEnrollment(null)
//         setStep('totp')
//       }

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

//     if (!enrollment) {
//       setErrorMessage('Authenticator setup details are missing. Start again.')
//       return
//     }

//     if (!/^\d{6}$/.test(code)) {
//       setErrorMessage('Enter the 6-digit code from your authenticator app.')
//       return
//     }

//     setIsSubmitting(true)

//     try {
//       const request: AdminTotpEnrollmentVerifyRequest = {
//         challenge,
//         code,
//       }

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
//       setSavedCodesAcknowledged(false)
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

//       navigate(getRedirectPath(location.state), {
//         replace: true,
//       })
//     } catch (error) {
//       setErrorMessage(getErrorMessage(error, 'Could not verify your sign-in. Please try again.'))
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   async function verifyTotp(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault()
//     setErrorMessage('')

//     if (!/^\d{6}$/.test(code)) {
//       setErrorMessage('Enter the 6-digit code from your authenticator app.')
//       return
//     }

//     const request: AdminTotpVerifyRequest = {
//       challenge,
//       code,
//     }

//     await completeSignIn(request, ENDPOINTS.auth.verifyAdminTotp)
//   }

//   async function verifyRecoveryCode(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault()
//     setErrorMessage('')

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
//     setCopiedSecret(false)
//     setCopiedAllCodes(false)
//     setCopiedCodeIndex(null)
//     setSavedCodesAcknowledged(false)
//   }

//   function switchVerificationMethod(nextStep: 'totp' | 'recovery') {
//     setStep(nextStep)
//     setCode('')
//     setRecoveryCode('')
//     setErrorMessage('')
//   }

//   const handleCopySecret = async () => {
//     if (!enrollment?.secret) return
//     try {
//       await navigator.clipboard.writeText(enrollment.secret)
//       setCopiedSecret(true)
//       setTimeout(() => setCopiedSecret(false), 2500)
//     } catch {
//       // ignore
//     }
//   }

//   const handleCopySingleCode = async (codeItem: string, idx: number) => {
//     try {
//       await navigator.clipboard.writeText(codeItem)
//       setCopiedCodeIndex(idx)
//       setTimeout(() => setCopiedCodeIndex(null), 2500)
//     } catch {
//       // ignore
//     }
//   }

//   const handleCopyAllCodes = async () => {
//     if (!recoveryCodes.length) return
//     try {
//       const formatted = `DOSTH Admin MFA Recovery Codes\nGenerated: ${new Date().toISOString()}\n\n${recoveryCodes.map((c, i) => `${i + 1}. ${c}`).join('\n')}\n\n* Keep these codes secure. Each code can only be used once.`
//       await navigator.clipboard.writeText(formatted)
//       setCopiedAllCodes(true)
//       setTimeout(() => setCopiedAllCodes(false), 2500)
//     } catch {
//       // ignore
//     }
//   }

//   const handleDownloadCodes = () => {
//     if (!recoveryCodes.length) return
//     const formatted = `DOSTH Admin MFA Recovery Codes\nGenerated: ${new Date().toISOString()}\n\n${recoveryCodes.map((c, i) => `${i + 1}. ${c}`).join('\n')}\n\n* Keep these codes secure. Each code can only be used once.`
//     const blob = new Blob([formatted], { type: 'text/plain;charset=utf-8' })
//     const url = URL.createObjectURL(blob)
//     const link = document.createElement('a')
//     link.href = url
//     link.download = `dosth-admin-recovery-codes-${new Date().toISOString().slice(0, 10)}.txt`
//     document.body.appendChild(link)
//     link.click()
//     document.body.removeChild(link)
//     URL.revokeObjectURL(url)
//   }

//   if (isAdminAuthenticated) {
//     return <Navigate to="/" replace />
//   }

//   const headings: Record<LoginStep, string> = {
//     credentials: 'Welcome back',
//     enrollment: 'Set up your authenticator',
//     'recovery-codes': 'Save your recovery codes',
//     totp: 'Verify it’s you',
//     recovery: 'Use a recovery code',
//   }

//   const descriptions: Record<LoginStep, string> = {
//     credentials: 'Sign in to your Dosth administrator account.',
//     enrollment: 'Scan the QR code with your authenticator app, then enter the 6-digit code.',
//     'recovery-codes': 'These single-use codes are shown once. Save them somewhere secure.',
//     totp: 'Enter the current 6-digit code from your authenticator app.',
//     recovery: 'Enter one unused recovery code to finish signing in.',
//   }

//   return (
//     <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-8 text-slate-900">
//       <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl shadow-black/30 md:grid-cols-2">
//         {/* Left branding section */}
//         <section className="relative hidden min-h-[646px] flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-700 via-blue-700 to-blue-600 p-10 text-white md:flex">
//           <div
//             aria-hidden="true"
//             className="absolute -right-24 -top-20 h-80 w-80 rounded-full border-[40px] border-white/10"
//           />

//           <div
//             aria-hidden="true"
//             className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-cyan-400/20 blur-2xl"
//           />

//           <div className="relative">
//             <img
//               alt="Dosth"
//               className="h-16 w-16 rounded-xl object-contain bg-white/10 p-1"
//               height={64}
//               src="/dosth-logo.png"
//               width={64}
//             />

//             <p className="mt-8 text-sm font-semibold uppercase tracking-[0.24em] text-blue-100">
//               MyDosth Admin
//             </p>

//             <h2 className="mt-4 max-w-sm text-4xl font-semibold leading-tight">
//               A clearer view of your operations.
//             </h2>
//           </div>

//           <div className="relative rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
//             <p className="text-sm leading-6 text-blue-50">
//               Manage bookings, helpers, and customers with enterprise-grade TOTP multi-factor
//               authentication.
//             </p>
//           </div>
//         </section>

//         {/* Right login section */}
//         <section className="flex min-h-[580px] flex-col justify-center px-6 py-10 sm:px-10 md:px-12 lg:px-14">
//           <div className="mb-8 md:hidden">
//             <img
//               alt="Dosth"
//               className="h-14 w-14 rounded-xl object-contain"
//               height={56}
//               src="/dosth-logo.png"
//               width={56}
//             />

//             <p className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">
//               Dosth Admin
//             </p>
//           </div>

//           <header className="mb-6">
//             <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700 flex items-center gap-1.5">
//               <ShieldCheck className="h-4 w-4" />
//               Secure administrator access
//             </p>

//             <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
//               {headings[step]}
//             </h1>

//             <p className="mt-2 text-sm leading-6 text-slate-500">{descriptions[step]}</p>
//           </header>

//           {/* Recovery codes screen */}
//           {step === 'recovery-codes' ? (
//             <div className="space-y-5">
//               {/* Security warning banner */}
//               <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
//                 <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600 mt-0.5" />
//                 <div className="text-xs leading-5">
//                   <p className="font-semibold text-amber-950">
//                     Save these recovery codes immediately.
//                   </p>
//                   <p className="mt-0.5 text-amber-800">
//                     Each code can only be used once. If you lose access to your authenticator app,
//                     these codes are the only way to recover your account. They will never be shown
//                     again.
//                   </p>
//                 </div>
//               </div>

//               {/* Recovery code grid with individual copy */}
//               <ul
//                 aria-label="One-time recovery codes"
//                 className="grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3"
//               >
//                 {recoveryCodes.map((recovery, idx) => (
//                   <li
//                     key={recovery}
//                     className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 border border-slate-200 text-xs font-mono font-medium text-slate-800 shadow-sm"
//                   >
//                     <span>{recovery}</span>
//                     <button
//                       type="button"
//                       onClick={() => handleCopySingleCode(recovery, idx)}
//                       title="Copy code"
//                       className="p-1 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
//                     >
//                       {copiedCodeIndex === idx ? (
//                         <Check className="h-3.5 w-3.5 text-green-600" />
//                       ) : (
//                         <Copy className="h-3.5 w-3.5" />
//                       )}
//                     </button>
//                   </li>
//                 ))}
//               </ul>

//               {/* Action buttons: Copy all & Download */}
//               <div className="grid grid-cols-2 gap-2">
//                 <button
//                   type="button"
//                   onClick={handleCopyAllCodes}
//                   className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-400 transition"
//                 >
//                   {copiedAllCodes ? (
//                     <>
//                       <Check className="h-3.5 w-3.5 text-green-600" />
//                       <span>Copied all!</span>
//                     </>
//                   ) : (
//                     <>
//                       <Copy className="h-3.5 w-3.5 text-slate-500" />
//                       <span>Copy all codes</span>
//                     </>
//                   )}
//                 </button>
//                 <button
//                   type="button"
//                   onClick={handleDownloadCodes}
//                   className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-400 transition"
//                 >
//                   <Download className="h-3.5 w-3.5 text-slate-500" />
//                   <span>Download (.txt)</span>
//                 </button>
//               </div>

//               {/* Mandatory acknowledgment checkbox */}
//               <label className="flex items-start gap-2.5 cursor-pointer rounded-lg border border-slate-200 p-3 bg-slate-50/50 hover:bg-slate-50">
//                 <input
//                   type="checkbox"
//                   id="saved-codes-ack"
//                   checked={savedCodesAcknowledged}
//                   onChange={(e) => setSavedCodesAcknowledged(e.target.checked)}
//                   className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
//                 />
//                 <span className="text-xs font-medium text-slate-700 select-none">
//                   I have securely saved or downloaded my 10 recovery codes and understand they
//                   cannot be viewed again.
//                 </span>
//               </label>

//               <button
//                 className={buttonClassName}
//                 onClick={restartLogin}
//                 type="button"
//                 disabled={!savedCodesAcknowledged}
//               >
//                 Continue to sign in
//               </button>
//             </div>
//           ) : (
//             /* Login and verification forms */
//             <form
//               className="space-y-4"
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
//               {/* Username and password */}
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

//               {/* Authenticator enrollment */}
//               {step === 'enrollment' && enrollment && (
//                 <div className="space-y-4">
//                   {/* QR Code Container */}
//                   <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-4">
//                     <div className="rounded-xl bg-white p-3 shadow-sm border border-slate-100">
//                       <QRCodeSVG
//                         value={enrollment.otpAuthUri}
//                         size={168}
//                         level="M"
//                         includeMargin={false}
//                       />
//                     </div>
//                     <p className="mt-2 text-center text-xs text-slate-600 font-medium">
//                       Scan with Google Authenticator, Microsoft Authenticator, or 1Password
//                     </p>
//                   </div>

//                   {/* Manual Key */}
//                   <div className="space-y-1 rounded-xl border border-blue-100 bg-blue-50/70 p-3">
//                     <div className="flex items-center justify-between">
//                       <p className="text-xs font-semibold uppercase tracking-wide text-blue-900">
//                         Manual Setup Key
//                       </p>
//                       <button
//                         type="button"
//                         onClick={handleCopySecret}
//                         className="flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-900"
//                       >
//                         {copiedSecret ? (
//                           <>
//                             <Check className="h-3 w-3 text-green-600" />
//                             <span>Copied</span>
//                           </>
//                         ) : (
//                           <>
//                             <Copy className="h-3 w-3" />
//                             <span>Copy key</span>
//                           </>
//                         )}
//                       </button>
//                     </div>

//                     <code className="block break-all rounded-lg bg-white px-2.5 py-1.5 font-mono text-xs text-slate-900 border border-blue-100">
//                       {enrollment.secret}
//                     </code>
//                   </div>

//                   <label
//                     className="block text-sm font-medium text-slate-700"
//                     htmlFor="enrollment-code"
//                   >
//                     Enter 6-digit Authenticator Code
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
//                 </div>
//               )}

//               {/* TOTP verification */}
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

//               {/* Recovery code verification */}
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

//               {/* Switch verification method */}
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

//               {/* Error message */}
//               {errorMessage && (
//                 <p
//                   aria-live="polite"
//                   className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800"
//                   role="alert"
//                 >
//                   {errorMessage}
//                 </p>
//               )}

//               {/* Submit button */}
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

//               {/* Back to credentials */}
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

// import { useEffect, useState, type FormEvent } from 'react'
// import axios from 'axios'
// import { Navigate, useLocation, useNavigate } from 'react-router-dom'
// import { QRCodeSVG } from 'qrcode.react'
// import { Copy, Check, Download, AlertTriangle, ShieldCheck } from 'lucide-react'

// import axiosClient from '../../api/axiosClient'
// import { ENDPOINTS } from '../../api/endpoints'
// import { useAuthContext } from '../../context/useAuthContext'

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

// function getRedirectPath(state: unknown): string {
//   if (!isRecord(state) || !isRecord(state.from)) {
//     return '/'
//   }

//   const { pathname, search, hash } = state.from

//   if (typeof pathname !== 'string' || !pathname.startsWith('/') || pathname.startsWith('//')) {
//     return '/'
//   }

//   return (
//     pathname + (typeof search === 'string' ? search : '') + (typeof hash === 'string' ? hash : '')
//   )
// }

// function getRetryAfterSeconds(error: unknown): number {
//   if (!axios.isAxiosError(error) || error.response?.status !== 429) {
//     return 0
//   }

//   const headers = error.response.headers

//   const retryAfter =
//     typeof headers.get === 'function'
//       ? headers.get('Retry-After')
//       : (headers['retry-after'] ?? headers['Retry-After'])

//   const seconds = Number(retryAfter)

//   return Number.isFinite(seconds) && seconds > 0 ? Math.ceil(seconds) : 0
// }

// function getResponseMessage(error: unknown): string | undefined {
//   if (!axios.isAxiosError(error)) return undefined

//   const data: unknown = error.response?.data

//   if (typeof data === 'string') {
//     return data.trim() || undefined
//   }

//   if (isRecord(data)) {
//     const message = data.message ?? data.error ?? data.detail

//     return typeof message === 'string' && message.trim() ? message.trim() : undefined
//   }

//   return undefined
// }

// function getErrorMessage(error: unknown, fallback: string, verificationError = false): string {
//   if (!axios.isAxiosError(error)) {
//     return error instanceof Error ? error.message : fallback
//   }

//   if (!error.response) {
//     return 'Cannot reach the API server. Check that the backend is running and VITE_API_BASE_URL is correct.'
//   }

//   const status = error.response.status

//   if (status === 429) {
//     return (
//       getResponseMessage(error) ||
//       (verificationError
//         ? 'Too many verification attempts. Try again later.'
//         : 'Too many login attempts. Try again later.')
//     )
//   }

//   if (status === 503) {
//     return 'Service temporarily unavailable. Please try again later.'
//   }

//   if (status === 401 && verificationError) {
//     return 'Invalid code. Please check your code and try again.'
//   }

//   const responseMessage = getResponseMessage(error)

//   if (responseMessage) return responseMessage

//   if (status === 401) {
//     return 'Those details could not be verified. Check your information and try again.'
//   }

//   if (status === 403) {
//     return 'This account is not authorized for admin sign-in. Ask your backend administrator to enable the account and assign the ADMIN role.'
//   }

//   if (status === 404) {
//     return 'The admin sign-in endpoint was not found. Check VITE_API_BASE_URL.'
//   }

//   if (status >= 500) {
//     return 'The server encountered an error. Please try again later.'
//   }

//   return fallback
// }

// function getCountdownText(seconds: number): string {
//   return `Try again in ${Math.ceil(seconds / 60)} min.`
// }

// const fieldClassName =
//   'mt-2 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-base text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 disabled:bg-slate-100'

// const buttonClassName =
//   'flex min-h-[48px] w-full items-center justify-center rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60'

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
//   const [retryAfterSeconds, setRetryAfterSeconds] = useState(0)

//   const [copiedSecret, setCopiedSecret] = useState(false)
//   const [copiedAllCodes, setCopiedAllCodes] = useState(false)
//   const [copiedCodeIndex, setCopiedCodeIndex] = useState<number | null>(null)
//   const [savedCodesAcknowledged, setSavedCodesAcknowledged] = useState(false)

//   useEffect(() => {
//     if (retryAfterSeconds <= 0) return

//     const timer = window.setInterval(() => {
//       setRetryAfterSeconds((current) => Math.max(0, current - 1))
//     }, 1000)

//     return () => window.clearInterval(timer)
//   }, [retryAfterSeconds])

//   function handleRequestError(error: unknown, fallback: string, verificationError = false) {
//     const retrySeconds = getRetryAfterSeconds(error)

//     if (retrySeconds > 0) {
//       setRetryAfterSeconds(retrySeconds)
//     }

//     setErrorMessage(getErrorMessage(error, fallback, verificationError))
//   }

//   async function submitCredentials(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault()
//     setErrorMessage('')

//     if (retryAfterSeconds > 0) return

//     if (!username.trim() || !password) {
//       setErrorMessage('Enter your admin username and password.')
//       return
//     }

//     setIsSubmitting(true)

//     try {
//       const request: AdminLoginRequest = {
//         username: username.trim(),
//         password,
//       }

//       const { data } = await axiosClient.post<unknown>(ENDPOINTS.auth.adminLogin, request)

//       if (!isLoginChallenge(data)) {
//         setErrorMessage('The server returned an invalid sign-in response. Please try again.')
//         return
//       }

//       setChallenge(data.challenge)

//       if (data.nextStep === 'TOTP_ENROLLMENT') {
//         const enrollmentRequest: AdminTotpEnrollmentRequest = {
//           challenge: data.challenge,
//         }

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
//         setEnrollment(null)
//         setStep('totp')
//       }

//       setPassword('')
//       setCode('')
//     } catch (error) {
//       handleRequestError(error, 'Could not sign in. Please try again.')
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   async function verifyEnrollment(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault()
//     setErrorMessage('')

//     if (retryAfterSeconds > 0) return

//     if (!enrollment) {
//       setErrorMessage('Authenticator setup details are missing. Start again.')
//       return
//     }

//     if (!/^\d{6}$/.test(code)) {
//       setErrorMessage('Enter the 6-digit code from your authenticator app.')
//       return
//     }

//     setIsSubmitting(true)

//     try {
//       const request: AdminTotpEnrollmentVerifyRequest = {
//         challenge,
//         code,
//       }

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
//       setSavedCodesAcknowledged(false)
//       setStep('recovery-codes')
//     } catch (error) {
//       handleRequestError(error, 'Authenticator setup could not be verified.', true)
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   async function completeSignIn(
//     request: AdminTotpVerifyRequest | AdminRecoveryVerifyRequest,
//     endpoint: string,
//   ) {
//     setErrorMessage('')

//     if (retryAfterSeconds > 0) return

//     setIsSubmitting(true)

//     try {
//       const { data } = await axiosClient.post<unknown>(endpoint, request)

//       if (!isTokenResponse(data)) {
//         setErrorMessage('The server returned an invalid sign-in response. Please try again.')
//         return
//       }

//       setAdminSession(data.accessToken, data.refreshToken)

//       navigate(getRedirectPath(location.state), {
//         replace: true,
//       })
//     } catch (error) {
//       handleRequestError(error, 'Could not verify your sign-in. Please try again.', true)
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   async function verifyTotp(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault()
//     setErrorMessage('')

//     if (retryAfterSeconds > 0) return

//     if (!/^\d{6}$/.test(code)) {
//       setErrorMessage('Enter the 6-digit code from your authenticator app.')
//       return
//     }

//     const request: AdminTotpVerifyRequest = {
//       challenge,
//       code,
//     }

//     await completeSignIn(request, ENDPOINTS.auth.verifyAdminTotp)
//   }

//   async function verifyRecoveryCode(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault()
//     setErrorMessage('')

//     if (retryAfterSeconds > 0) return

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
//     setCopiedSecret(false)
//     setCopiedAllCodes(false)
//     setCopiedCodeIndex(null)
//     setSavedCodesAcknowledged(false)
//   }

//   function switchVerificationMethod(nextStep: 'totp' | 'recovery') {
//     setStep(nextStep)
//     setCode('')
//     setRecoveryCode('')
//     setErrorMessage('')
//   }

//   const handleCopySecret = async () => {
//     if (!enrollment?.secret) return

//     try {
//       await navigator.clipboard.writeText(enrollment.secret)
//       setCopiedSecret(true)
//       window.setTimeout(() => setCopiedSecret(false), 2500)
//     } catch {
//       // Clipboard access may be unavailable.
//     }
//   }

//   const handleCopySingleCode = async (codeItem: string, idx: number) => {
//     try {
//       await navigator.clipboard.writeText(codeItem)
//       setCopiedCodeIndex(idx)
//       window.setTimeout(() => setCopiedCodeIndex(null), 2500)
//     } catch {
//       // Clipboard access may be unavailable.
//     }
//   }

//   const handleCopyAllCodes = async () => {
//     if (!recoveryCodes.length) return

//     try {
//       const formatted = `DOSTH Admin MFA Recovery Codes
// Generated: ${new Date().toISOString()}

// ${recoveryCodes.map((c, i) => `${i + 1}. ${c}`).join('\n')}

// * Keep these codes secure. Each code can only be used once.`

//       await navigator.clipboard.writeText(formatted)
//       setCopiedAllCodes(true)
//       window.setTimeout(() => setCopiedAllCodes(false), 2500)
//     } catch {
//       // Clipboard access may be unavailable.
//     }
//   }

//   const handleDownloadCodes = () => {
//     if (!recoveryCodes.length) return

//     const formatted = `DOSTH Admin MFA Recovery Codes
// Generated: ${new Date().toISOString()}

// ${recoveryCodes.map((c, i) => `${i + 1}. ${c}`).join('\n')}

// * Keep these codes secure. Each code can only be used once.`

//     const blob = new Blob([formatted], { type: 'text/plain;charset=utf-8' })
//     const url = URL.createObjectURL(blob)
//     const link = document.createElement('a')

//     link.href = url
//     link.download = `dosth-admin-recovery-codes-${new Date().toISOString().slice(0, 10)}.txt`

//     document.body.appendChild(link)
//     link.click()
//     document.body.removeChild(link)
//     URL.revokeObjectURL(url)
//   }

//   if (isAdminAuthenticated) {
//     return <Navigate to="/" replace />
//   }

//   const headings: Record<LoginStep, string> = {
//     credentials: 'Welcome back',
//     enrollment: 'Set up your authenticator',
//     'recovery-codes': 'Save your recovery codes',
//     totp: 'Verify it’s you',
//     recovery: 'Use a recovery code',
//   }

//   const descriptions: Record<LoginStep, string> = {
//     credentials: 'Sign in to your Dosth administrator account.',
//     enrollment: 'Scan the QR code with your authenticator app, then enter the 6-digit code.',
//     'recovery-codes': 'These single-use codes are shown once. Save them somewhere secure.',
//     totp: 'Enter the current 6-digit code from your authenticator app.',
//     recovery: 'Enter one unused recovery code to finish signing in.',
//   }

//   const isRateLimited = retryAfterSeconds > 0

//   return (
//     <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-8 text-slate-900">
//       <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl shadow-black/30 md:grid-cols-2">
//         {/* Left branding section */}
//         <section className="relative hidden min-h-[646px] flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-700 via-blue-700 to-blue-600 p-10 text-white md:flex">
//           <div
//             aria-hidden="true"
//             className="absolute -right-24 -top-20 h-80 w-80 rounded-full border-[40px] border-white/10"
//           />

//           <div
//             aria-hidden="true"
//             className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-cyan-400/20 blur-2xl"
//           />

//           <div className="relative">
//             <img
//               alt="Dosth"
//               className="h-16 w-16 rounded-xl bg-white/10 object-contain p-1"
//               height={64}
//               src="/dosth-logo.png"
//               width={64}
//             />

//             <p className="mt-8 text-sm font-semibold uppercase tracking-[0.24em] text-blue-100">
//               MyDosth Admin
//             </p>

//             <h2 className="mt-4 max-w-sm text-4xl font-semibold leading-tight">
//               A clearer view of your operations.
//             </h2>
//           </div>

//           <div className="relative rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
//             <p className="text-sm leading-6 text-blue-50">
//               Manage bookings, helpers, and customers with enterprise-grade TOTP multi-factor
//               authentication.
//             </p>
//           </div>
//         </section>

//         {/* Right login section */}
//         <section className="flex min-h-[580px] flex-col justify-center px-6 py-10 sm:px-10 md:px-12 lg:px-14">
//           <div className="mb-8 md:hidden">
//             <img
//               alt="Dosth"
//               className="h-14 w-14 rounded-xl object-contain"
//               height={56}
//               src="/dosth-logo.png"
//               width={56}
//             />

//             <p className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">
//               Dosth Admin
//             </p>
//           </div>

//           <header className="mb-6">
//             <p className="flex items-center gap-1.5 text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">
//               <ShieldCheck className="h-4 w-4" />
//               Secure administrator access
//             </p>

//             <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
//               {headings[step]}
//             </h1>

//             <p className="mt-2 text-sm leading-6 text-slate-500">{descriptions[step]}</p>
//           </header>

//           {/* Recovery codes screen */}
//           {step === 'recovery-codes' ? (
//             <div className="space-y-5">
//               <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
//                 <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
//                 <div className="text-xs leading-5">
//                   <p className="font-semibold text-amber-950">
//                     Save these recovery codes immediately.
//                   </p>
//                   <p className="mt-0.5 text-amber-800">
//                     Each code can only be used once. If you lose access to your authenticator app,
//                     these codes are the only way to recover your account. They will never be shown
//                     again.
//                   </p>
//                 </div>
//               </div>

//               <ul
//                 aria-label="One-time recovery codes"
//                 className="grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3"
//               >
//                 {recoveryCodes.map((recovery, idx) => (
//                   <li
//                     key={recovery}
//                     className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-xs font-medium text-slate-800 shadow-sm"
//                   >
//                     <span>{recovery}</span>
//                     <button
//                       type="button"
//                       onClick={() => void handleCopySingleCode(recovery, idx)}
//                       title="Copy code"
//                       className="rounded p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
//                     >
//                       {copiedCodeIndex === idx ? (
//                         <Check className="h-3.5 w-3.5 text-green-600" />
//                       ) : (
//                         <Copy className="h-3.5 w-3.5" />
//                       )}
//                     </button>
//                   </li>
//                 ))}
//               </ul>

//               <div className="grid grid-cols-2 gap-2">
//                 <button
//                   type="button"
//                   onClick={() => void handleCopyAllCodes()}
//                   className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
//                 >
//                   {copiedAllCodes ? (
//                     <>
//                       <Check className="h-3.5 w-3.5 text-green-600" />
//                       <span>Copied all!</span>
//                     </>
//                   ) : (
//                     <>
//                       <Copy className="h-3.5 w-3.5 text-slate-500" />
//                       <span>Copy all codes</span>
//                     </>
//                   )}
//                 </button>

//                 <button
//                   type="button"
//                   onClick={handleDownloadCodes}
//                   className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
//                 >
//                   <Download className="h-3.5 w-3.5 text-slate-500" />
//                   <span>Download (.txt)</span>
//                 </button>
//               </div>

//               <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50/50 p-3 hover:bg-slate-50">
//                 <input
//                   type="checkbox"
//                   id="saved-codes-ack"
//                   checked={savedCodesAcknowledged}
//                   onChange={(event) => setSavedCodesAcknowledged(event.target.checked)}
//                   className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
//                 />
//                 <span className="select-none text-xs font-medium text-slate-700">
//                   I have securely saved or downloaded my 10 recovery codes and understand they
//                   cannot be viewed again.
//                 </span>
//               </label>

//               <button
//                 className={buttonClassName}
//                 onClick={restartLogin}
//                 type="button"
//                 disabled={!savedCodesAcknowledged}
//               >
//                 Continue to sign in
//               </button>
//             </div>
//           ) : (
//             <form
//               className="space-y-4"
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
//               {/* Username and password */}
//               {step === 'credentials' && (
//                 <>
//                   <label className="block text-sm font-medium text-slate-700" htmlFor="username">
//                     Admin username
//                     <input
//                       autoComplete="username"
//                       autoFocus
//                       className={fieldClassName}
//                       disabled={isSubmitting || isRateLimited}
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
//                         disabled={isSubmitting || isRateLimited}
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
//                         disabled={isSubmitting || isRateLimited}
//                         onClick={() => setShowPassword((visible) => !visible)}
//                         type="button"
//                       >
//                         {showPassword ? 'Hide' : 'Show'}
//                       </button>
//                     </span>
//                   </label>
//                 </>
//               )}

//               {/* Authenticator enrollment */}
//               {step === 'enrollment' && enrollment && (
//                 <div className="space-y-4">
//                   <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-4">
//                     <div className="rounded-xl border border-slate-100 bg-white p-3 shadow-sm">
//                       <QRCodeSVG
//                         value={enrollment.otpAuthUri}
//                         size={168}
//                         level="M"
//                         includeMargin={false}
//                       />
//                     </div>
//                     <p className="mt-2 text-center text-xs font-medium text-slate-600">
//                       Scan with Google Authenticator, Microsoft Authenticator, or 1Password
//                     </p>
//                   </div>

//                   <div className="space-y-1 rounded-xl border border-blue-100 bg-blue-50/70 p-3">
//                     <div className="flex items-center justify-between">
//                       <p className="text-xs font-semibold uppercase tracking-wide text-blue-900">
//                         Manual Setup Key
//                       </p>
//                       <button
//                         type="button"
//                         onClick={() => void handleCopySecret()}
//                         className="flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-900"
//                       >
//                         {copiedSecret ? (
//                           <>
//                             <Check className="h-3 w-3 text-green-600" />
//                             <span>Copied</span>
//                           </>
//                         ) : (
//                           <>
//                             <Copy className="h-3 w-3" />
//                             <span>Copy key</span>
//                           </>
//                         )}
//                       </button>
//                     </div>

//                     <code className="block break-all rounded-lg border border-blue-100 bg-white px-2.5 py-1.5 font-mono text-xs text-slate-900">
//                       {enrollment.secret}
//                     </code>
//                   </div>

//                   <label
//                     className="block text-sm font-medium text-slate-700"
//                     htmlFor="enrollment-code"
//                   >
//                     Enter 6-digit Authenticator Code
//                     <input
//                       autoComplete="one-time-code"
//                       autoFocus
//                       className={fieldClassName}
//                       disabled={isSubmitting || isRateLimited}
//                       id="enrollment-code"
//                       inputMode="numeric"
//                       maxLength={6}
//                       onChange={(event) => setCode(event.target.value.replace(/\D/g, ''))}
//                       placeholder="000000"
//                       required
//                       value={code}
//                     />
//                   </label>
//                 </div>
//               )}

//               {/* TOTP verification */}
//               {step === 'totp' && (
//                 <label className="block text-sm font-medium text-slate-700" htmlFor="totp-code">
//                   Authenticator code
//                   <input
//                     autoComplete="one-time-code"
//                     autoFocus
//                     className={fieldClassName}
//                     disabled={isSubmitting || isRateLimited}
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

//               {/* Recovery code verification */}
//               {step === 'recovery' && (
//                 <label className="block text-sm font-medium text-slate-700" htmlFor="recovery-code">
//                   Recovery code
//                   <input
//                     autoComplete="one-time-code"
//                     autoFocus
//                     className={fieldClassName}
//                     disabled={isSubmitting || isRateLimited}
//                     id="recovery-code"
//                     onChange={(event) => setRecoveryCode(event.target.value)}
//                     placeholder="Enter an unused recovery code"
//                     required
//                     value={recoveryCode}
//                   />
//                 </label>
//               )}

//               {/* Switch verification method */}
//               {step === 'totp' && (
//                 <button
//                   className="text-sm font-medium text-blue-700 hover:text-blue-800"
//                   disabled={isSubmitting || isRateLimited}
//                   onClick={() => switchVerificationMethod('recovery')}
//                   type="button"
//                 >
//                   Use a recovery code instead
//                 </button>
//               )}

//               {step === 'recovery' && (
//                 <button
//                   className="text-sm font-medium text-blue-700 hover:text-blue-800"
//                   disabled={isSubmitting || isRateLimited}
//                   onClick={() => switchVerificationMethod('totp')}
//                   type="button"
//                 >
//                   Use authenticator code instead
//                 </button>
//               )}

//               {/* Error message and rate-limit countdown */}
//               {errorMessage && (
//                 <div
//                   aria-live="polite"
//                   className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800"
//                   role="alert"
//                 >
//                   <p>{errorMessage}</p>
//                   {isRateLimited && (
//                     <p className="mt-1 font-semibold">{getCountdownText(retryAfterSeconds)}</p>
//                   )}
//                 </div>
//               )}

//               {/* Submit button */}
//               <button
//                 className={buttonClassName}
//                 disabled={isSubmitting || isRateLimited}
//                 type="submit"
//               >
//                 {isSubmitting
//                   ? 'Please wait…'
//                   : isRateLimited
//                     ? `Please wait (${Math.ceil(retryAfterSeconds / 60)} min)`
//                     : step === 'credentials'
//                       ? 'Continue to authenticator'
//                       : step === 'enrollment'
//                         ? 'Verify authenticator'
//                         : step === 'totp'
//                           ? 'Verify and sign in'
//                           : 'Verify recovery code'}
//               </button>

//               {/* Back to credentials */}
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

// import { useEffect, useState, type FormEvent } from 'react'
// import axios from 'axios'
// import { Navigate, useLocation, useNavigate } from 'react-router-dom'
// import { QRCodeSVG } from 'qrcode.react'
// import {
//   Copy,
//   Check,
//   Download,
//   AlertTriangle,
//   ShieldCheck,
//   Users,
//   CalendarDays,
//   ChartNoAxesColumnIncreasing,
//   LockKeyhole,
//   UserRound,
//   Sparkles,
//   Eye,
//   EyeOff,
//   ArrowRightToLine,
//   Moon,
//   Sun,
// } from 'lucide-react'

// import axiosClient from '../../api/axiosClient'
// import { ENDPOINTS } from '../../api/endpoints'
// import { useAuthContext } from '../../context/useAuthContext'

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

// type LoginStep =
//   | 'credentials'
//   | 'enrollment'
//   | 'recovery-codes'
//   | 'totp'
//   | 'recovery'

// function isRecord(value: unknown): value is Record<string, unknown> {
//   return typeof value === 'object' && value !== null
// }

// function isLoginChallenge(value: unknown): value is AdminLoginChallenge {
//   return (
//     isRecord(value) &&
//     typeof value.challenge === 'string' &&
//     value.challenge.trim() !== '' &&
//     (value.nextStep === 'TOTP_ENROLLMENT' ||
//       value.nextStep === 'TOTP_VERIFICATION')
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

// function isEnrollmentVerified(
//   value: unknown,
// ): value is AdminTotpEnrollmentVerifyResponse {
//   return (
//     isRecord(value) &&
//     typeof value.message === 'string' &&
//     Array.isArray(value.recoveryCodes) &&
//     value.recoveryCodes.length === 10 &&
//     value.recoveryCodes.every(
//       (item) => typeof item === 'string' && item.trim() !== '',
//     )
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

// function getRedirectPath(state: unknown): string {
//   if (!isRecord(state) || !isRecord(state.from)) return '/'

//   const { pathname, search, hash } = state.from

//   if (
//     typeof pathname !== 'string' ||
//     !pathname.startsWith('/') ||
//     pathname.startsWith('//')
//   ) {
//     return '/'
//   }

//   return (
//     pathname +
//     (typeof search === 'string' ? search : '') +
//     (typeof hash === 'string' ? hash : '')
//   )
// }

// function getRetryAfterSeconds(error: unknown): number {
//   if (!axios.isAxiosError(error) || error.response?.status !== 429) {
//     return 0
//   }

//   const headers = error.response.headers

//   const retryAfter =
//     typeof headers.get === 'function'
//       ? headers.get('Retry-After')
//       : (headers['retry-after'] ?? headers['Retry-After'])

//   const seconds = Number(retryAfter)

//   return Number.isFinite(seconds) && seconds > 0
//     ? Math.ceil(seconds)
//     : 0
// }

// function getResponseMessage(error: unknown): string | undefined {
//   if (!axios.isAxiosError(error)) return undefined

//   const data: unknown = error.response?.data

//   if (typeof data === 'string') {
//     return data.trim() || undefined
//   }

//   if (isRecord(data)) {
//     const message = data.message ?? data.error ?? data.detail

//     return typeof message === 'string' && message.trim()
//       ? message.trim()
//       : undefined
//   }

//   return undefined
// }

// function getErrorMessage(
//   error: unknown,
//   fallback: string,
//   verificationError = false,
// ): string {
//   if (!axios.isAxiosError(error)) {
//     return error instanceof Error ? error.message : fallback
//   }

//   if (!error.response) {
//     return 'Cannot reach the API server. Check that the backend is running and VITE_API_BASE_URL is correct.'
//   }

//   const status = error.response.status

//   if (status === 429) {
//     return (
//       getResponseMessage(error) ||
//       (verificationError
//         ? 'Too many verification attempts. Try again later.'
//         : 'Too many login attempts. Try again later.')
//     )
//   }

//   if (status === 503) {
//     return 'Service temporarily unavailable. Please try again later.'
//   }

//   if (status === 401 && verificationError) {
//     return 'Invalid code. Please check your code and try again.'
//   }

//   const responseMessage = getResponseMessage(error)

//   if (responseMessage) return responseMessage

//   if (status === 401) {
//     return 'Those details could not be verified. Check your information and try again.'
//   }

//   if (status === 403) {
//     return 'This account is not authorized for admin sign-in. Ask your backend administrator to enable the account and assign the ADMIN role.'
//   }

//   if (status === 404) {
//     return 'The admin sign-in endpoint was not found. Check VITE_API_BASE_URL.'
//   }

//   if (status >= 500) {
//     return 'The server encountered an error. Please try again later.'
//   }

//   return fallback
// }

// function getCountdownText(seconds: number): string {
//   return `Try again in ${Math.ceil(seconds / 60)} min.`
// }

// /* Compact form controls */
// const inputClass =
//   'mt-1.5 block h-12 w-full rounded-lg border border-[#DED8F0] bg-[#F7F5FC] px-4 text-sm font-medium text-[#25204D] outline-none transition placeholder:text-[#9891B2] hover:border-[#B9A9E8] focus:border-[#6740B8] focus:bg-white focus:ring-4 focus:ring-[#6740B8]/10 disabled:cursor-not-allowed disabled:bg-slate-100'

// const buttonClass =
//   'flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-lg border border-[#E9B94E] bg-gradient-to-r from-[#40208E] via-[#5424AA] to-[#7130C2] px-4 py-2.5 text-sm font-bold text-white shadow-[0_6px_16px_rgba(74,37,151,0.18)] transition-all duration-200 hover:shadow-[0_9px_20px_rgba(74,37,151,0.25)] focus:outline-none focus:ring-4 focus:ring-[#6740B8]/20 disabled:cursor-not-allowed disabled:opacity-60'

// export default function Login() {
//   const navigate = useNavigate()
//   const location = useLocation()

//   const { isAdminAuthenticated, setAdminSession } = useAuthContext()

//   const [step, setStep] = useState<LoginStep>('credentials')
//   const [username, setUsername] = useState('')
//   const [password, setPassword] = useState('')
//   const [challenge, setChallenge] = useState('')
//   const [enrollment, setEnrollment] =
//     useState<AdminTotpEnrollment | null>(null)

//   const [recoveryCodes, setRecoveryCodes] = useState<string[]>([])
//   const [code, setCode] = useState('')
//   const [recoveryCode, setRecoveryCode] = useState('')

//   const [showPassword, setShowPassword] = useState(false)
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [errorMessage, setErrorMessage] = useState('')
//   const [retryAfterSeconds, setRetryAfterSeconds] = useState(0)

//   const [copiedSecret, setCopiedSecret] = useState(false)
//   const [copiedAllCodes, setCopiedAllCodes] = useState(false)
//   const [copiedCodeIndex, setCopiedCodeIndex] =
//     useState<number | null>(null)

//   const [savedCodesAcknowledged, setSavedCodesAcknowledged] =
//     useState(false)

//   const [darkMode, setDarkMode] = useState(false)

//   useEffect(() => {
//     if (retryAfterSeconds <= 0) return

//     const timer = window.setInterval(() => {
//       setRetryAfterSeconds((current) => Math.max(0, current - 1))
//     }, 1000)

//     return () => window.clearInterval(timer)
//   }, [retryAfterSeconds])

//   function handleRequestError(
//     error: unknown,
//     fallback: string,
//     verificationError = false,
//   ) {
//     const retrySeconds = getRetryAfterSeconds(error)

//     if (retrySeconds > 0) {
//       setRetryAfterSeconds(retrySeconds)
//     }

//     setErrorMessage(
//       getErrorMessage(error, fallback, verificationError),
//     )
//   }

//   async function submitCredentials(
//     event: FormEvent<HTMLFormElement>,
//   ) {
//     event.preventDefault()
//     setErrorMessage('')

//     if (retryAfterSeconds > 0) return

//     if (!username.trim() || !password) {
//       setErrorMessage('Enter your admin username and password.')
//       return
//     }

//     setIsSubmitting(true)

//     try {
//       const request: AdminLoginRequest = {
//         username: username.trim(),
//         password,
//       }

//       const { data } = await axiosClient.post<unknown>(
//         ENDPOINTS.auth.adminLogin,
//         request,
//       )

//       if (!isLoginChallenge(data)) {
//         setErrorMessage(
//           'The server returned an invalid sign-in response. Please try again.',
//         )
//         return
//       }

//       setChallenge(data.challenge)

//       if (data.nextStep === 'TOTP_ENROLLMENT') {
//         const enrollmentRequest: AdminTotpEnrollmentRequest = {
//           challenge: data.challenge,
//         }

//         const response = await axiosClient.post<unknown>(
//           ENDPOINTS.auth.enrollAdminTotp,
//           enrollmentRequest,
//         )

//         if (!isTotpEnrollment(response.data)) {
//           setErrorMessage(
//             'The server returned invalid authenticator setup details.',
//           )
//           return
//         }

//         setEnrollment(response.data)
//         setStep('enrollment')
//       } else {
//         setEnrollment(null)
//         setStep('totp')
//       }

//       setPassword('')
//       setCode('')
//     } catch (error) {
//       handleRequestError(
//         error,
//         'Could not sign in. Please try again.',
//       )
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   async function verifyEnrollment(
//     event: FormEvent<HTMLFormElement>,
//   ) {
//     event.preventDefault()
//     setErrorMessage('')

//     if (retryAfterSeconds > 0) return

//     if (!enrollment) {
//       setErrorMessage(
//         'Authenticator setup details are missing. Start again.',
//       )
//       return
//     }

//     if (!/^\d{6}$/.test(code)) {
//       setErrorMessage(
//         'Enter the 6-digit code from your authenticator app.',
//       )
//       return
//     }

//     setIsSubmitting(true)

//     try {
//       const request: AdminTotpEnrollmentVerifyRequest = {
//         challenge,
//         code,
//       }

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
//       setSavedCodesAcknowledged(false)
//       setStep('recovery-codes')
//     } catch (error) {
//       handleRequestError(
//         error,
//         'Authenticator setup could not be verified.',
//         true,
//       )
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   async function completeSignIn(
//     request: AdminTotpVerifyRequest | AdminRecoveryVerifyRequest,
//     endpoint: string,
//   ) {
//     setErrorMessage('')

//     if (retryAfterSeconds > 0) return

//     setIsSubmitting(true)

//     try {
//       const { data } = await axiosClient.post<unknown>(
//         endpoint,
//         request,
//       )

//       if (!isTokenResponse(data)) {
//         setErrorMessage(
//           'The server returned an invalid sign-in response. Please try again.',
//         )
//         return
//       }

//       setAdminSession(data.accessToken, data.refreshToken)

//       navigate(getRedirectPath(location.state), {
//         replace: true,
//       })
//     } catch (error) {
//       handleRequestError(
//         error,
//         'Could not verify your sign-in. Please try again.',
//         true,
//       )
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   async function verifyTotp(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault()
//     setErrorMessage('')

//     if (retryAfterSeconds > 0) return

//     if (!/^\d{6}$/.test(code)) {
//       setErrorMessage(
//         'Enter the 6-digit code from your authenticator app.',
//       )
//       return
//     }

//     const request: AdminTotpVerifyRequest = {
//       challenge,
//       code,
//     }

//     await completeSignIn(
//       request,
//       ENDPOINTS.auth.verifyAdminTotp,
//     )
//   }

//   async function verifyRecoveryCode(
//     event: FormEvent<HTMLFormElement>,
//   ) {
//     event.preventDefault()
//     setErrorMessage('')

//     if (retryAfterSeconds > 0) return

//     if (!recoveryCode.trim()) {
//       setErrorMessage('Enter one of your unused recovery codes.')
//       return
//     }

//     const request: AdminRecoveryVerifyRequest = {
//       challenge,
//       recoveryCode: recoveryCode.trim(),
//     }

//     await completeSignIn(
//       request,
//       ENDPOINTS.auth.verifyAdminRecovery,
//     )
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
//     setCopiedSecret(false)
//     setCopiedAllCodes(false)
//     setCopiedCodeIndex(null)
//     setSavedCodesAcknowledged(false)
//   }

//   function switchVerificationMethod(
//     nextStep: 'totp' | 'recovery',
//   ) {
//     setStep(nextStep)
//     setCode('')
//     setRecoveryCode('')
//     setErrorMessage('')
//   }

//   async function handleCopySecret() {
//     if (!enrollment?.secret) return

//     try {
//       await navigator.clipboard.writeText(enrollment.secret)
//       setCopiedSecret(true)
//       window.setTimeout(() => setCopiedSecret(false), 2500)
//     } catch {
//       // Clipboard access may be unavailable.
//     }
//   }

//   async function handleCopySingleCode(
//     codeItem: string,
//     idx: number,
//   ) {
//     try {
//       await navigator.clipboard.writeText(codeItem)
//       setCopiedCodeIndex(idx)
//       window.setTimeout(() => setCopiedCodeIndex(null), 2500)
//     } catch {
//       // Clipboard access may be unavailable.
//     }
//   }

//   async function handleCopyAllCodes() {
//     if (!recoveryCodes.length) return

//     try {
//       const formatted = `DOSTH Admin MFA Recovery Codes
// Generated: ${new Date().toISOString()}

// ${recoveryCodes.map((item, index) => `${index + 1}. ${item}`).join('\n')}

// * Keep these codes secure. Each code can only be used once.`

//       await navigator.clipboard.writeText(formatted)
//       setCopiedAllCodes(true)
//       window.setTimeout(() => setCopiedAllCodes(false), 2500)
//     } catch {
//       // Clipboard access may be unavailable.
//     }
//   }

//   function handleDownloadCodes() {
//     if (!recoveryCodes.length) return

//     const formatted = `DOSTH Admin MFA Recovery Codes
// Generated: ${new Date().toISOString()}

// ${recoveryCodes.map((item, index) => `${index + 1}. ${item}`).join('\n')}

// * Keep these codes secure. Each code can only be used once.`

//     const blob = new Blob([formatted], {
//       type: 'text/plain;charset=utf-8',
//     })

//     const url = URL.createObjectURL(blob)
//     const link = document.createElement('a')

//     link.href = url
//     link.download = `dosth-admin-recovery-codes-${new Date().toISOString().slice(0, 10)}.txt`

//     document.body.appendChild(link)
//     link.click()
//     document.body.removeChild(link)
//     URL.revokeObjectURL(url)
//   }

//   if (isAdminAuthenticated) {
//     return <Navigate to="/" replace />
//   }

//   const headings: Record<LoginStep, string> = {
//     credentials: 'Welcome Back',
//     enrollment: 'Set Up Your Authenticator',
//     'recovery-codes': 'Save Your Recovery Codes',
//     totp: 'Verify It’s You',
//     recovery: 'Use a Recovery Code',
//   }

//   const descriptions: Record<LoginStep, string> = {
//     credentials:
//       'Sign in to your MyDosth administrator account.',
//     enrollment:
//       'Scan the QR code with your authenticator app, then enter the 6-digit code.',
//     'recovery-codes':
//       'These single-use codes are shown once. Save them somewhere secure.',
//     totp:
//       'Enter the current 6-digit code from your authenticator app.',
//     recovery:
//       'Enter one unused recovery code to finish signing in.',
//   }

//   const isRateLimited = retryAfterSeconds > 0

//   return (
//     <main
//       className={`relative flex min-h-screen w-full items-center justify-center overflow-x-hidden px-3 py-4 font-sans transition-colors duration-300 sm:px-5 ${
//         darkMode ? 'bg-[#151322]' : 'bg-[#F5F2FC]'
//       }`}
//     >
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute -left-48 -top-52 h-[540px] w-[540px] rounded-full bg-[#5125A3]/10 blur-3xl"
//       />

//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute -bottom-52 -right-48 h-[600px] w-[600px] rounded-full bg-[#F5C34B]/10 blur-3xl"
//       />

//       {/* Compact main container */}
//       <div
//         className="
//           relative z-10 grid
//           min-h-[620px] w-full
//           max-w-[1240px]
//           overflow-hidden rounded-2xl
//           bg-white
//           shadow-[0_20px_65px_rgba(48,30,103,0.12)]
//           lg:min-h-[min(760px,calc(100vh-32px))]
//           lg:grid-cols-[0.95fr_1.05fr]
//           lg:border lg:border-white
//           xl:grid-cols-[1fr_1fr]
//         "
//       >
//         {/* LEFT HERO PANEL */}
//         <section
//           className="
//             relative isolate flex min-h-[500px]
//             flex-col overflow-hidden
//             bg-[#F6F3FF]
//             px-6 pb-6 pt-6
//             sm:px-9 sm:pt-8
//             lg:min-h-full
//             lg:px-9 lg:pb-7 lg:pt-7
//             xl:px-11
//           "
//         >
//           <div
//             aria-hidden="true"
//             className="
//               pointer-events-none absolute
//               -left-36 -top-48 -z-10
//               h-[420px] w-[420px]
//               rounded-full
//               bg-gradient-to-br
//               from-[#321078] via-[#5123A5] to-[#713BC1]
//             "
//           />

//           <div
//             aria-hidden="true"
//             className="
//               pointer-events-none absolute
//               -left-24 -top-28 -z-10
//               h-[440px] w-[440px]
//               rounded-full border-[32px]
//               border-[#BBA6EE]/30
//             "
//           />

//           <div
//             aria-hidden="true"
//             className="
//               pointer-events-none absolute
//               -bottom-64 -right-48 -z-10
//               h-[520px] w-[520px]
//               rounded-full bg-[#F5C44E]
//             "
//           />

//           <div
//             aria-hidden="true"
//             className="
//               pointer-events-none absolute
//               -bottom-64 -left-32 -z-10
//               h-[300px] w-[550px]
//               rotate-[-12deg]
//               rounded-[50%] bg-[#48208F]
//             "
//           />

//           <div
//             aria-hidden="true"
//             className="
//               pointer-events-none absolute right-7 top-7
//               z-0 grid grid-cols-5 gap-2.5 opacity-60
//             "
//           >
//             {Array.from({ length: 25 }).map((_, index) => (
//               <span
//                 key={index}
//                 className="h-1.5 w-1.5 rounded-full bg-[#8D73CA]"
//               />
//             ))}
//           </div>

//           {/* Smaller logo */}
//           <div
//             className="
//               relative z-40 flex h-[62px]
//               w-fit shrink-0 items-center gap-2.5
//             "
//           >
//             <img
//               src="/Dosth-logo-square.svg"
//               alt="MyDosth logo"
//               width={60}
//               height={60}
//               draggable={false}
//               className="
//                 relative z-40
//                 h-[56px] w-[56px]
//                 shrink-0 object-contain
//                 sm:h-[60px] sm:w-[60px]
//               "
//             />

//             <span
//               className="
//                 relative z-40 whitespace-nowrap
//                 text-[27px] font-extrabold
//                 tracking-tight text-[#321477]
//                 sm:text-[30px]
//               "
//             >
//               My<span className="text-[#E5A51D]">Dosth</span>
//             </span>
//           </div>

//           {/* Compact welcome content */}
//           <div
//             className="
//               relative z-20 mt-8
//               max-w-[390px]
//               sm:mt-10
//               lg:mt-8
//             "
//           >
//             <p
//               className="
//                 mb-3 flex items-center gap-2
//                 text-[10px] font-bold uppercase
//                 tracking-[0.2em] text-[#7553AF]
//                 sm:text-[11px]
//               "
//             >
//               <Sparkles className="h-3.5 w-3.5 text-[#D9A62C]" />
//               Administrator Workspace
//             </p>

//             <h2
//               className="
//                 text-[32px] font-extrabold
//                 leading-[1.12] tracking-tight
//                 text-[#21134F]
//                 sm:text-[38px]
//                 xl:text-[42px]
//               "
//             >
//               Welcome to
//               <br />
//               <span className="text-[#5427A3]">MyDosth</span>{' '}
//               <span className="text-[#E5A51D]">Admin</span>
//             </h2>

//             <p
//               className="
//                 mt-3 max-w-[350px]
//                 text-[13px] font-medium
//                 leading-6 text-[#554D72]
//                 sm:text-sm
//               "
//             >
//               Manage your platform with ease,
//               <br className="hidden sm:block" />
//               security and confidence.
//             </p>
//           </div>

//           {/* Smaller feature cards */}
//           <div
//             className="
//               relative z-30 mt-6
//               flex max-w-[330px]
//               flex-col gap-2.5
//               sm:mt-7
//             "
//           >
//             <div
//               className="
//                 flex min-h-[54px] items-center
//                 gap-3 rounded-xl
//                 border border-[#E5DDF6]
//                 bg-white/95 px-3.5 py-2
//                 shadow-[0_4px_14px_rgba(62,39,125,0.05)]
//               "
//             >
//               <span
//                 className="
//                   grid h-9 w-9 shrink-0
//                   place-items-center rounded-full
//                   bg-[#EDE5FF] text-[#5126A1]
//                 "
//               >
//                 <Users className="h-5 w-5" />
//               </span>

//               <span className="text-xs font-bold leading-5 text-[#2F245F]">
//                 Manage Customers
//                 <br />
//                 &amp; Helpers
//               </span>
//             </div>

//             <div
//               className="
//                 flex min-h-[54px] items-center
//                 gap-3 rounded-xl
//                 border border-[#E5DDF6]
//                 bg-white/95 px-3.5 py-2
//                 shadow-[0_4px_14px_rgba(62,39,125,0.05)]
//               "
//             >
//               <span
//                 className="
//                   grid h-9 w-9 shrink-0
//                   place-items-center rounded-full
//                   bg-[#EDE5FF] text-[#5126A1]
//                 "
//               >
//                 <CalendarDays className="h-5 w-5" />
//               </span>

//               <span className="text-xs font-bold leading-5 text-[#2F245F]">
//                 Track Bookings &amp; Activity
//               </span>
//             </div>

//             <div
//               className="
//                 flex min-h-[54px] items-center
//                 gap-3 rounded-xl
//                 border border-[#E5DDF6]
//                 bg-white/95 px-3.5 py-2
//                 shadow-[0_4px_14px_rgba(62,39,125,0.05)]
//               "
//             >
//               <span
//                 className="
//                   grid h-9 w-9 shrink-0
//                   place-items-center rounded-full
//                   bg-[#EDE5FF] text-[#5126A1]
//                 "
//               >
//                 <ChartNoAxesColumnIncreasing className="h-5 w-5" />
//               </span>

//               <span className="text-xs font-bold leading-5 text-[#2F245F]">
//                 Get Real-Time Insights
//               </span>
//             </div>
//           </div>

//           {/* Hero illustration */}
//           <div
//             aria-hidden="true"
//             className="
//               pointer-events-none absolute
//               bottom-[68px] right-0 z-10
//               hidden h-[39%] w-[46%]
//               overflow-hidden
//               sm:block
//               lg:bottom-[70px]
//               lg:h-[40%]
//               lg:w-[47%]
//               xl:h-[44%]
//             "
//           >
//             <img
//               src="/images/mydosth-admin-hero.png"
//               alt=""
//               draggable={false}
//               className="
//                 absolute bottom-0 right-0
//                 h-full w-full max-w-none
//                 select-none object-contain
//                 object-right-bottom
//               "
//             />
//           </div>

//           {/* Security footer */}
//           <div
//             className="
//               relative z-30 mt-auto
//               flex min-h-[60px] items-center
//               gap-3 rounded-xl
//               border border-[#E7C66F]/40
//               bg-[#3E207D] px-3.5 py-2.5
//               text-white shadow-lg
//               sm:mt-6 sm:max-w-[330px]
//             "
//           >
//             <span
//               className="
//                 grid h-9 w-9 shrink-0
//                 place-items-center rounded-full
//                 bg-[#F8C94D] text-[#382078]
//               "
//             >
//               <ShieldCheck className="h-5 w-5" />
//             </span>

//             <div>
//               <p className="text-xs font-bold text-white">
//                 Secure Access
//               </p>

//               <p className="mt-0.5 text-[11px] text-[#E8DDFB]">
//                 Authorized administrators only
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* RIGHT LOGIN PANEL */}
//         <section
//           className={`
//             relative flex min-h-[580px]
//             flex-col items-center justify-center
//             px-5 py-12
//             transition-colors duration-300
//             sm:px-9
//             lg:min-h-full
//             lg:px-9
//             xl:px-12
//             ${darkMode ? 'bg-[#211D32]' : 'bg-white'}
//           `}
//         >
//           {/* Theme switch */}
//           <div className="absolute right-5 top-5 z-20 sm:right-7 sm:top-6">
//             <div
//               className={`
//                 flex items-center gap-1 rounded-full
//                 border p-1
//                 ${
//                   darkMode
//                     ? 'border-[#4A405E] bg-[#302A43]'
//                     : 'border-[#EAE5F4] bg-[#F5F2FC]'
//                 }
//               `}
//             >
//               <button
//                 type="button"
//                 aria-label="Light mode"
//                 onClick={() => setDarkMode(false)}
//                 className={`
//                   grid h-8 w-8 place-items-center
//                   rounded-full transition
//                   ${
//                     !darkMode
//                       ? 'bg-[#F9D66C] text-[#805313] shadow-sm'
//                       : 'text-[#B9AED0] hover:bg-white/10'
//                   }
//                 `}
//               >
//                 <Sun className="h-4 w-4" />
//               </button>

//               <button
//                 type="button"
//                 aria-label="Dark mode"
//                 onClick={() => setDarkMode(true)}
//                 className={`
//                   grid h-8 w-8 place-items-center
//                   rounded-full transition
//                   ${
//                     darkMode
//                       ? 'bg-[#4A3C69] text-white shadow-sm'
//                       : 'text-[#33265D] hover:bg-white'
//                   }
//                 `}
//               >
//                 <Moon className="h-4 w-4" />
//               </button>
//             </div>
//           </div>

//           {/* Reduced form width */}
//           <div className="w-full max-w-[460px]">
//             <div className="mb-5 flex items-center justify-center gap-2.5">
//               <span
//                 className={`h-px flex-1 ${
//                   darkMode ? 'bg-[#494057]' : 'bg-[#EAE5F3]'
//                 }`}
//               />

//               <span
//                 className={`
//                   flex shrink-0 items-center gap-1.5
//                   rounded-full px-3.5 py-2
//                   text-[9px] font-extrabold
//                   uppercase tracking-[0.13em]
//                   sm:text-[10px]
//                   ${
//                     darkMode
//                       ? 'bg-[#342A4A] text-[#C4A6F4]'
//                       : 'bg-[#F3EFFB] text-[#54249B]'
//                   }
//                 `}
//               >
//                 <ShieldCheck className="h-3.5 w-3.5" />
//                 Secure Administrator Access
//               </span>

//               <span
//                 className={`h-px flex-1 ${
//                   darkMode ? 'bg-[#494057]' : 'bg-[#EAE5F3]'
//                 }`}
//               />
//             </div>

//             {/* Smaller lock icon */}
//             <div className="mb-5 flex justify-center">
//               <div
//                 className={`
//                   grid h-[68px] w-[68px]
//                   place-items-center rounded-full
//                   border-[5px] shadow-sm
//                   ${
//                     darkMode
//                       ? 'border-[#393149] bg-[#34294D] text-[#C6A9FA]'
//                       : 'border-[#F5F1FC] bg-[#EAE2FA] text-[#49218F]'
//                   }
//                 `}
//               >
//                 <LockKeyhole
//                   className="h-7 w-7"
//                   strokeWidth={2.5}
//                 />
//               </div>
//             </div>

//             <header className="mb-6 text-center">
//               <h1
//                 className={`
//                   text-[27px] font-extrabold
//                   tracking-tight sm:text-[32px]
//                   ${
//                     darkMode
//                       ? 'text-white'
//                       : 'text-[#21164E]'
//                   }
//                 `}
//               >
//                 {headings[step]}
//               </h1>

//               <p
//                 className={`
//                   mt-2 text-[13px] leading-6 sm:text-sm
//                   ${
//                     darkMode
//                       ? 'text-[#B8AEC9]'
//                       : 'text-[#79738C]'
//                   }
//                 `}
//               >
//                 {descriptions[step]}
//               </p>
//             </header>

//             {/* Recovery codes */}
//             {step === 'recovery-codes' ? (
//               <div className="space-y-4">
//                 <div className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-amber-900">
//                   <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />

//                   <div className="text-[11px] leading-5">
//                     <p className="font-semibold text-amber-950">
//                       Save these recovery codes immediately.
//                     </p>

//                     <p className="mt-1 text-amber-800">
//                       Each code can only be used once. Store them securely.
//                       They will never be shown again.
//                     </p>
//                   </div>
//                 </div>

//                 <ul
//                   aria-label="One-time recovery codes"
//                   className="
//                     grid grid-cols-2 gap-2
//                     rounded-lg border border-[#E5DDF3]
//                     bg-[#F7F4FC] p-2.5
//                   "
//                 >
//                   {recoveryCodes.map((recovery, index) => (
//                     <li
//                       key={recovery}
//                       className="
//                         flex items-center justify-between
//                         rounded-md border border-[#E5DDF3]
//                         bg-white px-2 py-1.5
//                         font-mono text-[11px] font-medium text-[#302452]
//                       "
//                     >
//                       <span>{recovery}</span>

//                       <button
//                         type="button"
//                         onClick={() =>
//                           void handleCopySingleCode(recovery, index)
//                         }
//                         title="Copy code"
//                         className="rounded p-1 text-slate-400 transition hover:bg-slate-100 hover:text-[#54249B]"
//                       >
//                         {copiedCodeIndex === index ? (
//                           <Check className="h-3.5 w-3.5 text-green-600" />
//                         ) : (
//                           <Copy className="h-3.5 w-3.5" />
//                         )}
//                       </button>
//                     </li>
//                   ))}
//                 </ul>

//                 <div className="grid grid-cols-2 gap-2.5">
//                   <button
//                     type="button"
//                     onClick={() => void handleCopyAllCodes()}
//                     className="
//                       flex items-center justify-center gap-2
//                       rounded-lg border border-[#DDD2EF]
//                       bg-white px-2 py-2.5
//                       text-[11px] font-semibold text-[#45366E]
//                       transition hover:bg-[#F7F3FC]
//                     "
//                   >
//                     {copiedAllCodes ? (
//                       <>
//                         <Check className="h-3.5 w-3.5 text-green-600" />
//                         Copied all!
//                       </>
//                     ) : (
//                       <>
//                         <Copy className="h-3.5 w-3.5" />
//                         Copy all codes
//                       </>
//                     )}
//                   </button>

//                   <button
//                     type="button"
//                     onClick={handleDownloadCodes}
//                     className="
//                       flex items-center justify-center gap-2
//                       rounded-lg border border-[#DDD2EF]
//                       bg-white px-2 py-2.5
//                       text-[11px] font-semibold text-[#45366E]
//                       transition hover:bg-[#F7F3FC]
//                     "
//                   >
//                     <Download className="h-3.5 w-3.5" />
//                     Download codes
//                   </button>
//                 </div>

//                 <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-[#E5DDF3] bg-[#F8F5FD] p-3 transition hover:bg-[#F0EAFB]">
//                   <input
//                     type="checkbox"
//                     checked={savedCodesAcknowledged}
//                     onChange={(event) =>
//                       setSavedCodesAcknowledged(event.target.checked)
//                     }
//                     className="mt-0.5 h-4 w-4 rounded border-[#C8B9E6] text-[#54249B] focus:ring-[#54249B]"
//                   />

//                   <span className="text-[11px] font-medium leading-5 text-[#51476C]">
//                     I have securely saved or downloaded my 10 recovery
//                     codes and understand they cannot be viewed again.
//                   </span>
//                 </label>

//                 <button
//                   className={buttonClass}
//                   onClick={restartLogin}
//                   type="button"
//                   disabled={!savedCodesAcknowledged}
//                 >
//                   Continue to sign in
//                   <ArrowRightToLine className="h-4 w-4" />
//                 </button>
//               </div>
//             ) : (
//               <form
//                 className="space-y-4"
//                 noValidate
//                 onSubmit={
//                   step === 'credentials'
//                     ? submitCredentials
//                     : step === 'enrollment'
//                       ? verifyEnrollment
//                       : step === 'totp'
//                         ? verifyTotp
//                         : verifyRecoveryCode
//                 }
//               >
//                 {/* Username and password */}
//                 {step === 'credentials' && (
//                   <>
//                     <label
//                       className={`block text-sm font-bold ${
//                         darkMode
//                           ? 'text-[#E6DDF5]'
//                           : 'text-[#302653]'
//                       }`}
//                       htmlFor="username"
//                     >
//                       <span className="flex items-center gap-2">
//                         <UserRound className="h-4 w-4 text-[#51299C]" />
//                         Admin Username
//                       </span>

//                       <input
//                         autoComplete="username"
//                         autoFocus
//                         className={inputClass}
//                         disabled={isSubmitting || isRateLimited}
//                         id="username"
//                         name="username"
//                         onChange={(event) =>
//                           setUsername(event.target.value)
//                         }
//                         placeholder="Enter admin username"
//                         required
//                         value={username}
//                       />
//                     </label>

//                     <label
//                       className={`block text-sm font-bold ${
//                         darkMode
//                           ? 'text-[#E6DDF5]'
//                           : 'text-[#302653]'
//                       }`}
//                       htmlFor="password"
//                     >
//                       <span className="flex items-center gap-2">
//                         <LockKeyhole className="h-4 w-4 text-[#51299C]" />
//                         Password
//                       </span>

//                       <span
//                         className="
//                           mt-1.5 flex h-12 overflow-hidden
//                           rounded-lg border border-[#DED8F0]
//                           bg-[#F7F5FC]
//                           transition focus-within:border-[#6740B8]
//                           focus-within:ring-4 focus-within:ring-[#6740B8]/10
//                         "
//                       >
//                         <input
//                           autoComplete="current-password"
//                           className="
//                             min-w-0 flex-1 bg-transparent
//                             px-4 text-sm font-medium
//                             text-[#25204D] outline-none
//                             placeholder:text-[#9891B2]
//                             disabled:bg-slate-100
//                           "
//                           disabled={isSubmitting || isRateLimited}
//                           id="password"
//                           name="password"
//                           onChange={(event) =>
//                             setPassword(event.target.value)
//                           }
//                           placeholder="Enter your password"
//                           required
//                           type={showPassword ? 'text' : 'password'}
//                           value={password}
//                         />

//                         <button
//                           aria-label={
//                             showPassword
//                               ? 'Hide password'
//                               : 'Show password'
//                           }
//                           className="
//                             grid w-12 shrink-0
//                             place-items-center border-l
//                             border-[#DED8F0] bg-white
//                             text-[#54249B] transition
//                             hover:bg-[#F3EFFB]
//                             focus:outline-none
//                             disabled:opacity-50
//                           "
//                           disabled={isSubmitting || isRateLimited}
//                           onClick={() =>
//                             setShowPassword((visible) => !visible)
//                           }
//                           type="button"
//                         >
//                           {showPassword ? (
//                             <EyeOff className="h-4 w-4" />
//                           ) : (
//                             <Eye className="h-4 w-4" />
//                           )}
//                         </button>
//                       </span>
//                     </label>
//                   </>
//                 )}

//                 {/* Authenticator enrollment */}
//                 {step === 'enrollment' && enrollment && (
//                   <div className="space-y-4">
//                     <div className="flex flex-col items-center justify-center rounded-xl border border-[#E5DDF3] bg-[#F8F5FD] p-4">
//                       <div className="rounded-lg border border-[#E9E2F2] bg-white p-3 shadow-sm">
//                         <QRCodeSVG
//                           value={enrollment.otpAuthUri}
//                           size={160}
//                           level="M"
//                           includeMargin={false}
//                         />
//                       </div>

//                       <p className="mt-3 text-center text-xs font-medium leading-5 text-[#706780]">
//                         Scan with Google Authenticator, Microsoft
//                         Authenticator, or 1Password.
//                       </p>
//                     </div>

//                     <div className="space-y-2 rounded-lg border border-[#DDD2EF] bg-[#F7F3FC] p-3">
//                       <div className="flex items-center justify-between">
//                         <p className="text-[11px] font-bold uppercase tracking-wide text-[#54249B]">
//                           Manual Setup Key
//                         </p>

//                         <button
//                           type="button"
//                           onClick={() => void handleCopySecret()}
//                           className="flex items-center gap-1 text-[11px] font-semibold text-[#54249B] hover:text-[#35146D]"
//                         >
//                           {copiedSecret ? (
//                             <>
//                               <Check className="h-3.5 w-3.5 text-green-600" />
//                               Copied
//                             </>
//                           ) : (
//                             <>
//                               <Copy className="h-3.5 w-3.5" />
//                               Copy key
//                             </>
//                           )}
//                         </button>
//                       </div>

//                       <code className="block break-all rounded-md border border-[#E3D9F0] bg-white px-3 py-2.5 font-mono text-xs text-[#29204B]">
//                         {enrollment.secret}
//                       </code>
//                     </div>

//                     <label
//                       className="block text-xs font-bold text-[#302653]"
//                       htmlFor="enrollment-code"
//                     >
//                       Enter 6-digit Authenticator Code

//                       <input
//                         autoComplete="one-time-code"
//                         autoFocus
//                         className={inputClass}
//                         disabled={isSubmitting || isRateLimited}
//                         id="enrollment-code"
//                         inputMode="numeric"
//                         maxLength={6}
//                         onChange={(event) =>
//                           setCode(event.target.value.replace(/\D/g, ''))
//                         }
//                         placeholder="000000"
//                         required
//                         value={code}
//                       />
//                     </label>
//                   </div>
//                 )}

//                 {/* TOTP verification */}
//                 {step === 'totp' && (
//                   <label
//                     className="block text-sm font-bold text-[#302653]"
//                     htmlFor="totp-code"
//                   >
//                     Authenticator Code

//                     <input
//                       autoComplete="one-time-code"
//                       autoFocus
//                       className={inputClass}
//                       disabled={isSubmitting || isRateLimited}
//                       id="totp-code"
//                       inputMode="numeric"
//                       maxLength={6}
//                       onChange={(event) =>
//                         setCode(event.target.value.replace(/\D/g, ''))
//                       }
//                       placeholder="000000"
//                       required
//                       value={code}
//                     />
//                   </label>
//                 )}

//                 {/* Recovery verification */}
//                 {step === 'recovery' && (
//                   <label
//                     className="block text-sm font-bold text-[#302653]"
//                     htmlFor="recovery-code"
//                   >
//                     Recovery Code

//                     <input
//                       autoComplete="one-time-code"
//                       autoFocus
//                       className={inputClass}
//                       disabled={isSubmitting || isRateLimited}
//                       id="recovery-code"
//                       onChange={(event) =>
//                         setRecoveryCode(event.target.value)
//                       }
//                       placeholder="Enter an unused recovery code"
//                       required
//                       value={recoveryCode}
//                     />
//                   </label>
//                 )}

//                 {/* Verification method switch */}
//                 {step === 'totp' && (
//                   <button
//                     className="text-xs font-semibold text-[#54249B] transition hover:text-[#32136D] hover:underline"
//                     disabled={isSubmitting || isRateLimited}
//                     onClick={() => switchVerificationMethod('recovery')}
//                     type="button"
//                   >
//                     Use a recovery code instead
//                   </button>
//                 )}

//                 {step === 'recovery' && (
//                   <button
//                     className="text-xs font-semibold text-[#54249B] transition hover:text-[#32136D] hover:underline"
//                     disabled={isSubmitting || isRateLimited}
//                     onClick={() => switchVerificationMethod('totp')}
//                     type="button"
//                   >
//                     Use authenticator code instead
//                   </button>
//                 )}

//                 {/* Error message */}
//                 {errorMessage && (
//                   <div
//                     aria-live="polite"
//                     className="
//                       rounded-lg border border-red-200
//                       bg-red-50 px-3 py-2.5
//                       text-xs text-red-800
//                     "
//                     role="alert"
//                   >
//                     <p>{errorMessage}</p>

//                     {isRateLimited && (
//                       <p className="mt-1 font-semibold">
//                         {getCountdownText(retryAfterSeconds)}
//                       </p>
//                     )}
//                   </div>
//                 )}

//                 {/* Submit button */}
//                 <button
//                   className={buttonClass}
//                   disabled={isSubmitting || isRateLimited}
//                   type="submit"
//                 >
//                   {isSubmitting
//                     ? 'Please wait…'
//                     : isRateLimited
//                       ? `Please wait (${Math.ceil(retryAfterSeconds / 60)} min)`
//                       : step === 'credentials'
//                         ? 'Continue to Dashboard'
//                         : step === 'enrollment'
//                           ? 'Verify authenticator'
//                           : step === 'totp'
//                             ? 'Verify and sign in'
//                             : 'Verify recovery code'}

//                   {!isSubmitting && (
//                     <ArrowRightToLine className="h-4 w-4" />
//                   )}
//                 </button>

//                 {step !== 'credentials' && (
//                   <button
//                     className="
//                       block w-full text-center
//                       text-xs font-medium text-[#777087]
//                       transition hover:text-[#54249B]
//                       disabled:opacity-50
//                     "
//                     disabled={isSubmitting}
//                     onClick={restartLogin}
//                     type="button"
//                   >
//                     Back to username and password
//                   </button>
//                 )}
//               </form>
//             )}

//             {/* Footer */}
//             <div
//               className={`
//                 mt-6 border-t pt-4
//                 ${
//                   darkMode
//                     ? 'border-[#40394F]'
//                     : 'border-[#EEEAF4]'
//                 }
//               `}
//             >
//               <p
//                 className={`
//                   flex items-center justify-center
//                   gap-2 text-center text-[11px] font-medium
//                   ${
//                     darkMode
//                       ? 'text-[#AAA0BC]'
//                       : 'text-[#9992A9]'
//                   }
//                 `}
//               >
//                 <LockKeyhole className="h-3.5 w-3.5 shrink-0 text-[#9274C7]" />

//                 Access is limited to authorized administrator accounts.
//               </p>
//             </div>
//           </div>
//         </section>
//       </div>
//     </main>
//   )
// }

import { useEffect, useState, type FormEvent } from 'react'
import axios from 'axios'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { QRCodeSVG } from 'qrcode.react'
import {
  Copy,
  Check,
  Download,
  AlertTriangle,
  ShieldCheck,
  Users,
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  LockKeyhole,
  UserRound,
  Sparkles,
  Eye,
  EyeOff,
  ArrowRightToLine,
  Moon,
  Sun,
} from 'lucide-react'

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

type LoginStep = 'credentials' | 'enrollment' | 'recovery-codes' | 'totp' | 'recovery'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isLoginChallenge(value: unknown): value is AdminLoginChallenge {
  return (
    isRecord(value) &&
    typeof value.challenge === 'string' &&
    value.challenge.trim() !== '' &&
    (value.nextStep === 'TOTP_ENROLLMENT' || value.nextStep === 'TOTP_VERIFICATION')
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

function isEnrollmentVerified(value: unknown): value is AdminTotpEnrollmentVerifyResponse {
  return (
    isRecord(value) &&
    typeof value.message === 'string' &&
    Array.isArray(value.recoveryCodes) &&
    value.recoveryCodes.length === 10 &&
    value.recoveryCodes.every((item) => typeof item === 'string' && item.trim() !== '')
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
  if (!isRecord(state) || !isRecord(state.from)) return '/'

  const { pathname, search, hash } = state.from

  if (typeof pathname !== 'string' || !pathname.startsWith('/') || pathname.startsWith('//')) {
    return '/'
  }

  return (
    pathname + (typeof search === 'string' ? search : '') + (typeof hash === 'string' ? hash : '')
  )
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

function getResponseMessage(error: unknown): string | undefined {
  if (!axios.isAxiosError(error)) return undefined

  const data: unknown = error.response?.data

  if (typeof data === 'string') {
    return data.trim() || undefined
  }

  if (isRecord(data)) {
    const message = data.message ?? data.error ?? data.detail

    return typeof message === 'string' && message.trim() ? message.trim() : undefined
  }

  return undefined
}

function getErrorMessage(error: unknown, fallback: string, verificationError = false): string {
  if (!axios.isAxiosError(error)) {
    return error instanceof Error ? error.message : fallback
  }

  if (!error.response) {
    return 'Cannot reach the API server. Check that the backend is running and VITE_API_BASE_URL is correct.'
  }

  const status = error.response.status

  if (status === 429) {
    return (
      getResponseMessage(error) ||
      (verificationError
        ? 'Too many verification attempts. Try again later.'
        : 'Too many login attempts. Try again later.')
    )
  }

  if (status === 503) {
    return 'Service temporarily unavailable. Please try again later.'
  }

  if (status === 401 && verificationError) {
    return 'Invalid code. Please check your code and try again.'
  }

  const responseMessage = getResponseMessage(error)

  if (responseMessage) return responseMessage

  if (status === 401) {
    return 'Those details could not be verified. Check your information and try again.'
  }

  if (status === 403) {
    return 'This account is not authorized for admin sign-in. Ask your backend administrator to enable the account and assign the ADMIN role.'
  }

  if (status === 404) {
    return 'The admin sign-in endpoint was not found. Check VITE_API_BASE_URL.'
  }

  if (status >= 500) {
    return 'The server encountered an error. Please try again later.'
  }

  return fallback
}

function getCountdownText(seconds: number): string {
  return `Try again in ${Math.ceil(seconds / 60)} min.`
}

/* =========================================================
   INPUT AND BUTTON STYLES
========================================================= */

const inputClass =
  'mt-1.5 block h-11 w-full rounded-lg border border-[#DED8F0] bg-[#F7F5FC] px-3.5 text-sm font-medium text-[#25204D] outline-none transition placeholder:text-[#665D78] hover:border-[#B9A9E8] focus:border-[#6740B8] focus:bg-white focus:ring-4 focus:ring-[#6740B8]/10 disabled:cursor-not-allowed disabled:bg-slate-100'

const buttonClass =
  'flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-lg border border-[#E9B94E] bg-gradient-to-r from-[#40208E] via-[#5424AA] to-[#7130C2] px-4 py-2 text-sm font-bold text-white shadow-[0_6px_16px_rgba(74,37,151,0.18)] transition-all duration-200 hover:shadow-[0_9px_20px_rgba(74,37,151,0.25)] focus:outline-none focus:ring-4 focus:ring-[#6740B8]/20 disabled:cursor-not-allowed disabled:opacity-60'

/* =========================================================
   LOGIN COMPONENT
========================================================= */

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()

  const { isAdminAuthenticated, setAdminSession } = useAuthContext()

  const [step, setStep] = useState<LoginStep>('credentials')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [challenge, setChallenge] = useState('')

  const [enrollment, setEnrollment] = useState<AdminTotpEnrollment | null>(null)

  const [recoveryCodes, setRecoveryCodes] = useState<string[]>([])
  const [code, setCode] = useState('')
  const [recoveryCode, setRecoveryCode] = useState('')

  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [retryAfterSeconds, setRetryAfterSeconds] = useState(0)

  const [copiedSecret, setCopiedSecret] = useState(false)
  const [copiedAllCodes, setCopiedAllCodes] = useState(false)

  const [copiedCodeIndex, setCopiedCodeIndex] = useState<number | null>(null)

  const [savedCodesAcknowledged, setSavedCodesAcknowledged] = useState(false)

  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    if (retryAfterSeconds <= 0) return

    const timer = window.setInterval(() => {
      setRetryAfterSeconds((current) => Math.max(0, current - 1))
    }, 1000)

    return () => window.clearInterval(timer)
  }, [retryAfterSeconds])

  function handleRequestError(error: unknown, fallback: string, verificationError = false) {
    const retrySeconds = getRetryAfterSeconds(error)

    if (retrySeconds > 0) {
      setRetryAfterSeconds(retrySeconds)
    }

    setErrorMessage(getErrorMessage(error, fallback, verificationError))
  }

  /* =========================================================
     ADMIN LOGIN
  ========================================================= */

  async function submitCredentials(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage('')

    if (retryAfterSeconds > 0) return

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

      const { data } = await axiosClient.post<unknown>(ENDPOINTS.auth.adminLogin, request)

      if (!isLoginChallenge(data)) {
        setErrorMessage('The server returned an invalid sign-in response. Please try again.')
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
          setErrorMessage('The server returned invalid authenticator setup details.')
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
      handleRequestError(error, 'Could not sign in. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  /* =========================================================
     VERIFY AUTHENTICATOR ENROLLMENT
  ========================================================= */

  async function verifyEnrollment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage('')

    if (retryAfterSeconds > 0) return

    if (!enrollment) {
      setErrorMessage('Authenticator setup details are missing. Start again.')
      return
    }

    if (!/^\d{6}$/.test(code)) {
      setErrorMessage('Enter the 6-digit code from your authenticator app.')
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
      setSavedCodesAcknowledged(false)
      setStep('recovery-codes')
    } catch (error) {
      handleRequestError(error, 'Authenticator setup could not be verified.', true)
    } finally {
      setIsSubmitting(false)
    }
  }

  /* =========================================================
     COMPLETE SIGN IN
  ========================================================= */

  async function completeSignIn(
    request: AdminTotpVerifyRequest | AdminRecoveryVerifyRequest,
    endpoint: string,
  ) {
    setErrorMessage('')

    if (retryAfterSeconds > 0) return

    setIsSubmitting(true)

    try {
      const { data } = await axiosClient.post<unknown>(endpoint, request)

      if (!isTokenResponse(data)) {
        setErrorMessage('The server returned an invalid sign-in response. Please try again.')
        return
      }

      setAdminSession(data.accessToken, data.refreshToken)

      navigate(getRedirectPath(location.state), {
        replace: true,
      })
    } catch (error) {
      handleRequestError(error, 'Could not verify your sign-in. Please try again.', true)
    } finally {
      setIsSubmitting(false)
    }
  }

  /* =========================================================
     VERIFY TOTP
  ========================================================= */

  async function verifyTotp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage('')

    if (retryAfterSeconds > 0) return

    if (!/^\d{6}$/.test(code)) {
      setErrorMessage('Enter the 6-digit code from your authenticator app.')
      return
    }

    const request: AdminTotpVerifyRequest = {
      challenge,
      code,
    }

    await completeSignIn(request, ENDPOINTS.auth.verifyAdminTotp)
  }

  /* =========================================================
     VERIFY RECOVERY CODE
  ========================================================= */

  async function verifyRecoveryCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage('')

    if (retryAfterSeconds > 0) return

    if (!recoveryCode.trim()) {
      setErrorMessage('Enter one of your unused recovery codes.')
      return
    }

    const request: AdminRecoveryVerifyRequest = {
      challenge,
      recoveryCode: recoveryCode.trim(),
    }

    await completeSignIn(request, ENDPOINTS.auth.verifyAdminRecovery)
  }

  /* =========================================================
     RESET LOGIN
  ========================================================= */

  function restartLogin() {
    setStep('credentials')
    setChallenge('')
    setEnrollment(null)
    setRecoveryCodes([])
    setCode('')
    setRecoveryCode('')
    setPassword('')
    setErrorMessage('')
    setCopiedSecret(false)
    setCopiedAllCodes(false)
    setCopiedCodeIndex(null)
    setSavedCodesAcknowledged(false)
  }

  function switchVerificationMethod(nextStep: 'totp' | 'recovery') {
    setStep(nextStep)
    setCode('')
    setRecoveryCode('')
    setErrorMessage('')
  }

  /* =========================================================
     COPY AND DOWNLOAD RECOVERY CODES
  ========================================================= */

  async function handleCopySecret() {
    if (!enrollment?.secret) return

    try {
      await navigator.clipboard.writeText(enrollment.secret)
      setCopiedSecret(true)
      window.setTimeout(() => setCopiedSecret(false), 2500)
    } catch {
      // Clipboard access may be unavailable.
    }
  }

  async function handleCopySingleCode(codeItem: string, idx: number) {
    try {
      await navigator.clipboard.writeText(codeItem)
      setCopiedCodeIndex(idx)
      window.setTimeout(() => setCopiedCodeIndex(null), 2500)
    } catch {
      // Clipboard access may be unavailable.
    }
  }

  async function handleCopyAllCodes() {
    if (!recoveryCodes.length) return

    try {
      const formatted = `DOSTH Admin MFA Recovery Codes
Generated: ${new Date().toISOString()}

${recoveryCodes.map((item, index) => `${index + 1}. ${item}`).join('\n')}

* Keep these codes secure. Each code can only be used once.`

      await navigator.clipboard.writeText(formatted)
      setCopiedAllCodes(true)
      window.setTimeout(() => setCopiedAllCodes(false), 2500)
    } catch {
      // Clipboard access may be unavailable.
    }
  }

  function handleDownloadCodes() {
    if (!recoveryCodes.length) return

    const formatted = `DOSTH Admin MFA Recovery Codes
Generated: ${new Date().toISOString()}

${recoveryCodes.map((item, index) => `${index + 1}. ${item}`).join('\n')}

* Keep these codes secure. Each code can only be used once.`

    const blob = new Blob([formatted], {
      type: 'text/plain;charset=utf-8',
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = `dosth-admin-recovery-codes-${new Date().toISOString().slice(0, 10)}.txt`

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  if (isAdminAuthenticated) {
    return <Navigate to="/" replace />
  }

  const headings: Record<LoginStep, string> = {
    credentials: 'Welcome Back',
    enrollment: 'Set Up Your Authenticator',
    'recovery-codes': 'Save Your Recovery Codes',
    totp: 'Verify It’s You',
    recovery: 'Use a Recovery Code',
  }

  const descriptions: Record<LoginStep, string> = {
    credentials: 'Sign in to your MyDosth administrator account.',
    enrollment: 'Scan the QR code with your authenticator app, then enter the 6-digit code.',
    'recovery-codes': 'These single-use codes are shown once. Save them somewhere secure.',
    totp: 'Enter the current 6-digit code from your authenticator app.',
    recovery: 'Enter one unused recovery code to finish signing in.',
  }

  const isRateLimited = retryAfterSeconds > 0

  /* =========================================================
     LOGIN PAGE DESIGN
  ========================================================= */

  return (
    <main
      className={`relative flex h-dvh min-h-0 w-full items-center justify-center overflow-hidden px-3 py-3 font-sans transition-colors duration-300 sm:px-5 ${
        darkMode ? 'bg-[#151322]' : 'bg-[#F5F2FC]'
      }`}
    >
      {/* Background decoration */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 -top-52 h-[540px] w-[540px] rounded-full bg-[#5125A3]/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-52 -right-48 h-[600px] w-[600px] rounded-full bg-[#F5C34B]/10 blur-3xl"
      />

      {/* Main login container */}

      <div
        className="
          relative z-10 grid
          h-full max-h-[700px] w-full
          max-w-[1080px] min-h-0
          overflow-hidden rounded-2xl
          bg-white
          shadow-[0_20px_65px_rgba(48,30,103,0.12)]
          lg:grid-cols-[0.95fr_1.05fr]
          lg:border lg:border-white
          xl:grid-cols-2
        "
      >
        {/* =================================================
            LEFT HERO PANEL
        ================================================= */}

        <section
          className="
            relative isolate hidden min-h-0
            flex-col overflow-hidden lg:flex
            bg-[#F6F3FF]
            px-6 pb-5 pt-5
            sm:px-8
            lg:px-8 lg:pb-5 lg:pt-5
            xl:px-10
          "
        >
          {/* Decorative background shapes */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-36 -top-48 -z-10 h-[420px] w-[420px] rounded-full bg-[#E8DDFB]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-28 -z-10 h-[440px] w-[440px] rounded-full border-[32px] border-[#BBA6EE]/20"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-64 -right-48 -z-10 h-[520px] w-[520px] rounded-full bg-[#F5C44E]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-64 -left-32 -z-10 h-[300px] w-[550px] rotate-[-12deg] rounded-[50%] bg-[#48208F]"
          />

          {/* Decorative dots */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-7 top-7 z-0 grid grid-cols-5 gap-2.5 opacity-60"
          >
            {Array.from({ length: 25 }).map((_, index) => (
              <span key={index} className="h-1.5 w-1.5 rounded-full bg-[#8D73CA]" />
            ))}
          </div>

          {/* Logo */}

          <div className="relative z-40 flex h-[54px] w-fit shrink-0 items-center gap-2.5">
            <img
              src="/Dosth-logo-square.svg"
              alt="MyDosth logo"
              width={54}
              height={54}
              draggable={false}
              className="relative z-40 h-[50px] w-[50px] shrink-0 object-contain sm:h-[54px] sm:w-[54px]"
            />

            <span className="relative z-40 whitespace-nowrap text-[25px] font-extrabold tracking-tight text-[#321477] sm:text-[28px]">
              My<span className="text-[#986000]">Dosth</span>
            </span>
          </div>

          {/* Welcome content */}

          <div className="relative z-20 mt-6 max-w-[390px] sm:mt-7">
            <p className="mb-2.5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#52318C] sm:text-[11px]">
              <Sparkles className="h-3.5 w-3.5 text-[#D9A62C]" />
              Administrator Workspace
            </p>

            <h2 className="text-[30px] font-extrabold leading-[1.12] tracking-tight text-[#21134F] sm:text-[35px] xl:text-[39px]">
              Welcome to
              <br />
              <span className="text-[#49218F]">MyDosth</span>{' '}
              <span className="text-[#986000]">Admin</span>
            </h2>

            <p className="mt-2.5 max-w-[350px] text-[12px] font-medium leading-5 text-[#443C5D] sm:text-[13px]">
              Manage your platform with ease,
              <br className="hidden sm:block" />
              security and confidence.
            </p>
          </div>

          {/* Feature cards */}

          <div className="relative z-30 mt-5 flex w-[65%] max-w-[330px] flex-col gap-2 sm:mt-6">
            <div className="flex min-h-[49px] items-center gap-3 rounded-xl border border-[#E5DDF6] bg-white/95 px-3.5 py-2 shadow-[0_4px_14px_rgba(62,39,125,0.05)]">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#EDE5FF] text-[#5126A1]">
                <Users className="h-4 w-4" />
              </span>

              <span className="text-[11px] font-bold leading-4 text-[#2F245F]">
                Manage Customers
                <br />
                &amp; Helpers
              </span>
            </div>

            <div className="flex min-h-[49px] items-center gap-3 rounded-xl border border-[#E5DDF6] bg-white/95 px-3.5 py-2 shadow-[0_4px_14px_rgba(62,39,125,0.05)]">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#EDE5FF] text-[#5126A1]">
                <CalendarDays className="h-4 w-4" />
              </span>

              <span className="text-[11px] font-bold leading-4 text-[#2F245F]">
                Track Bookings &amp; Activity
              </span>
            </div>

            <div className="flex min-h-[49px] items-center gap-3 rounded-xl border border-[#E5DDF6] bg-white/95 px-3.5 py-2 shadow-[0_4px_14px_rgba(62,39,125,0.05)]">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#EDE5FF] text-[#5126A1]">
                <ChartNoAxesColumnIncreasing className="h-4 w-4" />
              </span>

              <span className="text-[11px] font-bold leading-4 text-[#2F245F]">
                Get Real-Time Insights
              </span>
            </div>
          </div>

          {/* Hero illustration */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[62px] right-0 z-10 hidden h-[38%] w-[34%] overflow-hidden sm:block lg:bottom-[65px] lg:h-[39%] lg:w-[34%] xl:h-[42%]"
          >
            <img
              src="/images/mydosth-admin-hero.png"
              alt=""
              draggable={false}
              className="absolute bottom-0 right-0 h-full w-full max-w-none select-none object-contain object-right-bottom"
            />
          </div>

          {/* Security footer */}

          <div className="relative z-30 mt-auto flex min-h-[54px] items-center gap-3 rounded-xl border border-[#E7C66F]/40 bg-[#3E207D] px-3.5 py-2 text-white shadow-lg sm:mt-4 sm:w-[65%] sm:max-w-[330px]">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#F8C94D] text-[#382078]">
              <ShieldCheck className="h-4 w-4" />
            </span>

            <div>
              <p className="text-[11px] font-bold text-white">Secure Access</p>

              <p className="mt-0.5 text-[10px] text-[#E8DDFB]">Authorized administrators only</p>
            </div>
          </div>
        </section>

        {/* =================================================
            RIGHT LOGIN PANEL
        ================================================= */}

        <section
          className={`
            relative flex min-h-0
            flex-col items-center justify-center
            overflow-y-auto overflow-x-hidden
            px-5 py-10
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
            transition-colors duration-300
            sm:px-8 sm:py-8
            lg:px-8 lg:py-7
            xl:px-10
            ${darkMode ? 'bg-[#211D32]' : 'bg-white'}
          `}
        >
          {/* Theme switch */}

          <div className="absolute right-4 top-4 z-20 sm:right-5 sm:top-5">
            <div
              className={`
                flex items-center gap-1 rounded-full
                border p-1
                ${darkMode ? 'border-[#4A405E] bg-[#302A43]' : 'border-[#EAE5F4] bg-[#F5F2FC]'}
              `}
            >
              <button
                type="button"
                aria-label="Light mode"
                onClick={() => setDarkMode(false)}
                className={`
                  grid h-7 w-7 place-items-center
                  rounded-full transition
                  ${
                    !darkMode
                      ? 'bg-[#F9D66C] text-[#805313] shadow-sm'
                      : 'text-[#B9AED0] hover:bg-white/10'
                  }
                `}
              >
                <Sun className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                aria-label="Dark mode"
                onClick={() => setDarkMode(true)}
                className={`
                  grid h-7 w-7 place-items-center
                  rounded-full transition
                  ${
                    darkMode ? 'bg-[#4A3C69] text-white shadow-sm' : 'text-[#33265D] hover:bg-white'
                  }
                `}
              >
                <Moon className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="my-auto w-full max-w-[410px] py-2">
            {/* Compact brand for smaller screens */}

            <div className="mb-6 flex items-center gap-2 lg:hidden">
              <img
                src="/Dosth-logo-square.svg"
                alt="MyDosth logo"
                width={40}
                height={40}
                className="h-10 w-10 object-contain"
              />

              <span
                className={`text-xl font-extrabold ${darkMode ? 'text-white' : 'text-[#321477]'}`}
              >
                My
                <span className={darkMode ? 'text-[#F5C542]' : 'text-[#986000]'}>Dosth</span>
              </span>
            </div>

            {/* Access label */}

            <div className="mb-4 flex items-center justify-center gap-2">
              <span className={`h-px flex-1 ${darkMode ? 'bg-[#494057]' : 'bg-[#EAE5F3]'}`} />

              <span
                className={`
                  flex shrink-0 items-center gap-1.5
                  rounded-full px-3 py-1.5
                  text-[9px] font-extrabold
                  uppercase tracking-[0.12em]
                  sm:text-[10px]
                  ${darkMode ? 'bg-[#342A4A] text-[#C4A6F4]' : 'bg-[#F3EFFB] text-[#54249B]'}
                `}
              >
                <ShieldCheck className="h-3 w-3" />
                Secure Administrator Access
              </span>

              <span className={`h-px flex-1 ${darkMode ? 'bg-[#494057]' : 'bg-[#EAE5F3]'}`} />
            </div>

            {/* Lock icon */}

            <div className="mb-3.5 flex justify-center">
              <div
                className={`
                  grid h-[58px] w-[58px]
                  place-items-center rounded-full
                  border-[4px] shadow-sm
                  ${
                    darkMode
                      ? 'border-[#393149] bg-[#34294D] text-[#C6A9FA]'
                      : 'border-[#F5F1FC] bg-[#EAE2FA] text-[#49218F]'
                  }
                `}
              >
                <LockKeyhole className="h-6 w-6" strokeWidth={2.5} />
              </div>
            </div>

            {/* Login heading */}

            <header className="mb-5 text-center">
              <h1
                className={`
                  text-[25px] font-extrabold
                  tracking-tight sm:text-[29px]
                  ${darkMode ? 'text-white' : 'text-[#21164E]'}
                `}
              >
                {headings[step]}
              </h1>

              <p
                className={`
                  mt-1.5 text-[12px] leading-5 sm:text-[13px]
                  ${darkMode ? 'text-[#D2C9E1]' : 'text-[#5D566D]'}
                `}
              >
                {descriptions[step]}
              </p>
            </header>

            {/* =================================================
                RECOVERY CODES
            ================================================= */}

            {step === 'recovery-codes' ? (
              <div className="space-y-3">
                <div className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-amber-900">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />

                  <div className="text-[10px] leading-4">
                    <p className="font-semibold text-amber-950">
                      Save these recovery codes immediately.
                    </p>

                    <p className="mt-0.5 text-amber-800">
                      Each code can only be used once. Store them securely. They will never be shown
                      again.
                    </p>
                  </div>
                </div>

                <ul
                  aria-label="One-time recovery codes"
                  className="grid grid-cols-2 gap-1.5 rounded-lg border border-[#E5DDF3] bg-[#F7F4FC] p-2"
                >
                  {recoveryCodes.map((recovery, index) => (
                    <li
                      key={recovery}
                      className="flex items-center justify-between rounded-md border border-[#E5DDF3] bg-white px-2 py-1 font-mono text-[10px] font-medium text-[#302452]"
                    >
                      <span>{recovery}</span>

                      <button
                        type="button"
                        onClick={() => void handleCopySingleCode(recovery, index)}
                        title="Copy code"
                        className="rounded p-1 text-slate-400 transition hover:bg-slate-100 hover:text-[#54249B]"
                      >
                        {copiedCodeIndex === index ? (
                          <Check className="h-3 w-3 text-green-600" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </button>
                    </li>
                  ))}
                </ul>

                {/* Recovery code actions */}

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => void handleCopyAllCodes()}
                    className="flex items-center justify-center gap-1.5 rounded-lg border border-[#DDD2EF] bg-white px-2 py-2 text-[10px] font-semibold text-[#45366E] transition hover:bg-[#F7F3FC]"
                  >
                    {copiedAllCodes ? (
                      <>
                        <Check className="h-3 w-3 text-green-600" />
                        Copied all!
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy all codes
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadCodes}
                    className="flex items-center justify-center gap-1.5 rounded-lg border border-[#DDD2EF] bg-white px-2 py-2 text-[10px] font-semibold text-[#45366E] transition hover:bg-[#F7F3FC]"
                  >
                    <Download className="h-3 w-3" />
                    Download codes
                  </button>
                </div>

                {/* Recovery acknowledgement */}

                <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-[#E5DDF3] bg-[#F8F5FD] p-2.5 transition hover:bg-[#F0EAFB]">
                  <input
                    type="checkbox"
                    checked={savedCodesAcknowledged}
                    onChange={(event) => setSavedCodesAcknowledged(event.target.checked)}
                    className="mt-0.5 h-3.5 w-3.5 rounded border-[#C8B9E6] text-[#54249B] focus:ring-[#54249B]"
                  />

                  <span className="text-[10px] font-medium leading-4 text-[#51476C]">
                    I have securely saved or downloaded my 10 recovery codes and understand they
                    cannot be viewed again.
                  </span>
                </label>

                <button
                  className={buttonClass}
                  onClick={restartLogin}
                  type="button"
                  disabled={!savedCodesAcknowledged}
                >
                  Continue to sign in
                  <ArrowRightToLine className="h-4 w-4" />
                </button>
              </div>
            ) : (
              /* =================================================
                 LOGIN AND VERIFICATION FORM
              ================================================= */

              <form
                className="space-y-3.5"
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
                      className={`block text-[13px] font-bold ${
                        darkMode ? 'text-[#E6DDF5]' : 'text-[#302653]'
                      }`}
                      htmlFor="username"
                    >
                      <span className="flex items-center gap-2">
                        <UserRound className="h-3.5 w-3.5 text-[#51299C]" />
                        Admin Username
                      </span>

                      <input
                        autoComplete="username"
                        autoFocus
                        className={inputClass}
                        disabled={isSubmitting || isRateLimited}
                        id="username"
                        name="username"
                        onChange={(event) => setUsername(event.target.value)}
                        placeholder="Enter admin username"
                        required
                        value={username}
                      />
                    </label>

                    <label
                      className={`block text-[13px] font-bold ${
                        darkMode ? 'text-[#E6DDF5]' : 'text-[#302653]'
                      }`}
                      htmlFor="password"
                    >
                      <span className="flex items-center gap-2">
                        <LockKeyhole className="h-3.5 w-3.5 text-[#51299C]" />
                        Password
                      </span>

                      <span className="mt-1.5 flex h-11 overflow-hidden rounded-lg border border-[#DED8F0] bg-[#F7F5FC] transition focus-within:border-[#6740B8] focus-within:ring-4 focus-within:ring-[#6740B8]/10">
                        <input
                          autoComplete="current-password"
                          className="min-w-0 flex-1 bg-transparent px-3.5 text-sm font-medium text-[#25204D] outline-none placeholder:text-[#665D78] disabled:bg-slate-100"
                          disabled={isSubmitting || isRateLimited}
                          id="password"
                          name="password"
                          onChange={(event) => setPassword(event.target.value)}
                          placeholder="Enter your password"
                          required
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                        />

                        <button
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          className="grid w-10 shrink-0 place-items-center border-l border-[#DED8F0] bg-white text-[#54249B] transition hover:bg-[#F3EFFB] focus:outline-none disabled:opacity-50"
                          disabled={isSubmitting || isRateLimited}
                          onClick={() => setShowPassword((visible) => !visible)}
                          type="button"
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      </span>
                    </label>
                  </>
                )}

                {/* Authenticator enrollment */}

                {step === 'enrollment' && enrollment && (
                  <div className="space-y-3">
                    <div className="flex flex-col items-center justify-center rounded-xl border border-[#E5DDF3] bg-[#F8F5FD] p-3">
                      <div className="rounded-lg border border-[#E9E2F2] bg-white p-2.5 shadow-sm">
                        <QRCodeSVG
                          value={enrollment.otpAuthUri}
                          size={140}
                          level="M"
                          includeMargin={false}
                        />
                      </div>

                      <p className="mt-2 text-center text-[11px] font-medium leading-4 text-[#706780]">
                        Scan with Google Authenticator, Microsoft Authenticator, or 1Password.
                      </p>
                    </div>

                    <div className="space-y-1.5 rounded-lg border border-[#DDD2EF] bg-[#F7F3FC] p-2.5">
                      <div className="flex items-center justify-between">
                        <p className="text-[10px] font-bold uppercase tracking-wide text-[#54249B]">
                          Manual Setup Key
                        </p>

                        <button
                          type="button"
                          onClick={() => void handleCopySecret()}
                          className="flex items-center gap-1 text-[10px] font-semibold text-[#54249B] hover:text-[#35146D]"
                        >
                          {copiedSecret ? (
                            <>
                              <Check className="h-3 w-3 text-green-600" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              Copy key
                            </>
                          )}
                        </button>
                      </div>

                      <code className="block break-all rounded-md border border-[#E3D9F0] bg-white px-2.5 py-2 font-mono text-[11px] text-[#29204B]">
                        {enrollment.secret}
                      </code>
                    </div>

                    <label
                      className={`block text-xs font-bold ${
                        darkMode ? 'text-[#E6DDF5]' : 'text-[#302653]'
                      }`}
                      htmlFor="enrollment-code"
                    >
                      Enter 6-digit Authenticator Code
                      <input
                        autoComplete="one-time-code"
                        autoFocus
                        className={inputClass}
                        disabled={isSubmitting || isRateLimited}
                        id="enrollment-code"
                        inputMode="numeric"
                        maxLength={6}
                        onChange={(event) => setCode(event.target.value.replace(/\D/g, ''))}
                        placeholder="000000"
                        required
                        value={code}
                      />
                    </label>
                  </div>
                )}

                {/* TOTP verification */}

                {step === 'totp' && (
                  <label
                    className={`block text-[13px] font-bold ${
                      darkMode ? 'text-[#E6DDF5]' : 'text-[#302653]'
                    }`}
                    htmlFor="totp-code"
                  >
                    Authenticator Code
                    <input
                      autoComplete="one-time-code"
                      autoFocus
                      className={inputClass}
                      disabled={isSubmitting || isRateLimited}
                      id="totp-code"
                      inputMode="numeric"
                      maxLength={6}
                      onChange={(event) => setCode(event.target.value.replace(/\D/g, ''))}
                      placeholder="000000"
                      required
                      value={code}
                    />
                  </label>
                )}

                {/* Recovery verification */}

                {step === 'recovery' && (
                  <label
                    className={`block text-[13px] font-bold ${
                      darkMode ? 'text-[#E6DDF5]' : 'text-[#302653]'
                    }`}
                    htmlFor="recovery-code"
                  >
                    Recovery Code
                    <input
                      autoComplete="one-time-code"
                      autoFocus
                      className={inputClass}
                      disabled={isSubmitting || isRateLimited}
                      id="recovery-code"
                      onChange={(event) => setRecoveryCode(event.target.value)}
                      placeholder="Enter an unused recovery code"
                      required
                      value={recoveryCode}
                    />
                  </label>
                )}

                {/* Verification method switch */}

                {step === 'totp' && (
                  <button
                    className={`text-xs font-semibold transition hover:underline ${
                      darkMode ? 'text-[#D2B9FF]' : 'text-[#54249B]'
                    }`}
                    disabled={isSubmitting || isRateLimited}
                    onClick={() => switchVerificationMethod('recovery')}
                    type="button"
                  >
                    Use a recovery code instead
                  </button>
                )}

                {step === 'recovery' && (
                  <button
                    className={`text-xs font-semibold transition hover:underline ${
                      darkMode ? 'text-[#D2B9FF]' : 'text-[#54249B]'
                    }`}
                    disabled={isSubmitting || isRateLimited}
                    onClick={() => switchVerificationMethod('totp')}
                    type="button"
                  >
                    Use authenticator code instead
                  </button>
                )}

                {/* Error message */}

                {errorMessage && (
                  <div
                    aria-live="polite"
                    className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[11px] text-red-800"
                    role="alert"
                  >
                    <p>{errorMessage}</p>

                    {isRateLimited && (
                      <p className="mt-1 font-semibold">{getCountdownText(retryAfterSeconds)}</p>
                    )}
                  </div>
                )}

                {/* Submit button */}

                <button
                  className={buttonClass}
                  disabled={isSubmitting || isRateLimited}
                  type="submit"
                >
                  {isSubmitting
                    ? 'Please wait…'
                    : isRateLimited
                      ? `Please wait (${Math.ceil(retryAfterSeconds / 60)} min)`
                      : step === 'credentials'
                        ? 'Continue to Authenticator'
                        : step === 'enrollment'
                          ? 'Verify authenticator'
                          : step === 'totp'
                            ? 'Verify and sign in'
                            : 'Verify recovery code'}

                  {!isSubmitting && <ArrowRightToLine className="h-4 w-4" />}
                </button>

                {/* Back to login */}

                {step !== 'credentials' && (
                  <button
                    className={`block w-full text-center text-xs font-medium transition hover:underline disabled:opacity-50 ${
                      darkMode ? 'text-[#D2C9E1]' : 'text-[#625A73]'
                    }`}
                    disabled={isSubmitting}
                    onClick={restartLogin}
                    type="button"
                  >
                    Back to username and password
                  </button>
                )}
              </form>
            )}

            {/* Footer */}

            <div
              className={`
                mt-5 border-t pt-3
                ${darkMode ? 'border-[#40394F]' : 'border-[#EEEAF4]'}
              `}
            >
              <p
                className={`
                  flex items-center justify-center
                  gap-2 text-center text-[10px] font-medium
                  ${darkMode ? 'text-[#C9C0D8]' : 'text-[#625A73]'}
                `}
              >
                <LockKeyhole className="h-3 w-3 shrink-0 text-[#9274C7]" />
                Access is limited to authorized administrator accounts.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
