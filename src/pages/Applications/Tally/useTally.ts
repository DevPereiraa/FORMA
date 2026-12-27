import { useState } from 'react';
import { cards as initialCards, opening, today, transactions as initial, type Transaction } from '@/mocks/tally';

export type Screen = 'home' | 'transactions' | 'cards' | 'details' | 'profile';
export const amount = (v: number) => `${v < 0 ? '−' : '+'}${Math.abs(v).toLocaleString('en-US', { style: 'currency', currency: 'USD' })}`;
export const cash = (v: number) => v.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
export const dayLabel = (iso: string) => { if (iso === today) return 'Today'; const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }); };

/** Shared state of the prototype: what happens on one screen shows on the others. */
export function useTally(initialScreen: Screen) {
  const [screen, setScreen] = useState<Screen>(initialScreen);
  const [from, setFrom] = useState<Screen>('transactions');
  const [list, setList] = useState(initial);
  const [current, setCurrent] = useState(initial[3].id);
  const [cards, setCards] = useState(initialCards.map((c) => ({ ...c, frozen: false })));
  return {
    screen, go: setScreen, back: () => setScreen(from), list, cards, balance: opening + list.reduce((s, t) => s + t.amount, 0),
    transaction: list.find((t) => t.id === current)!, open: (id: string) => { setCurrent(id); setFrom(screen); setScreen('details'); },
    add: (t: Pick<Transaction, 'name' | 'amount' | 'category'>) => setList((l) => [{ ...t, id: `t${l.length + 1}`, date: today, time: '7:30 PM', card: 'debit' }, ...l]),
    edit: (id: string, change: Partial<Transaction>) => setList((l) => l.map((t) => (t.id === id ? { ...t, ...change } : t))),
    editCard: (id: string, change: { frozen?: boolean; limit?: number }) => setCards((l) => l.map((c) => (c.id === id ? { ...c, ...change } : c))),
  };
}
export type TallyState = ReturnType<typeof useTally>;
