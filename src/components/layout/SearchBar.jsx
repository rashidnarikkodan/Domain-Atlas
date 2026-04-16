import { useState } from 'react';
import { Globe2, LoaderCircle, Search } from 'lucide-react';

const SearchBar = ({ onSearch, isLoading }) => {
  const [domain, setDomain] = useState('openai.com');

  function handleSubmit(event) {
    event.preventDefault();

    if (!domain.trim() || isLoading) {
      return;
    }

    onSearch(domain);
  }

  return (
    <form onSubmit={handleSubmit} className="relative z-10 mx-auto mt-8 flex w-full max-w-3xl flex-col gap-3">
      <label htmlFor="domain" className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
        Domain
      </label>
      <div className="flex flex-col gap-3 rounded-[1.75rem] border border-white/10 bg-slate-950/70 p-3 shadow-[0_30px_80px_-40px_rgba(34,211,238,0.45)] backdrop-blur-xl sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-3 rounded-[1.15rem] border border-white/8 bg-white/5 px-4 py-3">
          <Globe2 className="shrink-0 text-cyan-200" size={18} />
          <input
            id="domain"
            type="text"
            inputMode="url"
            autoComplete="off"
            spellCheck="false"
            placeholder="example.com"
            value={domain}
            onChange={(event) => setDomain(event.target.value)}
            className="min-w-0 flex-1 bg-transparent text-base font-medium text-white outline-none placeholder:text-slate-500"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading || !domain.trim()}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-[1.15rem] bg-cyan-300 px-5 font-semibold text-slate-950 transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? <LoaderCircle className="animate-spin" size={18} /> : <Search size={18} />}
          <span>{isLoading ? 'Fetching' : 'Inspect domain'}</span>
        </button>
      </div>

      <p className="text-sm leading-6 text-slate-400">
        Enter a hostname only. The app normalizes the input and then queries live DNS, RDAP, and IP intelligence endpoints.
      </p>
    </form>
  );
};

export default SearchBar;
