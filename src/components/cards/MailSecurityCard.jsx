import { MailCheck, ShieldCheck, ShieldQuestion } from 'lucide-react';
import Card from '../ui/Card';
import DetailField from '../ui/DetailField';

const MailRow = ({ label, record, present }) => (
  <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
    <div className="mb-3 flex items-center justify-between gap-3">
      <div className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">{label}</div>
      <div className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${present ? 'border-emerald-400/25 bg-emerald-400/10 text-emerald-200' : 'border-amber-400/25 bg-amber-400/10 text-amber-100'}`}>
        {present ? <ShieldCheck size={14} /> : <ShieldQuestion size={14} />}
        <span>{present ? 'Present' : 'Missing'}</span>
      </div>
    </div>
    <DetailField label={`${label} record`} value={record?.value} mono emptyLabel="No record returned." className="border-white/8 bg-slate-950/60 p-3" />
  </div>
);

const MailSecurityCard = ({ dns, registration }) => (
  <Card title="Mail & Trust Signals" icon={MailCheck}>
    <div className="space-y-4">
      <MailRow label="SPF" record={dns.mailSecurity.spf} present={Boolean(dns.mailSecurity.spf)} />
      <MailRow label="DMARC" record={dns.mailSecurity.dmarc} present={Boolean(dns.mailSecurity.dmarc)} />

      <DetailField
        label="Nameserver Source"
        value={
          registration?.nameservers?.length
            ? registration.nameservers
            : dns.records.ns.map((record) => record.value)
        }
        emptyLabel="Unavailable"
      />
    </div>
  </Card>
);

export default MailSecurityCard;
