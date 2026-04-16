import { useState } from 'react';
import SearchBar from './components/layout/SearchBar';
import Dashboard from './components/layout/Dashboard';
import { fetchDomainInfo } from './services/domainService';

function App() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (domain) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await fetchDomainInfo(domain);
      setData(result);
    } catch (err) {
      setError(err.message || 'The domain lookup could not be completed.');
      setData(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-dashboard-bg text-white selection:bg-cyan-300/30 selection:text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute inset-x-0 top-[-12rem] mx-auto h-[28rem] w-[28rem] rounded-full bg-cyan-300/18 blur-[140px]" />
        <div className="absolute bottom-[-14rem] left-[-8rem] h-[24rem] w-[24rem] rounded-full bg-emerald-300/12 blur-[120px]" />
        <div className="absolute right-[-6rem] top-1/3 h-[22rem] w-[22rem] rounded-full bg-sky-500/12 blur-[110px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.12]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 pb-16 sm:px-8">
        <header className="pt-16 text-center sm:pt-24">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-cyan-300/15 bg-cyan-300/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-100">
            Live domain lookup
          </div>

          <h1 className="mx-auto mt-6 max-w-4xl text-balance text-5xl font-extrabold tracking-[-0.05em] text-white sm:text-7xl lg:text-8xl">
            Domain Atlas
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-pretty text-base leading-7 text-slate-300 sm:text-lg">
            Inspect a domain using live DNS answers, current RDAP registration data, and IP-level network context. No mock metrics, no invented hosting claims, and no leftover template branding.
          </p>
        </header>

        <SearchBar onSearch={handleSearch} isLoading={isLoading} />

        <div className="mt-12 w-full">
          <Dashboard data={data} isLoading={isLoading} error={error} />
        </div>

        <footer className="mt-auto pt-12 text-sm leading-6 text-slate-400">
          <div className="rounded-[1.75rem] border border-white/10 bg-white/5 px-6 py-5 backdrop-blur-xl">
            Data sources: Google Public DNS JSON DoH, IANA RDAP bootstrap plus authoritative RDAP servers, and IPWho IP geolocation for the selected primary address.
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
