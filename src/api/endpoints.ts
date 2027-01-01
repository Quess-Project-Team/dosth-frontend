// export const ENDPOINTS = {
//   auth: {
//     adminLogin: '/api/v1/admin/auth/login',
//     enrollAdminTotp: '/api/v1/admin/auth/totp/enroll',
//     verifyAdminTotpEnrollment: '/api/v1/admin/auth/totp/enroll/verify',
//     verifyAdminTotp: '/api/v1/admin/auth/totp/verify',
//     verifyAdminRecovery: '/api/v1/admin/auth/recovery/verify',
//     refresh: '/api/v1/admin/auth/refresh',
//     logout: '/api/v1/admin/auth/logout',
//     me: '/api/v1/admin/auth/me',

//     profilePicture: '/api/v1/admin/auth/me/profile-picture',

//     changePassword: '/api/v1/admin/auth/change-password',
//   },
//   dashboard: '/api/v1/admin/dashboard',
//   helpers: {
//     list: '/api/v1/admin/helpers',
//     detail: (id: string | number) => `/api/v1/admin/helpers/${id}`,
//   },
//   customers: {
//     list: '/api/v1/admin/customers',
//     summary: '/api/v1/admin/customers/summary',
//     detail: (id: string | number) => `/api/v1/admin/customers/${id}`,
//     update: (id: string | number) => `/api/v1/admin/customers/${id}`,
//     status: (id: string | number) => `/api/v1/admin/customers/${id}/status`,
//     block: (id: string | number) => `/api/v1/admin/customers/${id}/block`,
//     unblock: (id: string | number) => `/api/v1/admin/customers/${id}/unblock`,
//   },
//   kyc: {
//     applications: '/api/v1/admin/kyc/applications',
//     helperKyc: (id: string | number) => `/api/v1/admin/helpers/${id}/kyc`,
//     documentContent: (helperId: string | number, docId: string | number) =>
//       `/api/v1/admin/helpers/${helperId}/kyc/documents/${docId}/content`,
//     review: (id: string | number) => `/api/v1/admin/helpers/${id}/kyc/review`,
//     decision: (id: string | number) => `/api/v1/admin/helpers/${id}/kyc/decision`,
//     history: (id: string | number) => `/api/v1/admin/helpers/${id}/kyc/history`,
//   },
//   bookings: {
//     list: '/api/v1/admin/bookings',
//     detail: (id: string | number) => `/api/v1/admin/bookings/${id}`,
//   },
//   categories: {
//     list: '/api/v1/admin/categories',
//     create: '/api/v1/admin/categories',
//     update: (id: string | number) => `/api/v1/admin/categories/${id}`,
//     delete: (id: string | number) => `/api/v1/admin/categories/${id}`,
//     rates: (id: string | number) => `/api/v1/admin/categories/${id}/rates`,
//     publishRate: (id: string | number) => `/api/v1/admin/categories/${id}/rates`,
//     image: (id: string | number) => `/api/v1/admin/categories/${id}/image`,
//     publicImage: (id: string | number) => `/api/v1/catalog-media/categories/${id}/image`,
//     tasks: (id: string | number) => `/api/v1/admin/categories/${id}/tasks`,
//     task: (categoryId: string | number, taskId: string | number) =>
//       `/api/v1/admin/categories/${categoryId}/tasks/${taskId}`,
//     taskImage: (categoryId: string | number, taskId: string | number) =>
//       `/api/v1/admin/categories/${categoryId}/tasks/${taskId}/image`,
//     publicTaskImage: (taskId: string | number) => `/api/v1/catalog-media/tasks/${taskId}/image`,
//   },
//   serviceConfigurations: {
//     list: '/api/v1/admin/service-configurations',
//     detail: (categoryId: string | number, taskId: string | number) =>
//       `/api/v1/admin/service-configurations/${categoryId}/${taskId}`,
//     createDraft: (categoryId: string | number, taskId: string | number) =>
//       `/api/v1/admin/service-configurations/${categoryId}/${taskId}/drafts`,
//     editDraft: (categoryId: string | number, taskId: string | number, revision: number) =>
//       `/api/v1/admin/service-configurations/${categoryId}/${taskId}/drafts/${revision}`,
//     publish: (categoryId: string | number, taskId: string | number, revision: number) =>
//       `/api/v1/admin/service-configurations/${categoryId}/${taskId}/revisions/${revision}/publish`,
//     deactivate: (categoryId: string | number, taskId: string | number) =>
//       `/api/v1/admin/service-configurations/${categoryId}/${taskId}/deactivate`,
//   },
//   promotions: {
//     banners: '/api/v1/admin/promotions/banners',
//     banner: (id: string | number) => `/api/v1/admin/promotions/banners/${id}`,
//     bannerImage: (id: string | number) => `/api/v1/admin/promotions/banners/${id}/image`,
//     publicBanner: (id: string | number) => `/api/v1/promotions/banners/${id}/image`,
//     offers: '/api/v1/admin/promotions/offers',
//     offer: (id: string | number) => `/api/v1/admin/promotions/offers/${id}`,
//     redemptions: (id: string | number) => `/api/v1/admin/promotions/offers/${id}/redemptions`,
//   },
//   payments: {
//     list: '/api/v1/admin/payments',
//   },
//   disputes: {
//     list: '/api/v1/admin/disputes',
//     detail: (id: string | number) => `/api/v1/admin/disputes/${id}`,
//     update: (id: string | number) => `/api/v1/admin/disputes/${id}`,
//   },
//   auditLogs: {
//     list: '/api/v1/admin/audit-logs',
//   },
//   reports: {
//     get: '/api/v1/admin/reports',
//   },
//   admins: {
//     list: '/api/v1/admin/admins',
//     create: '/api/v1/admin/admins',
//     deactivate: (userId: number | string) => `/api/v1/admin/admins/${userId}/deactivate`,
//     reactivate: (userId: number | string) => `/api/v1/admin/admins/${userId}/reactivate`,
//     delete: (userId: number | string) => `/api/v1/admin/admins/${userId}`,
//     resetPassword: (userId: number | string) => `/api/v1/admin/admins/${userId}/reset-password`,
//   },
//   legal: {
//     list: '/api/v1/admin/legal',
//     update: (audience: string, type: string) => `/api/v1/admin/legal/${audience}/${type}`,
//   },
// }

