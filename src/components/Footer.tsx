import { ArrowUp, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { personalInfo } from '../data/portfolio';

export function Footer() {
  const scrollToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <footer
      className="relative z-10 border-t py-10"
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-secondary)',
      }}
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/" className="font-mono-code text-base font-semibold" style={{ color: 'var(--accent-cyan)' }}>
              &lt;Aliza.Dev/&gt;
            </Link>
            <span className="text-sm font-semibold" style={{ color: 'var(--text-main)' }}>
              {personalInfo.name}
            </span>
            <span
              className="rounded-full px-2.5 py-0.5 text-xs font-medium"
              style={{ backgroundColor: 'var(--accent-soft-blue)', color: 'var(--accent-blue)' }}
            >
              Associate Software Engineer
            </span>
          </div>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} {personalInfo.name}. Full-Stack MERN Developer · {personalInfo.location}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={personalInfo.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>

          {personalInfo.githubUrl && (
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              title="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
          )}

          <a
            href={`mailto:${personalInfo.email}`}
            aria-label={`Email ${personalInfo.email}`}
            title={personalInfo.email}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={`tel:${personalInfo.phoneHref}`}
            aria-label={`Call ${personalInfo.phoneDisplay}`}
            title={personalInfo.phoneDisplay}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-10 items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-main)',
            }}
          >
            <span>Back to Top</span>
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
