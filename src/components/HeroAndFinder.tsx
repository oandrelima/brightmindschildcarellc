import { useState } from 'react'
import { ArrowRight, CheckCircle2, LogIn, Search, X } from 'lucide-react'
import {
  type AppRoute,
  type Lang,
  type ProgramKey,
  SITE_CONTENT,
} from '../data/content'
import { Reveal } from './Reveal'
import { SectionWave } from './SectionWave'

interface HeroAndFinderProps {
  lang: Lang
  onOpenTour: (program?: ProgramKey, note?: string) => void
  onNavigate: (route: AppRoute) => void
}

export function HeroAndFinder({ lang, onOpenTour, onNavigate }: HeroAndFinderProps) {
  const t = SITE_CONTENT[lang]

  const [finderOpen, setFinderOpen] = useState(false)
  const [selectedProgram, setSelectedProgram] = useState<ProgramKey>('afterschool')
  const [selectedSchedule, setSelectedSchedule] = useState<string>('before_after')

  const scheduleOptions = t.finder.schedules[selectedProgram]
  const activeSchedule = scheduleOptions.some((s) => s.value === selectedSchedule)
    ? selectedSchedule
    : scheduleOptions[0].value
  const currentResult = t.finder.results[selectedProgram][activeSchedule]

  return (
    <section className="bg-sun-texture relative overflow-x-clip pt-28 sm:pt-34">
      {/* Continuous Traversing Sky Clouds (Background Layer) */}
      <svg
        viewBox="0 0 220 96"
        className="animate-cloud-pass pointer-events-none absolute left-0 top-16 w-44 text-white/55 sm:w-56"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M36 90h144c20 0 36-13 36-30 0-15-12-28-28-30-6-18-24-30-45-30-17 0-32 8-41 21-5-2-12-4-19-4-20 0-37 15-38 34-16 2-30 15-30 27 0 7 13 12 21 12Z" />
      </svg>

      <svg
        viewBox="0 0 220 96"
        className="animate-cloud-pass-delayed pointer-events-none absolute left-0 top-64 w-36 text-[#A6C0FF]/65 sm:w-48"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M36 90h144c20 0 36-13 36-30 0-15-12-28-28-30-6-18-24-30-45-30-17 0-32 8-41 21-5-2-12-4-19-4-20 0-37 15-38 34-16 2-30 15-30 27 0 7 13 12 21 12Z" />
      </svg>

      {/* Foreground Drifting & Bobbing Sculptural Clouds */}
      <svg
        viewBox="0 0 260 120"
        className="animate-cloud-left pointer-events-none absolute -left-8 top-28 hidden w-60 text-white drop-shadow-xs md:block lg:w-76"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M46 112h168c24 0 42-16 42-37 0-19-14-34-34-36-7-22-28-37-53-37-20 0-38 10-48 25-6-3-14-5-22-5-24 0-43 18-45 41C25 65 8 81 8 96c0 9 16 16 38 16Z" />
      </svg>

      <svg
        viewBox="0 0 260 120"
        className="animate-cloud-right pointer-events-none absolute -right-8 top-34 hidden w-56 text-[#A6C0FF] drop-shadow-xs md:block lg:w-72"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M44 114h172c22 0 40-16 40-36 0-18-13-32-31-35-8-24-30-41-57-41-21 0-39 11-49 27-6-3-14-5-22-5-25 0-45 19-46 43-22 3-39 16-39 31 0 10 13 16 32 16Z" />
      </svg>

      <svg
        viewBox="0 0 240 110"
        className="animate-cloud-right pointer-events-none absolute left-[4%] bottom-28 hidden w-44 text-[#C2D4FF]/90 lg:block"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M40 104h156c20 0 36-14 36-32 0-16-12-29-29-31-7-20-27-34-50-34-19 0-35 9-44 23-6-3-13-4-20-4-22 0-40 16-42 37-19 2-35 15-35 28 0 8 12 13 28 13Z" />
      </svg>

      {/* Rotating Geometric Sun */}
      <svg
        viewBox="0 0 120 120"
        className="animate-sun-slow pointer-events-none absolute right-[13%] top-22 hidden h-20 w-20 text-white/95 lg:block"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="60" cy="60" r="24" fill="currentColor" />
        <path
          d="M60 8V22M60 98V112M8 60H22M98 60H112M23 23L33 33M87 87L97 97M97 23L87 33M33 87L23 97"
          stroke="currentColor"
          strokeWidth="8"
          strokeLinecap="round"
        />
      </svg>

      <div className="animate-page-content relative z-10 mx-auto max-w-[1360px] px-4 pb-12 sm:px-8 sm:pb-16">
        <Reveal>
          <div className="mx-auto max-w-5xl text-center">
            <h1
              className="font-hero-ultra uppercase text-[#101B42]"
              style={{ fontSize: 'clamp(3.1rem, 7.8vw, 6.6rem)' }}
            >
              <span className="block leading-[0.95]">A WORLD WHERE</span>
              <span className="mt-3 block leading-[1.08]">
                <span className="hero-highlight-box">BRIGHT MINDS</span> GROW.
              </span>
            </h1>

            {/* Tactile Pill CTAs */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('/parent-portal')}
                className="btn-tactile font-heading group inline-flex h-15 items-center gap-2.5 rounded-full bg-[#101B42] px-9 text-sm font-extrabold uppercase tracking-wider text-white shadow-xl shadow-[#101B42]/20 hover:bg-[#3355D6]"
              >
                Register Your Child
                <ArrowRight className="h-4 w-4 text-[#FFD026] transition-transform duration-150 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/parent-portal')}
                className="btn-tactile font-heading inline-flex h-15 items-center gap-2 rounded-full bg-white px-8 text-sm font-extrabold uppercase tracking-wider text-[#101B42] shadow-md hover:bg-[#E4ECFF]"
              >
                <LogIn className="h-4 w-4 text-[#3355D6]" />
                Parent Login
              </button>

              <button
                type="button"
                onClick={() => setFinderOpen((prev) => !prev)}
                aria-expanded={finderOpen}
                className="btn-tactile font-heading inline-flex h-15 items-center gap-2 rounded-full bg-[#A6C0FF] px-7 text-sm font-extrabold uppercase tracking-wider text-[#101B42] shadow-sm hover:bg-[#8FAFFF]"
              >
                <Search className="h-4 w-4" />
                Schedules & Tuition
              </button>
            </div>
          </div>
        </Reveal>

        {/* Smooth Animated On-Demand Schedules & Tuition Drawer */}
        <div
          id="finder"
          className={`accordion-content mx-auto max-w-4xl ${finderOpen ? 'is-open mt-8' : ''}`}
        >
          <div className="accordion-inner">
            <div className="card-grain rounded-3xl bg-white p-6 shadow-2xl shadow-[#101B42]/16 sm:p-8">
              <div className="mb-4 flex items-center justify-between">
                <p className="font-heading text-xs font-extrabold uppercase tracking-wider text-[#3355D6]">
                  {t.finder.title}
                </p>
                <button
                  type="button"
                  onClick={() => setFinderOpen(false)}
                  className="rounded-full p-1.5 text-[#101B42] transition-colors duration-150 hover:bg-[#E4ECFF]"
                  aria-label="Close schedules and tuition finder"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                <select
                  value={selectedProgram}
                  onChange={(e) => {
                    const next = e.target.value as ProgramKey
                    setSelectedProgram(next)
                    setSelectedSchedule(t.finder.schedules[next][0].value)
                  }}
                  className="w-full rounded-2xl bg-[#F3F6FF] px-4 py-3.5 text-base font-bold text-[#101B42] outline-none ring-1 ring-[#C2D4FF] focus:ring-2 focus:ring-[#101B42]"
                >
                  {t.finder.programs.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>

                <select
                  value={activeSchedule}
                  onChange={(e) => setSelectedSchedule(e.target.value)}
                  className="w-full rounded-2xl bg-[#F3F6FF] px-4 py-3.5 text-base font-bold text-[#101B42] outline-none ring-1 ring-[#C2D4FF] focus:ring-2 focus:ring-[#101B42]"
                >
                  {scheduleOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {currentResult && (
                <div className="mt-4 flex flex-col justify-between gap-4 rounded-2xl bg-[#E4ECFF] p-5 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-heading text-xs font-extrabold text-[#3355D6]">
                      {currentResult.ages} • {currentResult.hours}
                    </p>
                    <h3 className="font-display mt-0.5 text-2xl text-[#101B42]">
                      {currentResult.title}
                    </h3>
                    <ul className="mt-1.5 space-y-1">
                      {currentResult.included.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-1.5 text-sm font-semibold text-[#101B42]"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#3355D6]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                    <p className="font-display text-2xl text-[#101B42]">{currentResult.tuition}</p>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenTour(
                          currentResult.programKey,
                          `${currentResult.title} (${currentResult.hours})`
                        )
                      }
                      className="btn-tactile font-heading inline-flex items-center gap-1.5 rounded-full bg-[#101B42] px-6 py-2.5 text-xs font-extrabold text-white hover:bg-[#3355D6]"
                    >
                      {t.finder.reserveBtn}
                      <ArrowRight className="h-3.5 w-3.5 text-[#FFD026]" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Wide Luminous Panorama Stage */}
        <Reveal delayMs={100} className="relative mx-auto mt-10 max-w-6xl sm:mt-12">
          <div
            className="pointer-events-none absolute -left-6 bottom-12 top-10 hidden w-24 rounded-full bg-[#A6C0FF] sm:block"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-6 bottom-16 top-6 hidden w-24 rounded-full bg-white sm:block"
            aria-hidden="true"
          />

          <div className="relative overflow-hidden rounded-[2.25rem] bg-white p-2.5 shadow-2xl shadow-[#101B42]/18">
            <img
              src="/images/hero-kids.jpg"
              alt="Happy children learning and playing together in a sunlit Bright Minds Childcare classroom"
              className="aspect-[16/10] w-full rounded-[1.75rem] object-cover object-[50%_22%] sm:aspect-[21/10]"
            />
          </div>

          {/* Direct Links to Dedicated Program Pages */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/before-after-school')}
              className="btn-tactile font-heading rounded-full bg-white px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#101B42] shadow-xs hover:bg-[#101B42] hover:text-white"
            >
              {t.nav.afterschool}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/pre-school')}
              className="btn-tactile font-heading rounded-full bg-[#A6C0FF] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#101B42] shadow-xs hover:bg-[#101B42] hover:text-white"
            >
              {t.nav.preschool}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/summer-camp')}
              className="btn-tactile font-heading rounded-full bg-white px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#101B42] shadow-xs hover:bg-[#101B42] hover:text-white"
            >
              {t.nav.summer}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/our-commitment')}
              className="btn-tactile font-heading rounded-full bg-[#A6C0FF] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#101B42] shadow-xs hover:bg-[#101B42] hover:text-white"
            >
              {t.nav.commitment}
            </button>
          </div>
        </Reveal>
      </div>

      <SectionWave fromColor="#FFD026" toColor="#FFFFFF" variant="cloud" />
    </section>
  )
}
