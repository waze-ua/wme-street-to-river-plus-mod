const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')
const { setImmediate } = require('node:timers/promises')
const { runInNewContext } = require('node:vm')
const test = require('node:test')

const source = readFileSync(join(__dirname, '../wme_street_to_river_plus.user.js'), 'utf8')
const line = (...coordinates) => ({ type: 'LineString', coordinates })
const square = (id, x, y, d = .001) => ({
  id,
  categories: ['RIVER_STREAM'],
  geometry: { type: 'Polygon', coordinates: [[[x, y], [x + d, y], [x + d, y + d], [x, y + d], [x, y]]] }
})

async function setup ({
  geometry, name, venues = [], selection = [1], saved = [], preferences = {}, reject,
  address = { street: null, houseNumber: null }, late = true
}) {
  const edits = []
  const alerts = []
  const shortcuts = new Map()
  const handlers = new Map()
  let interval
  let currentAddress = address
  const mutate = method => async args => {
    edits.push([method, structuredClone(args)])
    if (method === reject) throw new Error('Rejected ' + method)
    if (method === 'add') return -21
    if (method === 'address') currentAddress = { ...currentAddress, street: null, houseNumber: '' }
  }
  const storage = {
    riverEndCapRound: '0',
    ...preferences,
    getItem (key) { return this[key] ?? null },
    setItem (key, value) { this[key] = value },
    removeItem (key) { delete this[key] }
  }
  const element = () => ({ style: {}, options: [], append () {}, addEventListener () {} })
  const sdk = {
    DataModel: {
      isNew: async ({ objectId }) => !saved.includes(objectId),
      Segments: {
        getById: async () => ({ geometry, primaryStreetId: name == null ? null : -1 }),
        deleteSegment: mutate('deleteSegment')
      },
      Streets: { getById: async () => ({ name }) },
      Venues: {
        getAll: async () => venues,
        addVenue: mutate('add'), updateVenue: mutate('update'), deleteVenue: mutate('deleteVenue'),
        getAddress: async () => currentAddress, updateAddress: mutate('address')
      }
    },
    Editing: {
      getSelection: async () => ({ objectType: 'segment', ids: selection }),
      setSelection: mutate('select'), clearSelection: mutate('clearSelection')
    },
    Events: {
      on ({ eventName, eventHandler }) {
        handlers.set(eventName, eventHandler)
        return () => handlers.delete(eventName)
      }
    },
    Settings: { getLocale: async () => ({ localeCode: 'en-GB' }) },
    State: { isReady: async () => late },
    Sidebar: { registerScriptTab: async () => ({ tabPane: element(), tabLabel: element() }) },
    Shortcuts: {
      isShortcutRegistered: async () => false,
      getAllShortcuts: async () => [...shortcuts.values()],
      createShortcut: async shortcut => { shortcuts.set(shortcut.shortcutId, shortcut) }
    }
  }
  const errors = []
  runInNewContext(source, {
    document: { readyState: 'complete', createElement: element },
    window: {
      SDK_INITIALIZED: Promise.resolve(), addEventListener () {},
      getWmeSdk ({ mode }) { assert.equal(mode, 'async'); return sdk }
    },
    GM_info: { script: { version: 'test' } },
    Storage: Object, localStorage: storage,
    setInterval (callback) { interval = callback },
    alert: message => alerts.push(message),
    console: { log () {}, warn () {}, error: (...args) => errors.push(args.map(String).join(' ')) }
  })
  await setImmediate()
  if (!late) {
    assert.equal(shortcuts.size, 0)
    handlers.get('wme-ready')()
    await setImmediate()
  }
  assert.deepEqual(errors, [])
  assert.equal(shortcuts.size, 4)
  return {
    edits, alerts, storage, shortcuts, interval,
    run: (category = 'river') => shortcuts.get(`WME-Street-to-River_${category}`).callback()
  }
}

function metersBetweenLatitudes (a, b) {
  return Math.abs(a[1] - b[1]) * 111319.49
}

test('creates a closed ribbon with geodesic widths and a stripped Cyrillic name', async () => {
  for (const lat of [0, 49.8]) {
    const app = await setup({ geometry: line([24, lat], [24.004, lat]), name: '5м–15м River' })
    await app.run()
    assert.deepEqual(app.alerts, [])
    const [[, { geometry, category }], [, { name, venueId }]] = app.edits
    const [ring] = geometry.coordinates
    assert.equal(category, 'RIVER_STREAM')
    assert.equal(name, 'River')
    assert.equal(venueId, '-21')
    assert.deepEqual(ring[0], ring.at(-1))
    assert.ok(Math.abs(metersBetweenLatitudes(ring[0], ring[1]) - 5) < .02)
    assert.ok(Math.abs(metersBetweenLatitudes(ring[2], ring[3]) - 15) < .02)
    assert.deepEqual(app.edits.map(([method]) => method), ['add', 'update', 'deleteSegment', 'select'])
  }
})

test('preserves feet conversion, optional end caps and the limited contour length', async () => {
  const coords = Array.from({ length: 40 }, (_, i) => [24 + i * .0002, 49.8])
  const simple = await setup({ geometry: line(...coords), name: '30ft River' })
  await simple.run()
  const [ring] = simple.edits[0][1].geometry.coordinates
  assert.equal(ring.length, 55)
  assert.ok(Math.abs(metersBetweenLatitudes(ring[0], ring[1]) - 9.144) < .02)
  const rounded = await setup({
    geometry: line(...coords), preferences: { riverEndCapRound: '1', isUnlimitedSize: '1', isDeleteSegment: '0' }
  })
  await rounded.run('canal')
  assert.deepEqual(rounded.alerts, [])
  assert.equal(rounded.edits[0][1].geometry.coordinates[0].length, 85)
  assert.equal(rounded.edits[0][1].category, 'CANAL')
  assert.ok(!rounded.edits.some(([method]) => method === 'deleteSegment'))
})

