import { Globe2, ShieldCheck, ShieldX } from 'lucide-react';
import Card from '../ui/Card';
import DetailField from '../ui/DetailField';

const BoolBadge = ({ label, enabled }) => (
  <div className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${enabled ? 'border-emerald-400/25 bg-emerald-400/10 text-emerald-200' : 'border-amber-400/25 bg-amber-400/10 text-amber-100'}`}>
    {enabled ? <ShieldCheck size={14} /> : <ShieldX size={14} />}
    <span>{label}</span>
  </div>
);

const OverviewCard = ({ data }) => (
  <Card title="Summary" icon={Globe2} className="lg:col-span-2">
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 rounded-[1.5rem] border border-cyan-400/15 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.2),transparent_55%),rgba(255,255,255,0.04)] p-6">
        <div className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-100/80">Project Name</div>
        <div className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Domain Atlas</div>
        <div className="text-sm leading-6 text-slate-300">
          A focused domain inspection dashboard that surfaces only current DNS, registration, and network data that can be fetched live.
        </div>
        <div className="flex flex-wrap gap-2">
          <BoolBadge label={data.dnssecValidated ? 'DNSSEC validated' : 'DNSSEC not validated'} enabled={data.dnssecValidated} />
          <BoolBadge label={data.hasSpf ? 'SPF record present' : 'No SPF record'} enabled={data.hasSpf} />
          <BoolBadge label={data.hasDmarc ? 'DMARC record present' : 'No DMARC record'} enabled={data.hasDmarc} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <DetailField label="Domain" value={data.domain} mono />
        <DetailField label="Primary Address" value={data.primaryAddress} mono />
        <DetailField label="Primary IP Location" value={data.location} />
        <DetailField label="Registrar" value={data.registrar} />
        <DetailField label="Nameservers" value={data.nameserverCount ? `${data.nameserverCount} listed` : null} />
        <DetailField label="Fetched At" value={new Date(data.lookedUpAt).toLocaleString()} />
      </div>
    </div>
  </Card>
);

export default OverviewCard;
