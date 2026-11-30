#!/usr/bin/env node
/**
 * Doc ↔ code consistency check.
 *
 * Every bug this catches has actually happened in this repo:
 *  - a documented prop that does not exist on the component
 *  - a documented component that is not exported
 *  - a documented utility class that was never defined
 *
 * These fail silently at runtime: an unknown prop is ignored, an undefined class
 * does nothing. An author (human or agent) following the docs gets a wrong render
 * with no error. So the docs are verified mechanically instead of by trust.
 *
 * Run: npm run check:docs
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, basename, extname } from 'node:path'

const ROOT = new URL('..', import.meta.url).pathname
const read = (p) => readFileSync(join(ROOT, p), 'utf8')

/** Collect .vue files under src/components. */
function walk(dir, out = []) {
  for (const entry of readdirSync(join(ROOT, dir))) {
    const rel = join(dir, entry)
    if (statSync(join(ROOT, rel)).isDirectory()) walk(rel, out)
    else if (extname(entry) === '.vue') out.push(rel)
  }
  return out
}

/** Props declared in a component's defineProps block. */
function propsOf(file) {
  const src = read(file)
  const start = src.indexOf('defineProps(')
  if (start === -1) return new Set()
  // Take a balanced slice from defineProps( to the matching close paren.
  let depth = 0
  let i = src.indexOf('(', start)
  const from = i
  for (; i < src.length; i++) {
    if (src[i] === '(') depth++
    else if (src[i] === ')') {
      depth--
      if (depth === 0) break
    }
  }
  const body = src.slice(from, i)
  const props = new Set()
  // Top-level keys are indented two spaces inside the object literal.
  for (const m of body.matchAll(/^\s{2}(['"]?)([A-Za-z][\w-]*)\1\s*:/gm)) {
    props.add(m[2])
  }
  return props
}

const components = walk('src/components')
const real = new Map(
  components.map((f) => [basename(f, '.vue'), propsOf(f)])
)

const indexSrc = read('src/index.js')
const exported = new Set(
  [...indexSrc.matchAll(/\b(Rdr[A-Za-z]+|[A-Z][A-Za-z]+)\b/g)].map((m) => m[1])
)

const problems = []
const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase())

/** Check one markdown doc's component reference lines. */
function checkDoc(docPath) {
  let lineNo = 0
  for (const line of read(docPath).split('\n')) {
    lineNo++
    const m = line.match(/^(Rdr[A-Za-z]+)\s{2,}(.*)$/)
    if (!m) continue
    const [, comp, spec] = m

    if (!real.has(comp)) {
      problems.push(`${docPath}:${lineNo}  ${comp} — documented but no such component`)
      continue
    }
    if (!exported.has(comp)) {
      problems.push(`${docPath}:${lineNo}  ${comp} — exists but is not exported from index.js`)
    }

    const props = real.get(comp)
    const tokens = new Set([
      ...[...spec.matchAll(/\b([a-zA-Z][\w-]*)=/g)].map((x) => x[1]),
      ...[...spec.matchAll(/·\s*([a-zA-Z][\w-]*)\b/g)].map((x) => x[1])
    ])
    const notProps = new Set(['v-model', 'slot', 'slots', 'emits', 'type', 'aria', 'role', 'ref'])
    for (const t of tokens) {
      if (notProps.has(t)) continue
      if (!props.has(t) && !props.has(camel(t))) {
        problems.push(
          `${docPath}:${lineNo}  ${comp}: documented prop "${t}" does not exist ` +
            `(real: ${[...props].join(', ') || 'none'})`
        )
      }
    }
  }
}

/** Check that every `.rdr-*` class named in the docs is defined in src/styles. */
function checkCssClasses() {
  const styles = readdirSync(join(ROOT, 'src/styles'))
    .map((f) => read(join('src/styles', f)))
    .join('\n')
  const componentCss = components.map((f) => read(f)).join('\n')
  const allCss = styles + componentCss

  for (const doc of ['AGENTS.md', 'llms.txt']) {
    const text = read(doc)
    for (const m of text.matchAll(/class="([^"]+)"/g)) {
      for (const cls of m[1].split(/\s+/)) {
        if (!cls.startsWith('rdr-')) continue
        if (!new RegExp(`\\.${cls}\\b`).test(allCss)) {
          problems.push(`${doc}  class "${cls}" is used in an example but never defined in CSS`)
        }
      }
    }
  }
}

checkDoc('AGENTS.md')
checkDoc('llms.txt')
checkCssClasses()

if (problems.length) {
  console.error(`✗ ${problems.length} doc/code mismatch(es):\n`)
  for (const p of problems) console.error('  ' + p)
  console.error(
    '\nEach of these renders wrong with no error. Fix the doc, or add the missing code.'
  )
  process.exit(1)
}

console.log(
  `✓ docs match code — ${real.size} components, ` +
    `${[...real.values()].reduce((n, s) => n + s.size, 0)} props, ` +
    `no undefined doc classes`
)
