# Portfólio — Victor Marques

Site profissional estático com Next.js App Router, TypeScript e Tailwind CSS.

Publicação: [GitHub Pages](https://victormarques92.github.io/site/).

## Stack

- Next.js (App Router, static export)
- React 19
- TypeScript strict
- Tailwind CSS 3
- lucide-react (ícones)

## Executar

```bash
npm ci
npm run dev
```

Acesse `http://localhost:3000`.

## Qualidade

```bash
npm run lint
npm run typecheck
npm run build
```

Ou tudo de uma vez:

```bash
npm run check
```

Para pré-visualizar o export estático como no GitHub Pages:

```bash
npm run build:pages
npm run preview
```

Acesse `http://localhost:3000/site/`.

## Deploy (GitHub Pages)

O workflow `.github/workflows/deploy-github-pages.yml` gera o site estático e publica automaticamente em push para `nova-versao`, `main` ou `master`.

No repositório GitHub:

1. **Settings → Pages → Source:** GitHub Actions
2. Faça push da branch
3. O site fica em `https://victormarques92.github.io/site/`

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

Build com `output: 'export'` (HTML/CSS/JS estáticos). No GitHub Pages, `basePath` e `assetPrefix` são `/site`.