// export const ENDPOINTS = {
//   auth: {
//     adminLogin: '/api/v1/admin/auth/login',
//     enrollAdminTotp: '/api/v1/admin/auth/totp/enroll',
//     verifyAdminTotpEnrollment: '/api/v1/admin/auth/totp/enroll/verify',
//     verifyAdminTotp: '/api/v1/admin/auth/totp/verify',
//     verifyAdminRecovery: '/api/v1/admin/auth/recovery/verify',
//     refresh: '/api/v1/admin/auth/refresh',
//     logout: '/api/v1/admin/auth/logout',
//     me: '/api/v1/admin/auth/me',
//     profilePicture: '/api/v1/admin/auth/me/profile-picture',
//     changePassword: '/api/v1/admin/auth/change-password',
//   },

//   dashboard: '/api/v1/admin/dashboard',

//   helpers: {
//     list: '/api/v1/admin/helpers',
//     detail: (id: string | number) => `/api/v1/admin/helpers/${id}`,
//   },

//   customers: {
//     list: '/api/v1/admin/customers',
//     summary: '/api/v1/admin/customers/summary',
//     detail: (id: string | number) => `/api/v1/admin/customers/${id}`,
//     status: (id: string | number) => `/api/v1/admin/customers/${id}/status`,
//     block: (id: string | number) => `/api/v1/admin/customers/${id}/block`,
//     unblock: (id: string | number) => `/api/v1/admin/customers/${id}/unblock`,
//   },

//   kyc: {
//     applications: '/api/v1/admin/kyc/applications',
//     helperKyc: (id: string | number) => `/api/v1/admin/helpers/${id}/kyc`,
//     documentContent: (helperId: string | number, docId: string | number) =>
//       `/api/v1/admin/helpers/${helperId}/kyc/documents/${docId}/content`,
//     review: (id: string | number) => `/api/v1/admin/helpers/${id}/kyc/review`,
//     decision: (id: string | number) => `/api/v1/admin/helpers/${id}/kyc/decision`,
//     history: (id: string | number) => `/api/v1/admin/helpers/${id}/kyc/history`,
//   },

