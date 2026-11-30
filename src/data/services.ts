export type ServiceId = 'desenvolvimento' | 'consultoria' | 'aulas'

export type Service = {
  id: ServiceId
  index: string
  name: string
  shortName: string
  icon: 'code' | 'compass' | 'graduation'
  summary: string
  description: string
  items: string[]
  price: {
    /** Exibição principal do preço. */
    label: string
    /** Unidade do valor, quando houver. */
    unit?: string
    /** Observação comercial. Mantida configurável e vazia quando não houver. */
    note?: string
  }
  cta: string
}

/**
 * Catálogo comercial da Shizu.inc.
 * Preços e observações podem ser ajustados aqui sem tocar nos componentes.
 */
export const services: Service[] = [
  {
    id: 'desenvolvimento',
    index: '01',
    name: 'Desenvolvimento de soluções',
    shortName: 'Desenvolvimento',
    icon: 'code',
    summary: 'Sistemas personalizados para problemas específicos.',
    description:
      'Desenvolvimento de sistemas personalizados, aplicações web, APIs, automações e ferramentas empresariais — planejados de acordo com o contexto do seu negócio.',
    items: [
      'Sistemas personalizados',
      'Aplicações web',
      'APIs e integrações',
      'Automações',
      'Ferramentas empresariais',
    ],
    price: {
      label: 'Sob orçamento',
      note: 'Cada projeto recebe um orçamento personalizado.',
    },
    cta: 'Solicitar orçamento',
  },
  {
    id: 'consultoria',
    index: '02',
    name: 'Consultoria técnica',
    shortName: 'Consultoria',
    icon: 'compass',
    summary: 'Apoio técnico para destravar decisões e ambientes.',
    description:
      'Atendimento para arquitetura de sistemas, infraestrutura, Docker e Linux, redes e configuração de servidores, segurança de aplicações, deploy e publicação, além de diagnóstico de problemas técnicos.',
    items: [
      'Arquitetura de sistemas',
      'Infraestrutura',
      'Docker e Linux',
      'Redes e servidores',
      'Segurança de aplicações',
      'Deploy e publicação',
      'Diagnóstico de problemas técnicos',
    ],
    price: {
      label: 'R$ 50,00',
      unit: 'por consultoria',
      // Informações adicionais de duração/condições podem ser configuradas aqui.
    },
    cta: 'Contratar consultoria',
  },
  {
    id: 'aulas',
    index: '03',
    name: 'Aulas particulares',
    shortName: 'Aulas particulares',
    icon: 'graduation',
    summary: 'Aprendizado individual, no seu ritmo e no seu objetivo.',
    description:
      'Aulas individuais voltadas ao aprendizado de programação e tecnologia, com acompanhamento direto e conteúdo alinhado ao que você quer construir.',
    items: [
      'Python',
      'Desenvolvimento web',
      'Django',
      'JavaScript',
      'React',
      'Linux',
      'Redes',
      'Docker',
      'Fundamentos de segurança',
    ],
    price: {
      label: 'R$ 50,00',
      unit: 'a cada 3 aulas realizadas',
      note: 'Acompanhamento individual.',
    },
    cta: 'Quero aprender',
  },
]

export const getService = (id: ServiceId) => services.find((service) => service.id === id)
