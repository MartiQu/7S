import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

import './globals.css';
import { GameProvider } from '@/context/game-context';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: '7S LEAN MBA Akadēmija',
  description: 'Interaktīva, spēļota 7S LEAN mācību platforma MBA studentiem.'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="lv" className="dark">
      <body className={inter.className}>
        <GameProvider>{children}</GameProvider>
      </body>
    </html>
  );
}