//   bookings: {
//     list: '/api/v1/admin/bookings',
//     detail: (id: string | number) => `/api/v1/admin/bookings/${id}`,
//   },

//   categories: {
//     list: '/api/v1/admin/categories',
//     create: '/api/v1/admin/categories',
//     update: (id: string | number) => `/api/v1/admin/categories/${id}`,
//     delete: (id: string | number) => `/api/v1/admin/categories/${id}`,
//     rates: (id: string | number) => `/api/v1/admin/categories/${id}/rates`,
//     publishRate: (id: string | number) => `/api/v1/admin/categories/${id}/rates`,
//     image: (id: string | number) => `/api/v1/admin/categories/${id}/image`,
//     publicImage: (id: string | number) => `/api/v1/catalog-media/categories/${id}/image`,
//     tasks: (id: string | number) => `/api/v1/admin/categories/${id}/tasks`,
//     task: (categoryId: string | number, taskId: string | number) =>
//       `/api/v1/admin/categories/${categoryId}/tasks/${taskId}`,
//     taskImage: (categoryId: string | number, taskId: string | number) =>
//       `/api/v1/admin/categories/${categoryId}/tasks/${taskId}/image`,
//     publicTaskImage: (taskId: string | number) =>
//       `/api/v1/catalog-media/tasks/${taskId}/image`,
//   },

//   serviceConfigurations: {
//     list: '/api/v1/admin/service-configurations',
//     detail: (categoryId: string | number, taskId: string | number) =>
//       `/api/v1/admin/service-configurations/${categoryId}/${taskId}`,
//     createDraft: (categoryId: string | number, taskId: string | number) =>
//       `/api/v1/admin/service-configurations/${categoryId}/${taskId}/drafts`,
//     editDraft: (categoryId: string | number, taskId: string | number, revision: number) =>
//       `/api/v1/admin/service-configurations/${categoryId}/${taskId}/drafts/${revision}`,
//     publish: (categoryId: string | number, taskId: string | number, revision: number) =>
//       `/api/v1/admin/service-configurations/${categoryId}/${taskId}/revisions/${revision}/publish`,
//     deactivate: (categoryId: string | number, taskId: string | number) =>
//       `/api/v1/admin/service-configurations/${categoryId}/${taskId}/deactivate`,
//   },

//   promotions: {
//     banners: '/api/v1/admin/promotions/banners',
//     banner: (id: string | number) => `/api/v1/admin/promotions/banners/${id}`,
//     bannerImage: (id: string | number) => `/api/v1/admin/promotions/banners/${id}/image`,
//     publicBanner: (id: string | number) => `/api/v1/promotions/banners/${id}/image`,
//     offers: '/api/v1/admin/promotions/offers',
//     offer: (id: string | number) => `/api/v1/admin/promotions/offers/${id}`,
//     redemptions: (id: string | number) =>
//       `/api/v1/admin/promotions/offers/${id}/redemptions`,
//   },

//   payments: {
//     list: '/api/v1/admin/payments',
//   },

//   disputes: {
//     list: '/api/v1/admin/disputes',
//     detail: (id: string | number) => `/api/v1/admin/disputes/${id}`,
//     update: (id: string | number) => `/api/v1/admin/disputes/${id}`,
//   },

//   auditLogs: {
//     list: '/api/v1/admin/audit-logs',
//   },

//   reports: {
//     get: '/api/v1/admin/reports',
//   },

//   admins: {
//     list: '/api/v1/admin/admins',
//     create: '/api/v1/admin/admins',
//     deactivate: (userId: number | string) =>
//       `/api/v1/admin/admins/${userId}/deactivate`,
//     reactivate: (userId: number | string) =>
//       `/api/v1/admin/admins/${userId}/reactivate`,
//     delete: (userId: number | string) => `/api/v1/admin/admins/${userId}`,
//     resetPassword: (userId: number | string) =>
//       `/api/v1/admin/admins/${userId}/reset-password`,
//   },

