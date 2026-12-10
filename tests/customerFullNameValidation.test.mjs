import assert from 'node:assert/strict'
import test from 'node:test'
import { normalizeCustomerFullName, validateCustomerFullName } from '../src/utils/validators.ts'

test('validateCustomerFullName rejects special characters, digits, empty, and whitespace-only names', () => {
  for (const invalid of ['@#$%^', '12345', 'John@Doe']) {
    assert.equal(
      validateCustomerFullName(invalid),
      'Full name must contain alphabets only.',
      `Expected rejection for: ${invalid}`,
    )
  }
  assert.equal(validateCustomerFullName(''), 'Full name is required.')
  assert.equal(validateCustomerFullName('   '), 'Full name is required.')
})

test('validateCustomerFullName accepts alphabetic names with spaces and normalizes whitespace', () => {
  assert.equal(validateCustomerFullName('Demo Test Customer'), null)
  assert.equal(validateCustomerFullName('John Doe'), null)
  assert.equal(validateCustomerFullName('  Demo   Test   Customer  '), null)
  assert.equal(normalizeCustomerFullName('  Demo   Test   Customer  '), 'Demo Test Customer')
})
