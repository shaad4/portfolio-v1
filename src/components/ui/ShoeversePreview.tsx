'use client';

import Image from 'next/image';
import { Check, ShoppingBag } from 'lucide-react';
import { useId, useState } from 'react';
import styles from './ShoeversePreview.module.css';

export function ShoeversePreview() {
  const group = useId();
  const [size, setSize] = useState(8);
  const [bag, setBag] = useState<number | null>(null);
  const inBag = size === bag;

  return (
    <div className={styles.shop} role="group" aria-label="Shoeverse shop demo">
      <div className={styles.bar}>
        <span className={styles.logo}>Shoeverse</span>
        <span className={styles.bag} role="status">
          <ShoppingBag size={16} aria-hidden /> {bag ? `In bag · UK ${bag}` : 'Empty bag'}
        </span>
      </div>
      <div className={styles.display}>
        <Image className={styles.shoe} src="/projects/stride.webp" width={1100} height={733}
          sizes="(max-width: 32rem) 72vw, 350px" alt="Silver mesh runner with a sculpted white sole" />
        <div className={styles.panel}>
          <strong>Stride 01</strong>
          <span className={styles.color}>Chrome / Black</span>
          <fieldset>
            <legend>UK size</legend>
            <div className={styles.sizes}>
              {[6, 7, 8, 9, 10].map(value => (
                <label key={value}>
                  <input className="sr-only" type="radio" name={group} value={value}
                    checked={size === value} onChange={() => setSize(value)} />
                  <span>{value}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <button type="button" onClick={() => setBag(inBag ? null : size)}>
            {inBag ? <><Check size={17} aria-hidden /> Remove from bag</> :
              bag ? `Switch to UK ${size}` : 'Add to bag'}
          </button>
        </div>
      </div>
    </div>
  );
}
