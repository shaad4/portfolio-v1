'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Copy, Check, ArrowUpRight, Download } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';

type CopyStatus = 'idle' | 'copying' | 'copied' | 'failed';

export function Footer() {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle');
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mounted = useRef(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      if (resetTimer.current) clearTimeout(resetTimer.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    if (resetTimer.current) clearTimeout(resetTimer.current);
    setCopyStatus('copying');
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(portfolioData.email);
      if (!mounted.current) return;
      setCopyStatus('copied');
      resetTimer.current = setTimeout(() => setCopyStatus('idle'), 2500);
    } catch {
      if (mounted.current) setCopyStatus('failed');
    }
  };

  return (
    <footer
      id="contact"
      className="relative pt-16 pb-0 px-4 sm:px-8 md:px-10 max-w-[1760px] mx-auto border-t border-neutral-200 dark:border-neutral-800 text-xs sm:text-sm font-mono w-full overflow-hidden"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reduceMotion ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col justify-between gap-7 pb-10 sm:pb-12 lg:flex-row lg:gap-12"
      >
        <div className="min-w-0">
          <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-[#37352f] dark:text-white">
            Have something in mind?
          </h2>
          <p className="mt-3 font-sans text-sm sm:text-base leading-relaxed text-[#787774] dark:text-neutral-400">
            A role, a collaboration, or an idea. Let&apos;s talk.
          </p>
          <div className="mt-5 flex items-center gap-2 text-[#37352f] dark:text-neutral-200">
            <a
              href={`mailto:${portfolioData.email}`}
              className="min-w-0 break-all text-xs sm:text-sm underline decoration-neutral-300 dark:decoration-neutral-700 underline-offset-4 hover:decoration-current transition-colors"
            >
              {portfolioData.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              disabled={copyStatus === 'copying'}
              aria-label={copyStatus === 'copied' ? 'Email address copied' : 'Copy email address'}
              title={copyStatus === 'copied' ? 'Copied' : 'Copy email address'}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#787774] dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-[#37352f] dark:hover:text-white transition-colors disabled:opacity-50"
            >
              {copyStatus === 'copied'
                ? <Check aria-hidden="true" className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                : <Copy aria-hidden="true" className="h-4 w-4" />}
            </button>
          </div>
          <p role="status" aria-live="polite" className="mt-1 min-h-4 text-[10px] sm:text-xs leading-relaxed text-[#787774] dark:text-neutral-400">
            {copyStatus === 'copied' && 'Email address copied.'}
            {copyStatus === 'failed' && 'Couldn’t copy. Select the address above, or click it to email me.'}
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-start gap-7 lg:items-end lg:pt-1">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <motion.a
              href="#connect"
              whileHover={reduceMotion ? undefined : { y: -2 }}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#151515] px-5 py-3 text-xs sm:text-sm font-medium text-white dark:bg-white dark:text-[#191919] transition-opacity hover:opacity-80"
            >
              Let&apos;s connect <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </motion.a>
            <a
              href={portfolioData.resumeUrl}
              download
              className="inline-flex min-h-11 items-center gap-2 text-xs sm:text-sm text-[#37352f] dark:text-white hover:text-[#787774] dark:hover:text-neutral-400 transition-colors"
            >
              Résumé <Download aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
          <nav aria-label="Social profiles" className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs sm:text-sm">
            {[
              { label: 'GitHub', url: portfolioData.socials.github },
              { label: 'LinkedIn', url: portfolioData.socials.linkedin },
              { label: 'Instagram', url: portfolioData.socials.instagram },
            ].map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-8 items-center gap-1 text-[#787774] dark:text-neutral-400 hover:text-[#37352f] dark:hover:text-white transition-colors"
              >
                {link.label} <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            ))}
          </nav>
        </div>
      </motion.div>

      <div className="border-t border-neutral-200 dark:border-neutral-800 py-6 text-xs text-[#787774] dark:text-neutral-500">
        © {new Date().getFullYear()} {portfolioData.name}
      </div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: reduceMotion ? 0 : 1.2, ease: 'easeOut' }}
        className="mt-8 pt-4 w-full flex justify-center overflow-hidden pointer-events-none select-none"
      >
        <p aria-hidden="true" className="text-[35vw] sm:text-[30vw] font-black tracking-[-0.05em] text-neutral-200/60 dark:text-white/[0.04] leading-[0.75] uppercase text-center font-sans whitespace-nowrap">
          SHAAD
        </p>
      </motion.div>
    </footer>
  );
}
