import { siteConfig } from '@/data/site-config';

export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
