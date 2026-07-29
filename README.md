# Portfólio — Victor Marques

Site profissional estático com Next.js App Router, TypeScript e Tailwind CSS.

## Stack

- Next.js (App Router, SSG)
- React 19
- TypeScript strict
- Tailwind CSS 3
- lucide-react (ícones)

## Executar

```bash
npm ci
# ou: yarn install

npm run dev
```

Acesse `http://localhost:3000`.

## Qualidade

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

Ou tudo de uma vez:

```bash
npm run check
```

## Lighthouse

Avalie sempre a build de produção (`npm run build && npm run start`), não o `dev`.

## Personalização

| O quê | Onde |
| --- | --- |
| Nome, domínio, WhatsApp, redes | `src/data/site-config.ts` |
| Navegação | `src/data/navigation.ts` |
| Serviços | `src/data/services.ts` |
| Cases | `src/data/projects.ts` |
| Destaques / stats | `src/data/content.ts` |
| Foto | `public/profile.webp` |
| Currículo | `public/curriculo-victor-marques.pdf` |

## Renderização

A página inicial é gerada estaticamente no build (SSG) e servida via CDN na Vercel. Não há dados por requisição.
