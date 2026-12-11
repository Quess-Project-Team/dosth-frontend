import assert from 'node:assert/strict'
import test from 'node:test'
import { getCalendarDateFromTimestamp, isValidCalendarDate } from '../src/utils/calendarDate.ts'
import { matchesBookingDate, matchesBookingService } from '../src/utils/bookingFilters.ts'

test('calendar date validation covers the booking filter leap-year cases', () => {
  const cases = [
    ['2024-02-29', true],
    ['2026-02-29', false],
    ['2028-02-29', true],
    ['2027-02-29', false],
    ['2026-04-31', false],
    ['2026-04-30', true],
    ['2026-02-28', true],
    ['2026-12-15', true],
  ]

  for (const [date, expected] of cases) {
    assert.equal(isValidCalendarDate(date), expected, `Unexpected validation result: ${date}`)
  }
})

test('calendar date validation requires a complete ISO calendar date', () => {
  for (const invalidDate of ['', '2026-2-09', '2026-13-01', '0000-01-01', 'not-a-date']) {
    assert.equal(isValidCalendarDate(invalidDate), false, `Expected invalid: ${invalidDate}`)
  }
})

test('calendar date extraction preserves the scheduled calendar day across time zones', () => {
  assert.equal(getCalendarDateFromTimestamp('2026-12-15T00:30:00+14:00'), '2026-12-15')
  assert.equal(getCalendarDateFromTimestamp('2026-02-29T12:00:00Z'), null)
})

test('booking service filter matches selected category identifiers', () => {
  assert.equal(matchesBookingService('17', '17'), true)
  assert.equal(matchesBookingService('18', '17'), false)
  assert.equal(matchesBookingService(undefined, '17'), false)
  assert.equal(matchesBookingService(undefined, 'All'), true)
})

test('booking date filter matches the selected valid calendar date', () => {
  assert.equal(matchesBookingDate('2024-02-29', '2024-02-29'), true)
  assert.equal(matchesBookingDate('2024-02-28', '2024-02-29'), false)
  assert.equal(matchesBookingDate('2024-02-29', ''), true)
})
