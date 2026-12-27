import { useEffect, useRef } from 'react';
import { TabBar, useToasts } from '@/components-library/ui';
import { CardsScreen } from './CardsScreen';
import { DetailsScreen } from './DetailsScreen';
import { HomeScreen } from './HomeScreen';
import { ProfileScreen } from './ProfileScreen';
import { TransactionsScreen } from './TransactionsScreen';
import { useTally, type Screen } from './useTally';

export function Tally({ initialScreen = 'home' }: { initialScreen?: Screen }) {
  const state = useTally(initialScreen);
  const { push, region } = useToasts(3200);
  const scroller = useRef<HTMLDivElement>(null);
  const { screen } = state;
  useEffect(() => { scroller.current?.scrollTo(0, 0); }, [screen]);
  return (
    <div className="y-app">
      <div ref={scroller} className="y-screen">
        {screen === 'home' ? <HomeScreen state={state} notify={push} /> : screen === 'transactions' ? <TransactionsScreen state={state} /> : screen === 'cards' ? <CardsScreen state={state} /> : screen === 'details' ? <DetailsScreen state={state} notify={push} /> : <ProfileScreen state={state} />}
      </div>
      <TabBar label="Main" value={screen === 'details' ? 'transactions' : screen} onChange={(v) => state.go(v as Screen)} items={[{ value: 'home', label: 'Home', icon: 'House' }, { value: 'transactions', label: 'Activity', icon: 'ArrowLeftRight' }, { value: 'cards', label: 'Cards', icon: 'CreditCard' }, { value: 'profile', label: 'Profile', icon: 'CircleUser' }]} />
      <div className="y-toasts">{region}</div>
    </div>
  );
}
