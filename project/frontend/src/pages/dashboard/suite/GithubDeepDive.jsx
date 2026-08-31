import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../../hooks/useAuth';
import { getGithubDeepDive } from '../../../services/deepDiveService';
import Card from '../../../components/ui/Card';
import Skeleton from '../../../components/ui/Skeleton';
import Button from '../../../components/ui/Button';
import ContributionHeatmap from '../../../components/dashboard/ContributionHeatmap';
import {
  RepositoryImpactTable, AICodeQualityAudit, TrueTechStackChart, ProductionReadinessMeter,
} from '../../../components/dashboard/suite/githubDeepDiveWidgets';

export default function GithubDeepDive() {
  const { user } = useAuth();
  const [username, setUsername] = useState(user?.githubUsername || '');
  const [queryUsername, setQueryUsername] = useState(user?.githubUsername || '');

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['github-deep-dive', queryUsername],
    queryFn: () => getGithubDeepDive(queryUsername),
    enabled: !!queryUsername,
    retry: false,
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">GitHub Analyzer Deep-Dive</h1>
          <p className="text-muted text-sm mt-1">Repository metrics and code quality, straight from the GitHub API.</p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); setQueryUsername(username.trim()); }} className="flex gap-2">
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="GitHub username"
            className="bg-card2 border border-hair rounded-full px-4 py-2 text-sm outline-none focus:border-white/40 w-48"
          />
          <Button type="submit" className="px-4 py-2 text-sm">Analyze</Button>
        </form>
      </div>

      {!queryUsername && <Card hover={false} className="p-10 text-center text-muted text-sm">Enter a GitHub username above to run the deep-dive.</Card>}
      {isLoading && queryUsername && <div className="grid gap-5"><Skeleton className="h-40" /><Skeleton className="h-40" /></div>}
      {isError && <Card hover={false} className="p-8 text-center text-muted text-sm">{error?.response?.data?.message || 'Could not load this profile.'}</Card>}

      {data && (
        <div className="space-y-6">
          <Card className="p-6">
            <p className="text-xs font-mono uppercase tracking-wider text-muted mb-4">Repository impact</p>
            <RepositoryImpactTable rows={data.impactTable} />
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <Card className="p-6">
              <p className="text-xs font-mono uppercase tracking-wider text-muted mb-4">AI code quality audit</p>
              <AICodeQualityAudit rows={data.qualityAudit} />
            </Card>
            <Card className="p-6">
              <p className="text-xs font-mono uppercase tracking-wider text-muted mb-4">True tech stack</p>
              <TrueTechStackChart data={data.techStack} />
            </Card>
          </div>

          <ProductionReadinessMeter readiness={data.productionReadiness} />

          <Card className="p-6">
            <p className="text-xs font-mono uppercase tracking-wider text-muted mb-4">Commit habit calendar</p>
            <ContributionHeatmap />
          </Card>

          <p className="text-xs text-faint">{data.note}</p>
        </div>
      )}
    </div>
  );
}
