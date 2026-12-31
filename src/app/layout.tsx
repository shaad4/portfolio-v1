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

// Cover the first paint only on a fresh home visit. The portfolio remains
// usable if JS is off, a chunk never loads, or rendering stalls.
const startup = `(() => {
  if (location.pathname !== '/' || location.hash ||
      !matchMedia('(prefers-reduced-motion: no-preference)').matches ||
      performance.getEntriesByType('navigation')[0]?.type === 'back_forward') return;
  const root = document.documentElement;
  root.dataset.startup = 'pending';
  const skip = () => {
    if (root.dataset.startup === 'pending') delete root.dataset.startup;
  };
  const events = ['pointerdown', 'keydown', 'wheel', 'focusin'];
  events.forEach(type => addEventListener(type, skip, { passive: true }));
  setTimeout(() => {
    events.forEach(type => removeEventListener(type, skip));
    skip();
  }, 2000);
  setTimeout(() => delete root.dataset.startup, 6500);
})();`;

export default function RootLayout({
  children,
  preview,
}: Readonly<{
  children: React.ReactNode;
  preview: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: startup }} /></head>
      <body>
        <ThemeProvider>
          <TouchFeedback />
          {children}
          {preview}
        </ThemeProvider>
      </body>
    </html>
  );
}
