export interface CustomerMetrics {
  total: number
  active: number
  blocked: number
  newInRange: number
}

export interface HelperMetrics {
  total: number
  byApprovalStatus: Record<string, number>
  activeAccounts: number
  newInRange: number
  // Optional during rolling upgrades; absence must not be displayed as zero.
  activeApprovedHelpers?: number
  activePendingHelpers?: number
  suspendedHelpers?: number
  deactivatedHelpers?: number
}

export interface KycMetrics {
  pendingReview: number
  inReview: number
  approved: number
  rejected: number
  draft: number
  newestPendingAgeHours?: number | null
}

export interface BookingMetrics {
  total: number
  byStatus: Record<string, number>
  createdInRange: number
  completedInRange: number
}

export interface PaymentMetrics {
  countByStatus: Record<string, number>
  paidInRangeCount: number
  grossCollectedInRange: number
  failedInRange: number
}

export interface EarningMetrics {
  platformCommissionInRange: number
  gatewayFeesInRange: number
  helperEarningsInRange: number
}

export interface CatalogMetrics {
  activeCategories: number
  inactiveCategories: number
  categoriesWithoutCurrentRate: number
}

export interface DateRange {
  from?: string | null
  to?: string | null
}

export interface AdminDashboardResponse {
  customers: CustomerMetrics
  helpers: HelperMetrics
  kyc: KycMetrics
  bookings: BookingMetrics
  payments: PaymentMetrics
  earnings: EarningMetrics
  catalog: CatalogMetrics
  generatedAt: string
  range: DateRange
}
