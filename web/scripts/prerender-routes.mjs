/**
 * Pré-renderiza o conteúdo React das rotas canónicas e gera o sitemap.
 *
 * Porquê: um SPA no GitHub Pages só tem index.html e 404.html. Sem rewrites,
 * um deep link (ex.: /servicos) devolve HTTP 404 — o browser mostra a página
 * (via 404.html) mas o Google vê 404 e não a indexa. Aqui escrevemos, para cada
 * rota real da aplicação, um ficheiro <rota>.html que o GitHub Pages serve com
 * HTTP 200 em /<rota>, mantendo o canonical e o og:url corretos por página.
 *
 * A lista de rotas é derivada de src/data (posts e produtos) + rotas estáticas,
 * a mesma fonte que a aplicação usa. O sitemap é gerado daqui, para não poder
 * divergir das páginas que existem mesmo.
 *
 * Corre depois de `vite build` (ver package.json > scripts.build).
 */
import { readFile, writeFile, mkdir } from "node:fs/promises"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { createServer } from "vite"
import { posts } from "../src/data/posts.js"
import { products } from "../src/data/services.js"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const dist = join(root, "dist")

const ORIGIN = "https://skylayer-mz.github.io"
const LEGACY_BASES = ["/skylayer-web", "/skylayer-web-v2"]
const SITE = "Skylayer"
const HOME_TITLE = `${SITE} — Tecnologia acessível para o crescimento`
// Mantém-se igual à descrição do index.html: é a descrição institucional.
const HOME_DESC =
  "SkyLayer desenvolve websites, sistemas de gestão, automação IoT e infraestrutura de TI para empresas em Moçambique."

/* Rotas estáticas: [caminho, título, descrição para pesquisa e partilha] */
const STATIC_ROUTES = [
  ["/servicos", "Serviços", "Conheça as soluções da SkyLayer para presença digital, gestão empresarial, automação e operação."],
  ["/catalogo", "Catálogo", "Consulte o catálogo da SkyLayer: software à medida, IoT, redes, servidores e serviços complementares."],
  ["/projetos", "Projectos e demonstrações", "Explore um projecto interno publicado pela SkyLayer e demonstrações com dados simulados para logística e gestão de instrumentos."],
  ["/dev", "DEV", "Desenvolvimento de websites, aplicações, sistemas de gestão e integrações para empresas em Moçambique."],
  ["/iot", "IoT", "Ligue equipamentos e recolha dados com sensores, telemetria e soluções de monitorização e automação."],
  ["/infrastructure", "INFRASTRUCTURE", "Redes, servidores, alojamento e backups para manter os sistemas da sua empresa em funcionamento."],
  ["/sn-ia", "Sn IA", "Conheça o assistente de atendimento por WhatsApp da SkyLayer e veja como pode encaminhar pedidos para a sua equipa."],
  ["/sobre", "Sobre", "Conheça a SkyLayer, a equipa e a forma como desenvolvemos soluções tecnológicas em Moçambique."],
  ["/blog", "Blog", "Leia artigos da SkyLayer sobre software, automação, redes e infraestrutura de TI."],
  ["/faq", "FAQ", "Esclareça dúvidas sobre os serviços da SkyLayer, como pedir um orçamento e o que acontece após a entrega."],
  ["/contacto", "Contacto", "Contacte a SkyLayer em Maputo por WhatsApp, e-mail ou telefone para conversar sobre o seu projecto e pedir um orçamento."],
  ["/diagnostico", "Diagnóstico técnico", "Saiba o que a SkyLayer pode avaliar no seu site ou infraestrutura e peça um diagnóstico técnico inicial."],
]

const routes = [
  { path: "/", title: HOME_TITLE, desc: HOME_DESC },
  ...STATIC_ROUTES.map(([path, label, desc]) => ({
    path,
    title: `${label} — ${SITE}`,
    desc,
  })),
  ...products.map((p) => ({
    path: `/servicos/${p.slug}`,
    title: `${p.name} — ${SITE}`,
    desc: p.home?.phrase ?? p.title,
  })),
  ...posts.map((p) => ({
    path: `/blog/${p.slug}`,
    title: `${p.title} — ${SITE}`,
    desc: p.excerpt ?? HOME_DESC,
  })),
]

/* A aplicação escreve document.title = `${titulo} — Skylayer`; para a home não
   há sufixo. Replicamos exatamente isso para o HTML estático e o JS não
   divergirem. */

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")

/** Substitui e FALHA se o padrão não existir (evita publicar canonical errado). */
function replaceOrFail(html, re, replacement, what, routePath) {
  if (!re.test(html)) {
    throw new Error(
      `prerender: não encontrei ${what} na shell para ${routePath}. ` +
        `A shell mudou? Ajustar scripts/prerender-routes.mjs.`
    )
  }
  return html.replace(re, () => replacement)
}

