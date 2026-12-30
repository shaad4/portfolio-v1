import { Check, RotateCcw, Trophy, X } from 'lucide-react';
import type { CSSProperties } from 'react';
import { rounds, type Result } from './penalty';
import styles from './Scorecard.module.css';

type Props = {
  shots: Result[];
  result: Result | null;
  charging: boolean;
  onReplay: () => void;
};

function PerfectGame() {
  return (
    <div className={styles.celebration} aria-hidden="true">
      {Array.from({ length: 28 }, (_, i) => {
        const side = i % 2 ? -1 : 1;
        const index = Math.floor(i / 2);
        return (
          <i key={i} style={{
            '--dx': side * (12 + index * 4.6) + 'cqw',
            '--dy': -(42 + (i * 17) % 45) + 'cqh',
            '--turn': side * (380 + (i * 37) % 400) + 'deg',
            animationDelay: 120 + (i * 53) % 180 + 'ms',
          } as CSSProperties} />
        );
      })}
      <div className={styles.prize}>
        <Trophy size={20} aria-hidden="true" /> Perfect five!
      </div>
    </div>
  );
}

export function Scorecard({ shots, result, charging, onReplay }: Props) {
  const goals = shots.filter(shot => shot.goal).length;
  const finished = shots.length === rounds;
  const perfect = goals === rounds;
  const last = shots.at(-1);

  return (
    <>
      {perfect && <PerfectGame />}
      <div className={styles.board}>
        <div className={styles.tally} aria-hidden="true">
          <strong>{goals}<span> / {rounds}</span></strong>
          Goals
        </div>
        <ol className={styles.shots} aria-label="Penalty results">
          {Array.from({ length: rounds }, (_, index) => {
            const shot = shots[index];
            return (
              <li key={index} data-goal={shot?.goal} aria-current={!finished && index === shots.length ? 'step' : undefined}>
                <span className="sr-only">Shot {index + 1}, {shot ? (shot.goal ? 'goal' : 'saved') : 'pending'}</span>
                {shot ? (shot.goal ? <Check /> : <X />) : <span aria-hidden="true">{index + 1}</span>}
              </li>
            );
          })}
        </ol>
        {finished ? (
          <button type="button" className={styles.again} onClick={onReplay}>
            <RotateCcw size={14} /> Play again
          </button>
        ) : (
          <div className={styles.instructions}>
            {charging ? <>Release <span>to shoot</span></> : result ? (
              <>Shot {shots.length} <span>of {rounds}</span></>
            ) : <>Tap to shoot <span>Hold for power</span></>}
          </div>
        )}
        <div className="sr-only" role="status" aria-atomic="true">
          {last && `${last.goal ? 'Goal!' : 'Saved!'} ${last.speed} kilometres per hour. `}
          {perfect && 'Perfect five! '}
          {goals} goals. {shots.length} of {rounds} taken.
          {!last && ' Use the arrow keys to aim. Press Enter or hold Space for power.'}
        </div>
      </div>
    </>
  );
}
