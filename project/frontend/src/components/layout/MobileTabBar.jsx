import { NavLink } from 'react-router-dom';
import { HiOutlineViewGrid, HiOutlineCode, HiOutlineBriefcase, HiOutlineShieldCheck, HiOutlineCog } from 'react-icons/hi';

// Mirrors the desktop sidebar's final information architecture, flattened
// for a 5-tab bar (Platforms collapses to its most-used entry — GitHub —
// the other platform/career pages are reachable from Dashboard's quick-nav
// grid on mobile, since there's no room here for a full nested menu).
const ITEMS = [
  { to: '/dashboard', icon: HiOutlineViewGrid, label: 'Dashboard', end: true },
  { to: '/dashboard/platforms/github', icon: HiOutlineCode, label: 'Platforms' },
  { to: '/dashboard/career/jobs', icon: HiOutlineBriefcase, label: 'Career' },
  { to: '/dashboard/integrations', icon: HiOutlineShieldCheck, label: 'Integrations' },
  { to: '/dashboard/settings', icon: HiOutlineCog, label: 'Settings' },
];

// Bottom tab bar shown only on mobile — the Sidebar is desktop-only
// (`hidden md:flex`), so without this the dashboard had no navigation
// at all on small screens.
export default function MobileTabBar() {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-black/90 backdrop-blur-xl border-t border-hair pb-[env(safe-area-inset-bottom)]">
      <div className="grid grid-cols-5">
        {ITEMS.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 py-2.5 text-[10px] font-medium transition-colors ${
                isActive ? 'text-white' : 'text-faint'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
