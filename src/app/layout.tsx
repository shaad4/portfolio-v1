import type { Metadata } from 'next';
import '@fontsource-variable/inter';
import './globals.css';
import { TouchFeedback } from '@/components/ui/TouchFeedback';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { portfolioData } from '@/data/portfolioData';

const title = `${portfolioData.name} — ${portfolioData.title}`;
const description = 'Selected work by Mohammed Shaad N, a full-stack and AI engineer in Kerala building web interfaces, client portals and AI agents.';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.shaadn.in'),
  title: 'shaad | SWE',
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
  preview,
}: Readonly<{
  children: React.ReactNode;
  preview: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <TouchFeedback />
          {children}
          {preview}
        </ThemeProvider>
      </body>
    </html>
  );
}
