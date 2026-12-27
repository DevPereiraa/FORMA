import { Link } from 'react-router-dom';
import { Button, Checkbox, Input } from '@/components-library/ui';
import { useT } from '@/contexts/PreferencesContext';

const targets: Record<string, string> = { foundations: '/foundations/colors', tokens: '/docs/naming', components: '/components', patterns: '/patterns/authentication', templates: '/templates', products: '/applications/analytics' };

/** The six layers, each drawn with a real piece of the layer before it. */
export function Architecture() {
  const { layers } = useT().overview;
  const art: Record<string, React.ReactNode> = {
    foundations: <div className="a-found"><i /><i /><i /><b>Aa</b></div>,
    tokens: <div className="a-tokens"><code>color.primary</code><code>spacing.24</code><code>radius.large</code></div>,
    components: <Button size="large">Continue</Button>,
    patterns: <div className="a-pattern"><Input label="Email" placeholder="you@company.com" /><Checkbox label="Remember me" /><Button fullWidth>Sign in</Button></div>,
    templates: <div className="a-frame"><i /><span><b /><b /><b /><em /></span></div>,
    products: <div className="a-frame" data-filled><i /><span><b /><b /><b /><em /></span></div>,
  };
  return (
    <ol className="a-layers">
      {Object.entries(layers).map(([id, [name, text]]) => (
        <li key={id}><Link to={targets[id]}><span className="a-art" aria-hidden="true" inert lang="en">{art[id]}</span><strong>{name}</strong><small>{text}</small></Link></li>
      ))}
    </ol>
  );
}
