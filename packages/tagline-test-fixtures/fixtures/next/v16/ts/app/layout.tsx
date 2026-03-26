import type { Metadata } from 'next';
import { TaglineDevProvider } from '@tagline/next/runtime';
import './globals.css';

export const metadata: Metadata = {
  title: 'Tagline Test Fixture - Next.js 16',
  description: 'Test fixture for Tagline transform validation',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <TaglineDevProvider />
        {children}
      </body>
    </html>
  );
}
