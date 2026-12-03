import type { Metadata } from 'next';
import { Fraunces, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { BotanicalMarginDecor } from '@/components/decorative/BotanicalMarginDecor';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import { siteConfig } from '@/config/site';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-plus-jakarta', display: 'swap' });
const fraunces = Fraunces({ subsets: ['latin'], weight: ['600', '700'], style: ['normal', 'italic'], variable: '--font-fraunces', display: 'swap' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-jetbrains-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  openGraph: { type: 'website', locale: 'es_MX', url: siteConfig.url, siteName: siteConfig.name, title: siteConfig.title, description: siteConfig.description },
  alternates: { canonical: '/' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${plusJakarta.variable} ${fraunces.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-editorial-paper text-[var(--text-primary)] font-sans antialiased">
        <ThemeProvider>
          <Navbar />
          <div className="mx-auto flex w-full max-w-[1440px] flex-1 justify-center">
            <BotanicalMarginDecor side="left" />
            <main className="w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">{children}</main>
            <BotanicalMarginDecor side="right" />
          </div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
