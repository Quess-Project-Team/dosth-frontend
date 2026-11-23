import type { Customer, CustomerStatus, CustomerSummary } from '../types/customer.types'

type RawRecord = Record<string, unknown>

export function mapCustomerResponse(data: unknown): Customer {
  if (!data || typeof data !== 'object') {
    return {
      id: '',
      fullName: '',
      email: '',
      phone: '',
      registrationDate: new Date().toISOString(),
      status: 'ACTIVE',
    }
  }

  const raw = data as RawRecord
  const item: RawRecord =
    raw.data && typeof raw.data === 'object' && !Array.isArray(raw.data)
      ? (raw.data as RawRecord)
      : raw.customer && typeof raw.customer === 'object' && !Array.isArray(raw.customer)
        ? (raw.customer as RawRecord)
        : raw

  const rawId = item.id ?? item.user_id ?? item.userId ?? ''
  const id = typeof rawId === 'number' ? rawId : String(rawId)

  const rawName = item.full_name ?? item.fullName ?? item.name
  const fullName = typeof rawName === 'string' ? rawName.trim() : ''

  const rawEmail = item.email ?? item.email_address ?? item.emailAddress
  const email = typeof rawEmail === 'string' ? rawEmail.trim() : ''

  const rawPhone = item.phone ?? item.phone_number ?? item.phoneNumber
  const phone = typeof rawPhone === 'string' ? rawPhone.trim() : ''

  const rawDate =
    item.registration_date ??
    item.registrationDate ??
    item.created_at ??
    item.createdAt ??
    new Date().toISOString()
  const registrationDate = typeof rawDate === 'string' ? rawDate : new Date().toISOString()

  const rawStatus = item.status ?? item.account_status ?? item.accountStatus ?? 'ACTIVE'
  const status: CustomerStatus =
    String(rawStatus).toUpperCase() === 'BLOCKED' ? 'BLOCKED' : 'ACTIVE'

  return {
    id,
    fullName,
    email,
    phone,
    registrationDate,
    status,
  }
}

export function mapCustomersResponse(data: unknown): Customer[] {
  if (!data) return []

  if (Array.isArray(data)) {
    return data.map(mapCustomerResponse)
  }

  if (typeof data === 'object') {
    const raw = data as RawRecord

    // Spring Data Page
    if (Array.isArray(raw.content)) {
      return raw.content.map(mapCustomerResponse)
    }

    // Standard wrapped responses
    if (Array.isArray(raw.data)) {
      return raw.data.map(mapCustomerResponse)
    }

    if (Array.isArray(raw.items)) {
      return raw.items.map(mapCustomerResponse)
    }

    if (Array.isArray(raw.customers)) {
      return raw.customers.map(mapCustomerResponse)
    }
  }

  return []
}

export function mapCustomerSummaryResponse(
  data: unknown,
  fallbackList?: Customer[],
): CustomerSummary {
  if (data && typeof data === 'object') {
    const raw = data as RawRecord
    const rawData =
      raw.data && typeof raw.data === 'object' && !Array.isArray(raw.data)
        ? (raw.data as RawRecord)
        : raw

    const total =
      rawData.totalCustomers ?? rawData.total_customers ?? rawData.total ?? rawData.count
    const active = rawData.activeCustomers ?? rawData.active_customers ?? rawData.active
    const blocked = rawData.blockedCustomers ?? rawData.blocked_customers ?? rawData.blocked

    if (total != null || active != null || blocked != null) {
      return {
        totalCustomers: Number(total) || 0,
        activeCustomers: Number(active) || 0,
        blockedCustomers: Number(blocked) || 0,
      }
    }
  }

  // Fallback to list calculations
  if (fallbackList && Array.isArray(fallbackList)) {
    return {
      totalCustomers: fallbackList.length,
      activeCustomers: fallbackList.filter((c) => c.status === 'ACTIVE').length,
      blockedCustomers: fallbackList.filter((c) => c.status === 'BLOCKED').length,
    }
  }

  return {
    totalCustomers: 0,
    activeCustomers: 0,
    blockedCustomers: 0,
  }
}
