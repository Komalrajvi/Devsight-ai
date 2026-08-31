import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import Card from '../../ui/Card';

const GRADE_COLOR = { A: '#ffffff', B: '#d4d4d4', C: '#9ca3af', D: '#6b6b6b', F: '#4a4a4a' };
const SHADES = ['#ffffff', '#d4d4d4', '#b3b3b3', '#9ca3af', '#8a8a8a', '#6b6b6b', '#565656', '#3f3f3f'];

export function RepositoryImpactTable({ rows = [] }) {
  if (!rows.length) return <p className="text-muted text-sm">No public repositories found.</p>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs font-mono uppercase tracking-wider text-muted border-b border-hair">
            <th className="pb-2 pr-4">Repo</th>
            <th className="pb-2 pr-4">Impact</th>
            <th className="pb-2 pr-4">Readiness</th>
            <th className="pb-2">Stars / Forks</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name} className="border-b border-hair last:border-0">
              <td className="py-2.5 pr-4"><a href={r.url} target="_blank" rel="noreferrer" className="font-medium hover:underline">{r.name}</a></td>
              <td className="py-2.5 pr-4 font-mono">{r.impactScore}</td>
              <td className="py-2.5 pr-4 font-mono">{r.readinessScore}%</td>
              <td className="py-2.5 font-mono text-muted">★{r.stars} · ⑂{r.forks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AICodeQualityAudit({ rows = [] }) {
  if (!rows.length) return <p className="text-muted text-sm">Nothing to audit yet.</p>;
  return (
    <div className="space-y-3">
      {rows.map((r) => (
        <div key={r.name} className="flex items-center justify-between border-b border-hair last:border-0 pb-3 last:pb-0">
          <p className="text-sm font-medium truncate pr-3">{r.name}</p>
          <div className="flex items-center gap-4 text-xs font-mono shrink-0">
            <span title="Documentation" style={{ color: GRADE_COLOR[r.documentationGrade] }}>Docs {r.documentationGrade}</span>
            <span title="Test signal" style={{ color: GRADE_COLOR[r.testSignalGrade] }}>Tests {r.testSignalGrade}</span>
            <span className="w-6 h-6 rounded-full flex items-center justify-center bg-white/10 font-bold" style={{ color: GRADE_COLOR[r.overallGrade] }}>{r.overallGrade}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function TrueTechStackChart({ data = [] }) {
  if (!data.length) return <p className="text-muted text-sm">No language data yet.</p>;
  return (
    <div className="flex items-center gap-6">
      <ResponsiveContainer width="50%" height={180}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={45} outerRadius={75} paddingAngle={2} animationDuration={900}>
            {data.map((_, i) => <Cell key={i} fill={SHADES[i % SHADES.length]} />)}
          </Pie>
          <Tooltip contentStyle={{ background: '#131313', border: '1px solid rgba(255,255,255,.08)', borderRadius: 12, fontSize: 12 }} />
        </PieChart>
      </ResponsiveContainer>
      <div className="space-y-2 text-xs font-mono">
        {data.map((d, i) => (
          <div key={d.name} className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: SHADES[i % SHADES.length] }} />
            <span className="text-muted">{d.name}</span>
            <span className="text-faint">{d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProductionReadinessMeter({ readiness }) {
  if (!readiness) return null;
  return (
    <Card className="p-6">
      <p className="text-xs font-mono uppercase tracking-wider text-muted mb-4">Production readiness</p>
      <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-3">
        <div className="h-full bg-white rounded-full transition-all duration-1000" style={{ width: `${readiness.percent}%` }} />
      </div>
      <p className="text-sm text-muted">{readiness.readyRepos} of {readiness.totalRepos} repos are deployment-ready ({readiness.percent}%)</p>
    </Card>
  );
}
