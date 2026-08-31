import { useQuery } from '@tanstack/react-query';
import { getLinkedinAudit } from '../../../services/linkedinAuditService';
import Card from '../../../components/ui/Card';
import Skeleton from '../../../components/ui/Skeleton';
import {
  ProfileGapAlert, AISummaryDraft, KeywordOptimizationTool, UnavailableFeaturesNote,
} from '../../../components/dashboard/suite/linkedinWidgets';

export default function LinkedinAuditor() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['linkedin-audit'],
    queryFn: getLinkedinAudit,
    retry: false,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">LinkedIn Brand Auditor</h1>
        <p className="text-muted text-sm mt-1">Professional presence, benchmarked against your real GitHub activity.</p>
      </div>

      {isLoading && <div className="grid gap-5"><Skeleton className="h-32" /><Skeleton className="h-32" /></div>}
      {isError && <Card hover={false} className="p-8 text-center text-muted text-sm">Couldn&apos;t load your audit right now.</Card>}

      {data && (
        <div className="space-y-6">
          <Card className="p-6">
            <p className="text-xs font-mono uppercase tracking-wider text-muted mb-4">Profile gap alert</p>
            <ProfileGapAlert gaps={data.gaps} />
          </Card>

          <Card className="p-6">
            <p className="text-xs font-mono uppercase tracking-wider text-muted mb-4">AI summary draft</p>
            <AISummaryDraft draft={data.summaryDraft} />
          </Card>

          <Card className="p-6">
            <p className="text-xs font-mono uppercase tracking-wider text-muted mb-4">Keyword optimization</p>
            <KeywordOptimizationTool keywords={data.keywordSuggestions} />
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
