/** Prefixo do site no GitHub Pages (repo project page). */
export const basePath =
  process.env.GITHUB_PAGES === 'true' ? '/site' : '';

/** Prefixa assets locais com basePath quando necessário. */
export function assetPath(path: string) {
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('data:') ||
    path.startsWith('#')
  ) {
    return path;
  }

  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${basePath}${normalized}`;
}
