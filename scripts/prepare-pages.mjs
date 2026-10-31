import { copyFileSync, mkdirSync } from 'node:fs'

const routes = ['about', 'vedas', 'curriculum', 'admissions', 'acharyas', 'activities', 'donations', 'contact']
const outputDir = process.argv[2] ?? 'dist'
for (const route of routes) {
  mkdirSync(`${outputDir}/${route}`, { recursive: true })
  copyFileSync(`${outputDir}/index.html`, `${outputDir}/${route}/index.html`)
}
