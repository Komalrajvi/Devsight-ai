import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function CommitsChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid stroke="rgba(255,255,255,.06)" vertical={false} />
        <XAxis dataKey="label" stroke="#6b6b6b" fontSize={12} tickLine={false} axisLine={false} />
        <YAxis stroke="#6b6b6b" fontSize={12} tickLine={false} axisLine={false} />
        <Tooltip
          contentStyle={{ background: '#131313', border: '1px solid rgba(255,255,255,.08)', borderRadius: 12, fontSize: 12 }}
          labelStyle={{ color: '#9ca3af' }}
          itemStyle={{ color: '#fff' }}
        />
        <Line type="monotone" dataKey="commits" stroke="#ffffff" strokeWidth={2.5} dot={false} isAnimationActive animationDuration={1200} />
      </LineChart>
    </ResponsiveContainer>
  );
}
