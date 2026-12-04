// ==UserScript==
// @name            WME Street to River PLUS (mod)
// @description     Converts an unsaved WME street segment into a river/forest/canal/other area polygon landmark.
// @namespace       https://greasyfork.org/users/160654-waze-ukraine
// @grant           none
// @version         2026.12.04.002
// @match           https://beta.waze.com/*editor*
// @match           https://www.waze.com/*editor*
// @exclude         https://www.waze.com/*user/*editor/*
// @icon data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABkCAYAAABw4pVUAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAIGNIUk0AAHolAACAgwAA+f8AAIDpAAB1MAAA6mAAADqYAAAXb5JfxUYAAAc9SURBVHja7J3NSxxJFMDnmD8gVxECg3PwZEBIDsIu8RI9RQhD7oGF3M0HODiHmBxkYRIvwbASsgZnmxBh1I4OiiLGQMIgmw1mD6tLxDGZkCBh4y4TofYyNamU3dNV3fXxXtsN7yaM0795n/XeqxQhJOUnv87NgZLU1cntTN4hqqQ9V1wx/R1avW9CSCqFBUgm77gNIQrFTV2d3E6AhNMMN5N3SLZcUyIDMztWtCQWQCiMdG6KXHy6p0TSuSlCtS4BIiFtQ8XVTN5x07kpki3XlAGhJivxISH9hioQDAxi2n+gBnK79CLL+g1VMKjvyOQdd3P344kEiIB0jkyXKIyBmR0d2uGOLWz02/huKIFQGD3j60phsNph67uhA8I6cZUwIGgHOiA031AdUbFhrg1HjhaILr9x7kHFuqlCB4SGuJ0j00phZMu1b2WSQbvagQaITlPVM75uJSNHC6Q9V1zRkfxdfLpHzhc3wZgqNEAojO7ConIgtupVKIG83Hp3kr6scw8qymFAyDlQAWmYKqLDVEEKc9EA0VGngq4dYIFQU6W6NMJrx7Xf1n5KgEiEuDpg2DzrQAdkbGGjX1eIy2flbUPF1QSIoCPvGnU9X2ZvaTeyT6Hm6tK9hZsJEIEE0A9GofKJ0Of+q/3IZRKIMMAA4btG+Bd5ZblG2KdQ+RQpuoJqrsAAadU10lvaJfwTtVQCLfcABSQoqmKfg/ohueDuJUB0ASlV/upsFVXx2tE3W1US8iYmK8BUnS9uHnlxF9zvteP32n+xLSiCALK5+/GEjHb0lnZjdzoICgjNOXofbni+uK39ehPG8+qBtrL77dKL7LEHcvrWk8dB5RH2ieLIA6BY7zIBAUSkkqvDXPHSOTLdhJLJO257rriy9PrtqWMFJMh3mATCleKbcNqGiqu2KsHGgTQa3YgMEBXhblBJ5czYMmvGmlqTGpzcNulnjAMRPXh6Xj3Q7kf84AzM7HjCafi9cttQcfXRszdn0QOhHesiZx182Ks60hKF0zO+TtK5KR4QoT5HNRyjQOhQpl+oG1RUNA3EC1C2XCPdhUVPDUrnpspRfY9RINR/yLwESEC8AoKuUfcInCjRmlEgOhsXoABi85tM3nF/Wf7jxwSIZbPGdERKtxoZBdIx7MzHHYhfNUB0vNooEFq/Oi5AODPmZvKO239n7i5qpx4XM8ZqCxggtKioesYDi3SNuk1NOX3ryWNUmXrMofhqinEgIqV3bEITWNFumFaO3mr5PQ4w+KPm8t//BNbdGJ9yJCS2AkTniJptIKJVBbYD/+XWu5NQjnDdTN4hOgZyTMv7L1+PQAnSFBp5sabLatcJXQIQF5+SLdekNMVrxhFS52JzGxxmM9Y3W5XSFAqEhsFgmq2Z/l70voU/y2kVfVEtoc17YAd2VG+IMy3X1z4I9QWwERfYkbZL9xZuYjdhfPTVaoSCmq3LE0s3wA590gQSswm7/2pfyME3tkmQ1ODkNpbFASjLLbwvEWkCR7HrRNfiGdNmKzZA2NK938gbZiB01K5j2JlHA4Su2sAUefE5icjsI8oFZiK+xHSDnQoNac8VV1ABET0CZn+ZYSd2VYjz5+fm//H533oChBBC3n/5ag2IaB6C0qmHNVm2zBbfddmqYbz34UZzGBUlENlfp+7ueS85qB82P39rv97yb7sLi6QR1pfQAFl6/faUTJRlEwjvzIM+H3wtq1WjtmgeYtNksWtAgrr2aXGxY9iZRwOEHWMQ8R8yGbJuZx70Y+CXGaAAQrP0M2PL0gmZqvn2MDBEfgx0zhHcAZWfXJ5YuiFbXGQjnOtrH6wBCfId7FkIHV9AsyZWtLDImyvT/oP+GEQ+F+yZusCZiLB2yJS8bYvX9XxggTRGF6TPQfimNQRAvuvzBb8mVmYzKW+udM63q7wEAPya2LCXtrDNaqadedgtEiBaSUW7TqJkxzbL7jLawbaRggRCYYiOTvv110LWDtrU4LVIDRSQsPcSyvbUQnHmXtfygVsTK9vygynMFVlVC663N0qbzUH9EMtkruu39xHMVtIwl33xD+QwV/RWBqtAwpopr21BNg6hwmpHq3VP1oCw16fKwmDPGzBohsyac6s7F8M0vmELcfmR6KCdwcaB/PBzaSLs0CfvxE2fdZi4Dc4okP47c3dly+mY8w3+zAMUEGaeUDqa8jJTGPwGv4AGzPIZfoZQFgbbUoMJBpuVi65o0g6EDW1VzIBjMFO8doDZlxW2ckthsOvGCSHkyjKegR3WkXvVrIwDSQ1+gxHm2lQeBpbwVrREYhRI0BVGsqYq7BVHGMJc7UDYaMrrXhDZvipsMNgwl3YjWgHy6NmbsyrXZPTNVlFFU1FNlVIg7Fx5HDb86K5XaQUSl80LKmH4re/TDoSNpI7rHkW+6S3qhWORgNA9vD3j68296MdV/LpIzGoIY64SkdtgrdWHdAw7hBVTL4H/XC8x9b+ouqwyCMj/AwCMXYIhsNBg6AAAAABJRU5ErkJggg==
// @downloadURL     https://update.greasyfork.org/scripts/457548/WME%20Street%20to%20River%20PLUS%20%28mod%29.user.js
// @updateURL       https://update.greasyfork.org/scripts/457548/WME%20Street%20to%20River%20PLUS%20%28mod%29.meta.js
// ==/UserScript==

// Based on WME Street to river

// Mini howto:
// 1) install this script as greasemonkey script or chrome extension
// 2) draw a new street but do not save the street
// 3) add and apply a street name to define the rivers name and the width of the river
//    Example: "20m Spree" — constant 20 m width, named "Spree"
//    Example: "5m-15m Spree" (or 5м–15м) — width from 5 m at the first vertex to 15 m at the last, along segment length
//    If the name has no width prefix, use the panel: either one width for the whole river (checkbox) or start and end selects.
//    Optional "Attach at crossing": first segment crosses same-category POI — extend that POI (keeps existing outline). If end lies in the same POI, it is not treated as a separate donor (avoids merge-delete).
// 4) Select the helper street
// 5) Below Elevation in the selected segment's properties, set the width and choose an area type.
// 6) Review the unsaved edits before saving in WME.
//
// Updated by: Eduardo Carvajal

