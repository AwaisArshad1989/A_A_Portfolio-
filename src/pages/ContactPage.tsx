import { useId, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Info,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { RevealBlock } from '../components/MotionPrimitives';
import { personalInfo } from '../data/portfolio';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FieldName = keyof FormValues;

const initialValues: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateField(field: FieldName, value: string): string {
  const trimmed = value.trim();
  switch (field) {
    case 'name':
      if (!trimmed) return 'Please enter your name.';
      if (trimmed.length < 2) return 'Name must be at least 2 characters.';
      return '';
    case 'email':
      if (!trimmed) return 'Please enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return 'Enter an email address in the format you@example.com.';
      }
      return '';
    case 'subject':
      if (!trimmed) return 'Please provide a brief subject for your inquiry.';
      if (trimmed.length < 3) return 'Subject must be at least 3 characters.';
      return '';
    case 'message':
      if (!trimmed) return 'Please enter your message.';
      if (trimmed.length < 10) return 'Message must be at least 10 characters.';
      return '';
  }
}

export function ContactPage() {
  const formTitleId = useId();
  const [values, setValues] = useState<FormValues>(initialValues);
  const [touched, setTouched] = useState<Record<FieldName, boolean>>({
    name: false,
    email: false,
    subject: false,
    message: false,
  });
  const [errors, setErrors] = useState<Record<FieldName, string>>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [liveAnnouncement, setLiveAnnouncement] = useState('');
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | 'draft' | null>(null);
  const [validatedDraft, setValidatedDraft] = useState<FormValues | null>(null);

  const fieldRefs: Record<FieldName, React.RefObject<HTMLInputElement | HTMLTextAreaElement | null>> = {
    name: useRef<HTMLInputElement | null>(null),
    email: useRef<HTMLInputElement | null>(null),
    subject: useRef<HTMLInputElement | null>(null),
    message: useRef<HTMLTextAreaElement | null>(null),
  };

  const handleChange = (field: FieldName, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (touched[field]) {
      const msg = validateField(field, nextValue);
      setErrors((prev) => ({ ...prev, [field]: msg }));
    }
  };

  const handleBlur = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const msg = validateField(field, values[field]);
    setErrors((prev) => ({ ...prev, [field]: msg }));
    if (msg) {
      setLiveAnnouncement(`${field}: ${msg}`);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const order: FieldName[] = ['name', 'email', 'subject', 'message'];
    const nextErrors: Record<FieldName, string> = {
      name: validateField('name', values.name),
      email: validateField('email', values.email),
      subject: validateField('subject', values.subject),
      message: validateField('message', values.message),
    };

    setTouched({ name: true, email: true, subject: true, message: true });
    setErrors(nextErrors);

    const firstInvalid = order.find((key) => nextErrors[key] !== '');
    if (firstInvalid) {
      fieldRefs[firstInvalid].current?.focus();
      setLiveAnnouncement(`Please fix form errors. ${nextErrors[firstInvalid]}`);
      return;
    }

    // No backend / third-party email service is configured in this static frontend.
    // Surface an honest configuration notice with ready-to-use mailto & copy actions.
    setValidatedDraft({ ...values });
    setLiveAnnouncement(
      'Form validated. No backend email endpoint is configured; use Open Email Client or Copy Message to send directly.',
    );
  };

  const copyText = async (text: string, key: 'email' | 'phone' | 'draft') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const buildMailtoHref = (draft: FormValues) => {
    const subject = encodeURIComponent(draft.subject.trim());
    const body = encodeURIComponent(
      `Hi Aliza,\n\n${draft.message.trim()}\n\nBest regards,\n${draft.name.trim()}\n(${draft.email.trim()})`,
    );
    return `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="relative z-10 pb-24">
      <PageHero
        breadcrumb="Contact"
        tag="// 06. CONNECT & COLLABORATE"
        title="Get In Touch"
        subtitle="Whether you are hiring for software engineering roles, discussing full-stack MERN architecture, or exploring collaboration, I welcome the conversation."
      />

      <div aria-live="polite" className="visually-hidden">
        {liveAnnouncement}
      </div>

      <section className="mx-auto mt-12 w-full max-w-6xl px-5 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Direct Channels */}
          <RevealBlock className="space-y-6">
            <div className="glass-panel rounded-2xl p-7">
              <h2 className="text-2xl font-bold" style={{ color: 'var(--text-main)' }}>
                Direct Contact Channels
              </h2>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Based in {personalInfo.location} and open to full-time software engineering opportunities, backend/MERN product engineering, and technical collaboration.
              </p>

              <div className="mt-6 space-y-3.5">
                <div
                  className="flex items-center justify-between gap-3 rounded-xl border p-4"
                  style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                      style={{ backgroundColor: 'var(--accent-soft-cyan)', color: 'var(--accent-cyan)' }}
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                        Email
                      </p>
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="block truncate text-sm font-semibold hover:underline"
                        style={{ color: 'var(--text-main)' }}
                      >
                        {personalInfo.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(personalInfo.email, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium"
                    style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                  >
                    {copiedKey === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5" style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div
                  className="flex items-center justify-between gap-3 rounded-xl border p-4"
                  style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                      style={{ backgroundColor: 'var(--accent-soft-emerald)', color: 'var(--accent-emerald)' }}
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                        Phone
                      </p>
                      <a
                        href={`tel:${personalInfo.phoneHref}`}
                        className="block truncate text-sm font-semibold hover:underline"
                        style={{ color: 'var(--text-main)' }}
                      >
                        {personalInfo.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(personalInfo.phoneDisplay, 'phone')}
                    aria-label="Copy phone number"
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium"
                    style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                  >
                    {copiedKey === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5" style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={personalInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border p-4 transition-colors hover:border-[var(--border-accent)]"
                  style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                      style={{ backgroundColor: 'var(--accent-soft-blue)', color: 'var(--accent-blue)' }}
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                        LinkedIn Profile
                      </p>
                      <p className="truncate text-sm font-semibold" style={{ color: 'var(--text-main)' }}>
                        linkedin.com/in/aliza-asad-826598278
                      </p>
                    </div>
                  </div>
                  <span className="font-mono-code text-xs" style={{ color: 'var(--accent-cyan)' }}>
                    Open →
                  </span>
                </a>

                <div
                  className="flex items-center gap-3 rounded-xl border p-4"
                  style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
                >
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                    style={{ backgroundColor: 'var(--accent-soft-purple)', color: 'var(--accent-purple)' }}
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                      Location
                    </p>
                    <p className="text-sm font-semibold" style={{ color: 'var(--text-main)' }}>
                      {personalInfo.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <p className="text-sm italic leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                &ldquo;Thank you for reviewing my engineering portfolio. I look forward to contributing clean architecture, dependable execution, and measurable product impact to your team.&rdquo;
              </p>
              <p className="mt-2 text-xs font-semibold" style={{ color: 'var(--accent-cyan)' }}>
                — {personalInfo.name}, Associate Software Engineer
              </p>
            </div>
          </RevealBlock>

          {/* Inquiry Form */}
          <RevealBlock delay={0.08} className="glass-panel rounded-2xl p-7 sm:p-8">
            <h2 id={formTitleId} className="text-2xl font-bold" style={{ color: 'var(--text-main)' }}>
              Send a Message
            </h2>
            <p className="mt-1.5 text-sm" style={{ color: 'var(--text-muted)' }}>
              All fields are required. Validation runs after you complete each field or on submit.
            </p>

            <form noValidate aria-labelledby={formTitleId} onSubmit={handleSubmit} className="mt-6 space-y-5">
              {/* Name */}
              <div className="flex flex-col">
                <label htmlFor="contact-name" className="mb-1 text-sm font-semibold" style={{ color: 'var(--text-main)' }}>
                  Full Name <span aria-hidden="true" style={{ color: 'var(--accent-cyan)' }}>*</span>
                </label>
                <span id="contact-name-hint" className="mb-1.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                  Minimum 2 characters.
                </span>
                <input
                  ref={fieldRefs.name as React.RefObject<HTMLInputElement | null>}
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  onBlur={() => handleBlur('name')}
                  aria-invalid={errors.name ? 'true' : 'false'}
                  aria-describedby={errors.name ? 'contact-name-hint contact-name-error' : 'contact-name-hint'}
                  placeholder="Your full name"
                  className={`field-control ${touched.name && errors.name ? 'user-invalid-fallback' : ''} ${
                    touched.name && !errors.name ? 'user-valid-fallback' : ''
                  }`}
                />
                {touched.name && errors.name && (
                  <div id="contact-name-error" className="mt-1.5 flex items-center gap-1.5 text-sm font-medium" style={{ color: 'var(--danger-text)' }}>
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{errors.name}</span>
                  </div>
                )}
              </div>

              {/* Email */}
              <div className="flex flex-col">
                <label htmlFor="contact-email" className="mb-1 text-sm font-semibold" style={{ color: 'var(--text-main)' }}>
                  Email Address <span aria-hidden="true" style={{ color: 'var(--accent-cyan)' }}>*</span>
                </label>
                <span id="contact-email-hint" className="mb-1.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                  Format: you@example.com
                </span>
                <input
                  ref={fieldRefs.email as React.RefObject<HTMLInputElement | null>}
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={values.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  onBlur={() => handleBlur('email')}
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'contact-email-hint contact-email-error' : 'contact-email-hint'}
                  placeholder="you@example.com"
                  className={`field-control ${touched.email && errors.email ? 'user-invalid-fallback' : ''} ${
                    touched.email && !errors.email ? 'user-valid-fallback' : ''
                  }`}
                />
                {touched.email && errors.email && (
                  <div id="contact-email-error" className="mt-1.5 flex items-center gap-1.5 text-sm font-medium" style={{ color: 'var(--danger-text)' }}>
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{errors.email}</span>
                  </div>
                )}
              </div>

              {/* Subject */}
              <div className="flex flex-col">
                <label htmlFor="contact-subject" className="mb-1 text-sm font-semibold" style={{ color: 'var(--text-main)' }}>
                  Subject <span aria-hidden="true" style={{ color: 'var(--accent-cyan)' }}>*</span>
                </label>
                <span id="contact-subject-hint" className="mb-1.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                  Role inquiry, project discussion, or interview invitation.
                </span>
                <input
                  ref={fieldRefs.subject as React.RefObject<HTMLInputElement | null>}
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  minLength={3}
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  onBlur={() => handleBlur('subject')}
                  aria-invalid={errors.subject ? 'true' : 'false'}
                  aria-describedby={errors.subject ? 'contact-subject-hint contact-subject-error' : 'contact-subject-hint'}
                  placeholder="Software Engineer Opportunity"
                  className={`field-control ${touched.subject && errors.subject ? 'user-invalid-fallback' : ''} ${
                    touched.subject && !errors.subject ? 'user-valid-fallback' : ''
                  }`}
                />
                {touched.subject && errors.subject && (
                  <div id="contact-subject-error" className="mt-1.5 flex items-center gap-1.5 text-sm font-medium" style={{ color: 'var(--danger-text)' }}>
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{errors.subject}</span>
                  </div>
                )}
              </div>

              {/* Message */}
              <div className="flex flex-col">
                <label htmlFor="contact-message" className="mb-1 text-sm font-semibold" style={{ color: 'var(--text-main)' }}>
                  Message <span aria-hidden="true" style={{ color: 'var(--accent-cyan)' }}>*</span>
                </label>
                <span id="contact-message-hint" className="mb-1.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                  Minimum 10 characters.
                </span>
                <textarea
                  ref={fieldRefs.message as React.RefObject<HTMLTextAreaElement | null>}
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  minLength={10}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  onBlur={() => handleBlur('message')}
                  aria-invalid={errors.message ? 'true' : 'false'}
                  aria-describedby={errors.message ? 'contact-message-hint contact-message-error' : 'contact-message-hint'}
                  placeholder="Share details about the role, team, or project..."
                  className={`field-control min-h-[120px] resize-y ${
                    touched.message && errors.message ? 'user-invalid-fallback' : ''
                  } ${touched.message && !errors.message ? 'user-valid-fallback' : ''}`}
                />
                {touched.message && errors.message && (
                  <div id="contact-message-error" className="mt-1.5 flex items-center gap-1.5 text-sm font-medium" style={{ color: 'var(--danger-text)' }}>
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5 sm:text-base"
                style={{ background: 'linear-gradient(125deg, #0284c7, #4f46e5, #7c3aed)' }}
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Validate &amp; Prepare Message</span>
              </button>
            </form>

            {validatedDraft && (
              <div
                role="status"
                className="mt-6 space-y-3 rounded-2xl border p-5"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderColor: 'var(--border-accent)',
                }}
              >
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--accent-cyan)' }} aria-hidden="true" />
                  <div className="space-y-1 text-sm">
                    <p className="font-semibold" style={{ color: 'var(--text-main)' }}>
                      Backend Email Service Configuration Required
                    </p>
                    <p style={{ color: 'var(--text-secondary)' }}>
                      Your message passed validation, but this static portfolio does not yet have a backend API or email provider (such as Formspree, EmailJS, or a Node.js endpoint) configured for direct server dispatch. Use one of the verified options below to send immediately:
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={buildMailtoHref(validatedDraft)}
                    className="inline-flex min-h-10 items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-white"
                    style={{ background: 'linear-gradient(125deg, #0284c7, #4f46e5)' }}
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Open in Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        `To: ${personalInfo.email}\nSubject: ${validatedDraft.subject}\nFrom: ${validatedDraft.name} <${validatedDraft.email}>\n\n${validatedDraft.message}`,
                        'draft',
                      )
                    }
                    className="inline-flex min-h-10 items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-main)',
                    }}
                  >
                    {copiedKey === 'draft' ? (
                      <>
                        <Check className="h-4 w-4" style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
                        <span>Copied Formatted Message</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Formatted Message</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
