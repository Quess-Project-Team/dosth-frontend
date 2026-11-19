export const ENDPOINTS = {
  auth: {
    adminLogin: '/api/v1/admin/auth/login',
    enrollAdminTotp: '/api/v1/admin/auth/totp/enroll',
    verifyAdminTotpEnrollment: '/api/v1/admin/auth/totp/enroll/verify',
    verifyAdminTotp: '/api/v1/admin/auth/totp/verify',
    verifyAdminRecovery: '/api/v1/admin/auth/recovery/verify',
    refresh: '/api/v1/admin/auth/refresh',
    logout: '/api/v1/admin/auth/logout',
  },
  helpers: {
    list: '/api/v1/admin/helpers',
    detail: (id: string | number) => `/api/v1/admin/helpers/${id}`,
  },
}
