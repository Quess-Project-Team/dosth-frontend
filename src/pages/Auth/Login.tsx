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

import { useEffect, useState, type FormEvent } from 'react'
import axios from 'axios'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { QRCodeSVG } from 'qrcode.react'
import { Copy, Check, Download, AlertTriangle, ShieldCheck } from 'lucide-react'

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
    value.recoveryCodes.every((code) => typeof code === 'string' && code.trim() !== '')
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

const fieldClassName =
  'mt-2 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-base text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 disabled:bg-slate-100'

const buttonClassName =
  'flex min-h-[48px] w-full items-center justify-center rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60'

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

  const handleCopySecret = async () => {
    if (!enrollment?.secret) return

    try {
      await navigator.clipboard.writeText(enrollment.secret)
      setCopiedSecret(true)
      window.setTimeout(() => setCopiedSecret(false), 2500)
    } catch {
      // Clipboard access may be unavailable.
    }
  }

  const handleCopySingleCode = async (codeItem: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(codeItem)
      setCopiedCodeIndex(idx)
      window.setTimeout(() => setCopiedCodeIndex(null), 2500)
    } catch {
      // Clipboard access may be unavailable.
    }
  }

  const handleCopyAllCodes = async () => {
    if (!recoveryCodes.length) return

    try {
      const formatted = `DOSTH Admin MFA Recovery Codes
Generated: ${new Date().toISOString()}

${recoveryCodes.map((c, i) => `${i + 1}. ${c}`).join('\n')}

* Keep these codes secure. Each code can only be used once.`

      await navigator.clipboard.writeText(formatted)
      setCopiedAllCodes(true)
      window.setTimeout(() => setCopiedAllCodes(false), 2500)
    } catch {
      // Clipboard access may be unavailable.
    }
  }

  const handleDownloadCodes = () => {
    if (!recoveryCodes.length) return

    const formatted = `DOSTH Admin MFA Recovery Codes
Generated: ${new Date().toISOString()}

${recoveryCodes.map((c, i) => `${i + 1}. ${c}`).join('\n')}

* Keep these codes secure. Each code can only be used once.`

    const blob = new Blob([formatted], { type: 'text/plain;charset=utf-8' })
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
    credentials: 'Welcome back',
    enrollment: 'Set up your authenticator',
    'recovery-codes': 'Save your recovery codes',
    totp: 'Verify it’s you',
    recovery: 'Use a recovery code',
  }

  const descriptions: Record<LoginStep, string> = {
    credentials: 'Sign in to your Dosth administrator account.',
    enrollment: 'Scan the QR code with your authenticator app, then enter the 6-digit code.',
    'recovery-codes': 'These single-use codes are shown once. Save them somewhere secure.',
    totp: 'Enter the current 6-digit code from your authenticator app.',
    recovery: 'Enter one unused recovery code to finish signing in.',
  }

  const isRateLimited = retryAfterSeconds > 0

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
              className="h-16 w-16 rounded-xl bg-white/10 object-contain p-1"
              height={64}
              src="/dosth-logo.png"
              width={64}
            />

            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.24em] text-blue-100">
              MyDosth Admin
            </p>

            <h2 className="mt-4 max-w-sm text-4xl font-semibold leading-tight">
              A clearer view of your operations.
            </h2>
          </div>

          <div className="relative rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
            <p className="text-sm leading-6 text-blue-50">
              Manage bookings, helpers, and customers with enterprise-grade TOTP multi-factor
              authentication.
            </p>
          </div>
        </section>

        {/* Right login section */}
        <section className="flex min-h-[580px] flex-col justify-center px-6 py-10 sm:px-10 md:px-12 lg:px-14">
          <div className="mb-8 md:hidden">
            <img
              alt="Dosth"
              className="h-14 w-14 rounded-xl object-contain"
              height={56}
              src="/dosth-logo.png"
              width={56}
            />

            <p className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">
              Dosth Admin
            </p>
          </div>

          <header className="mb-6">
            <p className="flex items-center gap-1.5 text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">
              <ShieldCheck className="h-4 w-4" />
              Secure administrator access
            </p>

            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              {headings[step]}
            </h1>

            <p className="mt-2 text-sm leading-6 text-slate-500">{descriptions[step]}</p>
          </header>

          {/* Recovery codes screen */}
          {step === 'recovery-codes' ? (
            <div className="space-y-5">
              <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                <div className="text-xs leading-5">
                  <p className="font-semibold text-amber-950">
                    Save these recovery codes immediately.
                  </p>
                  <p className="mt-0.5 text-amber-800">
                    Each code can only be used once. If you lose access to your authenticator app,
                    these codes are the only way to recover your account. They will never be shown
                    again.
                  </p>
                </div>
              </div>

              <ul
                aria-label="One-time recovery codes"
                className="grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3"
              >
                {recoveryCodes.map((recovery, idx) => (
                  <li
                    key={recovery}
                    className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-xs font-medium text-slate-800 shadow-sm"
                  >
                    <span>{recovery}</span>
                    <button
                      type="button"
                      onClick={() => void handleCopySingleCode(recovery, idx)}
                      title="Copy code"
                      className="rounded p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    >
                      {copiedCodeIndex === idx ? (
                        <Check className="h-3.5 w-3.5 text-green-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => void handleCopyAllCodes()}
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
                >
                  {copiedAllCodes ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-green-600" />
                      <span>Copied all!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-slate-500" />
                      <span>Copy all codes</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDownloadCodes}
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
                >
                  <Download className="h-3.5 w-3.5 text-slate-500" />
                  <span>Download (.txt)</span>
                </button>
              </div>

              <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50/50 p-3 hover:bg-slate-50">
                <input
                  type="checkbox"
                  id="saved-codes-ack"
                  checked={savedCodesAcknowledged}
                  onChange={(event) => setSavedCodesAcknowledged(event.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="select-none text-xs font-medium text-slate-700">
                  I have securely saved or downloaded my 10 recovery codes and understand they
                  cannot be viewed again.
                </span>
              </label>

              <button
                className={buttonClassName}
                onClick={restartLogin}
                type="button"
                disabled={!savedCodesAcknowledged}
              >
                Continue to sign in
              </button>
            </div>
          ) : (
            <form
              className="space-y-4"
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
                  <label className="block text-sm font-medium text-slate-700" htmlFor="username">
                    Admin username
                    <input
                      autoComplete="username"
                      autoFocus
                      className={fieldClassName}
                      disabled={isSubmitting || isRateLimited}
                      id="username"
                      name="username"
                      onChange={(event) => setUsername(event.target.value)}
                      placeholder="Enter your username"
                      required
                      value={username}
                    />
                  </label>

                  <label className="block text-sm font-medium text-slate-700" htmlFor="password">
                    Password
                    <span className="mt-2 flex rounded-xl border border-slate-300 focus-within:border-blue-600 focus-within:ring-4 focus-within:ring-blue-100">
                      <input
                        autoComplete="current-password"
                        className="min-w-0 flex-1 rounded-l-xl bg-transparent px-4 py-3.5 text-base text-slate-950 outline-none placeholder:text-slate-400 disabled:bg-slate-100"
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
                        className="rounded-r-xl px-3 text-xs font-medium text-slate-600 hover:text-slate-950 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-600 disabled:opacity-50"
                        disabled={isSubmitting || isRateLimited}
                        onClick={() => setShowPassword((visible) => !visible)}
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
                <div className="space-y-4">
                  <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="rounded-xl border border-slate-100 bg-white p-3 shadow-sm">
                      <QRCodeSVG
                        value={enrollment.otpAuthUri}
                        size={168}
                        level="M"
                        includeMargin={false}
                      />
                    </div>
                    <p className="mt-2 text-center text-xs font-medium text-slate-600">
                      Scan with Google Authenticator, Microsoft Authenticator, or 1Password
                    </p>
                  </div>

                  <div className="space-y-1 rounded-xl border border-blue-100 bg-blue-50/70 p-3">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold uppercase tracking-wide text-blue-900">
                        Manual Setup Key
                      </p>
                      <button
                        type="button"
                        onClick={() => void handleCopySecret()}
                        className="flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-900"
                      >
                        {copiedSecret ? (
                          <>
                            <Check className="h-3 w-3 text-green-600" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copy key</span>
                          </>
                        )}
                      </button>
                    </div>

                    <code className="block break-all rounded-lg border border-blue-100 bg-white px-2.5 py-1.5 font-mono text-xs text-slate-900">
                      {enrollment.secret}
                    </code>
                  </div>

                  <label
                    className="block text-sm font-medium text-slate-700"
                    htmlFor="enrollment-code"
                  >
                    Enter 6-digit Authenticator Code
                    <input
                      autoComplete="one-time-code"
                      autoFocus
                      className={fieldClassName}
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
                <label className="block text-sm font-medium text-slate-700" htmlFor="totp-code">
                  Authenticator code
                  <input
                    autoComplete="one-time-code"
                    autoFocus
                    className={fieldClassName}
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

              {/* Recovery code verification */}
              {step === 'recovery' && (
                <label className="block text-sm font-medium text-slate-700" htmlFor="recovery-code">
                  Recovery code
                  <input
                    autoComplete="one-time-code"
                    autoFocus
                    className={fieldClassName}
                    disabled={isSubmitting || isRateLimited}
                    id="recovery-code"
                    onChange={(event) => setRecoveryCode(event.target.value)}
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
                  disabled={isSubmitting || isRateLimited}
                  onClick={() => switchVerificationMethod('recovery')}
                  type="button"
                >
                  Use a recovery code instead
                </button>
              )}

              {step === 'recovery' && (
                <button
                  className="text-sm font-medium text-blue-700 hover:text-blue-800"
                  disabled={isSubmitting || isRateLimited}
                  onClick={() => switchVerificationMethod('totp')}
                  type="button"
                >
                  Use authenticator code instead
                </button>
              )}

              {/* Error message and rate-limit countdown */}
              {errorMessage && (
                <div
                  aria-live="polite"
                  className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800"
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
                className={buttonClassName}
                disabled={isSubmitting || isRateLimited}
                type="submit"
              >
                {isSubmitting
                  ? 'Please wait…'
                  : isRateLimited
                    ? `Please wait (${Math.ceil(retryAfterSeconds / 60)} min)`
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
