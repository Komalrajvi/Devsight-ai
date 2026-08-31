import { motion } from 'framer-motion';

export default function DeveloperScoreGauge({ score = 0 }) {
  const circumference = 251;
  const offset = circumference - (Math.min(score, 100) / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center">
      <svg width="140" height="140" viewBox="0 0 120 120" className="-rotate-90">
        <circle cx="60" cy="60" r="40" fill="none" stroke="#1e1e1e" strokeWidth="10" />
        <motion.circle
          cx="60" cy="60" r="40" fill="none" stroke="white" strokeWidth="10" strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      <p className="-mt-[76px] text-3xl font-extrabold">{score}</p>
      <p className="mt-[76px] text-xs text-faint font-mono uppercase tracking-wider">Developer Score</p>
    </div>
  );
}
