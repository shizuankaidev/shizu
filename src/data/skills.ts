export type SkillIcon = 'code' | 'server' | 'shield' | 'layers'

export type SkillCategory = {
  id: string
  index: string
  title: string
  icon: SkillIcon
  summary: string
  context: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'desenvolvimento',
    index: '01',
    title: 'Desenvolvimento',
    icon: 'code',
    summary: 'Produtos digitais do modelo de dados à interface.',
    context:
      'Construo aplicações web e APIs com foco em legibilidade, contratos claros e facilidade de evolução.',
    skills: [
      'Python',
      'Django',
      'Django REST Framework',
      'JavaScript',
      'React',
      'Node.js',
      'APIs REST',
      'JWT e autenticação',
    ],
  },
  {
    id: 'infraestrutura',
    index: '02',
    title: 'Infraestrutura',
    icon: 'server',
    summary: 'Ambientes previsíveis, isolados e prontos para crescer.',
    context:
      'Cuido do caminho entre o código e o usuário: servidores, contêineres, rede, TLS e publicação contínua.',
    skills: [
      'Linux',
      'Docker',
      'Docker Compose',
      'Nginx',
      'Cloudflare',
      'Redes e DNS',
      'SSL/TLS',
      'Deploy e CI/CD',
    ],
  },
  {
    id: 'seguranca',
    index: '03',
    title: 'Segurança',
    icon: 'shield',
    summary: 'Proteção pensada na arquitetura, não como remendo.',
    context:
      'Aplico princípios de DevSecOps, revisão de superfície de ataque e endurecimento de ambientes autorizados.',
    skills: [
      'DevSecOps',
      'Pentest em ambientes autorizados',
      'Hardening',
      'Segurança de aplicações',
      'Auditoria de sistemas',
    ],
  },
  {
    id: 'stack',
    index: '04',
    title: 'Stack complementar',
    icon: 'layers',
    summary: 'Ferramentas que sustentam operação e performance.',
    context:
      'Tecnologias de apoio para dados, observabilidade, automação e também desenvolvimento de jogos.',
    skills: [
      'Redis',
      'PostgreSQL',
      'Automação',
      'Prometheus',
      'Grafana',
      'Godot',
      'Desenvolvimento de jogos',
    ],
  },
]
