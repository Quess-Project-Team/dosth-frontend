// export type ReportType =
//   | 'REVENUE_SUMMARY'
//   | 'BOOKINGS_SUMMARY'
//   | 'CATEGORY_PERFORMANCE'
//   | 'HELPER_PERFORMANCE'
//   | 'PAYMENT_RECONCILIATION'

// export type ReportGroupBy = 'day' | 'week' | 'month'

// export interface ReportDateRange {
//   from?: string | null
//   to?: string | null
// }

// export interface AdminReportResponse {
//   type: ReportType
//   generatedAt: string
//   range: ReportDateRange
//   groupBy: ReportGroupBy
//   data: unknown
//   definitions?: Record<string, string>
// }

// export type ReportType =
//   | 'REVENUE_SUMMARY'
//   | 'BOOKINGS_SUMMARY'
//   | 'CATEGORY_PERFORMANCE'
//   | 'HELPER_PERFORMANCE'
//   | 'PAYMENT_RECONCILIATION'

// export type ReportGroupBy = 'day' | 'week' | 'month'

// export interface ReportDateRange {
//   from?: string | null
//   to?: string | null
// }

// /* Revenue Summary */

// export interface RevenueSummaryPeriod {
//   period: string
//   paymentsSucceeded: number
//   grossCollected: number
//   platformCommission: number
//   gatewayFees: number
//   helperEarnings: number
//   averageBookingValue: number
// }

// export interface RevenueSummaryTotals {
//   paymentsSucceeded: number
//   grossCollected: number
//   platformCommission: number
//   gatewayFees: number
//   helperEarnings: number
//   averageBookingValue: number
// }

// export interface RevenueSummaryData {
//   periods: RevenueSummaryPeriod[]
//   totals: RevenueSummaryTotals
// }

// /* Other report data */

// export type OtherReportData = Record<string, unknown> | unknown[]

// /* Admin Report Response */

// export interface AdminReportResponse {
//   type: ReportType
//   generatedAt: string
//   range: ReportDateRange
//   groupBy: ReportGroupBy
//   data: RevenueSummaryData | OtherReportData
//   definitions?: Record<string, string>
// }

// export type ReportType =
//   | 'REVENUE_SUMMARY'
//   | 'BOOKINGS_SUMMARY'
//   | 'CATEGORY_PERFORMANCE'
//   | 'HELPER_PERFORMANCE'
//   | 'PAYMENT_RECONCILIATION'

// export type ReportGroupBy = 'day' | 'week' | 'month'

// export interface ReportDateRange {
//   from?: string | null
//   to?: string | null
// }

// /* Common API response */

// export interface AdminReportResponse {
//   type: ReportType
//   generatedAt: string
//   range: ReportDateRange
//   groupBy: ReportGroupBy
//   data: unknown
//   definitions?: Record<string, string>
// }

// /* Revenue Summary */

// export interface RevenueSummaryPeriod {
//   period: string
//   paymentsSucceeded: number
//   grossCollected: number
//   platformCommission: number
//   gatewayFees: number
//   helperEarnings: number
//   averageBookingValue: number
// }

// export interface RevenueSummaryTotals {
//   paymentsSucceeded: number
//   grossCollected: number
//   platformCommission: number
//   gatewayFees: number
//   helperEarnings: number
//   averageBookingValue: number
// }

// export interface RevenueSummaryData {
//   periods: RevenueSummaryPeriod[]
//   totals: RevenueSummaryTotals
// }

// /* Bookings Summary */

// export interface BookingStatusBreakdown {
//   SEARCHING: number
//   ASSIGNED: number
//   EN_ROUTE: number
//   STARTED: number
//   COMPLETED: number
//   PAID: number
//   CANCELLED: number
//   NO_HELPER: number
//   DISPUTED: number
// }

// export interface BookingSummaryPeriod {
//   period: string
//   created: number
//   completed: number
//   completionRate: number
//   byStatus: BookingStatusBreakdown
// }

// export interface BookingsSummaryData {
//   periods: BookingSummaryPeriod[]
// }

// /* Category Performance */

// export interface CategoryPerformanceItem {
//   [key: string]: unknown
// }

// export interface CategoryPerformanceData {
//   categories?: CategoryPerformanceItem[]
//   periods?: CategoryPerformanceItem[]
//   items?: CategoryPerformanceItem[]
//   summary?: Record<string, unknown>
//   totals?: Record<string, unknown>
//   [key: string]: unknown
// }

