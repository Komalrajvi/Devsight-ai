import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import Toggle from '../../../components/ui/Toggle';
import Card from '../../../components/ui/Card';
import Skeleton from '../../../components/ui/Skeleton';
import Button from '../../../components/ui/Button';
import {
  getMatchedJobs, getRecruiterPreview, listApplications, createApplication, updateApplication, deleteApplication,
} from '../../../services/jobsService';
import {
  JobList, ApplicationTrackerKanban, RecruiterViewPreview,
} from '../../../components/dashboard/suite/jobsWidgets';

const SENIORITY_OPTIONS = ['', 'Intern', 'Junior', 'Mid', 'Senior'];

export default function JobMatcher() {
  const [isRecruiterView, setIsRecruiterView] = useState(false);
  const [recruiterSearch, setRecruiterSearch] = useState('');
  const [recruiterQuery, setRecruiterQuery] = useState('');
  const [filters, setFilters] = useState({ location: '', remote: false, seniority: '', keyword: '' });
  const [keywordInput, setKeywordInput] = useState('');
  const qc = useQueryClient();

  const activeFilters = { ...filters, remote: filters.remote ? 'true' : undefined, keyword: filters.keyword || undefined, location: filters.location || undefined, seniority: filters.seniority || undefined };

  const { data: jobsData, isLoading: jobsLoading } = useQuery({
    queryKey: ['matched-jobs', filters], queryFn: () => getMatchedJobs(activeFilters), retry: false, enabled: !isRecruiterView,
  });
  const { data: apps } = useQuery({
    queryKey: ['applications'], queryFn: listApplications, retry: false, enabled: !isRecruiterView,
  });
  const { data: preview } = useQuery({
    queryKey: ['recruiter-preview', recruiterQuery], queryFn: () => getRecruiterPreview(recruiterQuery), retry: false, enabled: isRecruiterView && !!recruiterQuery,
  });

  async function handleSave(job) {
    await createApplication({ jobTitle: job.title, company: job.company, job: job._id, status: 'saved' });
    qc.invalidateQueries({ queryKey: ['applications'] });
    toast.success('Saved to tracker');
  }
  async function handleMove(id, status) {
    await updateApplication(id, { status });
    qc.invalidateQueries({ queryKey: ['applications'] });
  }
  async function handleDelete(id) {
    await deleteApplication(id);
    qc.invalidateQueries({ queryKey: ['applications'] });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Smart Job Matcher</h1>
          <p className="text-muted text-sm mt-1">Openings ranked against your real skills — apply straight from the match.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted">Recruiter view</span>
          <Toggle checked={isRecruiterView} onChange={setIsRecruiterView} />
        </div>
      </div>

      {isRecruiterView ? (
        <div className="space-y-4">
          <form onSubmit={(e) => { e.preventDefault(); setRecruiterQuery(recruiterSearch.trim()); }} className="flex gap-2">
            <input
              value={recruiterSearch}
              onChange={(e) => setRecruiterSearch(e.target.value)}
              placeholder="Search by GitHub username…"
              className="bg-card2 border border-hair rounded-full px-4 py-2 text-sm outline-none focus:border-white/40 w-64"
            />
            <Button type="submit" className="px-4 py-2 text-sm">Preview</Button>
          </form>
          <RecruiterViewPreview preview={preview} />
        </div>
      ) : (
        <div className="space-y-6">
          <Card hover={false} className="p-4">
            <form
              onSubmit={(e) => { e.preventDefault(); setFilters((f) => ({ ...f, keyword: keywordInput.trim() })); }}
              className="flex flex-wrap items-center gap-3"
            >
              <input
                value={keywordInput}
                onChange={(e) => setKeywordInput(e.target.value)}
                placeholder="Search title, company, or tech…"
                className="bg-card2 border border-hair rounded-full px-4 py-2 text-sm outline-none focus:border-white/40 flex-1 min-w-[180px]"
              />
              <input
                value={filters.location}
                onChange={(e) => setFilters((f) => ({ ...f, location: e.target.value }))}
                placeholder="Location"
                className="bg-card2 border border-hair rounded-full px-4 py-2 text-sm outline-none focus:border-white/40 w-32"
              />
              <select
                value={filters.seniority}
                onChange={(e) => setFilters((f) => ({ ...f, seniority: e.target.value }))}
                className="bg-card2 border border-hair rounded-full px-4 py-2 text-sm outline-none focus:border-white/40"
              >
                {SENIORITY_OPTIONS.map((s) => <option key={s} value={s} className="bg-card2">{s || 'Any level'}</option>)}
              </select>
              <label className="flex items-center gap-2 text-sm text-muted">
                <Toggle checked={filters.remote} onChange={(v) => setFilters((f) => ({ ...f, remote: v }))} />
                Remote only
              </label>
              <Button type="submit" className="px-4 py-2 text-sm">Apply filters</Button>
            </form>
          </Card>

          {jobsLoading ? <Skeleton className="h-64" /> : <JobList jobs={jobsData?.jobs} onSave={handleSave} />}

          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-muted mb-4">Application tracker</p>
            <ApplicationTrackerKanban applications={apps?.applications} onMove={handleMove} onDelete={handleDelete} />
          </div>

          {jobsData?.note && <p className="text-xs text-faint">{jobsData.note}</p>}
        </div>
      )}
    </div>
  );
}
