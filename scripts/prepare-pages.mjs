import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const pageMetadata = JSON.parse(readFileSync(new URL('../src/pageMetadata.json', import.meta.url), 'utf8'))
const routes = Object.keys(pageMetadata).filter(route => route !== 'home')
const outputDir = process.argv[2] ?? 'dist'
const htmlTemplate = readFileSync(`${outputDir}/index.html`, 'utf8')
const updateMeta = (html, pattern, value, label) => {
  const updated = html.replace(pattern, (_, before, after) => `${before}${value}${after}`)
  if (updated === html) throw new Error(`Could not update ${label} metadata`)
  return updated
}

for (const route of routes) {
  const metadata = pageMetadata[route]
  mkdirSync(`${outputDir}/${route}`, { recursive: true })
  let html = htmlTemplate.replace(/<title>[\s\S]*?<\/title>/, `<title>${metadata.title}</title>`)
  html = updateMeta(html, /(<meta name="description" content=")[^"]*(" \/>)/, metadata.description, 'description')
  html = updateMeta(html, /(<meta property="og:title" content=")[^"]*(" \/>)/, metadata.title, 'Open Graph title')
  html = updateMeta(html, /(<meta property="og:description" content=")[^"]*(" \/>)/, metadata.description, 'Open Graph description')
  html = html.replace(/(<link rel="canonical" href=")[^"]*(" \/>)/, `$1https://vedvidnyan.co.in/${route === 'home' ? '' : `${route}/`}$2`)
  html = html.replace(/(<meta property="og:url" content=")[^"]*(" \/>)/, `$1https://vedvidnyan.co.in/${route === 'home' ? '' : `${route}/`}$2`)
  writeFileSync(`${outputDir}/${route}/index.html`, html)
}
