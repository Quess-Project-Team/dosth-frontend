import axiosClient from '../api/axiosClient'
import { ENDPOINTS } from '../api/endpoints'
import type { AdminChangePasswordRequest, AdminTokenResponse } from '../types/auth.types'

export async function changePassword(
  request: AdminChangePasswordRequest,
): Promise<AdminTokenResponse> {
  const response = await axiosClient.post<AdminTokenResponse>(
    ENDPOINTS.auth.changePassword,
    request,
    { headers: { 'Cache-Control': 'no-store' } },
  )
  return response.data
}
