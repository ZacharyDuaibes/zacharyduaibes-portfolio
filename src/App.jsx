import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

const hotspots = [
  { id: 'about', label: 'Center Circle · About', classes: 'left-1/2 top-1/2' },
  { id: 'projects', label: 'Left Wing · Projects', classes: 'left-[17%] top-1/2' },
  { id: 'skills', label: 'Right Wing · Skills', classes: 'left-[83%] top-1/2' },
  { id: 'experience', label: 'Midfield · Experience', classes: 'left-1/2 top-[28%]' },
  { id: 'contact', label: 'Goal Area · Contact', classes: 'left-1/2 top-[85%]' },
];

const projects = [
  {
    name: 'TacticBoard AI',
    description: 'A visual analytics dashboard for soccer match events.',
    tech: ['React', 'Node.js', 'D3'],
    features: ['Real-time event timeline', 'Role-based dashboards', 'Export reports'],
  },
  {
    name: 'Campus Kick Scheduler',
    description: 'Team scheduling app used for student club training sessions.',
    tech: ['Next.js', 'Firebase', 'Tailwind'],
    features: ['Auto conflict detection', 'Player RSVP flow', 'Attendance insights'],
  },
  {
    name: 'ScoutLens',
    description: 'Computer vision prototype for player movement heatmaps.',
    tech: ['Python', 'OpenCV', 'FastAPI'],
    features: ['Pose-tracking pipeline', 'Heatmap overlays', 'REST integration'],
  },
];