//   legal: {
//     list: '/api/v1/admin/legal',
//     update: (audience: string, type: string) =>
//       `/api/v1/admin/legal/${audience}/${type}`,
//   },
// }

// export const ENDPOINTS = {
//   // ---------------------------------------------------------------------------
//   // Authentication
//   // ---------------------------------------------------------------------------

//   auth: {
//     adminLogin: '/api/v1/admin/auth/login',
//     enrollAdminTotp: '/api/v1/admin/auth/totp/enroll',
//     verifyAdminTotpEnrollment: '/api/v1/admin/auth/totp/enroll/verify',
//     verifyAdminTotp: '/api/v1/admin/auth/totp/verify',
//     verifyAdminRecovery: '/api/v1/admin/auth/recovery/verify',
//     refresh: '/api/v1/admin/auth/refresh',
//     logout: '/api/v1/admin/auth/logout',
//     me: '/api/v1/admin/auth/me',
//     profilePicture: '/api/v1/admin/auth/me/profile-picture',
//     changePassword: '/api/v1/admin/auth/change-password',
//   },

//   // ---------------------------------------------------------------------------
//   // Dashboard
//   // ---------------------------------------------------------------------------

//   dashboard: '/api/v1/admin/dashboard',

//   // ---------------------------------------------------------------------------
//   // Helpers
//   // ---------------------------------------------------------------------------

//   helpers: {
//     list: '/api/v1/admin/helpers',
//     detail: (id: string | number) => `/api/v1/admin/helpers/${id}`,
//   },

//   // ---------------------------------------------------------------------------
//   // Customers
//   // ---------------------------------------------------------------------------

//   customers: {
//     list: '/api/v1/admin/customers',
//     summary: '/api/v1/admin/customers/summary',
//     detail: (id: string | number) => `/api/v1/admin/customers/${id}`,
//     status: (id: string | number) => `/api/v1/admin/customers/${id}/status`,
//     block: (id: string | number) => `/api/v1/admin/customers/${id}/block`,
//     unblock: (id: string | number) => `/api/v1/admin/customers/${id}/unblock`,
//   },

//   // ---------------------------------------------------------------------------
//   // KYC
//   // ---------------------------------------------------------------------------

//   kyc: {
//     applications: '/api/v1/admin/kyc/applications',

//     helperKyc: (id: string | number) => `/api/v1/admin/helpers/${id}/kyc`,

//     documentContent: (helperId: string | number, docId: string | number) =>
//       `/api/v1/admin/helpers/${helperId}/kyc/documents/${docId}/content`,

//     review: (id: string | number) => `/api/v1/admin/helpers/${id}/kyc/review`,

//     decision: (id: string | number) => `/api/v1/admin/helpers/${id}/kyc/decision`,

//     history: (id: string | number) => `/api/v1/admin/helpers/${id}/kyc/history`,
//   },

//   // ---------------------------------------------------------------------------
//   // Bookings
//   // ---------------------------------------------------------------------------

//   bookings: {
//     list: '/api/v1/admin/bookings',
//     detail: (id: string | number) => `/api/v1/admin/bookings/${id}`,
//   },

//   // ---------------------------------------------------------------------------
//   // Categories
//   // ---------------------------------------------------------------------------

//   categories: {
//     list: '/api/v1/admin/categories',
//     create: '/api/v1/admin/categories',

//     update: (id: string | number) => `/api/v1/admin/categories/${id}`,

//     delete: (id: string | number) => `/api/v1/admin/categories/${id}`,

//     rates: (id: string | number) => `/api/v1/admin/categories/${id}/rates`,

//     publishRate: (id: string | number) => `/api/v1/admin/categories/${id}/rates`,

//     image: (id: string | number) => `/api/v1/admin/categories/${id}/image`,

//     publicImage: (id: string | number) => `/api/v1/catalog-media/categories/${id}/image`,

//     tasks: (id: string | number) => `/api/v1/admin/categories/${id}/tasks`,

//     task: (categoryId: string | number, taskId: string | number) =>
//       `/api/v1/admin/categories/${categoryId}/tasks/${taskId}`,

//     taskImage: (categoryId: string | number, taskId: string | number) =>
//       `/api/v1/admin/categories/${categoryId}/tasks/${taskId}/image`,

