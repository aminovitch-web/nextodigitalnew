import { readFileSync } from 'node:fs'

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8')
const failures = []
const assert = (condition, message) => {
  if (!condition) failures.push(message)
}

const html = read('index.html')
const css = read('src/index.css')
const hero = read('src/components/sections/hero/Hero.tsx')
const services = read('src/components/sections/services/Services.tsx')
const works = read('src/components/sections/works/Works.tsx')

assert(
  !/\bInter\b|\bGeist\b|\bSpace Grotesk\b|\bInstrument Serif\b/i.test(`${html}\n${css}\n${works}`),
  'flagged font remains in rendered typography or work fallback',
)
assert(
  !/background-clip\s*:\s*text|webkit-background-clip\s*:\s*text/.test(css),
  'gradient-text technique remains',
)
assert(
  !/linear-gradient|radial-gradient|conic-gradient/.test(`${css}\n${hero}`),
  'decorative gradient remains in homepage styles',
)
assert(
  !/ServiceIcon|className="card service"|service__icon/.test(services),
  'services still use repeated icon-top cards',
)
assert(
  !/className="tags"|className="tag"/.test(works),
  'rounded short work tags remain',
)

if (failures.length) throw new Error(failures.join('\n'))

console.log('Design source guard passed')
