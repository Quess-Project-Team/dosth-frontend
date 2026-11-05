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
  challengeToken: string
  mfaRequired: true
}

export interface AdminAuthUser {
  id: number | string
  username: string
  role: 'ADMIN'
}

export interface AdminLoginResponse {
  accessToken: string
  refreshToken: string
  user: AdminAuthUser
}

export interface VerifyAdminTotpRequest {
  challengeToken: string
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