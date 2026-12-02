import {
  ArrowRight,
  Clock,
  CreditCard,
  ExternalLink,
  LogIn,
  MessageSquareHeart,
} from 'lucide-react'
import { Reveal } from './Reveal'
import { SectionWave } from './SectionWave'

const BRIGHTWHEEL_LOGIN_URL = 'https://schools.mybrightwheel.com/sign-in'

interface DaxkoProgramsSectionProps {
  onOpenPortal: () => void
  onOpenTour: () => void
}

const PORTAL_FEATURES = [
  {
    icon: MessageSquareHeart,
    title: 'Daily Updates & Messaging',
    desc: 'Stay connected with classroom moments, announcements, and direct communication with our staff.',
  },
  {
    icon: Clock,
    title: 'Check-In & Attendance',
    desc: 'Fast, secure contactless check-in and check-out with clear daily attendance records.',
  },
  {
    icon: CreditCard,
    title: 'Simple Tuition & Billing',
    desc: 'View statements, manage autopay, and access tax receipts anytime from your phone or computer.',
  },
]

export function DaxkoProgramsSection({
  onOpenPortal,
  onOpenTour,
}: DaxkoProgramsSectionProps) {
  return (
    <section id="parent-portal-section" className="bg-white-texture scroll-mt-24">
      <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <div className="card-grain rounded-[2.5rem] bg-[#101B42] p-8 text-white shadow-2xl shadow-[#101B42]/14 sm:p-12 lg:p-16">
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <h2 className="font-display text-5xl leading-[1.1] text-white sm:text-6xl">
                  <span className="marker-yellow">Parent Portal</span> on brightwheel
                </h2>
                <p className="mt-5 max-w-2xl text-xl font-medium leading-[1.5] text-[#E4ECFF] sm:text-2xl">
                  We use brightwheel to keep families connected — sign in to check daily updates, attendance, messaging, and billing in one place.
                </p>
              </div>

              <div className="flex flex-wrap gap-3.5 lg:col-span-5 lg:justify-end">
                <a
                  href={BRIGHTWHEEL_LOGIN_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-tactile font-heading inline-flex h-15 items-center gap-2.5 rounded-full bg-[#FFD026] px-8 text-sm font-extrabold uppercase tracking-wider text-[#101B42] hover:bg-[#FFE047]"
                >
                  <LogIn className="h-4 w-4" />
                  Sign in on brightwheel
                  <ExternalLink className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={onOpenPortal}
                  className="btn-tactile font-heading inline-flex h-15 items-center gap-2 rounded-full bg-white px-7 text-sm font-extrabold uppercase tracking-wider text-[#101B42] hover:bg-[#E4ECFF]"
                >
                  Parent Portal
                  <ArrowRight className="h-4 w-4 text-[#3355D6]" />
                </button>
              </div>
            </div>

            {/* Clean White Inset Feature Trio */}
            <div className="mt-10 grid gap-5 rounded-3xl bg-white p-6 text-[#101B42] sm:p-8 md:grid-cols-3">
              {PORTAL_FEATURES.map((feat, idx) => {
                const Icon = feat.icon
                return (
                  <div
                    key={feat.title}
                    className="rounded-2xl bg-[#F3F6FF] p-6"
                  >
                    <div
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${
                        idx % 2 === 0 ? 'bg-[#FFD026]' : 'bg-[#A6C0FF]'
                      } text-[#101B42]`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-heading mt-4 text-lg font-extrabold text-[#101B42]">
                      {feat.title}
                    </h3>
                    <p className="mt-2 text-base font-medium leading-relaxed text-[#253461]">
                      {feat.desc}
                    </p>
                  </div>
                )
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 px-1 text-sm font-semibold text-[#C2D4FF]">
              <span>New to Bright Minds Childcare? Request enrollment and we will send your brightwheel family invite.</span>
              <button
                type="button"
                onClick={onOpenTour}
                className="font-heading inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#FFD026] underline underline-offset-4 hover:text-white"
              >
                Schedule a Tour
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      <SectionWave fromColor="#FFFFFF" toColor="#C2D4FF" variant="cloud" />
    </section>
  )
}
