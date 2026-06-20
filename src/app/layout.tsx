import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import Providers from './providers';
import SiteHeader from '@/components/SiteHeader';
import BottomNav from '@/components/BottomNav';

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  title: '7 СОРОК — Заморожені напівфабрикати',
  description: 'Каталог заморожених напівфабрикатів ручної роботи',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className={manrope.variable}>
      <body>
        <Providers>
          <SiteHeader />
          <main style={{ overflowX: 'hidden' }}>{children}</main>
          <BottomNav />
        </Providers>
      </body>
    </html>
  );
}
