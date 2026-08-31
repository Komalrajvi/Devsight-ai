import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiPlus } from 'react-icons/hi';
import { fadeUp } from '../../animations/variants';

const FAQS = [
  { q: 'Does DevInsight AI ever write or push code?', a: 'No. Every connection is read-only OAuth. We analyze activity; we never commit, comment, or modify anything in your repos.' },
  { q: 'How is the Developer Score calculated?', a: 'A weighted blend of commit consistency, PR review turnaround, code churn, and problem-solving depth on LeetCode — normalized against your own 90-day baseline, not a public leaderboard.' },
  { q: 'Can I use this with a private GitLab instance?', a: 'Yes — Pro and Team plans support self-hosted GitLab via a scoped personal access token.' },
  { q: 'What happens to my data if I cancel?', a: 'You can export your full history at any time. All synced data is permanently deleted 30 days after cancellation.' },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section id="faq" className="max-w-3xl mx-auto px-6 py-28 border-t border-hair">
      <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-14">
        <p className="font-mono text-xs uppercase tracking-widest text-muted"><span className="inline-block w-3.5 h-px bg-white/60 mr-2 align-middle" />FAQ</p>
        <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mt-4">Questions, answered.</h2>
      </motion.div>
      <div className="space-y-3">
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <motion.div key={f.q} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i} className="border border-hair rounded-2xl px-6 py-5">
              <button onClick={() => setOpen(isOpen ? null : i)} className="w-full flex items-center justify-between text-left font-semibold">
                {f.q}
                <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.3 }}><HiPlus size={18} /></motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="text-muted text-sm pt-3">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
