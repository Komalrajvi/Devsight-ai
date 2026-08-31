import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import Button from '../../components/ui/Button';
import { useAuth } from '../../hooks/useAuth';
import { fadeUp } from '../../animations/variants';

export default function Register() {
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();
  const { register: signUp } = useAuth();
  const navigate = useNavigate();
  const password = watch('password');

  const onSubmit = async (data) => {
    try {
      await signUp({ name: data.name, email: data.email, password: data.password });
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not create account');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-24 pb-12">
      <motion.div variants={fadeUp} initial="hidden" animate="show" className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 font-semibold tracking-tight">
            <span className="w-7 h-7 rounded-md bg-white text-black flex items-center justify-center font-mono text-xs font-bold">DI</span>
            DevInsight AI
          </Link>
          <h1 className="text-3xl font-extrabold tracking-tight mt-6">Create your account</h1>
          <p className="text-muted text-sm mt-2">Free forever for individual developers.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="bg-card border border-hair rounded-2xl p-8 space-y-5">
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-muted">Full name</label>
            <input
              {...register('name', { required: 'Name is required' })}
              className="w-full mt-2 bg-black border border-hair rounded-xl px-4 py-3 text-sm outline-none focus:border-white/40 transition-colors"
              placeholder="Ada Lovelace"
            />
            {errors.name && <p className="text-xs text-white/70 mt-1.5">{errors.name.message}</p>}
          </div>
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-muted">Email</label>
            <input
              {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' } })}
              type="email"
              className="w-full mt-2 bg-black border border-hair rounded-xl px-4 py-3 text-sm outline-none focus:border-white/40 transition-colors"
              placeholder="you@company.com"
            />
            {errors.email && <p className="text-xs text-white/70 mt-1.5">{errors.email.message}</p>}
          </div>
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-muted">Password</label>
            <input
              {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'At least 6 characters' } })}
              type="password"
              className="w-full mt-2 bg-black border border-hair rounded-xl px-4 py-3 text-sm outline-none focus:border-white/40 transition-colors"
              placeholder="••••••••"
            />
            {errors.password && <p className="text-xs text-white/70 mt-1.5">{errors.password.message}</p>}
          </div>
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-muted">Confirm password</label>
            <input
              {...register('confirmPassword', { required: 'Please confirm your password', validate: (v) => v === password || 'Passwords do not match' })}
              type="password"
              className="w-full mt-2 bg-black border border-hair rounded-xl px-4 py-3 text-sm outline-none focus:border-white/40 transition-colors"
              placeholder="••••••••"
            />
            {errors.confirmPassword && <p className="text-xs text-white/70 mt-1.5">{errors.confirmPassword.message}</p>}
          </div>
          <Button type="submit" className="w-full py-3 text-sm" disabled={isSubmitting}>
            {isSubmitting ? 'Creating account...' : 'Create free account'}
          </Button>
        </form>

        <p className="text-center text-sm text-muted mt-6">
          Already have an account? <Link to="/login" className="text-white font-medium hover:underline">Sign in</Link>
        </p>
      </motion.div>
    </div>
  );
}
