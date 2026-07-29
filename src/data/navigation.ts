export type NavItem = {
  id: string;
  label: string;
};

export const navigation: readonly NavItem[] = [
  { id: 'servicos', label: 'Serviços' },
  { id: 'resultados', label: 'Resultados' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'contato', label: 'Contato' },
] as const;
