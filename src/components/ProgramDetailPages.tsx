import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  ChefHat,
  FlaskConical,
  HeartHandshake,
  Leaf,
  MessageCircle,
  Palette,
  Rocket,
  ShieldCheck,
  Smile,
  Users,
  Waves,
} from 'lucide-react'
import {
  type AppRoute,
  type Lang,
  type ProgramKey,
  SITE_CONTENT,
  type SummerThemeIcon,
} from '../data/content'
import { Reveal } from './Reveal'
import { SectionWave } from './SectionWave'

interface DetailPageProps {
  lang: Lang
  onNavigate: (route: AppRoute) => void
  onOpenTour: (program?: ProgramKey) => void
}

const EXPECT_ICONS = [
  ShieldCheck,
  CalendarClock,
  HeartHandshake,
  Users,
  Smile,
  MessageCircle,
]

const THEME_ICON_MAP: Record<SummerThemeIcon, typeof Rocket> = {
  rocket: Rocket,
  palette: Palette,
  flask: FlaskConical,
  leaf: Leaf,
  chef: ChefHat,
  waves: Waves,
}

/* ==========================================================================
   1. DEDICATED PAGE: BEFORE & AFTER SCHOOL CARE (/before-after-school)
   ========================================================================== */
export function BeforeAfterSchoolPage({ lang, onNavigate, onOpenTour }: DetailPageProps) {
  const t = SITE_CONTENT[lang]
  const page = t.pages.beforeAfter
  const schedule = t.rhythm.schedules.afterschool
  const isPt = lang === 'pt'

  return (
    <div className="animate-page-enter">
      {/* Page Hero — Pastel Periwinkle */}
      <section className="bg-pastel-texture relative overflow-hidden pt-28 sm:pt-34">
        <svg
          viewBox="0 0 260 120"
          className="animate-cloud-right pointer-events-none absolute -right-10 top-24 hidden w-64 text-white/75 md:block"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M44 114h172c22 0 40-16 40-36 0-18-13-32-31-35-8-24-30-41-57-41-21 0-39 11-49 27-6-3-14-5-22-5-25 0-45 19-46 43-22 3-39 16-39 31 0 10 13 16 32 16Z" />
        </svg>
        <div className="animate-page-content relative z-10 mx-auto max-w-[1360px] px-4 pb-12 sm:px-8 sm:pb-16">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="btn-tactile font-heading inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#101B42]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#3355D6]" />
            {isPt ? 'Voltar ao Início' : 'Back to Home'}
          </button>

          <Reveal className="mt-6 max-w-3xl">
            <h1 className="font-display text-4xl leading-[1.12] text-[#101B42] sm:text-6xl">
              {page.titlePre}
              <span className="marker-yellow">{page.titleMark}</span>
              {page.titlePost}
            </h1>
            <p className="mt-5 text-xl font-semibold leading-snug text-[#101B42] sm:text-2xl">
              {page.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('/parent-portal')}
                className="btn-tactile font-heading group inline-flex h-14 items-center gap-2.5 rounded-full bg-[#101B42] px-8 text-sm font-extrabold uppercase tracking-wider text-white hover:bg-[#3355D6]"
              >
                Register Your Child
                <ArrowRight className="h-4 w-4 text-[#FFD026] transition-transform duration-150 group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={() => onOpenTour('afterschool')}
                className="btn-tactile font-heading inline-flex h-14 items-center rounded-full bg-white px-7 text-sm font-extrabold uppercase tracking-wider text-[#101B42] hover:bg-[#FFD026]"
              >
                {t.nav.tourCta}
              </button>
            </div>
          </Reveal>
        </div>

        <SectionWave fromColor="#A6C0FF" toColor="#FFFFFF" variant="cloud" />
      </section>

      {/* Official Program Narrative + On-Campus Photography */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-8 sm:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
            <Reveal className="space-y-5 lg:col-span-6">
              {page.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={`leading-[1.55] text-[#101B42] ${
                    idx === 0 ? 'text-xl font-semibold sm:text-2xl' : 'text-lg font-medium text-[#253461]'
                  }`}
                >
                  {para}
                </p>
              ))}
            </Reveal>

            <Reveal delayMs={100} className="relative lg:col-span-6">
              <div
                className="pointer-events-none absolute -bottom-4 -right-4 h-full w-full rounded-[2rem] bg-[#FFD026]"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[2rem] bg-[#F3F6FF]">
                <img
                  src="/images/afterschool.jpg"
                  alt="Children enjoying supervised Before and After School Care"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>

        <SectionWave fromColor="#FFFFFF" toColor="#FFD026" variant="slope" />
      </section>

      {/* What Families Can Expect — 6 Official Pillars on Sunshine Yellow */}
      <section className="bg-[#FFD026]">
        <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-8 sm:py-28">
          <Reveal className="max-w-2xl">
            <h2 className="font-display text-4xl leading-[1.12] text-[#101B42] sm:text-5xl">
              {page.expectTitlePre}
              <span className="marker-white">{page.expectTitleMark}</span>
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {page.expectations.map((item, idx) => {
              const Icon = EXPECT_ICONS[idx % EXPECT_ICONS.length]
              return (
                <Reveal key={item.title} delayMs={idx * 65}>
                  <div className="card-interactive flex h-full flex-col rounded-[1.75rem] bg-white p-7 shadow-md shadow-[#101B42]/6">
                    <div
                      className={`inline-flex h-13 w-13 items-center justify-center rounded-2xl ${
                        idx % 2 === 0 ? 'bg-[#C2D4FF]' : 'bg-[#FFD026]'
                      } text-[#101B42]`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-heading mt-5 text-xl font-extrabold text-[#101B42]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-base font-medium leading-relaxed text-[#253461]">
                      {item.desc}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>

        <SectionWave fromColor="#FFD026" toColor="#FFFFFF" variant="cloud" />
      </section>

      {/* Sample Before & After School Routine */}
      <section className="bg-white">
        <div className="mx-auto max-w-[960px] px-4 py-20 sm:px-6 sm:py-28">
          <Reveal className="text-center">
            <h2 className="font-display text-4xl leading-[1.12] text-[#101B42] sm:text-5xl">
              {isPt ? (
                <>
                  Rotina <span className="marker-pastel">Organizada</span> no Campus
                </>
              ) : (
                <>
                  Structured <span className="marker-pastel">Daily Routine</span>
                </>
              )}
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {schedule.map((slot, idx) => (
              <Reveal key={slot.time} delayMs={idx * 70}>
                <div className="h-full rounded-3xl bg-[#F3F6FF] p-6">
                  <p className="font-heading text-xs font-extrabold uppercase tracking-wider text-[#3355D6]">
                    {slot.time}
                  </p>
                  <h3 className="font-heading mt-1.5 text-lg font-extrabold text-[#101B42]">
                    {slot.title}
                  </h3>
                  <p className="mt-1 text-base font-medium text-[#253461]">{slot.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 rounded-[2rem] bg-[#101B42] p-8 text-center text-white sm:p-12">
            <h3 className="font-display text-3xl leading-[1.1] sm:text-4xl">
              {t.ctaBanner.headline}
            </h3>
            <p className="mt-2 text-lg font-medium text-[#C2D4FF]">{t.ctaBanner.subtitle}</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('/parent-portal')}
                className="btn-tactile font-heading inline-flex h-13 items-center gap-2 rounded-full bg-[#FFD026] px-7 text-xs font-extrabold uppercase tracking-wider text-[#101B42]"
              >
                Register Your Child
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenTour('afterschool')}
                className="btn-tactile font-heading inline-flex h-13 items-center rounded-full bg-white px-7 text-xs font-extrabold uppercase tracking-wider text-[#101B42]"
              >
                {t.nav.tourCta}
              </button>
            </div>
          </Reveal>
        </div>

        <SectionWave fromColor="#FFFFFF" toColor="#0B1336" variant="arch" />
      </section>
    </div>
  )
}

/* ==========================================================================
   2. DEDICATED PAGE: SUMMER CAMPS (/summer-camp)
   ========================================================================== */
export function SummerCampPage({ lang, onNavigate, onOpenTour }: DetailPageProps) {
  const t = SITE_CONTENT[lang]
  const page = t.pages.summer
  const themes = t.programsSection.summer.themes
  const schedule = t.rhythm.schedules.summer
  const isPt = lang === 'pt'

  return (
    <div className="animate-page-enter">
      <section className="bg-sun-texture relative overflow-hidden pt-28 sm:pt-34">
        <svg
          viewBox="0 0 260 120"
          className="animate-cloud-right pointer-events-none absolute -right-10 top-24 hidden w-64 text-white/80 md:block"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M44 114h172c22 0 40-16 40-36 0-18-13-32-31-35-8-24-30-41-57-41-21 0-39 11-49 27-6-3-14-5-22-5-25 0-45 19-46 43-22 3-39 16-39 31 0 10 13 16 32 16Z" />
        </svg>
        <div className="animate-page-content relative z-10 mx-auto max-w-[1360px] px-4 pb-12 sm:px-8 sm:pb-16">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="btn-tactile font-heading inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#101B42]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#3355D6]" />
            {isPt ? 'Voltar ao Início' : 'Back to Home'}
          </button>

          <Reveal className="mt-6 max-w-3xl">
            <h1 className="font-display text-4xl leading-[1.12] text-[#101B42] sm:text-6xl">
              {page.titlePre}
              <span className="marker-white">{page.titleMark}</span>
            </h1>
            <p className="mt-5 text-xl font-semibold text-[#101B42] sm:text-2xl">
              {page.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('/parent-portal')}
                className="btn-tactile font-heading group inline-flex h-14 items-center gap-2.5 rounded-full bg-[#101B42] px-8 text-sm font-extrabold uppercase tracking-wider text-white hover:bg-[#3355D6]"
              >
                Register Your Child
                <ArrowRight className="h-4 w-4 text-[#FFD026] transition-transform duration-150 group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={() => onOpenTour('summer')}
                className="btn-tactile font-heading inline-flex h-14 items-center rounded-full bg-white px-7 text-sm font-extrabold uppercase tracking-wider text-[#101B42]"
              >
                {t.nav.tourCta}
              </button>
            </div>
          </Reveal>
        </div>

        <SectionWave fromColor="#FFD026" toColor="#FFFFFF" variant="cloud" />
      </section>

      {/* Official Summer Camp Story */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-8 sm:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
            <Reveal className="relative lg:col-span-6">
              <div
                className="pointer-events-none absolute -bottom-4 -left-4 h-full w-full rounded-[2rem] bg-[#A6C0FF]"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[2rem] bg-[#F3F6FF]">
                <img
                  src="/images/summer-camp.jpg"
                  alt="Children enjoying supervised outdoor Summer Camp activities"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delayMs={100} className="space-y-5 lg:col-span-6">
              {page.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={`leading-[1.55] text-[#101B42] ${
                    idx === 0 ? 'text-xl font-semibold sm:text-2xl' : 'text-lg font-medium text-[#253461]'
                  }`}
                >
                  {para}
                </p>
              ))}

              <div className="flex flex-wrap gap-2 pt-3">
                {themes.map((theme) => {
                  const Icon = THEME_ICON_MAP[theme.icon]
                  return (
                    <span
                      key={theme.label}
                      className="font-heading inline-flex items-center gap-1.5 rounded-full bg-[#E4ECFF] px-4 py-2 text-xs font-bold text-[#101B42]"
                    >
                      <Icon className="h-3.5 w-3.5 text-[#3355D6]" />
                      {theme.label}
                    </span>
                  )
                })}
              </div>
            </Reveal>
          </div>
        </div>

        <SectionWave fromColor="#FFFFFF" toColor="#C2D4FF" variant="slope" />
      </section>

      {/* Summer Camp Pillars & Routine */}
      <section className="bg-[#C2D4FF]">
        <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-8 sm:py-28">
          <div className="grid gap-6 md:grid-cols-3">
            {page.pillars.map((pillar, idx) => (
              <Reveal key={pillar.title} delayMs={idx * 75}>
                <div className="card-interactive h-full rounded-[1.75rem] bg-white p-7">
                  <div
                    className={`font-display flex h-11 w-11 items-center justify-center rounded-2xl text-base text-[#101B42] ${
                      idx % 2 === 0 ? 'bg-[#FFD026]' : 'bg-[#A6C0FF]'
                    }`}
                  >
                    0{idx + 1}
                  </div>
                  <h3 className="font-heading mt-5 text-xl font-extrabold text-[#101B42]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-base font-medium leading-relaxed text-[#253461]">
                    {pillar.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 rounded-[2rem] bg-white p-8 sm:p-10">
            <h2 className="font-display text-3xl leading-[1.12] text-[#101B42] sm:text-4xl">
              {isPt ? 'Dia Típico no Summer Camp' : 'Typical Summer Camp Day'}
            </h2>
            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              {schedule.map((slot) => (
                <div key={slot.time} className="rounded-2xl bg-[#F3F6FF] p-5">
                  <p className="font-heading text-xs font-extrabold uppercase tracking-wider text-[#3355D6]">
                    {slot.time}
                  </p>
                  <h3 className="font-heading mt-1 text-base font-extrabold text-[#101B42]">
                    {slot.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#253461]">{slot.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <SectionWave fromColor="#C2D4FF" toColor="#0B1336" variant="arch" />
      </section>
    </div>
  )
}

/* ==========================================================================
   3. DEDICATED PAGE: PRE-SCHOOL CARE (/pre-school)
   ========================================================================== */
export function PreSchoolPage({ lang, onNavigate, onOpenTour }: DetailPageProps) {
  const t = SITE_CONTENT[lang]
  const page = t.pages.preschool
  const schedule = t.rhythm.schedules.preschool
  const isPt = lang === 'pt'

  return (
    <div className="animate-page-enter">
      <section className="bg-sun-texture relative overflow-hidden pt-28 sm:pt-34">
        <svg
          viewBox="0 0 260 120"
          className="animate-cloud-right pointer-events-none absolute -right-10 top-24 hidden w-64 text-white/80 md:block"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M44 114h172c22 0 40-16 40-36 0-18-13-32-31-35-8-24-30-41-57-41-21 0-39 11-49 27-6-3-14-5-22-5-25 0-45 19-46 43-22 3-39 16-39 31 0 10 13 16 32 16Z" />
        </svg>
        <div className="animate-page-content relative z-10 mx-auto max-w-[1360px] px-4 pb-12 sm:px-8 sm:pb-16">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="btn-tactile font-heading inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#101B42]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#3355D6]" />
            {isPt ? 'Voltar ao Início' : 'Back to Home'}
          </button>

          <Reveal className="mt-6 max-w-3xl">
            <h1 className="font-display text-4xl leading-[1.12] text-[#101B42] sm:text-6xl">
              {page.titlePre}
              <span className="marker-white">{page.titleMark}</span>
            </h1>
            <p className="mt-5 text-xl font-semibold text-[#101B42] sm:text-2xl">
              {page.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() => onOpenTour('preschool')}
                className="btn-tactile font-heading group inline-flex h-14 items-center gap-2.5 rounded-full bg-[#101B42] px-8 text-sm font-extrabold uppercase tracking-wider text-white hover:bg-[#3355D6]"
              >
                {t.nav.tourCta}
                <ArrowRight className="h-4 w-4 text-[#FFD026] transition-transform duration-150 group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/parent-portal')}
                className="btn-tactile font-heading inline-flex h-14 items-center rounded-full bg-white px-7 text-sm font-extrabold uppercase tracking-wider text-[#101B42]"
              >
                Register Your Child
              </button>
            </div>
          </Reveal>
        </div>

        <SectionWave fromColor="#FFD026" toColor="#FFFFFF" variant="cloud" />
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-8 sm:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
            <Reveal className="space-y-5 lg:col-span-6">
              {page.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={`leading-[1.55] text-[#101B42] ${
                    idx === 0 ? 'text-xl font-semibold sm:text-2xl' : 'text-lg font-medium text-[#253461]'
                  }`}
                >
                  {para}
                </p>
              ))}
            </Reveal>

            <Reveal delayMs={100} className="relative lg:col-span-6">
              <div
                className="pointer-events-none absolute -bottom-4 -right-4 h-full w-full rounded-[2rem] bg-[#C2D4FF]"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[2rem] bg-[#F3F6FF]">
                <img
                  src="/images/preschool.jpg"
                  alt="Preschoolers learning with wooden Montessori blocks"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>

        <SectionWave fromColor="#FFFFFF" toColor="#C2D4FF" variant="slope" />
      </section>

      <section className="bg-[#C2D4FF]">
        <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-8 sm:py-28">
          <div className="grid gap-6 md:grid-cols-3">
            {page.pillars.map((pillar, idx) => (
              <Reveal key={pillar.title} delayMs={idx * 75}>
                <div className="card-interactive h-full rounded-[1.75rem] bg-white p-7">
                  <div
                    className={`font-display flex h-11 w-11 items-center justify-center rounded-2xl text-base text-[#101B42] ${
                      idx % 2 === 0 ? 'bg-[#FFD026]' : 'bg-[#A6C0FF]'
                    }`}
                  >
                    0{idx + 1}
                  </div>
                  <h3 className="font-heading mt-5 text-xl font-extrabold text-[#101B42]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-base font-medium leading-relaxed text-[#253461]">
                    {pillar.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 rounded-[2rem] bg-white p-8 sm:p-10">
            <h2 className="font-display text-3xl leading-[1.12] text-[#101B42] sm:text-4xl">
              {isPt ? 'Rotina Diária no Pre-School' : 'Pre-School Daily Rhythm'}
            </h2>
            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              {schedule.map((slot) => (
                <div key={slot.time} className="rounded-2xl bg-[#F3F6FF] p-5">
                  <p className="font-heading text-xs font-extrabold uppercase tracking-wider text-[#3355D6]">
                    {slot.time}
                  </p>
                  <h3 className="font-heading mt-1 text-base font-extrabold text-[#101B42]">
                    {slot.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#253461]">{slot.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <SectionWave fromColor="#C2D4FF" toColor="#0B1336" variant="arch" />
      </section>
    </div>
  )
}

/* ==========================================================================
   4. DEDICATED PAGE: OUR COMMITMENT (/our-commitment)
   ========================================================================== */
export function OurCommitmentPage({ lang, onNavigate, onOpenTour }: DetailPageProps) {
  const t = SITE_CONTENT[lang]
  const page = t.pages.commitment
  const isPt = lang === 'pt'

  return (
    <div className="animate-page-enter">
      <section className="bg-pastel-soft-texture relative overflow-hidden pt-28 sm:pt-34">
        <svg
          viewBox="0 0 260 120"
          className="animate-cloud-right pointer-events-none absolute -right-10 top-24 hidden w-64 text-white/80 md:block"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M44 114h172c22 0 40-16 40-36 0-18-13-32-31-35-8-24-30-41-57-41-21 0-39 11-49 27-6-3-14-5-22-5-25 0-45 19-46 43-22 3-39 16-39 31 0 10 13 16 32 16Z" />
        </svg>
        <div className="animate-page-content relative z-10 mx-auto max-w-[1360px] px-4 pb-12 sm:px-8 sm:pb-16">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="btn-tactile font-heading inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#101B42]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#3355D6]" />
            {isPt ? 'Voltar ao Início' : 'Back to Home'}
          </button>

          <Reveal className="mt-6 max-w-3xl">
            <h1 className="font-display text-4xl leading-[1.12] text-[#101B42] sm:text-6xl">
              {page.titlePre}
              <span className="marker-yellow">{page.titleMark}</span>
            </h1>
            <p className="mt-5 text-xl font-semibold text-[#101B42] sm:text-2xl">
              {page.subtitle}
            </p>
          </Reveal>
        </div>

        <SectionWave fromColor="#C2D4FF" toColor="#FFFFFF" variant="cloud" />
      </section>

      {/* Official Commitment Statement */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-8 sm:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
            <Reveal className="space-y-6 lg:col-span-6">
              {page.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={`leading-[1.55] text-[#101B42] ${
                    idx === 0 ? 'text-2xl font-semibold' : 'text-lg font-medium text-[#253461]'
                  }`}
                >
                  {para}
                </p>
              ))}

              <blockquote className="rounded-3xl bg-[#FFD026] p-7 font-display text-2xl leading-[1.15] text-[#101B42] sm:text-3xl">
                “{page.highlightQuote}”
              </blockquote>
            </Reveal>

            <Reveal delayMs={100} className="relative lg:col-span-6">
              <div
                className="pointer-events-none absolute -bottom-4 -left-4 h-full w-full rounded-[2rem] bg-[#FFD026]"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[2rem] bg-[#F3F6FF]">
                <img
                  src="/images/hero-kids.jpg"
                  alt="Caring Bright Minds educator supporting children"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>

        <SectionWave fromColor="#FFFFFF" toColor="#FFD026" variant="slope" />
      </section>

      {/* Core Values Grid */}
      <section className="bg-[#FFD026]">
        <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-8 sm:py-28">
          <div className="grid gap-6 sm:grid-cols-2">
            {page.values.map((val, idx) => (
              <Reveal key={val.title} delayMs={idx * 70}>
                <div className="card-interactive h-full rounded-[1.75rem] bg-white p-8">
                  <div
                    className={`font-display flex h-11 w-11 items-center justify-center rounded-2xl text-base text-[#101B42] ${
                      idx % 2 === 0 ? 'bg-[#C2D4FF]' : 'bg-[#FFD026]'
                    }`}
                  >
                    0{idx + 1}
                  </div>
                  <h3 className="font-heading mt-5 text-xl font-extrabold text-[#101B42]">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-base font-medium leading-relaxed text-[#253461]">
                    {val.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenTour()}
              className="btn-tactile font-heading inline-flex h-14 items-center gap-2.5 rounded-full bg-[#101B42] px-8 text-sm font-extrabold uppercase tracking-wider text-white hover:bg-[#3355D6]"
            >
              {t.nav.tourCta}
              <ArrowRight className="h-4 w-4 text-[#FFD026]" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/before-after-school')}
              className="btn-tactile font-heading inline-flex h-14 items-center rounded-full bg-white px-7 text-sm font-extrabold uppercase tracking-wider text-[#101B42]"
            >
              {t.nav.afterschool}
            </button>
          </Reveal>
        </div>

        <SectionWave fromColor="#FFD026" toColor="#0B1336" variant="arch" />
      </section>
    </div>
  )
}
