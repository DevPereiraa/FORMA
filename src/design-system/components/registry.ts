import { textStyles } from '../tokens';
import { componentIds, type ComponentId } from '../variants';
import type { ComponentCategory, ComponentMeta, ComponentStatus, PropDef } from '@/types/component';

type Val = string | number | boolean;
const e = (name: string, options: readonly string[], def: string, initial: string = def): PropDef => ({ name, kind: 'enum', type: options.map((o) => `'${o}'`).join(' | '), options, default: def, initial });
const b = (name: string, def = false, initial = def): PropDef => ({ name, kind: 'boolean', type: 'boolean', default: def, initial });
const s = (name: string, initial = '', required = false): PropDef => ({ name, kind: 'text', type: 'string', initial, required });
const n = (name: string, def: number | undefined, initial?: number): PropDef => ({ name, kind: 'number', type: 'number', default: def, initial: initial ?? def });
const i = (name: string, initial = ''): PropDef => ({ name, kind: 'icon', type: 'IconName', initial });
const x = (name: string, type: string, required = false): PropDef => ({ name, kind: 'custom', type, required });

const sizes3 = ['small', 'medium', 'large'] as const;
const sizes2 = ['small', 'medium'] as const;
const buttonStates = ['default', 'hover', 'focus', 'active', 'disabled', 'loading'] as const;
const fieldStates = ['default', 'hover', 'focus', 'error', 'disabled'] as const;
const openStates = ['default', 'hover', 'open', 'error', 'disabled'] as const;

const activate: [string, string][] = [['Tab', 'focusNext'], ['Enter', 'activate'], ['Space', 'activate']];
const menuKeys: [string, string][] = [['Enter', 'open'], ['↑ ↓', 'moveOptions'], ['Enter', 'choose'], ['Esc', 'close']];
const overlayKeys: [string, string][] = [['Tab', 'cycleFocus'], ['Shift + Tab', 'cycleBack'], ['Esc', 'close']];

interface Extra { status?: ComponentStatus; codeProps?: string; codeChildren?: string; keyboard?: [string, string][] }
const define = (
  id: ComponentId, name: string, category: ComponentCategory, [version, updated]: [string, string], props: PropDef[], axes: string[],
  [width, cols]: [number, number], related: ComponentId[], { status = 'stable', keyboard = [], ...code }: Extra = {},
): ComponentMeta => ({ id, name, category, version, updated, props, axes, cell: { width, cols }, related, status, keyboard, ...code });

