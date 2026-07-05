// exports.test.js — smoke proof that the public barrel loads under Node and
// exposes the component/helper surface consumers deep-import. Preact
// components are plain functions here (no DOM is touched at import time), so
// this runs under `node --test` with no browser.

import test from 'node:test'
import assert from 'node:assert/strict'

import * as ui from '../index.js'

test('barrel exposes the html/htm template tag', () => {
  assert.equal(typeof ui.html, 'function', 'html tag')
  assert.equal(typeof ui.htm, 'function', 'htm tag')
  assert.equal(ui.html, ui.htm, 'html aliases htm')
})

test('barrel exposes the core chrome components', () => {
  for (const name of [
    'AccordionSection',
    'Ribbon',
    'RibbonSection',
    'RibbonButton',
    'FloatingPanel',
    'SplitContainer',
    'InterfaceTabStrip',
    'SideBar',
    'DialogModal',
    'PickerModal',
    'GameIcon',
  ]) {
    assert.equal(typeof ui[name], 'function', `${name} is a component`)
  }
})

test('barrel exposes context-menu and dropdown helpers', () => {
  for (const name of ['openContextMenu', 'closeContextMenu', 'closeAllDropdowns', 'closeDropdownById']) {
    assert.equal(typeof ui[name], 'function', `${name} helper`)
  }
})

test('deep subpath import resolves the same component', async () => {
  const { Ribbon } = await import('../ribbon.js')
  assert.equal(Ribbon, ui.Ribbon, 'deep-imported Ribbon matches barrel')
})
