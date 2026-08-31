import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../../hooks/useAuth';
import { getLeetcodeDiagnostics } from '../../../services/leetcodeDiagnosticsService';
import Card from '../../../components/ui/Card';
import Skeleton from '../../../components/ui/Skeleton';
import Button from '../../../components/ui/Button';
import ContributionHeatmap from '../../../components/dashboard/ContributionHeatmap';
import {
  DSAWeaknessHeatmap, MockInterviewSimulator, UnavailableFeaturesNote,
} from '../../../components/dashboard/suite/leetcodeWidgets';

export default function LeetcodeDiagnostics() {
  const { user } = useAuth();
  const [username, setUsername] = useState(user?.leetcodeUsername || '');
  const [queryUsername, setQueryUsername] = useState(user?.leetcodeUsername || '');

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['leetcode-diagnostics', queryUsername],
    queryFn: () => getLeetcodeDiagnostics(queryUsername),
    enabled: !!queryUsername,
    retry: false,
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">LeetCode Diagnostics Center</h1>
          <p className="text-muted text-sm mt-1">Algorithmic strengths, weaknesses, and interview readiness.</p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); setQueryUsername(username.trim()); }} className="flex gap-2">
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="LeetCode username"
            className="bg-card2 border border-hair rounded-full px-4 py-2 text-sm outline-none focus:border-white/40 w-48"
          />
          <Button type="submit" className="px-4 py-2 text-sm">Analyze</Button>
        </form>
      </div>

      {!queryUsername && <Card hover={false} className="p-10 text-center text-muted text-sm">Enter a LeetCode username above to run diagnostics.</Card>}
      {isLoading && queryUsername && <div className="grid gap-5"><Skeleton className="h-40" /><Skeleton className="h-40" /></div>}
      {isError && <Card hover={false} className="p-8 text-center text-muted text-sm">{error?.response?.data?.message || 'Could not load this profile.'}</Card>}

      {data && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <Card className="p-6">
              <p className="text-xs font-mono uppercase tracking-wider text-muted mb-4">DSA weakness heatmap</p>
              <DSAWeaknessHeatmap topics={data.weaknessHeatmap} />
            </Card>
            <Card className="p-6">
              <p className="text-xs font-mono uppercase tracking-wider text-muted mb-4">Next-best problems to solve today</p>
              <MockInterviewSimulator suggestions={data.nextProblems} />
            </Card>
          </div>

          <Card className="p-6">
            <p className="text-xs font-mono uppercase tracking-wider text-muted mb-4">Consistency streak</p>
            <ContributionHeatmap />
          </Card>

          {data.unavailable?.length > 0 && (
            <Card hover={false} className="p-6">
              <p className="text-xs font-mono uppercase tracking-wider text-muted mb-4">Not shown</p>
              <UnavailableFeaturesNote items={data.unavailable} />
            </Card>
          )}

          <p className="text-xs text-faint">{data.note}</p>
        </div>
      )}
    </div>
  );
}
