'use client';

import { useState } from 'react';
import { Asterisk, Check, Clock3, MapPin, Plus, Undo2 } from 'lucide-react';
import styles from './MetupsPreview.module.css';

export function MetupsPreview() {
  const [going, setGoing] = useState(false);
  const ActionIcon = going ? Undo2 : Plus;

  return (
    <div className={styles.preview} role="group" aria-label="MetUps RSVP demo">
      <div className={styles.tickets} role="img"
        aria-label="Sample ticket for Design & Code in Kochi on October 24 at 5:30 PM">
        {['Meetup', 'MetUps'].map(brand => (
          <div className={styles.ticket} key={brand}>
            <div className={styles.paper}>
              <div className={styles.event}>
                <div className={styles.brand}><Asterisk strokeWidth={3.5} />{brand}</div>
                <span className={styles.calendar}><span>OCT</span>24</span>
                <strong>Design &amp; Code</strong>
                <div className={styles.info}>
                  <MapPin /> Kochi, IN
                  <Clock3 /> 5:30 PM
                </div>
              </div>
              <div className={styles.stub}>
                <span>ADMIT ONE</span>
                {going && brand === 'MetUps' ? (
                  <div className={styles.stamp}><Check strokeWidth={3} />GOING</div>
                ) : <div className={styles.barcode} />}
                <span>MU–024</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className={styles.panel}>
        <div role="status" aria-atomic="true">
          <span>RSVP demo</span>
          <strong>{going ? '24 going, including you' : '23 going'}</strong>
        </div>
        <button type="button" onClick={() => setGoing(!going)}>
          <ActionIcon size={16} aria-hidden="true" />
          {going ? 'Undo RSVP' : 'RSVP'}
        </button>
      </div>
    </div>
  );
}
