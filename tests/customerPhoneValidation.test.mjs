import assert from 'node:assert/strict'
import test from 'node:test'
import { validateCustomerPhone } from '../src/utils/validators.ts'

test('validateCustomerPhone rejects all six invalid mobile QA inputs', () => {
  assert.equal(
    validateCustomerPhone('987654321'),
    'Mobile number must contain 10 digits and start with 6, 7, 8 or 9.',
  )
  assert.equal(
    validateCustomerPhone('98765432101'),
    'Mobile number must contain 10 digits and start with 6, 7, 8 or 9.',
  )
  assert.equal(validateCustomerPhone('abcdefghij'), 'Enter a valid mobile number.')
  assert.equal(validateCustomerPhone('98765abcde'), 'Enter a valid mobile number.')
  assert.equal(validateCustomerPhone('@#$%^&*123'), 'Enter a valid mobile number.')
  assert.equal(
    validateCustomerPhone('1234567890'),
    'Mobile number must contain 10 digits and start with 6, 7, 8 or 9.',
  )
})

test('validateCustomerPhone rejects empty and whitespace-only inputs', () => {
  assert.equal(validateCustomerPhone(''), 'Mobile number is required.')
  assert.equal(validateCustomerPhone('   '), 'Mobile number is required.')
})

test('validateCustomerPhone accepts valid Indian, +91, E.164, and formatted numbers', () => {
  for (const valid of [
    '6123456789',
    '7123456789',
    '8123456789',
    '9123456789',
    '+919876543210',
    '+14155552671',
    '98765 43210',
    '98765-43210',
    '+91 98765-43210',
  ]) {
    assert.equal(validateCustomerPhone(valid), null, `Expected valid: ${valid}`)
  }
})
