import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Cpu,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Rocket,
  Sparkles,
  User,
} from 'lucide-react';
import { personalInfo, portalDirectories, experienceTimeline, featuredProjects } from '../data/portfolio';
import { RevealBlock, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';

function PortalIcon({ name }: { name: string }) {
  const cls = 'h-5 w-5';
  switch (name) {
    case 'user':
      return <User className={cls} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className={cls} aria-hidden="true" />;
    case 'rocket':
      return <Rocket className={cls} aria-hidden="true" />;
    case 'graduation':
      return <GraduationCap className={cls} aria-hidden="true" />;
    case 'mail':
    default:
      return <Mail className={cls} aria-hidden="true" />;
  }
}

export function HomePage() {
  const shouldReduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return undefined;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.typedRoles.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion]);

  const currentRole = personalInfo.typedRoles[roleIndex];
  const primaryExperience = experienceTimeline[0];
  const flagshipProject = featuredProjects[0];

  return (
    <div className="relative z-10">
      {/* Hero Section */}
      <section className="mx-auto flex min-h-[calc(100dvh-4rem)] w-full max-w-6xl items-center px-5 pb-16 pt-28 sm:px-6 sm:pt-32">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.18fr_0.82fr] lg:gap-10">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            {/* Availability Status Indicator */}
            <div
              className="inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 text-xs font-medium sm:text-sm"
              style={{
                backgroundColor: 'var(--accent-soft-emerald)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--accent-emerald)',
              }}
            >
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                {!shouldReduceMotion && (
                  <span
                    className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                    style={{ backgroundColor: 'var(--accent-emerald)' }}
                  />
                )}
                <span
                  className="relative inline-flex h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: 'var(--accent-emerald)' }}
                />
              </span>
              <span>{personalInfo.availabilityText}</span>
              <span className="hidden items-center gap-1 border-l pl-2.5 sm:inline-flex" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {personalInfo.location}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl" style={{ color: 'var(--text-main)' }}>
                Hi, I&apos;m <span className="gradient-text">{personalInfo.name}.</span>
              </h1>

              <p className="text-lg font-semibold sm:text-xl" style={{ color: 'var(--text-secondary)' }}>
                {personalInfo.shortRole}
              </p>

              <div
                className="font-mono-code inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm sm:text-base"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--accent-cyan)',
                }}
                aria-live="polite"
              >
                <span aria-hidden="true" style={{ color: 'var(--accent-purple)' }}>
                  &gt;
                </span>
                <span>{currentRole}</span>
                <span className="cursor-blink" aria-hidden="true">
                  |
                </span>
              </div>
            </div>

            <p className="max-w-2xl text-base leading-relaxed sm:text-lg" style={{ color: 'var(--text-muted)' }}>
              &ldquo;{personalInfo.tagline}&rdquo;
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                to="/projects"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5 sm:text-base"
                style={{
                  background: 'linear-gradient(125deg, #0284c7 0%, #4f46e5 55%, #7c3aed 100%)',
                }}
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href={personalInfo.resumePath}
                download={personalInfo.resumeFilename}
                className="glass-panel inline-flex min-h-12 items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 sm:text-base"
                style={{
                  color: 'var(--text-main)',
                  borderColor: 'var(--border-accent)',
                }}
              >
                <Download className="h-4 w-4" style={{ color: 'var(--accent-cyan)' }} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Quick Bar */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel inline-flex min-h-10 items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm"
                style={{ color: 'var(--text-secondary)' }}
              >
                <Linkedin className="h-4 w-4" style={{ color: 'var(--accent-blue)' }} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              {personalInfo.githubUrl && (
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel inline-flex min-h-10 items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <Github className="h-4 w-4" style={{ color: 'var(--accent-purple)' }} aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              )}

              <a
                href={`mailto:${personalInfo.email}`}
                className="glass-panel inline-flex min-h-10 items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm"
                style={{ color: 'var(--text-secondary)' }}
              >
                <Mail className="h-4 w-4" style={{ color: 'var(--accent-cyan)' }} aria-hidden="true" />
                <span>{personalInfo.email}</span>
              </a>

              <a
                href={`tel:${personalInfo.phoneHref}`}
                className="glass-panel inline-flex min-h-10 items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm"
                style={{ color: 'var(--text-secondary)' }}
              >
                <Phone className="h-4 w-4" style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
                <span>{personalInfo.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Glowing Portrait Frame with Orbit Badges */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto flex w-full max-w-[360px] items-center justify-center sm:max-w-[400px]"
          >
            <div
              className="relative aspect-square w-full rounded-full p-1.5"
              style={{
                background:
                  'linear-gradient(140deg, var(--accent-cyan), var(--accent-blue), var(--accent-purple))',
                boxShadow: 'var(--glow-cyan)',
              }}
            >
              <div
                className="relative h-full w-full overflow-hidden rounded-full border-4"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderColor: 'var(--bg-primary)',
                }}
              >
                {!imageLoaded && (
                  <div
                    className="absolute inset-0 animate-pulse"
                    style={{ backgroundColor: 'var(--bg-tertiary)' }}
                    aria-hidden="true"
                  />
                )}
                <img
                  src={personalInfo.portraitPath}
                  alt="Aliza Asad — Associate Software Engineer and UET Lahore Computer Science graduate"
                  onLoad={() => setImageLoaded(true)}
                  className="h-full w-full object-cover object-[50%_15%]"
                />
              </div>
            </div>

            <div
              className="glass-panel float-slow absolute -left-2 top-5 flex items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-semibold shadow-xl sm:-left-6"
              style={{ color: 'var(--text-main)' }}
            >
              <GraduationCap className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-cyan)' }} aria-hidden="true" />
              <span>BS CS · UET Lahore</span>
            </div>

            <div
              className="glass-panel float-slow-delayed absolute -right-2 bottom-6 flex items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-semibold shadow-xl sm:-right-6"
              style={{ color: 'var(--text-main)' }}
            >
              <Sparkles className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-purple)' }} aria-hidden="true" />
              <span>MERN &amp; Multi-Tenant SaaS</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Stats Metric Strip */}
      <section className="border-y py-8" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-secondary)' }}>
        <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-4 px-5 sm:px-6 lg:grid-cols-4">
          {personalInfo.statsStrip.map((stat) => (
            <div key={stat.label} className="glass-panel rounded-2xl p-5 text-center">
              <div className="font-heading gradient-text text-2xl font-bold sm:text-3xl">{stat.value}</div>
              <div className="mt-1 text-xs font-medium sm:text-sm" style={{ color: 'var(--text-muted)' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Explore by Domain (Portfolio Directory) */}
      <section className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-6">
        <RevealBlock className="mb-12 text-center">
          <p className="font-mono-code mb-2 text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--accent-cyan)' }}>
            // Portfolio Directory
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: 'var(--text-main)' }}>
            Explore by Domain
          </h2>
          <div
            className="mx-auto my-4 h-1 w-20 rounded-full"
            style={{ background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-blue), var(--accent-purple))' }}
            aria-hidden="true"
          />
          <p className="mx-auto max-w-2xl text-sm sm:text-base" style={{ color: 'var(--text-muted)' }}>
            Navigate directly to any engineering domain below, or inspect highlights from my production systems.
          </p>
        </RevealBlock>

        <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portalDirectories.map((card) => (
            <StaggerItem key={card.to}>
              <Link
                to={card.to}
                className="glass-panel glass-panel-hover group flex h-full flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl border"
                      style={{
                        backgroundColor: 'var(--accent-soft-blue)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--accent-cyan)',
                      }}
                    >
                      <PortalIcon name={card.icon} />
                    </div>
                    <span className="font-mono-code text-xs font-medium" style={{ color: 'var(--text-dim)' }}>
                      {card.code}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold" style={{ color: 'var(--text-main)' }}>
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {card.description}
                  </p>
                </div>

                <div
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold transition-transform group-hover:translate-x-1"
                  style={{ color: 'var(--accent-cyan)' }}
                >
                  <span>Open Section</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* Selected Engineering Highlights */}
      <section className="mx-auto w-full max-w-6xl px-5 pb-24 sm:px-6">
        <RevealBlock className="grid gap-6 lg:grid-cols-2">
          {/* Enterprise Experience Snapshot */}
          <div className="glass-panel flex flex-col justify-between rounded-2xl p-7">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="font-mono-code rounded-full px-3 py-1 text-xs font-medium"
                  style={{ backgroundColor: 'var(--accent-soft-cyan)', color: 'var(--accent-cyan)' }}
                >
                  Current Role · {primaryExperience.period}
                </span>
                <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                  {primaryExperience.location}
                </span>
              </div>

              <div>
                <h2 className="text-2xl font-bold" style={{ color: 'var(--text-main)' }}>
                  {primaryExperience.role}
                </h2>
                <p className="mt-0.5 text-sm font-semibold" style={{ color: 'var(--accent-blue)' }}>
                  {primaryExperience.company}
                </p>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {primaryExperience.projects?.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border p-3.5"
                    style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="text-sm font-semibold" style={{ color: 'var(--text-main)' }}>
                      {item.title}
                    </div>
                    {item.impact && (
                      <div className="mt-1 text-xs" style={{ color: 'var(--accent-cyan)' }}>
                        {item.impact}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <Link
                to="/experience"
                className="inline-flex items-center gap-2 text-sm font-semibold hover:underline"
                style={{ color: 'var(--accent-cyan)' }}
              >
                <span>View full timeline &amp; technical deliverables</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Flagship Project Snapshot */}
          <div className="glass-panel flex flex-col justify-between rounded-2xl p-7">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="font-mono-code rounded-full px-3 py-1 text-xs font-medium"
                  style={{ backgroundColor: 'var(--accent-soft-purple)', color: 'var(--accent-purple)' }}
                >
                  {flagshipProject.category}
                </span>
                <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                  {flagshipProject.badge}
                </span>
              </div>

              <div>
                <h2 className="text-2xl font-bold" style={{ color: 'var(--text-main)' }}>
                  {flagshipProject.title}
                </h2>
                <p className="mt-0.5 text-sm font-semibold" style={{ color: 'var(--accent-purple)' }}>
                  {flagshipProject.subtitle}
                </p>
              </div>

              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {flagshipProject.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {flagshipProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-code rounded-md border px-2.5 py-1 text-xs"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--bg-secondary)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-sm font-semibold hover:underline"
                style={{ color: 'var(--accent-purple)' }}
              >
                <span>Explore all 6 featured projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold"
                style={{
                  borderColor: 'var(--border-accent)',
                  backgroundColor: 'var(--accent-soft-cyan)',
                  color: 'var(--accent-cyan)',
                }}
              >
                <span>Start a Conversation</span>
              </Link>
            </div>
          </div>
        </RevealBlock>
      </section>
    </div>
  );
}
