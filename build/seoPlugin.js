import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve, dirname } from 'node:path'
import { builtPaths, publicPaths, renderSeoTags, SITE_URL } from '../src/lib/seo.js'

const replaceSeo = (html, path) => html.replace(/<!-- seo:start -->[\s\S]*?<!-- seo:end -->/, `<!-- seo:start -->\n    ${renderSeoTags(path)}\n    <!-- seo:end -->`)

/** Emit route-specific HTML heads, without adding a runtime server. */
export function seoPlugin() {
  let outputDirectory
  let building = false
  return {
    name: 'smoothvocals-seo',
    configResolved(config) { outputDirectory = resolve(config.root, config.build.outDir); building = config.command === 'build' },
    transformIndexHtml(html, context) { return replaceSeo(html, (context.originalUrl ?? context.path) === '/index.html' ? '/' : (context.originalUrl ?? context.path)) },
    configurePreviewServer(server) {
      server.middlewares.use((request, _response, next) => {
        const url = new URL(request.url, 'http://localhost')
        const path = url.pathname.replace(/\/+$/, '') || '/'
        if (['GET', 'HEAD'].includes(request.method) && path !== '/' && builtPaths.includes(path)) {
          request.url = `${path}/index.html${url.search}`
        }
        next()
      })
    },
    async closeBundle() {
      if (!building) return
      const template = await readFile(resolve(outputDirectory, 'index.html'), 'utf8')
      // Give each route its own HTML metadata while keeping the same frontend app.
      for (const path of builtPaths.filter(path => path !== '/')) {
        const target = resolve(outputDirectory, `.${path}`, 'index.html')
        await mkdir(dirname(target), { recursive: true })
        await writeFile(target, replaceSeo(template, path))
      }
      const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + publicPaths.map(path => `  <url><loc>${SITE_URL}${path === '/' ? '/' : path}</loc></url>`).join('\n') + '\n</urlset>\n'
      await writeFile(resolve(outputDirectory, 'sitemap.xml'), sitemap)
      await writeFile(resolve(outputDirectory, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
    },
  }
}