function renderPage(shell, route, content) {
  const url = route.path === "/" ? `${ORIGIN}/` : `${ORIGIN}${route.path}`
  let html = shell

  html = replaceOrFail(html, /<title>[\s\S]*?<\/title>/, `<title>${esc(route.title)}</title>`, "<title>", route.path)
  html = replaceOrFail(
    html,
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${esc(route.desc)}" />`,
    'meta description',
    route.path
  )
  html = replaceOrFail(
    html,
    /<link rel="canonical"[^>]*>/,
    `<link rel="canonical" href="${url}" />`,
    "canonical",
    route.path
  )
  html = replaceOrFail(
    html,
    /<meta property="og:title"[^>]*>/,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    "og:title",
    route.path
  )
  html = replaceOrFail(
    html,
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${esc(route.desc)}" />`,
    "og:description",
    route.path
  )
  html = replaceOrFail(
    html,
    /<meta property="og:url"[^>]*>/,
    `<meta property="og:url" content="${url}" />`,
    "og:url",
    route.path
  )

  return replaceOrFail(
    html,
    /<div id="root"><\/div>/,
    `<div id="root" data-prerender-path="${esc(route.path)}">${content}</div>`,
    "React root",
    route.path
  )
}

function renderLegacyRedirect(route, {
  title = "A Skylayer mudou de endereço",
  explanation = "A Skylayer mudou de endereço.",
  label = "Aceder ao novo site",
} = {}) {
  const destination = route.path === "/" ? `${ORIGIN}/` : `${ORIGIN}${route.path}`
  const safeDestination = esc(destination)
  return `<!doctype html>
<html lang="pt">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex, follow" />
    <link rel="canonical" href="${safeDestination}" />
    <meta http-equiv="refresh" content="0;url=${safeDestination}" />
    <title>${esc(title)}</title>
    <script>
      window.location.replace(${JSON.stringify(destination)} + window.location.search + window.location.hash)
    </script>
  </head>
  <body>
    <p>${esc(explanation)} <a href="${safeDestination}">${esc(label)}</a>.</p>
  </body>
</html>
`
}

const shell = await readFile(join(dist, "index.html"), "utf8")

// O próprio App fornece o conteúdo inicial: nenhuma cópia editorial para robôs.
const vite = await createServer({
  root,
  appType: "custom",
  server: { middlewareMode: true, hmr: false, watch: null },
})
let written = 0
try {
  const { renderRoute } = await vite.ssrLoadModule("/src/entry-prerender.jsx")
  for (const route of routes) {
    const content = renderRoute(route.path)
    const headings = content.match(/<h1(?:\s|>)/g) ?? []
    if (headings.length !== 1 || !content.includes("<main") || content.includes("Página não encontrada")) {
      throw new Error(`prerender: ${route.path} deve conter conteúdo principal e um único h1.`)
    }

    const file = join(dist, route.path === "/" ? "index.html" : `${route.path.slice(1)}.html`)
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, renderPage(shell, route, content), "utf8")
    written += 1
  }
} finally {
  await vite.close()
}

let legacyRedirects = 0
for (const legacyBase of LEGACY_BASES) {
  for (const route of routes) {
    const redirect = renderLegacyRedirect(route)
    const routePath = route.path === "/" ? "" : route.path.replace(/^\//, "")
    const targets = routePath
      ? [
          join(dist, legacyBase.slice(1), `${routePath}.html`),
          join(dist, legacyBase.slice(1), routePath, "index.html"),
        ]
      : [join(dist, legacyBase.slice(1), "index.html")]

    for (const file of targets) {
      await mkdir(dirname(file), { recursive: true })
      await writeFile(file, redirect, "utf8")
      legacyRedirects += 1
    }
  }
}

// Preserve the short infrastructure path without adding a duplicate to the sitemap.
const infraRoute = routes.find((route) => route.path === "/infrastructure")
const infraRedirect = renderLegacyRedirect(infraRoute, {
  title: "Infraestrutura — Skylayer",
  explanation: "Aceda à página de infraestrutura.",
  label: "Ver infraestrutura",
})
await writeFile(join(dist, "infra.html"), infraRedirect, "utf8")

// Sitemap gerado da mesma lista de rotas.
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map((r) => {
    const loc = r.path === "/" ? `${ORIGIN}/` : `${ORIGIN}${r.path}`
    return `<url><loc>${esc(loc)}</loc></url>`
  }),
  "</urlset>",
  "",
].join("\n")
await writeFile(join(dist, "sitemap.xml"), sitemap, "utf8")

console.log(
  `prerender: ${written} páginas com conteúdo + ${legacyRedirects} aliases antigos + sitemap com ${routes.length} URLs ` +
    `(1 home, ${STATIC_ROUTES.length} estáticas, ${products.length} produtos, ${posts.length} posts)`
)
