import axiosClient from '../api/axiosClient'
import { ENDPOINTS } from '../api/endpoints'
import type { AdminDashboardResponse } from '../types/dashboard.types'

export async function getAdminDashboard(
  from?: string,
  to?: string,
): Promise<AdminDashboardResponse> {
  const params: Record<string, string> = {}
  if (from) params.from = from
  if (to) params.to = to

  const response = await axiosClient.get<AdminDashboardResponse>(ENDPOINTS.dashboard, { params })
  return response.data
}
