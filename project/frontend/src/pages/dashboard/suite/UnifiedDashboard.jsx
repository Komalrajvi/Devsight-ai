import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../../hooks/useAuth';
import { getUnifiedDashboard } from '../../../services/dashboardService';
import { getHealthScore } from '../../../services/statsService';
import { triggerSync } from '../../../services/syncService';
import Card from '../../../components/ui/Card';
import Skeleton from '../../../components/ui/Skeleton';
import DeveloperScoreGauge from '../../../components/dashboard/DeveloperScoreGauge';
import {
  SkillMatrixWheel, PlatformStatusCards, UnifiedActivityFeed, QuickActionsPanel,
} from '../../../components/dashboard/suite/unifiedWidgets';

export default function UnifiedDashboard() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [syncingPlatform, setSyncingPlatform] = useState(null);

  const { data, isLoading } = useQuery({
    queryKey: ['unified-dashboard'],
    queryFn: getUnifiedDashboard,
    retry: false,
  });

  const { data: health } = useQuery({
    queryKey: ['health-score'],
    queryFn: getHealthScore,
    retry: false,
    enabled: !!user?.githubUsername,
  });

  function handleRefresh() {
    qc.invalidateQueries({ queryKey: ['unified-dashboard'] });
    qc.invalidateQueries({ queryKey: ['health-score'] });
    toast.success('Refreshing your data…');
  }

  async function handleSync(platform) {
    setSyncingPlatform(platform);
    try {
      const result = await triggerSync(platform);
      if (result.status === 'synced') toast.success(`${platform} synced`);
      else toast(result.message || `${platform}: ${result.status}`);
      qc.invalidateQueries({ queryKey: ['unified-dashboard'] });
    } catch (err) {
      toast.error(err.response?.data?.message || `Couldn't sync ${platform}`);
    } finally {
      setSyncingPlatform(null);
    }
  }

  function handleExport() {
    const blob = new Blob([JSON.stringify({ health, dashboard: data }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'devinsight-report.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted text-sm mt-1">Everything across GitHub, LeetCode, and LinkedIn — one glance.</p>
        </div>
        <QuickActionsPanel onRefresh={handleRefresh} onExport={handleExport} />
      </div>

      <div className="md:hidden grid grid-cols-3 gap-2">
        {[
          ['GitHub', '/dashboard/platforms/github'],
          ['LeetCode', '/dashboard/platforms/leetcode'],
          ['LinkedIn', '/dashboard/platforms/linkedin'],
          ['Job Matcher', '/dashboard/career/jobs'],
          ['Integrations', '/dashboard/integrations'],
        ].map(([label, to]) => (
          <Link key={to} to={to} className="text-xs font-medium text-center bg-card2 border border-hair rounded-xl px-2 py-3 hover:border-white/30 transition-colors">
            {label}
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="p-6 flex items-center justify-center">
          {health ? <DeveloperScoreGauge score={health.healthScore} /> : (
            <p className="text-muted text-sm text-center">Connect GitHub in Settings to see your DevScore.</p>
          )}
        </Card>
        <Card className="p-6 lg:col-span-2">
          <p className="text-xs font-mono uppercase tracking-wider text-muted mb-4">Skill matrix</p>
          {isLoading ? <Skeleton className="h-56" /> : <SkillMatrixWheel data={data?.skillMatrix} />}
        </Card>
      </div>

      <div>
        <p className="text-xs font-mono uppercase tracking-wider text-muted mb-4">Platform status</p>
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-20" />)}
          </div>
        ) : <PlatformStatusCards platforms={data?.platformStatus} onSync={handleSync} syncingPlatform={syncingPlatform} />}
      </div>

      <Card className="p-6">
        <p className="text-xs font-mono uppercase tracking-wider text-muted mb-2">Unified activity feed</p>
        {isLoading ? <Skeleton className="h-40" /> : <UnifiedActivityFeed items={data?.activityFeed} />}
      </Card>
    </div>
  );
}
