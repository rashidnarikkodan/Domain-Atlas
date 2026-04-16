import { Stamp } from 'lucide-react';
import Card from '../ui/Card';
import DetailField from '../ui/DetailField';

const formatDate = (value) => (value ? new Date(value).toLocaleString() : null);

const RegistrationCard = ({ data }) => {
  if (!data) {
    return (
      <Card title="Registration" icon={Stamp}>
        <p className="text-sm leading-6 text-slate-300">
          Registration data was not returned for this domain. Some registries do not expose RDAP cleanly to browser clients, so the DNS results are shown without fabricated WHOIS placeholders.
        </p>
      </Card>
    );
  }

  return (
    <Card title="Registration" icon={Stamp}>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <DetailField label="Registrar" value={data.registrar} />
        <DetailField label="Handle" value={data.handle} mono />
        <DetailField label="Registered" value={formatDate(data.creationDate)} />
        <DetailField label="Updated" value={formatDate(data.updatedDate)} />
        <DetailField label="Expires" value={formatDate(data.expiryDate)} />
        <DetailField label="DNSSEC" value={data.dnssecSigned == null ? null : data.dnssecSigned ? 'Signed delegation' : 'Unsigned delegation'} />
      </div>

      <div className="mt-5">
        <DetailField label="Nameservers" value={data.nameservers} emptyLabel="No nameservers returned." />
      </div>

      <div className="mt-5 rounded-2xl border border-white/8 bg-white/5 p-4">
        <div className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Status Codes</div>
        <div className="flex flex-wrap gap-2">
          {data.status?.length ? data.status.map((status) => (
            <span key={status} className="rounded-full border border-cyan-300/15 bg-cyan-300/10 px-3 py-1 text-xs font-semibold text-cyan-100">
              {status}
            </span>
          )) : <span className="text-sm text-slate-300">No status values returned.</span>}
        </div>
      </div>
    </Card>
  );
};

export default RegistrationCard;
