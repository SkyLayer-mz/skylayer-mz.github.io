import { Mail, MessageCircle } from "lucide-react"
import { useState } from "react"
import { site, whatsappLink } from "../config.js"

const requestTypes = {
  quote: {
    label: "Pedir orçamento",
    subject: "Pedido de orçamento",
    intro: "Olá, SkyLayer! Gostaria de pedir um orçamento.",
  },
  demo: {
    label: "Pedir demonstração",
    subject: "Pedido de demonstração",
    intro: "Olá, SkyLayer! Gostaria de pedir uma demonstração.",
  },
}

const services = [
  "Sites e presença digital",
  "Sistemas de gestão",
  "Automação e IoT",
  "Infraestrutura e suporte de TI",
  "Ainda não sei qual solução escolher",
]

const timings = [
  "Nos próximos 30 dias",
  "Daqui a um a três meses",
  "Sem data definida",
]

const selectClass =
  "block w-full rounded-lg border border-line bg-white px-3 py-3 text-base text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dev-600"

export default function GuidedRequest() {
  const [requestType, setRequestType] = useState("quote")
  const [service, setService] = useState("")
  const [timing, setTiming] = useState("")

  const request = requestTypes[requestType]
  const message = [
    request.intro,
    service && `Área de interesse: ${service}.`,
    timing && `Prazo pretendido: ${timing}.`,
  ].filter(Boolean).join("\n")
  const emailLink =
    `mailto:${site.email}?subject=${encodeURIComponent(request.subject)}&body=${encodeURIComponent(message.replaceAll("\n", "\r\n"))}`

  return (
    <div className="space-y-4">
      <fieldset className="space-y-4">
        <legend className="sr-only">Preparar pedido</legend>

        <label className="block space-y-1">
          <span className="block text-sm font-semibold text-ink">O que pretende?</span>
          <select className={selectClass} value={requestType} onChange={(event) => setRequestType(event.target.value)}>
            {Object.entries(requestTypes).map(([value, { label }]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </label>

        <label className="block space-y-1">
          <span className="block text-sm font-semibold text-ink">
            Área de interesse <span className="font-normal text-muted">(opcional)</span>
          </span>
          <select className={selectClass} value={service} onChange={(event) => setService(event.target.value)}>
            <option value="">Não indicar</option>
            {services.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>

        <label className="block space-y-1">
          <span className="block text-sm font-semibold text-ink">
            Quando gostaria de começar? <span className="font-normal text-muted">(opcional)</span>
          </span>
          <select className={selectClass} value={timing} onChange={(event) => setTiming(event.target.value)}>
            <option value="">Não indicar</option>
            {timings.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
      </fieldset>

      <p className="text-sm text-muted">
        O site só prepara o texto. Reveja-o e explique o que pretende resolver no WhatsApp ou na sua app de e-mail antes de enviar.
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Abrir no WhatsApp
        </a>
        <a href={emailLink} className="btn-secondary w-full">
          <Mail className="h-4 w-4" aria-hidden="true" />
          Escrever por e-mail
        </a>
      </div>
    </div>
  )
}
