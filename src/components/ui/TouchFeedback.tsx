'use client';

import { useEffect } from 'react';

// Mobile browsers can defer :active until the tap ends and keep :hover after it.
// Keep press feedback separate from focus so native links and scrolling stay intact.
export function TouchFeedback() {
  useEffect(() => {
    const root = document.documentElement;
    let pressed: Element | null = null;

    // Safari can apply :focus-visible after a tap, when a dialog opens or
    // restores focus. Remember the input beyond the short press animation.
    function restoreFocusRings() {
      root.removeAttribute('data-touch-input');
    }

    function clear() {
      pressed?.removeAttribute('data-pressed');
      pressed = null;
    }
    function press(event: PointerEvent) {
      if (!event.isPrimary) return;
      const touch = event.pointerType === 'touch' || event.pointerType === 'pen';
      root.toggleAttribute('data-touch-input', touch);
      clear();
      if (!touch || !(event.target instanceof Element)) return;
      pressed = event.target.closest('a, button:enabled, summary, label, [data-pressable]');
      pressed?.setAttribute('data-pressed', '');
    }
    function release(event: PointerEvent) {
      if (event.isPrimary) clear();
    }

    const controller = new AbortController();
    const options = { capture: true, passive: true, signal: controller.signal };
    document.addEventListener('keydown', restoreFocusRings, options);
    document.addEventListener('pointerdown', press, options);
    document.addEventListener('pointerup', release, options);
    document.addEventListener('pointercancel', release, options);
    document.addEventListener('contextmenu', clear, options);
    window.addEventListener('blur', clear, { signal: controller.signal });
    return () => {
      controller.abort();
      restoreFocusRings();
      clear();
    };
  }, []);

  return null;
}
