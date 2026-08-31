import Card from '../ui/Card';

export default function StatCard({ label, value, sublabel, icon: Icon }) {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs font-mono uppercase tracking-wider text-muted">{label}</p>
        {Icon && <Icon size={16} className="text-faint" />}
      </div>
      <p className="text-3xl font-extrabold">{value}</p>
      {sublabel && <p className="text-xs text-muted mt-1">{sublabel}</p>}
    </Card>
  );
}
