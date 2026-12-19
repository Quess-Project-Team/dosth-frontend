// import axiosClient from '../api/axiosClient'
// import { ENDPOINTS } from '../api/endpoints'
// import type { AdminReportResponse, ReportGroupBy, ReportType } from '../types/report.types'

// export interface ReportQueryParams {
//   type: ReportType
//   from?: string
//   to?: string
//   groupBy?: ReportGroupBy
//   page?: number
//   size?: number
//   categoryId?: number
//   helperId?: number
// }

// export async function fetchJsonReport(params: ReportQueryParams): Promise<AdminReportResponse> {
//   const queryParams: Record<string, unknown> = {
//     type: params.type,
//     format: 'json',
//   }
//   if (params.from) queryParams.from = params.from
//   if (params.to) queryParams.to = params.to
//   if (params.groupBy) queryParams.groupBy = params.groupBy
//   if (params.page !== undefined) queryParams.page = params.page
//   if (params.size !== undefined) queryParams.size = params.size
//   if (params.categoryId) queryParams.categoryId = params.categoryId
//   if (params.helperId) queryParams.helperId = params.helperId

//   const response = await axiosClient.get<AdminReportResponse>(ENDPOINTS.reports.get, {
//     params: queryParams,
//   })
//   return response.data
// }

// export async function downloadCsvReport(params: ReportQueryParams): Promise<void> {
//   const queryParams: Record<string, unknown> = {
//     type: params.type,
//     format: 'csv',
//   }
//   if (params.from) queryParams.from = params.from
//   if (params.to) queryParams.to = params.to
//   if (params.groupBy) queryParams.groupBy = params.groupBy
//   if (params.categoryId) queryParams.categoryId = params.categoryId
//   if (params.helperId) queryParams.helperId = params.helperId

//   const response = await axiosClient.get(ENDPOINTS.reports.get, {
//     params: queryParams,
//     responseType: 'blob',
//   })

//   const blob = new Blob([response.data], { type: 'text/csv;charset=utf-8' })
//   const url = URL.createObjectURL(blob)
//   const link = document.createElement('a')
//   link.href = url
//   link.download = `dosth-report-${params.type.toLowerCase()}-${params.from || 'all'}-to-${params.to || 'now'}.csv`
//   document.body.appendChild(link)
//   link.click()
//   document.body.removeChild(link)
//   URL.revokeObjectURL(url)
// }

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

/* Build common report query parameters */

function buildReportQueryParams(
  params: ReportQueryParams,
  format: 'json' | 'csv',
): Record<string, unknown> {
  const queryParams: Record<string, unknown> = {
    type: params.type,
    format,
  }

  if (params.from) queryParams.from = params.from
  if (params.to) queryParams.to = params.to
  if (params.groupBy) queryParams.groupBy = params.groupBy

  if (params.page !== undefined) {
    queryParams.page = params.page
  }

  if (params.size !== undefined) {
    queryParams.size = params.size
  }

  if (params.categoryId !== undefined) {
    queryParams.categoryId = params.categoryId
  }

  if (params.helperId !== undefined) {
    queryParams.helperId = params.helperId
  }

  return queryParams
}

/* Fetch JSON report */

export async function fetchJsonReport(params: ReportQueryParams): Promise<AdminReportResponse> {
  const response = await axiosClient.get<AdminReportResponse>(ENDPOINTS.reports.get, {
    params: buildReportQueryParams(params, 'json'),
  })

  if (!response.data || typeof response.data !== 'object') {
    throw new Error('Invalid report response received from the server.')
  }

  return response.data
}

/* Validate CSV response */

async function validateCsvBlob(blob: Blob): Promise<void> {
  if (!blob || blob.size === 0) {
    throw new Error('The report CSV is empty. No data is available to export.')
  }

  const content = await blob.text()
  const trimmedContent = content.trim()

  if (!trimmedContent) {
    throw new Error('The report CSV contains no data.')
  }

  // Detect JSON error responses returned with a Blob content type.
  if (trimmedContent.startsWith('{') || trimmedContent.startsWith('[')) {
    try {
      const parsed = JSON.parse(trimmedContent) as {
        message?: string
        error?: string
      }

      throw new Error(
        parsed.message || parsed.error || 'The server returned an error instead of a CSV report.',
      )
    } catch (error) {
      if (error instanceof Error && error.message !== 'Unexpected end of JSON input') {
        throw error
      }
    }
  }

  // Detect HTML error pages.
  if (
    trimmedContent.toLowerCase().startsWith('<!doctype html') ||
    trimmedContent.toLowerCase().startsWith('<html')
  ) {
    throw new Error('The server returned an HTML response instead of a CSV report.')
  }

  // A valid CSV should have a header row.
  const firstLine = trimmedContent.split(/\r?\n/, 1)[0]?.trim()

  if (!firstLine || !firstLine.includes(',')) {
    throw new Error('The downloaded file does not appear to be a valid CSV report.')
  }
}

/* Download CSV report */

export async function downloadCsvReport(params: ReportQueryParams): Promise<void> {
  const response = await axiosClient.get<Blob>(ENDPOINTS.reports.get, {
    params: buildReportQueryParams(params, 'csv'),
    responseType: 'blob',
  })

  const blob =
    response.data instanceof Blob
      ? response.data
      : new Blob([response.data], {
          type: 'text/csv;charset=utf-8',
        })

  await validateCsvBlob(blob)

  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  const from = params.from || 'all'
  const to = params.to || 'now'

  link.href = url
  link.download = `dosth-report-${params.type.toLowerCase()}-${from}-to-${to}.csv`

  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  // Give the browser time to start the download before releasing the URL.
  window.setTimeout(() => {
    URL.revokeObjectURL(url)
  }, 1000)
}
