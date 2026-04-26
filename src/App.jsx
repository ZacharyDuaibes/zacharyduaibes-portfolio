import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SectionShell from './components/SectionShell';
import { navItems, sectionPlaceholders } from './content/siteData';

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function App() {
  const reduceMotion = useReducedMotion();
  const [mode, setMode] = useState('night');
  const [activeId, setActiveId] = useState('about');
  const [showIntro, setShowIntro] = useState(true);
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', mode === 'night');
  }, [mode]);

  useEffect(() => {
    if (reduceMotion) {
      setShowIntro(false);
      return;
    }

    const timer = window.setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          window.setTimeout(() => setShowIntro(false), 400);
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
            setActiveId(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    navItems.slice(1).forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const progress = useMemo(() => {
    const sectionIds = navItems.slice(1).map((item) => item.id);
    const index = sectionIds.findIndex((id) => id === activeId);
    return `${Math.max(index + 1, 1)} / ${sectionIds.length}`;
  }, [activeId]);

  return (
    <div className="min-h-screen bg-[#050b14] text-white">
      <BackgroundLayer />

      <AnimatePresence>
        {showIntro && <KickoffOverlay countdown={countdown} />}
      </AnimatePresence>

      <Navbar
        activeId={activeId}
        onNavigate={scrollToSection}
        mode={mode}
        onToggleMode={() => setMode((prev) => (prev === 'day' ? 'night' : 'day'))}
      />

      <main className="relative z-10">
        <HeroSection onNavigate={scrollToSection} />

        <ScoreboardProgress progress={progress} activeId={activeId} />

        <SectionShell
          id="about"
          eyebrow="About"
          title="About Me"
          description="Foundational scaffold for your personal profile narrative."
        >
          <PlaceholderPanel copy={sectionPlaceholders.about} />
        </SectionShell>

        <SectionShell
          id="projects"
          eyebrow="Projects"
          title="Project Highlights"
          description="Dynamic project-card experience will be implemented next."
        >
          <PlaceholderPanel copy={sectionPlaceholders.projects} />
        </SectionShell>

        <SectionShell
          id="skills"
          eyebrow="Skills"
          title="Skills Formation"
          description="Tactical board layout and interaction layer coming next."
        >
          <PlaceholderPanel copy={sectionPlaceholders.skills} />
        </SectionShell>

        <SectionShell
          id="experience"
          eyebrow="Experience"
          title="Season Timeline"
          description="Expandable timeline cards and season progression UI coming next."
        >
          <PlaceholderPanel copy={sectionPlaceholders.experience} />
        </SectionShell>

        <SectionShell
          id="contact"
          eyebrow="Contact"
          title="Ready for the Next Build"
          description="Contact CTA system, links, and polished form layout coming next."
        >
          <PlaceholderPanel copy={sectionPlaceholders.contact} />
        </SectionShell>
      </main>
    </div>
  );
}

function PlaceholderPanel({ copy }) {
  return (
    <div className="rounded-2xl border border-dashed border-white/20 bg-black/20 p-5 text-sm text-slate-300">
      {copy}
    </div>
  );
}

function BackgroundLayer() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_5%_0%,rgba(16,185,129,0.32),transparent_38%),radial-gradient(circle_at_95%_8%,rgba(56,189,248,0.25),transparent_34%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px] opacity-40" />
    </div>
  );
}

function ScoreboardProgress({ progress, activeId }) {
  return (
    <div className="px-4 pt-2">
      <div className="mx-auto flex w-full max-w-6xl justify-end">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-white/15 bg-black/35 px-3 py-1 text-xs text-slate-200"
        >
          Scoreboard · {activeId} · {progress}
        </motion.div>
      </div>
    </div>
  );
}

function KickoffOverlay({ countdown }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#02060f]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="w-[min(92vw,500px)] rounded-3xl border border-white/15 bg-white/5 p-8 text-center shadow-soft backdrop-blur-lg">
        <p className="text-xs uppercase tracking-[0.24em] text-slate-300">Kickoff Sequence</p>
        <motion.p
          key={countdown}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="my-5 text-6xl font-black"
        >
          {countdown === 0 ? 'Kick Off' : countdown}
        </motion.p>
        <div className="h-1.5 rounded-full bg-white/20">
          <motion.div
            className="h-full rounded-full bg-accent"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 2.2, ease: 'easeInOut' }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export default App;
