// export interface LoginRequest { email: string; password: string; }
// export interface AuthUser { id: string; name: string; role: string; }
export type UserRole = 'CUSTOMER' | 'HELPER' | 'ADMIN'

export interface AuthUser {
  id: number
  phone: string
  role: UserRole
}

export interface AdminLoginRequest {
  username: string
  password: string
}

export interface AdminLoginChallenge {
  challenge: string
  nextStep: 'TOTP_ENROLLMENT' | 'TOTP_VERIFICATION'
  expiresInSeconds: number
}

export interface AdminTotpEnrollmentRequest {
  challenge: string
}

export interface AdminTotpEnrollment {
  secret: string
  otpAuthUri: string
  nextStep: 'VERIFY_TOTP'
}

export interface AdminTotpEnrollmentVerifyRequest {
  challenge: string
  code: string
}

export interface AdminTotpEnrollmentVerifyResponse {
  message: string
  recoveryCodes: string[]
}

export interface AdminTotpVerifyRequest {
  challenge: string
  code: string
}

export interface AdminRecoveryVerifyRequest {
  challenge: string
  recoveryCode: string
}

export interface AdminTokenResponse {
  accessToken: string
  refreshToken: string
  tokenType: string
  expiresIn: number
  mustChangePassword?: boolean
}

export interface AdminRefreshTokenRequest {
  refreshToken: string
}

export interface AdminLogoutRequest {
  refreshToken: string
}

export interface AdminChangePasswordRequest {
  username: string
  currentPassword: string
  newPassword: string
  totpCode: string
}

export interface RequestOtpRequest {
  phone: string
}

export interface VerifyOtpRequest extends RequestOtpRequest {
  otp: string
}

export interface LoginResponse {
  accessToken: string
  refreshToken: string
  user: AuthUser
}
