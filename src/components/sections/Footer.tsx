'use client';

import { useEffect, useState } from 'react';
import { ArrowUp, Check, Copy } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { portfolioData } from '@/data/portfolioData';

export function Footer() {
  const { email } = portfolioData;
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(''), 3000);
    return () => clearTimeout(timer);
  }, [message]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage('Email copied');
    } catch {
      setMessage('Select the address to copy it manually.');
    }
  }

  return (
    <footer id="contact" className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-(--border-main) pt-5 text-sm">
      <div className="relative flex items-center">
        <a href={`mailto:${email}`} className="select-all py-3 font-medium hover:underline">{email}</a>
        <button type="button" onClick={copyEmail} aria-label="Copy email address"
          className="grid size-11 place-items-center rounded-full hover:bg-(--card-hover)">
          {message === 'Email copied' ? <Check size={16} /> : <Copy size={16} />}
        </button>
        <span className="absolute top-full text-xs" role="status">{message}</span>
      </div>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <a href="#top" className="flex min-h-11 items-center gap-1 hover:underline">Back to top <ArrowUp size={15} /></a>
      </div>
    </footer>
  );
}
