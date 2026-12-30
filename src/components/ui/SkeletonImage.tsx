'use client';

import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';

// Keep the native image visible during SSR. Its background fills the exact
// reserved space until decoding finishes, even on a cache hit.
export function SkeletonImage({ src, alt, className = '', ...props }: Omit<ImageProps, 'onLoad' | 'onError'>) {
  const [loaded, setLoaded] = useState<ImageProps['src']>();
  const settle = () => setLoaded(src);
  return (
    <Image {...props} src={src} alt={alt}
      className={loaded === src ? className : `skeleton ${className}`}
      onLoad={settle} onError={settle} />
  );
}
