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
  { id: 'about', label: 'Center Circle · About', position: 'left-1/2 top-1/2' },
  { id: 'projects', label: 'Left Wing · Projects', position: 'left-[16%] top-1/2' },
  { id: 'skills', label: 'Right Wing · Skills', position: 'left-[84%] top-1/2' },
  { id: 'experience', label: 'Midfield · Experience', position: 'left-1/2 top-[27%]' },
  { id: 'contact', label: 'Goal Area · Contact', position: 'left-1/2 top-[84%]' },
];

const statRatings = [
  { label: 'Problem Solving', score: 92 },
  { label: 'Systems Thinking', score: 88 },
  { label: 'Full-Stack Dev', score: 90 },
  { label: 'UI/UX', score: 86 },
  { label: 'Debugging', score: 91 },
];

const highlights = [
  { title: 'Education', content: 'B.S. Computer Science · Class of 2026' },
  { title: 'Interests', content: 'Soccer, product design, frontend motion systems' },
  { title: 'Technical Focus', content: 'React, APIs, scalable UI architecture' },
  { title: 'Career Goal', content: 'Build high-impact products with strong UX and engineering quality' },
];

const projects = [
  {
    name: 'TacticBoard Analytics',
    description: 'A match-analysis dashboard that turns event streams into tactical insights.',
    tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    features: ['Interactive match timeline', 'Heatmap + passing lanes', 'Coach-ready PDF summaries'],
    github: '#',
    demo: '#',
  },
  {
    name: 'SquadSync Scheduler',
    description: 'Smart scheduler for student teams, labs, and campus clubs.',
    tech: ['Next.js', 'Firebase', 'Tailwind CSS'],
    features: ['Conflict detection', 'Automated reminders', 'Attendance insights dashboard'],
    github: '#',
    demo: '#',
  },
  {
    name: 'ScoutLens CV',
    description: 'Computer vision prototype for movement tracking and performance overlays.',
    tech: ['Python', 'OpenCV', 'FastAPI'],
    features: ['Frame-level pose extraction', 'Movement density map', 'Data export API'],
    github: '#',
    demo: '#',
  },
];

const skillGroups = [
  {
    lane: 'Attackers · Frontend',
    note: 'Interfaces that feel sharp, fast, and intuitive.',
    skills: ['React', 'TypeScript', 'Tailwind', 'Framer Motion', 'Accessibility'],
  },
  {
    lane: 'Midfield · Backend',
    note: 'Application logic, APIs, and orchestration.',
    skills: ['Node.js', 'Express', 'Python', 'REST APIs', 'Auth'],
  },
  {
    lane: 'Defenders · Data & Tooling',
    note: 'Reliable storage and team workflows.',
    skills: ['PostgreSQL', 'MongoDB', 'Prisma', 'Git', 'Testing'],
  },
  {
    lane: 'Goalkeeper · Reliability',
    note: 'Delivery, observability, and production confidence.',
    skills: ['Docker', 'CI/CD', 'Vercel', 'Monitoring', 'Debugging'],
  },
];

