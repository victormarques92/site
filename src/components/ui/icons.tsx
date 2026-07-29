import {
  Check,
  Code2,
  Gauge,
  Github,
  Layers3,
  Linkedin,
  LockKeyhole,
  MessagesSquare,
  Rocket,
  Smartphone,
  type LucideIcon,
} from 'lucide-react';
import type { Highlight } from '@/data/content';
import type { Service } from '@/data/services';
import type { SocialLink } from '@/data/social-links';

export const serviceIcons: Record<Service['icon'], LucideIcon> = {
  code: Code2,
  layers: Layers3,
  smartphone: Smartphone,
  gauge: Gauge,
};

export const highlightIcons: Record<Highlight['icon'], LucideIcon> = {
  rocket: Rocket,
  lock: LockKeyhole,
  messages: MessagesSquare,
  check: Check,
};

export const socialIcons: Record<SocialLink['id'], LucideIcon> = {
  linkedin: Linkedin,
  github: Github,
};
