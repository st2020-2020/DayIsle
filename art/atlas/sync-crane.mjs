// Regenerate the offline mirror of the native vector inlays and flight curves.
// No Android build, image decoding, network or third-party dependencies.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { strict as assert } from 'node:assert'
const here = dirname(fileURLToPath(import.meta.url))
const readJava = name => readFileSync(resolve(here, '../../motion/src/main/java/dayisle/motion/', name + '.java'), 'utf8')
const drawing = readJava('CraneArt')
const motion = readJava('CraneFlight')

function section(text, from, until) {
    const start = text.indexOf(from)
    const end = text.indexOf(until, start + from.length)
    assert.ok(start >= 0 && end > start, 'Missing ' + from)
    return text.slice(start + from.length, end).trim()
}
const ids = section(drawing, 'public static final int ', ';')
const palettes = Array.from(drawing.matchAll(/private static final int\[\] (\w+) = \{([^}]+)\}/g),
    ([,name,values]) => '    const ' + name + ' = [' + Array.from(values.matchAll(/0xFF(\w{6})/g),
        m => "'#" + m[1] + "'").join(', ') + ']')
assert.equal(palettes.length, 10)
const parts = section(drawing, 'public static final Part[] PARTS = {', '};')
assert.equal([...parts.matchAll(/part\("/g)].length, [...ids.matchAll(/\w+\s*=/g)].length)
const functions = motion.slice(motion.indexOf('    public static double opacity'), motion.lastIndexOf('}'))
    .replace(/(?:public|private) (?:static )?(?:double|void) (\w+)\(([^)]*)\)/g,
        (_,name,args) => 'function ' + name + '(' + args.replace(/(?:double|int) /g, '') + ')')
    .replace(/\b(?:double|Part|Pose) (\w+) =/g, 'const $1 =')
assert.equal((functions.match(/function /g) || []).length, 8)
const result = `// Generated from CraneArt.java and CraneFlight.java by sync-crane.mjs.
// Edit the Java sources and run node art/atlas/sync-crane.mjs.
'use strict'

const craneRig = (() => {
    const { abs, max, min, cos, PI } = Math
    const FADE = ${section(motion, 'public static final double FADE = ', ';')}
    const ${ids}
${palettes.join('\n')}
    const part = (name, x, y, axis, ...layers) => ({name, x, y, axis, layers})
    const coat = (colors, x1, y1, x2, y2, rim, path) => ({colors, x1, y1, x2, y2, rim:rim/10, path})
    const enamel = (...args) => ({...coat(...args), vectorOnly:true})
    const texture = path => ({texture:true, path})
    const PARTS = [
        ${parts}
    ]
    const parts = PARTS.map(() => ({}))
${functions}
    return { model:PARTS, parts, move, opacity }
})()
`
const target = resolve(here,'crane-rig.js')
if (process.argv.includes('--check')) {
    assert.ok(readFileSync(target, 'utf8') === result, 'Stale crane-rig.js')
} else writeFileSync(target, result)
