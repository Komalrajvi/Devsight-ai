import { motion } from 'framer-motion';

export default function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`w-11 h-6 rounded-full flex items-center px-0.5 transition-colors shrink-0 ${checked ? 'bg-white' : 'bg-white/15'}`}
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 32 }}
        className={`w-5 h-5 rounded-full ${checked ? 'bg-black ml-auto' : 'bg-white'}`}
      />
    </button>
  );
}
