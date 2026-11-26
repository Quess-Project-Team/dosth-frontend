export type ReportType =
  | 'REVENUE_SUMMARY'
  | 'BOOKINGS_SUMMARY'
  | 'CATEGORY_PERFORMANCE'
  | 'HELPER_PERFORMANCE'
  | 'PAYMENT_RECONCILIATION'

export type ReportGroupBy = 'day' | 'week' | 'month'

export interface ReportDateRange {
  from?: string | null
  to?: string | null
}

export interface AdminReportResponse {
  type: ReportType
  generatedAt: string
  range: ReportDateRange
  groupBy: ReportGroupBy
  data: unknown
  definitions?: Record<string, string>
}
