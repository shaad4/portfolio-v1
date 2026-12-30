import type { Metadata } from 'next';
import '@fontsource-variable/inter';
import './globals.css';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { ContactFlow } from '@/components/contact-flow/ContactFlow';
import { portfolioData } from '@/data/portfolioData';

const title = `${portfolioData.name} — ${portfolioData.title}`;
const description = 'Selected work by Mohammed Shaad N, a full-stack and AI engineer in Kerala building web interfaces, client portals and AI agents.';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.shaadn.in'),
  title,
  description,
  authors: [{ name: portfolioData.name }],
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title,
    description,
    type: 'website',
    images: [{ url: '/kerala.webp', width: 1152, height: 576, alt: 'Sunset over the Kerala backwaters' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/kerala.webp'] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="portfolio-font min-h-screen antialiased selection:bg-neutral-800 selection:text-white dark:selection:bg-neutral-200 dark:selection:text-black" style={{ backgroundColor: 'var(--bg-body)', color: 'var(--text-main)' }}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <ContactFlow />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