test('builds a roughly 100 square meter outline on a short helper and rejects a collapsed helper', async () => {
  const a = [24, 49.8]
  const valid = await setup({ geometry: line(a, a, [24.00001, 49.8]), name: '2m River' })
  await valid.run()
  const [ring] = valid.edits[0][1].geometry.coordinates
  const area = metersBetweenLatitudes(ring[0], ring[1]) * Math.abs(ring[1][0] - ring[2][0]) *
    111319.49 * Math.cos(49.8 * Math.PI / 180)
  assert.ok(Math.abs(area - 100) < .1, `area was ${area}`)
  const invalid = await setup({ geometry: line(a, a) })
  await invalid.run()
  assert.match(invalid.alerts[0], /two distinct points/)
  assert.deepEqual(invalid.edits, [])
})

test('extends an outline, replaces with a bent ribbon, and refuses to discard holes', async () => {
  const main = square('main', 24, 49.8)
  const extended = await setup({
    venues: [main], geometry: line([24.0005, 49.8005], [24.002, 49.8005]), preferences: { riverAttachCrossing: '1' }
  })
  await extended.run()
  assert.deepEqual(extended.alerts, [])
  assert.equal(extended.edits[0][0], 'update')
  assert.equal(extended.edits[0][1].venueId, 'main')
  assert.equal(extended.edits[0][1].geometry.coordinates[0].length, 7)
  const replaced = await setup({
    venues: [main], geometry: line([24.0005, 49.8005], [24.002, 49.8005], [24.0018, 49.8015])
  })
  await replaced.run()
  assert.deepEqual(replaced.alerts, [])
  assert.equal(replaced.edits[0][0], 'update')
  assert.equal(replaced.edits[0][1].geometry.coordinates[0].length, 7)

  const withHole = structuredClone(main)
  withHole.geometry.coordinates.push(square('hole', 24.0001, 49.8001, .0002).geometry.coordinates[0])
  const refused = await setup({
    venues: [withHole], geometry: line([24.0005, 49.8005], [24.002, 49.8005]), preferences: { riverAttachCrossing: '1' }
  })
  await refused.run()
  assert.match(refused.alerts[0], /holes/)
  assert.deepEqual(refused.edits, [])
})

test('a failed merge update never removes the donor or helper', async () => {
  const options = {
    venues: [square('main', 24, 49.8), square('donor', 24.003, 49.8)],
    geometry: line([24.0008, 49.8002], [24.0031, 49.8002]), preferences: { riverAttachCrossing: '1' }
  }
  const merged = await setup(options)
  await merged.run()
  assert.deepEqual(merged.alerts, [])
  assert.deepEqual(merged.edits.map(([method]) => method), ['update', 'deleteVenue', 'deleteSegment'])
  assert.equal(merged.edits[1][1].venueId, 'donor')
  const failed = await setup({ ...options, reject: 'update' })
  await failed.run()
  assert.match(failed.alerts[0], /Rejected update/)
  assert.deepEqual(failed.edits.map(([method]) => method), ['update'])
})

test('a through-crossing attaches at the exit while an edge touch creates a separate POI', async () => {
  const venues = [square('main', 24, 49.8)]
  const preferences = { riverAttachCrossing: '1' }
  const crossing = await setup({
    venues, preferences, geometry: line([23.999, 49.8005], [24.002, 49.8005])
  })
  await crossing.run()
  assert.deepEqual(crossing.alerts, [])
  assert.equal(crossing.edits[0][0], 'update')
  assert.ok(crossing.edits[0][1].geometry.coordinates[0].every(([lon]) => lon >= 24 - 1e-10))

  const touching = await setup({
    venues, preferences, geometry: line([23.999, 49.8], [24.002, 49.8])
  })
  await touching.run()
  assert.deepEqual(touching.alerts, [])
  assert.equal(touching.edits[0][0], 'add')
})

test('clears address before deleting helpers and reports selection separately', async () => {
  const app = await setup({
    geometry: line([24, 49.8], [24.002, 49.8]), selection: [1, 2, 3], saved: [2], reject: 'select',
    address: { street: { name: 'Road' }, city: { id: 8, name: 'City' }, houseNumber: '10' }
  })
  await Promise.all([app.run(), app.run()])
  assert.deepEqual(app.edits.map(([method]) => method), ['add', 'address', 'deleteSegment', 'add', 'deleteSegment', 'select', 'clearSelection'])
  assert.deepEqual(app.edits[1][1].addressData, { streetName: '', cityName: 'City', houseNumber: '' })
  assert.deepEqual(app.edits.filter(([method]) => method === 'deleteSegment').map(([, args]) => args.segmentId), [3, 1])
  assert.match(app.alerts[0], /Conversion completed.*could not select/)
})

test('starts after readiness and persists changes to SDK shortcuts', async () => {
  const app = await setup({ late: false, geometry: line([24, 49.8], [24.002, 49.8]), saved: [1] })
  app.shortcuts.get('WME-Street-to-River_river').shortcutKeys = '4,82'
  await app.interval()
  assert.equal(JSON.parse(app.storage['WME-Street-to-River-Plus_SDKShortcuts']).sdkShortcuts.poi_river.combo, 'A+R')
  await app.run()
  assert.match(app.alerts[0], /unsaved/)
  assert.deepEqual(app.edits, [])
})