//     publicTaskImage: (taskId: string | number) => `/api/v1/catalog-media/tasks/${taskId}/image`,
//   },

//   // ---------------------------------------------------------------------------
//   // Service configurations
//   // ---------------------------------------------------------------------------

//   serviceConfigurations: {
//     list: '/api/v1/admin/service-configurations',

//     detail: (categoryId: string | number, taskId: string | number) =>
//       `/api/v1/admin/service-configurations/${categoryId}/${taskId}`,

//     createDraft: (categoryId: string | number, taskId: string | number) =>
//       `/api/v1/admin/service-configurations/${categoryId}/${taskId}/drafts`,

//     editDraft: (categoryId: string | number, taskId: string | number, revision: number) =>
//       `/api/v1/admin/service-configurations/${categoryId}/${taskId}/drafts/${revision}`,

//     publish: (categoryId: string | number, taskId: string | number, revision: number) =>
//       `/api/v1/admin/service-configurations/${categoryId}/${taskId}/revisions/${revision}/publish`,

//     deactivate: (categoryId: string | number, taskId: string | number) =>
//       `/api/v1/admin/service-configurations/${categoryId}/${taskId}/deactivate`,
//   },

//   // ---------------------------------------------------------------------------
//   // Promotions and booking offers
//   // ---------------------------------------------------------------------------

//   promotions: {
//     banners: '/api/v1/admin/promotions/banners',

//     banner: (id: string | number) => `/api/v1/admin/promotions/banners/${id}`,

//     bannerImage: (id: string | number) => `/api/v1/admin/promotions/banners/${id}/image`,

//     publicBanner: (id: string | number) => `/api/v1/promotions/banners/${id}/image`,

//     offers: '/api/v1/admin/promotions/offers',

//     offer: (id: string | number) => `/api/v1/admin/promotions/offers/${id}`,

//     redemptions: (id: string | number) => `/api/v1/admin/promotions/offers/${id}/redemptions`,
//   },

//   // ---------------------------------------------------------------------------
//   // Payments
//   // ---------------------------------------------------------------------------

//   payments: {
//     list: '/api/v1/admin/payments',
//   },

//   // ---------------------------------------------------------------------------
//   // Disputes
//   // ---------------------------------------------------------------------------

//   disputes: {
//     list: '/api/v1/admin/disputes',

//     detail: (id: string | number) => `/api/v1/admin/disputes/${id}`,

//     update: (id: string | number) => `/api/v1/admin/disputes/${id}`,
//   },

//   // ---------------------------------------------------------------------------
//   // Audit logs
//   // ---------------------------------------------------------------------------

//   auditLogs: {
//     list: '/api/v1/admin/audit-logs',
//   },

//   // ---------------------------------------------------------------------------
//   // Reports
//   // ---------------------------------------------------------------------------

//   reports: {
//     get: '/api/v1/admin/reports',
//   },

//   // ---------------------------------------------------------------------------
//   // Admins
//   // ---------------------------------------------------------------------------

//   admins: {
//     list: '/api/v1/admin/admins',
//     create: '/api/v1/admin/admins',

//     deactivate: (userId: number | string) => `/api/v1/admin/admins/${userId}/deactivate`,

//     reactivate: (userId: number | string) => `/api/v1/admin/admins/${userId}/reactivate`,

//     delete: (userId: number | string) => `/api/v1/admin/admins/${userId}`,

//     resetPassword: (userId: number | string) => `/api/v1/admin/admins/${userId}/reset-password`,
//   },

//   // ---------------------------------------------------------------------------
//   // Legal
//   // ---------------------------------------------------------------------------

//   legal: {
//     list: '/api/v1/admin/legal',

//     update: (audience: string, type: string) => `/api/v1/admin/legal/${audience}/${type}`,
//   },
// }

