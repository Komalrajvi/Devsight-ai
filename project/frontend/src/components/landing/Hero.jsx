import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FaPlay } from 'react-icons/fa';
import Button from '../ui/Button';
import { fadeUp } from '../../animations/variants';

const CMD = 'devinsight analyze --repo unicorn-app';
const OUTPUT_LINES = [
  '✓ Fetched 214 commits (last 30 days)',
  '✓ PR review time: 3.2h avg (↓ 41%)',
  '✓ LeetCode streak: 12 days',
  '→ Developer Score: 87 / 100',
];

function Terminal() {
  const [typed, setTyped] = useState('');
  const [lines, setLines] = useState([]);

  useEffect(() => {
    let i = 0;
    const typeTimer = setInterval(() => {
      i++;
      setTyped(CMD.slice(0, i));
      if (i >= CMD.length) {
        clearInterval(typeTimer);
        let li = 0;
        const lineTimer = setInterval(() => {
          setLines((prev) => [...prev, OUTPUT_LINES[li]]);
          li++;
          if (li >= OUTPUT_LINES.length) clearInterval(lineTimer);
        }, 420);
      }
    }, 45);
    return () => clearInterval(typeTimer);
  }, []);

  return (
    <div className="bg-black/60 rounded-2xl p-5 font-mono text-[13px] leading-relaxed border border-hair">
      <p className="text-faint">
        $ <span className="text-white">{typed}</span>
        <span className="caret animate-blink" />
      </p>
      <div className="mt-3 space-y-1 text-muted">
        {lines.map((l) => <motion.p key={l} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{l}</motion.p>)}
      </div>
    </div>
  );
}

function Heatmap() {
  const [cells] = useState(() =>
    Array.from({ length: 130 }, () => {
      const v = Math.random();
      return v > 0.85 ? 1 : v > 0.65 ? 0.7 : v > 0.4 ? 0.4 : v > 0.2 ? 0.2 : 0.08;
    })
  );
  return (
    <div className="grid gap-[3px]" style={{ gridTemplateColumns: 'repeat(26, minmax(0,1fr))' }}>
      {cells.map((op, i) => (
        <div key={i} className="aspect-square rounded-[2px]" style={{ background: `rgba(255,255,255,${op})` }} />
      ))}
    </div>
  );
}

export default function Hero() {
  return (
    <header className="relative pt-40 pb-24 px-6 overflow-hidden">
      <div className="noise-grid absolute inset-0 z-0" />
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, 60, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full blur-[90px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,255,255,.10), transparent 70%)' }}
      />
      <motion.div
        animate={{ x: [0, -50, 0], y: [0, 30, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-28 -right-36 w-[420px] h-[420px] rounded-full blur-[90px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,255,255,.07), transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <motion.div variants={fadeUp} initial="hidden" animate="show" className="inline-flex items-center gap-2 border border-hair rounded-full px-4 py-1.5 text-xs font-mono text-muted mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          Now analyzing GitHub, GitLab &amp; LeetCode in real time
        </motion.div>

        <motion.h1 variants={fadeUp} custom={1} initial="hidden" animate="show" className="text-[2.6rem] leading-[1.05] sm:text-6xl md:text-7xl font-extrabold tracking-tight max-w-4xl mx-auto">
          Developer productivity,<br className="hidden sm:block" /> powered by <span className="italic font-serif font-normal">AI</span>.
        </motion.h1>

        <motion.p variants={fadeUp} custom={2} initial="hidden" animate="show" className="max-w-xl mx-auto text-muted text-lg mt-6">
          DevInsight AI turns your commits, pull requests, and LeetCode grind into one clear developer score —
          and tells you exactly what to work on next.
        </motion.p>

        <motion.div variants={fadeUp} custom={3} initial="hidden" animate="show" className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-10">
          <Button to="/register" className="w-full sm:w-auto px-7 py-3.5">Get your score — it&apos;s free</Button>
          <Button href="#how" variant="ghost" className="w-full sm:w-auto px-7 py-3.5">
            <FaPlay size={12} /> Watch demo
          </Button>
        </motion.div>

        <motion.p variants={fadeUp} custom={4} initial="hidden" animate="show" className="text-xs text-faint font-mono mt-5">
          No credit card · Connects in 30 seconds · SOC2-ready
        </motion.p>

        <motion.div
          variants={fadeUp} custom={5} initial="hidden" animate="show"
          className="mt-20 relative max-w-5xl mx-auto"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="bg-gradient-to-b from-card to-[#0d0d0d] border border-hair rounded-3xl p-3 sm:p-5 text-left shadow-2xl"
          >
            <div className="flex items-center gap-1.5 px-2 pb-3">
              <span className="w-3 h-3 rounded-full bg-[#2c2c2c]" />
              <span className="w-3 h-3 rounded-full bg-[#2c2c2c]" />
              <span className="w-3 h-3 rounded-full bg-[#2c2c2c]" />
              <span className="ml-3 text-xs text-faint font-mono">devinsight — terminal</span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
              <div className="lg:col-span-2"><Terminal /></div>
              <div className="lg:col-span-3 grid grid-cols-2 gap-4">
                <div className="col-span-2 sm:col-span-1 bg-black/40 rounded-2xl border border-hair p-5 flex flex-col items-center justify-center">
                  <svg width="120" height="120" viewBox="0 0 120 120" className="-rotate-90">
                    <circle cx="60" cy="60" r="40" fill="none" stroke="#1e1e1e" strokeWidth="10" />
                    <motion.circle
                      cx="60" cy="60" r="40" fill="none" stroke="white" strokeWidth="10" strokeLinecap="round"
                      strokeDasharray={251}
                      initial={{ strokeDashoffset: 251 }}
                      animate={{ strokeDashoffset: 55 }}
                      transition={{ duration: 1.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </svg>
                  <p className="-mt-16 text-3xl font-extrabold">87</p>
                  <p className="mt-16 text-xs text-faint font-mono uppercase tracking-wider">Developer Score</p>
                </div>
                <div className="col-span-2 sm:col-span-1 bg-black/40 rounded-2xl border border-hair p-5">
                  <p className="text-xs text-faint font-mono uppercase tracking-wider mb-3">Weekly commits</p>
                  <svg viewBox="0 0 200 90" className="w-full h-20">
                    <motion.polyline
                      points="0,70 25,55 50,60 75,35 100,42 125,20 150,28 175,10 200,18"
                      fill="none" stroke="white" strokeWidth="2.5"
                      initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                      transition={{ duration: 2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </svg>
                </div>
                <div className="col-span-2 bg-black/40 rounded-2xl border border-hair p-5">
                  <p className="text-xs text-faint font-mono uppercase tracking-wider mb-4">Contribution heatmap</p>
                  <Heatmap />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </header>
  );
}
