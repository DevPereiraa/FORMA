/** Example content for component previews. Demo content is always in English. */
import { Avatar, Badge, type ListItem, type MenuItem, type TableColumn, type TabItem } from '@/components-library/ui';

export const people = ['Marta Oliveira', 'Jonas Weber', 'Aiko Tanaka', 'Priya Nair', 'Leo Martins', 'Chloe Dubois'];
export const countries = ['Brazil', 'Canada', 'Germany', 'Japan', 'Portugal', 'Spain'].map((c) => ({ value: c.toLowerCase(), label: c }));
export const reviewers = people.map((p) => ({ value: p.split(' ')[0].toLowerCase(), label: p }));
export const periods = [
  { value: 'monthly', label: 'Monthly', description: '$12 per editor' },
  { value: 'yearly', label: 'Yearly', description: '$9 per editor, billed once' },
];
export const views = [
  { value: 'board', label: 'Board', icon: 'LayoutGrid' as const },
  { value: 'list', label: 'List', icon: 'List' as const },
  { value: 'calendar', label: 'Calendar', icon: 'Calendar' as const },
];
export const menuItems: MenuItem[] = [
  { id: 'rename', label: 'Rename', icon: 'Pencil', shortcut: 'R' },
  { id: 'duplicate', label: 'Duplicate', icon: 'Copy', shortcut: 'D' },
  { id: 'share', label: 'Share', icon: 'Share2' },
  { id: 'delete', label: 'Delete', icon: 'Trash2', destructive: true, separator: true },
];
export const tabItems: TabItem[] = [
  { value: 'overview', label: 'Overview' }, { value: 'files', label: 'Files', count: 24 }, { value: 'activity', label: 'Activity' }, { value: 'billing', label: 'Billing', disabled: true },
];
export const trail = ['Workspace', 'Projects', 'Brand refresh', 'Assets', 'Logo'].map((label) => ({ label }));
export const sidebarGroups = [
  { items: [{ value: 'home', label: 'Home', icon: 'House' as const }, { value: 'projects', label: 'Projects', icon: 'Folder' as const, badge: '12' }, { value: 'inbox', label: 'Inbox', icon: 'Inbox' as const, badge: '3' }] },
  { heading: 'Manage', items: [{ value: 'members', label: 'Members', icon: 'Users' as const }, { value: 'settings', label: 'Settings', icon: 'Settings' as const }] },
];
export const destinations = [
  { value: 'home', label: 'Home', icon: 'House' as const }, { value: 'activity', label: 'Activity', icon: 'ArrowLeftRight' as const },
  { value: 'cards', label: 'Cards', icon: 'CreditCard' as const }, { value: 'profile', label: 'Profile', icon: 'CircleUser' as const },
];
export const pages = [{ value: 'product', label: 'Product' }, { value: 'pricing', label: 'Pricing' }, { value: 'docs', label: 'Docs' }];
export const steps = [
  { value: 'workspace', label: 'Workspace', description: 'Name and region' }, { value: 'team', label: 'Team', description: 'Invite people' },
  { value: 'billing', label: 'Billing', description: 'Choose a plan' },
];
export const questions = [
  { id: 'cancel', title: 'Can I cancel at any time?', content: 'Yes. Your workspace stays active until the end of the paid period, and you can export everything before it closes.' },
  { id: 'seats', title: 'How are editors counted?', content: 'Only people who changed a file during the month count as editors. Viewers are always free.' },
  { id: 'invoice', title: 'Where do I find my invoices?', content: 'Open Settings, then Billing. Each invoice can be downloaded as a PDF.' },
];
export const orderEvents = [
  { id: '1', title: 'Order placed', description: 'Payment approved', time: 'Nov 10, 9:12 AM', status: 'complete' as const },
  { id: '2', title: 'Out for delivery', description: 'Lisbon distribution center', time: 'Nov 12, 7:40 AM', status: 'current' as const },
  { id: '3', title: 'Delivered', time: 'Expected today', status: 'upcoming' as const },
];
export const memberItems: ListItem[] = people.slice(0, 3).map((name, i) => ({
  id: name, title: name, description: ['Design lead', 'Engineer', 'Researcher'][i], leading: <Avatar name={name} size="large" decorative />, trailing: i === 0 ? <Badge variant="primary">Owner</Badge> : undefined, onClick: () => {},
}));

export interface Invoice { id: string; client: string; status: 'Paid' | 'Pending' | 'Overdue'; due: string; amount: number }
export const invoices: Invoice[] = [
  { id: 'INV-2041', client: 'Halden Studio', status: 'Paid', due: '2026-11-04', amount: 4200 },
  { id: 'INV-2042', client: 'Orbit Labs', status: 'Pending', due: '2026-11-18', amount: 1850 },
  { id: 'INV-2043', client: 'Casa Verde', status: 'Overdue', due: '2026-10-28', amount: 960 },
  { id: 'INV-2044', client: 'Fjord & Co', status: 'Paid', due: '2026-11-09', amount: 7340 },
];
export const usd = (v: number, digits = 0) => v.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: digits, maximumFractionDigits: digits });
export const shortDate = (isoDate: string) => { const [y, m, d] = isoDate.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); };
const tone = { Paid: 'success', Pending: 'warning', Overdue: 'danger' } as const;
export const invoiceColumns: TableColumn<Invoice>[] = [
  { key: 'id', header: 'Invoice', sortable: true },
  { key: 'client', header: 'Client', sortable: true },
  { key: 'status', header: 'Status', render: (r) => <Badge size="small" dot variant={tone[r.status]}>{r.status}</Badge> },
  { key: 'due', header: 'Due', sortable: true, render: (r) => shortDate(r.due) },
  { key: 'amount', header: 'Amount', align: 'end', sortable: true, render: (r) => usd(r.amount) },
];
export const revenue = [
  ['Jun', 142, 96], ['Jul', 158, 101], ['Aug', 151, 108], ['Sep', 187, 112], ['Oct', 214, 121], ['Nov', 248, 129],
].map(([month, income, cost]) => ({ month: month as string, income: Number(income) * 1000, cost: Number(cost) * 1000 }));
export const revenueSeries = [{ key: 'income', label: 'Revenue' }, { key: 'cost', label: 'Cost' }];