const list: ComponentMeta[] = [
  define('button', 'Button', 'actions', ['1.4.0', '2026-12-08'], [
    e('variant', ['primary', 'secondary', 'tertiary', 'ghost', 'destructive', 'link'], 'primary'), e('size', sizes3, 'medium', 'large'), e('state', buttonStates, 'default'),
    i('icon', 'ArrowRight'), e('iconPosition', ['start', 'end'], 'start', 'end'), b('fullWidth'), s('children', 'Continue', true), x('onClick', '() => void'),
  ], ['variant', 'size', 'state'], [180, 3], ['icon-button', 'button-group', 'link'], { status: 'updated', keyboard: activate }),
  define('icon-button', 'IconButton', 'actions', ['1.3.0', '2026-10-21'], [
    e('variant', ['ghost', 'secondary', 'primary', 'destructive'], 'ghost', 'secondary'), e('size', sizes3, 'medium'), e('state', buttonStates, 'default'), i('icon', 'Settings'), s('label', 'Open settings', true), x('onClick', '() => void'),
  ], ['variant', 'size', 'state'], [140, 3], ['button', 'tooltip', 'dropdown-menu'], { keyboard: activate }),
  define('button-group', 'ButtonGroup', 'actions', ['1.2.0', '2026-09-02'], [
    e('variant', ['segmented', 'outlined'], 'segmented'), e('size', sizes2, 'medium'), e('state', ['default', 'disabled'], 'default'), b('fullWidth'), s('label', 'View mode', true), x('items', '{ value; label; icon? }[]', true), x('onChange', '(value: string) => void'),
  ], ['variant', 'size', 'state'], [300, 2], ['button', 'tabs'], { codeProps: 'items={views}', keyboard: activate }),
  define('link', 'Link', 'actions', ['1.1.0', '2026-07-15'], [
    e('variant', ['default', 'subtle'], 'default'), e('size', sizes3, 'medium'), e('state', ['default', 'hover', 'focus', 'disabled'], 'default'), b('external', false, true), s('children', 'Read the release notes', true), x('href', 'string'),
  ], ['variant', 'size', 'state'], [220, 2], ['button', 'breadcrumbs'], { keyboard: [['Tab', 'focusNext'], ['Enter', 'activate']] }),

  define('input', 'Input', 'forms', ['1.4.0', '2026-12-08'], [
    s('label', 'Work email'), s('placeholder', 'name@company.com'), s('helperText', 'We only use it for account notices.'), s('errorMessage', ''), i('leadingIcon', 'Mail'), i('trailingIcon'), b('required', false, true), b('disabled'),
    e('size', sizes3, 'medium'), e('state', fieldStates, 'default'), x('value', 'string'), x('onChange', '(event) => void'),
  ], ['size', 'state'], [280, 2], ['textarea', 'search-field', 'select'], { status: 'updated', keyboard: [['Tab', 'focusNext']] }),
  define('textarea', 'Textarea', 'forms', ['1.2.0', '2026-08-19'], [
    s('label', 'Project summary'), s('placeholder', 'What are you building, and for whom?'), s('helperText', 'Visible to everyone in the workspace.'), s('errorMessage', ''), b('showCount', false, true), n('maxLength', undefined, 240), n('rows', 3), b('required'), e('state', fieldStates, 'default'),
  ], ['state'], [300, 2], ['input'], { keyboard: [['Tab', 'focusNext'], ['Enter', 'newLine']] }),
  define('select', 'Select', 'forms', ['1.3.0', '2026-10-21'], [
    s('label', 'Country'), s('placeholder', 'Select an option'), s('helperText', ''), s('errorMessage', ''), i('leadingIcon', 'Globe'), b('required'), e('size', sizes3, 'medium'), e('state', openStates, 'default'), x('options', '{ value; label; disabled? }[]', true), x('onChange', '(value: string) => void'),
  ], ['size', 'state'], [260, 3], ['multi-select', 'radio', 'dropdown-menu'], { codeProps: 'options={countries}', keyboard: menuKeys }),
  define('multi-select', 'MultiSelect', 'forms', ['1.2.0', '2026-09-02'], [
    s('label', 'Reviewers'), s('placeholder', 'Search options'), s('helperText', 'Pick up to four people.'), s('errorMessage', ''), b('required'), e('state', openStates, 'default'), x('options', '{ value; label }[]', true), x('onChange', '(value: string[]) => void'),
  ], ['state'], [320, 3], ['select', 'tag', 'checkbox'], { codeProps: 'options={people}', keyboard: [...menuKeys, ['Backspace', 'removeLast']] }),
  define('checkbox', 'Checkbox', 'forms', ['1.1.0', '2026-07-15'], [
    s('label', 'Send me a weekly summary'), s('description', 'Every Monday at 9:00 AM.'), b('checked', false, true), b('indeterminate'), e('variant', ['default', 'card'], 'default'), e('state', fieldStates, 'default'), x('onChange', '(checked: boolean) => void'),
  ], ['variant', 'state'], [280, 2], ['radio', 'switch'], { keyboard: [['Tab', 'focusNext'], ['Space', 'toggle']] }),
  define('radio', 'RadioGroup', 'forms', ['1.1.0', '2026-07-15'], [
    s('label', 'Billing period', true), e('variant', ['default', 'card'], 'default', 'card'), e('orientation', ['vertical', 'horizontal'], 'vertical'), e('state', fieldStates, 'default'), b('hideLabel'), x('options', '{ value; label; description? }[]', true), x('onChange', '(value: string) => void'),
  ], ['variant', 'orientation', 'state'], [320, 2], ['checkbox', 'select'], { codeProps: 'options={periods}', keyboard: [['Tab', 'focusNext'], ['↑ ↓', 'moveOptions']] }),
  define('switch', 'Switch', 'forms', ['1.1.0', '2026-07-15'], [
    s('label', 'Two-step verification', true), s('description', 'Ask for a code on new devices.'), b('checked', false, true), e('size', sizes2, 'medium'), e('state', ['default', 'focus', 'disabled'], 'default'), e('labelPosition', ['end', 'start'], 'end'), x('onChange', '(checked: boolean) => void'),
  ], ['size', 'state', 'labelPosition'], [300, 2], ['checkbox'], { keyboard: [['Tab', 'focusNext'], ['Space', 'toggle']] }),
  define('slider', 'Slider', 'forms', ['1.1.0', '2026-07-15'], [
    s('label', 'Monthly budget', true), e('variant', ['single', 'range'], 'single'), n('min', 0), n('max', 100), n('step', 1, 5), b('showValue', true), e('state', ['default', 'focus', 'disabled'], 'default'), x('format', '(value: number) => string'),
  ], ['variant', 'state'], [300, 2], ['input', 'progress-bar'], { keyboard: [['← →', 'adjust'], ['Home / End', 'minMax']] }),
  define('date-picker', 'DatePicker', 'forms', ['1.3.0', '2026-10-21'], [
    s('label', 'Start date'), s('placeholder', 'Select a date'), s('helperText', ''), s('errorMessage', ''), e('variant', ['single', 'range'], 'single'), e('size', sizes3, 'medium'), e('state', openStates, 'default', 'open'), b('required'), x('value', 'string[]'), x('onChange', '(value: string[]) => void'),
  ], ['variant', 'size', 'state'], [320, 3], ['input', 'popover'], { status: 'updated', keyboard: [['Enter', 'open'], ['← → ↑ ↓', 'moveDays'], ['Page Up / Down', 'changeMonth'], ['Esc', 'close']] }),
  define('search-field', 'SearchField', 'forms', ['1.2.0', '2026-09-02'], [
    s('label', 'Search projects', true), s('placeholder', 'Search projects'), s('shortcut', '/'), e('size', sizes3, 'medium'), e('state', ['default', 'hover', 'focus', 'loading', 'disabled'], 'default'), x('onChange', '(value: string) => void'),
  ], ['size', 'state'], [280, 2], ['input', 'tag'], { keyboard: [['Tab', 'focusNext']] }),
  define('file-upload', 'FileUpload', 'forms', ['1.2.0', '2026-09-02'], [
    s('label', 'Drop files here or browse', true), s('helperText', 'PDF, PNG or CSV, up to 10 MB each'), s('errorMessage', 'This file type is not supported.'), e('variant', ['dropzone', 'compact'], 'dropzone'), e('state', ['default', 'dragging', 'error', 'disabled'], 'default'), b('multiple', true), n('maxSize', 10), s('accept', '.pdf,.png,.csv'),
  ], ['variant', 'state'], [360, 2], ['progress-bar', 'button'], { keyboard: [['Tab', 'focusNext'], ['Space', 'open']] }),

  define('alert', 'Alert', 'feedback', ['1.1.0', '2026-07-15'], [
    e('variant', ['information', 'success', 'warning', 'danger'], 'information'), s('title', 'Scheduled maintenance on Sunday', true), s('description', 'Reports will be read-only from 2:00 to 4:00 AM.'), b('dismissible', false, true), x('action', 'ReactNode'), x('onDismiss', '() => void'),
  ], ['variant'], [440, 2], ['toast', 'badge']),
  define('toast', 'Toast', 'feedback', ['1.2.0', '2026-09-02'], [
    e('variant', ['neutral', 'success', 'warning', 'danger'], 'neutral', 'success'), s('title', 'Invoice sent', true), s('description', 'Marta will receive it in a few minutes.'), s('actionLabel', 'Undo'), x('onDismiss', '() => void'),
  ], ['variant'], [420, 2], ['alert', 'dialog'], { codeProps: 'onDismiss={dismiss}', keyboard: activate }),
  define('badge', 'Badge', 'feedback', ['1.0.0', '2026-05-12'], [
    e('variant', ['neutral', 'primary', 'success', 'warning', 'danger', 'information'], 'neutral', 'success'), e('size', sizes2, 'medium'), b('dot', false, true), i('icon'), s('children', 'Active', true),
  ], ['variant', 'size'], [140, 3], ['tag', 'avatar']),
  define('tooltip', 'Tooltip', 'feedback', ['1.1.0', '2026-07-15'], [
    s('content', 'Copy link', true), e('placement', ['top', 'right', 'bottom', 'left'], 'top'), e('state', ['default', 'visible'], 'default', 'visible'), x('children', 'ReactElement', true),
  ], ['placement', 'state'], [220, 2], ['popover', 'icon-button'], { codeChildren: '<IconButton icon="Link" label="Copy link" />', keyboard: [['Tab', 'showOnFocus'], ['Esc', 'close']] }),
  define('progress-bar', 'ProgressBar', 'feedback', ['1.0.0', '2026-05-12'], [
    n('value', 0, 64), n('max', 100), s('label', 'Storage used'), b('showValue', false, true), e('variant', ['primary', 'success', 'warning', 'danger'], 'primary'), e('size', sizes2, 'medium'), b('indeterminate'),
  ], ['variant', 'size'], [280, 2], ['spinner', 'skeleton', 'stepper']),
  define('skeleton', 'Skeleton', 'feedback', ['1.0.0', '2026-05-12'], [
    e('variant', ['text', 'rectangle', 'circle'], 'text'), n('lines', 1, 3), b('animated', true), x('width', 'number | string'), x('height', 'number | string'),
  ], ['variant'], [240, 3], ['spinner', 'empty-state']),
  define('spinner', 'Spinner', 'feedback', ['1.0.0', '2026-05-12'], [
    e('variant', ['primary', 'neutral'], 'primary'), e('size', sizes3, 'medium', 'large'), s('label', 'Loading'),
  ], ['variant', 'size'], [140, 3], ['progress-bar', 'skeleton']),
  define('empty-state', 'EmptyState', 'feedback', ['1.2.0', '2026-09-02'], [
    e('variant', ['default', 'search', 'error'], 'default'), e('size', sizes2, 'medium'), s('title', 'No projects yet', true), s('description', 'Create one to start tracking time and budget.'), i('icon', 'FolderOpen'), x('action', 'ReactNode'),
  ], ['variant', 'size'], [360, 3], ['skeleton', 'button']),

  define('text', 'Text', 'data', ['1.3.0', '2026-10-21'], [
    e('variant', Object.keys(textStyles).map((k) => k.replace('typography.', '')), 'body.medium', 'heading.large'), e('tone', ['primary', 'secondary', 'tertiary', 'brand', 'success', 'danger'], 'primary'), b('truncate'), b('tabular'), s('children', 'Precision is a form of care', true), x('as', 'ElementType'),
  ], ['variant', 'tone'], [440, 2], ['link', 'badge']),
  define('avatar', 'Avatar', 'data', ['1.0.0', '2026-05-12'], [
    s('name', 'Marta Oliveira', true), e('variant', ['initials', 'icon'], 'initials'), e('size', ['small', 'medium', 'large', 'xlarge'], 'medium', 'xlarge'), e('status', ['none', 'online', 'busy', 'offline'], 'none', 'online'), b('decorative'),
  ], ['variant', 'size', 'status'], [140, 4], ['avatar-group', 'list']),
  define('avatar-group', 'AvatarGroup', 'data', ['1.0.0', '2026-05-12'], [
    e('size', sizes3, 'medium', 'large'), n('max', 4), x('names', 'string[]', true),
  ], ['size'], [220, 3], ['avatar'], { codeProps: 'names={members}' }),
  define('card', 'Card', 'data', ['1.1.0', '2026-07-15'], [
    e('variant', ['outlined', 'elevated', 'filled', 'brand'], 'outlined'), e('padding', ['none', 'small', 'medium', 'large'], 'medium'), s('title', 'Brand refresh'), s('description', 'Due November 28'), b('interactive'), x('actions', 'ReactNode'), x('footer', 'ReactNode'), x('children', 'ReactNode'),
  ], ['variant', 'padding'], [300, 3], ['stat', 'list', 'modal'], { codeChildren: '{content}', keyboard: activate }),
  define('stat', 'Stat', 'data', ['1.4.0', '2026-12-08'], [
    s('label', 'Net revenue', true), s('value', '$248,300', true), s('delta', '12.4%'), e('trend', ['up', 'down', 'flat'], 'flat', 'up'), s('helper', 'vs. last month'), e('variant', ['card', 'plain'], 'card'), e('size', ['medium', 'large'], 'medium'), i('icon', 'Coins'), x('action', 'ReactNode'),
  ], ['trend', 'variant', 'size'], [260, 3], ['card', 'chart'], { status: 'new' }),
  define('chart', 'Chart', 'data', ['1.4.0', '2026-12-08'], [
    e('variant', ['line', 'area', 'bar'], 'line'), s('label', 'Revenue and cost by month', true), n('height', 240), x('data', 'Record<string, string | number>[]', true), x('category', 'string', true), x('series', '{ key; label }[]', true), x('format', '(value: number) => string'),
  ], ['variant'], [480, 3], ['stat', 'table'], { status: 'new', codeProps: 'data={revenue} category="month" series={series}' }),
  define('table', 'Table', 'data', ['1.3.0', '2026-10-21'], [
    s('label', 'Invoices', true), e('variant', ['default', 'striped'], 'default'), e('density', ['compact', 'default', 'comfortable'], 'default'), e('state', ['default', 'loading', 'empty'], 'default'), b('selectable', false, true), b('flush'), x('columns', 'TableColumn<Row>[]', true), x('rows', 'Row[]', true), x('onRowClick', '(row: Row) => void'),
  ], ['variant', 'density', 'state'], [620, 2], ['list', 'pagination', 'checkbox'], { codeProps: 'columns={columns} rows={invoices}', keyboard: [['Tab', 'focusNext'], ['Enter', 'sort'], ['Space', 'toggle']] }),
  define('list', 'List', 'data', ['1.0.0', '2026-05-12'], [
    s('label', 'Team members'), e('variant', ['plain', 'divided', 'contained'], 'plain', 'contained'), b('chevron', false, true), x('items', 'ListItem[]', true),
  ], ['variant'], [360, 3], ['table', 'avatar', 'card'], { codeProps: 'items={members}', keyboard: activate }),
  define('tag', 'Tag', 'data', ['1.0.0', '2026-05-12'], [
    e('variant', ['neutral', 'primary', 'secondary'], 'neutral'), e('size', sizes2, 'medium'), i('icon', 'Tag'), b('selected'), s('children', 'Research', true), x('onRemove', '() => void'), x('onClick', '() => void'),
  ], ['variant', 'size'], [160, 3], ['badge', 'multi-select'], { keyboard: activate }),
  define('divider', 'Divider', 'data', ['1.0.0', '2026-05-12'], [
    e('orientation', ['horizontal', 'vertical'], 'horizontal'), e('variant', ['subtle', 'default', 'strong'], 'subtle', 'default'), s('label', 'or'),
  ], ['variant', 'orientation'], [260, 3], ['card', 'list']),
  define('accordion', 'Accordion', 'data', ['1.1.0', '2026-07-15'], [
    e('variant', ['outlined', 'plain'], 'outlined'), b('multiple'), x('items', '{ id; title; content }[]', true), x('defaultOpen', 'string[]'),
  ], ['variant'], [440, 2], ['tabs', 'card'], { codeProps: 'items={questions}', keyboard: [['Tab', 'focusNext'], ['Enter', 'toggle'], ['Space', 'toggle']] }),
  define('timeline', 'Timeline', 'data', ['1.2.0', '2026-09-02'], [
    s('label', 'Order history', true), e('size', sizes2, 'medium'), x('items', '{ id; title; time; status? }[]', true),
  ], ['size'], [380, 2], ['stepper', 'list'], { codeProps: 'items={events}' }),

  define('tabs', 'Tabs', 'navigation', ['1.1.0', '2026-07-15'], [
    s('label', 'Project sections', true), e('variant', ['underline', 'pill', 'enclosed'], 'underline'), e('size', sizes2, 'medium'), b('fullWidth'), x('items', 'TabItem[]', true), x('onChange', '(value: string) => void'),
  ], ['variant', 'size'], [420, 2], ['button-group', 'accordion', 'breadcrumbs'], { codeProps: 'items={sections}', keyboard: [['← →', 'moveTabs'], ['Home / End', 'firstLast'], ['Tab', 'focusNext']] }),
  define('breadcrumbs', 'Breadcrumbs', 'navigation', ['1.1.0', '2026-07-15'], [
    e('separator', ['chevron', 'slash'], 'chevron'), e('size', sizes2, 'medium'), n('maxItems', 4), x('items', '{ label; onClick? }[]', true),
  ], ['separator', 'size'], [400, 2], ['link', 'top-navigation'], { codeProps: 'items={trail}', keyboard: [['Tab', 'focusNext'], ['Enter', 'activate']] }),
  define('pagination', 'Pagination', 'navigation', ['1.1.0', '2026-07-15'], [
    n('pages', undefined, 12), e('variant', ['numbered', 'simple'], 'numbered'), e('size', sizes2, 'medium'), s('summary', ''), x('page', 'number'), x('onChange', '(page: number) => void'),
  ], ['variant', 'size'], [460, 2], ['table'], { keyboard: activate }),
  define('sidebar-navigation', 'SidebarNavigation', 'navigation', ['1.1.0', '2026-07-15'], [
    s('label', 'Workspace', true), e('variant', ['expanded', 'collapsed'], 'expanded'), x('groups', '{ heading?; items }[]', true), x('header', 'ReactNode'), x('footer', 'ReactNode'), x('onChange', '(value: string) => void'),
  ], ['variant'], [260, 2], ['top-navigation', 'tab-bar'], { codeProps: 'groups={sections}', keyboard: activate }),
  define('top-navigation', 'TopNavigation', 'navigation', ['1.1.0', '2026-07-15'], [
    s('brand', 'Northwind', true), i('brandIcon', 'Compass'), e('variant', ['default', 'inverse'], 'default'), x('items', '{ value; label }[]'), x('actions', 'ReactNode'), x('onChange', '(value: string) => void'),
  ], ['variant'], [760, 1], ['sidebar-navigation', 'breadcrumbs'], { codeProps: 'items={pages}', keyboard: activate }),
  define('tab-bar', 'TabBar', 'navigation', ['1.4.0', '2026-12-08'], [
    s('label', 'Main', true), x('items', '{ value; label; icon }[]', true), x('value', 'string'), x('onChange', '(value: string) => void'),
  ], [], [390, 1], ['tabs', 'sidebar-navigation'], { status: 'new', codeProps: 'items={destinations}', keyboard: activate }),
  define('dropdown-menu', 'DropdownMenu', 'navigation', ['1.2.0', '2026-09-02'], [
    s('label', 'Project actions', true), s('heading', ''), e('placement', ['bottom-start', 'bottom-end', 'top-start'], 'bottom-start'), e('state', ['default', 'open'], 'default', 'open'), x('items', 'MenuItem[]', true), x('trigger', 'ReactElement', true),
  ], ['placement', 'state'], [300, 3], ['context-menu', 'select', 'popover'], { codeProps: 'items={actions} trigger={<Button variant="secondary">Actions</Button>}', keyboard: menuKeys }),
  define('stepper', 'Stepper', 'navigation', ['1.4.0', '2026-12-08'], [
    s('label', 'Setup progress', true), n('current', undefined, 1), e('orientation', ['horizontal', 'vertical'], 'horizontal'), e('size', sizes2, 'medium'), x('steps', '{ value; label; description? }[]', true), x('onStepClick', '(index: number) => void'),
  ], ['orientation', 'size'], [480, 2], ['progress-bar', 'timeline'], { status: 'new', codeProps: 'steps={steps}', keyboard: activate }),

  define('modal', 'Modal', 'overlays', ['1.2.0', '2026-09-02'], [
    b('open', false, true), s('title', 'Invite teammates', true), s('description', 'They will get an email with a link to join.'), e('size', sizes3, 'medium', 'small'), x('footer', 'ReactNode'), x('children', 'ReactNode'), x('onClose', '() => void', true),
  ], ['size'], [780, 1], ['dialog', 'drawer'], { codeProps: 'onClose={close}', codeChildren: '<InviteForm />', keyboard: overlayKeys }),
  define('dialog', 'Dialog', 'overlays', ['1.2.0', '2026-09-02'], [
    b('open', false, true), e('variant', ['default', 'destructive', 'success'], 'default', 'destructive'), s('title', 'Delete this project?', true), s('description', 'All 24 files and their history will be removed. This cannot be undone.', true), s('confirmLabel', 'Delete project'), s('cancelLabel', 'Keep it'), b('loading'), x('onConfirm', '() => void', true), x('onClose', '() => void', true),
  ], ['variant'], [460, 3], ['modal', 'toast'], { codeProps: 'onClose={close} onConfirm={remove}', keyboard: overlayKeys }),
  define('drawer', 'Drawer', 'overlays', ['1.2.0', '2026-09-02'], [
    b('open', false, true), s('title', 'Filters', true), s('description', 'Narrow down the invoice list.'), e('placement', ['right', 'left', 'bottom'], 'right'), e('size', sizes2, 'small'), x('footer', 'ReactNode'), x('children', 'ReactNode'), x('onClose', '() => void', true),
  ], ['placement'], [640, 2], ['modal', 'sidebar-navigation'], { codeProps: 'onClose={close}', codeChildren: '<Filters />', keyboard: overlayKeys }),
  define('popover', 'Popover', 'overlays', ['1.1.0', '2026-07-15'], [
    s('title', 'Share this report', true), s('description', 'Anyone in the workspace with the link can view it.'), e('placement', ['bottom', 'top', 'right'], 'bottom'), e('state', ['default', 'open'], 'default', 'open'), x('trigger', 'ReactElement', true), x('children', 'ReactNode'),
  ], ['placement', 'state'], [420, 2], ['tooltip', 'dropdown-menu'], { codeProps: 'trigger={<Button variant="secondary">Share</Button>}', keyboard: [['Enter', 'open'], ['Esc', 'close']] }),
  define('context-menu', 'ContextMenu', 'overlays', ['1.2.0', '2026-09-02'], [
    s('label', 'File actions', true), e('state', ['default', 'open'], 'default', 'open'), x('items', 'MenuItem[]', true), x('children', 'ReactNode', true),
  ], ['state'], [360, 2], ['dropdown-menu'], { codeProps: 'items={actions}', codeChildren: '<FilePreview />', keyboard: [['Shift + F10', 'open'], ...menuKeys.slice(1)] }),
];

export const componentRegistry = Object.fromEntries(list.map((c) => [c.id, c])) as Record<ComponentId, ComponentMeta>;
export const components = componentIds.map((id) => componentRegistry[id]);
export const isComponentId = (id: string): id is ComponentId => id in componentRegistry;

/** Values the live preview starts from. */
export const initialProps = (id: ComponentId): Record<string, Val> =>
  Object.fromEntries(componentRegistry[id].props.filter((p) => p.initial !== undefined && p.kind !== 'custom').map((p) => [p.name, p.initial!]));
