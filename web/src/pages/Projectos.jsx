import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { usePageTitle } from "../hooks.js"

const exemplos = [
  {
    title: "Histórico da cadeia de frio",
    img: "cadeia-de-frio.webp",
    height: 920,
    alt: "Gráfico de uma viagem simulada e registo de uma leitura acima da faixa.",
    summary: "Identificar uma leitura fora da faixa e associar a ocorrência ao histórico de uma viagem.",
    limits: "Dados simulados. Sem sensores ligados nem registo persistente.",
  },
  {
    title: "Gestão de instrumentos",
    img: "gestao-de-instrumentos.webp",
    height: 953,
    alt: "Ficha simulada de um instrumento com histórico e próxima data de revisão.",
    summary: "Consultar intervenções, identificar revisões por confirmar e simular um planeamento.",
    limits: "Dados simulados. Não calibra equipamentos nem emite certificados.",
  },
]

export default function Projectos() {
  usePageTitle("Projectos e demonstrações")
  return (
    <>
      <section className="bg-ink px-5 py-16 text-white sm:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-white/75">Portefólio SkyLayer</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">Projectos e demonstrações</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            Conheça um projecto da própria SkyLayer e veja como desenhamos soluções para operações empresariais.
          </p>
        </div>
      </section>
      <section aria-labelledby="projecto-interno" className="bg-ivory px-5 py-12">
        <div className="mx-auto max-w-6xl rounded-2xl border border-line bg-white p-6 sm:p-9">
          <p className="font-mono text-xs uppercase tracking-wide text-dev-600">Projecto interno publicado</p>
          <h2 id="projecto-interno" className="mt-3 text-2xl font-extrabold tracking-tight text-ink">Site institucional da SkyLayer</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted">Reformulámos a página inicial, o acesso ao catálogo e o percurso de pedido de orçamento. É um projecto da própria SkyLayer, não uma entrega para um cliente.</p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-dev-600">
            <Link className="underline underline-offset-4" to="/">Explorar o site</Link>
          </div>
        </div>
      </section>
      <section aria-labelledby="exemplos" className="px-5 py-12">
        <div className="mx-auto max-w-6xl">
          <h2 id="exemplos" className="text-3xl font-extrabold tracking-tight text-ink">Exemplos de aplicação</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted">As duas demonstrações usam apenas dados simulados. São exemplos de interfaces, não trabalhos entregues a clientes.</p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {exemplos.map(({title, img, height, alt, summary, limits}) => (
              <article key={img} className="overflow-hidden rounded-2xl border border-line bg-white">
                <img className="block w-full bg-ivory" src={`/provas/${img}`} alt={alt} width="1440" height={height} loading="lazy" decoding="async" />
                <div className="p-6">
                  <p className="font-mono text-xs uppercase tracking-wide text-dev-600">Demonstração simulada</p>
                  <h3 className="mt-2 text-xl font-extrabold text-ink">{title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{summary}</p>
                  <p className="mt-2 text-sm text-muted">{limits}</p>
                  <a href={`/provas/${img}`} className="mt-4 inline-flex py-2 text-sm font-semibold text-dev-600 underline underline-offset-4" aria-label={`Abrir captura em tamanho real: ${title}`}>
                    Abrir captura em tamanho real
                  </a>
                </div>
              </article>
            ))}
          </div>
          <Link to="/contacto" className="btn-glow mt-8 inline-flex items-center gap-3 rounded-lg px-6 py-3 text-sm font-semibold text-white">
            Pedir uma demonstração <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
