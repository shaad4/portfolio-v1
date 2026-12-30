'use client';

import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';
import styles from './CopyEmail.module.css';

export function CopyEmail() {
  const [status, setStatus] = useState('');
  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(''), 2200);
    return () => clearTimeout(timer);
  }, [status]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(portfolioData.email);
      setStatus('Copied!');
    } catch {
      setStatus('Select the address to copy');
    }
  }

  return (
    <button type="button" className={styles.copy} onClick={copyEmail} aria-label="Copy email address">
      {status === 'Copied!' ? <Check size={15} /> : <Copy size={15} />}
      <span role="status">{status}</span>
    </button>
  );
}
