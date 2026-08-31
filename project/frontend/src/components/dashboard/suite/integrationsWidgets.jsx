import { Link } from 'react-router-dom';
import { HiCheckCircle, HiOutlineMinusCircle, HiOutlinePencil } from 'react-icons/hi';
import Card from '../../ui/Card';
import Toggle from '../../ui/Toggle';

export function OAuthCredentialsManager({ connections = {} }) {
  const rows = Object.entries(connections);
  return (
    <div className="space-y-3">
      {rows.map(([key, c]) => (
        <div key={key} className="flex items-center justify-between border-b border-hair last:border-0 pb-3 last:pb-0">
          <div className="flex items-center gap-2.5">
            {c.connected ? <HiCheckCircle size={16} /> : <HiOutlineMinusCircle size={16} className="text-faint" />}
            <div>
              <p className="text-sm font-medium capitalize">{key}</p>
              <p className="text-xs text-faint font-mono">{c.username || 'Not connected'}</p>
            </div>
          </div>
          <Link to="/dashboard/settings" className="flex items-center gap-1 text-xs text-muted hover:text-white transition-colors">
            <HiOutlinePencil size={13} /> Edit
          </Link>
        </div>
      ))}
    </div>
  );
}

export function LeetCodeScraperConfig({ username }) {
  return (
    <div className="text-sm text-muted">
      <p>Syncing public solve data for <span className="font-mono text-white">{username || 'no username set'}</span> from LeetCode&apos;s public profile API — no credentials are ever stored or required.</p>
      <Link to="/dashboard/settings" className="text-xs mt-2 inline-block underline hover:text-white transition-colors">Change username in Settings</Link>
    </div>
  );
}

export function DataPrivacyToggles({ privacy, onChange }) {
  if (!privacy) return null;
  const rows = [
    { key: 'publicProfile', label: 'Public profile', help: 'Allow your developer profile to be viewed publicly' },
    { key: 'visibleToRecruiters', label: 'Visible to recruiters', help: 'Show up in the recruiter preview on the Job Matcher page' },
    { key: 'showActivity', label: 'Show activity feed', help: 'Include your recent commits/activity on public views' },
    { key: 'showEmail', label: 'Show email', help: 'Display your email on your public profile and recruiter preview' },
  ];
  return (
    <div className="space-y-4">
      {rows.map((r) => (
        <div key={r.key} className="flex items-center justify-between border-b border-hair last:border-0 pb-4 last:pb-0">
          <div>
            <p className="text-sm font-medium">{r.label}</p>
            <p className="text-xs text-faint mt-0.5">{r.help}</p>
          </div>
          <Toggle checked={!!privacy[r.key]} onChange={(v) => onChange(r.key, v)} />
        </div>
      ))}
    </div>
  );
}

export function AccountDeletionButton({ onDelete, confirming, setConfirming }) {
  return (
    <Card hover={false} className="p-6 border-white/20">
      <p className="text-sm font-medium">Delete account</p>
      <p className="text-xs text-faint mt-1 mb-4">Permanently wipes your synced data from our servers. This cannot be undone.</p>
      {confirming ? (
        <div className="flex gap-3">
          <button onClick={onDelete} className="text-xs font-semibold bg-white text-black rounded-full px-4 py-2">Yes, delete everything</button>
          <button onClick={() => setConfirming(false)} className="text-xs text-muted rounded-full px-4 py-2 border border-hair">Cancel</button>
        </div>
      ) : (
        <button onClick={() => setConfirming(true)} className="text-xs font-semibold border border-hair rounded-full px-4 py-2 hover:border-white/40 transition-colors">Delete my account</button>
      )}
    </Card>
  );
}
