import { routePath } from '../lib/router'

/**
 * Dados institucionais da Shizu.inc.
 * Este é o único lugar onde contatos e rotas de navegação devem ser alterados.
 */
export const site = {
  name: 'Shizu.inc',
  wordmark: 'shizu',
  wordmarkSuffix: '.inc',
  tagline: 'Desenvolvimento · Infraestrutura · Segurança',
  email: 'pedrosoares10100@gmail.com',
  whatsapp: {
    display: '+55 34 99638-5917',
    /** Formato exigido pelo wa.me: apenas dígitos, com DDI e DDD. */
    number: '5534996385917',
  },
  availability: 'Disponível para novos projetos',
  nav: {
    about: routePath('sobre'),
    services: routePath('servicos'),
  },
} as const

export const defaultWhatsAppMessage =
  'Olá! Vim pelo site da Shizu.inc e gostaria de conversar sobre um projeto.'
