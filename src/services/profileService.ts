import axiosClient from '../api/axiosClient'
import { ENDPOINTS } from '../api/endpoints'

export interface AdminProfile {
  userId: number
  username: string
  role: string
  accountStatus: string
  totpEnabled: boolean
  createdAt: string
  updatedAt: string
  tokenExpiresAt?: string | null
  mustChangePassword: boolean
}

export async function getAdminProfile(): Promise<AdminProfile> {
  const response = await axiosClient.get<AdminProfile>(ENDPOINTS.auth.me)
  return response.data
}
