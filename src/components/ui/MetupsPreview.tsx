import { Asterisk, Clock3, MapPin } from 'lucide-react';
import styles from './MetupsPreview.module.css';

export function MetupsPreview() {
  return (
    <div className={styles.preview} role="img"
      aria-label="Illustration of two MetUps tickets for a sample Design & Code meetup in Kochi">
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
              <div className={styles.barcode} />
              <span>MU–024</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
