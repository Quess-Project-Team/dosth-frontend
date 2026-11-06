export const ENDPOINTS = {
  auth: {
    adminLogin: '/admin/auth/login',
    enrollAdminTotp: '/admin/auth/totp/enroll',
    verifyAdminTotpEnrollment: '/admin/auth/totp/enroll/verify',
    verifyAdminTotp: '/admin/auth/totp/verify',
    verifyAdminRecovery: '/admin/auth/recovery/verify',
    refresh: '/admin/auth/refresh',
    logout: '/admin/auth/logout',
  },
}