'use client';

import dynamic from 'next/dynamic';
import { useSyncExternalStore, type ReactNode } from 'react';
import { ThemeProvider as NextThemesProvider, useTheme } from 'next-themes';

export const themes = [
  { id: 'light', label: 'White', color: '#ffffff' },
  { id: 'dark', label: 'Black', color: '#0a0a0a' },
  { id: 'blueprint', label: 'Blue', color: '#e0f1fe' },
  { id: 'winter', label: 'Winter', color: '#ffffff' },
] as const;

const themeNames = themes.map(theme => theme.id);
const WinterSnow = dynamic(() => import('@/components/ui/WinterSnow').then(module => module.WinterSnow), { ssr: false });
const subscribe = () => () => {};

// next-themes sets the class before paint. Keep the server and hydration markup
// identical until the browser can supply the saved choice.
export function usePortfolioTheme() {
  const { resolvedTheme, setTheme } = useTheme();
  const name = useSyncExternalStore(subscribe, () => resolvedTheme, () => undefined);
  const current = themes.find(theme => theme.id === name) ?? themes[0];
  return { current, setTheme };
}

function ThemeEffects() {
  const { current } = usePortfolioTheme();
  return (
    <>
      <meta name="theme-color" content={current.color} />
      {current.id === 'winter' && <WinterSnow />}
    </>
  );
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider attribute="class" themes={themeNames} defaultTheme="light" enableSystem>
      <ThemeEffects />
      {children}
    </NextThemesProvider>
  );
}
