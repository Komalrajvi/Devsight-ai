import { motion } from 'framer-motion';
import { fadeUp } from '../../animations/variants';

const STEPS = [
  { n: '01', title: 'Connect your accounts', body: 'Link GitHub, GitLab, and LeetCode with read-only OAuth. Nothing is ever pushed on your behalf.' },
  { n: '02', title: 'AI analyzes your activity', body: 'Our models score commit quality, review turnaround, consistency, and problem-solving depth.' },
  { n: '03', title: 'Get your weekly report', body: 'A single score, a clear trend line, and one recommendation worth acting on this week.' },
];

export default function HowItWorks() {
  return (
    <section id="how" className="max-w-7xl mx-auto px-6 py-28 border-t border-hair">
      <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="max-w-2xl mx-auto text-center mb-16">
        <p className="font-mono text-xs uppercase tracking-widest text-muted"><span className="inline-block w-3.5 h-px bg-white/60 mr-2 align-middle" />The process</p>
        <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mt-4">From commit to insight in three steps.</h2>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
        <div className="hidden md:block absolute top-8 left-[16.6%] right-[16.6%] h-px bg-hair" />
        {STEPS.map((s, i) => (
          <motion.div key={s.n} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i} className="relative">
            <div className="w-16 h-16 rounded-2xl bg-card2 border border-hair flex items-center justify-center font-mono text-lg mb-6 relative z-10">{s.n}</div>
            <h3 className="text-lg font-bold mb-2">{s.title}</h3>
            <p className="text-muted text-sm">{s.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
