import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function LanguageBarChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} layout="vertical" margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
        <CartesianGrid stroke="rgba(255,255,255,.06)" horizontal={false} />
        <XAxis type="number" stroke="#6b6b6b" fontSize={12} tickLine={false} axisLine={false} />
        <YAxis type="category" dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} width={90} />
        <Tooltip
          contentStyle={{ background: '#131313', border: '1px solid rgba(255,255,255,.08)', borderRadius: 12, fontSize: 12 }}
          cursor={{ fill: 'rgba(255,255,255,.04)' }}
        />
        <Bar dataKey="value" fill="#ffffff" radius={[0, 6, 6, 0]} animationDuration={1000} />
      </BarChart>
    </ResponsiveContainer>
  );
}
