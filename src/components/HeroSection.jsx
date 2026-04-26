import { motion } from 'framer-motion';

const hotspots = [
  // placed to reflect soccer shape: wings, midfield, and attacking penalty area.
  { id: 'projects', label: 'Projects · Left Wing', pos: 'left-[15%] top-[34%]' },
  { id: 'skills', label: 'Skills · Right Wing', pos: 'left-[85%] top-[34%]' },
  { id: 'experience', label: 'Experience · Midfield', pos: 'left-1/2 top-[44%]' },
  { id: 'about', label: 'About · Center Circle', pos: 'left-1/2 top-1/2' },
  { id: 'contact', label: 'Contact · Penalty Area', pos: 'left-1/2 top-[78%]' },
];

const strengths = [
  { name: 'Problem Solving', value: 92 },
  { name: 'Systems Thinking', value: 89 },
  { name: 'Full-Stack Development', value: 90 },
  { name: 'UI/UX', value: 86 },
  { name: 'Debugging', value: 91 },
];

function HeroSection({ onNavigate }) {
  return (
    <section id="hero" className="relative overflow-hidden px-4 pb-20 pt-14 md:pt-20">
      <div className="mx-auto grid w-full max-w-6xl gap-7 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-sm md:p-8"
        >
          <p className="text-xs uppercase tracking-[0.24em] text-accent">Scouting Profile</p>
          <h1 className="mt-3 text-4xl font-black text-white md:text-6xl">Your Name</h1>
          <p className="mt-2 text-base text-slate-300 md:text-lg">Computer Science Student / Software Developer</p>
          <p className="mt-4 max-w-2xl text-slate-300">
            Building clean, high-impact software with discipline, strategy, and team-first execution.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <button
              onClick={() => onNavigate('projects')}
              className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-black transition hover:brightness-110"
            >
              View Projects
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="rounded-full border border-white/25 px-4 py-2 text-sm text-slate-100 transition hover:bg-white/10"
            >
              Contact Me
            </button>
            <button className="rounded-full border border-white/25 px-4 py-2 text-sm text-slate-100 transition hover:bg-white/10">
              Resume
            </button>
          </div>

          <div className="mt-7 rounded-2xl border border-white/10 bg-black/25 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-300">Strength Ratings</p>
            <div className="mt-3 space-y-3">
              {strengths.map((item) => (
                <div key={item.name}>
                  <div className="mb-1 flex items-center justify-between text-xs text-slate-300">
                    <span>{item.name}</span>
                    <span>{item.value}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/15">
                    <motion.div
                      className="h-full rounded-full bg-accent"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.value}%` }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 0.7, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.article>

        <motion.aside
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: 'easeOut' }}
          className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-soft"
        >
          <p className="mb-3 text-xs uppercase tracking-[0.22em] text-slate-300">Interactive Pitch Map</p>
          <div className="pitch relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-b from-[#198b57] to-[#0e5b3a]">
            <div className="field-line absolute inset-4 rounded-xl border border-white/80" />
            <div className="field-line absolute inset-x-4 top-1/2 border-t border-white/80" />
            <div className="field-line absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/80" />

            <div className="field-line absolute left-1/2 top-4 h-[18%] w-[45%] -translate-x-1/2 rounded-b-2xl border border-t-0 border-white/80" />
            <div className="field-line absolute left-1/2 top-4 h-[9%] w-[20%] -translate-x-1/2 rounded-b-xl border border-t-0 border-white/80" />

            <div className="field-line absolute bottom-4 left-1/2 h-[18%] w-[45%] -translate-x-1/2 rounded-t-2xl border border-b-0 border-white/80" />
            <div className="field-line absolute bottom-4 left-1/2 h-[9%] w-[20%] -translate-x-1/2 rounded-t-xl border border-b-0 border-white/80" />

            {hotspots.map((spot) => (
              <button
                key={spot.id}
                onClick={() => onNavigate(spot.id)}
                className={`group absolute ${spot.pos} -translate-x-1/2 -translate-y-1/2`}
                aria-label={spot.label}
              >
                <span className="block h-5 w-5 rounded-full border-2 border-white bg-accent shadow-[0_0_20px_rgba(56,189,248,0.9)] transition duration-300 group-hover:scale-125" />
                <span className="pointer-events-none absolute left-1/2 top-7 -translate-x-1/2 whitespace-nowrap rounded-md bg-black/80 px-2 py-1 text-[10px] text-white opacity-0 transition group-hover:opacity-100">
                  {spot.label}
                </span>
              </button>
            ))}
          </div>
        </motion.aside>
      </div>
    </section>
  );
}

export default HeroSection;
