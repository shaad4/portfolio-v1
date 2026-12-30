'use client';

import { useEffect } from 'react';

// Mobile browsers can defer :active until the tap ends and keep :hover after it.
// Track just the current press. Native scrolling, link activation and focus stay intact.
export function TouchFeedback() {
  useEffect(() => {
    let pressed: Element | null = null;
    function clear() {
      pressed?.removeAttribute('data-pressed');
      pressed = null;
    }
    function press(event: PointerEvent) {
      if (!event.isPrimary || event.pointerType === 'mouse' || !(event.target instanceof Element)) return;
      clear();
      pressed = event.target.closest('a, button:enabled, summary, label, [data-pressable]');
      pressed?.setAttribute('data-pressed', '');
    }
    function release(event: PointerEvent) {
      if (event.isPrimary) clear();
    }

    const controller = new AbortController();
    const options = { capture: true, passive: true, signal: controller.signal };
    document.addEventListener('pointerdown', press, options);
    document.addEventListener('pointerup', release, options);
    document.addEventListener('pointercancel', release, options);
    document.addEventListener('contextmenu', clear, options);
    window.addEventListener('blur', clear, { signal: controller.signal });
    return () => {
      controller.abort();
      clear();
    };
  }, []);

  return null;
}
