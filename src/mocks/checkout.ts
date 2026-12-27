import type { IconName } from '@/design-system/icons';

export interface Product { id: string; name: string; detail: string; price: number; icon: IconName }
export const products: Product[] = [
  { id: 'lounge', name: 'Hale lounge chair', detail: 'Oak and natural linen', price: 640, icon: 'Armchair' }, { id: 'lamp', name: 'Orme desk lamp', detail: 'Brushed brass', price: 128, icon: 'LampDesk' }, { id: 'linen', name: 'Washed linen set', detail: 'Queen, warm gray', price: 189, icon: 'BedDouble' },
];
export interface Address { id: string; name: string; street: string; city: string; zip: string; country: string }
export const addresses: Address[] = [
  { id: 'home', name: 'Clara Winters', street: '48 Alder Street, Apt 5', city: 'Portland', zip: '97205', country: 'United States' }, { id: 'studio', name: 'Clara Winters', street: '1120 Mill Road', city: 'Seattle', zip: '98101', country: 'United States' },
];
export const deliveryCountries = ['United States', 'Canada', 'Mexico'].map((c) => ({ value: c, label: c }));
export const deliveries = [
  { value: 'standard', label: 'Standard delivery', description: 'December 17 to 21, left at the door', price: 0 }, { value: 'express', label: 'Express delivery', description: 'December 16, before 6 PM', price: 29 }, { value: 'assembly', label: 'Delivery and assembly', description: 'December 19, two people, packaging removed', price: 79 },
];
export const TAX = 0.08;
export const PROMO = { code: 'OAK10', rate: 0.1 };
