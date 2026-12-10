export const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

const PLAIN_INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/
const E164_MOBILE_REGEX = /^\+[1-9]\d{7,14}$/

/**
 * Validates customer mobile numbers against the backend AuthInputNormalizer.normalizePhone contract.
 * Returns null when valid, or a user-facing validation message when invalid.
 */
export function validateCustomerPhone(raw: string): string | null {
  if (!raw || !raw.trim()) {
    return 'Mobile number is required.'
  }

  const cleaned = raw.trim().replace(/[ -]/g, '')
  if (!cleaned) {
    return 'Mobile number is required.'
  }

  if (/^\d+$/.test(cleaned)) {
    return PLAIN_INDIAN_MOBILE_REGEX.test(cleaned)
      ? null
      : 'Mobile number must contain 10 digits and start with 6, 7, 8 or 9.'
  }

  if (cleaned.startsWith('+')) {
    return E164_MOBILE_REGEX.test(cleaned) ? null : 'Enter a valid mobile number.'
  }

  return 'Enter a valid mobile number.'
}

const CUSTOMER_FULL_NAME_REGEX = /^[A-Za-z]+(?: [A-Za-z]+)*$/

export function normalizeCustomerFullName(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ')
}

/**
 * Validates customer full name to allow English alphabets and spaces only (2-150 chars).
 * Returns null when valid, or a user-facing validation message when invalid.
 */
export function validateCustomerFullName(raw: string): string | null {
  const collapsed = normalizeCustomerFullName(raw)
  if (!collapsed) {
    return 'Full name is required.'
  }
  if (collapsed.length < 2 || collapsed.length > 150 || !CUSTOMER_FULL_NAME_REGEX.test(collapsed)) {
    return 'Full name must contain alphabets only.'
  }
  return null
}
