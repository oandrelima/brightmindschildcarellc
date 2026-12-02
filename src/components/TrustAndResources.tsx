import { useState } from 'react'
import {
  ArrowRight,
  Building2,
  CalendarClock,
  ChevronDown,
  Clock,
  Mail,
  Phone,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'
import {
  type AppRoute,
  type Lang,
  type ProgramKey,
  SITE_CONTENT,
} from '../data/content'
import { Reveal } from './Reveal'
import { SectionWave } from './SectionWave'

interface TrustAndResourcesProps {
  lang: Lang
  onOpenTour: (program?: ProgramKey) => void
  onNavigate: (route: AppRoute) => void
}

const RESOURCE_ICONS = [Building2, ShieldCheck, CalendarClock, Smartphone]

export function TrustAndResources({
  lang,
  onOpenTour,
  onNavigate,
}: TrustAndResourcesProps) {
  const t = SITE_CONTENT[lang]
  const [openFaq, setOpenFaq] = useState<number>(0)

  const handleResourceClick = (idx: number) => {
    if (idx === 0) {
      onNavigate('/before-after-school')
    } else if (idx === 1) {
      onNavigate('/our-commitment')
    } else if (idx === 2) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      onNavigate('/parent-portal')
    }
  }

  return (
    <div>
      {/* 1. Family Resources — Expanded Scale & Tactile Grain Cards (Reviews removed) */}
      <section id="resources" className="bg-white-texture scroll-mt-24">
        <div className="mx-auto max-w-[1360px] px-4 py-24 sm:px-8 sm:py-32">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-5xl leading-[1.1] text-[#101B42] sm:text-6xl">
              {t.resources.headlinePre}
              <span className="marker-pastel">{t.resources.headlineMark}</span>
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('/our-commitment')}
              className="font-heading inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[#3355D6] hover:text-[#101B42]"
            >
              Read Our Commitment
              <ArrowRight className="h-4 w-4" />
            </button>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.resources.cards.map((card, idx) => {
              const Icon = RESOURCE_ICONS[idx % RESOURCE_ICONS.length]
              const isYellow = idx % 2 === 0
              return (
                <Reveal key={card.title} delayMs={idx * 70}>
                  <div
                    className={`card-grain card-interactive group flex h-full flex-col justify-between rounded-[2rem] p-8 shadow-sm ${
                      isYellow ? 'bg-[#FFF3AF]' : 'bg-[#E4ECFF]'
                    }`}
                  >
                    <div>
                      <div className="inline-flex h-15 w-15 items-center justify-center rounded-2xl bg-white text-[#101B42] shadow-2xs">
                        <Icon className="h-7 w-7" />
                      </div>
                      <h3 className="font-heading mt-7 text-2xl font-extrabold text-[#101B42]">
                        {card.title}
                      </h3>
                      <p className="mt-3 text-lg font-medium leading-relaxed text-[#253461]">
                        {card.desc}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleResourceClick(idx)}
                      className="font-heading mt-8 inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[#101B42] transition-colors duration-150 hover:text-[#3355D6]"
                    >
                      {card.action}
                      <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                    </button>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>

        <SectionWave fromColor="#FFFFFF" toColor="#FFD026" variant="cloud" />
      </section>

      {/* 2. FAQ — Balanced Equal-Weight Split on Textured Sunshine Yellow + Drifting Cloud */}
      <section id="faq" className="bg-sun-texture relative scroll-mt-24 overflow-hidden">
        <svg
          viewBox="0 0 260 120"
          className="animate-cloud-left pointer-events-none absolute -left-12 top-12 hidden w-60 text-white/75 lg:block"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M46 112h168c24 0 42-16 42-37 0-19-14-34-34-36-7-22-28-37-53-37-20 0-38 10-48 25-6-3-14-5-22-5-24 0-43 18-45 41C25 65 8 81 8 96c0 9 16 16 38 16Z" />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 py-24 sm:px-8 sm:py-32">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Title + Direct Family Contact Card so both sides feel complete */}
            <Reveal className="flex flex-col justify-between lg:col-span-5">
              <div>
                <h2 className="font-display text-5xl leading-[1.06] text-[#101B42] sm:text-6xl">
                  {t.faq.headline}
                </h2>
                <p className="mt-5 text-xl font-medium text-[#101B42]/90">
                  Have a specific question about your school campus or schedule? Our team is happy to help.
                </p>
              </div>

              <div className="card-grain mt-8 rounded-[2rem] bg-white p-7 shadow-lg shadow-[#101B42]/8">
                <h3 className="font-heading text-lg font-extrabold text-[#101B42]">
                  Direct Family Support
                </h3>
                <div className="mt-4 space-y-3 text-base font-semibold text-[#253461]">
                  <p className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-[#3355D6]" />
                    {t.footer.address}
                  </p>
                  <p className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-[#3355D6]" />
                    {t.footer.phone}
                  </p>
                  <p className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-[#3355D6]" />
                    {t.footer.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenTour()}
                  className="btn-tactile font-heading mt-6 inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-[#101B42] px-6 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#3355D6]"
                >
                  {t.nav.tourCta}
                  <ArrowRight className="h-4 w-4 text-[#FFD026]" />
                </button>
              </div>
            </Reveal>

            {/* Right Column: Substantial Disclosure Stack */}
            <Reveal delayMs={90} className="lg:col-span-7">
              <div className="card-grain flex h-full flex-col justify-center rounded-[2.25rem] bg-white px-7 py-5 shadow-xl shadow-[#101B42]/10 sm:px-10 sm:py-7">
                {t.faq.items.map((item, idx) => {
                  const isOpen = openFaq === idx
                  return (
                    <div
                      key={item.q}
                      className="border-b border-[#E4ECFF] last:border-b-0"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between gap-4 py-6 text-left"
                        aria-expanded={isOpen}
                      >
                        <span className="font-heading text-lg font-extrabold text-[#101B42] sm:text-xl">
                          {item.q}
                        </span>
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-200 ${
                            isOpen
                              ? 'rotate-180 bg-[#FFD026] text-[#101B42]'
                              : 'bg-[#E4ECFF] text-[#101B42]'
                          }`}
                        >
                          <ChevronDown className="h-5 w-5" />
                        </span>
                      </button>

                      <div className={`accordion-content ${isOpen ? 'is-open' : ''}`}>
                        <div className="accordion-inner">
                          <p className="pb-6 text-lg font-medium leading-relaxed text-[#253461]">
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </Reveal>
          </div>
        </div>

        <SectionWave fromColor="#FFD026" toColor="#FFFFFF" variant="slope" />
      </section>

      {/* 3. Closing Banner */}
      <section className="bg-white-texture">
        <div className="mx-auto max-w-[1360px] px-4 py-24 sm:px-8 sm:py-32">
          <Reveal>
            <div className="card-grain relative overflow-hidden rounded-[2.5rem] bg-[#101B42] px-6 py-18 text-center text-white shadow-2xl sm:px-14 sm:py-22">
              <div
                className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-[#FFD026]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-20 -right-12 h-68 w-68 rounded-full bg-[#A6C0FF]"
                aria-hidden="true"
              />

              <div className="relative mx-auto max-w-3xl">
                <h2 className="font-display text-4xl leading-[1.06] text-white sm:text-6xl">
                  {t.ctaBanner.headline}
                </h2>
                <p className="mt-4 text-2xl font-semibold text-[#FFD026]">
                  {t.ctaBanner.subtitle}
                </p>

                <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenTour()}
                    className="btn-tactile font-heading group inline-flex h-15 items-center gap-2.5 rounded-full bg-[#FFD026] px-9 text-sm font-extrabold uppercase tracking-wider text-[#101B42] hover:bg-[#FFE047]"
                  >
                    {t.ctaBanner.primaryCta}
                    <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/parent-portal')}
                    className="btn-tactile font-heading inline-flex h-15 items-center gap-2 rounded-full bg-white px-9 text-sm font-extrabold uppercase tracking-wider text-[#101B42] hover:bg-[#E4ECFF]"
                  >
                    {t.ctaBanner.secondaryCta}
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <SectionWave fromColor="#FFFFFF" toColor="#0B1336" variant="arch" />
      </section>
    </div>
  )
}
