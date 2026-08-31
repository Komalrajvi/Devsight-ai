import { motion } from 'framer-motion';
import CountUp from '../ui/CountUp';
import { fadeUp } from '../../animations/variants';

const STATS = [
  { target: 12400, suffix: '+', label: 'Repos analyzed' },
  { target: 2100000, format: (v) => `${(v / 1000000).toFixed(1)}M`, label: 'Commits scored' },
  { target: 98, suffix: '%', label: 'Weekly retention' },
  { target: 47, suffix: '%', label: 'Avg. score lift in 90 days' },
];

export default function Stats() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24 border-t border-hair">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {STATS.map((s, i) => (
          <motion.div key={s.label} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}>
            <CountUp
              target={s.target}
              format={s.format || ((v) => `${v.toLocaleString()}${s.suffix || ''}`)}
              className="text-4xl sm:text-5xl font-extrabold"
            />
            <p className="text-muted text-sm mt-2">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