export const ENDPOINTS = {
  // ---------------------------------------------------------------------------
  // Authentication
  // ---------------------------------------------------------------------------

  auth: {
    adminLogin: '/api/v1/admin/auth/login',
    enrollAdminTotp: '/api/v1/admin/auth/totp/enroll',
    verifyAdminTotpEnrollment: '/api/v1/admin/auth/totp/enroll/verify',
    verifyAdminTotp: '/api/v1/admin/auth/totp/verify',
    verifyAdminRecovery: '/api/v1/admin/auth/recovery/verify',
    refresh: '/api/v1/admin/auth/refresh',
    logout: '/api/v1/admin/auth/logout',
    me: '/api/v1/admin/auth/me',
    profilePicture: '/api/v1/admin/auth/me/profile-picture',
    changePassword: '/api/v1/admin/auth/change-password',
  },

  // ---------------------------------------------------------------------------
  // Dashboard
  // ---------------------------------------------------------------------------

  dashboard: '/api/v1/admin/dashboard',

  // ---------------------------------------------------------------------------
  // Helpers
  // ---------------------------------------------------------------------------

  helpers: {
    list: '/api/v1/admin/helpers',

    detail: (id: string | number) => `/api/v1/admin/helpers/${id}`,

    reactivate: (id: string | number) => `/api/v1/admin/helpers/${id}/reactivate`,
  },

  // ---------------------------------------------------------------------------
  // Customers
  // ---------------------------------------------------------------------------

  customers: {
    list: '/api/v1/admin/customers',
    summary: '/api/v1/admin/customers/summary',
    detail: (id: string | number) => `/api/v1/admin/customers/${id}`,
    status: (id: string | number) => `/api/v1/admin/customers/${id}/status`,
    block: (id: string | number) => `/api/v1/admin/customers/${id}/block`,
    unblock: (id: string | number) => `/api/v1/admin/customers/${id}/unblock`,
  },

  // ---------------------------------------------------------------------------
  // KYC
  // ---------------------------------------------------------------------------

  kyc: {
    applications: '/api/v1/admin/kyc/applications',

    helperKyc: (id: string | number) => `/api/v1/admin/helpers/${id}/kyc`,

    documentContent: (helperId: string | number, docId: string | number) =>
      `/api/v1/admin/helpers/${helperId}/kyc/documents/${docId}/content`,

    review: (id: string | number) => `/api/v1/admin/helpers/${id}/kyc/review`,

    decision: (id: string | number) => `/api/v1/admin/helpers/${id}/kyc/decision`,

    history: (id: string | number) => `/api/v1/admin/helpers/${id}/kyc/history`,
  },

  // ---------------------------------------------------------------------------
  // Bookings
  // ---------------------------------------------------------------------------

  bookings: {
    list: '/api/v1/admin/bookings',
    detail: (id: string | number) => `/api/v1/admin/bookings/${id}`,

    cancellationWaiver: (id: string | number) =>
      `/api/v1/admin/bookings/${id}/cancellation-waivers`,
  },

  // ---------------------------------------------------------------------------
  // Categories
  // ---------------------------------------------------------------------------

  categories: {
    list: '/api/v1/admin/categories',
    create: '/api/v1/admin/categories',

    update: (id: string | number) => `/api/v1/admin/categories/${id}`,

    delete: (id: string | number) => `/api/v1/admin/categories/${id}`,

    rates: (id: string | number) => `/api/v1/admin/categories/${id}/rates`,

    publishRate: (id: string | number) => `/api/v1/admin/categories/${id}/rates`,

    image: (id: string | number) => `/api/v1/admin/categories/${id}/image`,

    publicImage: (id: string | number) => `/api/v1/catalog-media/categories/${id}/image`,

    tasks: (id: string | number) => `/api/v1/admin/categories/${id}/tasks`,

    task: (categoryId: string | number, taskId: string | number) =>
      `/api/v1/admin/categories/${categoryId}/tasks/${taskId}`,

    taskImage: (categoryId: string | number, taskId: string | number) =>
      `/api/v1/admin/categories/${categoryId}/tasks/${taskId}/image`,

    publicTaskImage: (taskId: string | number) => `/api/v1/catalog-media/tasks/${taskId}/image`,
  },

  // ---------------------------------------------------------------------------
  // Service configurations
  // ---------------------------------------------------------------------------

  /* serviceConfigurations: {
    list: '/api/v1/admin/service-configurations',

    detail: (categoryId: string | number, taskId: string | number) =>
      `/api/v1/admin/service-configurations/${categoryId}/${taskId}`,

    createDraft: (categoryId: string | number, taskId: string | number) =>
      `/api/v1/admin/service-configurations/${categoryId}/${taskId}/drafts`,

    editDraft: (categoryId: string | number, taskId: string | number, revision: number) =>
      `/api/v1/admin/service-configurations/${categoryId}/${taskId}/drafts/${revision}`,

    publish: (categoryId: string | number, taskId: string | number, revision: number) =>
      `/api/v1/admin/service-configurations/${categoryId}/${taskId}/revisions/${revision}/publish`,

    deactivate: (categoryId: string | number, taskId: string | number) =>
      `/api/v1/admin/service-configurations/${categoryId}/${taskId}/deactivate`,
  }, */
  serviceConfigurations: {
    list: '/api/v1/admin/service-configurations',

    detail: (categoryId: string | number, taskId: string | number) =>
      `/api/v1/admin/service-configurations/${categoryId}/${taskId}`,

    createDraft: (categoryId: string | number, taskId: string | number) =>
      `/api/v1/admin/service-configurations/${categoryId}/${taskId}/drafts`,

    editDraft: (
      categoryId: string | number,
      taskId: string | number,
      revisionId: string | number,
    ) => `/api/v1/admin/service-configurations/${categoryId}/${taskId}/drafts/${revisionId}`,

    publish: (categoryId: string | number, taskId: string | number, revisionId: string | number) =>
      `/api/v1/admin/service-configurations/${categoryId}/${taskId}/revisions/${revisionId}/publish`,

    deactivate: (categoryId: string | number, taskId: string | number) =>
      `/api/v1/admin/service-configurations/${categoryId}/${taskId}/deactivate`,
  },
  // ---------------------------------------------------------------------------
  // Promotions and booking offers
  // ---------------------------------------------------------------------------

  promotions: {
    banners: '/api/v1/admin/promotions/banners',

    banner: (id: string | number) => `/api/v1/admin/promotions/banners/${id}`,

    bannerImage: (id: string | number) => `/api/v1/admin/promotions/banners/${id}/image`,

    publicBanner: (id: string | number) => `/api/v1/promotions/banners/${id}/image`,

    offers: '/api/v1/admin/promotions/offers',

    offer: (id: string | number) => `/api/v1/admin/promotions/offers/${id}`,

    redemptions: (id: string | number) => `/api/v1/admin/promotions/offers/${id}/redemptions`,
  },

  // ---------------------------------------------------------------------------
  // Payments
  // ---------------------------------------------------------------------------

  payments: {
    list: '/api/v1/admin/payments',
  },

  // ---------------------------------------------------------------------------
  // Disputes
  // ---------------------------------------------------------------------------

  disputes: {
    list: '/api/v1/admin/disputes',

    detail: (id: string | number) => `/api/v1/admin/disputes/${id}`,

    update: (id: string | number) => `/api/v1/admin/disputes/${id}`,
  },

  // ---------------------------------------------------------------------------
  // Audit logs
  // ---------------------------------------------------------------------------

  auditLogs: {
    list: '/api/v1/admin/audit-logs',
  },

  // ---------------------------------------------------------------------------
  // Reports
  // ---------------------------------------------------------------------------

  reports: {
    get: '/api/v1/admin/reports',
  },

  // ---------------------------------------------------------------------------
  // Admins
  // ---------------------------------------------------------------------------

  admins: {
    list: '/api/v1/admin/admins',
    create: '/api/v1/admin/admins',

    deactivate: (userId: number | string) => `/api/v1/admin/admins/${userId}/deactivate`,

    reactivate: (userId: number | string) => `/api/v1/admin/admins/${userId}/reactivate`,

    delete: (userId: number | string) => `/api/v1/admin/admins/${userId}`,

    resetPassword: (userId: number | string) => `/api/v1/admin/admins/${userId}/reset-password`,
  },

  // ---------------------------------------------------------------------------
  // Legal
  // ---------------------------------------------------------------------------

  legal: {
    list: '/api/v1/admin/legal',

    update: (audience: string, type: string) => `/api/v1/admin/legal/${audience}/${type}`,
  },
}
