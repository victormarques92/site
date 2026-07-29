export type Project = {
  id: string;
  tag: string;
  title: string;
  result: string;
  text: string;
  technologies: readonly string[];
  confidential?: boolean;
};

export const projects: readonly Project[] = [
  {
    id: 'telemedicina',
    tag: 'Telemedicina',
    title: 'Evolução de jornada crítica em produto digital',
    result: '+ retenção e impacto estimado em R$ 1 milhão',
    text: 'Redesenho e implementação de uma sala de espera digital, reduzindo fricção e melhorando a experiência entre pacientes e profissionais.',
    technologies: ['React', 'TypeScript', 'Produto'],
    confidential: true,
  },
  {
    id: 'turismo',
    tag: 'Turismo',
    title: 'Modernização de backoffice corporativo',
    result: 'Arquitetura mais sustentável e escalável',
    text: 'Refatoração de módulos legados, adoção de design system e organização do estado para acelerar entregas e reduzir inconsistências.',
    technologies: ['React', 'MUI', 'Zustand'],
    confidential: true,
  },
  {
    id: 'mobilidade',
    tag: 'Mobilidade elétrica',
    title: 'Ecossistema web e aplicativo white label',
    result: 'Experiência consistente em múltiplas marcas',
    text: 'Construção de CMS, dashboards em tempo real e aplicativo mobile configurável para diferentes operações e identidades.',
    technologies: ['Next.js', 'React Native', 'Real-time'],
  },
] as const;
