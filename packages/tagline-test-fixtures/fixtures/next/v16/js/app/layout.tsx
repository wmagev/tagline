import type { Metadata } from 'next';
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
      <body>{children}</body>
    </html>
  );
}
