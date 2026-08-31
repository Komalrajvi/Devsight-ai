import { useQuery } from '@tanstack/react-query';
import { getInsights } from '../../services/statsService';
import InsightsList from '../../components/dashboard/InsightsList';
import Skeleton from '../../components/ui/Skeleton';

export default function Insights() {
  const { data, isLoading, isError } = useQuery({ queryKey: ['insights'], queryFn: getInsights });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">AI Insights</h1>
        <p className="text-muted text-sm mt-1">Rule-based recommendations generated from your connected accounts.</p>
      </div>
      {isLoading && <div className="space-y-3"><Skeleton className="h-16" /><Skeleton className="h-16" /><Skeleton className="h-16" /></div>}
      {isError && <p className="text-muted text-sm">Sign in and connect GitHub in Settings to generate insights.</p>}
      {data && <InsightsList insights={data.insights} />}
    </div>
  );
}
