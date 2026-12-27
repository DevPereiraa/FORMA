import type { ReactNode } from 'react';
import type { ApplicationId } from '@/design-system/patterns';
import { componentsIn } from '@/design-system/specifications/usage';
import type { ComponentId } from '@/design-system/variants';
import { Checkout } from './Checkout';
import type { StepId } from './Checkout/useCheckout';
import { Meridian, type MeridianTab } from './Meridian';
import { Tally } from './Tally';
import type { Screen } from './Tally/useTally';

export interface AppScreen { id: string; title: string; content: ReactNode; components: ComponentId[] }
const used = (...files: string[]) => [...new Set(files.flatMap((f) => componentsIn(`/src/pages/Applications/${f}.tsx`)))];

const meridian = (id: MeridianTab, title: string): AppScreen => ({ id, title, content: <div className="l-screen"><Meridian initialTab={id} /></div>, components: used('Meridian/index', 'Meridian/Filters', 'Meridian/Views') });
const checkout = (id: StepId, title: string, file: string): AppScreen => ({ id, title, content: <div className="l-screen"><Checkout initialStep={id} /></div>, components: id === 'confirmation' ? used(file, 'Checkout/index') : used(file, 'Checkout/Summary', 'Checkout/index') });
const tally = (id: Screen, title: string, file: string): AppScreen => ({ id, title, content: <Tally initialScreen={id} />, components: used(`Tally/${file}`, ...(id === 'home' || id === 'transactions' ? ['Tally/TransactionList'] : []), 'Tally/index') });

/** Each board is a live instance of the product, opened on a different screen. */
export const applicationScreens: Record<ApplicationId, AppScreen[]> = {
  analytics: [meridian('overview', 'Overview'), meridian('acquisition', 'Acquisition'), meridian('retention', 'Retention')],
  checkout: [checkout('cart', '1. Cart', 'Checkout/CartStep'), checkout('shipping', '2. Shipping', 'Checkout/ShippingStep'), checkout('payment', '3. Payment', 'Checkout/PaymentStep'), checkout('review', '4. Review', 'Checkout/ReviewStep'), checkout('confirmation', '5. Confirmation', 'Checkout/ConfirmationStep')],
  finance: [tally('home', 'Home', 'HomeScreen'), tally('transactions', 'Transactions', 'TransactionsScreen'), tally('cards', 'Cards', 'CardsScreen'), tally('details', 'Transaction Details', 'DetailsScreen'), tally('profile', 'Profile', 'ProfileScreen')],
};
