import { siteConfig } from '@/data/site-config';

export function getWhatsAppUrl(message?: string) {
  const text = message ?? siteConfig.contact.whatsappMessage;

  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(text)}`;
}
