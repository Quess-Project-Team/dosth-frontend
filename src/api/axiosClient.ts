import axios from 'axios'
import { API_BASE_URL } from './apiBaseUrl'
import { tokenStorage } from '../utils/tokenStorage'

const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

axiosClient.interceptors.request.use((config) => {
  if (config.url?.includes('/auth/')) {
    config.headers.delete('Authorization')
    return config
  }

  const token = tokenStorage.getAccessToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

axiosClient.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401 && !window.location.pathname.includes('/login')) {
      tokenStorage.clear()
      window.location.href = '/login'
    }
    return Promise.reject(error)
  },
)

export default axiosClient