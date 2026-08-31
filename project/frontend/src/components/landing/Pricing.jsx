import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiCheck } from 'react-icons/hi';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { fadeUp } from '../../animations/variants';

const PLANS = [
  {
    name: 'Solo', blurb: 'For individual developers', monthly: 0, yearly: 0,
    cta: 'Get started', variant: 'ghost', to: '/register',
    features: ['1 GitHub account', 'Weekly AI report', '7-day history'],
  },
  {
    name: 'Pro', blurb: 'For serious individual growth', monthly: 12, yearly: 10,
    cta: 'Start free trial', variant: 'primary', to: '/register', popular: true,
    features: ['Unlimited repos', 'LeetCode + GitLab sync', 'Full history & trends', 'Priority AI recommendations'],
  },
  {
    name: 'Team', blurb: 'For engineering orgs', monthly: 9, yearly: 7, suffix: '/seat/mo',
    cta: 'Talk to sales', variant: 'ghost', href: '#cta',
    features: ['Everything in Pro', 'Team & org rollups', 'SSO & SOC2 controls'],
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="max-w-7xl mx-auto px-6 py-28 border-t border-hair">
      <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-12">
        <p className="font-mono text-xs uppercase tracking-widest text-muted"><span className="inline-block w-3.5 h-px bg-white/60 mr-2 align-middle" />Pricing</p>
        <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mt-4">Simple, honest pricing.</h2>
        <p className="text-muted mt-4">Free for individuals. Scales with your team.</p>

        <div className="inline-flex items-center gap-1 mt-8 border border-hair rounded-full p-1">
          <button onClick={() => setYearly(false)} className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${!yearly ? 'bg-white text-black' : 'text-muted'}`}>Monthly</button>
          <button onClick={() => setYearly(true)} className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${yearly ? 'bg-white text-black' : 'text-muted'}`}>
            Yearly <span className="text-xs opacity-70">— 2 months free</span>
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PLANS.map((p, i) => (
          <motion.div key={p.name} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}>
            <Card className={`p-8 h-full relative ${p.popular ? 'border-white/40' : ''}`}>
              {p.popular && <span className="absolute -top-3 left-8 bg-white text-black text-xs font-bold px-3 py-1 rounded-full">Most popular</span>}
              <h3 className="font-bold text-lg">{p.name}</h3>
              <p className="text-muted text-sm mt-1">{p.blurb}</p>
              <p className="mt-6"><span className="text-4xl font-extrabold">${yearly ? p.yearly : p.monthly}</span><span className="text-muted text-sm">{p.suffix || '/mo'}</span></p>
              <Button to={p.to} href={p.href} variant={p.variant} className="w-full mt-6 py-2.5 text-sm">{p.cta}</Button>
              <ul className="mt-8 space-y-3 text-sm text-muted">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2"><HiCheck className="shrink-0 mt-0.5" size={16} />{f}</li>
                ))}
              </ul>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