/* jshint esversion: 11 */
(function () {
  const version = GM_info.script.version

  //const unused = 0;
  const idWidth = 1
  const idTitle = 2
  const idStreetToRiver = 3
  const idUnlimitedSize = 4
  const idNoUsavedStreet = 5
  const idAllSegmentsInside = 6
  const idMultipleSegmentsInside = 7
  const idStreetToOther = 8
  const idStreetToForest = 9
  const idDeleteSegment = 10
  const idStreetToCanal = 11
  const idWidthEnd = 12
  const idWidthUniform = 13
  const idAttachCrossing = 14
  const idEndCapRound = 15

  const WIDTH_MIN = 0.5
  const WIDTH_MAX = 2000
  const WIDTH_SELECT_VALUES = (function () {
    var a = []
    for (var wi = 1; wi <= 10; wi++) a.push(wi)
    return a.concat([11, 12, 13, 15, 17, 20, 25, 30, 40, 50, 80, 100, 120, 150, 180, 200])
  })()

  async function streetToRiver_init (sdk) {
    const defaultWidth = 15
    const { Segments, Streets, Venues } = sdk.DataModel
    const { localeCode } = await sdk.Settings.getLocale()
    const locale = localeCode.toLowerCase().replace(/_/g, '-')
    const scriptLanguage = locale === 'pt-br' ? locale : locale.split('-')[0]
    var langText
    var _sdkShortcutDefs
    let converting = false
    let refreshPanel = () => {}
    intLanguageStrings()
    const actions = [
      [idStreetToRiver, 'RIVER_STREAM'], [idStreetToCanal, 'CANAL'],
      [idStreetToForest, 'FOREST_GROVE'], [idStreetToOther, 'OTHER']
    ]

    function reportError (error) {
      console.error('[Street to River+]', error)
      alert('Street to River+: ' + error.message)
    }

    const isNewSegment = segmentId => sdk.DataModel.isNew({ dataModelName: 'segments', objectId: segmentId })

    class Ineligible extends Error {
      constructor (reason) {
        super(panelText(reason))
      }
    }

    async function selectedSegments () {
      if (!await sdk.Editing.isEditingAllowed()) throw new Ineligible('editing')
      const selection = await sdk.Editing.getSelection()
      if (!selection?.ids.length) throw new Ineligible('select')
      if (selection.objectType !== 'segment') throw new Ineligible('wrongType')
      return [...selection.ids].reverse()
    }

    function conversionOptions () {
      return {
        start: getLastRiverWidth(defaultWidth), end: getLastRiverWidthEnd(defaultWidth),
        uniform: getLastRiverWidthUniform(true), unlimited: getLastIsUnlimitedSize(false),
        attach: getLastAttachCrossing(false), round: getLastEndCapRound(true)
      }
    }

    async function readHelper (segmentId) {
      const segment = await Segments.getById({ segmentId })
      if (!segment) throw new Ineligible('missing')
      if (!await isNewSegment(segmentId)) throw new Ineligible('saved')
      const vertices = helperVertices(segment)
      const street = segment.primaryStreetId == null ? null : await Streets.getById({ streetId: segment.primaryStreetId })
      if (!street && segment.primaryStreetId != null) throw new Ineligible('missingStreet')
      return { vertices, name: street?.name }
    }

    async function doPOI (category) {
      if (converting) return
      converting = true
      refreshPanel()
      let completed = 0
      let segmentId
      let venueChange
      let venueToSelect
      try {
        const ids = await selectedSegments()
        const options = conversionOptions()
        const isDeleteSegment = getLastIsDeleteSegment(true)
        let blocked
        for (const id of ids) {
          segmentId = id
          venueChange = null
          let edit
          try {
            const helper = await readHelper(id)
            edit = planConversion(helper, category, options, venuesFor(await Venues.getAll(), category))
          } catch (error) {
            if (!(error instanceof Ineligible)) throw error
            blocked ??= error
            continue
          }
          if (!await sdk.Editing.isEditingAllowed()) throw new Ineligible('editing')
          const venueId = edit.venueId ?? String(await Venues.addVenue({ category, geometry: edit.geometry }))
          if (!edit.venueId) venueChange = 'Created POI ' + venueId + '.'
          if (edit.venueId || edit.name !== undefined) {
            const changes = edit.venueId ? { geometry: edit.geometry } : {}
            if (edit.name !== undefined) changes.name = edit.name
            await Venues.updateVenue({ venueId, ...changes })
            if (edit.venueId) venueChange = 'Updated POI ' + venueId + '.'
          }
          if (edit.donorId) {
            await Venues.deleteVenue({ venueId: edit.donorId })
            venueChange += ' Removed donor POI ' + edit.donorId + '.'
          }
          if (edit.clearAddress) await clearVenueAddress(venueId)
          if (isDeleteSegment && await isNewSegment(id)) await Segments.deleteSegment({ segmentId: id })
          if (edit.select) venueToSelect = venueId
          completed++
        }
        if (!completed && blocked) alert(blocked.message)
        if (venueToSelect) {
          try {
            await sdk.Editing.setSelection({ selection: { objectType: 'venue', ids: [venueToSelect] } })
          } catch (error) {
            if (error instanceof Ineligible && !completed && !venueChange) {
              alert(error.message)
              return
            }
            console.warn('[Street to River+] WME could not select the converted POI', venueToSelect, error)
            await sdk.Editing.clearSelection()
            alert('Street to River+: Conversion completed, but WME could not select the POI. Select it on the map.')
          }
        }
      } catch (error) {
        const context = [completed ? `${completed} conversion(s) completed.` : '', venueChange,
          venueChange ? `Review the unsaved edits for helper segment ${segmentId} or use WME Undo.` : ''].filter(Boolean).join(' ')
        reportError(new Error([error.message, context].filter(Boolean).join(' '), { cause: error }))
      } finally {
        converting = false
        refreshPanel()
      }
    }

    async function clearVenueAddress (venueId) {
      const address = await Venues.getAddress({ venueId })
      const hasStreet = value => value.street && !value.street.isEmpty && !!value.street.name
      if (!hasStreet(address) && !address.houseNumber) return
      const addressData = hasStreet(address) ? {
        streetName: '',
        ...(address.city?.name != null && { cityName: address.city.name }),
        ...(address.state && { stateId: address.state.id }),
        ...(address.country && { countryId: address.country.id })
      } : {}
      await Venues.updateAddress({ venueId, addressData: { ...addressData, houseNumber: '' } })
      const updated = await Venues.getAddress({ venueId })
      if (hasStreet(updated) || updated.houseNumber ||
          ['city', 'state', 'country'].some(key => address[key]?.id !== updated[key]?.id)) {
        throw new Error('WME did not clear the POI street and house number without changing its location.')
      }
    }

    async function mountPanel () {
      const { tabLabel, tabPane } = await sdk.Sidebar.registerScriptTab()
      tabLabel.textContent = 'Street to River+'
      const settingsPanel = document.createElement('div')
      settingsPanel.className = 'str2riv-panel str2riv-settings-panel'
      const segmentPanel = document.createElement('section')
      segmentPanel.className = 'str2riv-panel str2riv-segment-panel'
      segmentPanel.setAttribute('aria-labelledby', 'str2riv-segment-heading')
      const style = document.createElement('style')
      style.textContent = `
        .str2riv-panel { color: var(--content_default, #202124); font-size: 14px; font-weight: 400; line-height: 20px; letter-spacing: .2px; }
        .str2riv-settings-panel { padding: 8px 12px; }
        .str2riv-panel h2, .str2riv-panel h3, .str2riv-panel legend { color: inherit; font: inherit; letter-spacing: inherit; margin: 0; }
        .str2riv-panel .str2riv-heading-label:not(:defined) { display: inline-block; margin-bottom: 8px; }
        .str2riv-panel h2 a { color: inherit; text-decoration: none; }
        .str2riv-panel h2 a:hover, .str2riv-panel h2 a:focus-visible { text-decoration: underline; }
        .str2riv-panel p { margin: 0; }
        .str2riv-panel fieldset { border: 0; margin: 0; padding: 0; min-inline-size: 0; }
        .str2riv-panel legend { padding: 0; }
        .str2riv-panel label { margin: 0; font: inherit; letter-spacing: inherit; }
        .str2riv-panel .str2riv-checkbox { display: flex; align-items: center; gap: 12px; min-height: 24px; cursor: pointer; user-select: none; }
        .str2riv-settings-panel .str2riv-checkbox-row + .str2riv-checkbox-row { margin-top: 7px; }
        .str2riv-panel label[hidden] { display: none; }
        .str2riv-checkbox > input { appearance: none; display: grid; place-content: center; box-sizing: border-box; inline-size: 18px; block-size: 18px; margin: 0; flex: none; border: 2px solid var(--hairline_strong, #90959c); border-radius: 3px; cursor: inherit; }
        .str2riv-checkbox > input:checked { background: var(--primary_variant, #0075e3); border-color: var(--primary_variant, #0075e3); }
        .str2riv-checkbox > input:checked::before { content: ''; inline-size: 4px; block-size: 8px; border: solid var(--on_primary, #fff); border-width: 0 2px 2px 0; transform: translateY(-1px) rotate(45deg); }
        @media (forced-colors: active) {
          .str2riv-checkbox > input { appearance: auto; display: inline-block; }
          .str2riv-checkbox > input:checked::before { content: none; }
        }
        .str2riv-panel .str2riv-widths { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
        .str2riv-panel .str2riv-width { display: flex; flex: 1 1 120px; flex-direction: column; gap: 8px; min-inline-size: 0; }
        .str2riv-panel .str2riv-widths .str2riv-checkbox { flex-basis: 100%; }
        .str2riv-panel select { font: inherit; letter-spacing: inherit; color: inherit; min-height: 40px; background: var(--background_variant, #f2f4f7); padding: 0 12px; border: 0; border-radius: 6px; cursor: pointer; }
        .str2riv-panel select option { color: CanvasText; background: Canvas; }
        .str2riv-panel .str2riv-actions { display: flex; gap: 4px; flex-wrap: wrap; }
        .str2riv-panel button { box-sizing: border-box; max-inline-size: 100%; height: auto; min-height: 24px; overflow-wrap: anywhere; border: 1px solid var(--hairline, #d5d7db); border-radius: 24px; padding: 0 12px; font: inherit; font-size: 12px; font-weight: 500; letter-spacing: inherit; color: inherit; background: var(--background_default, #fff); cursor: pointer; }
        .str2riv-panel button:not(:disabled):hover { background: var(--ink_on_primary_hovered, rgba(32, 33, 36, .04)); }
        .str2riv-panel button:not(:disabled):active { background: var(--surface_alt, #e5f6ff); border-color: var(--primary, #09f); }
        .str2riv-panel button:disabled { color: var(--disabled_text, #b7babf); cursor: not-allowed; }
        .str2riv-panel :focus-visible { outline: 2px solid var(--primary_variant, #0075e3); outline-offset: 2px; }
        .str2riv-panel .str2riv-status { margin-top: 4px; white-space: pre-line; color: var(--content_p3, #72767d); font-size: 12px; }
      `
      const link = document.createElement('a')
      link.href = 'https://github.com/waze-ua/wme-street-to-river-plus-mod'
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      link.textContent = 'Street to River+ (mod) v' + version
      document.head.append(style)
      settingsPanel.append(panelHeading('h2', link))

      function panelHeading (tag, content) {
        const title = document.createElement(tag)
        const label = document.createElement('wz-label')
        label.className = 'str2riv-heading-label'
        if (typeof content === 'string') label.textContent = content
        else label.append(content)
        title.append(label)
        return title
      }

      function group (parent, tag, headingTag, text) {
        const container = document.createElement(tag)
        container.append(panelHeading(headingTag, text))
        parent.append(container)
        return container
      }

      const segmentHeading = panelHeading('h3', tabLabel.textContent)
      segmentHeading.id = 'str2riv-segment-heading'
      const buttonRow = document.createElement('div')
      buttonRow.className = 'str2riv-actions'
      const status = document.createElement('p')
      status.className = 'str2riv-status'
      status.id = 'str2riv-status'
      status.setAttribute('role', 'status')
      const checking = document.createElement('p')
      checking.className = 'str2riv-status'
      checking.textContent = panelText('checking')
      checking.setAttribute('aria-hidden', 'true')
      checking.hidden = true
      const widths = document.createElement('div')
      widths.className = 'str2riv-widths'
      segmentPanel.append(segmentHeading, buttonRow, status, checking, widths)
      const settings = group(settingsPanel, 'section', 'h3', panelText('settings'))
      const options = group(settings, 'fieldset', 'legend', panelText('options'))

      function control (parent, title, input) {
        const label = document.createElement('label')
        if (input.type === 'checkbox') {
          label.className = 'str2riv-checkbox str2riv-checkbox-row'
          label.append(input, title)
        } else {
          label.className = 'str2riv-width'
          label.append(title, input)
        }
        parent.append(label)
        return label
      }

      function widthInput (title, value, onChange) {
        const select = document.createElement('select')
        for (const width of new Set([...WIDTH_SELECT_VALUES, value])) {
          const option = document.createElement('option')
          option.value = width
          option.textContent = width
          select.append(option)
        }
        select.value = value
        select.addEventListener('change', () => {
          onChange(select.value)
          refreshPanel()
        })
        return { select, label: control(widths, title, select) }
      }

      function checkbox (parent, title, checked, onChange, affectsGeometry = true) {
        const useWmeCheckbox = parent === options && window.customElements?.get('wz-checkbox')
        const input = document.createElement(useWmeCheckbox ? 'wz-checkbox' : 'input')
        input.checked = !!checked
        input.addEventListener('change', () => {
          onChange(input.checked)
          if (affectsGeometry) refreshPanel()
        })
        if (useWmeCheckbox) {
          input.className = 'str2riv-checkbox-row'
          input.textContent = title
          parent.append(input)
        } else {
          input.type = 'checkbox'
          control(parent, title, input)
        }
        return input
      }

      const start = widthInput(getString(idWidth), getLastRiverWidth(defaultWidth), value => {
        setLastRiverWidth(value)
        if (uniform.checked) syncWidths()
      })
      const end = widthInput(getString(idWidthEnd), getLastRiverWidthEnd(defaultWidth), setLastRiverWidthEnd)
      function syncWidths () {
        const value = start.select.value
        if (end.select.value !== value && !Array.from(end.select.options).some(option => option.value === value)) {
          const option = document.createElement('option')
          option.value = value
          option.textContent = value
          end.select.append(option)
        }
        setLastRiverWidthEnd(value)
        end.select.value = value
      }
      const uniform = checkbox(widths, getString(idWidthUniform), getLastRiverWidthUniform(true), checked => {
        setLastRiverWidthUniform(checked)
        end.label.hidden = checked
        if (checked) syncWidths()
      })
      if (uniform.checked) {
        end.label.hidden = true
        syncWidths()
      }
      checkbox(options, getString(idUnlimitedSize), getLastIsUnlimitedSize(false), setLastIsUnlimitedSize)
      checkbox(options, getString(idDeleteSegment), getLastIsDeleteSegment(true), setLastIsDeleteSegment, false)
      checkbox(options, getString(idAttachCrossing), getLastAttachCrossing(false), setLastAttachCrossing)
      checkbox(options, getString(idEndCapRound), getLastEndCapRound(true), setLastEndCapRound)

      const buttons = actions.map(([label, category]) => {
        const button = document.createElement('button')
        button.type = 'button'
        button.textContent = getString(label)
        button.title = getString(idTitle)
        button.disabled = true
        button.setAttribute('aria-describedby', status.id)
        button.addEventListener('click', () => doPOI(category))
        buttonRow.append(button)
        return button
      })
      tabPane.append(settingsPanel)
      let revision = 0
      let queued = false
      function showStatus (text) {
        if (status.textContent !== text) status.textContent = text
      }

      refreshPanel = () => {
        revision++
        for (const button of buttons) button.disabled = true
        if (converting) {
          checking.hidden = true
          status.hidden = false
          status.setAttribute('aria-busy', 'false')
          return showStatus(panelText('working'))
        }
        checking.hidden = false
        status.hidden = true
        status.setAttribute('aria-busy', 'true')
        if (queued) return
        queued = true
        return Promise.resolve().then(async () => {
          queued = false
          const current = revision
          if (converting) return
          const isCurrent = () => current === revision && !converting
          try {
            const ids = await selectedSegments()
            if (!isCurrent()) return
            const options = conversionOptions()
            const helpers = []
            let blocked
            for (const id of ids) {
              try {
                helpers.push(await readHelper(id))
              } catch (error) {
                if (!(error instanceof Ineligible)) throw error
                blocked ??= error
              }
              if (!isCurrent()) return
            }
            if (!helpers.length) throw blocked
            const venues = await Venues.getAll()
            if (!isCurrent()) return
            const results = actions.map(([, category]) => {
              let reason
              let count = 0
              try {
                const candidates = venuesFor(venues, category)
                for (const helper of helpers) {
                  try {
                    planConversion(helper, category, options, candidates)
                    count++
                  } catch (error) {
                    if (!(error instanceof Ineligible)) throw error
                    reason ??= error.message
                  }
                }
              } catch (error) {
                if (!(error instanceof Ineligible)) throw error
                reason = error.message
              }
              return { count, text: count ? panelText('eligible', count, ids.length) : reason }
            })
            results.forEach(({ count }, i) => { buttons[i].disabled = !count })
            showStatus(results.every(result => result.text === results[0].text) ? results[0].text :
              results.map(({ text }, i) => `${buttons[i].textContent}: ${text}`).join('\n'))
          } catch (error) {
            if (!isCurrent()) return
            if (error instanceof Ineligible) showStatus(error.message)
            else {
              console.error('[Street to River+] Eligibility check failed', error)
              showStatus(panelText('failed'))
            }
          } finally {
            if (isCurrent()) {
              checking.hidden = true
              status.hidden = false
              status.setAttribute('aria-busy', 'false')
            }
          }
        })
      }
      function mountSegmentControls () {
        const attributes = document.querySelector('#segment-edit-general > form.attributes-form')
        // Elevation is the last field in the form. Keep the script controls outside it.
        if (attributes && attributes.nextElementSibling !== segmentPanel) {
          attributes.after(segmentPanel)
          return refreshPanel()
        }
      }

      // The SDK announces editor changes, but WME can render or replace the DOM afterward.
      const observer = new MutationObserver(records => {
        if (segmentPanel.isConnected) return
        if (records.some(record => record.addedNodes.length || Array.from(record.removedNodes).includes(segmentPanel)))
          mountSegmentControls()
      })
      observer.observe(document.body, { childList: true, subtree: true })
      sdk.Events.on({ eventName: 'wme-feature-editor-opened', eventHandler: mountSegmentControls })

      for (const eventName of ['wme-selection-changed', 'wme-after-edit', 'wme-after-undo', 'wme-save-finished',
        'wme-save-mode-changed', 'wme-map-data-loaded', 'wme-sidebar-tab-opened', 'wme-logged-out', 'wme-logged-in']) {
        sdk.Events.on({ eventName, eventHandler: refreshPanel })
      }
      await (mountSegmentControls() ?? refreshPanel())
    }

    function CalcRL (components) {
      var count = components.length
      var j = count - 1
      var area = 0

      for (var i = 0; i < count; ++i) {
        area += (components[i].y * components[j].x) - (components[i].x * components[j].y)
        j = i
      }
      return area < 0 ? 1 : -1 // 1 - по часовой, -1 - против часовой
    }

    function clampWidthMeters (n, fallbackMeters) {
      var x = Number(n)
      var fb = Number(fallbackMeters)
      if (!Number.isFinite(x) || x <= 0) x = Number.isFinite(fb) && fb > 0 ? fb : 15
      return Math.min(WIDTH_MAX, Math.max(WIDTH_MIN, x))
    }

    /** @returns {{ start: number, end: number }|null} */
    function parseWidthRangeMetersFromName (name) {
      if (!name || typeof name !== 'string') return null
      var s = name.trim()
      var mRange = /^(\d+(?:\.\d+)?)\s*(m|м)\s*[-–—]\s*(\d+(?:\.\d+)?)\s*(m|м)(?![\p{L}\p{N}_])/iu
      if (mRange.test(s)) {
        return {
          start: clampWidthMeters(RegExp.$1, defaultWidth),
          end: clampWidthMeters(RegExp.$3, defaultWidth)
        }
      }
      var ftRange = /^(\d+(?:\.\d+)?)\s*ft\s*[-–—]\s*(\d+(?:\.\d+)?)\s*ft\b/i
      if (ftRange.test(s)) {
        return {
          start: clampWidthMeters(parseFloat(RegExp.$1) * 0.3048, defaultWidth),
          end: clampWidthMeters(parseFloat(RegExp.$2) * 0.3048, defaultWidth)
        }
      }
      return null
    }

    /** @returns {number|null} */
    function parseSingleWidthMetersFromName (name) {
      if (!name || typeof name !== 'string') return null
      var s = name.trim()
      if (/^(\d+(?:\.\d+)?)\s*(m|м)(?![\p{L}\p{N}_])/iu.test(s))
        return clampWidthMeters(RegExp.$1, defaultWidth)
      if (/^(\d+(?:\.\d+)?)\s*ft\b/i.test(s))
        return clampWidthMeters(parseFloat(RegExp.$1) * 0.3048, defaultWidth)
      return null
    }

    function getRiverWidthRangeFromStreetAndPanel (name, options) {
      var range = parseWidthRangeMetersFromName(name)
      if (range) return range
      var one = parseSingleWidthMetersFromName(name)
      if (one != null) return { start: one, end: one }
      var wStart = clampWidthMeters(options.start, defaultWidth)
      if (options.uniform)
        return { start: wStart, end: wStart }
      return {
        start: wStart,
        end: clampWidthMeters(options.end, defaultWidth)
      }
    }

    function vertexWidthsMeters (vertices, wStart, wEnd) {
      var n = vertices.length
      if (n === 0) return []
      if (n === 1) return [clampWidthMeters(wStart, defaultWidth)]
      var cumulative = [0]
      var total = 0
      for (var i = 0; i < n - 1; i++) {
        total += geodesicDistance(vertices[i], vertices[i + 1])
        cumulative.push(total)
      }
      var out = []
      for (var j = 0; j < n; j++) {
        var t = total === 0 ? 0 : cumulative[j] / total
        out.push(wStart + t * (wEnd - wStart))
      }
      return out
    }

    function stripRiverWidthPrefixFromStreetName (name) {
      if (name == null) return ''
      var s = String(name)
      s = s.replace(/^\d+(?:\.\d+)?\s*(?:m|м)\s*[-–—]\s*\d+(?:\.\d+)?\s*(?:m|м)\s*/i, '')
      s = s.replace(/^\d+(?:\.\d+)?\s*ft\s*[-–—]\s*\d+(?:\.\d+)?\s*ft\s*/i, '')
      s = s.replace(/^\d+(?:\.\d+)?\s*(?:m|м)\s*/i, '')
      s = s.replace(/^\d+(?:\.\d+)?\s*ft\s*/i, '')
      return s.trim()
    }

    function riverRingEdgesShareVertex (i, j, n) {
      var i2 = (i + 1) % n
      var j2 = (j + 1) % n
      return i === j || i === j2 || i2 === j || i2 === j2
    }

    /** Proper interior intersection (excluding endpoints); map XY. */
    function segmentProperIntersectionXY (a, b, c, d, eps) {
      var e = eps == null ? 1e-9 : eps
      var rx = b.x - a.x, ry = b.y - a.y
      var sx = d.x - c.x, sy = d.y - c.y
      var denom = rx * sy - ry * sx
      if (Math.abs(denom) < e) return null
      var qpx = c.x - a.x, qpy = c.y - a.y
      var t = (qpx * sy - qpy * sx) / denom
      var u = (qpx * ry - qpy * rx) / denom
      if (t <= e || t >= 1 - e || u <= e || u >= 1 - e) return null
      return { x: a.x + t * rx, y: a.y + t * ry }
    }

    /** Fallback: point on first segment (clamped) when segments touch/cross. */
    function intersectionOnSegmentsClampedXY (a, b, c, d) {
      var rx = b.x - a.x, ry = b.y - a.y
      var sx = d.x - c.x, sy = d.y - c.y
      var denom = rx * sy - ry * sx
      if (Math.abs(denom) < 1e-14) return null
      var qpx = c.x - a.x, qpy = c.y - a.y
      var t = (qpx * sy - qpy * sx) / denom
      var u = (qpx * ry - qpy * rx) / denom
      if (t < -1e-6 || t > 1 + 1e-6 || u < -1e-6 || u > 1 + 1e-6) return null
      var tt = Math.max(0, Math.min(1, t))
      return { x: a.x + tt * rx, y: a.y + tt * ry }
    }

    function findRiverRingCrossingEdgePair (pts) {
      var n = pts.length
      if (n < 4) return null
      for (var i = 0; i < n; i++) {
        var ia = (i + 1) % n
        for (var j = i + 1; j < n; j++) {
          if (riverRingEdgesShareVertex(i, j, n)) continue
          var ja = (j + 1) % n
          if (isIntersectingLines(pts[i], pts[ia], pts[j], pts[ja]))
            return { i: i, j: j }
        }
      }
      return null
    }

    function riverRingSelfIntersects (pts) {
      return findRiverRingCrossingEdgePair(pts) != null
    }

    /**
     * Cut a self-crossing loop: rotate by i, replace chain r[1]..r[jR] with vertex I.
     * Returns new ring or null if cut would delete the anchor index or is degenerate.
     */
    function applyRiverRingSpliceAt (pts, i, j, I) {
      var n = pts.length
      var jR = (j - i + n) % n
      if (jR < 2 || jR >= n - 1) return null
      var r = []
      for (var k = 0; k < n; k++) r.push(pts[(i + k) % n])
      var idx0inR = (n - i) % n
      if (idx0inR >= 1 && idx0inR <= jR) return null
      var out = [r[0], point(I.x, I.y)]
      for (k = jR + 1; k < n; k++) out.push(r[k])
      var startIdx = idx0inR === 0 ? 0 : idx0inR - jR + 1
      var m = out.length
      var final = []
      for (k = 0; k < m; k++) final.push(out[(startIdx + k) % m])
      return final
    }

    function tryRiverRingSpliceRepairs (pts, i, j, I) {
      var a = applyRiverRingSpliceAt(pts, i, j, I)
      if (a && a.length >= 4 && !riverRingSelfIntersects(a)) {
        pts.length = 0
        for (var k = 0; k < a.length; k++) pts.push(a[k])
        return true
      }
      var b = applyRiverRingSpliceAt(pts, j, i, I)
      if (b && b.length >= 4 && !riverRingSelfIntersects(b)) {
        pts.length = 0
        for (k = 0; k < b.length; k++) pts.push(b[k])
        return true
      }
      return false
    }

    /** Remove bow-tie / fold from offset polygon (in place). */
    function ensureRiverRingSimple (polyPoints) {
      if (!polyPoints || polyPoints.length < 4) return
      var maxIter = 48
      var iter = 0
      while (iter++ < maxIter && polyPoints.length > 4 && riverRingSelfIntersects(polyPoints)) {
        var cr = findRiverRingCrossingEdgePair(polyPoints)
        if (!cr) break
        var i = cr.i
        var j = cr.j
        var ia = (i + 1) % polyPoints.length
        var ja = (j + 1) % polyPoints.length
        var I = segmentProperIntersectionXY(polyPoints[i], polyPoints[ia], polyPoints[j], polyPoints[ja], 1e-10)
        if (!I) I = intersectionOnSegmentsClampedXY(polyPoints[i], polyPoints[ia], polyPoints[j], polyPoints[ja])
        if (I && tryRiverRingSpliceRepairs(polyPoints, i, j, I)) {
          continue
        }
        var rem = (cr.i + 1) % polyPoints.length
        polyPoints.splice(rem, 1)
      }
      // If still self-intersecting (e.g. hit maxIter), keep removing one vertex per crossing until simple or minimal ring.
      var guard = 0
      while (polyPoints.length > 4 && riverRingSelfIntersects(polyPoints) && guard++ < 96) {
        var cr2 = findRiverRingCrossingEdgePair(polyPoints)
        if (!cr2) break
        polyPoints.splice((cr2.i + 1) % polyPoints.length, 1)
      }
    }

    function segmentUnitXY (fromPt, toPt) {
      var dx = toPt.x - fromPt.x
      var dy = toPt.y - fromPt.y
      var len = Math.sqrt(dx * dx + dy * dy)
      if (len < 1e-12) return { ux: 1, uy: 0, len: 0 }
      return { ux: dx / len, uy: dy / len, len: len }
    }

    /** Edge of the strip whose midpoint lies nearest to capVertex; widthApprox tunes length penalty (map units). */
    function findRiverCapEdgeNearVertex (polyPoints, capVertex, widthApprox) {
      var n = polyPoints.length
      var best = -1
      var bestScore = 1e300
      var wa = widthApprox > 0 ? widthApprox : 1
      for (var i = 0; i < n; i++) {
        var j = (i + 1) % n
        var a = polyPoints[i]
        var b = polyPoints[j]
        var elen = distanceXY(a, b)
        if (elen < 1e-8) continue
        var mx = (a.x + b.x) * 0.5
        var my = (a.y + b.y) * 0.5
        var dmx = mx - capVertex.x
        var dmy = my - capVertex.y
        var dmid = Math.sqrt(dmx * dmx + dmy * dmy)
        var pen = Math.abs(elen - wa) * 0.2
        var sc = dmid + pen
        if (sc < bestScore) {
          bestScore = sc
          best = i
        }
      }
      return best
    }

    /**
     * Replace straight cap L–R with L–P–Q–R: P,Q at ¼ and ¾ along the cap, shifted **outward** (opposite the
     * river body / axis) so the tip bulges instead of notching inward. `axisUx,axisUy` is unit vector along the helper into the strip.
     */
    function chamferRiverCapAtEdge (polyPoints, edgeStartIdx, axisUx, axisUy) {
      var n = polyPoints.length
      if (n < 4 || edgeStartIdx < 0 || edgeStartIdx >= n) return
      var i = edgeStartIdx
      var j = (i + 1) % n
      var L = polyPoints[i]
      var R = polyPoints[j]
      if (!L || !R) return
      var dcx = R.x - L.x
      var dcy = R.y - L.y
      var capLen = Math.sqrt(dcx * dcx + dcy * dcy)
      if (capLen < 1e-10) return
      dcx /= capLen
      dcy /= capLen
      var depth = Math.min(capLen * 0.32, capLen * 0.24)
      if (depth < 1e-12) return
      var t1 = 0.25
      var t2 = 0.75
      var Px = L.x + dcx * (capLen * t1) - axisUx * depth
      var Py = L.y + dcy * (capLen * t1) - axisUy * depth
      var Qx = L.x + dcx * (capLen * t2) - axisUx * depth
      var Qy = L.y + dcy * (capLen * t2) - axisUy * depth
      polyPoints.splice(i + 1, 0,
        point(Px, Py),
        point(Qx, Qy))
    }

    /** Two extra vertices on each end cap (45° style bevel along river axis). */
    function applyRiverEndCapChamfers45 (polyPoints, streetVertices, firstIndex, vertexWidths, capWidthStart, capWidthEnd) {
      var nv = streetVertices.length
      if (nv < 2 || !polyPoints || polyPoints.length < 4) return
      var v0 = streetVertices[firstIndex]
      var v1 = streetVertices[firstIndex + 1]
      var vA = streetVertices[nv - 2]
      var vB = streetVertices[nv - 1]
      if (!v0 || !v1 || !vA || !vB) return
      var uS = segmentUnitXY(v0, v1)
      if (uS.len < 1e-10) return
      var uE = segmentUnitXY(vB, vA)
      if (uE.len < 1e-10) return
      var w0 = vertexWidths[firstIndex] || 15
      var w1 = vertexWidths[nv - 1] || w0
      var wa0 = capWidthStart > 0 ? capWidthStart : w0
      var wa1 = capWidthEnd > 0 ? capWidthEnd : w1

      var idx0 = findRiverCapEdgeNearVertex(polyPoints, v0, wa0)
      if (idx0 < 0) return
      chamferRiverCapAtEdge(polyPoints, idx0, uS.ux, uS.uy)

      var idx1 = findRiverCapEdgeNearVertex(polyPoints, vB, wa1)
      if (idx1 < 0 || idx1 === idx0) return
      chamferRiverCapAtEdge(polyPoints, idx1, uE.ux, uE.uy)
    }

    const earthRadius = 6378137
    const radians = Math.PI / 180
    const point = (x, y) => ({ x, y })
    const distanceXY = (a, b) => Math.hypot(a.x - b.x, a.y - b.y)

    function project (coordinates) {
      const [lon, lat] = Array.isArray(coordinates) ? coordinates : []
      if (!Number.isFinite(lon) || !Number.isFinite(lat) || Math.abs(lon) > 180 || Math.abs(lat) > 85.05112878)
        throw new Ineligible('coordinateRange')
      return point(lon * radians * earthRadius, Math.asinh(Math.tan(lat * radians)) * earthRadius)
    }

    function unproject ({ x, y }) {
      return [x / earthRadius / radians, Math.atan(Math.sinh(y / earthRadius)) / radians]
    }

    function geodesicDistance (a, b) {
      const [lonA, latA] = unproject(a).map(value => value * radians)
      const [lonB, latB] = unproject(b).map(value => value * radians)
      const h = Math.sin((latB - latA) / 2) ** 2 + Math.cos(latA) * Math.cos(latB) * Math.sin((lonB - lonA) / 2) ** 2
      return 2 * earthRadius * Math.asin(Math.sqrt(Math.min(1, h)))
    }

    function openRing (points) {
      const result = points.filter((p, i) => i === 0 || distanceXY(p, points[i - 1]) > 1e-7)
      if (result.length > 1 && distanceXY(result[0], result.at(-1)) <= 1e-7) result.pop()
      return result
    }

    function polygon (points) {
      const ring = openRing(points)
      const origin = ring[0]
      const area = ring.reduce((sum, a, i) => {
        const b = ring[(i + 1) % ring.length]
        return sum + (a.x - origin.x) * (b.y - origin.y) - (b.x - origin.x) * (a.y - origin.y)
      }, 0)
      if (ring.length < 3 || !Number.isFinite(area) || Math.abs(area) < 1e-10 || riverRingSelfIntersects(ring))
        throw new Ineligible('invalidPolygon')
      const coordinates = ring.map(unproject)
      if (coordinates.some(([lon, lat]) => Math.abs(lon) > 180 || Math.abs(lat) > 85.05112878))
        throw new Ineligible('coordinateRange')
      return { type: 'Polygon', coordinates: [[...coordinates, [...coordinates[0]]]] }
    }

    function onEdge (p, a, b) {
      const dx = b.x - a.x
      const dy = b.y - a.y
      const length = Math.hypot(dx, dy)
      if (!length) return distanceXY(p, a) <= 1e-7
      const along = ((p.x - a.x) * dx + (p.y - a.y) * dy) / length
      return along >= -1e-7 && along <= length + 1e-7 &&
        Math.abs((p.x - a.x) * dy - (p.y - a.y) * dx) <= 1e-7 * length
    }

    function isIntersectingLines (a, b, c, d) {
      return !!segmentProperIntersectionXY(a, b, c, d) ||
        onEdge(a, c, d) || onEdge(b, c, d) || onEdge(c, a, b) || onEdge(d, a, b)
    }

    function inRing (p, ring) {
      let inside = false
      for (let i = 0; i < ring.length; i++) {
        const a = ring[i]
        const b = ring[(i + 1) % ring.length]
        if (onEdge(p, a, b)) return true
        if ((a.y > p.y) !== (b.y > p.y) && p.x < a.x + (b.x - a.x) * (p.y - a.y) / (b.y - a.y))
          inside = !inside
      }
      return inside
    }

    function contains (venue, p) {
      return inRing(p, venue.rings[0]) && !venue.rings.slice(1).some(ring => inRing(p, ring))
    }

    function crossings (ring, a, b) {
      return ring.flatMap((p, index) => {
        const q = ring[(index + 1) % ring.length]
        const hit = intersectionOnSegmentsClampedXY(a, b, p, q)
        return hit ? [{ index, hit }] : []
      })
    }

    function crossesBoundary (venue, a, b) {
      const startInside = contains(venue, a)
      const endInside = contains(venue, b)
      if (startInside && endInside) return false
      const hits = venue.rings.flatMap(ring => crossings(ring, a, b).map(({ hit }) => hit))
        .filter(hit => distanceXY(a, hit) > 1e-7 && distanceXY(b, hit) > 1e-7)
        .sort((p, q) => distanceXY(a, p) - distanceXY(a, q))
      if (startInside !== endInside) return hits.length > 0
      return hits.some((p, i) => {
        const q = hits[i + 1]
        if (!q || distanceXY(p, q) <= 1e-7) return false
        const midpoint = point((p.x + q.x) / 2, (p.y + q.y) / 2)
        return contains(venue, midpoint) && !venue.rings.some(ring =>
          ring.some((r, j) => onEdge(midpoint, r, ring[(j + 1) % ring.length])))
      })
    }

    function closestIndex (points, target) {
      return points.reduce((best, p, i) => distanceXY(p, target) < distanceXY(points[best], target) ? i : best, 0)
    }

    function donorRing (main, donor, start, end) {
      const [outer] = main.rings
      const [other] = donor.rings
      const at = closestIndex(outer, start)
      const from = closestIndex(other, end)
      const direction = CalcRL(outer) === CalcRL(other) ? 1 : -1
      const rotated = other.map((_, i) => other[(from + direction * i + other.length) % other.length])
      return [...outer.slice(0, at + 1), ...rotated, ...outer.slice(at + 1)]
    }

    function lineIntersection (a, b, c, d) {
      const rx = b.x - a.x, ry = b.y - a.y
      const sx = d.x - c.x, sy = d.y - c.y
      const denominator = rx * sy - ry * sx
      if (Math.abs(denominator) <= 1e-10 * Math.hypot(rx, ry) * Math.hypot(sx, sy)) return null
      const t = ((c.x - a.x) * sy - (c.y - a.y) * sx) / denominator
      return point(a.x + t * rx, a.y + t * ry)
    }

    function ribbon (vertices, widths, first, outside, options) {
      const last = options.unlimited ? vertices.length - 1 : Math.min(vertices.length - 1, first + 26)
      const left = []
      const right = []
      let previous
      let capStart, capEnd
      for (let i = first; i < last; i++) {
        const a = vertices[i], b = vertices[i + 1]
        const { ux, uy } = segmentUnitXY(a, b)
        const offset = (p, width, side) => {
          const delta = side * width * Math.cosh(p.y / earthRadius) / 2
          return point(p.x + uy * delta, p.y - ux * delta)
        }
        const la = offset(a, widths[i], 1), lb = offset(b, widths[i + 1], 1)
        const ra = offset(a, widths[i], -1), rb = offset(b, widths[i + 1], -1)
        if (i === first) capStart = distanceXY(la, ra)
        if (i >= outside) {
          const join = (edge, start, end) => {
            const intersection = edge && lineIntersection(...edge, start, end)
            // Near reversals can otherwise send an offset intersection far from the helper.
            return intersection && distanceXY(a, intersection) <= 4 * distanceXY(a, start) ? intersection : start
          }
          left.push(join(previous?.left, la, lb))
          right.push(join(previous?.right, ra, rb))
        }
        previous = { left: [la, lb], right: [ra, rb] }
        capEnd = distanceXY(lb, rb)
      }
      left.push(previous.left[1])
      right.push(previous.right[1])
      const points = [left[0], ...right, ...left.slice(1).reverse()]
      if (options.round && points.length >= 4)
        applyRiverEndCapChamfers45(points, vertices.slice(0, last + 1), first, widths, capStart, capEnd)
      return points
    }

    function helperVertices (segment) {
      if (segment.geometry?.type !== 'LineString' || !Array.isArray(segment.geometry.coordinates))
        throw new Ineligible('notLine')
      const vertices = segment.geometry.coordinates.map(project).filter((p, i, all) =>
        i === 0 || distanceXY(p, all[i - 1]) > 1e-7)
      if (vertices.length < 2) throw new Ineligible('collapsed')
      if (vertices.some((p, i) => i > 0 && Math.abs(p.x - vertices[i - 1].x) > Math.PI * earthRadius))
        throw new Ineligible('antimeridian')
      return vertices
    }

    function venuesFor (venues, category) {
      return venues
        .filter(venue => venue.categories[0] === category && venue.geometry?.type === 'Polygon')
        .map(venue => ({ id: venue.id, rings: venue.geometry.coordinates.map(ring => openRing(ring.map(project))) }))
        .filter(venue => venue.rings[0]?.length >= 3)
    }

    function planConversion (helper, category, options, venues) {
      const { name } = helper
      const vertices = [...helper.vertices]
      const first = vertices[0], last = vertices.at(-1)
      const attach = options.attach
      let main = venues.findLast(venue => contains(venue, first))
      let donor = attach ? venues.findLast(venue => contains(venue, last)) : null
      const crossing = attach && venues.find(venue => crossesBoundary(venue, first, vertices[1]))
      const attachAtCrossing = crossing && (!main || main.id === crossing.id)
      if (attachAtCrossing) main = crossing
      if (donor?.id === main?.id) donor = null
      if (!attach && main && vertices.length === 2 && !contains(main, last)) main = null
      const crossesOther = !attach && main && venues.some(venue => venue.id !== main.id &&
        vertices.slice(1).some((b, i) => crossesBoundary(venue, vertices[i], b)))
      const replace = main && !donor && !attachAtCrossing && !crossesOther && vertices.length > 2
      const extend = main && !replace
      let outside = 0
      if (extend) {
        outside = vertices.findIndex(p => !contains(main, p))
        if (outside === -1 || outside > 1)
          throw new Ineligible(outside === -1 ? 'inside' : 'multipleInside')
        if (main.rings.length > 1 || donor?.rings.length > 1)
          throw new Ineligible('holes')
      }
      if (main && donor) return { venueId: main.id, donorId: donor.id, geometry: polygon(donorRing(main, donor, first, last)) }

      let { start, end } = getRiverWidthRangeFromStreetAndPanel(name, options)
      if (!extend && vertices.length === 2) {
        const length = geodesicDistance(first, last)
        if (Math.min(start, end) * length < 100) {
          if (length < 10) {
            const scale = 10 / length
            vertices[1] = point(first.x + (last.x - first.x) * scale, first.y + (last.y - first.y) * scale)
            start = end = 10
          } else {
            const scale = 100 / (length * Math.min(start, end))
            start *= scale
            end *= scale
          }
        }
      }
      const widths = vertexWidthsMeters(vertices, start, end)
      if (extend && outside === 0 && !contains(main, vertices[1])) {
        const hits = crossings(main.rings[0], first, vertices[1])
        if (hits.length) {
          const hit = hits[closestIndex(hits.map(({ hit }) => hit), vertices[1])].hit
          const fraction = geodesicDistance(first, hit) / geodesicDistance(first, vertices[1])
          widths[0] += fraction * (widths[1] - widths[0])
          vertices[0] = hit
        }
      }
      const points = ribbon(vertices, widths, Math.max(0, outside - 1), outside, options)
      if (points.length >= 4) ensureRiverRingSimple(points)
      const clearAddress = category !== 'OTHER'
      if (!extend) return {
        venueId: main?.id, geometry: polygon(points), clearAddress, select: true,
        name: name ? stripRiverWidthPrefixFromStreetName(name) : undefined
      }

      const outer = main.rings[0]
      const exit = vertices[Math.max(1, outside)]
      const hits = crossings(outer, first, vertices[1])
      if (!hits.length) throw new Ineligible('noCrossing')
      const edge = hits[closestIndex(hits.map(({ hit }) => hit), exit)].index
      const anchor = closestIndex(points, exit)
      const ordered = points.map((_, i) => points[(anchor + i) % points.length])
        .filter(p => !contains(main, p))
      if (ordered.length < 2) throw new Ineligible('notEnoughOutside')
      const next = outer[(edge + 1) % outer.length]
      if (isIntersectingLines(outer[edge], ordered[0], next, ordered.at(-1))) ordered.reverse()
      return {
        venueId: main.id,
        geometry: polygon([...outer.slice(0, edge + 1), ...ordered, ...outer.slice(edge + 1)]),
        clearAddress
      }
    }

    // 2013-06-09: Save current river width (end of taper; panel)
    function setLastRiverWidthEnd (riverWidth) {
      if (typeof Storage !== 'undefined')
        localStorage.riverWidthEnd = Number(riverWidth)
      else
        console_log('No web storage support')
    }

    function getLastRiverWidthEnd (defaultRiverWidth) {
      if (typeof Storage !== 'undefined' && localStorage.riverWidthEnd != null && localStorage.riverWidthEnd !== '')
        return Number(localStorage.riverWidthEnd)
      return getLastRiverWidth(defaultRiverWidth)
    }

    function setLastRiverWidthUniform (uniform) {
      if (typeof Storage !== 'undefined')
        localStorage.riverWidthUniform = uniform ? '1' : '0'
      else
        console_log('No web storage support')
    }

    function getLastRiverWidthUniform (defaultUniform) {
      if (typeof Storage !== 'undefined' && localStorage.riverWidthUniform != null && localStorage.riverWidthUniform !== '')
        return localStorage.riverWidthUniform === '1' || Number(localStorage.riverWidthUniform) === 1
      return defaultUniform !== false
    }

    function setLastAttachCrossing (on) {
      if (typeof Storage !== 'undefined')
        localStorage.riverAttachCrossing = on ? '1' : '0'
      else
        console_log('No web storage support')
    }

    function getLastAttachCrossing (defaultOn) {
      if (typeof Storage !== 'undefined' && localStorage.riverAttachCrossing != null && localStorage.riverAttachCrossing !== '')
        return localStorage.riverAttachCrossing === '1' || Number(localStorage.riverAttachCrossing) === 1
      return !!defaultOn
    }

    function setLastEndCapRound (on) {
      if (typeof Storage !== 'undefined')
        localStorage.riverEndCapRound = on ? '1' : '0'
      else
        console_log('No web storage support')
    }

    function getLastEndCapRound (defaultOn) {
      if (typeof Storage !== 'undefined' && localStorage.riverEndCapRound != null && localStorage.riverEndCapRound !== '')
        return localStorage.riverEndCapRound === '1' || Number(localStorage.riverEndCapRound) === 1
      return !!defaultOn
    }

    // 2013-06-09: Save current river Width
    function setLastRiverWidth (riverWidth) {
      if (typeof (Storage) !== 'undefined') {
        // 2013-06-09: Yes! localStorage and localStorage support!
        localStorage.riverWidth = Number(riverWidth)
      } else {
        // Sorry! No web storage support..
        console_log('No web storage support')
      }
    }

    // 2013-06-09: Returns last saved river width
    function getLastRiverWidth (defaultRiverWidth) {
      if (typeof (Storage) !== 'undefined') {
        // 2013-06-09: Yes! localStorage and localStorage support!
        if (localStorage.riverWidth)
          return Number(localStorage.riverWidth)
        else
          return Number(defaultRiverWidth) // Default river width
      } else {
        // Sorry! No web storage support..
        return Number(defaultRiverWidth) // Default river width
      }
    }

    // 2013-10-20: Save current unlimited size preference
    function setLastIsUnlimitedSize (isUnlimitedSize) {
      if (typeof (Storage) !== 'undefined') {
        // 2013-06-09: Yes! localStorage and localStorage support!
        localStorage.isUnlimitedSize = Number(isUnlimitedSize)
      } else {
        // Sorry! No web storage support..
        console_log('No web storage support')
      }
    }

    // 2013-10-20: Returns last saved unlimited size preference
    function getLastIsUnlimitedSize (defaultValue) {
      if (typeof (Storage) !== 'undefined') {
        // 2013-10-20: Yes! localStorage and localStorage support!
        if (localStorage.isUnlimitedSize)
          return Number(localStorage.isUnlimitedSize)
        else
          return Number(defaultValue) // Default preference
      } else {
        // Sorry! No web storage support..
        return Number(defaultValue) // Default preference
      }
    }

    // 2013-10-20: Save current unlimited size preference
    function setLastIsDeleteSegment (isDeleteSegment) {
      if (typeof (Storage) !== 'undefined') {
        // 2013-06-09: Yes! localStorage and localStorage support!
        localStorage.isDeleteSegment = Number(isDeleteSegment)
      } else {
        // Sorry! No web storage support..
        console_log('No web storage support')
      }
    }

    // 2013-10-20: Returns last saved unlimited size preference
    function getLastIsDeleteSegment (defaultValue) {
      if (typeof (Storage) !== 'undefined') {
        // 2013-10-20: Yes! localStorage and localStorage support!
        if (localStorage.isDeleteSegment)
          return Number(localStorage.isDeleteSegment)
        else
          return Number(defaultValue) // Default preference
      } else {
        // Sorry! No web storage support..
        return Number(defaultValue) // Default preference
      }
    }

    // 2014-06-05: Translate text to different languages
    function intLanguageStrings () {
      switch (scriptLanguage) {
        case 'es': // 2014-06-05: Spanish
          langText = ['', 'Ancho (metros)', 'Cree una nueva calle, selecciónela y oprima este botón.', 'Calle a Río', 'Tamaño ilimitado',
            '¡No se encontró una calle sin guardar!', 'Todos los segmentos de la calle adentro del río. No se puede continuar.',
            'Múltiples segmentos de la calle dentro del río. No se puede continuar', 'Other', 'Forest', 'Delete segment', 'Canal', 'Ancho final (m)',
            'Mismo ancho en todo el tramo', 'Sustituir POI si el 1.er tramo cruza el borde',
            'Redondear extremos del tramo']
          break
        case 'fr': // 2014-06-05: French
          langText = ['', 'Largeur (mètres)', 'Créez une nouvelle rue, sélectionnez-la et cliquez sur ce bouton.', 'Rue en rivière', 'Taille illimitée (dangereux)',
            'Pas de nouvelle rue non enregistrée trouvée !', 'Tous les segments de la rue sont dans la rivière. Impossible de continuer.',
            'Plusieurs segments de rue dans la rivière. Impossible de continuer.', 'Other', 'Forest', 'Delete segment', 'Canal', 'Largeur fin (m)',
            'Même largeur sur toute la longueur', 'Remplacer le POI si le 1er segment croise le bord',
            'Arrondir les extrémités du ruban']
          break
        case 'ru': // 2014-06-05: Russian
          langText = ['', 'Ширина (в метрах)', 'Создайте новую дорогу (не сохраняйте), выберите ее и нажмите эту кнопку.', 'Река', 'Вся длина',
            'Не выделено ни одной не сохраненной дороги!', 'Все сегменты дороги находятся внутри реки. Преобразование невозможно.',
            'Слишком много сегментов дороги находится внутри реки. Преобразование невозможно.', 'Контур', 'Лес', 'Удалить сегмент', 'Канал', 'Ширина в конце (м)',
            'Одна ширина на всю длину', 'Дополнять POI при пересечении 1-го сегмента (сохранять контур)',
            'Закруглять торцы полосы']
          break
        case 'uk': // 2018-05-03: Ukrainian
          langText = ['', 'Ширина (в метрах)', 'Створіть нову дорогу (не зберігайте і не знімайте виділення) та натисніть цю кнопку.', 'Ріка', 'Безлімітна довжина (небезпечно)',
            'Не виділено жодної незбереженої дороги!', 'Усі сегменти дороги знаходяться всередині ріки. Перетворення неможливе.',
            'Занадто багато сегментів дороги знаходяться всередині ріки. Перетворення неможливе.', 'Контур', 'Ліс', 'Видалити сегмент', 'Канал', 'Ширина в кінці (м)',
            'Та сама ширина на всю довжину', 'Доповнювати POI при перетині 1-го сегмента (зберігати контур)',
            'Заокруглювати кінці смуги']
          break
        case 'hu': // 2014-07-02: Hungarian
          langText = ['', 'Szélesség (méter)', 'Hozzon létre egy új utcát, válassza ki, majd kattintson erre a gombra.', 'Utcából folyó', 'Korlátlan méretű (nem biztonságos)',
            'Nem található nem mentett és kiválasztott új utca!', 'Az útszakasz a folyón belül található! Nem lehet folytatni.',
            'Minden útszakasz a folyón belül található! Nem lehet folytatni.', 'Other', 'Forest', 'Delete segment', 'Canal', 'Szélesség vége (m)',
            'Azonos szélesség a teljes hosszon', 'POI cseréje az 1. szakasz metszésénél',
            'Végek lekerekítése']
          break
        case 'cs': // 2014-07-03: Czech
          langText = ['', 'Šířka (metrů)', 'Vytvořte osu řeky, vyberte segment a stiskněte toto tlačítko.', 'Silnice na řeku', 'Neomezená šířka (nebezpečné)',
            'Nebyly vybrány žádné neuložené segmenty!', 'Všechny segmenty jsou uvnitř řeky! Nelze pokračovat.',
            'Uvnitř řeky je více segmentů! Nelze pokračovat.', 'Other', 'Forest', 'Delete segment', 'Canal', 'Šířka na konci (m)',
            'Stejná šířka po celé délce', 'Nahradit POI při průsečíku 1. úseku',
            'Zaoblit konce pruhu']
          break
        case 'pl': // 2014-11-08: Polish - By Zniwek
          langText = ['', 'Szerokość (w metrach)', 'Stwórz ulicę, wybierz ją i kliknij ten przycisk.', 'Ulica w Rzekę', 'Nieskończony rozmiar (niebezpieczne)',
            'Nie znaleziono nowej i niezapisanej ulicy!', 'Wszystkie segmenty ulicy wewnątrz rzeki. Nie mogę kontynuować.',
            'Wiele segmentów ulicy wewnątrz rzeki. Nie mogę kontynuować.', 'Other', 'Forest', 'Delete segment', 'Canal', 'Szerokość na końcu (m)',
            'Ta sama szerokość na całej długości', 'Zamień POI przy przecięciu 1. odcinka',
            'Zaokrąglaj końce pasa']
          break
        case 'pt-br': // 2015-04-05: Portuguese - By esmota
          langText = ['', 'Largura (metros)', 'Criar uma nova rua, selecione e clique neste botão.', 'Rua para Rio', 'Comprimento ilimitado (instável)',
            'Nenhuma nova rua, sem salvar, selecionada!', 'Todos os segmentos de rua estão dentro de um rio. Nada a fazer.',
            'Múltiplos segmentos de rua dentro de um rio. Impossível continuar.', 'Other', 'Forest', 'Delete segment', 'Canal', 'Largura final (m)',
            'Mesma largura em todo o trecho', 'Substituir POI se o 1.º segmento cruzar a borda',
            'Arredondar as pontas da faixa']
          break
        default: // 2014-06-05: English
          langText = ['', 'Width (in meters)', 'Create a new street, select and click this button.', 'River', 'Unlimited size (unsafe)',
            'No unsaved and selected new street found!', 'All street segments inside river. Cannot continue.',
            'Multiple street segments inside river. Cannot continue.', 'Other', 'Forest', 'Delete segment', 'Canal', 'Width end (m)',
            'Same width entire length', 'Extend POI when first segment crosses it (keeps rest of outline)',
            'Round strip ends']
      }
    }

    // 2014-06-05: Returns the translated  string to current language, if the language is not recognized assumes English
    function getString (stringID) {
      return langText[stringID]
    }

    function panelText (key, count, total) {
      if (key === 'saved') return getString(idNoUsavedStreet)
      const english = {
        settings: 'Settings', options: 'Conversion options',
        select: 'Select an unsaved helper segment.',
        wrongType: 'Select a road segment, not another map object.',
        editing: 'Editing is not available in the current WME mode.',
        missing: 'The helper segment is no longer available.',
        missingStreet: 'The helper street name is no longer available.',
        notLine: 'The helper segment has no supported line geometry.',
        collapsed: 'The helper segment needs two distinct points.',
        coordinateRange: 'Geometry is outside the supported coordinate range.',
        antimeridian: 'Helper segments crossing the antimeridian are not supported.',
        inside: 'The helper is entirely inside the existing area.',
        multipleInside: 'Too many helper vertices are inside the existing area.',
        holes: 'Extending or merging an area with holes is not supported.',
        invalidPolygon: 'The resulting polygon is degenerate or self-intersecting.',
        noCrossing: 'The helper does not cross the area outline.',
        notEnoughOutside: 'There is not enough helper geometry outside the area.',
        failed: 'Could not check the selection. Try again after WME finishes loading.',
        checking: 'Checking selection…',
        working: 'Converting segments…',
        eligible: `Eligible segments: ${count} / ${total}.`
      }
      const ukrainian = {
        settings: 'Налаштування', options: 'Параметри конвертації',
        select: 'Виберіть незбережений допоміжний сегмент.',
        wrongType: 'Виберіть сегмент дороги, а не інший об’єкт карти.',
        editing: 'Редагування недоступне в поточному режимі WME.',
        missing: 'Допоміжний сегмент більше недоступний.',
        missingStreet: 'Назва допоміжної дороги більше недоступна.',
        notLine: 'Допоміжний сегмент не має підтримуваної лінійної геометрії.',
        collapsed: 'Допоміжний сегмент має містити дві різні точки.',
        coordinateRange: 'Геометрія виходить за підтримуваний діапазон координат.',
        antimeridian: 'Сегменти, що перетинають антимеридіан, не підтримуються.',
        inside: 'Допоміжний сегмент повністю всередині наявної області.',
        multipleInside: 'Забагато точок допоміжного сегмента всередині наявної області.',
        holes: 'Розширення або об’єднання області з отворами не підтримується.',
        invalidPolygon: 'Отриманий полігон вироджений або має самоперетин.',
        noCrossing: 'Допоміжний сегмент не перетинає контур області.',
        notEnoughOutside: 'Замало допоміжної геометрії за межами області.',
        failed: 'Не вдалося перевірити вибір. Спробуйте після завантаження WME.',
        checking: 'Перевірка вибору…',
        working: 'Конвертація сегментів…',
        eligible: `Придатні сегменти: ${count} / ${total}.`
      }
      return (scriptLanguage === 'uk' ? ukrainian : english)[key]
    }

    function console_log (msg) {
      //if (console.log)
      // 2013-05-19: Alternate method to validate console object
      if (typeof console != 'undefined')
        console.log(msg)
    }

/*
referenced from https://greasyfork.org/en/scripts/26340-wme-place-interface-enhancements
*/
    // ======================================================================
    // SDK SHORTCUT FORMAT CONVERTERS
    //
    // Why these converters are needed:
    // The WME SDK Shortcuts API (wmeSDK.Shortcuts) returns shortcut keys in
    // inconsistent formats depending on context:
    //
    //   - On initial load / after page reload → combo format ("A+R", "C+S+G")
    //   - After the user edits a shortcut in WME's UI → raw format ("4,82")
    //
    // The raw format is "modValue,keyCode" where modValue is a bitfield
    // (C=1, S=2, A=4) and keyCode is the numeric keyboard key code. The combo
    // format is the human-readable string like "C+S+G".
    //
    // These converters let us:
    //   1. Normalize shortcut keys to a canonical { raw, combo } shape for
    //      reliable persistence in localStorage (via saveOptions/getOptions).
    //   2. Detect real user changes when polling (checkSDKShortcutChanges)
    //      by comparing normalized combo strings.
    //   3. Handle legacy shortcuts migrated from the old WME accelerator /
    //      localStorage KBS format which stored bare key code numbers.
    //
    // Reference: "Shortcuts Full Lifecycle" and the SDK classes.md
    // → Shortcuts.createShortcut() documentation.
    // ======================================================================
    var _KEYCODE_TO_CHAR = {
      65:'A',66:'B',67:'C',68:'D',69:'E',70:'F',71:'G',72:'H',73:'I',74:'J',75:'K',76:'L',
      77:'M',78:'N',79:'O',80:'P',81:'Q',82:'R',83:'S',84:'T',85:'U',86:'V',87:'W',88:'X',
      89:'Y',90:'Z',
      48:'0',49:'1',50:'2',51:'3',52:'4',53:'5',54:'6',55:'7',56:'8',57:'9',
      112:'F1',113:'F2',114:'F3',115:'F4',116:'F5',117:'F6',
      118:'F7',119:'F8',120:'F9',121:'F10',122:'F11',123:'F12',
      32:'Space',13:'Enter',9:'Tab',27:'Esc',8:'Backspace',46:'Delete',
      36:'Home',35:'End',33:'PageUp',34:'PageDown',45:'Insert',
      37:'\u2190',38:'\u2191',39:'\u2192',40:'\u2193',
      188:',',190:'.',191:'/',186:';',222:"'",219:'[',221:']',220:'\\',189:'-',187:'=',192:'`',
    }

    var _CHAR_TO_KEYCODE = Object.fromEntries(
      Object.entries(_KEYCODE_TO_CHAR).map(function (e) { return [e[1].toUpperCase(), Number(e[0])] })
    )

    var _MOD_CHAR_TO_VAL = { C: 1, S: 2, A: 4 }

    function _comboToRaw (str) {
      if (!str || str === '' || str === '-1' || str === 'None') return null
      if (/^\d+,-?\d+$/.test(str)) {
        var kc = parseInt(str.split(',')[1], 10)
        return kc < 0 ? null : str
      }
      // Handle bare numeric key code (legacy format stored just the key code number, e.g. "67" for 'C')
      if (/^\d+$/.test(str)) {
        return '0,' + str
      }
      var us = String(str).toUpperCase()
      if (/^[A-Z0-9]$/.test(us)) return '0,' + us.charCodeAt(0)
      if (_CHAR_TO_KEYCODE[us] !== undefined) return '0,' + _CHAR_TO_KEYCODE[us]
      var lm = us.match(/^([ACS]+)\+([A-Z0-9])$/)
      if (lm) {
        var mv = lm[1].split('').reduce(function (a, c) { return a | (_MOD_CHAR_TO_VAL[c] || 0) }, 0)
        return mv + ',' + lm[2].charCodeAt(0)
      }
      var nm = us.match(/^([ACS]+)\.(\d+)$/)
      if (!nm) nm = us.match(/^([ACS]+)\+(\d+)$/)
      if (nm) {
        var mv2 = nm[1].split('').reduce(function (a, c) { return a | (_MOD_CHAR_TO_VAL[c] || 0) }, 0)
        return mv2 + ',' + nm[2]
      }
      var sm = us.match(/^([ACS]+)\+(.+)$/)
      if (sm && _CHAR_TO_KEYCODE[sm[2]] !== undefined) {
        var mv3 = sm[1].split('').reduce(function (a, c) { return a | (_MOD_CHAR_TO_VAL[c] || 0) }, 0)
        return mv3 + ',' + _CHAR_TO_KEYCODE[sm[2]]
      }
      return null
    }

    function _rawToCombo (str) {
      var raw = _comboToRaw(str)
      if (!raw) return null
      var parts = raw.split(',')
      var modValue = parseInt(parts[0], 10)
      var keyCode = parseInt(parts[1], 10)
      var keyChar = _KEYCODE_TO_CHAR[keyCode] || String(keyCode)
      var mods = ''
      if (modValue & 1) mods += 'C'
      if (modValue & 2) mods += 'S'
      if (modValue & 4) mods += 'A'
      return mods ? mods + '+' + keyChar : keyChar
    }

    function _normalizeShortcut (value) {
      var src = value && typeof value === 'object' ? (value.raw || value.combo) : value
      var raw = _comboToRaw(src)
      var combo = _rawToCombo(raw)
      return { raw: raw, combo: combo }
    }

    // ======================================================================
    // LEGACY ACTION → SDK SETTINGSKEY MAPPING
    // ======================================================================
    var _LEGACY_ACTION_TO_SETTINGSKEY = {
      'WME-Street-to-River_other': 'poi_other',
      'WME-Street-to-River_river': 'poi_river',
      'WME-Street-to-River_forest': 'poi_forest',
      'WME-Street-to-River_canal': 'poi_canal',
    }

    // ======================================================================
    // BUILD SDK SHORTCUT DEFINITIONS
    // ======================================================================
    function buildSDKShortcutDefs () {
      return [
        { id: 'other',  title: 'Other',  poiType: 'OTHER' },
        { id: 'river',  title: 'River',  poiType: 'RIVER_STREAM' },
        { id: 'forest', title: 'Forest', poiType: 'FOREST_GROVE' },
        { id: 'canal',  title: 'Canal',  poiType: 'CANAL' },
      ].map(function (pt) {
        return {
          id: 'WME-Street-to-River_' + pt.id,
          description: 'Street to ' + pt.title,
          settingsKey: 'poi_' + pt.id,
          callback: function () { return doPOI(pt.poiType) },
        }
      })
    }

    // ======================================================================
    // PERSISTENCE: saveOptions / getOptions
    // ======================================================================
    var _SETTINGS_KEY = 'WME-Street-to-River-Plus_SDKShortcuts'

    function saveOptions (opts) {
      localStorage.setItem(_SETTINGS_KEY, JSON.stringify(opts))
    }

    function getOptions () {
      try {
        var saved = JSON.parse(localStorage.getItem(_SETTINGS_KEY))
        if (saved && typeof saved === 'object') return saved
      } catch (e) {}
      return { sdkShortcuts: {} }
    }

    // ======================================================================
    // MIGRATE LEGACY SHORTCUTS (one-time from localStorage KBS format)
    // ======================================================================
    function migrateLegacyShortcuts () {
      var legacyKey = 'WME-Street-to-RiverKBS'
      var legacyRaw
      try {
        legacyRaw = JSON.parse(localStorage.getItem(legacyKey))
        if (!Array.isArray(legacyRaw)) return
      } catch (e) { return }

      var opts = getOptions()
      if (!opts.sdkShortcuts) opts.sdkShortcuts = {}
      var migrated = false

      for (var i = 0; i < legacyRaw.length; i++) {
        var entry = legacyRaw[i]
        var keys = Object.keys(entry)
        if (keys.length === 0) continue
        var shortcutString = keys[0]
        var actionId = entry[shortcutString]
        var settingsKey = _LEGACY_ACTION_TO_SETTINGSKEY[actionId]
        if (!settingsKey) continue
        if (!shortcutString || shortcutString === '-1' || shortcutString === 'None') continue
        if (opts.sdkShortcuts[settingsKey] && opts.sdkShortcuts[settingsKey].combo !== null) continue
        opts.sdkShortcuts[settingsKey] = _normalizeShortcut(shortcutString)
        migrated = true
        console_log('Migrated legacy shortcut "' + actionId + '" (' + shortcutString + ') \u2192 ' + settingsKey + ': ' + opts.sdkShortcuts[settingsKey].combo)
      }

      if (migrated) {
        saveOptions(opts)
        localStorage.removeItem(legacyKey)
        console_log('Legacy shortcut migration complete. Removed key "' + legacyKey + '".')
      }
    }

    // ======================================================================
    // INITIALIZE SDK SHORTCUTS
    // ======================================================================
    async function initializeSDKShortcuts () {
      // Delete existing registrations for our shortcuts
      for (var i = 0; i < _sdkShortcutDefs.length; i++) {
        var def = _sdkShortcutDefs[i]
        if (await sdk.Shortcuts.isShortcutRegistered({ shortcutId: def.id })) {
          await sdk.Shortcuts.deleteShortcut({ shortcutId: def.id })
        }
      }

      // Load saved shortcut keys and register all
      var opts = getOptions()
      if (!opts.sdkShortcuts) opts.sdkShortcuts = {}

      for (var j = 0; j < _sdkShortcutDefs.length; j++) {
        var sd = _sdkShortcutDefs[j]
        var saved = opts.sdkShortcuts[sd.settingsKey]
        opts.sdkShortcuts[sd.settingsKey] = _normalizeShortcut(saved)

        try {
          await sdk.Shortcuts.createShortcut({
            shortcutId: sd.id,
            description: sd.description,
            callback: sd.callback,
            shortcutKeys: opts.sdkShortcuts[sd.settingsKey].combo,
          })
        } catch (error) {
          if (String(error).indexOf('already in use') !== -1) {
            opts.sdkShortcuts[sd.settingsKey] = { raw: null, combo: null }
            try {
              await sdk.Shortcuts.createShortcut({
                shortcutId: sd.id,
                description: sd.description,
                callback: sd.callback,
                shortcutKeys: null,
              })
            } catch (error2) {
              console.error('[Street to River+] Unable to create shortcut:', sd.id, error2)
            }
          } else {
            console.error('[Street to River+] Unable to create shortcut:', sd.id, error)
          }
        }
      }
      saveOptions(opts)
      console_log('SDK shortcuts initialized (' + _sdkShortcutDefs.length + ' total)')
    }

    let checkingShortcuts = false
    async function checkSDKShortcutChanges () {
      if (checkingShortcuts) return
      checkingShortcuts = true
      try {
        const shortcuts = await sdk.Shortcuts.getAllShortcuts()
        const opts = getOptions()
        const saved = opts.sdkShortcuts ??= {}
        let changed = false
        for (const shortcut of shortcuts) {
          const def = _sdkShortcutDefs.find(def => def.id === shortcut.shortcutId)
          if (!def) continue
          const normalized = _normalizeShortcut(shortcut.shortcutKeys)
          if (saved[def.settingsKey]?.combo === normalized.combo) continue
          saved[def.settingsKey] = normalized
          changed = true
        }
        if (changed) saveOptions(opts)
      } catch (error) {
        console.error('[Street to River+] Could not persist shortcut changes', error)
      } finally {
        checkingShortcuts = false
      }
    }

    await mountPanel()
    _sdkShortcutDefs = buildSDKShortcutDefs()
    migrateLegacyShortcuts()
    await initializeSDKShortcuts()
    setInterval(checkSDKShortcutChanges, 5000)
    window.addEventListener('blur', checkSDKShortcutChanges)
  }

  async function bootstrap () {
    if (document.readyState === 'loading')
      await new Promise(resolve => document.addEventListener('DOMContentLoaded', resolve, { once: true }))
    if (!window.SDK_INITIALIZED) throw new Error('WME SDK is not available.')
    await window.SDK_INITIALIZED
    const sdk = window.getWmeSdk({
      scriptId: GM_info.script.uuid || '457548',
      scriptName: GM_info.script.name || 'WME Street to River PLUS (mod)',
      mode: 'async'
    })
    let unsubscribe
    const ready = new Promise(resolve => {
      unsubscribe = sdk.Events.on({ eventName: 'wme-ready', eventHandler: resolve })
    })
    try {
      if (!await sdk.State.isReady()) await ready
    } finally {
      unsubscribe()
    }
    await streetToRiver_init(sdk)
  }

  bootstrap().catch(error => console.error('[Street to River+] Initialization failed', error))
})()
