import { HiOutlineExternalLink, HiOutlineTrash } from 'react-icons/hi';
import Card from '../../ui/Card';
import Button from '../../ui/Button';

function relativeTime(dateStr) {
  if (!dateStr) return null;
  const diffMs = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (days <= 0) return 'Posted today';
  if (days === 1) return 'Posted 1 day ago';
  if (days < 30) return `Posted ${days} days ago`;
  const months = Math.floor(days / 30);
  return `Posted ${months} month${months > 1 ? 's' : ''} ago`;
}

export function JobList({ jobs = [], onSave }) {
  if (!jobs.length) return <p className="text-muted text-sm">No matched jobs yet.</p>;
  return (
    <div className="space-y-3">
      {jobs.map((j) => (
        <Card key={j._id} className="p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="font-semibold">{j.title}</p>
              <p className="text-sm text-muted">{j.company} · {j.location}</p>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {(j.techStack || []).map((t) => (
                  <span key={t} className={`text-xs font-mono rounded-full px-2.5 py-1 border ${j.overlappingSkills?.includes(t) ? 'border-white/40 bg-white/10' : 'border-hair text-faint'}`}>{t}</span>
                ))}
              </div>
              <div className="flex items-center gap-3 mt-2">
                <p className="text-xs text-faint">{j.salary ? j.salary : 'Salary not listed'}</p>
                {relativeTime(j.postedAt) && <p className="text-xs text-faint">· {relativeTime(j.postedAt)}</p>}
              </div>
            </div>
            <div className="text-right shrink-0">
              <p className="text-2xl font-extrabold">{j.matchScore}%</p>
              <p className="text-xs text-faint">match</p>
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <a href={j.applyUrl} target="_blank" rel="noreferrer">
              <Button className="px-4 py-2 text-xs"><HiOutlineExternalLink size={14} /> Apply / Register</Button>
            </a>
            <Button variant="ghost" onClick={() => onSave(j)} className="px-4 py-2 text-xs">Save to tracker</Button>
          </div>
        </Card>
      ))}
    </div>
  );
}

const COLUMNS = ['saved', 'applied', 'interviewing', 'offer', 'rejected'];
const COLUMN_LABEL = { saved: 'Saved', applied: 'Applied', interviewing: 'Interviewing', offer: 'Offer', rejected: 'Rejected' };

export function ApplicationTrackerKanban({ applications = [], onMove, onDelete }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      {COLUMNS.map((col) => (
        <div key={col} className="bg-card2 border border-hair rounded-2xl p-3 min-h-[120px]">
          <p className="text-xs font-mono uppercase tracking-wider text-muted mb-3">{COLUMN_LABEL[col]}</p>
          <div className="space-y-2">
            {applications.filter((a) => a.status === col).map((a) => (
              <div key={a._id} className="bg-bg2 border border-hair rounded-xl p-2.5">
                <p className="text-xs font-semibold truncate">{a.jobTitle}</p>
                <p className="text-xs text-faint truncate">{a.company}</p>
                <div className="flex items-center justify-between mt-2">
                  <select
                    value={a.status}
                    onChange={(e) => onMove(a._id, e.target.value)}
                    className="bg-transparent text-xs text-muted outline-none"
                  >
                    {COLUMNS.map((c) => <option key={c} value={c} className="bg-card2">{COLUMN_LABEL[c]}</option>)}
                  </select>
                  <button onClick={() => onDelete(a._id)} className="text-faint hover:text-white"><HiOutlineTrash size={13} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function RecruiterViewPreview({ preview }) {
  if (!preview) return <p className="text-muted text-sm">Search a GitHub username above to preview their recruiter-facing card.</p>;
  return (
    <Card className="p-6 max-w-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-lg font-bold">{preview.name}</p>
          {preview.email && <p className="text-sm text-muted">{preview.email}</p>}
        </div>
        {preview.healthScore !== null && preview.healthScore !== undefined && (
          <div className="text-right shrink-0">
            <p className="text-2xl font-extrabold">{preview.healthScore}</p>
            <p className="text-xs text-faint">DevScore</p>
          </div>
        )}
      </div>

      <div className="mt-3 space-y-1 text-sm text-muted">
        <p>GitHub: {preview.githubUsername || '—'}</p>
        <p>LeetCode: {preview.leetcodeUsername || '—'}</p>
        <p>LinkedIn: {preview.linkedinUsername || '—'}</p>
      </div>

      {preview.skills?.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-mono uppercase tracking-wider text-faint mb-2">Skills</p>
          <div className="flex flex-wrap gap-1.5">
            {preview.skills.map((s) => <span key={s} className="text-xs font-mono bg-card2 border border-hair rounded-full px-2.5 py-1 text-muted">{s}</span>)}
          </div>
        </div>
      )}

      {preview.topProjects?.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-mono uppercase tracking-wider text-faint mb-2">Top projects</p>
          <div className="space-y-1.5">
            {preview.topProjects.map((p) => (
              <a key={p.name} href={p.url} target="_blank" rel="noreferrer" className="flex items-center justify-between text-sm hover:underline">
                <span>{p.name}</span>
                <span className="text-xs text-faint font-mono shrink-0 ml-2">★ {p.stars} {p.language && `· ${p.language}`}</span>
              </a>
            ))}
          </div>
        </div>
      )}

      <p className="text-xs text-faint mt-4">{preview.activityVisible ? 'Activity feed is visible to recruiters' : 'Activity feed is hidden'}</p>
    </Card>
  );
}
