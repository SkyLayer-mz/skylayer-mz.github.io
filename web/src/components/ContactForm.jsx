import { Mail, MessageCircle } from "lucide-react"
import { whatsappLink, site } from "../config.js"

// Only catalogue copy goes in the link. Customer details are entered in the conversation.
export default function ContactForm({ service, diagnosis = false }) {
  const subject = diagnosis ? "Diagnóstico técnico inicial" : service ? `Orçamento: ${service}` : "Pedido de orçamento"
  const message = diagnosis
    ? "Olá, SkyLayer! Gostaria de saber como funciona o diagnóstico técnico inicial."
    : service
      ? `Olá, SkyLayer! Gostaria de pedir um orçamento para ${service}.`
      : "Olá, SkyLayer! Gostaria de pedir um orçamento."

  return (
    <div className="space-y-3">
      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary w-full"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        Abrir no WhatsApp
      </a>
      <p className="text-sm text-muted">
        O WhatsApp abre com uma mensagem inicial. Pode editá-la e explicar o que precisa antes de enviar.
      </p>
      <a href={`mailto:${site.email}?subject=${encodeURIComponent(subject)}`} className="btn-secondary w-full">
        <Mail className="h-4 w-4" aria-hidden="true" />
        Escrever por e-mail
      </a>
    </div>
  )
}
