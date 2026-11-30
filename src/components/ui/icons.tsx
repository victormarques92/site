import type { HighlightIcon, ServiceIcon } from '@/i18n/types';
import {
  Check,
  Code2,
  Gauge,
  Layers3,
  LockKeyhole,
  MessagesSquare,
  Rocket,
  Smartphone,
  type LucideIcon,
} from 'lucide-react';

export const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  code: Code2,
  layers: Layers3,
  smartphone: Smartphone,
  gauge: Gauge,
};

export const highlightIcons: Record<HighlightIcon, LucideIcon> = {
  rocket: Rocket,
  lock: LockKeyhole,
  messages: MessagesSquare,
  check: Check,
};
