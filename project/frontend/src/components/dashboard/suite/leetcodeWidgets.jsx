import Card from '../../ui/Card';

export function DSAWeaknessHeatmap({ topics = [] }) {
  if (!topics.length) return <p className="text-muted text-sm">No tag data yet.</p>;
  return (
    <div className="space-y-2.5">
      {topics.map((t) => (
        <div key={t.topic}>
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-muted">{t.topic}</span>
            <span className="font-mono text-faint">{t.solved} solved</span>
          </div>
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${t.strength}%`, background: t.strength < 30 ? '#ffffff' : t.strength < 60 ? '#9ca3af' : '#4a4a4a' }} />
          </div>
        </div>
      ))}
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

export function MockInterviewSimulator({ suggestions = [] }) {
  if (!suggestions.length) return <p className="text-muted text-sm">Solve a few problems to get personalized suggestions.</p>;
  return (
    <div className="space-y-3">
      {suggestions.map((s, i) => (
        <div key={i} className="flex items-start gap-3 border-b border-hair last:border-0 pb-3 last:pb-0">
          <span className="w-6 h-6 rounded-full bg-white text-black text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
          <p className="text-sm text-muted">{s.suggestion}</p>
        </div>
      ))}
    </div>
  );
}
