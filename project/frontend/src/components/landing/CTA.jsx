import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { fadeUp } from '../../animations/variants';

export default function CTA() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 500));
    toast.success("You're on the list — check your inbox to connect your accounts.");
    reset();
  };

  return (
    <section id="cta" className="max-w-5xl mx-auto px-6 pb-28">
      <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <Card hover={false} className="px-8 py-16 text-center relative overflow-hidden">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[360px] h-[360px] rounded-full blur-[90px]" style={{ background: 'radial-gradient(circle, rgba(255,255,255,.10), transparent 70%)' }} />
          <h2 className="relative text-3xl sm:text-5xl font-extrabold tracking-tight max-w-2xl mx-auto">Know exactly where you stand as a developer.</h2>
          <p className="relative text-muted mt-4 max-w-md mx-auto">Free forever for individuals. Connect your accounts and get your first score in under a minute.</p>
          <form onSubmit={handleSubmit(onSubmit)} className="relative mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              {...register('email', { required: true, pattern: /^\S+@\S+\.\S+$/ })}
              type="email"
              placeholder="you@company.com"
              className="flex-1 bg-black border border-hair rounded-full px-5 py-3 text-sm outline-none focus:border-white/40 transition-colors"
            />
            <Button type="submit" className="px-6 py-3 text-sm whitespace-nowrap" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Get my score'}
            </Button>
          </form>
          {errors.email && <p className="relative text-xs text-white/70 font-mono mt-3">Enter a valid email address.</p>}
        </Card>
      </motion.div>
    </section>
  );
}
