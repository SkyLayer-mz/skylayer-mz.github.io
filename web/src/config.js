export const site = {
  name: "Skylayer",
  tagline: "Tecnologia não deve ser um privilégio",
  description:
    "Soluções digitais estáveis, seguras, acessíveis e inclusivas para empresas e profissionais em Moçambique. Sites profissionais, sistemas de gestão, automação e infraestrutura.",
  email: "skylayer.mz@gmail.com",
  phoneNumber: "258844556905",
  phoneDisplay: "+258 84 455 6905",
  location: "Maputo, Moçambique",
  social: {
    facebook: "https://facebook.com/skylayer",
    instagram: "https://instagram.com/skylayer",
    linkedin: "https://linkedin.com/company/skylayer",
  },
}

export const emailLink = (subject) =>
  `mailto:${site.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`

export const phoneLink = () => `tel:+${site.phoneNumber}`