// /* Helper Performance */

// export interface HelperPerformanceItem {
//   [key: string]: unknown
// }

// export interface HelperPerformanceData {
//   helpers?: HelperPerformanceItem[]
//   periods?: HelperPerformanceItem[]
//   items?: HelperPerformanceItem[]
//   summary?: Record<string, unknown>
//   totals?: Record<string, unknown>
//   [key: string]: unknown
// }

// /* Payment Reconciliation */

// export interface PaymentReconciliationItem {
//   [key: string]: unknown
// }

// export interface PaymentReconciliationData {
//   items?: PaymentReconciliationItem[]
//   records?: PaymentReconciliationItem[]
//   rows?: PaymentReconciliationItem[]
//   periods?: PaymentReconciliationItem[]
//   summary?: Record<string, unknown>
//   totals?: Record<string, unknown>
//   [key: string]: unknown
// }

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

/* Common API response */

export interface AdminReportResponse {
  type: ReportType
  generatedAt: string
  range: ReportDateRange
  groupBy: ReportGroupBy
  data: unknown
  definitions?: Record<string, string>
}

/* Revenue Summary */

export interface RevenueSummaryPeriod {
  period: string
  paymentsSucceeded: number
  grossCollected: number
  platformCommission: number
  gatewayFees: number
  helperEarnings: number
  averageBookingValue: number
}

export interface RevenueSummaryTotals {
  paymentsSucceeded: number
  grossCollected: number
  platformCommission: number
  gatewayFees: number
  helperEarnings: number
  averageBookingValue: number
}

export interface RevenueSummaryData {
  periods: RevenueSummaryPeriod[]
  totals: RevenueSummaryTotals
}

/* Bookings Summary */

export interface BookingStatusBreakdown {
  SEARCHING: number
  ASSIGNED: number
  EN_ROUTE: number
  STARTED: number
  COMPLETED: number
  PAID: number
  CANCELLED: number
  NO_HELPER: number
  DISPUTED: number
}

export interface BookingSummaryPeriod {
  period: string
  created: number
  completed: number
  completionRate: number
  byStatus: BookingStatusBreakdown
}

export interface BookingsSummaryData {
  periods: BookingSummaryPeriod[]
}

/* Category Performance */

export interface CategoryPerformanceItem {
  [key: string]: unknown
}

export interface CategoryPerformanceData {
  categories?: CategoryPerformanceItem[]
  periods?: CategoryPerformanceItem[]
  items?: CategoryPerformanceItem[]
  records?: CategoryPerformanceItem[]
  rows?: CategoryPerformanceItem[]
  summary?: Record<string, unknown>
  totals?: Record<string, unknown>
  [key: string]: unknown
}

/* Helper Performance */

export interface HelperPerformanceItem {
  [key: string]: unknown
}

export interface HelperPerformanceData {
  helpers?: HelperPerformanceItem[]
  periods?: HelperPerformanceItem[]
  items?: HelperPerformanceItem[]
  records?: HelperPerformanceItem[]
  rows?: HelperPerformanceItem[]
  summary?: Record<string, unknown>
  totals?: Record<string, unknown>
  [key: string]: unknown
}

/* Payment Reconciliation */

export type PaymentIssueCode =
  | 'STUCK_PAYMENT'
  | 'BOOKING_NOT_PAID'
  | 'UNPAID_PAID_BOOKING'
  | 'LEDGER_AMOUNT_MISMATCH'
  | 'MISSING_LEDGER_ENTRIES'

export interface PaymentReconciliationItem {
  paymentId?: number | string
  bookingId?: number | string
  issueCode?: PaymentIssueCode | string
  expected?: string | number | null
  actual?: string | number | null
  [key: string]: unknown
}

export interface PaymentReconciliationData {
  items?: PaymentReconciliationItem[]
  records?: PaymentReconciliationItem[]
  rows?: PaymentReconciliationItem[]
  periods?: PaymentReconciliationItem[]

  page?: number
  size?: number
  totalElements?: number
  totalPages?: number
  hasNext?: boolean
  hasPrevious?: boolean

  summary?: Record<string, unknown>
  totals?: Record<string, unknown>
  [key: string]: unknown
}
