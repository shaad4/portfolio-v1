'use client';

import { useState } from 'react';
import {
  CalendarDays, Check, CircleCheck, ClipboardList, House, MessageSquare,
  Palette, Settings, Smartphone, Undo2, Users, Zap,
} from 'lucide-react';
import styles from './GrovenDashboard.module.css';

const navigation = [
  { label: 'Overview', icon: House },
  { label: 'Clients', icon: Users },
  { label: 'Requests', icon: ClipboardList },
  { label: 'Approvals', icon: CircleCheck },
  { label: 'Messages', icon: MessageSquare },
  { label: 'Settings', icon: Settings },
];

const requests = [
  { title: 'Website redesign', client: 'Acme Studio', status: 'In progress', icon: Palette },
  { title: 'Mobile app design', client: 'Nova Agency', status: 'In review', icon: Smartphone },
  { title: 'Content strategy', client: 'PixelCraft', status: 'Completed', icon: Zap },
];

export function GrovenDashboard() {
  const [approved, setApproved] = useState(false);
  const stats = [
    { label: 'Clients', value: 24, trend: 'M1 17Q8 9 14 11T26 9T38 7T49 2' },
    { label: 'In review', value: approved ? 0 : 1, trend: 'M1 4Q7 1 13 9T25 11T37 14T49 17' },
    { label: 'Approved', value: approved ? 12 : 11, trend: 'M1 17Q6 18 12 12T25 11T38 8T49 3' },
  ];

  return (
    <div className={styles.window} role="group" aria-label="Groven client workspace demo with sample data">
      <div className={styles.bar}>
        <i /> Sample data
      </div>
      <div className={styles.workspace}>
        <div className={styles.sidebar} aria-hidden="true">
          <div className={styles.brand}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <circle cx="11" cy="9" r="5" />
              <path d="M11 4h8M6 17q5 7 10 0" />
            </svg>
            <span>Groven<small>Workspace</small></span>
          </div>
          {navigation.map(({ label, icon: Icon }) => (
            <div key={label}><Icon /><span>{label}</span></div>
          ))}
        </div>
        <div className={styles.body}>
          <div className={styles.heading}>
            Active requests
            <span><CalendarDays /> This week</span>
          </div>
          <div className={styles.requests}>
            {requests.map(({ title, client, status, icon: Icon }) => {
              const canReview = status === 'In review';
              return (
                <div key={title}>
                  <Icon />
                  <span>
                    {title}
                    <small>{client}{canReview && (approved ? ' · Approved' : ' · In review')}</small>
                  </span>
                  {canReview ? (
                    <button
                      type="button"
                      aria-label={approved ? 'Undo approval of mobile app design' : 'Approve mobile app design'}
                      onClick={() => setApproved(!approved)}
                      className={approved ? styles.undo : undefined}
                    >
                      {approved ? <><Undo2 /> Undo</> : <><Check /> Approve</>}
                    </button>
                  ) : <span className={styles.status}>{status}</span>}
                </div>
              );
            })}
          </div>
          <div className={styles.stats} aria-live="polite" aria-atomic="true">
            {stats.map(({ label, value, trend }) => (
              <div key={label}>
                <small>{label}</small>
                <span key={value}>{value}</span>
                <svg viewBox="0 0 50 20" fill="none" aria-hidden="true">
                  <path d={trend} stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
