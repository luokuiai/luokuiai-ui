import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import test from 'node:test'

const tokensPath = new URL('../dist/integrations/tokens.css', import.meta.url)

test('tokens.css exports default deep-teal light/dark tokens and presets as plain CSS', async () => {
  const resolved = fileURLToPath(import.meta.resolve('@luokui/ui/tokens.css'))
  assert.equal(resolved, fileURLToPath(tokensPath))

  const css = await readFile(tokensPath, 'utf8')
  const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'))
  assert.equal(pkg.exports['./tokens.css'], './dist/integrations/tokens.css')

  const rootMatch = css.match(/(?:^|\n):root\s*\{([\s\S]*?)\n\}/)
  assert.ok(rootMatch, 'missing :root block')
  assert.match(css, /(?:^|\n)\.dark\s*\{([\s\S]*?)\n\}/, 'missing .dark block')

  const accentMatch = rootMatch[1].match(/--color-accent-500:\s*([^;]+);/)
  assert.ok(accentMatch, 'missing --color-accent-500 in :root')
  assert.equal(accentMatch[1].trim().toLowerCase(), '#14848f')

  for (const preset of ['classic-blue', 'emerald', 'violet']) {
    assert.ok(css.includes(`:root[data-lk-theme="${preset}"]`), `missing light preset ${preset}`)
    assert.ok(css.includes(`.dark[data-lk-theme="${preset}"]`), `missing dark preset ${preset}`)
  }

  for (const forbidden of ['oklch(', 'color-mix(', '@property', '@theme', '@apply', 'backdrop-filter']) {
    assert.ok(!css.includes(forbidden), `forbidden CSS construct found: ${forbidden}`)
  }

  const defined = new Set([...css.matchAll(/(--[a-zA-Z0-9-]+)\s*:/g)].map(match => match[1]))
  for (const match of css.matchAll(/var\((--[a-zA-Z0-9-]+)\)/g)) {
    assert.ok(defined.has(match[1]), `undefined CSS variable reference: ${match[1]}`)
  }
})
