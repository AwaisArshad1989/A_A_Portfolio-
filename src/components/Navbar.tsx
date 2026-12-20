import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About', end: false },
  { to: '/skills', label: 'Skills', end: false },
  { to: '/experience', label: 'Experience', end: false },
  { to: '/projects', label: 'Projects', end: false },
  { to: '/education', label: 'Education', end: false },
  { to: '/contact', label: 'Contact', end: false },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const location = useLocation();
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b py-3 backdrop-blur-xl'
          : 'border-b border-transparent py-4 backdrop-blur-md'
      }`}
      style={{
        backgroundColor: scrolled ? 'var(--bg-glass-strong)' : 'transparent',
        borderColor: scrolled ? 'var(--border-subtle)' : 'transparent',
      }}
    >
      <a
        href="#main-content"
        className="visually-hidden focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
        style={{
          backgroundColor: 'var(--bg-secondary)',
          color: 'var(--text-main)',
          border: '2px solid var(--border-focus)',
        }}
      >
        Skip to main content
      </a>

      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
        <Link
          to="/"
          className="font-mono-code group inline-flex items-center gap-0.5 text-lg font-semibold tracking-tight sm:text-xl"
          aria-label="Aliza Asad Home"
        >
          <span style={{ color: 'var(--accent-cyan)' }}>&lt;</span>
          <span style={{ color: 'var(--text-main)' }}>Aliza</span>
          <span style={{ color: 'var(--accent-purple)' }}>.</span>
          <span style={{ color: 'var(--accent-blue)' }}>Dev</span>
          <span style={{ color: 'var(--accent-cyan)' }}>/&gt;</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className="relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors"
              style={({ isActive }) => ({
                color: isActive ? 'var(--text-main)' : 'var(--text-muted)',
                backgroundColor: isActive ? 'var(--accent-soft-blue)' : 'transparent',
                fontWeight: isActive ? 600 : 500,
              })}
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId={shouldReduceMotion ? undefined : 'nav-active-pill'}
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full"
                      style={{
                        background:
                          'linear-gradient(90deg, var(--accent-cyan), var(--accent-blue), var(--accent-purple))',
                      }}
                      aria-hidden="true"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-main)',
            }}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href={personalInfo.resumePath}
            download={personalInfo.resumeFilename}
            className="hidden items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-semibold transition-all sm:inline-flex"
            style={{
              backgroundColor: 'var(--accent-soft-cyan)',
              borderColor: 'var(--border-accent)',
              color: 'var(--accent-cyan)',
            }}
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border lg:hidden"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-main)',
            }}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs lg:hidden"
              onClick={() => {
                setMobileOpen(false);
                menuBtnRef.current?.focus();
              }}
              aria-hidden="true"
            />
            <motion.div
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="glass-panel fixed inset-x-4 top-20 z-50 rounded-2xl p-4 lg:hidden"
              style={{ backgroundColor: 'var(--bg-glass-strong)' }}
            >
              <div className="mb-3 flex items-center justify-between border-b pb-3" style={{ borderColor: 'var(--border-subtle)' }}>
                <span className="font-mono-code text-xs uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  // Navigation
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    menuBtnRef.current?.focus();
                  }}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-main)' }}
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <ul className="flex flex-col gap-1">
                {navLinks.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-11 items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors"
                      style={({ isActive }) => ({
                        backgroundColor: isActive ? 'var(--accent-soft-blue)' : 'transparent',
                        color: isActive ? 'var(--text-main)' : 'var(--text-secondary)',
                        borderLeft: isActive ? '3px solid var(--accent-cyan)' : '3px solid transparent',
                        fontWeight: isActive ? 600 : 500,
                      })}
                    >
                      <span>{item.label}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>

              <div className="mt-4 border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
                <a
                  href={personalInfo.resumePath}
                  download={personalInfo.resumeFilename}
                  className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold"
                  style={{
                    backgroundColor: 'var(--accent-soft-cyan)',
                    borderColor: 'var(--border-accent)',
                    color: 'var(--accent-cyan)',
                  }}
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
