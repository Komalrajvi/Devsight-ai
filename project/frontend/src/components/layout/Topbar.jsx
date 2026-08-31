import { HiOutlineSearch, HiOutlineBell } from 'react-icons/hi';
import { useAuth } from '../../hooks/useAuth';

export default function Topbar() {
  const { user } = useAuth();
  const initials = user?.name?.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase() || '?';

  return (
    <header className="h-16 border-b border-hair flex items-center justify-between gap-3 px-4 sm:px-6 sticky top-0 bg-black/80 backdrop-blur-xl z-30">
      <div className="flex items-center gap-2 text-muted bg-card2 border border-hair rounded-full px-4 py-2 w-full max-w-[140px] sm:max-w-xs">
        <HiOutlineSearch size={16} className="shrink-0" />
        <input placeholder="Search..." className="bg-transparent outline-none text-sm w-full placeholder:text-faint min-w-0" />
      </div>
      <div className="flex items-center gap-4">
        <button className="relative text-muted hover:text-white transition-colors">
          <HiOutlineBell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-white" />
        </button>
        <span className="w-9 h-9 rounded-full bg-card2 border border-hair flex items-center justify-center text-xs font-mono">
          {initials}
        </span>
      </div>
    </header>
  );
}
