import {
  ArrowRight,
  Check,
  ChefHat,
  FlaskConical,
  HeartHandshake,
  Leaf,
  MessageCircle,
  Palette,
  Rocket,
  ShieldCheck,
  Users,
  Waves,
} from 'lucide-react'
import {
  type AppRoute,
  type Lang,
  SITE_CONTENT,
  type SummerThemeIcon,
} from '../data/content'
import { Reveal } from './Reveal'
import { SectionWave } from './SectionWave'

interface ProgramSectionsProps {
  lang: Lang
  onNavigate: (route: AppRoute) => void
}

const THEME_ICON_MAP: Record<SummerThemeIcon, typeof Rocket> = {
  rocket: Rocket,
  palette: Palette,
  flask: FlaskConical,
  leaf: Leaf,
  chef: ChefHat,
  waves: Waves,
}

const COMMITMENT_ICONS = [ShieldCheck, Users, HeartHandshake, MessageCircle]

export function ProgramSections({ lang, onNavigate }: ProgramSectionsProps) {
  const { preschool, afterschool, summer } = SITE_CONTENT[lang].programsSection
  const commitment = SITE_CONTENT[lang].commitmentPreview
  const commitmentValues = SITE_CONTENT[lang].pages.commitment.values

  return (
    <div>
      {/* 1. BEFORE & AFTER SCHOOL CARE — Tactile White Stage */}
      <section id="afterschool" className="bg-white-texture scroll-mt-24 py-24 sm:py-32">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="relative lg:col-span-6">
              <div
                className="pointer-events-none absolute -bottom-5 -left-5 h-full w-full rounded-[2.5rem] bg-[#FFD026]"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[2.5rem] bg-white p-2.5 shadow-xl shadow-[#101B42]/10">
                <img
                  src="/images/afterschool.jpg"
                  alt="Supervised Before and After School Care on school campus"
                  className="aspect-[4/3.2] w-full rounded-[2rem] object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
            </Reveal>

            <Reveal delayMs={90} className="lg:col-span-6">
              <h2 className="font-display text-5xl leading-[1.1] text-[#101B42] sm:text-6xl">
                {afterschool.headlinePre}
                <span className="marker-yellow">{afterschool.headlineMark}</span>
                {afterschool.headlinePost}
              </h2>

              <p className="mt-6 text-xl font-medium leading-[1.5] text-[#253461] sm:text-2xl">
                {afterschool.description}
              </p>

              {/* Substantial Tactile Highlight Rows */}
              <div className="mt-8 space-y-3">
                {afterschool.highlights.map((item) => (
                  <div
                    key={item}
                    className="card-grain flex items-center gap-4 rounded-2xl bg-[#F3F6FF] px-5 py-4 text-lg font-bold text-[#101B42]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFD026] text-[#101B42]">
                      <Check className="h-4 w-4 stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('/before-after-school')}
                  className="btn-tactile font-heading group inline-flex h-15 items-center gap-2.5 rounded-full bg-[#101B42] px-8 text-sm font-extrabold uppercase tracking-wider text-white hover:bg-[#3355D6]"
                >
                  {afterschool.cta}
                  <ArrowRight className="h-4 w-4 text-[#FFD026] transition-transform duration-150 group-hover:translate-x-1" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/parent-portal')}
                  className="btn-tactile font-heading inline-flex h-15 items-center rounded-full bg-[#E4ECFF] px-7 text-sm font-extrabold uppercase tracking-wider text-[#101B42] hover:bg-[#C2D4FF]"
                >
                  Register Child
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <SectionWave fromColor="#FFFFFF" toColor="#A6C0FF" variant="slope" />

      {/* 2. PRE-SCHOOL CARE — Textured Pastel Periwinkle Chapter with Drifting Cloud */}
      <section id="preschool" className="bg-pastel-texture relative scroll-mt-24 overflow-hidden py-24 sm:py-32">
        <svg
          viewBox="0 0 260 120"
          className="animate-cloud-left pointer-events-none absolute -left-10 top-12 hidden w-60 text-white/65 lg:block"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M46 112h168c24 0 42-16 42-37 0-19-14-34-34-36-7-22-28-37-53-37-20 0-38 10-48 25-6-3-14-5-22-5-24 0-43 18-45 41C25 65 8 81 8 96c0 9 16 16 38 16Z" />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="order-2 lg:order-1 lg:col-span-6">
              <h2 className="font-display text-5xl leading-[1.1] text-[#101B42] sm:text-6xl">
                {preschool.headlinePre}
                <span className="marker-yellow">{preschool.headlineMark}</span>
              </h2>

              <p className="mt-6 text-xl font-medium leading-[1.5] text-[#101B42]/90 sm:text-2xl">
                {preschool.description}
              </p>

              <div className="mt-8 space-y-3">
                {preschool.highlights.map((item) => (
                  <div
                    key={item}
                    className="card-grain flex items-center gap-4 rounded-2xl bg-white/90 px-5 py-4 text-lg font-bold text-[#101B42]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFD026] text-[#101B42]">
                      <Check className="h-4 w-4 stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('/pre-school')}
                  className="btn-tactile font-heading group inline-flex h-15 items-center gap-2.5 rounded-full bg-[#101B42] px-8 text-sm font-extrabold uppercase tracking-wider text-white hover:bg-[#0B1336]"
                >
                  {preschool.cta}
                  <ArrowRight className="h-4 w-4 text-[#FFD026] transition-transform duration-150 group-hover:translate-x-1" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/parent-portal')}
                  className="btn-tactile font-heading inline-flex h-15 items-center rounded-full bg-white px-7 text-sm font-extrabold uppercase tracking-wider text-[#101B42] hover:bg-[#FFD026]"
                >
                  Register Child
                </button>
              </div>
            </Reveal>

            <Reveal delayMs={90} className="relative order-1 lg:order-2 lg:col-span-6">
              <div
                className="pointer-events-none absolute -bottom-5 -right-5 h-full w-full rounded-[2.5rem] bg-white"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[2.5rem] bg-white p-2.5 shadow-xl shadow-[#101B42]/12">
                <img
                  src="/images/preschool.jpg"
                  alt="Little Sparks Pre-School children learning with Montessori blocks"
                  className="aspect-[4/3.2] w-full rounded-[2rem] object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <SectionWave fromColor="#A6C0FF" toColor="#FFD026" variant="cloud" />

      {/* 3. SUMMER CAMPS — Textured Sunshine Yellow Chapter with Drifting Clouds */}
      <section id="summer" className="bg-sun-texture relative scroll-mt-24 overflow-hidden py-24 sm:py-32">
        <svg
          viewBox="0 0 260 120"
          className="animate-cloud-right pointer-events-none absolute -right-10 top-10 hidden w-64 text-white/75 lg:block"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M44 114h172c22 0 40-16 40-36 0-18-13-32-31-35-8-24-30-41-57-41-21 0-39 11-49 27-6-3-14-5-22-5-25 0-45 19-46 43-22 3-39 16-39 31 0 10 13 16 32 16Z" />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="relative lg:col-span-6">
              <div
                className="pointer-events-none absolute -bottom-5 -left-5 h-full w-full rounded-[2.5rem] bg-[#A6C0FF]"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[2.5rem] bg-white p-2.5 shadow-xl shadow-[#101B42]/12">
                <img
                  src="/images/summer-camp.jpg"
                  alt="Bright Minds Summer Camp children enjoying supervised outdoor activities"
                  className="aspect-[4/3.2] w-full rounded-[2rem] object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
            </Reveal>

            <Reveal delayMs={90} className="lg:col-span-6">
              <h2 className="font-display text-5xl leading-[1.1] text-[#101B42] sm:text-6xl">
                {summer.headlinePre}
                <span className="marker-white">{summer.headlineMark}</span>
                {summer.headlinePost}
              </h2>

              <p className="mt-6 text-xl font-medium leading-[1.5] text-[#101B42]/90 sm:text-2xl">
                {summer.description}
              </p>

              {/* Substantial Vector Activity Chips */}
              <div className="mt-7 flex flex-wrap gap-2.5">
                {summer.themes.map((theme) => {
                  const Icon = THEME_ICON_MAP[theme.icon]
                  return (
                    <span
                      key={theme.label}
                      className="font-heading inline-flex items-center gap-2 rounded-full bg-white px-4.5 py-2 text-xs font-extrabold text-[#101B42] shadow-2xs sm:text-sm"
                    >
                      <Icon className="h-4 w-4 text-[#3355D6]" />
                      {theme.label}
                    </span>
                  )
                })}
              </div>

              <div className="mt-7 space-y-3">
                {summer.highlights.map((item) => (
                  <div
                    key={item}
                    className="card-grain flex items-center gap-4 rounded-2xl bg-white/85 px-5 py-4 text-lg font-bold text-[#101B42]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#101B42] text-[#FFD026]">
                      <Check className="h-4 w-4 stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('/summer-camp')}
                  className="btn-tactile font-heading group inline-flex h-15 items-center gap-2.5 rounded-full bg-[#101B42] px-8 text-sm font-extrabold uppercase tracking-wider text-white hover:bg-[#3355D6]"
                >
                  {summer.cta}
                  <ArrowRight className="h-4 w-4 text-[#FFD026] transition-transform duration-150 group-hover:translate-x-1" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/parent-portal')}
                  className="btn-tactile font-heading inline-flex h-15 items-center rounded-full bg-white px-7 text-sm font-extrabold uppercase tracking-wider text-[#101B42] hover:bg-[#E4ECFF]"
                >
                  Register Child
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <SectionWave fromColor="#FFD026" toColor="#FFFFFF" variant="arch" />

      {/* 4. OUR COMMITMENT — Rich Full-Scale Editorial Showcase */}
      <section className="bg-white-texture pt-20 sm:pt-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <Reveal>
            <div className="card-grain rounded-[2.5rem] bg-[#E4ECFF] p-8 sm:p-12 lg:p-16">
              <div className="grid items-center gap-12 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <h2 className="font-display text-5xl leading-[1.1] text-[#101B42] sm:text-6xl">
                    {commitment.headlinePre}
                    <span className="marker-yellow">{commitment.headlineMark}</span>
                  </h2>
                  <p className="mt-6 text-2xl font-semibold leading-snug text-[#101B42]">
                    {commitment.lead}
                  </p>
                  <p className="mt-4 text-xl font-medium leading-relaxed text-[#253461]">
                    {commitment.body}
                  </p>

                  <blockquote className="mt-7 rounded-2xl bg-[#FFD026] p-6 font-display text-2xl leading-[1.18] text-[#101B42]">
                    “{commitment.closing}”
                  </blockquote>

                  <button
                    type="button"
                    onClick={() => onNavigate('/our-commitment')}
                    className="btn-tactile font-heading group mt-8 inline-flex h-14 items-center gap-2.5 rounded-full bg-[#101B42] px-8 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#3355D6]"
                  >
                    {commitment.cta}
                    <ArrowRight className="h-4 w-4 text-[#FFD026] transition-transform duration-150 group-hover:translate-x-1" />
                  </button>
                </div>

                {/* Right 2x2 Commitment Pillars — fills the stage purposefully */}
                <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
                  {commitmentValues.map((val, idx) => {
                    const Icon = COMMITMENT_ICONS[idx % COMMITMENT_ICONS.length]
                    return (
                      <div
                        key={val.title}
                        className="card-interactive flex flex-col justify-between rounded-3xl bg-white p-7 shadow-md shadow-[#101B42]/6"
                      >
                        <div
                          className={`inline-flex h-13 w-13 items-center justify-center rounded-2xl ${
                            idx % 2 === 0 ? 'bg-[#FFD026]' : 'bg-[#A6C0FF]'
                          } text-[#101B42]`}
                        >
                          <Icon className="h-6 w-6" />
                        </div>
                        <div className="mt-6">
                          <h3 className="font-heading text-lg font-extrabold text-[#101B42]">
                            {val.title}
                          </h3>
                          <p className="mt-2 text-base font-medium leading-relaxed text-[#253461]">
                            {val.desc}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
