import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { usePageTitle } from "../hooks.js"
import { process, pillars } from "../data/services.js"

export default function About() {
  usePageTitle("Sobre")

  return (
    <>
      <section className="border-b border-line-soft bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <p className="eyebrow">Sobre a SkyLayer Digital Solutions</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
            Software, automação e infraestrutura para empresas
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            A SkyLayer ajuda empresas em Moçambique a organizar processos com software, acompanhar
            operações com automação e preparar a infraestrutura de TI de que precisam.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink">Porque existimos</h2>
            <p className="mt-5 leading-relaxed text-muted">
              Nem todas as empresas precisam de substituir o que já funciona. O ponto de partida
              pode ser uma tarefa repetitiva, informação dispersa ou uma rede que já não acompanha
              a operação.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Começamos pelo problema e pelas prioridades da empresa. A partir daí discutimos o que
              pode ser melhorado e o que convém manter.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink">Como pensamos</h2>
            <ul className="mt-5 space-y-4">
              {pillars.map((p) => (
                <li key={p.title} className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-dev-600" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-ink">{p.title}</p>
                    <p className="mt-1 text-[15px] leading-relaxed text-muted">{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <h2 className="text-3xl font-bold tracking-tight text-ink">Como trabalhamos</h2>
          <p className="mt-4 max-w-2xl text-muted">
            Do primeiro diagnóstico à entrega e ao apoio posterior, quando incluído na proposta.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {process.map(([title, text], i) => (
              <div key={title} className="card p-5">
                <p className="text-xs font-bold tracking-widest text-dev-600">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-24">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-ink">
            O que definir antes de começar
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Antes de aprovar uma proposta, confirme estes três pontos com a nossa equipa.
          </p>
          <dl className="mt-8 grid gap-5 text-left md:grid-cols-3">
            <div className="card p-5">
              <dt className="font-bold text-ink">Âmbito e orçamento</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">
                Que problema se pretende resolver, o que está incluído e quais os custos ou
                serviços de terceiros a considerar.
              </dd>
            </div>
            <div className="card p-5">
              <dt className="font-bold text-ink">Entregas e validação</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">
                O que vai receber, em que etapas e como vamos verificar se a solução cumpre os
                requisitos acordados.
              </dd>
            </div>
            <div className="card p-5">
              <dt className="font-bold text-ink">Acessos e suporte</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">
                Quem fica com os acessos, que documentação será entregue e se o suporte ou a
                manutenção estão incluídos.
              </dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/servicos" className="btn-primary">
              Conhecer as soluções
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contacto" className="btn-secondary">
              Falar connosco
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
