import { forma } from '@/design-system/variants';

export interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  variant?: 'subtle' | 'default' | 'strong';
  label?: string;
}

export function Divider({ orientation = 'horizontal', variant = 'subtle', label }: DividerProps) {
  return <div {...forma('divider', { orientation, variant, label })} className="f-divider" role="separator" aria-orientation={orientation} data-orientation={orientation}>{label && <span>{label}</span>}</div>;
}
