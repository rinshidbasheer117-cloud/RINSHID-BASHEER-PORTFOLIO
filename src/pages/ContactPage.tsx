import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { ASSETS, PROFILE } from '../data/portfolio';
import { ResilientImage } from '../components/ResilientImage';
import {
  InteractiveCard,
  MagneticAction,
  MaskReveal,
  RollingText,
  usePortfolioReducedMotion,
} from '../components/MotionPrimitives';
import {
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_SPRING,
  MOTION_STAGGER,
} from '../lib/motionTokens';

const INQUIRY_TOPICS = [
  'Web Portfolio / Site',
  'Telemetry / Product UI',
  'Visual Direction',
  'Short-Form / Instagram',
] as const;

interface InquiryDraft {
  name: string;
  email: string;
  topic: string;
  message: string;
}
type ContactField = 'name' | 'email' | 'message';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [submitted, setSubmitted] = useState<InquiryDraft | null>(null);
  const [copied, setCopied] = useState(false);
  const [dubaiTime, setDubaiTime] = useState('');
  const reducedMotion = usePortfolioReducedMotion();

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Dubai',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setDubaiTime(`${formatted} GST`);
      } catch {
        setDubaiTime('UTC+4');
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    const nextFieldErrors: Partial<Record<ContactField, string>> = {};
    if (!trimmedName) nextFieldErrors.name = 'Enter your name.';
    if (!trimmedEmail) nextFieldErrors.email = 'Enter your email address.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextFieldErrors.email = 'Enter a valid email address.';
    }
    if (!trimmedMessage) nextFieldErrors.message = 'Enter a project brief.';

    if (Object.keys(nextFieldErrors).length > 0) {
      setFieldErrors(nextFieldErrors);
      setError(
        !trimmedName || !trimmedEmail || !trimmedMessage
          ? 'Please complete the highlighted fields before preparing the email.'
          : 'Please enter a valid email address.',
      );
      return;
    }

    setFieldErrors({});
    setError(null);
    const record: InquiryDraft = {
      name: trimmedName,
      email: trimmedEmail,
      topic,
      message: trimmedMessage,
    };

    setSubmitted(record);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-36 pb-20 sm:pb-28">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Direct Details + Portrait */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <div className="text-xs font-medium text-accent">Get in Touch</div>
            <MaskReveal delay={MOTION_STAGGER.tight}>
              <h1 className="font-display text-[1.55rem] sm:text-3xl lg:text-[36px] font-extrabold uppercase tracking-[0.015em] leading-[1.14] text-primary">
                Let&apos;s build something focused.
              </h1>
            </MaskReveal>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              Share what you are working on—whether it is a clean dark-mode site, a cycling
              tool, or a visual experiment. This form prepares an email draft; it does not
              send your message to a server.
            </p>
          </div>

          <InteractiveCard
            tiltMax={2.5}
            lift={-3}
            spotlightColor="rgba(255, 53, 13, 0.13)"
            className="bg-surface border border-line hover:border-line-strong rounded-2xl overflow-hidden transition-colors"
          >
            <div className="flex items-center gap-4 p-5 border-b border-line">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-inset shrink-0">
                <ResilientImage
                  src={ASSETS.bwHeadshot}
                  alt="Rinshid Basheer monochrome portrait"
                  objectPosition="center 20%"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="font-subdisplay text-xl font-bold tracking-tight text-primary">
                  {PROFILE.name}
                </div>
                <div className="text-xs text-subtle mt-0.5">
                  {PROFILE.location} ·{' '}
                  <span className="font-mono tabular-nums text-secondary">
                    {dubaiTime}
                  </span>
                </div>
              </div>
            </div>

            <div className="divide-y divide-line">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left hover:bg-control-hover transition-colors"
              >
                <div className="min-w-0">
                  <div className="text-xs text-subtle">Direct Email</div>
                  <div className="font-mono text-xs sm:text-sm text-primary truncate mt-0.5">
                    {PROFILE.email}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent shrink-0">
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </span>
              </button>

              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-3 px-5 py-4 hover:bg-control-hover transition-colors"
              >
                <div>
                  <div className="text-xs text-subtle">Instagram</div>
                  <div className="font-mono text-xs sm:text-sm text-primary mt-0.5">
                    {PROFILE.handle}
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-subtle" />
              </a>
            </div>
          </InteractiveCard>
        </div>

        {/* Right Column: Interactive Inquiry Form */}
        <InteractiveCard
          tiltMax={1.2}
          lift={0}
          spotlightColor="rgba(255, 53, 13, 0.09)"
          className="lg:col-span-7 bg-surface border border-line rounded-2xl p-6 sm:p-10"
        >
          {submitted ? (
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{
                duration: MOTION_DURATION.lg,
                ease: MOTION_EASE.expoOut,
              }}
              role="status"
              aria-live="polite"
              className="space-y-6 py-4"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent">
                <Check className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h2 className="font-subdisplay text-3xl sm:text-4xl font-bold tracking-tight text-primary">
                  Draft ready, {submitted.name}.
                </h2>
                <p className="text-sm text-muted leading-relaxed max-w-lg">
                  Your brief for <span className="text-primary">{submitted.topic}</span>{' '}
                  has not been sent or stored here. Open your email app to review the draft
                  and send it to {PROFILE.email}.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                    `[${submitted.topic}] Inquiry from ${submitted.name}`
                  )}&body=${encodeURIComponent(
                    `Name: ${submitted.name}\nEmail: ${submitted.email}\n\n${submitted.message}`
                  )}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-accent hover:bg-accent-hover text-accent-foreground text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Open in Email App</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="px-5 py-3 rounded-xl bg-control hover:bg-control-hover text-primary text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  Send Another Note
                </button>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="space-y-2">
                <label id="contact-project-focus-label" className="block text-xs font-medium text-muted">
                  Project Focus
                </label>
                <div role="group" aria-labelledby="contact-project-focus-label" className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {INQUIRY_TOPICS.map((item) => {
                    const active = topic === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        aria-pressed={active}
                        className={`relative flex min-h-11 items-center px-4 py-3 rounded-xl text-left text-xs sm:text-sm font-medium border transition-colors overflow-hidden ${
                          active
                            ? 'border-accent text-accent-foreground'
                            : 'bg-surface border-line text-muted hover:border-line-strong hover:text-primary'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId={reducedMotion ? undefined : 'contact-topic-bg'}
                            transition={MOTION_SPRING.tactile}
                            aria-hidden="true"
                            className="absolute inset-0 bg-accent"
                          />
                        )}
                        <span className="relative z-10">{item}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-muted"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setFieldErrors((current) => ({ ...current, name: undefined }));
                      setError(null);
                    }}
                    placeholder="Alex Rivera"
                    required
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                    className={`w-full px-4 py-3 rounded-xl bg-canvas border ${fieldErrors.name ? 'border-error focus:border-error' : 'border-line-strong focus:border-accent'} text-sm text-primary placeholder:text-faint focus:outline-none transition-colors`}
                  />
                  {fieldErrors.name && <p id="contact-name-error" className="text-xs text-error">{fieldErrors.name}</p>}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-muted"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setFieldErrors((current) => ({ ...current, email: undefined }));
                      setError(null);
                    }}
                    placeholder="alex@example.com"
                    required
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                    className={`w-full px-4 py-3 rounded-xl bg-canvas border ${fieldErrors.email ? 'border-error focus:border-error' : 'border-line-strong focus:border-accent'} text-sm text-primary placeholder:text-faint focus:outline-none transition-colors`}
                  />
                  {fieldErrors.email && <p id="contact-email-error" className="text-xs text-error">{fieldErrors.email}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-muted"
                >
                  Project Brief
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setFieldErrors((current) => ({ ...current, message: undefined }));
                    setError(null);
                  }}
                  placeholder="Tell me about the concept, timeline, or visual direction you want to explore."
                  required
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                  className={`w-full px-4 py-3 rounded-xl bg-canvas border ${fieldErrors.message ? 'border-error focus:border-error' : 'border-line-strong focus:border-accent'} text-sm text-primary placeholder:text-faint focus:outline-none transition-colors resize-none`}
                />
                {fieldErrors.message && <p id="contact-message-error" className="text-xs text-error">{fieldErrors.message}</p>}
              </div>

              {error && (
                <div
                  role="alert"
                  className="px-4 py-3 rounded-xl bg-error/10 border border-error/30 text-xs sm:text-sm text-error"
                >
                  {error}
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <span className="text-xs text-subtle">
                  This prepares an email draft; it will not send automatically.
                </span>
                <MagneticAction strength={6}>
                  <motion.button
                    type="submit"
                    whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                    className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-accent-foreground text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <RollingText text="Prepare Email" />
                    <Send className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </motion.button>
                </MagneticAction>
              </div>
            </form>
          )}
        </InteractiveCard>
      </div>
    </div>
  );
}
