import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import test from 'node:test'
import { BISHENG_TOKEN_MAP, PRESET_THEMES } from '../scripts/bisheng-token-map.mjs'
import { formatToken, parseCssBlocks, resolveVar } from '../scripts/build-bisheng-bridge.mjs'

const FORBIDDEN = ['oklch(', 'color-mix(', '@property', '@theme', '@apply', 'backdrop-filter']

test('tokens-bisheng.css converts every mapped token accurately without banned CSS', async () => {
  const tokensPath = new URL('../dist/integrations/tokens.css', import.meta.url)
  const bridgePath = new URL('../dist/integrations/tokens-bisheng.css', import.meta.url)
  assert.equal(fileURLToPath(import.meta.resolve('@luokui/ui/tokens-bisheng.css')), fileURLToPath(bridgePath))

  const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'))
  assert.equal(pkg.exports['./tokens-bisheng.css'], './dist/integrations/tokens-bisheng.css')

  const sourceCss = await readFile(tokensPath, 'utf8')
  const bridgeCss = await readFile(bridgePath, 'utf8')
  for (const bad of FORBIDDEN) {
    assert.ok(!bridgeCss.includes(bad), `forbidden CSS construct in tokens-bisheng.css: ${bad}`)
  }

  const srcBlocks = parseCssBlocks(sourceCss)
  const outBlocks = parseCssBlocks(bridgeCss)
  const srcRoot = srcBlocks[':root']
  const srcDark = { ...srcRoot, ...srcBlocks['.dark'] }
  const outRoot = outBlocks[':root']
  const outDark = { ...outRoot, ...outBlocks['.dark'] }

  for (const entry of BISHENG_TOKEN_MAP) {
    const expectedLight = formatToken(resolveVar(entry.source, srcRoot), entry.format, entry.name)
    const expectedDark = formatToken(resolveVar(entry.dark ?? entry.source, srcDark), entry.format, entry.name)
    assert.equal(outRoot[entry.name], expectedLight, `light mismatch for ${entry.name}`)
    assert.equal(outDark[entry.name], expectedDark, `dark mismatch for ${entry.name}`)
  }

  for (const slug of PRESET_THEMES) {
    const lSel = `:root[data-lk-theme="${slug}"]`
    const dSel = `.dark[data-lk-theme="${slug}"]`
    const sLight = { ...srcRoot, ...srcBlocks[lSel] }
    const sDark = { ...srcDark, ...srcBlocks[lSel], ...srcBlocks[dSel] }
    const oLight = { ...outRoot, ...outBlocks[lSel] }
    const oDark = { ...outDark, ...outBlocks[lSel], ...outBlocks[dSel] }
    for (const entry of BISHENG_TOKEN_MAP.filter(e => e.accentDerived)) {
      assert.equal(oLight[entry.name], formatToken(resolveVar(entry.source, sLight), entry.format, entry.name), `${slug} light ${entry.name}`)
      assert.equal(oDark[entry.name], formatToken(resolveVar(entry.dark ?? entry.source, sDark), entry.format, entry.name), `${slug} dark ${entry.name}`)
    }
  }
})

test('admin.css exports plain CSS and defines every referenced custom property', async () => {
  const adminPath = new URL('../dist/integrations/admin.css', import.meta.url)
  const tokensPath = new URL('../dist/integrations/tokens.css', import.meta.url)
  assert.equal(fileURLToPath(import.meta.resolve('@luokui/ui/admin.css')), fileURLToPath(adminPath))

  const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'))
  assert.equal(pkg.exports['./admin.css'], './dist/integrations/admin.css')

  const adminCss = await readFile(adminPath, 'utf8')
  const tokensCss = await readFile(tokensPath, 'utf8')
  for (const bad of FORBIDDEN) {
    assert.ok(!adminCss.includes(bad), `forbidden CSS construct in admin.css: ${bad}`)
  }
  assert.ok(adminCss.includes('prefers-reduced-motion'), 'admin.css must respect prefers-reduced-motion')

  const defined = new Set([
    ...[...adminCss.matchAll(/(--[a-zA-Z0-9-]+)\s*:/g)].map(m => m[1]),
    ...[...tokensCss.matchAll(/(--[a-zA-Z0-9-]+)\s*:/g)].map(m => m[1]),
  ])
  for (const match of adminCss.matchAll(/var\((--[a-zA-Z0-9-]+)(?:,[^)]+)?\)/g)) {
    assert.ok(defined.has(match[1]), `undefined CSS variable in admin.css: ${match[1]}`)
  }
})
