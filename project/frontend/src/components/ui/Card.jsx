import { motion } from 'framer-motion';

export default function Card({ children, className = '', hover = true, ...props }) {
  return (
    <motion.div
      whileHover={hover ? { y: -6 } : undefined}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={`bg-gradient-to-b from-card to-[#0d0d0d] border border-hair rounded-2xl ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
