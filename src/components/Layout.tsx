import { type ReactNode, useEffect, useState, useCallback } from 'react'
import { Toaster } from 'react-hot-toast'
import { useLocation, useNavigate } from 'react-router-dom'

import HomePage from '../pages/HomePage'
import { useAppSelector } from '../store/hooks'

import Footer from './Footer'
import LoadingOverlay from './LoadingOverlay'
import GameSupport from './modals/GameSupport'
import ChooseChain from './modals/ChooseChain'
import PressKit from './modals/PressKit'
import Roadmap from './modals/Roadmap'
import TermsOfService from './modals/TermsOfService'
import Updates from './modals/Updates'
import VideoPopup from './modals/VideoPopup'
import '../types/analytics'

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
  
  // Modal states for Footer functionality
  const [isVideoPopupOpen, setIsVideoPopupOpen] = useState(false)
  const [isChooseChainOpen, setIsChooseChainOpen] = useState(false)
  
  // Get loading states from Redux
  const { loading, creatingProfile, registeringProfile, signingProfile } = useAppSelector(
    (state) => state.profile
  )
  
  // Determine if we should show loading overlay
  const isLoading = loading || creatingProfile || registeringProfile || signingProfile
  
  // Get loading message based on state
  const getLoadingMessage = () => {
    if (creatingProfile) return "Creating profile..."
    if (registeringProfile) return "Registering profile..."
    if (signingProfile) return "Please sign the message in your wallet..."
    if (loading) return "Loading..."
    return "Loading..."
  }

  // Modal handlers for Footer
  const openVideoPopup = useCallback(() => {
    setIsVideoPopupOpen(true)
  }, [])

  const closeVideoPopup = useCallback(() => {
    setIsVideoPopupOpen(false)
  }, [])

  const openChooseChain = useCallback(() => {
    setIsChooseChainOpen(true)
  }, [])

  const closeChooseChain = useCallback(() => {
    setIsChooseChainOpen(false)
  }, [])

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
      {!isModalRoute && <Footer onNewPlayerClick={openChooseChain} onVideoClick={openVideoPopup} />}

      {/* Loading Overlay */}
      <LoadingOverlay isLoading={isLoading} message={getLoadingMessage()} />

      {/* Footer Modals */}
      <VideoPopup
        isOpen={isVideoPopupOpen}
        onClose={closeVideoPopup}
        video={{
          provider: 'youtube',
          videoId: 'oEb8WyTnUa8',
          autoplay: true,
          controls: true
        }}
        size="lg"
        title="Mafia Game Trailer"
      />

      <ChooseChain
        isOpen={isChooseChainOpen}
        onClose={closeChooseChain}
      />

      <div><Toaster /></div>
    </div>
  )
}
