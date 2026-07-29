export type Highlight = {
  id: string;
  icon: 'rocket' | 'lock' | 'messages' | 'check';
  title: string;
  text: string;
};

export const highlights: readonly Highlight[] = [
  {
    id: 'resultado',
    icon: 'rocket',
    title: 'Entrega orientada a resultado',
    text: 'Decisões técnicas conectadas aos objetivos do projeto e às necessidades dos usuários.',
  },
  {
    id: 'transparencia',
    icon: 'lock',
    title: 'Responsabilidade e transparência',
    text: 'Escopo claro, comunicação direta, previsibilidade e cuidado com informações confidenciais.',
  },
  {
    id: 'parceria',
    icon: 'messages',
    title: 'Parceria próxima',
    text: 'Contato direto com quem pensa, desenvolve e acompanha a entrega, sem ruído entre camadas.',
  },
  {
    id: 'qualidade',
    icon: 'check',
    title: 'Qualidade desde o início',
    text: 'Acessibilidade, responsividade, performance, boas práticas e manutenção consideradas desde a arquitetura.',
  },
] as const;

export type HeroStat = {
  id: string;
  value: string;
  label: string;
};

export const heroStats: readonly HeroStat[] = [
  {
    id: 'experience',
    value: '8+ anos',
    label: 'com React e Next.js',
  },
  {
    id: 'remote',
    value: 'Remoto',
    label: 'Brasil e exterior',
  },
  {
    id: 'end-to-end',
    value: 'End-to-end',
    label: 'estratégia à entrega',
  },
] as const;

export type ContactPerk = {
  id: string;
  label: string;
};

export const contactPerks: readonly ContactPerk[] = [
  { id: 'direct', label: 'Resposta direta comigo' },
  { id: 'no-commitment', label: 'Sem compromisso' },
  { id: 'whatsapp', label: 'Atendimento pelo WhatsApp' },
] as const;
