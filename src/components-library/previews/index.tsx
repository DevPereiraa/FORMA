import { useState, type ReactNode } from 'react';
import * as UI from '../ui';
import type { ComponentId } from '@/design-system/variants';
import {
  countries, destinations, invoiceColumns, invoices, memberItems, menuItems, orderEvents, pages, people, periods, questions, revenue, revenueSeries, reviewers, sidebarGroups, steps, tabItems, trail, usd, views,
} from '@/mocks/library';

type Values = Record<string, string | number | boolean>;
/** Preview controls produce plain values that match each component's documented props. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Loose = any;

/** Keeps an overlay inside a specimen, with something behind it to cover. */
function Stage({ height = 380, children }: { height?: number; children: ReactNode }) {
  const [root, setRoot] = useState<HTMLElement | null>(null);
  return (
    <div className="stage" style={{ height }} ref={setRoot}>
      <UI.OverlayRootContext.Provider value={root}>{root && children}</UI.OverlayRootContext.Provider>
    </div>
  );
}

/** Overlay with a trigger, so closing it in the preview is not a dead end. */
function Toggleable({ open, height, label, children }: { open: boolean; height?: number; label: string; children: (open: boolean, close: () => void) => ReactNode }) {
  const [closed, setClosed] = useState(!open);
  return (
    <Stage height={height}>
      <UI.Button variant="secondary" onClick={() => setClosed(false)}>{label}</UI.Button>
      {children(!closed, () => setClosed(true))}
    </Stage>
  );
}

const key = (v: Values) => JSON.stringify(v);
const emptyToUndefined = (v: Values) => Object.fromEntries(Object.entries(v).filter(([, x]) => x !== '')) as Loose;

