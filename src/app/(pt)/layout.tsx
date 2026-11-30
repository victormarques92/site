import '@/app/globals.css';
import { RootDocument } from '@/components/layout/root-document';
import { createSiteMetadata } from '@/lib/metadata';
import type { ReactNode } from 'react';

export const metadata = createSiteMetadata('pt');

export default function Layout({ children }: { children: ReactNode }) {
  return <RootDocument locale="pt">{children}</RootDocument>;
}
