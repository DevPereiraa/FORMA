import { components } from '../components/registry';
import type { ComponentId } from '../variants';

/** Product sources, read as text so usage numbers come from real code. */
const sources = import.meta.glob<string>(['/src/pages/Patterns/**/*.tsx', '/src/pages/Templates/**/*.tsx', '/src/pages/Applications/**/*.tsx'], { query: '?raw', import: 'default', eager: true });
const code = Object.values(sources).join('\n');

export const usageCount = Object.fromEntries(
  components.map((c) => [c.id, code.match(new RegExp(`<${c.name}[\\s/>]`, 'g'))?.length ?? 0]),
) as Record<ComponentId, number>;

export const mostUsed = [...components].sort((a, b) => usageCount[b.id] - usageCount[a.id]);

/** Components used by one source file, most frequent first. */
export function componentsIn(path: string): ComponentId[] {
  const source = sources[path] ?? '';
  const count = (name: string) => source.match(new RegExp(`<${name}[\\s/>]`, 'g'))?.length ?? 0;
  return components.map((c) => [c.id, count(c.name)] as const).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]).map(([id]) => id);
}
