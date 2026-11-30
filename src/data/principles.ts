export type PrincipleIcon = 'shield' | 'scale' | 'workflow' | 'sparkles' | 'server'

export type Principle = {
  index: string
  title: string
  description: string
  icon: PrincipleIcon
}

export const principles: Principle[] = [
  {
    index: '01',
    title: 'Segurança desde a arquitetura',
    description:
      'Autenticação, permissões, validação e superfície de ataque entram na conversa antes da primeira linha de código.',
    icon: 'shield',
  },
  {
    index: '02',
    title: 'Sistemas escaláveis',
    description:
      'Estruturas que suportam crescimento sem exigir reconstruções constantes — do banco de dados à organização do frontend.',
    icon: 'scale',
  },
  {
    index: '03',
    title: 'Automação de processos',
    description:
      'Tarefas repetitivas viram rotinas confiáveis. Menos operação manual, menos erro humano e mais tempo para o que importa.',
    icon: 'workflow',
  },
  {
    index: '04',
    title: 'Experiência do usuário',
    description:
      'Um sistema só é bom quando é claro para quem usa. Interface, feedback e acessibilidade fazem parte da entrega técnica.',
    icon: 'sparkles',
  },
  {
    index: '05',
    title: 'Infraestrutura confiável',
    description:
      'Ambientes reproduzíveis, deploy previsível e monitoramento para que o produto continue no ar depois da entrega.',
    icon: 'server',
  },
]
