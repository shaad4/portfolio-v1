'use client';

import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowUp, FolderClosed, Layers, LayoutGrid, UserRound } from 'lucide-react';
import { Postcard } from '@/components/sections/Postcard';
import { Hero } from '@/components/sections/Hero';
import { Projects } from '@/components/sections/Projects';
import { About } from '@/components/sections/About';
import { Stack } from '@/components/sections/Stack';
import { GithubGraph } from '@/components/sections/GithubGraph';
import { Tools } from '@/components/ui/Tools';
import styles from './page.module.css';

const tabs = [
  { label: 'Index', icon: LayoutGrid },
  { label: 'Projects', icon: FolderClosed },
  { label: 'Stack', icon: Layers },
  { label: 'About', icon: UserRound },
] as const;

type Tab = typeof tabs[number]['label'];

export default function Home() {
  const [current, setCurrent] = useState<Tab>('Index');
  const nav = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const bar = nav.current!;
    const active = bar.querySelector<HTMLButtonElement>('[aria-selected=true]')!;
    const place = () => {
      bar.style.setProperty('--left', active.offsetLeft + 'px');
      bar.style.setProperty('--width', active.offsetWidth + 'px');
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(bar);
    observer.observe(active);
    return () => observer.disconnect();
  }, [current]);

  function select(tab: Tab, jump = false) {
    setCurrent(tab);
    if (jump) {
      nav.current?.querySelector<HTMLButtonElement>(`#tab-${tab}`)?.focus({ preventScroll: true });
      nav.current?.scrollIntoView({ block: window.matchMedia('(width < 56rem)').matches ? 'start' : 'nearest' });
    }
  }

  function onKey(event: KeyboardEvent) {
    const index = tabs.findIndex(tab => tab.label === current);
    const keys: Record<string, number> = {
      ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index + tabs.length - 1) % tabs.length,
      Home: 0, End: tabs.length - 1,
    };
    const next = tabs[keys[event.key]];
    if (!next) return;
    event.preventDefault();
    select(next.label, true);
  }

  return (
    <div id="top">
      <a className="skip-link" href="#projects">Skip to selected work</a>
      <Tools />
      <Postcard />
      <div className={styles.portfolio}>
        <Hero onStack={() => select('Stack', true)} />
        <main id="projects" className={styles.content}>
          <div ref={nav} className={styles.tabs} role="tablist" aria-label="Portfolio" onKeyDown={onKey}>
            {tabs.map(({ label, icon: Icon }) => (
              <button key={label} type="button" id={`tab-${label}`} role="tab"
                aria-selected={label === current} tabIndex={label === current ? 0 : -1}
                aria-controls="panel" onClick={() => select(label)}>
                <Icon size={17} strokeWidth={1.65} /> {label}
              </button>
            ))}
          </div>
          <div id="panel" role="tabpanel" aria-labelledby={`tab-${current}`} tabIndex={0}>
            <div key={current} className={styles.panel}>
              {current === 'Index' && <Projects onAbout={() => select('About', true)} />}
              {current === 'Projects' && <Projects list />}
              {current === 'Stack' && <Stack />}
              {current === 'About' && <About />}
            </div>
          </div>
          <GithubGraph />
          <footer className={styles.footer}>
            <span>© {new Date().getFullYear()} Mohammed Shaad N</span>
            <a href="#top">Back to top <ArrowUp size={13} /></a>
          </footer>
        </main>
      </div>
    </div>
  );
}
