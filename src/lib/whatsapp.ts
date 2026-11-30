import { defaultWhatsAppMessage, site } from '../data/site'

export type BudgetMessageInput = {
  serviceLabel: string
  name: string
  contact: string
  message: string
  project?: string | null
}

/**
 * Monta a mensagem enviada ao WhatsApp. Nenhum dado é enviado ou armazenado
 * pelo site: a mensagem só existe no navegador até o usuário abrir o WhatsApp.
 */
export function buildBudgetMessage({
  serviceLabel,
  name,
  contact,
  message,
  project,
}: BudgetMessageInput): string {
  const lines = [
    '*Solicitação de orçamento — Shizu.inc*',
    '',
    `*Serviço:* ${serviceLabel}`,
    `*Nome:* ${name.trim()}`,
    `*Contato:* ${contact.trim()}`,
  ]

  if (project) {
    lines.push(`*Projeto de interesse:* ${project}`)
  }

  lines.push('', '*O que preciso:*', message.trim(), '', 'Enviado pelo site da Shizu.inc.')

  return lines.join('\n')
}

export function getWhatsAppUrl(message: string = defaultWhatsAppMessage): string {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`
}

export function getMailtoUrl(subject: string, body?: string): string {
  const base = `mailto:${site.email}`
  const params = new URLSearchParams({ subject })
  if (body) params.set('body', body)
  // URLSearchParams usa "+" para espaços; o mailto entende %20 de forma mais consistente.
  return `${base}?${params.toString().replace(/\+/g, '%20')}`
}
