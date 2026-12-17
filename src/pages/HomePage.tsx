import { useCallback, useState } from 'react'
import Header from '../components/Header'
import ChooseChain from '../components/modals/ChooseChain'
import VideoPopup from '../components/modals/VideoPopup'
import CrimeDemo from '../components/home/CrimeDemo'
import { Chains, Faq, FinalCta, PressStrip } from '../components/home/Closing'
import FamilyVault from '../components/home/FamilyVault'
import Features from '../components/home/Features'
import Hero from '../components/home/Hero'
import HowItWorks from '../components/home/HowItWorks'
import { RankLadder, World } from '../components/home/World'

export default function HomePage() {
  const [isVideoPopupOpen, setIsVideoPopupOpen] = useState(false)
  const [isChooseChainOpen, setIsChooseChainOpen] = useState(false)

  const openVideoPopup = useCallback(() => setIsVideoPopupOpen(true), [])
  const closeVideoPopup = useCallback(() => setIsVideoPopupOpen(false), [])
  const openChooseChain = useCallback(() => setIsChooseChainOpen(true), [])
  const closeChooseChain = useCallback(() => setIsChooseChainOpen(false), [])

  return (
    <>
      <Header onWatchVideoClick={openVideoPopup} />

      <Hero onPlay={openChooseChain} onTrailer={openVideoPopup} />
      <PressStrip />
      <HowItWorks />
      <CrimeDemo onPlay={openChooseChain} />
      <Features />
      <World />
      <RankLadder />
      <FamilyVault />
      <Chains />
      <Faq />
      <FinalCta onPlay={openChooseChain} onTrailer={openVideoPopup} />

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
    </>
  )
}
