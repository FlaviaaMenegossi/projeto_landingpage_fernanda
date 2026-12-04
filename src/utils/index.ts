// Contatos públicos exibidos no site (WhatsApp e e-mail aparecem para todos)
export const contatos = {
  instagram: 'https://www.instagram.com/menegossi.co/',
  instagramUsuario: '@menegossi.co',
  linkedin: 'https://www.linkedin.com/in/fernanda-menegossi/',
  linkedinUsuario: 'in/fernanda-menegossi',
  whatsapp: '5511989952222',
  email: 'contato@menegossi.co'
}

export const linkWhatsapp = (
  mensagem = 'Olá, Fernanda! Vim pelo site e quero conversar.'
) => `https://wa.me/${contatos.whatsapp}?text=${encodeURIComponent(mensagem)}`

export const navegacao = [
  { id: 'apresentacao', label: 'Sobre' },
  { id: 'resultados', label: 'Resultados' },
  { id: 'trajetoria', label: 'Trajetória' },
  { id: 'areas', label: 'Atuação' },
  { id: 'contato', label: 'Contato' }
]

export const mascaraTelefone = (valor: string) => {
  const d = valor.replace(/\D/g, '').slice(0, 11)
  if (d.length === 0) return ''
  if (d.length <= 2) return `(${d}`
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

export const limitar = (v: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, v))

const esperar = (ms: number) => new Promise((r) => setTimeout(r, ms))
export default esperar
