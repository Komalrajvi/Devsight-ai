import { NavLink, useLocation } from 'react-router-dom';
import {
  HiOutlineViewGrid, HiOutlineSparkles, HiOutlineCog, HiOutlineLogout,
  HiOutlineCode, HiOutlinePuzzle, HiOutlineUserGroup, HiOutlineBriefcase, HiOutlineShieldCheck,
  HiChevronDown,
} from 'react-icons/hi';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';

// Final information architecture: Dashboard, Platforms (GitHub / LeetCode /
// LinkedIn), Career (Job Matcher), Insights, Integrations, Settings.
const TOP_ITEMS = [
  { to: '/dashboard', icon: HiOutlineViewGrid, label: 'Dashboard', end: true },
];

const GROUPS = [
  {
    label: 'Platforms',
    items: [
      { to: '/dashboard/platforms/github', icon: HiOutlineCode, label: 'GitHub' },
      { to: '/dashboard/platforms/leetcode', icon: HiOutlinePuzzle, label: 'LeetCode' },
      { to: '/dashboard/platforms/linkedin', icon: HiOutlineUserGroup, label: 'LinkedIn' },
    ],
  },
  {
    label: 'Career',
    items: [
      { to: '/dashboard/career/jobs', icon: HiOutlineBriefcase, label: 'Job Matcher' },
    ],
  },
];

const BOTTOM_ITEMS = [
  { to: '/dashboard/insights', icon: HiOutlineSparkles, label: 'Insights' },
  { to: '/dashboard/integrations', icon: HiOutlineShieldCheck, label: 'Integrations' },
  { to: '/dashboard/settings', icon: HiOutlineCog, label: 'Settings' },
];

function NavItem({ to, icon: Icon, label, end, collapsed }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
          isActive ? 'bg-white text-black' : 'text-muted hover:bg-white/5 hover:text-white'
        }`
      }
    >
      <Icon size={18} />
      {!collapsed && label}
    </NavLink>
  );
}

function NavGroup({ group, collapsed }) {
  const location = useLocation();
  const containsActive = group.items.some((i) => location.pathname.startsWith(i.to));
  const [open, setOpen] = useState(containsActive);

  if (collapsed) {
    // Collapsed sidebar: flatten the group, skip the header/toggle.
    return (
      <>
        {group.items.map((item) => <NavItem key={item.to} {...item} collapsed={collapsed} />)}
      </>
    );
  }

  return (
    <div>
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-3 py-2 text-[10px] font-mono uppercase tracking-wider text-faint hover:text-muted transition-colors"
      >
        {group.label}
        <motion.span animate={{ rotate: open ? 0 : -90 }} transition={{ duration: 0.2 }}>
          <HiChevronDown size={12} />
        </motion.span>
      </button>
      {open && (
        <div className="flex flex-col gap-1">
          {group.items.map((item) => <NavItem key={item.to} {...item} collapsed={collapsed} />)}
        </div>
      )}
    </div>
  );
}

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { logout, user } = useAuth();

  return (
    <motion.aside
      animate={{ width: collapsed ? 76 : 240 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="hidden md:flex flex-col shrink-0 border-r border-hair bg-bg2 h-screen sticky top-0 py-6"
    >
      <div className="px-5 flex items-center justify-between mb-8">
        {!collapsed && (
          <span className="font-semibold text-sm flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-white text-black flex items-center justify-center font-mono text-[10px] font-bold">DI</span>
            DevInsight
          </span>
        )}
        <button onClick={() => setCollapsed((c) => !c)} className="text-faint hover:text-white transition-colors text-xs">
          {collapsed ? '»' : '«'}
        </button>
      </div>

      <nav className="flex-1 flex flex-col gap-1 px-3 overflow-y-auto">
        {TOP_ITEMS.map((item) => <NavItem key={item.to} {...item} collapsed={collapsed} />)}

        <div className="my-2 border-t border-hair mx-1" />
        {GROUPS.map((group) => <NavGroup key={group.label} group={group} collapsed={collapsed} />)}
        <div className="my-2 border-t border-hair mx-1" />

        {BOTTOM_ITEMS.map((item) => <NavItem key={item.to} {...item} collapsed={collapsed} />)}
      </nav>

      <div className="px-3 mt-4 pt-4 border-t border-hair">
        {!collapsed && user && (
          <p className="px-3 text-xs text-faint font-mono mb-2 truncate">{user.email}</p>
        )}
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-muted hover:bg-white/5 hover:text-white transition-colors"
        >
          <HiOutlineLogout size={18} />
          {!collapsed && 'Sign out'}
        </button>
      </div>
    </motion.aside>
  );
}
