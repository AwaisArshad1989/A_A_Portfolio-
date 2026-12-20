import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { RevealBlock } from '../components/MotionPrimitives';
import { experienceTimeline } from '../data/portfolio';

export function ExperiencePage() {
  return (
    <div className="relative z-10 pb-24">
      <PageHero
        breadcrumb="Experience"
        tag="// 03. INDUSTRY TIMELINE"
        title="Professional Experience"
        subtitle="Enterprise web platforms, regulatory tax integrations, multi-tenant SaaS architecture, and agile full-stack delivery."
      />

      <section className="mx-auto mt-12 w-full max-w-6xl px-5 sm:px-6">
        <div className="relative space-y-10 pl-6 sm:pl-9">
          {/* Vertical Timeline Spine */}
          <div
            className="absolute bottom-2 left-2.5 top-2 w-0.5 rounded-full sm:left-3.5"
            style={{
              background: 'linear-gradient(180deg, var(--accent-cyan), var(--accent-blue), var(--accent-purple))',
            }}
            aria-hidden="true"
          />

          {experienceTimeline.map((item, idx) => (
            <RevealBlock key={item.id} delay={idx * 0.08} className="relative">
              {/* Timeline Node */}
              <div
                className="absolute -left-[25px] top-7 flex h-5 w-5 items-center justify-center rounded-full border-2 sm:-left-[31px]"
                style={{
                  backgroundColor: 'var(--bg-primary)',
                  borderColor: idx === 0 ? 'var(--accent-cyan)' : 'var(--accent-purple)',
                  boxShadow: idx === 0 ? 'var(--glow-cyan)' : undefined,
                }}
                aria-hidden="true"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: idx === 0 ? 'var(--accent-cyan)' : 'var(--accent-purple)' }}
                />
              </div>

              <article className="glass-panel rounded-2xl p-6 sm:p-8">
                <header className="flex flex-col gap-4 border-b pb-5 md:flex-row md:items-start md:justify-between" style={{ borderColor: 'var(--border-subtle)' }}>
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="font-mono-code inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
                        style={{
                          backgroundColor: idx === 0 ? 'var(--accent-soft-cyan)' : 'var(--accent-soft-purple)',
                          color: idx === 0 ? 'var(--accent-cyan)' : 'var(--accent-purple)',
                        }}
                      >
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.type}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold" style={{ color: 'var(--text-main)' }}>
                      {item.role}
                    </h2>
                    <p className="text-base font-semibold" style={{ color: 'var(--accent-blue)' }}>
                      {item.company}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5 text-sm md:items-end" style={{ color: 'var(--text-muted)' }}>
                    <span className="inline-flex items-center gap-1.5 font-medium" style={{ color: 'var(--text-main)' }}>
                      <Calendar className="h-4 w-4" style={{ color: 'var(--accent-cyan)' }} aria-hidden="true" />
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4" style={{ color: 'var(--accent-purple)' }} aria-hidden="true" />
                      {item.location}
                    </span>
                  </div>
                </header>

                <p className="mt-5 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                  {item.summary}
                </p>

                {item.projects && (
                  <div className="mt-6 grid gap-5 lg:grid-cols-2">
                    {item.projects.map((proj) => (
                      <div
                        key={proj.title}
                        className="flex flex-col justify-between rounded-2xl border p-5"
                        style={{
                          backgroundColor: 'var(--bg-secondary)',
                          borderColor: 'var(--border-subtle)',
                        }}
                      >
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <h3 className="text-lg font-bold" style={{ color: 'var(--text-main)' }}>
                              {proj.title}
                            </h3>
                            {proj.impact && (
                              <span
                                className="rounded-full px-2.5 py-0.5 text-xs font-semibold"
                                style={{
                                  backgroundColor: 'var(--accent-soft-emerald)',
                                  color: 'var(--accent-emerald)',
                                }}
                              >
                                {proj.impact}
                              </span>
                            )}
                          </div>

                          <ul className="space-y-2">
                            {proj.bullets.map((bullet) => (
                              <li key={bullet} className="flex items-start gap-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                <CheckCircle2
                                  className="mt-1 h-3.5 w-3.5 shrink-0"
                                  style={{ color: 'var(--accent-cyan)' }}
                                  aria-hidden="true"
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-1.5 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                          {proj.stack.map((tech) => (
                            <span
                              key={tech}
                              className="font-mono-code rounded-md border px-2 py-0.5 text-xs"
                              style={{
                                borderColor: 'var(--border-subtle)',
                                backgroundColor: 'var(--bg-primary)',
                                color: 'var(--text-secondary)',
                              }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {item.highlights && (
                  <ul className="mt-5 space-y-2.5">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0" style={{ color: 'var(--accent-purple)' }} aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </RevealBlock>
          ))}
        </div>
      </section>
    </div>
  );
}
