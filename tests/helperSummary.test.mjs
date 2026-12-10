import assert from 'node:assert/strict'
import test from 'node:test'
import { getHelperCount, mapHelperSummary } from '../src/services/helperMapper.ts'

test('enhanced aggregates select active-approved rather than all approved profiles', () => {
  assert.deepEqual(
    mapHelperSummary({
      total: 120,
      activeAccounts: 90,
      newInRange: 10,
      byApprovalStatus: { APPROVED: 80 },
      activeApprovedHelpers: 60,
      activePendingHelpers: 20,
      suspendedHelpers: 15,
      deactivatedHelpers: 15,
    }),
    { total: 120, approved: 60, deactivated: 15 },
  )
})

test('old API responses keep total and mark new metrics unavailable instead of guessing', () => {
  assert.deepEqual(
    mapHelperSummary({
      total: 12,
      activeAccounts: 10,
      newInRange: 2,
      byApprovalStatus: { APPROVED: 8 },
    }),
    { total: 12, approved: '—', deactivated: '—' },
  )
})

test('missing responses differ from legitimate empty-population aggregates', () => {
  assert.deepEqual(mapHelperSummary(null), { total: '—', approved: '—', deactivated: '—' })
  assert.deepEqual(mapHelperSummary(undefined), { total: '—', approved: '—', deactivated: '—' })
  assert.deepEqual(
    mapHelperSummary({
      total: 0,
      activeAccounts: 0,
      newInRange: 0,
      byApprovalStatus: {},
      activeApprovedHelpers: 0,
      deactivatedHelpers: 0,
    }),
    { total: 0, approved: 0, deactivated: 0 },
  )
})

test('invalid metric values cannot appear as valid zero counts', () => {
  for (const value of [
    null,
    undefined,
    '',
    '8',
    -1,
    1.5,
    NaN,
    Infinity,
    Number.MAX_SAFE_INTEGER + 1,
  ]) {
    assert.equal(getHelperCount(value), '—')
  }
  assert.equal(getHelperCount(0), 0)
  assert.equal(getHelperCount(8), 8)
})

test('summary selector cannot depend on directory pagination, search or filtering', () => {
  const metrics = {
    total: 1000,
    activeAccounts: 800,
    newInRange: 10,
    byApprovalStatus: {},
    activeApprovedHelpers: 600,
    deactivatedHelpers: 100,
  }
  const before = structuredClone(metrics)
  for (const directory of [[], [{ id: 1 }], Array.from({ length: 20 }, (_, id) => ({ id }))]) {
    const visibleRows = directory.filter((row) => row.id === 1)
    assert.ok(visibleRows.length <= directory.length)
    assert.deepEqual(mapHelperSummary(metrics), { total: 1000, approved: 600, deactivated: 100 })
  }
  assert.deepEqual(metrics, before)
})
