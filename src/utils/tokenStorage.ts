const ACCESS_TOKEN_KEY = 'accessToken'
const REFRESH_TOKEN_KEY = 'refreshToken'
const USER_ROLE_KEY = 'userRole'
const MUST_CHANGE_PASSWORD_KEY = 'dosth-must-change-password'

export const tokenStorage = {
  getAccessToken() {
    return localStorage.getItem(ACCESS_TOKEN_KEY)
  },
  getRefreshToken() {
    return localStorage.getItem(REFRESH_TOKEN_KEY)
  },
  getUserRole() {
    return localStorage.getItem(USER_ROLE_KEY)
  },
  getMustChangePassword() {
    return localStorage.getItem(MUST_CHANGE_PASSWORD_KEY) === 'true'
  },
  setMustChangePassword(value: boolean) {
    if (value) localStorage.setItem(MUST_CHANGE_PASSWORD_KEY, 'true')
    else localStorage.removeItem(MUST_CHANGE_PASSWORD_KEY)
  },
  setAdminTokens(accessToken: string, refreshToken: string) {
    localStorage.setItem(ACCESS_TOKEN_KEY, accessToken)
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken)
    localStorage.setItem(USER_ROLE_KEY, 'ADMIN')
  },
  clear() {
    localStorage.removeItem(ACCESS_TOKEN_KEY)
    localStorage.removeItem(REFRESH_TOKEN_KEY)
    localStorage.removeItem(USER_ROLE_KEY)
    localStorage.removeItem(MUST_CHANGE_PASSWORD_KEY)
  },
}
