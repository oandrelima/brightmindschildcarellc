import { type FormEvent, useState } from 'react'
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react'
import { type AppRoute, type Lang, SITE_CONTENT } from '../data/content'
import { Logo } from './Logo'

interface FooterProps {
  lang: Lang
  onNavigate: (route: AppRoute, sectionId?: string) => void
}

export function Footer({ lang, onNavigate }: FooterProps) {
  const t = SITE_CONTENT[lang]
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault()
    if (email.trim()) {
      setSubscribed(true)
      setEmail('')
    }
  }

  return (
    <footer className="bg-[#0B1336] text-white">
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/')
              }}
              className="inline-block cursor-pointer"
            >
              <Logo inverted />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#C2D4FF]/90">
              {t.footer.tagline}
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-[#C2D4FF]">
              <p className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#FFD026]" />
                {t.footer.address}
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#FFD026]" />
                {t.footer.phone}
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#FFD026]" />
                {t.footer.email}
              </p>
            </div>
          </div>

          {/* Dedicated Program Pages */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-extrabold uppercase tracking-wider text-[#FFD026]">
              {t.footer.programsTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-[#C2D4FF]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/before-after-school')}
                  className="transition-colors duration-150 hover:text-white"
                >
                  {t.nav.afterschool}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/pre-school')}
                  className="transition-colors duration-150 hover:text-white"
                >
                  {t.nav.preschool}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/summer-camp')}
                  className="transition-colors duration-150 hover:text-white"
                >
                  {t.nav.summer}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/', 'rhythm')}
                  className="transition-colors duration-150 hover:text-white"
                >
                  {t.nav.rhythm}
                </button>
              </li>
            </ul>
          </div>

          {/* About & Family Info */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-extrabold uppercase tracking-wider text-[#FFD026]">
              {t.footer.companyTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-[#C2D4FF]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/our-commitment')}
                  className="transition-colors duration-150 hover:text-white"
                >
                  {t.nav.commitment}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/', 'faq')}
                  className="transition-colors duration-150 hover:text-white"
                >
                  {t.nav.faq}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/parent-portal')}
                  className="transition-colors duration-150 hover:text-white"
                >
                  {t.nav.portal}
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="lg:col-span-4">
            <div className="rounded-3xl bg-white/6 p-6">
              <h3 className="font-heading text-base font-extrabold text-white">
                {t.footer.newsletterTitle}
              </h3>
              <p className="mt-1.5 text-sm text-[#C2D4FF]/90">{t.footer.newsletterDesc}</p>

              {subscribed ? (
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#FFD026]/15 px-4 py-3 text-xs font-bold text-[#FFD026]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  {t.footer.newsletterSuccess}
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.footer.newsletterPlaceholder}
                    className="flex-1 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-[#C2D4FF]/60 outline-none focus:border-[#FFD026]"
                  />
                  <button
                    type="submit"
                    className="btn-tactile font-heading rounded-full bg-[#FFD026] px-5 py-2.5 text-sm font-extrabold text-[#101B42] hover:bg-[#FFE047]"
                  >
                    {t.footer.newsletterBtn}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs font-semibold text-[#C2D4FF]/80 sm:flex-row">
          <p>{t.footer.rights}</p>
          <div className="flex flex-wrap gap-6">
            <button
              type="button"
              onClick={() => onNavigate('/our-commitment')}
              className="transition-colors duration-150 hover:text-[#FFD026]"
            >
              {t.footer.privacy}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/before-after-school')}
              className="transition-colors duration-150 hover:text-[#FFD026]"
            >
              {t.footer.terms}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/our-commitment')}
              className="transition-colors duration-150 hover:text-[#FFD026]"
            >
              {t.footer.accessibility}
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
