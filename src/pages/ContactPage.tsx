import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Mail, Send } from 'lucide-react';
import { INQUIRY_TOPICS, PROFILE } from '../data/profileData';

const DRAFT_STORAGE_KEY = 'pradeep-contact-draft-v1';

interface DraftState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

const DEFAULT_DRAFT: DraftState = {
  name: '',
  email: '',
  topic: INQUIRY_TOPICS[0],
  message: '',
};

function loadDraft(): DraftState {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return DEFAULT_DRAFT;
    const parsed = JSON.parse(raw) as Partial<DraftState>;
    return {
      name: typeof parsed.name === 'string' ? parsed.name : '',
      email: typeof parsed.email === 'string' ? parsed.email : '',
      topic:
        typeof parsed.topic === 'string' && parsed.topic.trim()
          ? parsed.topic
          : INQUIRY_TOPICS[0],
      message: typeof parsed.message === 'string' ? parsed.message : '',
    };
  } catch {
    return DEFAULT_DRAFT;
  }
}

export function ContactPage() {
  const [draft, setDraft] = useState<DraftState>(loadDraft);
  const [errors, setErrors] = useState<Partial<Record<keyof DraftState, string>>>({});
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | 'inquiry' | null>(null);
  const [preparedInquiry, setPreparedInquiry] = useState<{
    subject: string;
    body: string;
    mailtoUrl: string;
  } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Ignore storage quota errors
    }
  }, [draft]);

  const copyText = (key: 'email' | 'phone' | 'inquiry', value: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 1800);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof DraftState, string>> = {};

    if (!draft.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const emailTrimmed = draft.email.trim();
    if (!emailTrimmed) {
      nextErrors.email = 'Please enter your work email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!draft.message.trim()) {
      nextErrors.message = 'Please include a short message or role context.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setPreparedInquiry(null);
      return;
    }

    const subject = `${draft.topic} — ${draft.name.trim()}`;
    const body = [
      `Hi ${PROFILE.name},`,
      '',
      draft.message.trim(),
      '',
      `Best regards,`,
      `${draft.name.trim()}`,
      emailTrimmed,
    ].join('\n');

    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setPreparedInquiry({ subject, body, mailtoUrl });
  };

  const handleReset = () => {
    setDraft(DEFAULT_DRAFT);
    setErrors({});
    setPreparedInquiry(null);
    try {
      localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="flex flex-col gap-10 sm:gap-12">
      <section className="flex flex-col gap-2.5 border-b border-light-outline-variant dark:border-dark-outline-variant pb-8">
        <span className="font-mono text-[12px] text-light-primary dark:text-dark-primary tracking-wide">
          04. Direct Inquiry
        </span>
        <h1 className="font-display text-[34px] sm:text-[48px] leading-[1.08] tracking-[-0.015em] font-semibold text-light-on-surface dark:text-dark-on-surface headline-balance">
          Contact &amp; Availability
        </h1>
        <p className="text-[16px] leading-[1.65] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-[60ch]">
          {PROFILE.availabilitySummary}
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-5 flex flex-col gap-6">
          <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-[6px] p-6 flex flex-col gap-5">
            <h2 className="text-[20px] font-semibold text-light-on-surface dark:text-dark-on-surface border-b border-light-outline-variant dark:border-dark-outline-variant pb-3.5">
              Direct Channels
            </h2>

            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Email
                  </span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-[15px] text-light-primary dark:text-dark-primary hover:underline truncate"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyText('email', PROFILE.email)}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface rounded-[4px] border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary font-mono text-[12px] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
                >
                  {copiedKey === 'email' ? (
                    <Check className="w-3.5 h-3.5 text-light-secondary dark:text-dark-secondary" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{copiedKey === 'email' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Phone
                  </span>
                  <a
                    href={PROFILE.phoneHref}
                    className="font-mono text-[14px] text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary tabular-nums"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyText('phone', PROFILE.phone)}
                  aria-label="Copy phone number"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface rounded-[4px] border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary font-mono text-[12px] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
                >
                  {copiedKey === 'phone' ? (
                    <Check className="w-3.5 h-3.5 text-light-secondary dark:text-dark-secondary" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{copiedKey === 'phone' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Location
                </span>
                <span className="text-[15px] text-light-on-surface dark:text-dark-on-surface">
                  {PROFILE.location}
                </span>
              </div>

              <div className="pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center gap-6">
                <a
                  href={PROFILE.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.gitHubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors"
                >
                  <span>GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>

          <section className="bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-[6px] p-6 flex flex-col gap-2">
            <h2 className="text-[20px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              Education
            </h2>
            <p className="text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              {PROFILE.education.institution}
            </p>
            <p className="text-[15px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {PROFILE.education.degree}
            </p>
            <span className="font-mono text-[12px] text-light-secondary dark:text-dark-secondary tabular-nums pt-1">
              {PROFILE.education.cgpa} · {PROFILE.education.period}
            </span>
          </section>
        </aside>

        <section className="lg:col-span-7 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-[6px] p-6 sm:p-8 flex flex-col gap-6">
          <div className="border-b border-light-outline-variant dark:border-dark-outline-variant pb-4">
            <h2 className="font-display text-[28px] leading-tight font-semibold text-light-on-surface dark:text-dark-on-surface">
              Send a Message
            </h2>
            <p className="text-[15px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
              Draft an interview invite or technical inquiry directly below.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="sender-name"
                  className="text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface"
                >
                  Your Name
                </label>
                <input
                  id="sender-name"
                  name="name"
                  type="text"
                  value={draft.name}
                  onChange={(e) => {
                    setDraft((prev) => ({ ...prev, name: e.target.value }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Hiring Manager / Recruiter"
                  className="w-full px-3.5 py-2.5 bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline border border-light-outline-variant dark:border-dark-outline-variant rounded-[4px] text-[15px] focus:outline-none focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary"
                />
                {errors.name && (
                  <span className="text-[12px] text-light-error dark:text-dark-error">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="sender-email"
                  className="text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface"
                >
                  Work Email
                </label>
                <input
                  id="sender-email"
                  name="email"
                  type="email"
                  value={draft.email}
                  onChange={(e) => {
                    setDraft((prev) => ({ ...prev, email: e.target.value }));
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="name@company.com"
                  className="w-full px-3.5 py-2.5 bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline border border-light-outline-variant dark:border-dark-outline-variant rounded-[4px] text-[15px] focus:outline-none focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary"
                />
                {errors.email && (
                  <span className="text-[12px] text-light-error dark:text-dark-error">
                    {errors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="inquiry-topic"
                className="text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface"
              >
                Topic
              </label>
              <select
                id="inquiry-topic"
                name="topic"
                value={draft.topic}
                onChange={(e) => setDraft((prev) => ({ ...prev, topic: e.target.value }))}
                className="w-full px-3.5 py-2.5 bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-[4px] text-[15px] focus:outline-none focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary"
              >
                {INQUIRY_TOPICS.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="inquiry-message"
                className="text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface"
              >
                Message
              </label>
              <textarea
                id="inquiry-message"
                name="message"
                rows={4}
                value={draft.message}
                onChange={(e) => {
                  setDraft((prev) => ({ ...prev, message: e.target.value }));
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="Share role details, team context, or preferred interview times..."
                className="w-full px-3.5 py-2.5 bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline border border-light-outline-variant dark:border-dark-outline-variant rounded-[4px] text-[15px] leading-relaxed focus:outline-none focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary"
              />
              {errors.message && (
                <span className="text-[12px] text-light-error dark:text-dark-error">
                  {errors.message}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary rounded-[6px] text-[14px] font-medium hover:bg-light-primary-container dark:hover:opacity-90 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary dark:focus-visible:ring-offset-dark-surface"
              >
                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Prepare Email Inquiry</span>
              </button>

              {(draft.name || draft.email || draft.message) && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-[13px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors cursor-pointer"
                >
                  Clear draft
                </button>
              )}
            </div>
          </form>

          {preparedInquiry && (
            <div
              role="status"
              aria-live="polite"
              className="mt-2 pt-5 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[12px] text-light-secondary dark:text-dark-secondary font-medium">
                  Inquiry formatted and ready to send
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        'inquiry',
                        `To: ${PROFILE.email}\nSubject: ${preparedInquiry.subject}\n\n${preparedInquiry.body}`
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[12px] text-light-on-surface dark:text-dark-on-surface bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary rounded-[4px] transition-colors cursor-pointer"
                  >
                    {copiedKey === 'inquiry' ? (
                      <Check className="w-3.5 h-3.5 text-light-secondary dark:text-dark-secondary" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{copiedKey === 'inquiry' ? 'Copied' : 'Copy text'}</span>
                  </button>
                  <a
                    href={preparedInquiry.mailtoUrl}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[12px] text-light-on-secondary dark:text-dark-on-secondary bg-light-secondary dark:bg-dark-secondary rounded-[4px] hover:opacity-90 transition-opacity"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open Email App</span>
                  </a>
                </div>
              </div>

              <div className="bg-light-surface-container-low dark:bg-dark-surface-container rounded-[4px] p-4 font-mono text-[12.5px] leading-relaxed text-light-on-surface dark:text-dark-on-surface whitespace-pre-wrap">
                {`To: ${PROFILE.email}\nSubject: ${preparedInquiry.subject}\n\n${preparedInquiry.body}`}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
