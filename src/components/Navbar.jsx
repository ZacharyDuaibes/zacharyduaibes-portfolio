import { navItems } from '../content/siteData';

function Navbar({ activeId, onNavigate, mode, onToggleMode }) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080f18]/80 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
        <button onClick={() => onNavigate('hero')} className="text-sm font-semibold tracking-[0.2em] text-white">
          MATCHDAY PORTFOLIO
        </button>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.slice(1).map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`rounded-full px-3 py-1.5 text-sm transition ${
                activeId === item.id
                  ? 'bg-accent text-black'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="rounded-lg border border-white/20 px-2 py-1 text-xs text-slate-300">Live Section: {activeId}</div>
          <button
            onClick={onToggleMode}
            className="rounded-full border border-white/20 px-3 py-1 text-xs text-slate-200"
          >
            {mode === 'day' ? '🌞 Day Match' : '🌙 Night Match'}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
