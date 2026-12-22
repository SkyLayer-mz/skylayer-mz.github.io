import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"

const site = new URL("https://skylayer-mz.github.io")
const dist = new URL("../dist/", import.meta.url)
const read = (filename) => readFile(new URL(filename, dist), "utf8")
const fileFor = (path) => path === "/" ? "index.html" : `${path.slice(1)}.html`
const sitemap = await read("sitemap.xml")
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((item) => item[1])

test("sitemap lists unique canonical URLs, excluding redirects", () => {
  assert.equal(new Set(urls).size, urls.length)
  for (const path of ["/", "/servicos", "/catalogo", "/dev", "/iot", "/infrastructure", "/contacto"]) {
    assert.ok(urls.includes(new URL(path, site).href), `Missing route: ${path}`)
  }
  assert.ok(!urls.includes(new URL("/infra", site).href))
  assert.ok(!urls.some((url) => url.includes("/skylayer-web")))
})

for (const url of urls) {
  const { origin, pathname, search, hash } = new URL(url)
  test(`static content, matching SEO and hydration path: ${pathname}`, async () => {
    assert.equal(origin, site.origin)
    assert.equal(search, "")
    assert.equal(hash, "")
    const html = await read(fileFor(pathname))
    assert.ok(html.includes(`rel="canonical" href="${url}"`))
    assert.ok(html.includes(`property="og:url" content="${url}"`))
    assert.ok(html.includes(`id="root" data-prerender-path="${pathname}"`))
    const [, main] = html.match(/<main(?:\s[^>]*)?>([\s\S]*?)<\/main>/) ?? []
    assert.ok(main)
    const headings = [...main.matchAll(/<h1(?:\s[^>]*)?>([\s\S]*?)<\/h1>/g)]
    assert.equal(headings.length, 1)
    assert.ok(headings[0][1].replace(/<[^>]*>/g, "").trim().length > 0)
  })
}

test("preserves the real 404 and legacy infrastructure redirect", async () => {
  assert.match(await read("404.html"), /name="robots" content="noindex, follow"/)
  const redirect = await read("infra.html")
  assert.match(redirect, /name="robots" content="noindex, follow"/)
  assert.ok(redirect.includes(new URL("/infrastructure", site).href))
})
