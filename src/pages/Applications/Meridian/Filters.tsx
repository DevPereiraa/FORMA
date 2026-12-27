import { Button, DatePicker, MultiSelect, Select } from '@/components-library/ui';
import { channels, regions } from '@/mocks/meridian';
import { presets, type Report } from './useReport';

export function Filters({ report }: { report: Report }) {
  return (
    <div className="m-filters">
      <Select label="Period" value={report.preset} onChange={(v) => { if (v !== 'custom') report.setPreset(v); }} options={[...presets, ...(report.preset === 'custom' ? [{ value: 'custom', label: 'Custom period' }] : [])]} />
      <DatePicker label="Dates" variant="range" value={report.filters.period} onChange={report.setPeriod} />
      <Select label="Region" value={report.filters.region} onChange={report.setRegion} options={[{ value: 'all', label: 'All regions' }, ...regions.map((r) => ({ value: r, label: r }))]} />
      <MultiSelect label="Channels" value={report.filters.channels} onChange={report.setChannels} placeholder="All channels" options={channels.map((c) => ({ value: c, label: c }))} />
      {report.changed && <Button variant="ghost" icon="RotateCcw" onClick={report.reset}>Reset</Button>}
    </div>
  );
}
