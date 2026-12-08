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
