import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

function normalizeValue(value) {
  if (value == null || value === '') {
    return null;
  }

  if (Array.isArray(value)) {
    const items = value.filter(Boolean);
    return items.length ? items : null;
  }

  return value;
}

const ExpandableText = ({ value, mono = false, emptyLabel = 'Unavailable' }) => {
  const [expanded, setExpanded] = useState(false);
  const normalized = normalizeValue(value);

  if (!normalized) {
    return <div className="text-sm font-medium text-slate-400">{emptyLabel}</div>;
  }

  if (Array.isArray(normalized)) {
    return (
      <div className="flex flex-wrap gap-2">
        {normalized.map((item) => (
          <span
            key={item}
            className="max-w-full rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 text-xs font-semibold text-cyan-100"
            title={item}
          >
            <span className="block max-w-full truncate">{item}</span>
          </span>
        ))}
      </div>
    );
  }

  const text = String(normalized);
  const isLong = text.length > 96 || text.includes('\n');

  return (
    <div className="space-y-2">
      <div
        className={twMerge(
          'text-sm font-medium text-white break-words',
          mono ? 'font-mono text-cyan-100' : '',
          !expanded && isLong ? 'line-clamp-3' : ''
        )}
        title={text}
      >
        {text}
      </div>

      {isLong ? (
        <button
          type="button"
          onClick={() => setExpanded((current) => !current)}
          className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200 transition hover:text-cyan-100"
        >
          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          <span>{expanded ? 'Show less' : 'Show more'}</span>
        </button>
      ) : null}
    </div>
  );
};

const DetailField = ({ label, value, mono = false, emptyLabel, className }) => (
  <div className={twMerge('rounded-2xl border border-white/8 bg-white/5 p-4', className)}>
    <div className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{label}</div>
    <ExpandableText value={value} mono={mono} emptyLabel={emptyLabel} />
  </div>
);

export default DetailField;
