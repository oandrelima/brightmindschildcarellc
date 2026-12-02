import { useEffect, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import {
  type AppRoute,
  type Lang,
  type ProgramKey,
  SITE_CONTENT,
} from '../data/content'
import { type AuthSessionResponse } from '../services/daxkoApi'
import { Logo } from './Logo'

interface HeaderProps {
  lang: Lang
  currentRoute: AppRoute
  session: AuthSessionResponse | null
  onOpenTour: (program?: ProgramKey) => void
  onNavigate: (route: AppRoute, sectionId?: string) => void
}

export function Header({
  lang,
  currentRoute,
  session,
  onOpenTour,
  onNavigate,
}: HeaderProps) {
  const t = SITE_CONTENT[lang]
  const [mobileOpen, setMobileOpen] = useState(false)
  const [programsOpen, setProgramsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (route: AppRoute, sectionId?: string) => {
    setProgramsOpen(false)
    setMobileOpen(false)
    onNavigate(route, sectionId)
  }

  const portalButtonLabel = session?.authenticated
    ? session.account?.fullName?.split(' ')[0] || t.nav.portal
    : 'Parent Login'

  const isProgramRoute =
    currentRoute === '/pre-school' ||
    currentRoute === '/before-after-school' ||
    currentRoute === '/summer-camp'

  return (
    <header
      id="top"
      className="fixed inset-x-0 top-0 z-50 px-4 pt-3.5 sm:px-8 sm:pt-5"
    >
      <nav className="mx-auto flex max-w-[1360px] items-center justify-between gap-3">
        {/* Left Floating Brand Pill */}
        <div
          onClick={(e) => {
            e.preventDefault()
            go('/')
          }}
          className={`flex h-14 items-center rounded-full bg-white/95 px-4 backdrop-blur-md transition-shadow duration-200 ${
            scrolled
              ? 'shadow-lg shadow-[#101B42]/10 ring-1 ring-[#101B42]/8'
              : 'shadow-sm shadow-[#101B42]/6'
          }`}
        >
          <Logo />
        </div>

        {/* Right Minimalist Floating Capsule (No EN/PT button) + Tour Pill */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <div
            className={`flex h-14 items-center gap-1 rounded-full bg-white/95 px-2.5 backdrop-blur-md transition-shadow duration-200 ${
              scrolled
                ? 'shadow-lg shadow-[#101B42]/10 ring-1 ring-[#101B42]/8'
                : 'shadow-sm shadow-[#101B42]/6'
            }`}
          >
            <div
              className="relative"
              onMouseEnter={() => setProgramsOpen(true)}
              onMouseLeave={() => setProgramsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setProgramsOpen((prev) => !prev)}
                className={`font-heading inline-flex items-center gap-1 rounded-full px-4 py-2 text-[14px] font-bold transition-colors duration-150 ${
                  isProgramRoute
                    ? 'bg-[#FFD026] text-[#101B42]'
                    : 'text-[#101B42] hover:bg-[#E4ECFF]'
                }`}
              >
                {t.nav.programs}
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#3355D6] transition-transform duration-150 ${
                    programsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {programsOpen && (
                <div className="absolute left-0 top-full w-64 pt-2.5">
                  <div className="animate-tab-enter rounded-2xl bg-white p-2 shadow-xl shadow-[#101B42]/14 ring-1 ring-[#101B42]/8">
                    <button
                      type="button"
                      onClick={() => go('/before-after-school')}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left transition-colors duration-150 hover:bg-[#E4ECFF]"
                    >
                      <span className="h-2.5 w-2.5 rounded-full bg-[#3355D6]" />
                      <span className="font-heading text-sm font-bold text-[#101B42]">
                        {t.nav.afterschool}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => go('/pre-school')}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left transition-colors duration-150 hover:bg-[#FFF5BF]"
                    >
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FFD026]" />
                      <span className="font-heading text-sm font-bold text-[#101B42]">
                        {t.nav.preschool}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => go('/summer-camp')}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left transition-colors duration-150 hover:bg-[#FFF5BF]"
                    >
                      <span className="h-2.5 w-2.5 rounded-full bg-[#F0B400]" />
                      <span className="font-heading text-sm font-bold text-[#101B42]">
                        {t.nav.summer}
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => go('/our-commitment')}
              className={`font-heading rounded-full px-4 py-2 text-[14px] font-bold transition-colors duration-150 ${
                currentRoute === '/our-commitment'
                  ? 'bg-[#FFD026] text-[#101B42]'
                  : 'text-[#101B42] hover:bg-[#E4ECFF]'
              }`}
            >
              {t.nav.commitment}
            </button>

            <button
              type="button"
              onClick={() => go('/', 'faq')}
              className="font-heading rounded-full px-4 py-2 text-[14px] font-bold text-[#101B42] transition-colors duration-150 hover:bg-[#E4ECFF]"
            >
              {t.nav.faq}
            </button>

            <button
              type="button"
              onClick={() => go('/parent-portal')}
              className={`btn-tactile font-heading ml-1 rounded-full px-4.5 py-2 text-[13px] font-extrabold ${
                currentRoute === '/parent-portal'
                  ? 'bg-[#101B42] text-white'
                  : 'bg-[#E4ECFF] text-[#101B42] hover:bg-[#C2D4FF]'
              }`}
            >
              {portalButtonLabel}
            </button>
          </div>

          <button
            type="button"
            onClick={() => onOpenTour()}
            className="btn-tactile font-heading flex h-14 items-center rounded-full bg-[#101B42] px-6 text-[14px] font-extrabold text-white shadow-md shadow-[#101B42]/15 hover:bg-[#3355D6]"
          >
            {t.nav.tourCta}
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="btn-tactile inline-flex h-13 w-13 items-center justify-center rounded-full bg-white/95 text-[#101B42] shadow-md shadow-[#101B42]/10 ring-1 ring-[#101B42]/8 backdrop-blur-md lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Floating Popover (No EN/PT row) */}
      {mobileOpen && (
        <div className="animate-modal-enter mx-auto mt-2.5 max-w-md rounded-3xl bg-white p-5 shadow-2xl shadow-[#101B42]/20 ring-1 ring-[#101B42]/8 lg:hidden">
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => go('/before-after-school')}
              className="font-heading rounded-2xl px-4 py-3 text-left text-base font-bold text-[#101B42] hover:bg-[#E4ECFF]"
            >
              {t.nav.afterschool}
            </button>
            <button
              type="button"
              onClick={() => go('/pre-school')}
              className="font-heading rounded-2xl px-4 py-3 text-left text-base font-bold text-[#101B42] hover:bg-[#FFF5BF]"
            >
              {t.nav.preschool}
            </button>
            <button
              type="button"
              onClick={() => go('/summer-camp')}
              className="font-heading rounded-2xl px-4 py-3 text-left text-base font-bold text-[#101B42] hover:bg-[#FFF5BF]"
            >
              {t.nav.summer}
            </button>
            <button
              type="button"
              onClick={() => go('/our-commitment')}
              className="font-heading rounded-2xl px-4 py-3 text-left text-base font-bold text-[#101B42] hover:bg-[#F3F6FF]"
            >
              {t.nav.commitment}
            </button>
            <button
              type="button"
              onClick={() => go('/', 'faq')}
              className="font-heading rounded-2xl px-4 py-3 text-left text-base font-bold text-[#101B42] hover:bg-[#F3F6FF]"
            >
              {t.nav.faq}
            </button>

            <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#E4ECFF] pt-4">
              <button
                type="button"
                onClick={() => go('/parent-portal')}
                className="btn-tactile font-heading rounded-full bg-[#E4ECFF] px-4 py-3 text-xs font-extrabold text-[#101B42]"
              >
                {portalButtonLabel}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenTour()
                }}
                className="btn-tactile font-heading rounded-full bg-[#101B42] px-4 py-3 text-xs font-extrabold text-white"
              >
                {t.nav.tourCta}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
