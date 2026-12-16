import type { Metadata } from 'next';
import { SignsChecklist } from './SignsChecklist';
import styles from './signs.module.css';

export const metadata: Metadata = {
  title: 'Signs Checklist | Stash Labs',
  description:
    'Ten signs admin is eating your week. Tick the ones that are true, put a rough yearly cost on the biggest, then book a free Hours Check.',
  alternates: { canonical: '/signs' },
};

export default function SignsPage() {
  return (
    <div className={styles.root}>
      <SignsChecklist />
    </div>
  );
}
