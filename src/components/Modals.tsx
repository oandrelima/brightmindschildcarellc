import { type FormEvent, useState } from 'react'
import { CheckCircle2, X } from 'lucide-react'
import { type Lang, type ProgramKey, SITE_CONTENT } from '../data/content'

interface TourModalProps {
  lang: Lang
  initialProgram?: ProgramKey
  initialNote?: string
  onClose: () => void
}

export function TourModal({
  lang,
  initialProgram = 'preschool',
  initialNote = '',
  onClose,
}: TourModalProps) {
  const t = SITE_CONTENT[lang].modals
  const [program, setProgram] = useState<ProgramKey>(initialProgram)
  const [notes, setNotes] = useState(initialNote)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E2749]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tour-modal-title"
    >
      <div className="animate-modal-enter relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[2rem] bg-white p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F7FF] text-[#1E2749] transition hover:bg-[#FFD23F]"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFD23F] text-[#1E2749] shadow-sm">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <h3 className="mt-5 font-display text-2xl font-extrabold text-[#1E2749]">
              {t.successTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#3A466E]">{t.successDesc}</p>
            <button
              type="button"
              onClick={onClose}
              className="mt-7 rounded-full bg-[#1E2749] px-8 py-3 text-sm font-extrabold text-white transition hover:bg-[#5168C8]"
            >
              {t.close}
            </button>
          </div>
        ) : (
          <>
            <h3
              id="tour-modal-title"
              className="font-display text-2xl font-black text-[#1E2749]"
            >
              {t.tourTitle}
            </h3>
            <p className="mt-1.5 text-sm text-[#5F6B8E]">{t.tourSubtitle}</p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-[#5168C8]">
                  {t.parentName}
                </label>
                <input
                  type="text"
                  required
                  placeholder={lang === 'en' ? 'e.g. Maria Silva' : 'Ex: Maria Silva'}
                  className="w-full rounded-xl border-2 border-[#E8EEFF] bg-[#F4F7FF]/40 px-4 py-2.5 text-sm font-semibold text-[#1E2749] outline-none focus:border-[#8FA8FA] focus:bg-white"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-[#5168C8]">
                    {t.email}
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@email.com"
                    className="w-full rounded-xl border-2 border-[#E8EEFF] bg-[#F4F7FF]/40 px-4 py-2.5 text-sm font-semibold text-[#1E2749] outline-none focus:border-[#8FA8FA] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-[#5168C8]">
                    {t.phone}
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="(555) 123-4567"
                    className="w-full rounded-xl border-2 border-[#E8EEFF] bg-[#F4F7FF]/40 px-4 py-2.5 text-sm font-semibold text-[#1E2749] outline-none focus:border-[#8FA8FA] focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-[#5168C8]">
                    {t.program}
                  </label>
                  <select
                    value={program}
                    onChange={(e) => setProgram(e.target.value as ProgramKey)}
                    className="w-full rounded-xl border-2 border-[#E8EEFF] bg-[#F4F7FF]/40 px-3.5 py-2.5 text-sm font-bold text-[#1E2749] outline-none focus:border-[#8FA8FA] focus:bg-white"
                  >
                    <option value="preschool">Pre-School (Ages 2.5–5)</option>
                    <option value="afterschool">After-School Club (Grades K–5)</option>
                    <option value="summer">Summer Adventure Camp</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-[#5168C8]">
                    {t.childAge}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={lang === 'en' ? 'e.g. 4 years old' : 'Ex: 4 anos'}
                    className="w-full rounded-xl border-2 border-[#E8EEFF] bg-[#F4F7FF]/40 px-4 py-2.5 text-sm font-semibold text-[#1E2749] outline-none focus:border-[#8FA8FA] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-[#5168C8]">
                  {t.tourDate}
                </label>
                <input
                  type="date"
                  className="w-full rounded-xl border-2 border-[#E8EEFF] bg-[#F4F7FF]/40 px-4 py-2.5 text-sm font-semibold text-[#1E2749] outline-none focus:border-[#8FA8FA] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-[#5168C8]">
                  {t.notes}
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-xl border-2 border-[#E8EEFF] bg-[#F4F7FF]/40 px-4 py-2.5 text-sm font-semibold text-[#1E2749] outline-none focus:border-[#8FA8FA] focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#FFD23F] py-3.5 text-sm font-extrabold text-[#1E2749] shadow-sm transition hover:bg-[#F5B700]"
              >
                {t.submit}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
