import { Fragment, useMemo, type ReactNode } from 'react';
import { Icon } from '@/components-library/ui';
import { useCopy } from '@/contexts/FeedbackContext';
import { usePreferences, useT } from '@/contexts/PreferencesContext';
import { useStage } from '@/contexts/StageContext';
import { cssVarName, getToken, resolveToken, type TokenName } from '@/design-system/tokens';
import { fmt } from '@/utils/format';

export function Group({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return <section className="x-group"><h3>{title}{action}</h3>{children}</section>;
}

export function Rows({ children }: { children: ReactNode }) {
  return <dl className="x-rows">{children}</dl>;
}

export function Swatch({ color, size = 16 }: { color: string; size?: number }) {
  return <i className="x-swatch" style={{ width: size, height: size, ['--swatch' as string]: color }} />;
}

/** A labeled value. Copyable values are buttons. */
export function Row({ label, value, swatch, copy, mono = true, children }: { label: string; value?: string | number | null; swatch?: string; copy?: boolean | string; mono?: boolean; children?: ReactNode }) {
  const write = useCopy();
  const t = useT();
  if (children === undefined && (value === undefined || value === null || value === '')) return null;
  const text = String(value ?? '');
  const content = children ?? <>{swatch && <Swatch color={swatch} />}<span>{text}</span></>;
  return (
    <div className="x-row">
      <dt>{label}</dt>
      <dd data-mono={mono || undefined}>
        {copy ? <button type="button" className="x-copy" title={fmt(t.common.copyValue, { v: text })} onClick={() => write(typeof copy === 'string' ? copy : text, text)}>{content}<Icon name="Copy" size={12} /></button> : content}
      </dd>
    </div>
  );
}

/** Small visual for a token, according to its category. */
export function TokenGlyph({ name }: { name: TokenName }) {
  const { theme } = usePreferences();
  const token = getToken(name);
  const value = resolveToken(name, theme);
  if (token?.category === 'color') return <Swatch color={value} />;
  if (token?.category === 'radius') return <i className="x-glyph" style={{ borderTopLeftRadius: `min(${value}, 14px)` }} data-kind="radius" />;
  if (token?.category === 'shadow') return <i className="x-glyph" data-kind="shadow" style={{ boxShadow: value }} />;
  if (token?.category === 'spacing' || token?.category === 'size') return <i className="x-glyph" data-kind="space"><b style={{ width: `min(${value}, 100%)` }} /></i>;
  return <Icon name={token?.category === 'typography' ? 'Type' : token?.category === 'motion' ? 'Activity' : token?.category === 'border' ? 'Square' : 'Ruler'} size={14} className="x-glyph-icon" />;
}

/** A token with its value. Opens the token in the Inspector, and copies on demand. */
export function TokenRow({ name, label }: { name: TokenName; label?: string }) {
  const { theme } = usePreferences();
  const { select } = useStage();
  const write = useCopy();
  const t = useT();
  const direct = getToken(name)!.value[theme];
  const reference = getToken(direct) ? direct : null;
  return (
    <div className="x-token">
      <button type="button" className="x-token-main" onClick={() => select({ kind: 'token', name })}>
        <TokenGlyph name={name} />
        <span className="x-token-text">
          {label && <small>{label}</small>}
          <span>{name}</span>
          <small>{reference && <>→ {reference} · </>}{resolveToken(name, theme)}</small>
        </span>
      </button>
      <button type="button" className="x-icon-button" aria-label={fmt(t.common.copyValue, { v: name })} title={fmt(t.common.copyValue, { v: name })} onClick={() => write(`var(${cssVarName(name)})`, name)}><Icon name="Copy" size={13} /></button>
    </div>
  );
}

const patterns = {
  tsx: /(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`)|(<\/?[A-Za-z][\w.]*|\/?>)|\b(import|from|export|const|let|return|function|interface|type|extends|if|else|new|true|false|null|undefined|typeof|default)\b/g,
  css: /(\/\*[\s\S]*?\*\/)|('[^']*')|(var\(--[\w-]+\))|(--[\w-]+)/g,
};
const classes = ['comment', 'string', 'tag', 'keyword'];

export function CodeBlock({ code, language, title }: { code: string; language: 'tsx' | 'css'; title?: string }) {
  const write = useCopy();
  const t = useT();
  const parts = useMemo(() => {
    const out: ReactNode[] = [];
    let at = 0;
    for (const m of code.matchAll(patterns[language])) {
      out.push(code.slice(at, m.index));
      const kind = m.slice(1).findIndex(Boolean);
      out.push(<span key={m.index} data-c={classes[kind]}>{m[0]}</span>);
      at = m.index + m[0].length;
    }
    out.push(code.slice(at));
    return out.map((p, i) => <Fragment key={i}>{p}</Fragment>);
  }, [code, language]);
  return (
    <div className="x-code">
      <header><span>{title ?? language.toUpperCase()}</span><button type="button" className="x-text-button" onClick={() => write(code, title ?? t.component.code)}><Icon name="Copy" size={13} />{t.common.copy}</button></header>
      <pre tabIndex={0}><code>{parts}</code></pre>
    </div>
  );
}

export function Bullets({ items, kind }: { items: string[]; kind?: 'yes' | 'no' }) {
  return <ul className="x-bullets" data-kind={kind}>{items.map((i) => <li key={i}><Icon name={kind === 'yes' ? 'Check' : kind === 'no' ? 'X' : 'Minus'} size={14} />{i}</li>)}</ul>;
}
