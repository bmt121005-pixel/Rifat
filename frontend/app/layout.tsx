import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'RIFU STORE',
  description: 'Digital product store starter',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="bn">
      <body>{children}</body>
    </html>
  );
}
