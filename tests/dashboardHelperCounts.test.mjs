import assert from 'node:assert/strict'
import test from 'node:test'
import { mapDashboardHelperCounts } from '../src/services/helperMapper.ts'

test('existing dashboard cards retain their distinct approved metric definitions', () => {
  const helpers = {
    total: 100,
    activeAccounts: 80,
    newInRange: 7,
    byApprovalStatus: { APPROVED: 60 },
    activeApprovedHelpers: 45,
    activePendingHelpers: 25,
  }
  const kyc = { pendingReview: 3, inReview: 2, approved: 40, rejected: 5, draft: 10 }
  assert.deepEqual(mapDashboardHelperCounts(helpers, kyc), {
    total: 100,
    active: 80,
    verified: 60,
    pendingKyc: 5,
  })
})

test('old response contract retains exactly the same dashboard values', () => {
  assert.deepEqual(
    mapDashboardHelperCounts(
      { total: 9, activeAccounts: 7, newInRange: 1, byApprovalStatus: { APPROVED: 5 } },
      { pendingReview: 2, inReview: 1, approved: 4, rejected: 0, draft: 2 },
    ),
    { total: 9, active: 7, verified: 5, pendingKyc: 3 },
  )
})

test('unavailable dashboard aggregates are not represented as zero', () => {
  assert.deepEqual(mapDashboardHelperCounts(undefined, undefined), {
    total: '—',
    active: '—',
    verified: '—',
    pendingKyc: '—',
  })
  assert.equal(mapDashboardHelperCounts(null, { pendingReview: 3 }).pendingKyc, '—')
  assert.equal(mapDashboardHelperCounts(null, { pendingReview: -1, inReview: 2 }).pendingKyc, '—')
})

test('legitimate zero dashboard metrics remain numeric zero', () => {
  assert.deepEqual(
    mapDashboardHelperCounts(
      { total: 0, activeAccounts: 0, byApprovalStatus: { APPROVED: 0 } },
      { pendingReview: 0, inReview: 0 },
    ),
    { total: 0, active: 0, verified: 0, pendingKyc: 0 },
  )
})
