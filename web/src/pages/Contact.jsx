import { Mail, MapPin, Phone } from "lucide-react"
import { usePageTitle } from "../hooks.js"
import { site, phoneLink } from "../config.js"
import ContactForm from "../components/ContactForm.jsx"

export default function Contact() {
  usePageTitle("Contacto")

  return (
    <>
      <section className="border-b border-line-soft bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="eyebrow">Contacto</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Vamos conversar sobre o seu projeto?
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">
            Diga-nos o que quer implementar ou melhorar. A partir daí, alinhamos o âmbito e os próximos passos.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            <a
              href={phoneLink()}
              className="card flex items-center gap-4 p-5 transition-colors hover:border-line"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-surface text-muted">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <p className="font-bold text-ink">Chamadas</p>
                <p className="text-sm text-muted">
                  Ligações de voz — {site.phoneDisplay}
                </p>
              </div>
            </a>
            <a
              href={`mailto:${site.email}`}
              className="card flex items-center gap-4 p-5 transition-colors hover:border-dev-300"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-dev-50 text-dev-600">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <p className="font-bold text-ink">E-mail</p>
                <p className="text-sm text-muted">{site.email}</p>
              </div>
            </a>
            <div className="card flex items-center gap-4 p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-surface text-muted">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="font-bold text-ink">Localização</p>
                <p className="text-sm text-muted">{site.location}</p>
              </div>
            </div>
          </div>

          <div className="card p-7 lg:col-span-3">
            <h2 className="text-xl font-bold text-ink">Solicitar orçamento</h2>
            <p className="mt-2 text-sm text-muted">
              Envie o pedido por e-mail. Se já tiver um site ou sistema, pode incluir o respectivo link na mensagem.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
