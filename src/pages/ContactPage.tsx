import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { ASSETS, PROFILE } from '../data/portfolio';
import { ResilientImage } from '../components/ResilientImage';
import { MaskReveal } from '../components/MotionPrimitives';
import {
  MOTION_DURATION,
  MOTION_EASE,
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

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<InquiryDraft | null>(null);
  const [copied, setCopied] = useState(false);
  const [dubaiTime, setDubaiTime] = useState('');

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

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email, and project brief before preparing the email.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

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
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-20 sm:pb-28">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Direct Details + Portrait */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <div className="text-xs font-medium text-[#FF350D]">Get in Touch</div>
            <MaskReveal delay={MOTION_STAGGER.tight}>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.06] text-[#F5F5F3]">
                Let&apos;s build something focused.
              </h1>
            </MaskReveal>
            <p className="text-sm sm:text-base text-[#A8A8A3] leading-relaxed">
              Share what you are working on—whether it is a clean dark-mode site, a cycling
              tool, or a visual experiment. This form prepares an email draft; it does not
              send your message to a server.
            </p>
          </div>

          <div className="bg-[#171717] border border-white/[0.08] rounded-2xl overflow-hidden">
            <div className="flex items-center gap-4 p-5 border-b border-white/[0.08]">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#101010] shrink-0">
                <ResilientImage
                  src={ASSETS.bwHeadshot}
                  alt="Rinshid Basheer monochrome portrait"
                  objectPosition="center 20%"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="font-display text-base font-semibold text-[#F5F5F3]">
                  {PROFILE.name}
                </div>
                <div className="text-xs text-[#9A9A95] mt-0.5">
                  {PROFILE.location} ·{' '}
                  <span className="font-mono tabular-nums text-[#D0D0CB]">
                    {dubaiTime}
                  </span>
                </div>
              </div>
            </div>

            <div className="divide-y divide-white/[0.07]">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left hover:bg-white/[0.03] transition-colors"
              >
                <div className="min-w-0">
                  <div className="text-xs text-[#8A8A85]">Direct Email</div>
                  <div className="font-mono text-xs sm:text-sm text-[#F5F5F3] truncate mt-0.5">
                    {PROFILE.email}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FF350D] shrink-0">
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
                className="flex items-center justify-between gap-3 px-5 py-4 hover:bg-white/[0.03] transition-colors"
              >
                <div>
                  <div className="text-xs text-[#8A8A85]">Instagram</div>
                  <div className="font-mono text-xs sm:text-sm text-[#F5F5F3] mt-0.5">
                    {PROFILE.handle}
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#9A9A95]" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Inquiry Form */}
        <div className="lg:col-span-7 bg-[#171717] border border-white/[0.08] rounded-2xl p-6 sm:p-10">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: MOTION_DURATION.lg,
                ease: MOTION_EASE.expoOut,
              }}
              role="status"
              aria-live="polite"
              className="space-y-6 py-4"
            >
              <div className="w-12 h-12 rounded-xl bg-[#FF350D]/15 border border-[#FF350D]/30 flex items-center justify-center text-[#FF350D]">
                <Check className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F5F3]">
                  Draft ready, {submitted.name}.
                </h2>
                <p className="text-sm text-[#A8A8A3] leading-relaxed max-w-lg">
                  Your brief for <span className="text-[#F5F5F3]">{submitted.topic}</span>{' '}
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
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FF350D] hover:bg-[#E62E09] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Open in Email App</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] text-[#F5F5F3] text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  Send Another Note
                </button>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="space-y-2">
                <label id="contact-project-focus-label" className="block text-xs font-medium text-[#A8A8A3]">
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
                        className={`flex min-h-11 items-center px-4 py-3 rounded-xl text-left text-xs sm:text-sm font-medium border transition-colors ${
                          active
                            ? 'bg-[#FF350D] border-[#FF350D] text-white'
                            : 'bg-[#121212] border-white/[0.08] text-[#B5B5B0] hover:border-white/20 hover:text-white'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#A8A8A3]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-white/10 text-sm text-[#F5F5F3] placeholder:text-[#666662] focus:border-[#FF350D] focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#A8A8A3]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-white/10 text-sm text-[#F5F5F3] placeholder:text-[#666662] focus:border-[#FF350D] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#A8A8A3]"
                >
                  Project Brief
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the concept, timeline, or visual direction you want to explore."
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-white/10 text-sm text-[#F5F5F3] placeholder:text-[#666662] focus:border-[#FF350D] focus:outline-none transition-colors resize-none"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="px-4 py-3 rounded-xl bg-[#FF350D]/12 border border-[#FF350D]/30 text-xs sm:text-sm text-[#FF907A]"
                >
                  {error}
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <span className="text-xs text-[#8A8A85]">
                  This prepares an email draft; it will not send automatically.
                </span>
                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#FF350D] hover:bg-[#E62E09] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Prepare Email</span>
                  <Send className="w-4 h-4" />
                </motion.button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
