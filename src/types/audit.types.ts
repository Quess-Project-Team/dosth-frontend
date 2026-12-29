export type AuditSeverity = 'INFO' | 'WARNING' | 'CRITICAL'

export type AuditAction =
  | 'ADMIN_LOGIN'
  | 'CUSTOMER_BLOCKED'
  | 'CUSTOMER_UNBLOCKED'
  | 'KYC_APPROVED'
  | 'KYC_REJECTED'
  | 'CATEGORY_CREATED'
  | 'CATEGORY_UPDATED'
  | 'PRICING_UPDATED'
  | 'BOOKING_APPROVED'
  | 'BOOKING_REJECTED'
  | 'USER_ROLE_CHANGED'
  | 'COMMISSION_RATE_UPDATED'
  | 'SYSTEM_SETTINGS_UPDATED'
  | 'HELPER_SELF_CATEGORIES_UPDATED'

export type AuditEntityType =
  'AUTH' | 'CUSTOMER' | 'HELPER' | 'KYC' | 'CATEGORY' | 'PRICING' | 'BOOKING' | 'USER' | 'SETTINGS'

export interface AuditDiffField {
  field: string
  label: string
  oldValue: string | number | boolean | null
  newValue: string | number | boolean | null
}

export interface AuditLogItem {
  id: string
  timestamp: string
  actor: {
    id: string
    name: string
    email: string
    role: string
    avatarColor?: string
  }
  action: AuditAction
  actionLabel: string
  entityType: AuditEntityType
  entityId: string
  entityName: string
  severity: AuditSeverity
  ipAddress: string
  userAgent: string
  description: string
  diff?: AuditDiffField[]
  metadata?: Record<string, unknown>
}

export type AuditDateFilter = 'ALL' | 'TODAY' | 'WEEK' | 'MONTH'
