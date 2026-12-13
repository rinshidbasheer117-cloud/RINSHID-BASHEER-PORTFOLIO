import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  ASSETS,
  PRINCIPLES,
  PROFILE,
  STACK_GROUPS,
  type PageId,
} from '../data/portfolio';
import { ResilientImage } from '../components/ResilientImage';
import { MaskReveal, ScrollReveal } from '../components/MotionPrimitives';
import { MOTION_STAGGER } from '../lib/motionTokens';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-20 sm:pb-28 space-y-24">
      {/* Intro Split + Editorial Studio & Elevator Portraits */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-subtle">
            <span className="text-accent font-medium">About</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.roleLine}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.location}</span>
          </div>

          <MaskReveal delay={MOTION_STAGGER.tight}>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.06] text-primary">
              Creative builder, visual designer, and road cyclist in Dubai.
            </h1>
          </MaskReveal>

          <div className="space-y-4 text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
            <p>
              I am {PROFILE.name}. I live and ride in Dubai, and I am building an independent
              creative practice around interactive web tools, cycling software, and visual
              direction.
            </p>
            <p>
              I prefer to keep things completely honest: I am starting from scratch, testing
              my visual ideas and short-form edits first through Instagram ({PROFILE.handle}),
              and turning the sharpest concepts into working interfaces one step at a time.
            </p>
            <p>
              Outside of design and coding on Linux, most mornings start on a road bike
              through Dubai desert tracks and city loops—which directly inspires the speed,
              precision, and physical feel behind projects like VeloPulse and CycleLedger.
            </p>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-accent-foreground text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Work With Me</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-secondary hover:text-accent transition-colors"
            >
              <span>Instagram {PROFILE.handle}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Paired Formal & Lifestyle Portraits (Noir Suit + Warm Bronze Elevator) */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          <figure className="aspect-[3/4] rounded-2xl overflow-hidden bg-surface border border-line relative">
            <ResilientImage
              src={ASSETS.noirShadesSuit}
              alt="Noir monochrome portrait of Rinshid Basheer in dark suit and shield sunglasses"
              objectPosition="center 18%"
              loading="eager"
              className="w-full h-full object-cover"
            />
          </figure>
          <figure className="aspect-[3/4] rounded-2xl overflow-hidden bg-surface border border-line mt-8 relative">
            <ResilientImage
              src={ASSETS.bronzeElevator}
              alt="Rinshid Basheer standing in a warm bronze elevator wearing a navy blazer"
              objectPosition="center 20%"
              loading="eager"
              className="w-full h-full object-cover"
            />
          </figure>
        </div>
      </section>

      {/* Planned Startup Direction */}
      <ScrollReveal>
        <section
          aria-labelledby="arc-industries-heading"
          className="pt-12 border-t border-line"
        >
          <div className="grid grid-cols-1 md:grid-cols-[220px_minmax(0,1fr)] items-center gap-6 sm:gap-8 bg-surface border border-line rounded-2xl p-5 sm:p-8">
            <figure className="w-full max-w-[180px] sm:max-w-[200px] mx-auto">
              <img
                src={ASSETS.arcIndustriesLogo}
                alt="ARC INDUSTRIES logo"
                loading="lazy"
                className="block w-full h-auto"
              />
            </figure>
            <div className="space-y-3">
              <div className="text-xs font-medium text-accent">
                Startup plan · In planning
              </div>
              <h2
                id="arc-industries-heading"
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-primary"
              >
                ARC INDUSTRIES
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
                I’m planning ARC INDUSTRIES as my startup company; it is still in
                the planning stage.
              </p>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* On the Road & Field Context Strip (Skyline Visor + B&W Chest Rig) */}
      <ScrollReveal>
      <section className="space-y-8 pt-12 border-t border-line">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-xl">
            <div className="text-xs font-medium text-accent">
              01. Road & Field Perspective
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-primary">
              Built from early rides and POV capture.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('visuals')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-secondary hover:text-accent transition-colors self-start md:self-end whitespace-nowrap shrink-0"
          >
            <span>Open Full Visual Archive</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <figure className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-surface border border-line">
            <ResilientImage
              src={ASSETS.skylineVisor}
              alt="Daylight cycling portrait with Dubai skyscrapers reflected in blue mirrored visor"
              objectPosition="center 24%"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none" />
            <figcaption className="absolute bottom-5 left-5 right-5 space-y-1">
              <div className="text-xs font-mono text-accent">Cycling Scene · Dubai</div>
              <div className="text-sm font-medium text-white">
                Midday ride optics catching the skyline.
              </div>
            </figcaption>
          </figure>

          <figure className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-surface border border-line">
            <ResilientImage
              src={ASSETS.bwChestRig}
              alt="Monochrome close-up adjusting chest camera harness before a cycling session"
              objectPosition="center 22%"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none" />
            <figcaption className="absolute bottom-5 left-5 right-5 space-y-1">
              <div className="text-xs font-mono text-accent">Field Portrait · POV Rig</div>
              <div className="text-sm font-medium text-white">
                Dialing in the chest mount before rolling out.
              </div>
            </figcaption>
          </figure>
        </div>
      </section>
      </ScrollReveal>

      {/* Operating Principles */}
      <ScrollReveal>
      <section className="space-y-10 pt-12 border-t border-line">
        <div className="space-y-3 max-w-xl">
          <div className="text-xs font-medium text-accent">02. Principles</div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-primary">
            Standards I hold every project to.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PRINCIPLES.map((item) => (
            <div
              key={item.index}
              className="bg-surface border border-line rounded-2xl p-6 sm:p-8 space-y-3"
            >
              <div className="font-mono text-xs text-accent">{item.index}</div>
              <h3 className="font-display text-xl font-semibold text-primary">
                {item.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>
      </ScrollReveal>

      {/* Technical Stack & Environment */}
      <ScrollReveal>
      <section className="space-y-10 pt-12 border-t border-line">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3 max-w-xl">
            <div className="text-xs font-medium text-accent">
              03. Tools & Environment
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-primary">
              Built on Linux, shipped to the modern web.
            </h2>
          </div>
          <p className="text-sm text-subtle max-w-sm">
            A practical, hands-on toolkit spanning UI craft, device engineering, and
            edge deployment.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STACK_GROUPS.map((group) => (
            <div
              key={group.category}
              className="bg-surface border border-line rounded-2xl p-6 space-y-4"
            >
              <h3 className="font-display text-base font-semibold text-primary">
                {group.category}
              </h3>
              <ul className="divide-y divide-line border-t border-line">
                {group.items.map((tool) => (
                  <li key={tool} className="py-2.5 text-sm text-muted">
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      </ScrollReveal>
    </div>
  );
}
