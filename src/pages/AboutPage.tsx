import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Download, MapPin } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { RevealBlock, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { personalInfo } from '../data/portfolio';

const coreStrengths = [
  'Enterprise FBR e-invoicing integration following IRIS API standards with SQL Server audit trails',
  'Multi-tenant SaaS architecture with strict tenant-level MongoDB isolation and dynamic RBAC',
  'Full-stack MERN loan management, KYC/CNIC verification, dynamic PDF generation & Excel bulk upload',
  'Searchable industry membership platforms supporting 1,500+ members and automated workflows',
  'Hybrid blockchain voting systems using Ethereum, Solidity smart contracts, and Web3.js',
  'Strong computer science fundamentals from UET Lahore (BS CS, CGPA 3.333 / 4.0)',
];

export function AboutPage() {
  return (
    <div className="relative z-10 pb-24">
      <PageHero
        breadcrumb="About"
        tag="// 01. BACKGROUND & SUMMARY"
        title="About Me"
        subtitle="Software engineer focused on building scalable enterprise applications, resilient APIs, and clean user experiences."
      />

      <section className="mx-auto mt-12 w-full max-w-6xl px-5 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <RevealBlock className="glass-panel space-y-5 rounded-2xl p-7 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4" style={{ borderColor: 'var(--border-subtle)' }}>
              <div>
                <h2 className="text-2xl font-bold" style={{ color: 'var(--text-main)' }}>
                  Engineering Profile
                </h2>
                <p className="text-sm" style={{ color: 'var(--accent-cyan)' }}>
                  {personalInfo.title}
                </p>
              </div>
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
              >
                <MapPin className="h-3.5 w-3.5" style={{ color: 'var(--accent-cyan)' }} aria-hidden="true" />
                {personalInfo.location}
              </span>
            </div>

            <div className="space-y-4 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {personalInfo.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/experience"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
                style={{ background: 'linear-gradient(125deg, #0284c7, #4f46e5, #7c3aed)' }}
              >
                <span>View Professional Experience</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={personalInfo.resumePath}
                download={personalInfo.resumeFilename}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-semibold"
                style={{
                  borderColor: 'var(--border-accent)',
                  backgroundColor: 'var(--accent-soft-cyan)',
                  color: 'var(--accent-cyan)',
                }}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.08} className="glass-panel flex flex-col justify-between rounded-2xl p-7">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <img
                  src={personalInfo.portraitPath}
                  alt="Portrait of Aliza Asad"
                  className="h-20 w-20 rounded-2xl border object-cover object-[50%_15%]"
                  style={{ borderColor: 'var(--border-accent)' }}
                />
                <div>
                  <h3 className="text-xl font-bold" style={{ color: 'var(--text-main)' }}>
                    {personalInfo.name}
                  </h3>
                  <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                    BS Computer Science · UET Lahore
                  </p>
                  <p className="font-mono-code mt-1 text-xs" style={{ color: 'var(--accent-cyan)' }}>
                    InfoTech Group Private Limited
                  </p>
                </div>
              </div>

              <div className="border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
                <h3 className="font-mono-code mb-3 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  Core Engineering Highlights
                </h3>
                <ul className="space-y-2.5">
                  {coreStrengths.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </RevealBlock>
        </div>

        <StaggerGrid className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {personalInfo.aboutHighlights.map((card) => (
            <StaggerItem key={card.label}>
              <div className="glass-panel rounded-2xl p-5">
                <p className="font-mono-code text-xs uppercase tracking-wider" style={{ color: 'var(--accent-cyan)' }}>
                  {card.label}
                </p>
                <p className="mt-2 text-xl font-bold" style={{ color: 'var(--text-main)' }}>
                  {card.value}
                </p>
                <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
                  {card.detail}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>
    </div>
  );
}
