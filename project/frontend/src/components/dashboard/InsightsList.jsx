import { motion } from 'framer-motion';
import { HiOutlineSparkles } from 'react-icons/hi';
import Card from '../ui/Card';

export default function InsightsList({ insights = [] }) {
  if (!insights.length) {
    return <p className="text-muted text-sm">No insights yet — connect a GitHub account to generate your first report.</p>;
  }
  return (
    <div className="space-y-3">
      {insights.map((insight, i) => (
        <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
          <Card hover={false} className="p-5 flex items-start gap-4">
            <span className="w-9 h-9 rounded-lg bg-white/5 border border-hair flex items-center justify-center shrink-0">
              <HiOutlineSparkles size={16} />
            </span>
            <div>
              <p className="font-semibold text-sm">{insight.title}</p>
              <p className="text-muted text-sm mt-1">{insight.detail}</p>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
