'use client';

import { SkeletonImage } from '@/components/ui/SkeletonImage';
import { Check, ShoppingBag } from 'lucide-react';
import { useId, useState } from 'react';
import styles from './ShoeversePreview.module.css';

const colors = ['Ember', 'Cobalt', 'Spruce'] as const;
type Color = typeof colors[number];
type Pair = { size: number; color: Color };

export function ShoeversePreview() {
  const group = useId();
  const [size, setSize] = useState(8);
  const [color, setColor] = useState<Color>('Ember');
  const [bag, setBag] = useState<Pair | null>(null);
  const inBag = size === bag?.size && color === bag.color;

  return (
    <div className={styles.shop} role="group" aria-label="Shoeverse shop demo" data-color={color}>
      <div className={styles.bar}>
        <span className={styles.logo}>Shoeverse</span>
        <span className={styles.bag} role="status">
          <ShoppingBag size={16} aria-hidden />
          {bag ? `In bag · UK ${bag.size} · ${bag.color}` : 'Empty bag'}
        </span>
      </div>
      <div className={styles.display}>
        <div className={styles.stage}>
          <span aria-hidden="true">01</span>
          <SkeletonImage className={styles.shoe} src="/projects/stride-studio.webp" width={1140} height={760}
            sizes="(max-width: 32rem) 76vw, 340px" alt={`${color} and silver mesh runner with a sculpted white sole`} />
        </div>
        <div className={styles.panel}>
          <div className={styles.product}>
            <div>
              <strong>Stride 01</strong>
              <span className={styles.color}>{color} / Silver</span>
            </div>
            <fieldset>
              <legend className="sr-only">Color</legend>
              <div className={styles.swatches}>
                {colors.map(value => (
                  <label key={value} data-color={value} title={value}>
                    <input className="sr-only" type="radio" name={group + '-color'} value={value} aria-label={value}
                      checked={color === value} onChange={() => setColor(value)} />
                    <span />
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
          <fieldset>
            <legend>UK size</legend>
            <div className={styles.sizes}>
              {[6, 7, 8, 9, 10].map(value => (
                <label key={value}>
                  <input className="sr-only" type="radio" name={group + '-size'} value={value}
                    checked={size === value} onChange={() => setSize(value)} />
                  <span>{value}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <button type="button" onClick={() => setBag(inBag ? null : { size, color })}>
            {inBag ? <><Check size={17} aria-hidden /> Remove from bag</> :
              !bag ? 'Add to bag' : color !== bag.color ? 'Update bag' : `Switch to UK ${size}`}
          </button>
        </div>
      </div>
    </div>
  );
}
