import assert from 'node:assert/strict'
import test from 'node:test'
import { getApiErrorMessage } from '../src/utils/apiError.ts'

test('fieldErrors array wins over generic message and joins up to first 3 non-empty messages', () => {
  const err = {
    isAxiosError: true,
    message: 'Request failed with status code 400',
    response: {
      status: 400,
      data: {
        message: 'Request validation failed',
        fieldErrors: [
          { field: 'hourlyRate', message: 'Hourly rate must be greater than zero' },
          { field: 'emptyField', message: '   ' },
          { field: 'minimumHours', message: 'Minimum hours must be at least 0.5' },
          { field: 'commissionPercent', message: 'Commission percent must not exceed 100' },
          { field: 'extraField', message: 'Should not appear beyond first 3' },
        ],
      },
    },
  }

  assert.equal(
    getApiErrorMessage(err, 'Fallback error'),
    'Hourly rate must be greater than zero; Minimum hours must be at least 0.5; Commission percent must not exceed 100',
  )
})

test('uses response.data.message when fieldErrors is absent or empty', () => {
  const err400 = {
    isAxiosError: true,
    message: 'Request failed with status code 400',
    response: {
      status: 400,
      data: {
        code: 'VALIDATION_ERROR',
        message: 'Minimum hours must be a multiple of 0.5',
      },
    },
  }
  const err409 = {
    isAxiosError: true,
    message: 'Request failed with status code 409',
    response: {
      status: 409,
      data: {
        code: 'CATEGORY_IN_USE',
        message: 'Category is in use and cannot be deleted. Deactivate it instead.',
        fieldErrors: [],
      },
    },
  }

  assert.equal(getApiErrorMessage(err400), 'Minimum hours must be a multiple of 0.5')
  assert.equal(
    getApiErrorMessage(err409),
    'Category is in use and cannot be deleted. Deactivate it instead.',
  )
})

test('returns connection message when Axios error has no response', () => {
  const networkErr = {
    isAxiosError: true,
    message: 'Network Error',
  }

  assert.equal(
    getApiErrorMessage(networkErr, 'Fallback error'),
    'Cannot reach the server. Check your connection.',
  )
})

test('non-Axios error returns fallback and never returns Axios generic err.message', () => {
  assert.equal(
    getApiErrorMessage(new Error('Internal Error'), 'Custom fallback'),
    'Custom fallback',
  )
  assert.equal(getApiErrorMessage('boom'), 'Something went wrong. Please try again.')
})

test('empty response.data.message falls back instead of returning Axios err.message', () => {
  const emptyMessageErr = {
    isAxiosError: true,
    message: 'Request failed with status code 405',
    response: {
      status: 405,
      data: {
        message: '   ',
      },
    },
  }

  assert.equal(
    getApiErrorMessage(emptyMessageErr, 'Could not delete category'),
    'Could not delete category',
  )
})
