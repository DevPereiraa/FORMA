import { useState, type CSSProperties } from 'react';
import { Accordion, Button, Icon, Switch, Tabs } from '@/components-library/ui';
import { Section } from '@/components/layout/PageParts';
import { useT } from '@/contexts/PreferencesContext';
import { cssVar, durations, easings } from '@/design-system/tokens';
import { FoundationPage } from './FoundationPage';

/** Replays a CSS animation by remounting its subject. */
function usePlays() {
  const [plays, setPlays] = useState<Record<string, number>>({});
  return { plays, play: (...ids: string[]) => setPlays((p) => ({ ...p, ...Object.fromEntries(ids.map((id) => [id, (p[id] ?? 0) + 1])) })) };
}

export function Motion() {
  const t = useT();
  const m = t.foundations.motion;
  const { plays, play } = usePlays();
  const d = Object.keys(durations) as (keyof typeof durations)[], e = Object.keys(easings) as (keyof typeof easings)[];
  const transitions = Object.keys(m.transitionNames) as (keyof typeof m.transitionNames)[];
  const track = (id: string, duration: string, easing: string) => <span className="t-track" data-demo><i key={plays[id] ?? 0} data-run={plays[id] ? '' : undefined} style={{ animationDuration: duration, animationTimingFunction: easing } as CSSProperties} /></span>;
  const row = (id: string, name: string, value: string, use: string, duration: string, easing: string) => (
    <div key={id} className="t-motion-row"><button type="button" className="t-play" aria-label={`${m.play} ${name}`} onClick={() => play(id)}><Icon name="Play" size={13} /></button><button type="button" className="t-motion-name" data-token={name}><code>{name}</code><small>{value}</small></button>{track(id, duration, easing)}<span>{use}</span></div>
  );
  const all = (ids: string[]) => <button type="button" className="x-button t-play-all" onClick={() => play(...ids)}><Icon name="Play" size={13} />{m.replay}</button>;
  return (
    <FoundationPage id="motion" intro={m.intro} usage={[{ title: m.principles, items: m.principleItems.map(([a, b]) => `${a}. ${b}`) }]} boards={[
      { id: 'durations', title: m.durations, width: 860, content: <div className="t-motion">{d.map((k) => row(k, `motion.duration.${k}`, `${durations[k]}ms`, m.durationUses[k], `${durations[k]}ms`, easings.standard))}{all(d)}</div> },
      { id: 'easings', title: m.easings, width: 860, content: <div className="t-motion">{e.map((k) => row(k, `motion.easing.${k}`, easings[k], m.easingUses[k], '900ms', easings[k]))}{all(e)}</div> },
      { id: 'transitions', title: m.transitions, width: 860, content: <div className="t-transitions">{transitions.map((k) => <button key={k} type="button" className="t-cell" onClick={() => play(k)} aria-label={`${m.play} ${m.transitionNames[k]}`}><span className="t-stage" data-demo><i key={plays[k] ?? 0} data-run={plays[k] ? k : undefined} /></span><strong>{m.transitionNames[k]}</strong><Icon name="Play" size={13} /></button>)}</div> },
      { id: 'states', title: m.states, width: 860, note: <p className="x-section-note">{m.statesText}</p>, content: (
        <div className="t-states" lang="en" style={{ transitionTimingFunction: cssVar('motion.easing.standard') }}>
          <div><Button>Save changes</Button><Button variant="secondary">Cancel</Button></div><Switch label="Email updates" defaultChecked /><Tabs label="Example" items={[{ value: 'a', label: 'Overview' }, { value: 'b', label: 'Activity' }, { value: 'c', label: 'Files' }]} />
          <Accordion items={[{ id: '1', title: 'What does this animate?', content: 'Height and opacity, for 220 milliseconds.' }]} />
        </div>
      ) },
    ]}>
      <Section title={m.principles}><ol className="t-principles">{m.principleItems.map(([title, text]) => <li key={title}><strong>{title}</strong><p>{text}</p></li>)}</ol></Section>
    </FoundationPage>
  );
}
