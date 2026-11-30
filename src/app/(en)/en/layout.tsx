import '@/app/globals.css';
import { RootDocument } from '@/components/layout/root-document';
import { createSiteMetadata } from '@/lib/metadata';
import type { ReactNode } from 'react';

export const metadata = createSiteMetadata('en');

export default function Layout({ children }: { children: ReactNode }) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
