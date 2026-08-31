import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaCode } from 'react-icons/fa';
import { SiLeetcode, SiHackerrank, SiCodechef } from 'react-icons/si';
import { getHealthScore } from '../../services/statsService';
import Card from '../ui/Card';
import Skeleton from '../ui/Skeleton';

const PLATFORM_META = {
  github: { label: 'GitHub', icon: FaGithub },
  leetcode: { label: 'LeetCode', icon: SiLeetcode },
  linkedin: { label: 'LinkedIn', icon: FaLinkedin },
  hackerrank: { label: 'HackerRank', icon: SiHackerrank },
  codechef: { label: 'CodeChef', icon: SiCodechef },
};

function ScoreBar({ platformKey, score, weight, available, message }) {
  const meta = PLATFORM_META[platformKey] || { label: platformKey, icon: FaCode };
  const Icon = meta.icon;

  if (!available) {
    return (
      <div>
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="flex items-center gap-2 text-muted"><Icon size={13} /> {meta.label}</span>
          <span className="font-mono text-faint">Unavailable</span>
        </div>
        <p className="text-xs text-faint">{message || 'No public API available for this platform.'}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between text-xs mb-1.5">
        <span className="flex items-center gap-2 text-muted"><Icon size={13} /> {meta.label}</span>
        <span className="font-mono text-faint">{score}/100 · {weight}% weight</span>
      </div>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-white rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}

export default function HealthScoreCard() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['health-score'],
    queryFn: getHealthScore,
    retry: false,
  });

  if (isLoading) return <Card className="p-6"><Skeleton className="h-40" /></Card>;

  if (isError) {
    return (
      <Card hover={false} className="p-6 text-sm text-muted">
        {error?.response?.data?.message || 'Connect a GitHub username in Settings to see your Developer Health Score.'}
      </Card>
    );
  }

  if (!data) return null;

  return (
    <Card className="p-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="flex flex-col items-center justify-center border-b sm:border-b-0 sm:border-r border-hair pb-6 sm:pb-0 sm:pr-6">
          <svg width="130" height="130" viewBox="0 0 120 120" className="-rotate-90">
            <circle cx="60" cy="60" r="40" fill="none" stroke="#1e1e1e" strokeWidth="10" />
            <motion.circle
              cx="60" cy="60" r="40" fill="none" stroke="white" strokeWidth="10" strokeLinecap="round"
              strokeDasharray={251}
              initial={{ strokeDashoffset: 251 }}
              animate={{ strokeDashoffset: 251 - (data.healthScore / 100) * 251 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            />
          </svg>
          <p className="-mt-[80px] text-3xl font-extrabold">{data.healthScore}</p>
          <p className="mt-[80px] text-xs text-faint font-mono uppercase tracking-wider text-center">Developer<br/>Health Score</p>
        </div>
        <div className="sm:col-span-2 space-y-4">
          <p className="text-xs font-mono uppercase tracking-wider text-muted">
            {data.platformsIncluded.length} platform{data.platformsIncluded.length !== 1 ? 's' : ''} included
          </p>
          {Object.entries(data.breakdown).map(([key, p]) => (
            <ScoreBar key={key} platformKey={key} score={p.score} weight={p.weight} available={p.available} message={p.message} />
          ))}
        </div>
      </div>
    </Card>
  );
}