const experiences = [
  {
    org: 'University Innovation Lab',
    role: 'Software Engineering Intern',
    date: 'May 2025 – Aug 2025',
    bullets: [
      'Developed internal event tooling used by 12+ student teams.',
      'Improved deployment workflow and reduced release errors by 30%.',
      'Built reusable React components for operational dashboards.',
    ],
  },
  {
    org: 'Computer Science Program',
    role: 'B.S. Computer Science',
    date: '2022 – 2026',
    bullets: [
      'Focus on full-stack architecture, systems design, and human-centered UI.',
      'Led a soccer data project translating match events into visual analytics.',
    ],
  },
  {
    org: 'Freelance',
    role: 'Frontend Developer',
    date: '2024 – Present',
    bullets: [
      'Designed and shipped responsive websites for small businesses.',
      'Raised Lighthouse performance and accessibility scores above 90.',
      'Translated rough ideas into polished, production-ready interfaces.',
    ],
  },
];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function App() {
  const reduceMotion = useReducedMotion();
  const [mode, setMode] = useState('night');
  const [active, setActive] = useState('about');
  const [introDone, setIntroDone] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [selectedProject, setSelectedProject] = useState(null);
  const [quickNavOpen, setQuickNavOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', mode === 'night');
  }, [mode]);

  useEffect(() => {
    if (reduceMotion) {
      setIntroDone(true);
      return;
    }
    const timer = window.setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          window.setTimeout(() => setIntroDone(true), 450);
          return 0;
        }
        return prev - 1;
      });
    }, 650);

    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.45 }
    );

    navItems.forEach((item) => {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKey = (event) => {
      if ((event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) || event.key === '/') {
        event.preventDefault();
        setQuickNavOpen((prev) => !prev);
      }
      if (event.key === 'Escape') {
        setQuickNavOpen(false);
        setSelectedProject(null);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const progress = useMemo(() => {
    const idx = navItems.findIndex((item) => item.id === active);
    return `${Math.max(1, idx + 1)} / ${navItems.length}`;
  }, [active]);

  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-900 transition-colors duration-300 dark:bg-[#070d16] dark:text-zinc-100">
      <AmbientBackdrop />

      <AnimatePresence>
        {!introDone && (
          <KickoffIntro countdown={countdown} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {quickNavOpen && (
          <QuickNav
            onClose={() => setQuickNavOpen(false)}
            onSelect={(id) => {
              scrollToSection(id);
              setQuickNavOpen(false);
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>

      <header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-black/20">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-sm font-semibold tracking-[0.18em] text-zinc-700 dark:text-zinc-200">
            MATCHDAY PORTFOLIO
          </button>

          <nav className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`rounded-full px-3 py-1.5 text-sm transition ${
                  active === item.id
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/40'
                    : 'text-zinc-700 hover:bg-zinc-200 dark:text-zinc-300 dark:hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              className="hidden rounded-lg border border-zinc-300 px-2 py-1 text-xs dark:border-white/20 md:inline-block"
              onClick={() => setQuickNavOpen(true)}
            >
              Quick Nav ⌘K
            </button>
            <div className="rounded-lg border border-zinc-300 px-2 py-1 text-xs dark:border-white/20">
              Scoreboard {progress}
            </div>
            <button
              onClick={() => setMode((prev) => (prev === 'day' ? 'night' : 'day'))}
              className="rounded-full border border-zinc-300 px-3 py-1 text-xs dark:border-white/20"
            >
              {mode === 'day' ? '🌞 Day Match' : '🌙 Night Match'}
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        <Hero onProjectClick={() => scrollToSection('projects')} onContactClick={() => scrollToSection('contact')} />

        <Section id="about" kicker="About Me" title="Scouting Report" blurb="A quick profile of how I approach software engineering.">
          <div className="grid gap-8 lg:grid-cols-2">
            <motion.p variants={reveal} className="rounded-3xl border border-white/20 bg-white/70 p-6 leading-relaxed shadow-xl dark:bg-white/5">
              I’m a computer science student focused on building reliable, human-centered software. Soccer is a major part of my life,
              and it shapes how I work: strategy before execution, discipline in practice, vision for the bigger system, and teamwork for delivery.
              I love turning complex ideas into interfaces that feel clear, quick, and trustworthy.
            </motion.p>
            <div className="grid gap-4 sm:grid-cols-2">
              {highlights.map((item) => (
                <motion.article key={item.title} variants={reveal} className="rounded-2xl border border-white/30 bg-white/70 p-4 shadow-lg dark:bg-white/5">
                  <p className="text-xs uppercase tracking-[0.2em] text-emerald-500">{item.title}</p>
                  <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-200">{item.content}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </Section>

        <Section id="projects" kicker="Projects" title="Match Highlights" blurb="Interactive builds with measurable impact.">
          <div className="staggered-grid">
            {projects.map((project) => (
              <ProjectCard key={project.name} project={project} onOpen={() => setSelectedProject(project)} />
            ))}
          </div>
        </Section>

        <Section id="skills" kicker="Skills" title="Tactical Formation" blurb="A formation-based view of my technical stack.">
          <motion.div variants={reveal} className="pitch-panel rounded-3xl border border-white/20 p-5 md:p-8">
            <div className="mb-6 grid gap-3 md:grid-cols-2">
              {skillGroups.map((group) => (
                <article key={group.lane} className="rounded-2xl border border-white/20 bg-black/25 p-4">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">{group.lane}</h3>
                  <p className="mt-1 text-sm text-zinc-200">{group.note}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/35 bg-white/10 px-3 py-1 text-xs text-white transition hover:-translate-y-0.5 hover:bg-white/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </motion.div>
        </Section>

        <Section id="experience" kicker="Experience" title="Season Timeline" blurb="Roles, impact, and milestones over recent seasons.">
          <div className="space-y-4">
            {experiences.map((entry, index) => (
              <motion.details
                key={`${entry.org}-${entry.role}`}
                variants={reveal}
                className="group rounded-2xl border border-white/20 bg-white/70 p-5 shadow-lg dark:bg-white/5"
              >
                <summary className="cursor-pointer list-none">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-emerald-500">Match {String(index + 1).padStart(2, '0')}</p>
                      <h3 className="text-lg font-semibold">{entry.role} · {entry.org}</h3>
                    </div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-300">{entry.date}</p>
                  </div>
                </summary>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-zinc-700 dark:text-zinc-200">
                  {entry.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </motion.details>
            ))}
          </div>
        </Section>

        <Section id="contact" kicker="Contact" title="Ready for the Next Build" blurb="Let’s talk about internships, full-time roles, or impactful products.">
          <motion.div variants={reveal} className="goal-card rounded-3xl border border-white/20 p-6 md:p-8">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-emerald-300">Final Whistle</p>
                <h3 className="mt-2 text-2xl font-bold">Start the Next Match</h3>
                <div className="mt-4 space-y-2 text-sm">
                  <a className="block underline" href="mailto:youremail@example.com">youremail@example.com</a>
                  <a className="block underline" href="#">linkedin.com/in/yourprofile</a>
                  <a className="block underline" href="#">github.com/yourusername</a>
                  <a className="inline-flex rounded-full border border-white/30 px-4 py-2" href="#">Download Resume</a>
                </div>
              </div>
              <form className="grid gap-3 rounded-2xl border border-white/20 bg-black/20 p-4">
                <input className="rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-sm placeholder:text-zinc-300" placeholder="Your name" />
                <input className="rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-sm placeholder:text-zinc-300" placeholder="Your email" />
                <textarea className="min-h-24 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-sm placeholder:text-zinc-300" placeholder="Tell me about your project or role" />
                <button type="button" className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-black transition hover:bg-emerald-400">
                  Let’s Talk
                </button>
              </form>
            </div>
          </motion.div>
        </Section>
      </main>
    </div>
  );
}

function Hero({ onProjectClick, onContactClick }) {
  return (
    <section className="relative isolate overflow-hidden px-4 pb-20 pt-14 md:pt-20">
      <div className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.article
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          className="rounded-3xl border border-white/20 bg-white/75 p-6 shadow-2xl backdrop-blur dark:bg-white/5 md:p-8"
        >
          <p className="text-xs uppercase tracking-[0.24em] text-emerald-500">Scouting Profile</p>
          <h1 className="mt-3 text-4xl font-black leading-tight md:text-6xl">Zachary Duaibes</h1>
          <p className="mt-2 text-lg text-zinc-700 dark:text-zinc-200">Computer Science Student · Software Engineer</p>
          <p className="mt-4 max-w-2xl text-zinc-700 dark:text-zinc-200">
            Computer Science student building clean, high-impact software with a footballer’s mindset.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <button onClick={onProjectClick} className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-500">View Projects</button>
            <button onClick={onContactClick} className="rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium transition hover:bg-zinc-200 dark:border-white/25 dark:hover:bg-white/10">Contact Me</button>
            <a className="rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium transition hover:bg-zinc-200 dark:border-white/25 dark:hover:bg-white/10" href="#">Resume</a>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {highlights.map((item) => (
              <div key={item.title} className="rounded-xl border border-zinc-300/80 bg-white/70 p-3 text-sm dark:border-white/15 dark:bg-white/5">
                <p className="text-xs uppercase tracking-[0.18em] text-emerald-500">{item.title}</p>
                <p className="mt-1 text-zinc-700 dark:text-zinc-200">{item.content}</p>
              </div>
            ))}
          </div>
        </motion.article>

        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-4"
        >
          <div className="rounded-3xl border border-white/20 bg-gradient-to-br from-emerald-700/90 via-emerald-900/90 to-[#091425] p-5 shadow-2xl">
            <p className="mb-4 text-xs uppercase tracking-[0.23em] text-emerald-200">Attribute Ratings</p>
            <div className="space-y-3">
              {statRatings.map((rating) => (
                <div key={rating.label}>
                  <div className="mb-1 flex items-center justify-between text-xs text-emerald-100">
                    <span>{rating.label}</span>
                    <span>{rating.score}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/20">
                    <motion.div
                      className="h-full rounded-full bg-emerald-300"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${rating.score}%` }}
                      viewport={{ once: true, amount: 0.5 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <PitchMap />
        </motion.div>
      </div>
    </section>
  );
}

function PitchMap() {
  return (
    <div className="rounded-3xl border border-white/20 bg-white/70 p-4 shadow-xl dark:bg-white/5">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/30 bg-gradient-to-b from-emerald-600 to-emerald-800">
        <div className="pitch-lines absolute inset-4 rounded-xl border border-white/80" />
        <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/80" />
        {hotspots.map((hotspot) => (
          <button
            key={hotspot.id}
            onClick={() => scrollToSection(hotspot.id)}
            className={`group absolute ${hotspot.position} -translate-x-1/2 -translate-y-1/2`}
            aria-label={`Open ${hotspot.label}`}
          >
            <span className="block h-5 w-5 rounded-full border-2 border-white bg-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.9)] transition duration-300 group-hover:scale-125 group-hover:bg-white" />
            <span className="pointer-events-none absolute left-1/2 top-7 -translate-x-1/2 whitespace-nowrap rounded-md bg-black/80 px-2 py-1 text-[10px] text-white opacity-0 transition group-hover:opacity-100">
              {hotspot.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project, onOpen }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -8;
    setTilt({ x, y });
  };

  return (
    <motion.article
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      whileHover={{ y: -8 }}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="project-card cursor-pointer rounded-3xl border border-white/20 bg-white/75 p-5 shadow-xl dark:bg-white/5"
      style={{ transform: `perspective(700px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)` }}
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') onOpen();
      }}
    >
      <div className="mb-4 flex items-center justify-between">
        <p className="text-xs uppercase tracking-[0.2em] text-emerald-500">Match Highlight</p>
        <span className="rounded-full border border-zinc-300 px-2 py-1 text-[10px] dark:border-white/20">Click for details</span>
      </div>
      <h3 className="text-xl font-bold">{project.name}</h3>
      <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-200">{project.description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tech.slice(0, 3).map((tech) => (
          <span key={tech} className="rounded-full border border-zinc-300 bg-white/90 px-2 py-1 text-xs dark:border-white/20 dark:bg-white/10">
            {tech}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

function Section({ id, kicker, title, blurb, children }) {
  return (
    <section id={id} className="px-4 py-16 md:py-20">
      <motion.div
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="mx-auto mb-8 w-full max-w-6xl"
      >
        <p className="text-xs uppercase tracking-[0.26em] text-emerald-500">{kicker}</p>
        <h2 className="mt-2 text-3xl font-black md:text-5xl">{title}</h2>
        <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-300">{blurb}</p>
      </motion.div>
      <motion.div
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="mx-auto w-full max-w-6xl"
      >
        {children}
      </motion.div>
    </section>
  );
}

function KickoffIntro({ countdown }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040914]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="w-[min(92vw,520px)] rounded-3xl border border-white/20 bg-white/5 p-8 text-center shadow-[0_30px_80px_rgba(0,0,0,0.6)] backdrop-blur-xl">
        <p className="text-xs uppercase tracking-[0.26em] text-zinc-300">Kickoff Sequence</p>
        <motion.p
          key={countdown}
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="my-6 text-6xl font-black text-white md:text-7xl"
        >
          {countdown === 0 ? 'Kick Off' : countdown}
        </motion.p>
        <div className="h-1.5 rounded-full bg-white/20">
          <motion.div
            className="h-full rounded-full bg-emerald-400"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 2.2, ease: 'easeInOut' }}
          />
        </div>
      </div>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.article
        initial={{ y: 14, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 10, opacity: 0 }}
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-2xl rounded-3xl border border-white/20 bg-white/95 p-6 shadow-2xl dark:bg-[#0d1522]"
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-emerald-500">Detailed Highlight</p>
            <h3 className="mt-1 text-2xl font-bold">{project.name}</h3>
          </div>
          <button className="rounded-full border border-zinc-300 px-3 py-1 text-xs dark:border-white/20" onClick={onClose}>Close</button>
        </div>
        <p className="text-zinc-700 dark:text-zinc-200">{project.description}</p>
        <p className="mt-4 text-sm"><strong>Tech Stack:</strong> {project.tech.join(' · ')}</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-700 dark:text-zinc-200">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-2">
          <a className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500" href={project.github}>GitHub</a>
          <a className="rounded-full border border-zinc-300 px-4 py-2 text-sm font-semibold dark:border-white/20" href={project.demo}>Live Demo</a>
        </div>
      </motion.article>
    </motion.div>
  );
}

function QuickNav({ onClose, onSelect }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 p-4 pt-24 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="w-full max-w-md rounded-2xl border border-white/20 bg-white/95 p-3 shadow-2xl dark:bg-[#0e1726]"
        onClick={(event) => event.stopPropagation()}
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 6, opacity: 0 }}
      >
        <p className="mb-2 px-2 text-xs uppercase tracking-[0.2em] text-zinc-500">Quick Navigation</p>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelect(item.id)}
            className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm hover:bg-zinc-100 dark:hover:bg-white/10"
          >
            <span>{item.label}</span>
            <span className="text-xs text-zinc-500">Go</span>
          </button>
        ))}
      </motion.div>
    </motion.div>
  );
}

function AmbientBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="ambient-lights absolute inset-0" />
      <div className="ambient-grid absolute inset-0 opacity-50 dark:opacity-100" />
    </div>
  );
}

export default App;
