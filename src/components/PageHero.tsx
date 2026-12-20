import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';

interface PageHeroProps {
  breadcrumb: string;
  tag: string;
  title: string;
  subtitle: string;
}

export function PageHero({ breadcrumb, tag, title, subtitle }: PageHeroProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className="relative z-10 border-b pb-10 pt-28 sm:pt-32"
      style={{
        borderColor: 'var(--border-subtle)',
        background: 'linear-gradient(180deg, var(--accent-soft-blue) 0%, transparent 100%)',
      }}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
        <nav aria-label="Breadcrumb" className="font-mono-code mb-3 flex items-center gap-2 text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
          <Link to="/" className="hover:underline" style={{ color: 'var(--accent-cyan)' }}>
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span>{breadcrumb}</span>
        </nav>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono-code mb-2 text-xs font-medium uppercase tracking-widest" style={{ color: 'var(--accent-cyan)' }}>
            {tag}
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl" style={{ color: 'var(--text-main)' }}>
            {title}
          </h1>
          <div
            className="my-4 h-1 w-20 rounded-full"
            style={{
              background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-blue), var(--accent-purple))',
            }}
            aria-hidden="true"
          />
          <p className="max-w-3xl text-base leading-relaxed sm:text-lg" style={{ color: 'var(--text-secondary)' }}>
            {subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
