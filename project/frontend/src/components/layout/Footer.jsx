import { Link } from 'react-router-dom';

const COLUMNS = [
  { title: 'Product', links: [['Features', '#features'], ['Pricing', '#pricing'], ['How it works', '#how']] },
  { title: 'Company', links: [['About', '#'], ['Blog', '#'], ['Careers', '#']] },
  { title: 'Legal', links: [['Privacy', '#'], ['Terms', '#']] },
];

export default function Footer() {
  return (
    <footer className="border-t border-hair">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-5 gap-10">
        <div className="col-span-2">
          <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="w-7 h-7 rounded-md bg-white text-black flex items-center justify-center font-mono text-xs font-bold">DI</span>
            DevInsight AI
          </Link>
          <p className="text-muted text-sm mt-4 max-w-xs">The developer intelligence layer for GitHub, GitLab, and LeetCode.</p>
        </div>
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <p className="font-semibold text-sm mb-4">{col.title}</p>
            <ul className="space-y-3 text-sm text-muted">
              {col.links.map(([label, href]) => (
                <li key={label}><a href={href} className="hover:text-white transition-colors">{label}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-hair py-6 text-center text-xs text-faint font-mono">
        © {new Date().getFullYear()} DevInsight AI. Built for developers.
      </div>
    </footer>
  );
}
