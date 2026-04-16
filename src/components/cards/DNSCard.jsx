import { Server } from 'lucide-react';
import Card from '../ui/Card';
import DetailField from '../ui/DetailField';

const GROUPS = [
  ['A', 'a'],
  ['AAAA', 'aaaa'],
  ['CNAME', 'cname'],
  ['MX', 'mx'],
  ['NS', 'ns'],
  ['TXT', 'txt'],
];

const RecordGroup = ({ label, records }) => (
  <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
    <div className="mb-3 flex items-center justify-between gap-3">
      <div className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">{label}</div>
      <div className="rounded-full border border-white/10 bg-slate-950/60 px-3 py-1 text-xs font-semibold text-slate-300">
        {records?.length || 0} returned
      </div>
    </div>
    <div className="space-y-2">
      {records?.length ? (
        records.map((record) => (
          <DetailField
            key={`${label}-${record.value}-${record.ttl}`}
            label={`TTL ${record.ttl}s`}
            value={record.value}
            mono
            className="bg-slate-950/60"
          />
        ))
      ) : (
        <div className="text-sm text-slate-400">No records returned.</div>
      )}
    </div>
  </div>
);

const DNSCard = ({ data }) => (
  <Card title="DNS Records" icon={Server}>
    <div className="mb-5 flex items-center gap-3 text-sm text-slate-300">
      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Status: {data.statusLabel}</span>
      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Code: {data.statusCode}</span>
      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
        DNSSEC: {data.dnssecValidated ? 'validated by resolver' : 'not validated'}
      </span>
    </div>
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
      {GROUPS.map(([label, key]) => (
        <RecordGroup key={key} label={label} records={data.records[key]} />
      ))}
    </div>
  </Card>
);

export default DNSCard;
