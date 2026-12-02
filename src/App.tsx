import { useCallback, useEffect, useState } from 'react'
import { DailyRhythm } from './components/DailyRhythm'
import { DaxkoProgramsSection } from './components/DaxkoProgramsSection'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { HeroAndFinder } from './components/HeroAndFinder'
import { TourModal } from './components/Modals'
import { ParentPortal } from './components/ParentPortal'
import {
  BeforeAfterSchoolPage,
  OurCommitmentPage,
  PreSchoolPage,
  SummerCampPage,
} from './components/ProgramDetailPages'
import { ProgramSections } from './components/ProgramSections'
import { TrustAndResources } from './components/TrustAndResources'
import { type AppRoute, type Lang, type ProgramKey } from './data/content'

const VALID_ROUTES: AppRoute[] = [
  '/',
  '/pre-school',
  '/before-after-school',
  '/summer-camp',
  '/our-commitment',
  '/parent-portal',
]

function resolveRouteFromLocation(): AppRoute {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const match = VALID_ROUTES.find((r) => r === path)
  return match || '/'
}

export function App() {
  const lang: Lang = 'en'
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(resolveRouteFromLocation)
  const [rhythmTab, setRhythmTab] = useState<ProgramKey>('afterschool')

  const [tourOpen, setTourOpen] = useState(false)
  const [tourProgram, setTourProgram] = useState<ProgramKey>('afterschool')
  const [tourNote, setTourNote] = useState('')

  useEffect(() => {
    const onPopState = () => {
      setCurrentRoute(resolveRouteFromLocation())
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = useCallback(
    (route: AppRoute, sectionId?: string) => {
      const targetUrl = sectionId ? `${route === '/' ? '/' : route}#${sectionId}` : route
      const isRouteChange = currentRoute !== route

      if (isRouteChange) {
        window.history.pushState({}, '', targetUrl)
        setCurrentRoute(route)
      }

      if (sectionId) {
        if (isRouteChange) {
          window.scrollTo({ top: 0, behavior: 'instant' })
        }
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
        }, 60)
      } else {
        window.scrollTo({
          top: 0,
          behavior: isRouteChange ? 'instant' : 'smooth',
        })
      }
    },
    [currentRoute]
  )

  const handleOpenTour = (program: ProgramKey = 'afterschool', note = '') => {
    setTourProgram(program)
    setTourNote(note)
    setTourOpen(true)
  }

  return (
    <div className="min-h-screen bg-white text-[#101B42]">
      <Header
        lang={lang}
        currentRoute={currentRoute}
        session={null}
        onOpenTour={handleOpenTour}
        onNavigate={navigate}
      />

      <main key={currentRoute}>
        {currentRoute === '/parent-portal' && (
          <div className="animate-page-enter">
            <ParentPortal
              onBackHome={() => navigate('/')}
              onOpenTour={() => handleOpenTour()}
            />
          </div>
        )}

        {currentRoute === '/before-after-school' && (
          <BeforeAfterSchoolPage
            lang={lang}
            onNavigate={navigate}
            onOpenTour={handleOpenTour}
          />
        )}

        {currentRoute === '/summer-camp' && (
          <SummerCampPage
            lang={lang}
            onNavigate={navigate}
            onOpenTour={handleOpenTour}
          />
        )}

        {currentRoute === '/pre-school' && (
          <PreSchoolPage
            lang={lang}
            onNavigate={navigate}
            onOpenTour={handleOpenTour}
          />
        )}

        {currentRoute === '/our-commitment' && (
          <OurCommitmentPage
            lang={lang}
            onNavigate={navigate}
            onOpenTour={handleOpenTour}
          />
        )}

        {currentRoute === '/' && (
          <div className="animate-page-enter">
            <HeroAndFinder
              lang={lang}
              onOpenTour={handleOpenTour}
              onNavigate={navigate}
            />

            <ProgramSections lang={lang} onNavigate={navigate} />

            <DaxkoProgramsSection
              onOpenPortal={() => navigate('/parent-portal')}
              onOpenTour={() => handleOpenTour()}
            />

            <DailyRhythm
              lang={lang}
              activeTab={rhythmTab}
              onTabChange={setRhythmTab}
            />

            <TrustAndResources
              lang={lang}
              onOpenTour={handleOpenTour}
              onNavigate={navigate}
            />
          </div>
        )}
      </main>

      <Footer lang={lang} onNavigate={navigate} />

      {tourOpen && (
        <TourModal
          lang={lang}
          initialProgram={tourProgram}
          initialNote={tourNote}
          onClose={() => setTourOpen(false)}
        />
      )}
    </div>
  )
}

export default App
