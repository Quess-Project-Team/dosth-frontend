import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { runInNewContext } from 'node:vm'
import test from 'node:test'
import ts from 'typescript'
import * as helperMapper from '../src/services/helperMapper.ts'

const require = createRequire(import.meta.url)
const source = readFileSync(new URL('../src/pages/Helpers/Helper.tsx', import.meta.url), 'utf8')
const compiled = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    jsx: ts.JsxEmit.ReactJSX,
  },
}).outputText

// Execute the real page with controlled hooks and API boundaries. This does not
// replace browser/DOM acceptance testing or render the child modals.
function page(api) {
  const state = []
  let cursor = 0
  let effect
  const hooks = {
    useState(initial) {
      const index = cursor++
      if (!(index in state)) state[index] = initial
      return [
        state[index],
        (value) => {
          state[index] = typeof value === 'function' ? value(state[index]) : value
        },
      ]
    },
    useCallback: (fn) => fn,
    useMemo: (fn) => fn(),
    useEffect: (fn) => {
      effect = fn
    },
  }
  const exports = {}
  runInNewContext(compiled, {
    exports,
    require: (name) => {
      if (name === 'react') return hooks
      if (name === 'react/jsx-runtime') return require(name)
      if (name === 'lucide-react') return new Proxy({}, { get: (_, key) => String(key) })
      if (name.endsWith('/helperMapper')) return helperMapper
      if (name.endsWith('/helperService'))
        return { ...api, getHelperErrorMessage: (err) => err.message }
      if (name.endsWith('/dashboardService')) return api
      throw new Error(`Unexpected dependency: ${name}`)
    },
  })
  return {
    render() {
      cursor = 0
      return exports.default()
    },
    async load() {
      effect()
      await new Promise((resolve) => setImmediate(resolve))
    },
  }
}

function nodes(tree, predicate) {
  if (tree == null || typeof tree !== 'object') return []
  if (Array.isArray(tree)) return tree.flatMap((child) => nodes(child, predicate))
  return [...(predicate(tree) ? [tree] : []), ...nodes(tree.props?.children, predicate)]
}
function text(tree) {
  if (Array.isArray(tree)) return tree.map(text).join('')
  if (tree == null || typeof tree === 'boolean') return ''
  if (typeof tree !== 'object') return String(tree)
  return text(tree.props?.children)
}
function cards(tree) {
  return nodes(
    tree,
    (node) =>
      node.type === 'p' && node.props.className === 'mt-3 text-3xl font-bold text-slate-900',
  ).map(text)
}
const metrics = {
  total: 100,
  activeAccounts: 80,
  byApprovalStatus: { APPROVED: 70 },
  activeApprovedHelpers: 60,
  activePendingHelpers: 20,
  deactivatedHelpers: 10,
}
const row = (id, accountStatus = 'ACTIVE', approvalStatus = 'APPROVED') =>
  helperMapper.mapHelperResponse({
    id,
    full_name: id,
    account_status: accountStatus,
    approval_status: approvalStatus,
  })

test('page loading, global cards and tab counts remain independent of visible rows and search', async () => {
  let calls = 0
  const app = page({
    fetchHelpers: async () => [
      row('active'),
      row('suspended', 'SUSPENDED'),
      row('deactivated', 'DEACTIVATED'),
      row('pending', 'ACTIVE', 'PENDING_APPROVAL'),
      row('rejected', 'ACTIVE', 'REJECTED'),
    ],
    getAdminDashboard: async () => {
      calls++
      return { helpers: metrics }
    },
  })
  assert.deepEqual(cards(app.render()), ['—', '—', '—', '—'])
  await app.load()
  let tree = app.render()
  assert.deepEqual(cards(tree), ['100', '60', '—', '10'])
  const approved = nodes(tree, (n) => n.type === 'button' && text(n) === 'Approved60')[0]
  assert.ok(approved)
  approved.props.onClick()
  tree = app.render()
  assert.equal(nodes(tree, (n) => n.type === 'tr' && n.key != null).length, 1)
  assert.ok(text(tree).includes('ID: active'))
  const search = nodes(tree, (n) => n.type === 'input' && n.props.type === 'text')[0]
  search.props.onChange({ target: { value: 'no-match' } })
  tree = app.render()
  assert.ok(text(tree).includes('No helpers found matching your criteria.'))
  assert.deepEqual(cards(tree), ['100', '60', '—', '10'])
  assert.equal(calls, 1)
})

test('aggregate failure retains directory rows and retry recovers global counts', async () => {
  let failing = true
  const app = page({
    fetchHelpers: async () => [row('retained')],
    getAdminDashboard: async () => {
      if (failing) throw new Error('summary unavailable')
      return { helpers: metrics }
    },
  })
  app.render()
  await app.load()
  let tree = app.render()
  assert.ok(text(tree).includes('ID: retained'))
  assert.ok(text(tree).includes('Helper counts are unavailable. summary unavailable'))
  assert.deepEqual(cards(tree), ['—', '—', '—', '—'])
  failing = false
  nodes(
    tree,
    (n) => n.type === 'button' && text(n).includes('Retry loading helpers'),
  )[0].props.onClick()
  assert.deepEqual(cards(app.render()), ['—', '—', '—', '—'])
  await new Promise((resolve) => setImmediate(resolve))
  tree = app.render()
  assert.deepEqual(cards(tree), ['100', '60', '—', '10'])
  assert.ok(!text(tree).includes('summary unavailable'))
})

test('directory failure still displays authoritative aggregates with the existing error banner', async () => {
  const app = page({
    fetchHelpers: async () => {
      throw new Error('directory unavailable')
    },
    getAdminDashboard: async () => ({ helpers: metrics }),
  })
  app.render()
  await app.load()
  const tree = app.render()
  assert.deepEqual(cards(tree), ['100', '60', '—', '10'])
  assert.ok(text(tree).includes('directory unavailable'))
})

test('empty directory and genuine zero aggregates display zeros rather than unavailable counts', async () => {
  const app = page({
    fetchHelpers: async () => [],
    getAdminDashboard: async () => ({
      helpers: { total: 0, activeApprovedHelpers: 0, deactivatedHelpers: 0 },
    }),
  })
  app.render()
  await app.load()
  assert.deepEqual(cards(app.render()), ['0', '0', '—', '0'])
})

test('successful deactivation refreshes both directory and global aggregates', async () => {
  let calls = 0
  const app = page({
    fetchHelpers: async () => [row('active')],
    getAdminDashboard: async () => ({
      helpers: calls++
        ? { ...metrics, activeApprovedHelpers: 59, deactivatedHelpers: 11 }
        : metrics,
    }),
  })
  app.render()
  await app.load()
  let tree = app.render()
  nodes(
    tree,
    (n) => n.type === 'button' && n.props.title === 'Deactivate Helper',
  )[0].props.onClick()
  tree = app.render()
  nodes(
    tree,
    (n) => typeof n.type === 'function' && n.type.name === 'DeactivateModal',
  )[0].props.onSuccess()
  await new Promise((resolve) => setImmediate(resolve))
  assert.deepEqual(cards(app.render()), ['100', '59', '—', '11'])
  assert.equal(calls, 2)
})
