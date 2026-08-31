import { motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { HiOutlineChartBar, HiOutlineSparkles, HiOutlineViewGrid } from 'react-icons/hi';
import Card from '../ui/Card';
import { fadeUp } from '../../animations/variants';

const BARS = [40, 65, 45, 90, 70, 55, 80];

export default function Features() {
  return (
    <section id="features" className="max-w-7xl mx-auto px-6 py-28">
      <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className="max-w-2xl mx-auto text-center mb-16">
        <p className="font-mono text-xs uppercase tracking-widest text-muted"><span className="inline-block w-3.5 h-px bg-white/60 mr-2 align-middle" />Everything, in one score</p>
        <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mt-4">One dashboard. Every signal.</h2>
        <p className="text-muted mt-4">DevInsight AI pulls from the tools you already use and turns raw activity into decisions.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={0} className="md:col-span-2 md:row-span-2">
          <Card className="p-8 h-full">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-bold">GitHub &amp; GitLab analytics</h3>
                <p className="text-muted text-sm mt-2 max-w-sm">Commit velocity, PR review time, code churn, and merge health — tracked automatically across every repo.</p>
              </div>
              <span className="w-10 h-10 rounded-xl bg-white/5 border border-hair flex items-center justify-center shrink-0">
                <FaGithub size={18} />
              </span>
            </div>
            <div className="grid grid-cols-7 gap-2 items-end h-32">
              {BARS.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  style={{ height: `${h}%`, transformOrigin: 'bottom' }}
                  className={`rounded-md ${i === 3 ? 'bg-white' : 'bg-white/40'}`}
                />
              ))}
            </div>
          </Card>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={1}>
          <Card className="p-8 h-full">
            <span className="w-10 h-10 rounded-xl bg-white/5 border border-hair flex items-center justify-center mb-6"><HiOutlineChartBar size={18} /></span>
            <h3 className="text-xl font-bold">LeetCode &amp; DSA tracking</h3>
            <p className="text-muted text-sm mt-2">Problem-solving trends by pattern, difficulty, and time-to-solve, compared against your own baseline.</p>
          </Card>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={2}>
          <Card className="p-8 h-full">
            <span className="w-10 h-10 rounded-xl bg-white/5 border border-hair flex items-center justify-center mb-6"><HiOutlineSparkles size={18} /></span>
            <h3 className="text-xl font-bold">AI recommendations</h3>
            <p className="text-muted text-sm mt-2">Plain-language, weekly suggestions — the one habit or gap most worth fixing next, not a wall of metrics.</p>
          </Card>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={3} className="md:col-span-2">
          <Card className="p-8 h-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <span className="w-10 h-10 rounded-xl bg-white/5 border border-hair flex items-center justify-center mb-6"><HiOutlineViewGrid size={18} /></span>
              <h3 className="text-xl font-bold">Team &amp; org rollups</h3>
              <p className="text-muted text-sm mt-2 max-w-sm">Roll individual scores into team health, spot burnout risk early, and share a clean weekly digest.</p>
            </div>
            <div className="flex -space-x-3 shrink-0">
              {['JS', 'AK', 'RT'].map((i) => (
                <span key={i} className="w-11 h-11 rounded-full bg-card2 border-2 border-black flex items-center justify-center text-xs font-mono">{i}</span>
              ))}
              <span className="w-11 h-11 rounded-full bg-white text-black border-2 border-black flex items-center justify-center text-xs font-mono font-bold">+12</span>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
