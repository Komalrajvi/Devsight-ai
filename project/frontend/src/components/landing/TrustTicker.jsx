const ITEMS = [
  '12,400+ repositories analyzed', '2.1M commits scored', '340K LeetCode problems tracked',
  '98.4% weekly retention', '4.9/5 average rating',
];

export default function TrustTicker() {
  const row = (key) => (
    <span className="flex gap-16" key={key}>
      {ITEMS.map((t, i) => (
        <span key={i} className="flex gap-16"><span>{t}</span>{i < ITEMS.length - 1 && <span>·</span>}</span>
      ))}
    </span>
  );
  return (
    <section className="border-y border-hair py-6 overflow-hidden">
      <div className="flex whitespace-nowrap w-max font-mono text-sm text-faint gap-16 px-8 animate-[ticker_28s_linear_infinite] hover:[animation-play-state:paused]"
          style={{ animation: 'ticker 28s linear infinite' }}>
        {row('a')}
        {row('b')}
      </div>
      <style>{`@keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
    </section>
  );
}
