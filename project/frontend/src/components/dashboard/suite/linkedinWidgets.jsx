import { useState } from 'react';
import { HiOutlineClipboardCopy } from 'react-icons/hi';
import toast from 'react-hot-toast';

export function ProfileGapAlert({ gaps = [] }) {
  if (!gaps.length) return <p className="text-muted text-sm">No gaps found — your LinkedIn skills already cover your GitHub languages.</p>;
  return (
    <div className="flex flex-wrap gap-2">
      {gaps.map((g) => (
        <span key={g} className="text-xs font-mono bg-white/10 border border-hair rounded-full px-3 py-1.5">{g} missing from LinkedIn</span>
      ))}
    </div>
  );
}

export function AISummaryDraft({ draft }) {
  const [copied, setCopied] = useState(false);
  if (!draft) return null;
  return (
    <div>
      <p className="text-sm text-muted leading-relaxed mb-4">{draft}</p>
      <button
        onClick={() => { navigator.clipboard.writeText(draft); setCopied(true); toast.success('Copied to clipboard'); setTimeout(() => setCopied(false), 2000); }}
        className="flex items-center gap-2 text-xs font-mono bg-card2 border border-hair rounded-full px-3 py-1.5 hover:border-white/30 transition-colors"
      >
        <HiOutlineClipboardCopy size={14} /> {copied ? 'Copied' : 'Copy draft'}
      </button>
    </div>
  );
}

export function UnavailableFeaturesNote({ items = [] }) {
  if (!items.length) return null;
  return (
    <div className="space-y-1.5">
      {items.map((u) => (
        <p key={u.feature} className="text-xs text-faint">
          <span className="font-mono uppercase tracking-wider">Unavailable</span> — {u.message}
        </p>
      ))}
    </div>
  );
}

export function KeywordOptimizationTool({ keywords = [] }) {
  if (!keywords.length) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {keywords.map((k) => <span key={k} className="text-xs font-mono bg-card2 border border-hair rounded-full px-3 py-1.5 text-muted">{k}</span>)}
    </div>
  );
}
