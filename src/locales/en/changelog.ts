export type ChangeKind = 'added' | 'updated' | 'fixed' | 'deprecated';
export const changelog = {
  title: 'Changelog', intro: 'What changed in each version, and what to do about it.', filter: 'Type of change', latest: 'Latest', empty: 'No changes of this type.',
  kinds: { added: 'Added', updated: 'Updated', fixed: 'Fixed', deprecated: 'Deprecated' },
  releases: {
    '1.4.0': { title: 'Applied products', items: ['Chart, Stat, Stepper and Tab Bar join the library.', 'Three products built only with library components.', 'Button and Input use the new semantic state tokens.', 'Focus ring no longer gets cut off inside tables.'] },
    '1.3.0': { title: 'Inspection and theming', items: ['Dark theme with its own surfaces and elevation.', 'Text component covers every type style.', 'Select, Table and Date Picker have complete keyboard support.', 'The outline prop of Icon Button is replaced by the secondary variant.'] },
    '1.2.0': { title: 'Overlays and flows', items: ['Drawer, Context Menu, Timeline and File Upload.', 'Search & Filtering and Multi-step Form patterns.', 'Dialog no longer closes when the backdrop is clicked.', 'Toast respects the reduced motion setting.'] },
    '1.1.0': { title: 'Navigation and accessibility', items: ['Sidebar, Top Navigation, Breadcrumbs and Pagination.', 'Typography tokens with tighter spacing in large titles.', 'Higher contrast in secondary and tertiary text.', 'Arrow keys work in Tabs with disabled items.'] },
    '1.0.0': { title: 'Initial release', items: ['Foundations established: color, type, spacing, radius, shadow and motion.', 'Core components published.', 'First interaction patterns released.'] },
  } as Record<string, { title: string; items: string[] }>,
};
