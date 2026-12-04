import { ArrowLeft, ExternalLink } from 'lucide-react'

const BRIGHTWHEEL_LOGIN_URL = 'https://schools.mybrightwheel.com/sign-in'
const BRIGHTWHEEL_HOME_URL = 'https://mybrightwheel.com/'

interface ParentPortalProps {
  onBackHome: () => void
  onOpenTour: () => void
}

export function ParentPortal({ onBackHome, onOpenTour }: ParentPortalProps) {
  return (
    <section className="bg-sun-texture relative flex min-h-[84vh] items-center justify-center overflow-hidden px-4 pb-20 pt-28 sm:pt-34">
      <svg
        viewBox="0 0 260 120"
        className="animate-cloud-left pointer-events-none absolute -left-12 top-28 hidden w-60 text-white/85 md:block"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M46 112h168c24 0 42-16 42-37 0-19-14-34-34-36-7-22-28-37-53-37-20 0-38 10-48 25-6-3-14-5-22-5-24 0-43 18-45 41C25 65 8 81 8 96c0 9 16 16 38 16Z" />
      </svg>
      <svg
        viewBox="0 0 260 120"
        className="animate-cloud-right pointer-events-none absolute -right-12 bottom-16 hidden w-60 text-[#A6C0FF] md:block"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M44 114h172c22 0 40-16 40-36 0-18-13-32-31-35-8-24-30-41-57-41-21 0-39 11-49 27-6-3-14-5-22-5-25 0-45 19-46 43-22 3-39 16-39 31 0 10 13 16 32 16Z" />
      </svg>

      <div className="animate-page-content relative z-10 w-full max-w-md">
        <div className="card-grain rounded-[2.25rem] bg-white p-8 text-center shadow-2xl shadow-[#101B42]/16 sm:p-10">
          <img
            src="/images/bright-minds-logo.png"
            alt="Bright Minds Childcare LLC"
            className="mx-auto h-28 w-28 rounded-full object-contain drop-shadow-md sm:h-32 sm:w-32"
          />

          <h1 className="mt-6 font-display text-4xl leading-none text-[#101B42]">
            Parent Portal
          </h1>

          <p className="mt-3 text-base font-medium leading-relaxed text-[#253461]">
            Sign in on <strong className="font-bold text-[#101B42]">brightwheel</strong> to access daily updates, attendance, messaging, and billing.
          </p>

          <a
            href={BRIGHTWHEEL_LOGIN_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-tactile font-heading mt-7 inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-[#101B42] px-7 text-sm font-extrabold uppercase tracking-wider text-white shadow-lg shadow-[#101B42]/18 hover:bg-[#3355D6]"
          >
            Sign in on brightwheel
            <ExternalLink className="h-4 w-4 text-[#FFD026]" />
          </a>

          <button
            type="button"
            onClick={onOpenTour}
            className="btn-tactile font-heading mt-3 inline-flex h-12 w-full items-center justify-center rounded-full bg-[#E4ECFF] px-5 text-xs font-extrabold uppercase tracking-wider text-[#101B42] hover:bg-[#C2D4FF]"
          >
            New Family? Request Enrollment
          </button>

          <div className="mt-7 flex items-center justify-between border-t border-[#E4ECFF] pt-5 text-xs font-bold text-[#253461]">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 hover:text-[#101B42]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </button>
            <a
              href={BRIGHTWHEEL_HOME_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#3355D6] hover:text-[#101B42]"
            >
              About brightwheel
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
