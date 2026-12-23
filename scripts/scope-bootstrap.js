
import { readFileSync, writeFileSync } from 'node:fs'
import postcss from 'postcss'
import prefixwrap from 'postcss-prefixwrap'

const css = readFileSync(
  'node_modules/bootstrap/dist/css/bootstrap.min.css',
  'utf8'
)

const result = await postcss([
  prefixwrap('.bootstrap-scope')
]).process(css, { from: undefined })

writeFileSync('src/assets/bootstrap-scoped.css', result.css)

console.log('Bootstrap scoped successfully!')
