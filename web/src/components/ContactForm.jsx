import { Mail } from "lucide-react"
import { emailLink } from "../config.js"

// The visitor writes their details in their email application.
export default function ContactForm({ service, diagnosis = false }) {
  const subject = diagnosis ? "Diagnóstico técnico inicial" : service ? `Orçamento: ${service}` : "Pedido de orçamento"

  return (
    <div className="space-y-3">
      <a href={emailLink(subject)} className="btn-primary w-full">
        <Mail className="h-4 w-4" aria-hidden="true" />
        Escrever por e-mail
      </a>
      <p className="text-sm text-muted">
        A sua aplicação de e-mail abre com o assunto preenchido. Pode explicar o que precisa antes de enviar.
      </p>
    </div>
  )
}
