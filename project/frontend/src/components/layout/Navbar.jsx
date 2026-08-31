import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { NAV_LINKS } from '../../constants/nav';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import Button from '../ui/Button';
import { useAuth } from '../../hooks/useAuth';

export default function Navbar() {
  const scrolled = useScrollSpy(20);
  const [open, setOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? 'bg-black/70 backdrop-blur-xl border-hair' : 'border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="w-7 h-7 rounded-md bg-white text-black flex items-center justify-center font-mono text-xs font-bold">DI</span>
          DevInsight <span className="text-muted font-normal">AI</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm text-muted font-medium">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-white transition-colors">{l.label}</a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <Button to="/dashboard" variant="primary" className="px-4 py-2 text-sm">Dashboard</Button>
          ) : (
            <>
              <Link to="/login" className="text-sm text-muted hover:text-white transition-colors px-3 py-2">Sign in</Link>
              <Button to="/register" variant="primary" className="px-4 py-2 text-sm">Get started free</Button>
            </>
          )}
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="md:hidden w-9 h-9 flex items-center justify-center border border-hair rounded-lg"
          aria-label="Toggle menu"
        >
          {open ? <HiX size={18} /> : <HiMenu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-black/95 border-b border-hair"
          >
            <div className="flex flex-col gap-1 px-6 pb-6">
              {NAV_LINKS.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 text-muted">{l.label}</a>
              ))}
              {isAuthenticated ? (
                <Button to="/dashboard" className="mt-2 py-2.5 text-sm">Dashboard</Button>
              ) : (
                <Button to="/register" className="mt-2 py-2.5 text-sm">Get started free</Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
