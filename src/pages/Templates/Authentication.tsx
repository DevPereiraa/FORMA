import { Text } from '@/components-library/ui';
import { LoginPattern } from '../Patterns/Login';

export function AuthenticationTemplate() {
  return (
    <div className="l-auth">
      <div className="l-auth-form"><div><LoginPattern /></div></div>
      <div className="l-auth-brand">
        <Text variant="heading.small" tone="onPrimary" as="span">Northwind</Text>
        <div className="l-auth-shapes" aria-hidden="true">{Array.from({ length: 16 }, (_, i) => <i key={i} />)}</div>
        <Text variant="heading.xlarge" tone="onPrimary" as="p" style={{ maxWidth: 420 }}>Plan, review and ship in one shared workspace.</Text>
      </div>
    </div>
  );
}
