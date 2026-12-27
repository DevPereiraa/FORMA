import type { IconName } from '@/design-system/icons';

export const categories: Record<string, IconName> = { Groceries: 'ShoppingBasket', Transport: 'TramFront', Restaurants: 'Utensils', Home: 'House', Health: 'HeartPulse', Travel: 'Plane', Income: 'Banknote', Transfer: 'ArrowLeftRight' };
export interface Transaction { id: string; name: string; category: string; amount: number; date: string; time: string; card: string; note?: string }
export const today = '2026-12-14';
export const transactions: Transaction[] = ([
  ['Corner Market', 'Groceries', -42.18, '2026-12-14', '6:42 PM', 'debit'], ['City Metro', 'Transport', -2.75, '2026-12-14', '8:12 AM', 'debit'], ['Northwind salary', 'Income', 3850, '2026-12-13', '9:00 AM', 'debit'], ['Basil & Rye', 'Restaurants', -36.4, '2026-12-13', '8:21 PM', 'credit'],
  ['Green Pharmacy', 'Health', -18.9, '2026-12-12', '12:05 PM', 'debit'], ['Skyline Air', 'Travel', -284, '2026-12-11', '3:30 PM', 'credit'], ['Power & Water', 'Home', -96.32, '2026-12-10', '7:00 AM', 'debit'], ['Leo Martins', 'Transfer', 60, '2026-12-10', '1:14 PM', 'debit'],
  ['Corner Market', 'Groceries', -58.07, '2026-12-08', '7:10 PM', 'debit'], ['Night Owl Taxi', 'Transport', -21.5, '2026-12-07', '11:48 PM', 'credit'], ['Studio rent', 'Home', -1240, '2026-12-05', '8:00 AM', 'debit'], ['Little Harbor Cafe', 'Restaurants', -12.6, '2026-12-05', '9:32 AM', 'credit'],
] as [string, string, number, string, string, string][]).map(([name, category, amount, date, time, card], i) => ({ id: `t${i + 1}`, name, category, amount, date, time, card }));
export const cards = [{ id: 'debit', name: 'Everyday', kind: 'Debit', last4: '3018', expiry: '04/29', limit: 1500 }, { id: 'credit', name: 'Travel', kind: 'Credit', last4: '7742', expiry: '11/28', limit: 4000 }];
export const contacts = ['Leo Martins', 'Aiko Tanaka', 'Priya Nair', 'Jonas Weber'];
export const weekly = [['Mon', 58], ['Tue', 0], ['Wed', 96], ['Thu', 284], ['Fri', 19], ['Sat', 36], ['Sun', 45]].map(([day, spent]) => ({ day: String(day), spent: Number(spent) }));
/** Balance before the listed transactions. */
export const opening = 2614.4;
