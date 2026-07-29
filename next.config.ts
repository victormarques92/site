import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { NextConfig } from 'next';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

/** Repo name on GitHub — used as basePath for project Pages (user.github.io/site). */
const repoName = 'site';
const isGithubPages = process.env.GITHUB_PAGES === 'true';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  ...(isGithubPages
    ? {
        basePath: `/${repoName}`,
        assetPrefix: `/${repoName}`,
      }
    : {}),
  turbopack: {
    root: projectRoot,
  },
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
