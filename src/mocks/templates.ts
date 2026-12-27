/** Content for the page templates. All of it belongs to a fictional workspace called Northwind. */
export const throughput = [['Jul', 34, 28], ['Aug', 41, 36], ['Sep', 38, 40], ['Oct', 52, 47], ['Nov', 58, 49], ['Dec', 63, 60]].map(([month, opened, closed]) => ({ month, opened, closed }));
export const throughputSeries = [{ key: 'opened', label: 'Opened' }, { key: 'closed', label: 'Closed' }];
export const activity = [
  { id: '1', title: 'Billing migration moved to review', description: 'Jonas Weber', time: '9:42 AM', status: 'current' as const },
  { id: '2', title: 'Icon guidelines approved', description: 'Marta Oliveira', time: '8:15 AM', status: 'complete' as const },
  { id: '3', title: '12 interviews added to Churn interviews', description: 'Priya Nair', time: 'Yesterday', status: 'complete' as const },
  { id: '4', title: 'Partner portal archived', description: 'Leo Martins', time: 'Dec 2', status: 'complete' as const },
];
export const visits: Record<string, { day: string; current: number; previous: number }[]> = {
  '7': [['Mon', 1840, 1610], ['Tue', 2110, 1720], ['Wed', 2260, 1890], ['Thu', 2040, 1930], ['Fri', 1980, 1700], ['Sat', 1120, 980], ['Sun', 1210, 1040]].map(([day, current, previous]) => ({ day: String(day), current: Number(current), previous: Number(previous) })),
  '28': [['Week 1', 11200, 10100], ['Week 2', 12100, 10900], ['Week 3', 11800, 11300], ['Week 4', 12560, 10870]].map(([day, current, previous]) => ({ day: String(day), current: Number(current), previous: Number(previous) })),
};
export const visitSeries = [{ key: 'current', label: 'This period' }, { key: 'previous', label: 'Previous period' }];
export const sources = [['Search', 46], ['Direct', 27], ['Referral', 16], ['Social', 11]] as [string, number][];
export const topPages = [
  { id: '/pricing', views: 8420, time: '1m 48s', exit: 24 }, { id: '/product', views: 7310, time: '2m 12s', exit: 31 }, { id: '/guides/start', views: 5180, time: '4m 05s', exit: 18 }, { id: '/blog/retention', views: 3960, time: '3m 21s', exit: 52 }, { id: '/careers', views: 1240, time: '0m 58s', exit: 61 },
];
