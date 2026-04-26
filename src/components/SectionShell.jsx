import { motion } from 'framer-motion';

const reveal = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

function SectionShell({ id, eyebrow, title, description, children }) {
  return (
    <section id={id} className="px-4 py-16 md:py-24">
      <motion.div
        className="mx-auto w-full max-w-6xl"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <p className="text-xs uppercase tracking-[0.22em] text-accent">{eyebrow}</p>
        <h2 className="mt-2 text-3xl font-black text-white md:text-5xl">{title}</h2>
        <p className="mt-3 max-w-2xl text-sm text-slate-300 md:text-base">{description}</p>

        <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-5 shadow-soft backdrop-blur-sm md:p-7">
          {children}
        </div>
      </motion.div>
    </section>
  );
}

export default SectionShell;