const timeline = [
  {
    title: 'Software Engineering Intern · Tech Club Lab',
    date: 'May 2025 – Aug 2025',
    points: ['Built internal tools for event operations.', 'Reduced setup time by 35%.'],
  },
  {
    title: 'B.Sc. in Computer Science · University Name',
    date: '2022 – 2026',
    points: ['Focus: Full-stack development and AI.', 'Led football analytics student project.'],
  },
  {
    title: 'Freelance Frontend Developer',
    date: '2024 – Present',
    points: ['Designed responsive sites for local businesses.', 'Improved Lighthouse scores above 90.'],
  },
];

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function App() {
  const reduceMotion = useReducedMotion();
  const [mode, setMode] = useState('day');
  const [activeSection, setActiveSection] = useState('about');
  const [introDone, setIntroDone] = useState(false);
  const [count, setCount] = useState(3);

  useEffect(() => {
    if (reduceMotion) {
      setIntroDone(true);
      return;
    }
    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setTimeout(() => setIntroDone(true), 400);
          return 0;
        }
        return prev - 1;
      });
    }, 700);
    return () => clearInterval(timer);
  }, [reduceMotion]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.45 }
    );

    navItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', mode === 'night');
  }, [mode]);

  const sectionsProgress = useMemo(() => {
    const index = navItems.findIndex((item) => item.id === activeSection);
    return `${Math.max(index + 1, 1)} / ${navItems.length}`;
  }, [activeSection]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-night dark:text-slate-100">
      <AnimatePresence>
        {!introDone && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-night text-white"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="rounded-2xl border border-white/20 bg-white/5 p-10 text-center shadow-glow backdrop-blur">
              <p className="text-sm uppercase tracking-[0.35em] text-white/70">Matchday Intro</p>
              <motion.h1
                key={count}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="my-5 text-7xl font-black"
              >
                {count === 0 ? 'Kick Off' : count}
              </motion.h1>
              <div className="mx-auto h-1.5 w-52 overflow-hidden rounded-full bg-white/20">
                <motion.div
                  className="h-full bg-accent"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 2.2, ease: 'easeInOut' }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-slate-900/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <button onClick={() => scrollToSection('about')} className="font-bold tracking-wide">
            ⚽ Matchday Portfolio
          </button>
          <nav className="hidden gap-2 md:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`rounded-full px-3 py-1 text-sm transition ${
                  activeSection === item.id
                    ? 'bg-pitch text-white'
                    : 'hover:bg-slate-200 dark:hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <div className="rounded-lg border border-slate-300 px-2 py-1 text-xs dark:border-white/20">
              Scoreboard {sectionsProgress}
            </div>
            <button
              onClick={() => setMode(mode === 'day' ? 'night' : 'day')}
              className="rounded-full border border-slate-300 px-3 py-1 text-xs dark:border-white/20"
            >
              {mode === 'day' ? '🌞 Day Match' : '🌙 Night Match'}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section id="about" className="relative isolate overflow-hidden border-b border-slate-200 px-4 py-20 dark:border-white/10">
          <div className="pitch-bg absolute inset-0 -z-10 opacity-90 dark:opacity-60" />
          <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-center">
            <div>
              <p className="mb-2 text-sm uppercase tracking-[0.25em] text-accent">Kick-Off / About Me</p>
              <h1 className="text-4xl font-black md:text-6xl">Computer Science Student Building Match-Winning Products</h1>
              <p className="mt-5 max-w-xl text-slate-700 dark:text-slate-300">
                I am a CS student passionate about building clean, performant web apps. Soccer shapes how I
                collaborate, solve problems, and keep improving every week.
              </p>
            </div>
            <div className="relative rounded-3xl border border-white/30 bg-white/50 p-6 shadow-glow backdrop-blur dark:bg-white/10">
              <p className="mb-4 text-xs uppercase tracking-widest text-slate-600 dark:text-slate-300">Pitch Navigation</p>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/50 bg-pitch-dark/90">
                <div className="absolute inset-4 rounded-xl border border-white/70" />
                <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/80" />
                {hotspots.map((spot) => (
                  <button
                    key={spot.id}
                    onClick={() => scrollToSection(spot.id)}
                    className={`group absolute ${spot.classes} -translate-x-1/2 -translate-y-1/2`}
                    aria-label={spot.label}
                  >
                    <span className="block h-5 w-5 rounded-full border-2 border-white bg-accent shadow-lg transition group-hover:scale-125" />
                    <span className="pointer-events-none absolute left-1/2 top-7 -translate-x-1/2 whitespace-nowrap rounded bg-black/75 px-2 py-1 text-[10px] text-white opacity-0 transition group-hover:opacity-100">
                      {spot.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="mx-auto mt-10 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {['Education: B.Sc. Computer Science', 'Interests: Soccer + UI/UX', 'Technical Focus: React & APIs', 'Career Goal: Product Engineer'].map((card) => (
              <div key={card} className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm dark:border-white/10 dark:bg-white/5">
                {card}
              </div>
            ))}
          </div>
        </section>

        <SectionTitle id="projects" kicker="Match Highlights" title="Projects" />
        <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-16 md:grid-cols-3">
          {projects.map((project) => (
            <FlipCard key={project.name} project={project} />
          ))}
        </section>

        <SectionTitle id="skills" kicker="Training Ground" title="Skills Formation" />
        <section className="mx-auto max-w-6xl px-4 pb-16">
          <div className="formation-grid">
            <SkillLane title="Attackers · Frontend" skills={['React', 'Tailwind', 'TypeScript', 'Framer Motion']} />
            <SkillLane title="Midfield · Backend" skills={['Node.js', 'Express', 'Python', 'REST APIs']} />
            <SkillLane title="Defenders · Data & Tools" skills={['PostgreSQL', 'MongoDB', 'Git', 'Testing']} />
            <SkillLane title="Goalkeeper · DevOps" skills={['Docker', 'CI/CD', 'Vercel', 'Monitoring']} />
          </div>
        </section>

        <SectionTitle id="experience" kicker="Season Timeline" title="Experience" />
        <section className="mx-auto grid max-w-4xl gap-4 px-4 pb-16">
          {timeline.map((item) => (
            <details key={item.title} className="group rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5">
              <summary className="cursor-pointer list-none">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-semibold">{item.title}</h3>
                  <span className="text-xs text-slate-500">{item.date}</span>
                </div>
              </summary>
              <ul className="mt-3 list-disc pl-5 text-sm text-slate-700 dark:text-slate-300">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </details>
          ))}
        </section>

        <SectionTitle id="contact" kicker="Final Whistle" title="Start the Next Match" />
        <section className="mx-auto max-w-4xl px-4 pb-24">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-glow dark:border-white/10 dark:bg-white/5">
            <div className="mb-5 grid gap-2 text-sm sm:grid-cols-2">
              <a href="#" className="underline">Email: yourname@email.com</a>
              <a href="#" className="underline">LinkedIn</a>
              <a href="#" className="underline">GitHub</a>
              <a href="#" className="underline">Download Resume</a>
            </div>
            <form className="grid gap-3">
              <input className="rounded-xl border border-slate-300 bg-transparent p-3" placeholder="Your name" />
              <input className="rounded-xl border border-slate-300 bg-transparent p-3" placeholder="Your email" />
              <textarea className="min-h-28 rounded-xl border border-slate-300 bg-transparent p-3" placeholder="Tell me about your project" />
              <button className="w-fit rounded-full bg-pitch px-5 py-2 text-white">Let’s Talk</button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}

function SectionTitle({ id, kicker, title }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-4 pt-16">
      <p className="text-xs uppercase tracking-[0.25em] text-accent">{kicker}</p>
      <h2 className="mb-6 text-3xl font-black md:text-5xl">{title}</h2>
    </section>
  );
}

function FlipCard({ project }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.article
      whileHover={{ y: -5 }}
      className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition dark:border-white/10 dark:bg-white/5"
      onClick={() => setOpen((v) => !v)}
    >
      <p className="text-xs uppercase tracking-widest text-accent">Highlight Card</p>
      <h3 className="mt-2 text-xl font-bold">{project.name}</h3>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{project.description}</p>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
            <p className="mt-3 text-sm"><strong>Tech:</strong> {project.tech.join(' · ')}</p>
            <ul className="mt-2 list-disc pl-5 text-sm">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <div className="mt-4 flex gap-2">
              <button className="rounded-full border px-3 py-1 text-xs">GitHub</button>
              <button className="rounded-full border px-3 py-1 text-xs">Live Demo</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

function SkillLane({ title, skills }) {
  return (
    <div className="rounded-2xl border border-white/50 bg-gradient-to-br from-pitch/95 to-pitch-dark p-5 text-white shadow-glow">
      <h3 className="mb-3 text-sm uppercase tracking-widest">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span key={skill} className="rounded-full border border-white/50 bg-white/10 px-3 py-1 text-sm transition hover:scale-105 hover:bg-white/20">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default App;
