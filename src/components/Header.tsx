import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@headlessui/react';
import { ChevronRightIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { FaPlus } from "react-icons/fa6";
import { FiRadio } from "react-icons/fi";
import { LuLayoutGrid } from "react-icons/lu";
import { SiDiscord, SiGitbook, SiTelegram, SiX, SiYoutube } from "react-icons/si";

// Analytics type declarations
declare global {
  interface Window {
    gtag?: (command: string, targetId: string, config?: Record<string, unknown>) => void;
    analytics?: {
      track: (event: string, properties?: Record<string, unknown>) => void;
    };
  }
}

import { CHAIN_LOGOS_URL } from '../configs/Link';
import TermsOfService from './modals/TermsOfService';
import Updates from './modals/Updates';
import GameSupport from './modals/GameSupport';
import PressKit from './modals/PressKit';
import NewPlayer from './modals/NewPlayer';
import Roadmap from './modals/Roadmap';

interface HeaderProps {
  onWatchVideoClick: () => void;
}

export default function Header({ onWatchVideoClick }: HeaderProps) {
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);
  const [isUpdatesModalOpen, setIsUpdatesModalOpen] = useState(false);
  const [isGameSupportModalOpen, setIsGameSupportModalOpen] = useState(false);
  const [isPressKitModalOpen, setIsPressKitModalOpen] = useState(false);
  const [isNewPlayerModalOpen, setIsNewPlayerModalOpen] = useState(false);
  const [isRoadmapModalOpen, setIsRoadmapModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Hover states for dropdowns
  const [isBlockchainsHovered, setIsBlockchainsHovered] = useState(false);
  const [isAnalyticsHovered, setIsAnalyticsHovered] = useState(false);
  const [isSocialHovered, setIsSocialHovered] = useState(false);
  const [isOtherHovered, setIsOtherHovered] = useState(false);
  const [isLaunchAppHovered, setIsLaunchAppHovered] = useState(false);

  // Navigation
  const navigate = useNavigate();

  // Analytics tracking helper function
  const trackModalNavigation = (modalType: string, source: string) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'modal_navigation_click', {
        event_category: 'navigation',
        event_label: `${modalType}_from_${source}`,
        value: 1
      });
    }

    if (typeof window !== 'undefined' && window.analytics) {
      window.analytics.track('Modal Navigation Clicked', {
        source: source,
        modal_type: modalType,
        target_route: `/${modalType.replace('_', '-')}`
      });
    }
  };

  // Handle body scroll lock when sidebar is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* Terms of Service Modal */}
      <TermsOfService
        isOpen={isTermsModalOpen}
        onClose={() => setIsTermsModalOpen(false)}
      />

      {/* Updates Modal */}
      <Updates
        isOpen={isUpdatesModalOpen}
        onClose={() => setIsUpdatesModalOpen(false)}
      />

      {/* Game Support Modal */}
      <GameSupport
        isOpen={isGameSupportModalOpen}
        onClose={() => setIsGameSupportModalOpen(false)}
      />

      {/* Press Kit Modal */}
      <PressKit
        isOpen={isPressKitModalOpen}
        onClose={() => setIsPressKitModalOpen(false)}
      />

      {/* New Player Modal */}
      <NewPlayer
        isOpen={isNewPlayerModalOpen}
        onClose={() => setIsNewPlayerModalOpen(false)}
      />

      {/* Roadmap Modal */}
      <Roadmap
        isOpen={isRoadmapModalOpen}
        onClose={() => setIsRoadmapModalOpen(false)}
      />

      <header className="top-0 right-0 left-0 z-100 fixed bg-gradient-to-b from-black via-black/80 to-transparent px-4 md:px-8 py-4">
        <nav className="flex justify-between items-center mx-auto max-w-[1440px]">
          {/* Logo */}
          <div className="flex items-center space-x-2 md:space-x-3">
            <img src={`/assets/imgs/logo.png`} alt="Logo" className="border-[#262626] border-2 rounded-full w-12 md:w-20 h-12 md:h-20" />
            <span className="font-bold text-2xl md:text-4xl tracking-wider">MAFIA</span>
          </div>

          {/* Navigation Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={onWatchVideoClick}
              className="flex items-center space-x-1 font-alata font-normal text-gray-300 hover:text-white transition-colors cursor-pointer"
            >
              <img src={`/assets/imgs/icons/youtube.png`} alt="Youtube" className="w-4 h-4" />
              <span>Watch video</span>
            </button>

            <a href="https://docs.playmafia.io" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1 font-alata font-normal text-gray-300 hover:text-white transition-colors">
              <SiGitbook className="w-4 h-4 text-[#545454]" />
              <span>Documentation</span>
            </a>
            <div
              className="relative"
              onMouseEnter={() => setIsBlockchainsHovered(true)}
              onMouseLeave={() => setIsBlockchainsHovered(false)}
            >
              <div className="flex items-center space-x-1 outline-none focus:not-data-focus:outline-none font-alata font-normal text-gray-300 hover:text-white transition-colors cursor-pointer">
                <img src={`/assets/imgs/icons/blockchains.png`} alt="Blockchains" className="w-4 h-4" />
                <span>Blockchains</span>
                <ChevronRightIcon className="w-4 h-4 rotate-90" />
              </div>

              {isBlockchainsHovered && (
                <>
                  {/* Invisible bridge to prevent dropdown from disappearing */}
                  <div className="top-full left-0 absolute w-48 h-2" />
                  <div className="top-full left-0 z-50 absolute bg-white shadow-lg mt-2 py-2 border border-gray-200 rounded-lg focus:outline-none w-48">
                    <div className="flex items-center hover:bg-gray-50 px-4 py-3 text-sm transition-colors">
                      <div className="flex items-center">
                        <img src={`${CHAIN_LOGOS_URL}/bnb.png`} className="mr-3 w-5 h-5" />
                      </div>
                      <div className="flex flex-col items-start">
                        <div className="font-bold text-gray-900">BNBChain</div>
                        <div className="flex items-center">
                          <div className="bg-green-500 mr-1 rounded-full w-2 h-2"></div>
                          <span className="text-gray-500 text-xs">Live</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center hover:bg-gray-50 px-4 py-3 text-sm transition-colors">
                      <div className="flex items-center">
                        <img src={`${CHAIN_LOGOS_URL}/pls.png`} className="mr-3 w-5 h-5" />
                      </div>

                      <div className="flex flex-col items-start">
                        <div className="font-bold text-gray-900">Pulsechain</div>
                        <div className="flex items-center">
                          <div className="bg-green-500 mr-1 rounded-full w-2 h-2"></div>
                          <span className="text-gray-500 text-xs">Live</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center hover:bg-gray-50 grayscale px-4 py-3 text-sm transition-colors">
                      <div className="flex items-center">
                        <img src={`${CHAIN_LOGOS_URL}/base.png`} className="mr-3 w-5 h-5" />
                      </div>

                      <div className="flex flex-col items-start">
                        <div className="font-bold text-gray-900">BASE</div>
                        <div className="flex items-center">
                          <div className="bg-gray-400 mr-1 rounded-full w-2 h-2"></div>
                          <span className="text-gray-500 text-xs">Pending</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center hover:bg-gray-50 grayscale px-4 py-3 text-sm transition-colors">
                      <div className="flex items-center">
                        <img src={`${CHAIN_LOGOS_URL}/monad.png`} className="mr-3 w-5 h-5" />
                      </div>

                      <div className="flex flex-col items-start">
                        <div className="font-bold text-gray-600">Monad</div>
                        <div className="flex items-center">
                          <div className="bg-gray-400 mr-1 rounded-full w-2 h-2"></div>
                          <span className="text-gray-500 text-xs">Pending</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
            <div
              className="relative"
              onMouseEnter={() => setIsAnalyticsHovered(true)}
              onMouseLeave={() => setIsAnalyticsHovered(false)}
            >
              <div className="flex items-center space-x-1 outline-none focus:not-data-focus:outline-none font-alata font-normal text-gray-300 hover:text-white transition-colors cursor-pointer">
                <img src={`/assets/imgs/icons/analytics.png`} alt="Analytics" className="w-4 h-4" />
                <span>Analytics</span>
                <ChevronRightIcon className="w-4 h-4 rotate-90" />
              </div>

              {isAnalyticsHovered && (
                <>
                  {/* Invisible bridge to prevent dropdown from disappearing */}
                  <div className="top-full left-0 absolute w-48 h-2" />
                  <div className="top-full left-0 z-50 absolute bg-white shadow-lg mt-2 py-2 border border-gray-200 rounded-lg focus:outline-none w-48">
                    <a
                      href="https://dune.com/playmafia_team/playmafia"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center hover:bg-gray-50 px-4 py-3 text-sm transition-colors"
                    >
                      <div className="flex items-center">
                        <img src={`${CHAIN_LOGOS_URL}/bnb.png`} className="mr-3 w-5 h-5" />
                      </div>
                      <div className="flex flex-col items-start">
                        <div className="font-bold text-gray-900">BNB chain</div>
                        <div className="text-gray-500 text-xs">Dune Analytics</div>
                      </div>
                    </a>
                    <div className="flex items-center hover:bg-gray-50 opacity-50 px-4 py-3 text-sm transition-colors cursor-not-allowed">
                      <div className="flex items-center">
                        <img src={`${CHAIN_LOGOS_URL}/base.png`} className="mr-3 w-5 h-5" />
                      </div>
                      <div className="flex flex-col items-start">
                        <div className="font-bold text-gray-900">BASE</div>
                        <div className="text-gray-500 text-xs">Dune Analytics</div>
                      </div>
                    </div>
                    <div className="flex items-center hover:bg-gray-50 opacity-50 px-4 py-3 text-sm transition-colors cursor-not-allowed">
                      <div className="flex items-center">
                        <img src={`${CHAIN_LOGOS_URL}/monad.png`} className="mr-3 w-5 h-5" />
                      </div>
                      <div className="flex flex-col items-start">
                        <div className="font-bold text-gray-900">Monad</div>
                        <div className="text-gray-500 text-xs">Dune Analytics</div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div
              className="relative"
              onMouseEnter={() => setIsSocialHovered(true)}
              onMouseLeave={() => setIsSocialHovered(false)}
            >
              <div className="flex items-center space-x-1 outline-none focus:not-data-focus:outline-none font-alata font-normal text-gray-300 hover:text-white transition-colors cursor-pointer">
                <FiRadio className="w-4 h-4 text-[#545454]" />
                <span>Social</span>
                <ChevronRightIcon className="w-4 h-4 rotate-90" />
              </div>

              {isSocialHovered && (
                <>
                  {/* Invisible bridge to prevent dropdown from disappearing */}
                  <div className="top-full left-0 absolute w-56 h-2" />
                  <div className="top-full left-0 z-50 absolute bg-white shadow-lg mt-2 py-2 border border-gray-200 rounded-lg focus:outline-none w-56">
                    <a
                      href="https://discord.gg/3Z5rkemZ"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center hover:bg-gray-50 px-4 py-3 text-sm transition-colors"
                    >
                      <SiDiscord className="mr-3 w-5 h-5 text-[#5865F2]" />
                      <div>
                        <div className="font-semibold text-gray-900">Discord</div>
                        <div className="text-gray-500 text-xs">Community server</div>
                      </div>
                    </a>
                    <div className="flex items-center hover:bg-gray-50 opacity-50 px-4 py-3 text-sm transition-colors cursor-not-allowed">
                      <SiYoutube className="mr-3 w-5 h-5 text-[#FF0000]" />
                      <div>
                        <div className="font-semibold text-gray-900">Youtube</div>
                        <div className="text-gray-500 text-xs">Coming soon</div>
                      </div>
                    </div>
                    <a
                      href="https://t.me/playmafiaio"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center hover:bg-gray-50 px-4 py-3 text-sm transition-colors"
                    >
                      <SiTelegram className="mr-3 w-5 h-5 text-[#0088CC]" />
                      <div>
                        <div className="font-semibold text-gray-900">Telegram</div>
                        <div className="text-gray-500 text-xs">Official support</div>
                      </div>
                    </a>
                    <a
                      href="https://x.com/Playmafia_io"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center hover:bg-gray-50 px-4 py-3 text-sm transition-colors"
                    >
                      <SiX className="mr-3 w-5 h-5 text-[#000000]" />
                      <div>
                        <div className="font-semibold text-gray-900">X</div>
                        <div className="text-gray-500 text-xs">Game updates</div>
                      </div>
                    </a>
                  </div>
                </>
              )}
            </div>

            <div
              className="relative"
              onMouseEnter={() => setIsOtherHovered(true)}
              onMouseLeave={() => setIsOtherHovered(false)}
            >
              <div className="flex items-center space-x-1 outline-none focus:not-data-focus:outline-none font-alata font-normal text-gray-300 hover:text-white transition-colors cursor-pointer">
                <img src={`/assets/imgs/icons/info.png`} alt="Other" className="w-4 h-4" />
                <span>Other</span>
                <ChevronRightIcon className="w-4 h-4 rotate-90" />
              </div>

              {isOtherHovered && (
                <>
                  {/* Invisible bridge to prevent dropdown from disappearing */}
                  <div className="top-full left-0 absolute w-50 h-2" />
                  <div className="top-full left-0 z-50 absolute bg-white shadow-lg mt-2 py-2 border border-gray-200 rounded-lg focus:outline-none w-50">
                    <button
                      onClick={() => {
                        trackModalNavigation('game_support', 'header_dropdown');
                        navigate('/game-support');
                      }}
                      className="flex items-center hover:bg-gray-50 px-4 py-3 w-full text-sm text-left transition-colors"
                    >
                      <img src={`/assets/imgs/icons/game_support.png`} alt="Game Support" className="mr-3 w-5 h-5 text-gray-600" />
                      <div>
                        <div className="font-bold text-gray-900">Game Support</div>
                        <div className="text-gray-500 text-xs">Open portal</div>
                      </div>
                    </button>
                    <button
                      onClick={() => {
                        trackModalNavigation('updates', 'header_dropdown');
                        navigate('/updates');
                      }}
                      className="flex items-center hover:bg-gray-50 px-4 py-3 w-full text-sm text-left transition-colors"
                    >
                      <img src={`/assets/imgs/icons/updates.png`} alt="Updates" className="mr-3 w-5 h-5 text-gray-600" />
                      <div>
                        <div className="font-bold text-gray-900">Updates</div>
                        <div className="text-gray-500 text-xs">Change log</div>
                      </div>
                    </button>
                    <button
                      onClick={() => {
                        trackModalNavigation('roadmap', 'header_dropdown');
                        navigate('/roadmap');
                      }}
                      className="flex items-center hover:bg-gray-50 px-4 py-3 w-full text-sm text-left transition-colors"
                    >
                      <img src={`/assets/imgs/icons/roadmap.png`} alt="Roadmap" className="mr-3 w-5 h-5 text-gray-600" />
                      <div>
                        <div className="font-bold text-gray-900">Road map</div>
                        <div className="text-gray-500 text-xs">Future</div>
                      </div>
                    </button>
                    <button
                      onClick={() => {
                        trackModalNavigation('press_kit', 'header_dropdown');
                        navigate('/press-kit');
                      }}
                      className="flex items-center hover:bg-gray-50 px-4 py-3 w-full text-sm text-left transition-colors"
                    >
                      <img src={`/assets/imgs/icons/presskit.png`} alt="Press kit" className="mr-3 w-5 h-5 text-gray-600" />
                      <div>
                        <div className="font-bold text-gray-900">Press kit</div>
                        <div className="text-gray-500 text-xs">Marketing</div>
                      </div>
                    </button>
                    <button
                      onClick={() => {
                        trackModalNavigation('terms_of_service', 'header_dropdown');
                        navigate('/terms-of-service');
                      }}
                      className="flex items-center hover:bg-gray-50 px-4 py-3 w-full text-sm text-left transition-colors"
                    >
                      <img src={`/assets/imgs/icons/tos.png`} alt="Terms of service" className="mr-3 w-5 h-5 text-gray-600" />
                      <div>
                        <div className="font-bold text-gray-900">Terms of service</div>
                        <div className="text-gray-500 text-xs">Sign up</div>
                      </div>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              onClick={() => setIsNewPlayerModalOpen(true)}
              className="flex items-center gap-2 bg-gradient-to-b from-[#47a87d] hover:from-[#47a87d]/90 to-[#58d1c9] hover:to-[#58d1c9]/90 px-6 py-2 rounded-lg font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer"
            >
              <FaPlus className="w-4 h-4" />
              New Player
            </Button>

            <div
              className="relative"
              onMouseEnter={() => setIsLaunchAppHovered(true)}
              onMouseLeave={() => setIsLaunchAppHovered(false)}
            >
              <div className="flex items-center gap-2 bg-[#151719] hover:bg-[#151719]/80 px-4 py-2 rounded-lg outline-none focus:not-data-focus:outline-none font-semibold text-[#7b7b7b] whitespace-nowrap transition-all duration-200 cursor-pointer">
                <LuLayoutGrid className="w-4 h-4" />
                Launch App
                <ChevronRightIcon className="w-4 h-4 rotate-90" />
              </div>

              {isLaunchAppHovered && (
                <>
                  {/* Invisible bridge to prevent dropdown from disappearing */}
                  <div className="top-full left-0 absolute w-40 h-2" />
                  <div className="top-full left-0 z-50 absolute bg-[#151719] shadow-2xl mt-2 py-2 rounded-lg focus:outline-none w-40">
                    <a
                      href="#"
                      className="flex items-center gap-2 hover:bg-[#2a2d31] px-4 py-3 text-sm transition-colors cursor-pointer"
                    >
                      <img src={`${CHAIN_LOGOS_URL}/bnb.png`} className="size-5" />
                      <div>
                        <div className="font-semibold text-white">BNBChain</div>
                      </div>
                    </a>
                    <a
                      href="#"
                      className="flex items-center gap-2 hover:bg-[#2a2d31] px-4 py-3 text-sm transition-colors"
                    >
                      <img src={`${CHAIN_LOGOS_URL}/pls.png`} className="size-5" />
                      <div>
                        <div className="font-semibold text-white">Pulsechain</div>
                      </div>
                    </a>
                    <a
                      href="#"
                      className="flex items-center gap-2 hover:bg-[#2a2d31] grayscale-100 px-4 py-3 text-sm transition-colors cursor-pointer"
                    >
                      <img src={`${CHAIN_LOGOS_URL}/base.png`} className="size-5" />
                      <div>
                        <div className="font-semibold text-[#666666]">Base</div>
                      </div>
                    </a>
                    <a
                      href="#"
                      className="flex items-center gap-2 hover:bg-[#2a2d31] grayscale-100 px-4 py-3 text-sm transition-colors cursor-pointer"
                    >
                      <img src={`${CHAIN_LOGOS_URL}/monad.png`} className="size-5" />
                      <div>
                        <div className="font-semibold text-[#666666]">Monad</div>
                      </div>
                    </a>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-gray-300 hover:text-white transition-colors"
          >
            {isMobileMenuOpen ? (
              <XMarkIcon className="w-6 h-6" />
            ) : (
              <Bars3Icon className="w-6 h-6" />
            )}
          </button>
        </nav>

        {/* Mobile Sidebar Drawer */}
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <div
              className="md:hidden z-40 fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Sidebar */}
            <div className={`md:hidden fixed top-0 right-0 h-full w-80 bg-[#0f0f0f] border-l border-[#262626] z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
              }`}>
              {/* Sidebar Header */}
              <div className="flex flex-shrink-0 justify-between items-center bg-[#0f0f0f] p-6 border-[#262626] border-b">
                <div className="flex items-center space-x-3">
                  <img src={`/assets/imgs/logo.png`} alt="Logo" className="border border-[#262626] rounded-full w-8 h-8" />
                  <span className="font-bold text-white text-xl tracking-wider">MAFIA</span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="hover:bg-gray-800 p-2 rounded-lg text-gray-400 hover:text-white transition-colors"
                >
                  <XMarkIcon className="w-6 h-6" />
                </button>
              </div>

              {/* Sidebar Content */}
              <div className="flex flex-col flex-1 min-h-0">
                <div className="flex-1 space-y-6 p-6 overflow-y-auto">

                  {/* Quick Actions */}
                  <div className="space-y-3">
                    <Button
                      onClick={() => {
                        setIsNewPlayerModalOpen(true);
                        setIsMobileMenuOpen(false);
                      }}
                      className="flex justify-center items-center gap-2 bg-gradient-to-b from-[#47a87d] hover:from-[#47a87d]/90 to-[#58d1c9] hover:to-[#58d1c9]/90 px-4 py-3 rounded-lg w-full font-semibold transition-all duration-200"
                    >
                      <FaPlus className="w-4 h-4" />
                      New Player
                    </Button>
                  </div>

                  {/* Navigation Menu */}
                  <div className="space-y-1">
                    <h3 className="mb-3 font-semibold text-gray-300 text-xs uppercase tracking-wider">Navigation</h3>

                    <button
                      onClick={() => {
                        onWatchVideoClick();
                        setIsMobileMenuOpen(false);
                      }}
                      className="flex items-center space-x-3 hover:bg-gray-700/70 p-3 rounded-lg w-full text-gray-200 hover:text-white transition-colors"
                    >
                      <img src={`/assets/imgs/icons/youtube.png`} alt="Youtube" className="w-5 h-5" />
                      <span>Watch video</span>
                    </button>

                    <a
                      href="https://docs.playmafia.io"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-3 hover:bg-gray-700/70 p-3 rounded-lg w-full text-gray-200 hover:text-white transition-colors"
                    >
                      <SiGitbook className="w-5 h-5 text-[#8a8a8a]" />
                      <span>Documentation</span>
                    </a>
                  </div>

                  {/* Blockchains */}
                  <div className="space-y-1">
                    <h3 className="mb-3 font-semibold text-gray-300 text-xs uppercase tracking-wider">Blockchains</h3>
                    <div className="space-y-1">
                      <div className="flex items-center p-3 rounded-lg">
                        <img src={`${CHAIN_LOGOS_URL}/bnb.png`} className="mr-3 w-5 h-5" />
                        <div className="flex-1">
                          <div className="font-medium text-white text-sm">BNBChain</div>
                          <div className="flex items-center">
                            <div className="bg-green-500 mr-1 rounded-full w-2 h-2"></div>
                            <span className="text-gray-400 text-xs">Live</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center p-3 rounded-lg">
                        <img src={`${CHAIN_LOGOS_URL}/pls.png`} className="mr-3 w-5 h-5" />
                        <div className="flex-1">
                          <div className="font-medium text-white text-sm">Pulsechain</div>
                          <div className="flex items-center">
                            <div className="bg-green-500 mr-1 rounded-full w-2 h-2"></div>
                            <span className="text-gray-400 text-xs">Live</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center opacity-50 p-3 rounded-lg">
                        <img src={`${CHAIN_LOGOS_URL}/base.png`} className="grayscale mr-3 w-5 h-5" />
                        <div className="flex-1">
                          <div className="font-medium text-gray-500 text-sm">BASE</div>
                          <div className="flex items-center">
                            <div className="bg-gray-400 mr-1 rounded-full w-2 h-2"></div>
                            <span className="text-gray-500 text-xs">Pending</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center opacity-50 p-3 rounded-lg">
                        <img src={`${CHAIN_LOGOS_URL}/monad.png`} className="grayscale mr-3 w-5 h-5" />
                        <div className="flex-1">
                          <div className="font-medium text-gray-500 text-sm">Monad</div>
                          <div className="flex items-center">
                            <div className="bg-gray-400 mr-1 rounded-full w-2 h-2"></div>
                            <span className="text-gray-500 text-xs">Pending</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Analytics */}
                  <div className="space-y-1">
                    <h3 className="mb-3 font-semibold text-gray-300 text-xs uppercase tracking-wider">Analytics</h3>
                    <a
                      href="https://dune.com/playmafia_team/playmafia"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center hover:bg-gray-700/70 p-3 rounded-lg transition-colors"
                    >
                      <img src={`${CHAIN_LOGOS_URL}/bnb.png`} className="mr-3 w-5 h-5" />
                      <div className="flex-1">
                        <div className="font-medium text-white text-sm">BNB Chain</div>
                        <div className="text-gray-300 text-xs">Dune Analytics</div>
                      </div>
                    </a>
                  </div>

                  {/* Social */}
                  <div className="space-y-1">
                    <h3 className="mb-3 font-semibold text-gray-300 text-xs uppercase tracking-wider">Social</h3>
                    <div className="space-y-1">
                      <a
                        href="https://discord.gg/3Z5rkemZ"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center hover:bg-gray-700/70 p-3 rounded-lg transition-colors"
                      >
                        <SiDiscord className="mr-3 w-5 h-5 text-[#5865F2]" />
                        <div className="flex-1">
                          <div className="font-medium text-white text-sm">Discord</div>
                          <div className="text-gray-300 text-xs">Community server</div>
                        </div>
                      </a>
                      <a
                        href="https://t.me/playmafiaio"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center hover:bg-gray-700/70 p-3 rounded-lg transition-colors"
                      >
                        <SiTelegram className="mr-3 w-5 h-5 text-[#0088CC]" />
                        <div className="flex-1">
                          <div className="font-medium text-white text-sm">Telegram</div>
                          <div className="text-gray-300 text-xs">Official support</div>
                        </div>
                      </a>
                      <a
                        href="https://x.com/Playmafia_io"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center hover:bg-gray-700/70 p-3 rounded-lg transition-colors"
                      >
                        <SiX className="mr-3 w-5 h-5 text-white" />
                        <div className="flex-1">
                          <div className="font-medium text-white text-sm">X</div>
                          <div className="text-gray-300 text-xs">Game updates</div>
                        </div>
                      </a>
                    </div>
                  </div>

                  {/* Other */}
                  <div className="space-y-1">
                    <h3 className="mb-3 font-semibold text-gray-300 text-xs uppercase tracking-wider">Other</h3>
                    <div className="space-y-1">
                      <button
                        onClick={() => {
                          trackModalNavigation('game_support', 'mobile_sidebar');
                          navigate('/game-support');
                          setIsMobileMenuOpen(false);
                        }}
                        className="flex items-center hover:bg-gray-700/70 p-3 rounded-lg w-full text-left transition-colors"
                      >
                        <img src={`/assets/imgs/icons/game_support.png`} alt="Game Support" className="brightness-0 invert mr-3 w-5 h-5" />
                        <div className="flex-1">
                          <div className="font-medium text-white text-sm">Game Support</div>
                          <div className="text-gray-300 text-xs">Open portal</div>
                        </div>
                      </button>
                      <button
                        onClick={() => {
                          trackModalNavigation('updates', 'mobile_sidebar');
                          navigate('/updates');
                          setIsMobileMenuOpen(false);
                        }}
                        className="flex items-center hover:bg-gray-700/70 p-3 rounded-lg w-full text-left transition-colors"
                      >
                        <img src={`/assets/imgs/icons/updates.png`} alt="Updates" className="brightness-0 invert mr-3 w-5 h-5" />
                        <div className="flex-1">
                          <div className="font-medium text-white text-sm">Updates</div>
                          <div className="text-gray-300 text-xs">Change log</div>
                        </div>
                      </button>
                      <button
                        onClick={() => {
                          trackModalNavigation('roadmap', 'mobile_sidebar');
                          navigate('/roadmap');
                          setIsMobileMenuOpen(false);
                        }}
                        className="flex items-center hover:bg-gray-700/70 p-3 rounded-lg w-full text-left transition-colors"
                      >
                        <img src={`/assets/imgs/icons/roadmap.png`} alt="Roadmap" className="brightness-0 invert mr-3 w-5 h-5" />
                        <div className="flex-1">
                          <div className="font-medium text-white text-sm">Road map</div>
                          <div className="text-gray-300 text-xs">Future</div>
                        </div>
                      </button>
                      <button
                        onClick={() => {
                          trackModalNavigation('press_kit', 'mobile_sidebar');
                          navigate('/press-kit');
                          setIsMobileMenuOpen(false);
                        }}
                        className="flex items-center hover:bg-gray-700/70 p-3 rounded-lg w-full text-left transition-colors"
                      >
                        <img src={`/assets/imgs/icons/presskit.png`} alt="Press kit" className="brightness-0 invert mr-3 w-5 h-5" />
                        <div className="flex-1">
                          <div className="font-medium text-white text-sm">Press kit</div>
                          <div className="text-gray-300 text-xs">Marketing</div>
                        </div>
                      </button>
                      <button
                        onClick={() => {
                          trackModalNavigation('terms_of_service', 'mobile_sidebar');
                          navigate('/terms-of-service');
                          setIsMobileMenuOpen(false);
                        }}
                        className="flex items-center hover:bg-gray-700/70 p-3 rounded-lg w-full text-left transition-colors"
                      >
                        <img src={`/assets/imgs/icons/tos.png`} alt="Terms of service" className="brightness-0 invert mr-3 w-5 h-5" />
                        <div className="flex-1">
                          <div className="font-medium text-white text-sm">Terms of service</div>
                          <div className="text-gray-300 text-xs">Sign up</div>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Sidebar Footer - Launch App */}
                <div className="flex-shrink-0 space-y-3 bg-[#0f0f0f] p-6 border-[#262626] border-t">
                  <div className="font-semibold text-gray-300 text-xs uppercase tracking-wider">Launch App</div>
                  <div className="space-y-2">
                    <a
                      href="#"
                      className="flex items-center gap-3 hover:bg-gray-700/70 p-3 rounded-lg transition-colors"
                    >
                      <img src={`${CHAIN_LOGOS_URL}/bnb.png`} className="w-5 h-5" />
                      <span className="font-medium text-white text-sm">BNBChain</span>
                    </a>
                    <a
                      href="#"
                      className="flex items-center gap-3 hover:bg-gray-700/70 p-3 rounded-lg transition-colors"
                    >
                      <img src={`${CHAIN_LOGOS_URL}/pls.png`} className="w-5 h-5" />
                      <span className="font-medium text-white text-sm">Pulsechain</span>
                    </a>
                    <div className="flex items-center gap-3 opacity-60 p-3">
                      <img src={`${CHAIN_LOGOS_URL}/base.png`} className="grayscale w-5 h-5" />
                      <span className="font-medium text-[#888888] text-sm">Base</span>
                    </div>
                    <div className="flex items-center gap-3 opacity-60 p-3">
                      <img src={`${CHAIN_LOGOS_URL}/monad.png`} className="grayscale w-5 h-5" />
                      <span className="font-medium text-[#888888] text-sm">Monad</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </header>
    </>
  )
}
