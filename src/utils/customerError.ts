export type CustomerDuplicateField = 'email' | 'phone'

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function getCustomerErrorCode(data: Record<string, unknown>): string {
  const nestedError = isRecord(data.error) ? data.error : undefined
  const code =
    data.code ??
    data.errorCode ??
    data.error_code ??
    nestedError?.code ??
    nestedError?.errorCode ??
    nestedError?.error_code

  return typeof code === 'string' ? code.toUpperCase() : ''
}

export function getCustomerServerMessage(data: unknown): string {
  if (typeof data === 'string') return data.trim()
  if (!isRecord(data)) return ''

  const nestedError = isRecord(data.error) ? data.error : undefined
  for (const value of [data.message, data.error, data.detail, nestedError?.message]) {
    if (typeof value === 'string' && value.trim()) return value.trim()
  }
  return ''
}

function isDuplicateMessage(message: string): boolean {
  return /duplicate|already\s+(?:exists|registered|in use|taken)/i.test(message)
}

export function getCustomerDuplicateField(
  status: number | undefined,
  data: unknown,
): CustomerDuplicateField | null {
  if (status !== 409 || !isRecord(data)) return null

  if (Array.isArray(data.fieldErrors)) {
    for (const item of data.fieldErrors) {
      if (!isRecord(item) || typeof item.field !== 'string' || typeof item.message !== 'string') {
        continue
      }

      const field = item.field.toLowerCase().replace(/[^a-z]/g, '')
      if (!isDuplicateMessage(item.message)) continue
      if (['phone', 'phonenumber', 'mobile', 'mobilenumber'].includes(field)) return 'phone'
      if (field === 'email') return 'email'
    }
  }

  const code = getCustomerErrorCode(data)
  if (
    /(?:PHONE|MOBILE).*(?:DUPLICATE|ALREADY|EXISTS|REGISTERED|TAKEN)|(?:DUPLICATE|ALREADY|EXISTS|REGISTERED|TAKEN).*(?:PHONE|MOBILE)/.test(
      code,
    )
  ) {
    return 'phone'
  }
  if (
    /EMAIL.*(?:DUPLICATE|ALREADY|EXISTS|REGISTERED|TAKEN)|(?:DUPLICATE|ALREADY|EXISTS|REGISTERED|TAKEN).*EMAIL/.test(
      code,
    )
  ) {
    return 'email'
  }

  const message = getCustomerServerMessage(data)
  if (!isDuplicateMessage(message)) return null
  if (/phone|mobile/i.test(message)) return 'phone'
  if (/email/i.test(message)) return 'email'
  return null
}

export function getCustomerDuplicateMessage(field: CustomerDuplicateField): string {
  return field === 'phone'
    ? 'Mobile number already exists. Please enter a different mobile number.'
    : 'Email address is already registered'
}
