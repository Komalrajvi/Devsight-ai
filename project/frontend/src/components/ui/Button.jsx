import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const base = 'inline-flex items-center justify-center gap-2 font-semibold rounded-full text-[15px] transition-colors';
const variants = {
  primary: 'bg-white text-black hover:shadow-[0_10px_30px_-8px_rgba(255,255,255,.35)]',
  ghost: 'bg-transparent text-white border border-hair hover:border-white/30 hover:bg-white/5',
};

export default function Button({
  to, href, variant = 'primary', className = '', children, ...props
}) {
  const cls = `${base} ${variants[variant]} px-6 py-3 ${className}`;
  const motionProps = { whileHover: { y: -2 }, whileTap: { scale: 0.97 } };

  if (to) return <motion.div {...motionProps} className="inline-block"><Link to={to} className={cls}>{children}</Link></motion.div>;
  if (href) return <motion.a {...motionProps} href={href} className={cls} {...props}>{children}</motion.a>;
  return <motion.button {...motionProps} className={cls} {...props}>{children}</motion.button>;
}
