'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'framer-motion';
import { X, ArrowLeft } from 'lucide-react';
import { ContactFormData } from './types';
import {
  StepName,
  StepReason,
  StepEmail,
  StepMessage,
  StepReview,
  StepSuccess
} from './Steps';

const initialData: ContactFormData = {
  name: '',
  reason: '',
  email: '',
  message: '',
  additionalMessage: '',
};

export function ContactFlow() {
  const shouldReduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<ContactFormData>(initialData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const isNavigatingRef = useRef(false);
  const submittingRef = useRef(false);

  // Check URL hash for #connect
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === '#connect' && !dialogRef.current) {
        triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      }
      if (window.location.hash !== '#connect') isNavigatingRef.current = false;
      setIsOpen(window.location.hash === '#connect');
    };
    checkHash(); // Check on mount
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  const closeFlow = useCallback(() => {
    isNavigatingRef.current = false;
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    setIsOpen(false);
    // State is preserved in memory for this session
  }, []);

  // Keep keyboard focus inside the dialog and let Escape dismiss it.
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeFlow();
      }
      if (e.key !== 'Tab') return;

      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex="0"]',
      )).filter((element) => element.getClientRects().length > 0);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) {
        e.preventDefault();
        dialog.focus();
      } else if (e.shiftKey && (document.activeElement === first || !focusable.includes(document.activeElement as HTMLElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !focusable.includes(document.activeElement as HTMLElement))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeFlow]);

  // Handle body scroll lock (safe for 100dvh mobile keyboards)
  useEffect(() => {
    if (!isOpen) return;
    const body = document.body;
    const scrollX = window.scrollX;
    const scrollY = window.scrollY;
    const previousStyles = {
      overflow: body.style.overflow,
      position: body.style.position,
      width: body.style.width,
      top: body.style.top,
      left: body.style.left,
    };
    const dialog = dialogRef.current;
    const siblings = Array.from(dialog?.parentElement?.children ?? [])
      .filter((element): element is HTMLElement => element instanceof HTMLElement && element !== dialog && !['SCRIPT', 'STYLE', 'LINK'].includes(element.tagName))
      .map((element) => ({ element, wasInert: element.inert }));
    siblings.forEach(({ element }) => { element.inert = true; });

    body.style.overflow = 'hidden';
    body.style.position = 'fixed';
    body.style.width = '100%';
    body.style.top = `-${scrollY}px`;
    body.style.left = `-${scrollX}px`;
    if (!dialog?.contains(document.activeElement)) dialog?.focus({ preventScroll: true });

    return () => {
      Object.assign(body.style, previousStyles);
      siblings.forEach(({ element, wasInert }) => { element.inert = wasInert; });
      window.scrollTo({ left: scrollX, top: scrollY, behavior: 'instant' });
      if (triggerRef.current?.isConnected) triggerRef.current.focus({ preventScroll: true });
    };
  }, [isOpen]);

  const updateData = (data: Partial<ContactFormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const playSound = useCallback((type: 'next' | 'prev' | 'success' = 'next') => {
    if (shouldReduceMotion) return;
    try {
      const AudioContextClass = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      osc.onended = () => { void ctx.close(); };

      const t = ctx.currentTime;

      if (type === 'next' || type === 'prev') {
        osc.type = 'sine';
        const startFreq = type === 'next' ? 600 : 400;
        const endFreq = type === 'next' ? 300 : 200;
        osc.frequency.setValueAtTime(startFreq, t);
        osc.frequency.exponentialRampToValueAtTime(endFreq, t + 0.1);

        gainNode.gain.setValueAtTime(0, t);
        gainNode.gain.linearRampToValueAtTime(0.15, t + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.001, t + 0.1);

        osc.start(t);
        osc.stop(t + 0.1);
      } else if (type === 'success') {
        // Simple pleasant two-note chime
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(440, t); // A4
        osc.frequency.setValueAtTime(554.37, t + 0.15); // C#5
        
        gainNode.gain.setValueAtTime(0, t);
        gainNode.gain.linearRampToValueAtTime(0.2, t + 0.05);
        gainNode.gain.linearRampToValueAtTime(0, t + 0.14); // Cut first note
        gainNode.gain.linearRampToValueAtTime(0.2, t + 0.15); // Start second
        gainNode.gain.exponentialRampToValueAtTime(0.001, t + 0.5);

        osc.start(t);
        osc.stop(t + 0.5);
      }
    } catch {
      // Ignore if browser blocks audio before interaction
    }
  }, [shouldReduceMotion]);

  const nextStep = () => {
    if (submittingRef.current || isNavigatingRef.current) return;
    isNavigatingRef.current = true;
    playSound('next');
    setStep((s) => Math.min(s + 1, 5));
  };
  
  const prevStep = () => {
    if (submittingRef.current || isNavigatingRef.current) return;
    isNavigatingRef.current = true;
    setSubmitError(null);
    playSound('prev');
    setStep((s) => Math.max(s - 1, 1));
  };

  const submitForm = async () => {
    if (submittingRef.current || step !== 5) return;
    submittingRef.current = true;
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
        signal: AbortSignal.timeout(20_000),
      });

      const resData: unknown = await res.json();

      if (!res.ok || typeof resData !== 'object' || resData === null || !('success' in resData) || resData.success !== true) {
        throw new Error('Message was not accepted.');
      }
      
      playSound('success');
      setStep(6); // Jump to success
    } catch {
      setSubmitError("Your message could not be sent. Please try again, or close this form and use the email link.");
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <MotionConfig reducedMotion="user">
    <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="contact-dialog-title" tabIndex={-1} className="fixed inset-0 z-[99999] flex flex-col bg-white/95 dark:bg-[#191919]/95 backdrop-blur-3xl text-[#37352f] dark:text-white" style={{ height: '100dvh' }}>
      <h1 id="contact-dialog-title" className="sr-only">Get in touch with Shaad</h1>
      <p className="sr-only" role="status">{step < 6 ? `Step ${step} of 5` : 'Message sent'}</p>
      {/* Animated Progress Bar */}
      {step < 6 && (
        <motion.div 
          className="absolute top-0 left-0 h-[2px] bg-[#37352f] dark:bg-white z-50"
          initial={shouldReduceMotion ? false : { width: 0 }}
          animate={{ width: `${(Math.min(step, 4) / 4) * 100}%` }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: "easeInOut" }}
        />
      )}

      {/* Header / Nav */}
      <div className="flex items-center justify-between p-6 sm:p-10 shrink-0">
        <div className="flex items-center gap-1 sm:gap-2">
          <button 
            onClick={closeFlow}
            className="p-2 -ml-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors focus:outline-none focus:ring-2 focus:ring-neutral-400"
            aria-label="Close contact flow"
          >
            <X className="w-6 h-6" />
          </button>
          {step > 1 && step < 6 && (
            <button 
              onClick={prevStep}
              disabled={isSubmitting}
              className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors focus:outline-none focus:ring-2 focus:ring-neutral-400 disabled:opacity-50"
              aria-label="Previous step"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto px-6 sm:px-12 pb-20 pt-10 sm:pt-20">
        <div className="flex justify-center max-w-4xl mx-auto w-full h-full">
          <AnimatePresence mode="wait" onExitComplete={() => { isNavigatingRef.current = false; }}>
            {step === 1 && (
              <StepName key="step1" data={formData} updateData={updateData} nextStep={nextStep} />
            )}
            {step === 2 && (
              <StepReason key="step2" data={formData} updateData={updateData} nextStep={nextStep} />
            )}
            {step === 3 && (
              <StepEmail key="step3" data={formData} updateData={updateData} nextStep={nextStep} />
            )}
            {step === 4 && (
              <StepMessage key="step4" data={formData} updateData={updateData} nextStep={nextStep} />
            )}
            {step === 5 && (
              <StepReview 
                key="step5" 
                data={formData} 
                prevStep={prevStep} 
                submitForm={submitForm} 
                isSubmitting={isSubmitting} 
                error={submitError} 
              />
            )}
            {step === 6 && (
              <StepSuccess key="step6" data={formData} closeFlow={closeFlow} />
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
    </MotionConfig>
  );
}
