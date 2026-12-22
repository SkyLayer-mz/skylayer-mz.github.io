import {
  ArrowRight,
  FileText,
  Lightbulb,
  Gauge,
  ShieldCheck,
  HardDrive,
  Network,
  Search,
} from "lucide-react"
import { usePageTitle } from "../hooks.js"
import ContactForm from "../components/ContactForm.jsx"

/* O que analisamos — auditoria técnica inicial */
const checks = [
  { icon: Gauge, text: "Desempenho — velocidade de carregamento e comportamento em ligações móveis" },
  { icon: ShieldCheck, text: "Segurança — HTTPS, acessos, permissões e credenciais expostas" },
  { icon: HardDrive, text: "Backups — existem, são testados e permitem recuperar?" },
  { icon: Network, text: "Alojamento e domínio — quem controla e se está adequado ao uso" },
  { icon: Search, text: "SEO técnico — indexação, metadados, sitemap e erros de rastreio" },
  { icon: FileText, text: "Estado geral — o que está bem, o que é urgente e o que pode esperar" },
]

const steps = [
  "Envia o pedido com o que tem hoje (site, sistema, rede ou infraestrutura)",
  "Combinamos o âmbito e o prazo antes de iniciar a análise",
  "Recebe o relatório por WhatsApp ou e-mail",
  "Só continua se quiser — a decisão é sua",
]

export default function Diagnostico() {
  usePageTitle("Diagnóstico técnico")

  return (
    <>
      <section className="border-b border-line-soft bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <p className="eyebrow">Avaliação inicial</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
            Diagnóstico técnico inicial
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Antes de propor seja o que for, olhamos para o que já existe — desempenho, segurança,
            backups, alojamento e SEO técnico. Recebe um relatório com as prioridades por ordem de
            impacto. E o relatório é seu, mesmo que não continue connosco.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink">O que analisamos</h2>
            <ul className="mt-6 space-y-4">
              {checks.map(({ icon: Icon, text }) => (
                <li key={text} className="flex gap-3">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-dev-600" aria-hidden="true" />
                  <span className="text-[15px] leading-relaxed text-muted">{text}</span>
                </li>
              ))}
            </ul>

            <h2 className="mt-12 text-2xl font-bold tracking-tight text-ink">Como funciona</h2>
            <ol className="mt-6 space-y-5">
              {steps.map((s) => (
                <li key={s} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-dev-600 text-xs font-bold text-white">
                    {s.charAt(0)}
                  </span>
                  <span className="text-[15px] leading-relaxed text-muted">{s}</span>
                </li>
              ))}
            </ol>

            <div className="mt-10 space-y-4 rounded-xl border border-line bg-surface p-6">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-dev-600" />
                <p className="font-semibold text-ink">
                  Condições confirmadas antes de iniciar
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Lightbulb className="h-5 w-5 text-dev-600" />
                <p className="text-sm text-muted">
                  O relatório é seu — pode usá-lo mesmo que não continue connosco, ou entregá-lo a
                  outro fornecedor.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <ArrowRight className="h-5 w-5 text-dev-600" />
                <p className="text-sm text-muted">
                  Se o diagnóstico for útil, a conversa sobre um projeto acontece naturalmente — sem
                  pressão.
                </p>
              </div>
            </div>
          </div>

          <div className="card h-fit p-7">
            <h2 className="text-xl font-bold text-ink">Pedir o meu diagnóstico</h2>
            <p className="mt-2 text-sm text-muted">
              Conte-nos o que pretende avaliar. Confirmamos consigo o âmbito, as condições e o prazo.
            </p>
            <div className="mt-6"><ContactForm diagnosis /></div>
          </div>
        </div>
      </section>
    </>
  )
}
