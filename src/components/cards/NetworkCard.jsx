import { Building2, LocateFixed, MapPinned, Router, ShieldEllipsis } from 'lucide-react';
import Card from '../ui/Card';
import DetailField from '../ui/DetailField';

const NetworkCard = ({ data }) => {
  if (!data) {
    return (
      <Card title="Network Profile" icon={Router}>
        <p className="text-sm leading-6 text-slate-300">
          No primary IP profile was available for this lookup. That can happen when the domain has no direct `A` or `AAAA` answer, or when the IP enrichment service could not respond.
        </p>
      </Card>
    );
  }

  const coordinates =
    data.latitude != null && data.longitude != null ? `${data.latitude}, ${data.longitude}` : null;
  const location = [data.city, data.region, data.country].filter(Boolean).join(', ') || null;
  const timezoneSummary =
    [data.timezoneName, data.utcOffset ? `UTC${data.utcOffset}` : null, data.timezoneAbbr]
      .filter(Boolean)
      .join(' • ') || data.timezone;
  const routingDetails = [data.asn ? `AS${data.asn}` : null, data.route, data.connectionType]
    .filter(Boolean)
    .join(' • ');

  return (
    <Card title="Network Profile" icon={Router}>
      <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-cyan-300/15 bg-cyan-300/10 p-4">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100/80">
            <Router size={14} />
            <span>Primary IP</span>
          </div>
          <div className="font-mono text-lg font-semibold text-white">{data.ip}</div>
        </div>
        <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            <Building2 size={14} />
            <span>Network Owner</span>
          </div>
          <div className="text-sm font-medium text-white">{data.organization || 'Unavailable'}</div>
        </div>
        <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            <ShieldEllipsis size={14} />
            <span>Routing</span>
          </div>
          <div className="text-sm font-medium text-white">{routingDetails || 'Unavailable'}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <DetailField label="Location" value={location} />
        <DetailField label="Continent" value={data.continent} />
        <DetailField label="Timezone" value={timezoneSummary} />
        <DetailField label="Local Time" value={data.currentTime} />
        <DetailField label="Coordinates" value={coordinates} mono />
        <DetailField label="Postal Code" value={data.postalCode} />
        <DetailField label="Country Code" value={data.countryCode} />
        <DetailField label="ISP Domain" value={data.organizationDomain} mono />
        <DetailField label="ISP Name" value={data.isp} />
        <DetailField label="Capital" value={data.capital} />
      </div>

      {coordinates ? (
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(coordinates)}`}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 transition hover:text-cyan-100"
        >
          <MapPinned size={16} />
          <span>Open approximate location</span>
          <LocateFixed size={16} />
        </a>
      ) : null}
    </Card>
  );
};

export default NetworkCard;
