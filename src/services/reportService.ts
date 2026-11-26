import axiosClient from '../api/axiosClient'
import { ENDPOINTS } from '../api/endpoints'
import type { AdminReportResponse, ReportGroupBy, ReportType } from '../types/report.types'

export interface ReportQueryParams {
  type: ReportType
  from?: string
  to?: string
  groupBy?: ReportGroupBy
  page?: number
  size?: number
  categoryId?: number
  helperId?: number
}

export async function fetchJsonReport(params: ReportQueryParams): Promise<AdminReportResponse> {
  const queryParams: Record<string, unknown> = {
    type: params.type,
    format: 'json',
  }
  if (params.from) queryParams.from = params.from
  if (params.to) queryParams.to = params.to
  if (params.groupBy) queryParams.groupBy = params.groupBy
  if (params.page !== undefined) queryParams.page = params.page
  if (params.size !== undefined) queryParams.size = params.size
  if (params.categoryId) queryParams.categoryId = params.categoryId
  if (params.helperId) queryParams.helperId = params.helperId

  const response = await axiosClient.get<AdminReportResponse>(ENDPOINTS.reports.get, {
    params: queryParams,
  })
  return response.data
}

export async function downloadCsvReport(params: ReportQueryParams): Promise<void> {
  const queryParams: Record<string, unknown> = {
    type: params.type,
    format: 'csv',
  }
  if (params.from) queryParams.from = params.from
  if (params.to) queryParams.to = params.to
  if (params.groupBy) queryParams.groupBy = params.groupBy
  if (params.categoryId) queryParams.categoryId = params.categoryId
  if (params.helperId) queryParams.helperId = params.helperId

  const response = await axiosClient.get(ENDPOINTS.reports.get, {
    params: queryParams,
    responseType: 'blob',
  })

  const blob = new Blob([response.data], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `dosth-report-${params.type.toLowerCase()}-${params.from || 'all'}-to-${params.to || 'now'}.csv`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
