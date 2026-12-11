import assert from 'node:assert/strict'
import test from 'node:test'
import {
  getCustomerDuplicateField,
  getCustomerDuplicateMessage,
} from '../src/utils/customerError.ts'

test('duplicate mobile errors show the mobile-specific message', () => {
  const data = { code: 'MOBILE_ALREADY_REGISTERED' }

  const field = getCustomerDuplicateField(409, data)
  assert.equal(field, 'phone')
  assert.equal(
    getCustomerDuplicateMessage(field),
    'Mobile number already exists. Please enter a different mobile number.',
  )
})

test('duplicate email errors remain identified as email conflicts', () => {
  const data = { code: 'EMAIL_ALREADY_REGISTERED' }

  const field = getCustomerDuplicateField(409, data)
  assert.equal(field, 'email')
  assert.equal(getCustomerDuplicateMessage(field), 'Email address is already registered')
})

test('a 409 without a conflicting field is not reported as a duplicate mobile', () => {
  const data = { message: 'Conflict updating customer.' }

  assert.equal(getCustomerDuplicateField(409, data), null)
})

test('duplicate field errors identify the field from the structured response', () => {
  assert.equal(
    getCustomerDuplicateField(409, {
      fieldErrors: [{ field: 'mobileNumber', message: 'Duplicate mobile number' }],
    }),
    'phone',
  )
})

test('unrelated server errors are not classified as duplicates', () => {
  assert.equal(getCustomerDuplicateField(500, { message: 'Database unavailable.' }), null)
})
