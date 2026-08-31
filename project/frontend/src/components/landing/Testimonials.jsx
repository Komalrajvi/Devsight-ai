import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Card from '../ui/Card';
import { fadeUp } from '../../animations/variants';

const TESTIMONIALS = [
  { quote: "Stop guessing what to improve. DevInsight told you PR review time was tanking your score — fixed it in a week." },
  { quote: "The contribution heatmap is oddly motivating. It's the first tool that made LeetCode grinding feel like it counted for something." },
  { quote: 'rolled it out to 30 engineers. The team digest replaced three separate spreadsheets overnight.'},
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setCurrent((c) => (c + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="max-w-5xl mx-auto px-6 py-28 border-t border-hair">
      <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-14">
        <p className="font-mono text-xs uppercase tracking-widest text-muted"><span className="inline-block w-3.5 h-px bg-white/60 mr-2 align-middle" />Loved by developers</p>
        <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mt-4">Built for people who ship.</h2>
      </motion.div>

      <div className="relative overflow-hidden">
        <motion.div className="flex" animate={{ x: `-${current * 100}%` }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="w-full shrink-0 px-2">
              <Card hover={false} className="p-10 text-center">
                <p className="text-xl sm:text-2xl font-medium leading-snug">&quot;{t.quote}&quot;</p>
                <p className="mt-6 font-mono text-sm text-muted">{t.name} — {t.role}</p>
              </Card>
            </div>
          ))}
        </motion.div>
      </div>
      <div className="flex items-center justify-center gap-2 mt-8">
        {TESTIMONIALS.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all duration-300 ${i === current ? 'bg-white w-6' : 'bg-white/25 w-2'}`}
            aria-label={`Go to testimonial ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
