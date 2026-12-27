export interface Project { id: string; name: string; team: string; status: 'Active' | 'Review' | 'Archived'; budget: number; owner: string }
export const teams = ['Brand', 'Mobile', 'Platform', 'Research'];
export const projects: Project[] = ([
  ['Onboarding refresh', 'Mobile', 'Active', 18, 'Aiko Tanaka'], ['Billing migration', 'Platform', 'Review', 64, 'Jonas Weber'], ['Icon guidelines', 'Brand', 'Active', 9, 'Marta Oliveira'], ['Churn interviews', 'Research', 'Active', 12, 'Priya Nair'],
  ['Offline mode', 'Mobile', 'Active', 42, 'Leo Martins'], ['Annual report site', 'Brand', 'Review', 31, 'Chloe Dubois'], ['Search relevance', 'Platform', 'Active', 55, 'Jonas Weber'], ['Accessibility audit', 'Research', 'Archived', 16, 'Priya Nair'],
  ['Push preferences', 'Mobile', 'Review', 14, 'Aiko Tanaka'], ['Partner portal', 'Platform', 'Archived', 78, 'Leo Martins'], ['Illustration library', 'Brand', 'Active', 22, 'Chloe Dubois'], ['Pricing survey', 'Research', 'Review', 7, 'Marta Oliveira'],
] as [string, string, Project['status'], number, string][]).map(([name, team, status, budget, owner], i) => ({ id: `PRJ-${101 + i}`, name, team, status, budget: budget * 1000, owner }));

export interface Member { id: string; name: string; email: string; role: 'Admin' | 'Editor' | 'Viewer'; status: 'Active' | 'Invited' | 'Suspended'; lastSeen: string }
export const members: Member[] = ([
  ['Marta Oliveira', 'Admin', 'Active', '2 minutes ago'], ['Jonas Weber', 'Editor', 'Active', '1 hour ago'], ['Aiko Tanaka', 'Editor', 'Active', 'Yesterday'], ['Priya Nair', 'Viewer', 'Invited', 'Never'], ['Leo Martins', 'Editor', 'Active', '3 days ago'],
  ['Chloe Dubois', 'Viewer', 'Suspended', 'Oct 2'], ['Tomas Novak', 'Editor', 'Active', '5 hours ago'], ['Sara Lindqvist', 'Admin', 'Active', 'Just now'], ['Mateo Garcia', 'Viewer', 'Active', 'Last week'], ['Hannah Cole', 'Editor', 'Invited', 'Never'],
  ['Yusuf Demir', 'Viewer', 'Active', '2 days ago'], ['Ines Carvalho', 'Editor', 'Active', 'Yesterday'], ['Noah Fischer', 'Viewer', 'Suspended', 'Sep 18'], ['Lin Zhao', 'Editor', 'Active', '4 hours ago'],
] as [string, Member['role'], Member['status'], string][]).map(([name, role, status, lastSeen], i) => ({ id: `USR-${201 + i}`, name, role, status, lastSeen, email: `${name.toLowerCase().replace(' ', '.')}@northwind.example` }));
export const memberTone = { Active: 'success', Invited: 'information', Suspended: 'neutral' } as const;
export const projectTone = { Active: 'success', Review: 'warning', Archived: 'neutral' } as const;
export const roles = ['Admin', 'Editor', 'Viewer'].map((r) => ({ value: r, label: r }));
