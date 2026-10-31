import { copyFileSync, mkdirSync } from 'node:fs'

const routes = ['about', 'vedas', 'curriculum', 'admissions', 'acharyas', 'activities', 'donations', 'contact']
for (const route of routes) {
  mkdirSync(`dist/${route}`, { recursive: true })
  copyFileSync('dist/index.html', `dist/${route}/index.html`)
}
