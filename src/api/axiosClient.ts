import axios, { type InternalAxiosRequestConfig } from 'axios'
import { API_BASE_URL } from './apiBaseUrl'
import { tokenStorage } from '../utils/tokenStorage'
import { ENDPOINTS } from './endpoints'
import type { AdminTokenResponse } from '../types/auth.types'

declare module 'axios' {
  interface InternalAxiosRequestConfig {
    adminRefreshAttempted?: boolean
  }
}

const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

const unauthenticatedAuthEndpoints = [
  ENDPOINTS.auth.adminLogin,
  ENDPOINTS.auth.enrollAdminTotp,
  ENDPOINTS.auth.verifyAdminTotpEnrollment,
  ENDPOINTS.auth.verifyAdminTotp,
  ENDPOINTS.auth.verifyAdminRecovery,
  ENDPOINTS.auth.refresh,
]

function isUnauthenticatedEndpoint(url?: string): boolean {
  if (!url) return false
  return unauthenticatedAuthEndpoints.some((endpoint) => url.includes(endpoint))
}

function isMustChangePasswordEndpoint(url?: string): boolean {
  if (!url) return false
  return [
    ENDPOINTS.auth.verifyAdminTotp,
    ENDPOINTS.auth.verifyAdminRecovery,
    ENDPOINTS.auth.refresh,
    ENDPOINTS.auth.me,
    ENDPOINTS.auth.changePassword,
  ].some((endpoint) => url.includes(endpoint))
}

function getErrorCode(error: unknown): string | null {
  if (!axios.isAxiosError(error)) return null
  const data = error.response?.data
  if (typeof data !== 'object' || data === null || !('code' in data)) return null
  return typeof data.code === 'string' ? data.code : null
}

function redirectToLogin(message: string) {
  tokenStorage.clear()
  window.alert(message)
  if (!window.location.pathname.includes('/login')) {
    window.location.href = '/login'
  }
}

// axiosClient.interceptors.request.use((config) => {
//   if (isUnauthenticatedEndpoint(config.url)) {
//     config.headers.delete('Authorization')
//     return config
//   }

//   const token = tokenStorage.getAccessToken()
//   if (token) config.headers.Authorization = `Bearer ${token}`
//   return config
// })

axiosClient.interceptors.request.use((config) => {
  // Allow browser/Axios to set the correct multipart boundary
  if (config.data instanceof FormData) {
    config.headers.delete('Content-Type')
  }

  if (isUnauthenticatedEndpoint(config.url)) {
    config.headers.delete('Authorization')
    return config
  }

  const token = tokenStorage.getAccessToken()

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

let refreshInFlight: Promise<string> | null = null

axiosClient.interceptors.response.use(
  (res) => {
    if (
      isMustChangePasswordEndpoint(res.config.url) &&
      typeof res.data === 'object' &&
      res.data !== null &&
      'mustChangePassword' in res.data &&
      typeof res.data.mustChangePassword === 'boolean'
    ) {
      tokenStorage.setMustChangePassword(res.data.mustChangePassword)
    }
    return res
  },
  async (error: unknown) => {
    if (!axios.isAxiosError(error)) return Promise.reject(error)

    const request = error.config as InternalAxiosRequestConfig | undefined
    const isUnauthorized = error.response?.status === 401
    const isAuthRequest = isUnauthenticatedEndpoint(request?.url)
    const errorCode = getErrorCode(error)

    if (error.response?.status === 403 && errorCode === 'PASSWORD_CHANGE_REQUIRED') {
      tokenStorage.setMustChangePassword(true)
      if (!window.location.pathname.includes('/forced-change-password')) {
        window.location.href = '/forced-change-password'
      }
      return Promise.reject(error)
    }

    if (errorCode === 'ACCOUNT_INACTIVE') {
      redirectToLogin('Your account is no longer active.')
      return Promise.reject(error)
    }

    if (errorCode === 'TOKEN_REVOKED') {
      redirectToLogin('Please sign in again.')
      return Promise.reject(error)
    }

    if (isUnauthorized && request && !isAuthRequest && !request.adminRefreshAttempted) {
      const refreshToken = tokenStorage.getRefreshToken()
      if (!refreshToken) {
        redirectToLogin('Please sign in again.')
        return Promise.reject(error)
      }

      request.adminRefreshAttempted = true
      try {
        if (!refreshInFlight) {
          refreshInFlight = axios
            .post<AdminTokenResponse>(
              `${API_BASE_URL}${ENDPOINTS.auth.refresh}`,
              { refreshToken },
              { headers: { 'Content-Type': 'application/json' } },
            )
            .then(({ data }) => {
              if (!data.accessToken || !data.refreshToken) {
                throw new Error('The refresh endpoint returned invalid tokens.')
              }
              tokenStorage.setAdminTokens(data.accessToken, data.refreshToken)
              if (typeof data.mustChangePassword === 'boolean') {
                tokenStorage.setMustChangePassword(data.mustChangePassword)
              }
              return data.accessToken
            })
            .finally(() => {
              refreshInFlight = null
            })
        }

        const accessToken = await refreshInFlight
        request.headers.Authorization = `Bearer ${accessToken}`
        return axiosClient.request(request)
      } catch (refreshError) {
        const refreshCode = getErrorCode(refreshError)
        if (refreshCode === 'ACCOUNT_INACTIVE') {
          redirectToLogin('Your account is no longer active.')
        } else if (refreshCode === 'TOKEN_REVOKED') {
          redirectToLogin('Please sign in again.')
        } else {
          redirectToLogin('Your session has expired. Please sign in again.')
        }
        return Promise.reject(refreshError)
      }
    }

    if (isUnauthorized && !window.location.pathname.includes('/login')) {
      redirectToLogin('Your session has expired. Please sign in again.')
    }
    return Promise.reject(error)
  },
)

export default axiosClient
