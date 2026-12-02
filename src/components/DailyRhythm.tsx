import { Activity, HeartHandshake, MessageCircle, ShieldCheck } from 'lucide-react'
import { type Lang, type ProgramKey, SITE_CONTENT } from '../data/content'
import { Reveal } from './Reveal'
import { SectionWave } from './SectionWave'

interface DailyRhythmProps {
  lang: Lang
  activeTab: ProgramKey
  onTabChange: (tab: ProgramKey) => void
}

const PILLAR_ICONS = [ShieldCheck, Activity, HeartHandshake, MessageCircle]

export function DailyRhythm({ lang, activeTab, onTabChange }: DailyRhythmProps) {
  const t = SITE_CONTENT[lang].rhythm
  const schedule = t.schedules[activeTab]

  return (
    <section id="rhythm" className="bg-pastel-soft-texture relative scroll-mt-24 overflow-hidden">
      {/* Ambient Drifting Sky Cloud inside Daily Rhythm */}
      <svg
        viewBox="0 0 240 110"
        className="animate-cloud-right pointer-events-none absolute -right-10 top-10 hidden w-56 text-white/60 lg:block"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M40 104h156c20 0 36-14 36-32 0-16-12-29-29-31-7-20-27-34-50-34-19 0-35 9-44 23-6-3-13-4-20-4-22 0-40 16-42 37-19 2-35 15-35 28 0 8 12 13 28 13Z" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 py-24 sm:px-8 sm:py-32">
        {/* Top Row: Aligned Title Left + Single-Row Segmented Tab Bar Right */}
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-5xl leading-[1.12] text-[#101B42] sm:text-6xl">
                {t.headlinePre}
                <span className="marker-yellow">{t.headlineMark}</span>
              </h2>
              <p className="mt-4 text-xl font-medium leading-relaxed text-[#101B42]/85 sm:text-2xl">
                {t.subtitle}
              </p>
            </div>

            {/* Single-Row Non-Wrapping Tab Bar */}
            <div
              className="inline-flex w-fit shrink-0 items-center gap-1.5 overflow-x-auto rounded-full bg-white p-2 shadow-md shadow-[#101B42]/6"
              role="tablist"
            >
              {t.tabs.map((tab) => {
                const isActive = tab.key === activeTab
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onTabChange(tab.key)}
                    className={`btn-tactile font-heading whitespace-nowrap rounded-full px-6 py-3 text-xs font-extrabold uppercase tracking-wider sm:text-sm ${
                      isActive
                        ? 'bg-[#101B42] text-white shadow-xs'
                        : 'text-[#101B42] hover:bg-[#E4ECFF]'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>
        </Reveal>

        {/* Equal-Height Aligned Bento Grid (Flush Top & Bottom Edges!) */}
        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left: Substantial Daily Schedule Card (7 columns) */}
          <Reveal className="lg:col-span-7">
            <div
              key={activeTab}
              className="card-grain animate-tab-enter flex h-full flex-col justify-between rounded-[2.25rem] bg-white p-8 shadow-xl shadow-[#101B42]/8 sm:p-10"
            >
              <div className="divide-y divide-[#E4ECFF]">
                {schedule.map((block, index) => (
                  <div
                    key={block.time}
                    className="flex items-start gap-5 py-6 first:pt-0 last:pb-0"
                  >
                    {/* Perfectly centered Montserrat step badge */}
                    <div
                      className={`font-heading flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-base font-extrabold leading-none ${
                        index % 2 === 0
                          ? 'bg-[#FFD026] text-[#101B42]'
                          : 'bg-[#C2D4FF] text-[#101B42]'
                      }`}
                    >
                      0{index + 1}
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-heading text-xl font-extrabold text-[#101B42] sm:text-2xl">
                          {block.title}
                        </h3>
                        <span className="font-heading rounded-full bg-[#F3F6FF] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#3355D6]">
                          {block.time}
                        </span>
                      </div>
                      <p className="mt-2 text-lg font-medium leading-relaxed text-[#253461]">
                        {block.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right: 2x2 Equal-Height Pillar Cards (5 columns — flush top and bottom!) */}
          <Reveal delayMs={90} className="lg:col-span-5">
            <div className="grid h-full grid-cols-1 gap-5 sm:grid-cols-2">
              {t.pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length]
                return (
                  <div
                    key={pillar.title}
                    className="card-grain card-interactive flex h-full flex-col justify-between rounded-[2rem] bg-white p-7 shadow-lg shadow-[#101B42]/6"
                  >
                    <div
                      className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${
                        idx % 2 === 0
                          ? 'bg-[#FFD026] text-[#101B42]'
                          : 'bg-[#A6C0FF] text-[#101B42]'
                      }`}
                    >
                      <Icon className="h-7 w-7" />
                    </div>
                    <div className="mt-6">
                      <h3 className="font-heading text-xl font-extrabold text-[#101B42]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-base font-medium leading-relaxed text-[#253461]">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </Reveal>
        </div>
      </div>

      <SectionWave fromColor="#C2D4FF" toColor="#FFFFFF" variant="slope" />
    </section>
  )
}
