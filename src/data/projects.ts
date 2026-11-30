export type Project = {
  id: string
  name: string
  tagline: string
  status: string
  summary: string
  description: string
  features: string[]
  architecture: { label: string; value: string }[]
  stack: string[]
  cta: string
  mockup: 'crm'
}

/**
 * Projetos ativos da Shizu.inc.
 * Novos projetos podem ser adicionados a este array: a listagem e o modal
 * são gerados a partir destes dados.
 */
export const projects: Project[] = [
  {
    id: 'shizucrm',
    name: 'ShizuCRM',
    tagline: 'Gestão empresarial, do estoque ao caixa.',
    status: 'Projeto ativo',
    summary:
      'Um sistema de gestão empresarial para centralizar operação, vendas, estoque e finanças em um único ambiente — com controle de acesso, API REST e infraestrutura dockerizada.',
    description:
      'O ShizuCRM nasceu para organizar a rotina de empresas que precisam enxergar o negócio inteiro sem depender de planilhas espalhadas. Reúne gestão de estoque, vendas com PDV, financeiro e cadastro de clientes e fornecedores em uma aplicação multiempresa e multiusuário, com backend Django, frontend React e empacotamento em Docker.',
    features: [
      'Gestão empresarial',
      'Controle de estoque',
      'Vendas e PDV',
      'Gestão financeira',
      'Clientes e fornecedores',
      'Multiempresa e multiusuário',
      'API REST',
      'Arquitetura com Django e React',
      'Infraestrutura Dockerizada',
    ],
    architecture: [
      { label: 'Backend', value: 'Django + Django REST Framework' },
      { label: 'Frontend', value: 'React' },
      { label: 'Integração', value: 'API REST' },
      { label: 'Infraestrutura', value: 'Docker e Docker Compose' },
    ],
    stack: ['Django', 'Django REST Framework', 'React', 'API REST', 'Docker', 'Docker Compose'],
    cta: 'Conhecer o projeto',
    mockup: 'crm',
  },
]

export const featuredProject = projects[0]
