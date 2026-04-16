import { AlertTriangle, Database } from 'lucide-react';
import OverviewCard from '../cards/OverviewCard';
import DNSCard from '../cards/DNSCard';
import NetworkCard from '../cards/NetworkCard';
import RegistrationCard from '../cards/RegistrationCard';
import MailSecurityCard from '../cards/MailSecurityCard';
import LoadingCard from '../ui/LoadingCard';

const EmptyState = () => (
  <div className="mx-auto mt-12 max-w-4xl rounded-[2rem] border border-white/10 bg-white/5 p-10 text-center shadow-2xl shadow-sky-950/20 backdrop-blur-xl">
    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-3xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-200">
      <Database size={28} />
    </div>
    <h2 className="text-3xl font-extrabold tracking-tight text-white">Lookup a domain to load live registry and DNS data.</h2>
    <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-300">
      The dashboard only shows verifiable data fetched at request time: DNS answers, RDAP registration details, and IP/ASN location for the primary address when available.
    </p>
  </div>
);

const ErrorState = ({ error }) => (
  <div className="mx-auto mt-12 max-w-3xl rounded-[2rem] border border-rose-500/20 bg-rose-500/10 p-10 text-center shadow-2xl shadow-rose-950/20 backdrop-blur-xl">
    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-3xl border border-rose-400/20 bg-rose-400/10 text-rose-200">
      <AlertTriangle size={28} />
    </div>
    <h2 className="text-3xl font-extrabold tracking-tight text-white">Lookup failed</h2>
    <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-rose-100/80">{error}</p>
  </div>
);

const LoadingState = () => (
  <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
    <LoadingCard className="lg:col-span-2" rows={6} dense />
    <LoadingCard rows={3} />
    <LoadingCard rows={6} dense />
    <LoadingCard rows={5} dense />
    <LoadingCard rows={6} dense />
  </div>
);

const Dashboard = ({ data, isLoading, error }) => {
  if (error) {
    return <ErrorState error={error} />;
  }

  if (isLoading) {
    return <LoadingState />;
  }

  if (!data) {
    return <EmptyState />;
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <OverviewCard data={data.summary} />
      <MailSecurityCard dns={data.dns} registration={data.registration} />
      <DNSCard data={data.dns} />
      <RegistrationCard data={data.registration} />
      <NetworkCard data={data.network} />
    </div>
  );
};

export default Dashboard;
