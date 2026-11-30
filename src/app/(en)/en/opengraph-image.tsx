import { getOgImageAlt, ogImageSize, renderOgImage } from '@/lib/og-image';

export const dynamic = 'force-static';
export const alt = getOgImageAlt('en');
export const size = ogImageSize;
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return renderOgImage('en');
}
