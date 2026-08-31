import { useForm, Controller } from 'react-hook-form';
import { AnimatePresence, motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useAuth } from '../../hooks/useAuth';
import api from '../../services/api';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Toggle from '../../components/ui/Toggle';

const OPTIONAL_PLATFORMS = [
  { key: 'linkedin', label: 'LinkedIn', placeholder: 'your-linkedin-handle' },
  { key: 'hackerrank', label: 'HackerRank', placeholder: 'your-hackerrank-handle' },
  { key: 'codechef', label: 'CodeChef', placeholder: 'your-codechef-handle' },
];

export default function Settings() {
  const { user, setUser } = useAuth();
  const { register, control, handleSubmit, formState: { isSubmitting } } = useForm({
    defaultValues: {
      githubUsername: user?.githubUsername || '',
      leetcodeUsername: user?.leetcodeUsername || '',
      linkedin: { username: user?.linkedin?.username || '', enabled: user?.linkedin?.enabled || false },
      hackerrank: { username: user?.hackerrank?.username || '', enabled: user?.hackerrank?.enabled || false },
      codechef: { username: user?.codechef?.username || '', enabled: user?.codechef?.enabled || false },
    },
  });

  async function onSubmit(data) {
    try {
      const res = await api.put('/users/me', data);
      toast.success('Settings saved');
      if (setUser) setUser(res.data.user);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not save settings');
    }
  }

  return (
    <div className="space-y-6 max-w-xl">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted text-sm mt-1">Connect the accounts DevInsight AI should analyze.</p>
      </div>

      <Card hover={false} className="p-6 space-y-4">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-muted">Name</p>
          <p className="mt-1 text-sm">{user?.name}</p>
        </div>
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-muted">Email</p>
          <p className="mt-1 text-sm">{user?.email}</p>
        </div>
      </Card>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Core platforms — always part of the analysis */}
        <Card hover={false} className="p-6 space-y-4">
          <p className="text-xs font-mono uppercase tracking-wider text-muted">Core platforms</p>
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-muted">GitHub username</label>
            <input {...register('githubUsername')} className="w-full mt-2 bg-black border border-hair rounded-xl px-4 py-2.5 text-sm outline-none focus:border-white/40" placeholder="octocat" />
          </div>
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-muted">LeetCode username</label>
            <input {...register('leetcodeUsername')} className="w-full mt-2 bg-black border border-hair rounded-xl px-4 py-2.5 text-sm outline-none focus:border-white/40" placeholder="your-leetcode-handle" />
          </div>
        </Card>

        {/* Optional platforms — user decides which to include */}
        <Card hover={false} className="p-6 space-y-5">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-muted">Optional platforms</p>
            <p className="text-muted text-xs mt-1">Turn on the ones you want counted in your Developer Health Score. You can flip these off any time.</p>
          </div>
          {OPTIONAL_PLATFORMS.map((p) => (
            <div key={p.key} className="border-t border-hair pt-4 first:border-0 first:pt-0">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">{p.label}</p>
                <Controller
                  name={`${p.key}.enabled`}
                  control={control}
                  render={({ field }) => <Toggle checked={field.value} onChange={field.onChange} label={`Enable ${p.label}`} />}
                />
              </div>
              <Controller
                name={`${p.key}.enabled`}
                control={control}
                render={({ field: { value: enabled } }) => (
                  <AnimatePresence>
                    {enabled && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <input
                          {...register(`${p.key}.username`)}
                          className="w-full mt-3 bg-black border border-hair rounded-xl px-4 py-2.5 text-sm outline-none focus:border-white/40"
                          placeholder={p.placeholder}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              />
            </div>
          ))}
        </Card>

        <Button type="submit" className="px-6 py-2.5 text-sm" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Save changes'}
        </Button>
      </form>
    </div>
  );
}
