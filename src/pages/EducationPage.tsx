import { Link } from 'react-router-dom';
import { ArrowRight, Award, BookOpen, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { RevealBlock } from '../components/MotionPrimitives';
import { educationInfo } from '../data/portfolio';

export function EducationPage() {
  return (
    <div className="relative z-10 pb-24">
      <PageHero
        breadcrumb="Education"
        tag="// 05. ACADEMIC FOUNDATION"
        title="Education"
        subtitle="Computer Science degree grounded in algorithms, operating systems, database management, and decentralized systems."
      />

      <section className="mx-auto mt-12 w-full max-w-6xl px-5 sm:px-6">
        <RevealBlock className="glass-panel rounded-2xl p-7 sm:p-10">
          <div className="flex flex-col gap-6 border-b pb-7 md:flex-row md:items-start md:justify-between" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="flex items-start gap-4">
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border"
                style={{
                  backgroundColor: 'var(--accent-soft-cyan)',
                  borderColor: 'var(--border-accent)',
                  color: 'var(--accent-cyan)',
                }}
              >
                <GraduationCap className="h-7 w-7" aria-hidden="true" />
              </div>

              <div>
                <span
                  className="font-mono-code inline-block rounded-full px-3 py-0.5 text-xs font-medium"
                  style={{ backgroundColor: 'var(--accent-soft-blue)', color: 'var(--accent-blue)' }}
                >
                  Undergraduate Degree
                </span>
                <h2 className="mt-2 text-2xl font-bold sm:text-3xl" style={{ color: 'var(--text-main)' }}>
                  {educationInfo.institution}
                </h2>
                <p className="mt-1 text-lg font-semibold" style={{ color: 'var(--accent-cyan)' }}>
                  {educationInfo.degree}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 text-sm md:items-end" style={{ color: 'var(--text-muted)' }}>
              <span className="inline-flex items-center gap-2 font-semibold" style={{ color: 'var(--text-main)' }}>
                <Calendar className="h-4 w-4" style={{ color: 'var(--accent-cyan)' }} aria-hidden="true" />
                {educationInfo.period}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4" style={{ color: 'var(--accent-purple)' }} aria-hidden="true" />
                {educationInfo.location}
              </span>
              <span
                className="inline-flex items-center gap-2 rounded-xl border px-3.5 py-1.5 font-semibold"
                style={{
                  backgroundColor: 'var(--accent-soft-emerald)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--accent-emerald)',
                }}
              >
                <Award className="h-4 w-4" aria-hidden="true" />
                CGPA: {educationInfo.cgpa}
              </span>
            </div>
          </div>

          <div className="mt-7 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <h3 className="font-mono-code mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                <BookOpen className="h-4 w-4" style={{ color: 'var(--accent-cyan)' }} aria-hidden="true" />
                Core Computer Science Foundations
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {educationInfo.focusAreas.map((area) => (
                  <div
                    key={area}
                    className="rounded-xl border px-4 py-3 text-sm font-medium"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-main)',
                    }}
                  >
                    {area}
                  </div>
                ))}
              </div>
            </div>

            <div
              className="flex flex-col justify-between rounded-2xl border p-6"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="space-y-3">
                <span
                  className="font-mono-code inline-block rounded-full px-3 py-0.5 text-xs font-medium"
                  style={{ backgroundColor: 'var(--accent-soft-purple)', color: 'var(--accent-purple)' }}
                >
                  Academic Highlight
                </span>
                <h3 className="text-xl font-bold" style={{ color: 'var(--text-main)' }}>
                  Applied Systems &amp; Blockchain Engineering
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Translated core coursework in operating systems, C++ OOP, databases, and distributed ledgers into concrete software projects — including the NextGen Blockchain Voting Platform and a concurrent multithreaded OS Simulator.
                </p>
              </div>

              <div className="mt-5">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 text-sm font-semibold hover:underline"
                  style={{ color: 'var(--accent-cyan)' }}
                >
                  <span>Inspect Academic &amp; Engineering Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </RevealBlock>
      </section>
    </div>
  );
}
