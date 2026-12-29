import axiosClient from '../api/axiosClient'
import { ENDPOINTS } from '../api/endpoints'
import type {
  AuditAction,
  AuditEntityType,
  AuditLogItem,
  AuditSeverity,
} from '../types/audit.types'

export interface BackendAuditEntry {
  id: number
  createdAt: string
  actor: {
    userId: number
    role: string
    username: string
  }
  action: string
  entityType: string
  entityId: number
  metadata?: Record<string, unknown> | null
}

export interface BackendAuditPageResponse {
  content: BackendAuditEntry[]
  page: number
  size: number
  totalElements: number
  totalPages: number
  first: boolean
  last: boolean
}

function deriveSeverity(action: string): AuditSeverity {
  const upper = (action || '').toUpperCase()
  if (upper.includes('DELETE') || upper.includes('CRITICAL')) return 'CRITICAL'
  if (
    upper.includes('BLOCK') ||
    upper.includes('REJECT') ||
    upper.includes('FAIL') ||
    upper.includes('WARN')
  ) {
    return 'WARNING'
  }
  return 'INFO'
}

function mapEntityType(rawType: string): AuditEntityType {
  const upper = (rawType || '').toUpperCase()
  if (
    [
      'AUTH',
      'CUSTOMER',
      'HELPER',
      'KYC',
      'CATEGORY',
      'PRICING',
      'BOOKING',
      'USER',
      'SETTINGS',
    ].includes(upper)
  ) {
    return upper as AuditEntityType
  }
  return 'SETTINGS'
}

export function mapBackendAuditEntry(entry: BackendAuditEntry): AuditLogItem {
  const metadata = (
    entry.metadata && typeof entry.metadata === 'object' ? entry.metadata : {}
  ) as Record<string, unknown>
  const ip =
    typeof metadata.ip === 'string'
      ? metadata.ip
      : typeof metadata.ipAddress === 'string'
        ? metadata.ipAddress
        : '—'
  const userAgent = typeof metadata.userAgent === 'string' ? metadata.userAgent : '—'
  const desc =
    typeof metadata.description === 'string'
      ? metadata.description
      : `${entry.action?.replace(/_/g, ' ')} on ${entry.entityType} #${entry.entityId}`

  return {
    id: String(entry.id),
    timestamp: entry.createdAt,
    actor: {
      id: String(entry.actor?.userId || ''),
      name: entry.actor?.username || 'Admin User',
      email: `${entry.actor?.username || 'admin'}@dosth.com`,
      role: entry.actor?.role || 'ADMIN',
    },
    action: (entry.action || 'SYSTEM_SETTINGS_UPDATED') as AuditAction,
    actionLabel: entry.action ? entry.action.replace(/_/g, ' ') : 'System Action',
    entityType: mapEntityType(entry.entityType),
    entityId: String(entry.entityId || ''),
    entityName: `${entry.entityType || 'Entity'} #${entry.entityId || ''}`,
    severity: deriveSeverity(entry.action),
    ipAddress: ip,
    userAgent,
    description: desc,
    metadata,
  }
}

export interface QueryAuditLogsParams {
  page?: number
  size?: number
  actorUserId?: number
  action?: string[]
  entityType?: string
  entityId?: number
  from?: string
  to?: string
}

export async function fetchAuditLogs(params?: QueryAuditLogsParams): Promise<{
  logs: AuditLogItem[]
  totalElements: number
}> {
  const queryParams: Record<string, unknown> = {
    page: params?.page ?? 0,
    size: params?.size ?? 100,
  }
  if (params?.actorUserId) queryParams.actorUserId = params.actorUserId
  if (params?.action && params.action.length > 0) queryParams.action = params.action
  if (params?.entityType && params.entityType !== 'ALL') queryParams.entityType = params.entityType
  if (params?.entityId) queryParams.entityId = params.entityId
  if (params?.from) queryParams.from = params.from
  if (params?.to) queryParams.to = params.to

  const response = await axiosClient.get<BackendAuditPageResponse>(ENDPOINTS.auditLogs.list, {
    params: queryParams,
  })

  const rawList = response.data?.content || []
  return {
    logs: rawList.map(mapBackendAuditEntry),
    totalElements: response.data?.totalElements ?? rawList.length,
  }
}
