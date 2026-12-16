export const ENDPOINTS = {
  auth: {
    adminLogin: '/api/v1/admin/auth/login',
    enrollAdminTotp: '/api/v1/admin/auth/totp/enroll',
    verifyAdminTotpEnrollment: '/api/v1/admin/auth/totp/enroll/verify',
    verifyAdminTotp: '/api/v1/admin/auth/totp/verify',
    verifyAdminRecovery: '/api/v1/admin/auth/recovery/verify',
    refresh: '/api/v1/admin/auth/refresh',
    logout: '/api/v1/admin/auth/logout',
    me: '/api/v1/admin/auth/me',
    changePassword: '/api/v1/admin/auth/change-password',
  },
  dashboard: '/api/v1/admin/dashboard',
  helpers: {
    list: '/api/v1/admin/helpers',
    detail: (id: string | number) => `/api/v1/admin/helpers/${id}`,
  },
  customers: {
    list: '/api/v1/admin/customers',
    summary: '/api/v1/admin/customers/summary',
    detail: (id: string | number) => `/api/v1/admin/customers/${id}`,
    update: (id: string | number) => `/api/v1/admin/customers/${id}`,
    status: (id: string | number) => `/api/v1/admin/customers/${id}/status`,
    block: (id: string | number) => `/api/v1/admin/customers/${id}/block`,
    unblock: (id: string | number) => `/api/v1/admin/customers/${id}/unblock`,
  },
  kyc: {
    applications: '/api/v1/admin/kyc/applications',
    helperKyc: (id: string | number) => `/api/v1/admin/helpers/${id}/kyc`,
    documentContent: (helperId: string | number, docId: string | number) =>
      `/api/v1/admin/helpers/${helperId}/kyc/documents/${docId}/content`,
    review: (id: string | number) => `/api/v1/admin/helpers/${id}/kyc/review`,
    decision: (id: string | number) => `/api/v1/admin/helpers/${id}/kyc/decision`,
    history: (id: string | number) => `/api/v1/admin/helpers/${id}/kyc/history`,
  },
  bookings: {
    list: '/api/v1/admin/bookings',
    detail: (id: string | number) => `/api/v1/admin/bookings/${id}`,
  },
  categories: {
    list: '/api/v1/admin/categories',
    create: '/api/v1/admin/categories',
    update: (id: string | number) => `/api/v1/admin/categories/${id}`,
    delete: (id: string | number) => `/api/v1/admin/categories/${id}`,
    rates: (id: string | number) => `/api/v1/admin/categories/${id}/rates`,
    publishRate: (id: string | number) => `/api/v1/admin/categories/${id}/rates`,
  },
  payments: {
    list: '/api/v1/admin/payments',
  },
  disputes: {
    list: '/api/v1/admin/disputes',
    detail: (id: string | number) => `/api/v1/admin/disputes/${id}`,
    update: (id: string | number) => `/api/v1/admin/disputes/${id}`,
  },
  auditLogs: {
    list: '/api/v1/admin/audit-logs',
  },
  reports: {
    get: '/api/v1/admin/reports',
  },
  admins: {
    list: '/api/v1/admin/admins',
    create: '/api/v1/admin/admins',
    deactivate: (userId: number | string) => `/api/v1/admin/admins/${userId}/deactivate`,
    reactivate: (userId: number | string) => `/api/v1/admin/admins/${userId}/reactivate`,
    delete: (userId: number | string) => `/api/v1/admin/admins/${userId}`,
    resetPassword: (userId: number | string) => `/api/v1/admin/admins/${userId}/reset-password`,
  },
  legal: {
    list: '/api/v1/admin/legal',
    update: (audience: string, type: string) => `/api/v1/admin/legal/${audience}/${type}`,
  },
}
