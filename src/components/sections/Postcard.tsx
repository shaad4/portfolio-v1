'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Image from 'next/image';
import { ArrowUpRight, ChevronDown, LoaderCircle, MailCheck, Plus, X } from 'lucide-react';
import { LinkIcon } from '@/components/ui/LinkIcon';
import { portfolioData } from '@/data/portfolioData';
import { reasons } from '@/data/contact';
import styles from './Postcard.module.css';

type State = 'checking' | 'ready' | 'email' | 'sending' | 'sent';

export function Postcard() {
  const dialog = useRef<HTMLDialogElement>(null);
  const requested = useRef(false);
  const [state, setState] = useState<State>('checking');
  const [error, setError] = useState('');
  const [length, setLength] = useState(0);
  const [hasPostscript, setHasPostscript] = useState(false);

  useEffect(() => {
    const card = dialog.current!;
    async function checkDelivery() {
      try {
        const response = await fetch('/api/contact', { signal: AbortSignal.timeout(5000) });
        if (response.ok && (await response.json()).available) {
          setState('ready');
          return;
        }
      } catch { /* Offline visitors can keep writing and use their email app. */ }
      setState('email');
    }

    function sync() {
      if (window.location.hash === '#connect') {
        if (!card.open) card.showModal();
        if (!requested.current) {
          requested.current = true;
          void checkDelivery();
        }
      } else card.close();
    }
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state !== 'ready' && state !== 'email') return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setError('');
    if (data.name.trim().length < 2 || data.message.trim().length < 5) {
      setError(data.name.trim().length < 2
        ? 'Please enter a name with at least two characters.'
        : 'Please write a message with at least five characters.');
      return;
    }
    if (state === 'email') {
      const body = [
        data.message.trim(), data.additionalMessage?.trim() && `P.S. ${data.additionalMessage.trim()}`,
        data.name.trim(), data.email,
      ].filter(Boolean).join('\n\n');
      window.location.href = `mailto:${portfolioData.email}?subject=${encodeURIComponent(data.reason)}&body=${encodeURIComponent(body)}`;
      return;
    }
    setState('sending');
    try {
      const result = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data), signal: AbortSignal.timeout(20000),
      });
      const response = await result.json();
      if (!result.ok || !response.success) {
        setError(response.error || 'Delivery could not be confirmed.');
        setState(result.status === 400 ? 'ready' : 'email');
        return;
      }
      form.reset();
      setLength(0);
      setHasPostscript(false);
      setState('sent');
    } catch {
      setError('Delivery could not be confirmed. Your draft is still here.');
      setState('email');
    }
  }

  function close() {
    if (window.location.hash === '#connect') {
      window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
    }
    if (state === 'sent') setState('ready');
  }

  return (
    <dialog ref={dialog} className={styles.card} aria-labelledby="card-title"
      onClose={close}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className={styles.paper}>
        <div className={styles.heading}>
          <button type="button" className={styles.close} aria-label="Close contact form" onClick={() => dialog.current?.close()}>
            <X size={17} aria-hidden="true" />
          </button>
          <div className={styles.stamp} aria-hidden="true">
            <Image alt="" src="/kerala.webp" width={1152} height={576} sizes="96px" />
          </div>
          <div>
            <h2 id="card-title">A note for Shaad</h2>
            <a href={`mailto:${portfolioData.email}`}>{portfolioData.email} <LinkIcon kind="email" /></a>
          </div>
        </div>
        {state === 'sent' ? (
          <div className={styles.sent} role="status">
            <MailCheck size={32} strokeWidth={1.5} aria-hidden="true" />
            <h3>Thanks for writing!</h3>
            <p>Your message is on its way to Shaad.</p>
            <button type="button" autoFocus className={styles.send} onClick={() => dialog.current?.close()}>Done</button>
          </div>
        ) : (
          <form onSubmit={submit} onChange={() => { if (error && state === 'ready') setError(''); }}>
            <fieldset disabled={state === 'sending'}>
              <label>Name
                <input name="name" autoComplete="name" placeholder="Alex Morgan" pattern=".*\S.*" minLength={2} maxLength={100} required />
              </label>
              <label>Email
                <input name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} required />
              </label>
              <label>Subject
                <select name="reason" defaultValue={reasons[1]}>
                  {reasons.map(reason => <option key={reason}>{reason}</option>)}
                </select>
                <ChevronDown size={15} aria-hidden="true" />
              </label>
              <textarea name="message" aria-label="Message" placeholder="Hi Shaad…" rows={5}
                onChange={event => setLength(event.target.value.length)} minLength={5} maxLength={2000} required />
            </fieldset>
            {error && <p className={styles.error} role="alert">{error}</p>}
            <div className={styles.actions}>
              <details>
                <summary><Plus size={15} aria-hidden="true" />{hasPostscript ? 'Your P.S.' : 'Add a P.S.'}</summary>
                <textarea name="additionalMessage" aria-label="Postscript" placeholder="One more thing…" maxLength={2000} rows={2}
                  disabled={state === 'sending'} onChange={event => setHasPostscript(Boolean(event.target.value.trim()))} />
              </details>
              <span>{length} / 2000</span>
              <button className={styles.send} type="submit" disabled={state === 'sending' || state === 'checking'}>
                {state === 'sending' && <LoaderCircle size={15} aria-hidden="true" />}
                {state === 'sending' ? 'Sending…' : state === 'email' ? 'Open email app' : 'Send note'}
                {state === 'email' && <ArrowUpRight size={15} aria-hidden="true" />}
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
