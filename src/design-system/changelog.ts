import type { ChangeKind } from '@/locales/en/changelog';

/** Order of `kinds` matches the translated items of each release. */
export const releases: { version: string; date: string; kinds: ChangeKind[] }[] = [
  { version: '1.4.0', date: '2026-12-08', kinds: ['added', 'added', 'updated', 'fixed'] },
  { version: '1.3.0', date: '2026-10-21', kinds: ['added', 'added', 'updated', 'deprecated'] },
  { version: '1.2.0', date: '2026-09-02', kinds: ['added', 'added', 'updated', 'fixed'] },
  { version: '1.1.0', date: '2026-07-15', kinds: ['added', 'updated', 'updated', 'fixed'] },
  { version: '1.0.0', date: '2026-05-12', kinds: ['added', 'added', 'added'] },
];
export const currentRelease = releases[0];
