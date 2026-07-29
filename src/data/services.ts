export type Service = {
  id: string;
  icon: 'code' | 'layers' | 'smartphone' | 'gauge';
  title: string;
  text: string;
};

export const services: readonly Service[] = [
  {
    id: 'sites',
    icon: 'code',
    title: 'Sites e landing pages',
    text: 'Experiências rápidas, responsivas e orientadas à conversão, prontas para SEO e campanhas.',
  },
  {
    id: 'sistemas',
    icon: 'layers',
    title: 'Sistemas e produtos web',
    text: 'Dashboards, plataformas SaaS, portais internos e aplicações complexas em React e Next.js.',
  },
  {
    id: 'mobile',
    icon: 'smartphone',
    title: 'Aplicativos mobile',
    text: 'Aplicações multiplataforma com React Native e Expo, do MVP à evolução do produto.',
  },
  {
    id: 'consultoria',
    icon: 'gauge',
    title: 'Consultoria frontend',
    text: 'Arquitetura, performance, design systems, revisão técnica e evolução de times e produtos.',
  },
] as const;