export const previews: Record<ComponentId, (values: Values) => ReactNode> = {
  button: (v) => <UI.Button {...emptyToUndefined(v)} />,
  'icon-button': (v) => <UI.IconButton {...emptyToUndefined(v)} icon={v.icon || 'Settings'} />,
  'button-group': (v) => <UI.ButtonGroup {...(v as Loose)} items={views} />,
  link: (v) => <UI.Link {...(v as Loose)} />,
  input: (v) => <UI.Input {...emptyToUndefined(v)} errorMessage={v.state === 'error' ? v.errorMessage || 'Enter an address like name@company.com.' : v.errorMessage} />,
  textarea: (v) => <UI.Textarea {...emptyToUndefined(v)} errorMessage={v.state === 'error' ? v.errorMessage || 'Add at least one sentence.' : v.errorMessage} />,
  select: (v) => <div style={{ minHeight: v.state === 'open' ? 310 : undefined, width: '100%' }}><UI.Select {...emptyToUndefined(v)} options={countries} defaultValue={v.state === 'open' ? 'portugal' : ''} errorMessage={v.state === 'error' ? v.errorMessage || 'Choose a country to continue.' : v.errorMessage} /></div>,
  'multi-select': (v) => <div style={{ minHeight: v.state === 'open' ? 330 : undefined, width: '100%' }}><UI.MultiSelect {...emptyToUndefined(v)} options={reviewers} defaultValue={['marta', 'aiko']} errorMessage={v.state === 'error' ? v.errorMessage || 'Add at least one reviewer.' : v.errorMessage} /></div>,
  checkbox: ({ checked, ...v }) => <UI.Checkbox key={key({ checked })} {...(v as Loose)} defaultChecked={Boolean(checked)} />,
  radio: (v) => <UI.RadioGroup {...(v as Loose)} options={periods} defaultValue="yearly" />,
  switch: ({ checked, ...v }) => <UI.Switch key={key({ checked })} {...(v as Loose)} defaultChecked={Boolean(checked)} />,
  slider: (v) => <UI.Slider key={key({ a: v.variant, b: v.min, c: v.max })} {...(v as Loose)} defaultValue={v.variant === 'range' ? [Number(v.max) * 0.25, Number(v.max) * 0.75] : Number(v.max) * 0.6} format={(x) => usd(x)} />,
  'date-picker': (v) => <div style={{ minHeight: v.state === 'open' ? 420 : undefined, width: '100%' }}><UI.DatePicker key={String(v.variant)} {...emptyToUndefined(v)} defaultValue={v.variant === 'range' ? ['2026-11-09', '2026-11-20'] : ['2026-11-12']} errorMessage={v.state === 'error' ? v.errorMessage || 'Pick a date in the future.' : v.errorMessage} /></div>,
  'search-field': (v) => <UI.SearchField {...emptyToUndefined(v)} />,
  'file-upload': (v) => <UI.FileUpload {...(v as Loose)} defaultFiles={v.state === 'default' ? [{ name: 'q3-report.pdf', size: 2400000, progress: 100 }] : []} />,
  alert: (v) => <UI.Alert key={key({ a: v.dismissible })} {...(v as Loose)} />,
  toast: (v) => <UI.Toast {...(v as Loose)} onDismiss={() => {}} />,
  badge: (v) => <UI.Badge {...emptyToUndefined(v)} />,
  tooltip: (v) => <div style={{ padding: 32 }}><UI.Tooltip {...(v as Loose)}><UI.IconButton icon="Link" label="Copy link" variant="secondary" /></UI.Tooltip></div>,
  'progress-bar': (v) => <UI.ProgressBar {...emptyToUndefined(v)} />,
  skeleton: (v) => <UI.Skeleton {...(v as Loose)} />,
  spinner: (v) => <UI.Spinner {...(v as Loose)} />,
  'empty-state': (v) => <UI.EmptyState {...emptyToUndefined(v)} icon={v.variant === 'default' ? v.icon || undefined : undefined} action={<UI.Button size="small" variant="secondary" icon="Plus">New project</UI.Button>} />,
  text: (v) => <UI.Text {...(v as Loose)} />,
  avatar: (v) => <UI.Avatar {...(v as Loose)} />,
  'avatar-group': (v) => <UI.AvatarGroup {...(v as Loose)} names={people} />,
  card: (v) => (
    <UI.Card {...emptyToUndefined(v)} actions={<UI.Badge variant="primary">Design</UI.Badge>} style={{ width: '100%' }}>
      <UI.ProgressBar size="small" label="Progress" showValue value={72} />
      <UI.AvatarGroup names={people} max={3} size="small" />
    </UI.Card>
  ),
  stat: (v) => <UI.Stat {...emptyToUndefined(v)} />,
  chart: (v) => <UI.Chart {...(v as Loose)} data={revenue} category="month" series={revenueSeries} format={(x) => `$${x / 1000}K`} />,
  table: (v) => <UI.Table {...(v as Loose)} columns={invoiceColumns} rows={invoices} />,
  list: (v) => <UI.List {...(v as Loose)} items={memberItems} />,
  tag: (v) => <UI.Tag {...emptyToUndefined(v)} />,
  divider: (v) => <div style={{ display: 'flex', justifyContent: 'center', width: '100%', height: v.orientation === 'vertical' ? 96 : undefined }}><UI.Divider {...(v as Loose)} /></div>,
  accordion: (v) => <UI.Accordion {...(v as Loose)} items={questions} defaultOpen={['cancel']} />,
  timeline: (v) => <UI.Timeline {...(v as Loose)} items={orderEvents} />,
  tabs: (v) => <UI.Tabs {...(v as Loose)} items={tabItems} />,
  breadcrumbs: (v) => <UI.Breadcrumbs {...(v as Loose)} items={trail} />,
  pagination: (v) => <UI.Pagination {...emptyToUndefined(v)} pages={Math.max(1, Number(v.pages))} defaultPage={3} />,
  'sidebar-navigation': (v) => (
    <div style={{ display: 'flex', minHeight: 380 }}>
      <UI.SidebarNavigation {...(v as Loose)} groups={sidebarGroups} header={<UI.Avatar name="North Wind" size="medium" decorative />} />
    </div>
  ),
  'top-navigation': (v) => <UI.TopNavigation {...(v as Loose)} items={pages} actions={<UI.Button size="small">Start free trial</UI.Button>} />,
  'tab-bar': (v) => <UI.TabBar {...(v as Loose)} items={destinations} />,
  'dropdown-menu': (v) => (
    <div style={{ minHeight: v.state === 'open' ? 230 : undefined, display: 'flex', justifyContent: v.placement === 'bottom-end' ? 'flex-end' : 'flex-start', alignItems: v.placement === 'top-start' ? 'flex-end' : 'flex-start', minWidth: 216 }}>
      <UI.DropdownMenu {...emptyToUndefined(v)} items={menuItems} trigger={<UI.Button variant="secondary" icon="ChevronDown" iconPosition="end">Actions</UI.Button>} />
    </div>
  ),
  stepper: (v) => <UI.Stepper {...(v as Loose)} current={Math.max(0, Math.min(steps.length, Number(v.current)))} steps={steps} />,
  modal: ({ open, ...v }) => (
    <Toggleable key={key({ open })} open={Boolean(open)} height={420} label="Open modal">
      {(isOpen, close) => (
        <UI.Modal {...(v as Loose)} open={isOpen} onClose={close} footer={<><UI.Button variant="ghost" onClick={close}>Cancel</UI.Button><UI.Button onClick={close}>Send invite</UI.Button></>}>
          <UI.Stack gap={16}><UI.Input label="Email" placeholder="name@company.com" /><UI.Checkbox label="Allow editing" defaultChecked /></UI.Stack>
        </UI.Modal>
      )}
    </Toggleable>
  ),
  dialog: ({ open, ...v }) => (
    <Toggleable key={key({ open })} open={Boolean(open)} height={340} label="Open dialog">
      {(isOpen, close) => <UI.Dialog {...(v as Loose)} open={isOpen} onClose={close} onConfirm={close} />}
    </Toggleable>
  ),
  drawer: ({ open, ...v }) => (
    <Toggleable key={key({ open })} open={Boolean(open)} height={420} label="Open drawer">
      {(isOpen, close) => (
        <UI.Drawer {...(v as Loose)} open={isOpen} onClose={close} footer={<UI.Button fullWidth onClick={close}>Show 12 results</UI.Button>}>
          <UI.Stack gap={16}><UI.Checkbox label="Paid" defaultChecked /><UI.Checkbox label="Pending" defaultChecked /><UI.Checkbox label="Overdue" /></UI.Stack>
        </UI.Drawer>
      )}
    </Toggleable>
  ),
  popover: (v) => (
    <div style={{ padding: v.placement === 'top' ? '130px 60px 0' : v.placement === 'bottom' ? '0 60px 130px' : '0 250px 90px 0' }}>
      <UI.Popover {...(v as Loose)} trigger={<UI.Button variant="secondary" icon="Share2">Share</UI.Button>} />
    </div>
  ),
  'context-menu': (v) => <div style={{ width: '100%', paddingBottom: 60 }}><UI.ContextMenu {...(v as Loose)} items={menuItems}>Right-click this area</UI.ContextMenu></div>,
};
