export default function Loader({ label = 'Loading' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-muted font-mono text-sm">
      <span className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
      {label}...
    </div>
  );
}
