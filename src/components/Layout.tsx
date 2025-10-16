import { type ReactNode, useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import { useLocation, useNavigate } from 'react-router-dom'

import HomePage from '../pages/HomePage'

import Footer from './Footer'
import GameSupport from './modals/GameSupport'
import PressKit from './modals/PressKit'
import Roadmap from './modals/Roadmap'
import TermsOfService from './modals/TermsOfService'
import Updates from './modals/Updates'

// Analytics type declarations
declare global {
  interface Window {
    gtag?: (command: string, targetId: string, config?: Record<string, unknown>) => void;
    analytics?: {
      track: (event: string, properties?: Record<string, unknown>) => void;
    };
  }
}

interface LayoutProps {
  children: ReactNode
}

const modalRoutes = [
  '/terms-of-service',
  '/game-support',
  '/updates',
  '/roadmap',
  '/press-kit'
]

export default function Layout({ children }: LayoutProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const isModalRoute = modalRoutes.includes(location.pathname)

  // Track modal opening when route changes
  useEffect(() => {
    if (isModalRoute) {
      const modalType = location.pathname.replace('/', '').replace('-', '_');

      // Analytics tracking for modal opening
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'modal_open', {
          event_category: 'engagement',
          event_label: `${modalType}_from_header`,
          value: 1
        });
      }

      if (typeof window !== 'undefined' && window.analytics) {
        window.analytics.track('Modal Opened', {
          source: 'header_navigation',
          modal_type: modalType,
          route: location.pathname
        });
      }
    }
  }, [location.pathname, isModalRoute]);

  const handleCloseModal = () => {
    const modalType = location.pathname.replace('/', '').replace('-', '_');

    // Analytics tracking for modal closing
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'modal_close', {
        event_category: 'engagement',
        event_label: `${modalType}_from_header`,
        value: 1
      });
    }

    if (typeof window !== 'undefined' && window.analytics) {
      window.analytics.track('Modal Closed', {
        source: 'header_navigation',
        modal_type: modalType,
        route: location.pathname
      });
    }

    navigate('/')
  }

  return (
    <div className="bg-black min-h-screen text-white">
      <main className="relative">
        {/* Show homepage as base when on modal routes, otherwise show children */}
        {isModalRoute ? <HomePage /> : children}

        {/* Show modals as overlays */}
        {location.pathname === '/terms-of-service' && (
          <TermsOfService isOpen={true} onClose={handleCloseModal} />
        )}
        {location.pathname === '/game-support' && (
          <GameSupport isOpen={true} onClose={handleCloseModal} />
        )}
        {location.pathname === '/updates' && (
          <Updates isOpen={true} onClose={handleCloseModal} />
        )}
        {location.pathname === '/roadmap' && (
          <Roadmap isOpen={true} onClose={handleCloseModal} />
        )}
        {location.pathname === '/press-kit' && (
          <PressKit isOpen={true} onClose={handleCloseModal} />
        )}
      </main>

      {/* Footer - only show on non-modal routes */}
      {!isModalRoute && <Footer />}

      <div><Toaster /></div>
    </div>
  )
}
