import { motion } from 'framer-motion';

const hotspots = [
  { id: 'about', label: 'Center Circle · About', pos: 'left-1/2 top-1/2' },
  { id: 'projects', label: 'Left Wing · Projects', pos: 'left-[16%] top-[48%]' },
  { id: 'skills', label: 'Right Wing · Skills', pos: 'left-[84%] top-[48%]' },
  { id: 'experience', label: 'Midfield · Experience', pos: 'left-1/2 top-[27%]' },
  { id: 'contact', label: 'Goal Area · Contact', pos: 'left-1/2 top-[82%]' },
];

function HeroSection({ onNavigate }) {
  return (
    <section id="hero" className="relative overflow-hidden px-4 pb-20 pt-14 md:pt-20">
      <div className="mx-auto grid w-full max-w-6xl gap-7 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-sm md:p-8"
        >
          <p className="text-xs uppercase tracking-[0.24em] text-accent">Scouting Identity</p>
          <h1 className="mt-3 text-4xl font-black text-white md:text-6xl">Your Name</h1>
          <p className="mt-2 text-base text-slate-300 md:text-lg">Computer Science Student · Software Engineer</p>
          <p className="mt-4 max-w-2xl text-slate-300">
            Building clean, high-impact software with a footballer’s mindset.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <button onClick={() => onNavigate('projects')} className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-black hover:brightness-110">View Projects</button>
            <button onClick={() => onNavigate('contact')} className="rounded-full border border-white/25 px-4 py-2 text-sm text-slate-100 hover:bg-white/10">Contact Me</button>
            <button className="rounded-full border border-white/25 px-4 py-2 text-sm text-slate-100 hover:bg-white/10">Resume</button>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {['Education', 'Technical Focus', 'Interests', 'Career Goals'].map((item) => (
              <div key={item} className="rounded-xl border border-white/10 bg-black/20 p-3 text-sm text-slate-300">
                <p className="text-xs uppercase tracking-[0.2em] text-accent">{item}</p>
                <p className="mt-1">Placeholder content</p>
              </div>
            ))}
          </div>
        </motion.article>

        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
          className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-soft"
        >
          <p className="mb-3 text-xs uppercase tracking-[0.22em] text-slate-300">Pitch Navigation</p>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-b from-[#167f4f] to-[#0c4f32]">
            <div className="absolute inset-4 rounded-xl border border-white/70" />
            <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/80" />
            {hotspots.map((spot) => (
              <button
                key={spot.id}
                onClick={() => onNavigate(spot.id)}
                className={`group absolute ${spot.pos} -translate-x-1/2 -translate-y-1/2`}
                aria-label={spot.label}
              >
                <span className="block h-5 w-5 rounded-full border-2 border-white bg-accent shadow-[0_0_18px_rgba(56,189,248,0.85)] transition group-hover:scale-125" />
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
