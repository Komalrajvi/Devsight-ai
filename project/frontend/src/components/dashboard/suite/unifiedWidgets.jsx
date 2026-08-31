import { motion } from 'framer-motion';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from 'recharts';
import { HiOutlineRefresh, HiOutlineDownload, HiCheckCircle, HiOutlineMinusCircle } from 'react-icons/hi';
import Card from '../../ui/Card';
import { fadeUp } from '../../../animations/variants';

export function SkillMatrixWheel({ data = [] }) {
  if (!data.length) return <p className="text-muted text-sm">Connect GitHub to see your skill matrix.</p>;
  return (
    <ResponsiveContainer width="100%" height={260}>
      <RadarChart data={data} outerRadius="75%">
        <PolarGrid stroke="rgba(255,255,255,.1)" />
        <PolarAngleAxis dataKey="skill" tick={{ fill: '#9ca3af', fontSize: 12 }} />
        <Radar dataKey="value" stroke="#ffffff" fill="#ffffff" fillOpacity={0.25} strokeWidth={2} animationDuration={1000} />
      </RadarChart>
    </ResponsiveContainer>
  );
}

const STATUS_LABEL = {
  synced: 'Synced',
  connected: 'Connected',
  needs_auth: 'Needs authentication',
  unavailable: 'Unavailable',
  error: 'Error',
  disconnected: 'Not connected',
};

export function PlatformStatusCards({ platforms = [], onSync, syncingPlatform }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
      {platforms.map((p, i) => {
        const isSyncing = syncingPlatform === p.key;
        const label = isSyncing ? 'Syncing…' : STATUS_LABEL[p.status] || p.status;
        return (
          <motion.div key={p.platform} custom={i} variants={fadeUp} initial="hidden" animate="show">
            <Card className="p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold">{p.platform}</p>
                {p.connected ? <HiCheckCircle className="text-white" size={16} /> : <HiOutlineMinusCircle className="text-faint" size={16} />}
              </div>
              <p className="text-xs font-mono text-faint">
                {p.status === 'synced' && p.lastSynced
                  ? `Synced ${new Date(p.lastSynced).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
                  : label}
              </p>
              {p.message && <p className="text-xs text-faint mt-1">{p.message}</p>}
              {onSync && p.connected && (
                <button
                  onClick={() => onSync(p.key)}
                  disabled={isSyncing}
                  className="mt-3 flex items-center gap-1.5 text-xs font-medium text-muted hover:text-white transition-colors disabled:opacity-50"
                >
                  <HiOutlineRefresh size={13} className={isSyncing ? 'animate-spin' : ''} /> {isSyncing ? 'Syncing' : 'Sync now'}
                </button>
              )}
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}

export function UnifiedActivityFeed({ items = [] }) {
  if (!items.length) return <p className="text-muted text-sm">No recent activity yet — connect a platform to populate this feed.</p>;
  return (
    <div className="space-y-0">
      {items.map((item, i) => (
        <div key={i} className="flex items-start gap-3 py-3 border-b border-hair last:border-0">
          <span className="w-1.5 h-1.5 rounded-full bg-white mt-2 shrink-0" />
          <div className="min-w-0">
            <p className="text-sm truncate">{item.label}</p>
            <p className="text-xs text-faint font-mono mt-0.5">{new Date(item.at).toLocaleString()}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function QuickActionsPanel({ onRefresh, onExport }) {
  return (
    <div className="flex flex-wrap gap-3">
      <button onClick={onRefresh} className="flex items-center gap-2 text-sm font-medium bg-card2 border border-hair rounded-full px-4 py-2 hover:border-white/30 transition-colors">
        <HiOutlineRefresh size={16} /> Refresh data
      </button>
      <button onClick={onExport} className="flex items-center gap-2 text-sm font-medium bg-card2 border border-hair rounded-full px-4 py-2 hover:border-white/30 transition-colors">
        <HiOutlineDownload size={16} /> Export report
      </button>
    </div>
  );
}
