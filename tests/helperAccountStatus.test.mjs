import assert from 'node:assert/strict'
import test from 'node:test'
import { isActiveApprovedHelper, mapHelperResponse } from '../src/services/helperMapper.ts'

test('account status mapping preserves account/approval independence', () => {
  for (const status of ['ACTIVE', 'SUSPENDED', 'DEACTIVATED']) {
    for (const approval of ['APPROVED', 'PENDING_APPROVAL', 'REJECTED', 'SUSPENDED']) {
      const helper = mapHelperResponse({
        user_id: 1,
        account_status: ` ${status.toLowerCase()} `,
        approval_status: approval,
      })
      assert.equal(helper.accountStatus, status)
      assert.equal(helper.approvalStatus, approval)
      assert.equal(helper.isDeactivated, status === 'DEACTIVATED')
      assert.equal(isActiveApprovedHelper(helper), status === 'ACTIVE' && approval === 'APPROVED')
    }
  }
})

test('missing account status never grants ACTIVE status to an approved profile', () => {
  for (const raw of [null, {}, { approval_status: 'APPROVED' }, { account_status: ' ' }]) {
    const helper = mapHelperResponse(raw)
    assert.equal(helper.accountStatus, 'UNKNOWN')
    assert.equal(isActiveApprovedHelper(helper), false)
  }
})

test('legacy account status and explicit deactivation flags remain supported', () => {
  assert.equal(mapHelperResponse({ status: 'SUSPENDED' }).accountStatus, 'SUSPENDED')
  assert.equal(mapHelperResponse({ accountStatus: 'ACTIVE' }).accountStatus, 'ACTIVE')
  const deactivated = mapHelperResponse({ account_status: 'ACTIVE', is_deactivated: true })
  assert.equal(deactivated.accountStatus, 'DEACTIVATED')
  assert.equal(deactivated.isDeactivated, true)
})
