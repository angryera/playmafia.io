import { useNavigate } from 'react-router-dom';
import { SiDiscord, SiTelegram, SiX, SiYoutube } from "react-icons/si";
import '../types/analytics';

interface FooterProps {
  onNewPlayerClick?: () => void;
  onVideoClick?: () => void;
}

export default function Footer({ onNewPlayerClick, onVideoClick }: FooterProps) {
    const navigate = useNavigate();

    // Analytics tracking helper function
    const trackFooterNavigation = (linkType: string, linkName: string, url?: string) => {
        if (typeof window !== 'undefined' && window.gtag) {
            window.gtag('event', 'footer_link_click', {
                event_category: 'navigation',
                event_label: `${linkType}_${linkName}`,
                value: 1
            });
        }

        if (typeof window !== 'undefined' && window.analytics) {
            window.analytics.track('Footer Link Clicked', {
                link_type: linkType,
                link_name: linkName,
                url: url || 'internal'
            });
        }
    };

    const handleModalNavigation = (route: string, linkName: string) => {
        trackFooterNavigation('modal', linkName, route);
        navigate(route);
    };

    const handleExternalLink = (url: string, linkName: string) => {
        trackFooterNavigation('external', linkName, url);
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    return (
        <footer className="relative bg-[#111111] backdrop-blur-sm py-8 md:py-12 overflow-hidden">
            <img 
                src="/assets/bgs/footer_2.webp" 
                alt="" 
                className='hidden md:block right-0 bottom-0 absolute opacity-50 md:opacity-100 h-[200px] md:h-[250px] lg:h-[300px]' 
            />

            <div className="z-10 relative mx-auto px-5 sm:px-6 lg:px-8 max-w-[1440px]">
                <div className="gap-8 md:gap-12 lg:gap-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Logo and Description */}
                    <div className="sm:col-span-2 lg:col-span-1 mb-8 sm:mb-0">
                        <div className="flex items-center space-x-3 mb-4 sm:mb-6">
                            <img src="/assets/imgs/logo.png" alt="MAFIA" className="w-10 sm:w-12 h-10 sm:h-12" />
                            <h3 className="font-bold text-white text-xl sm:text-2xl">MAFIA</h3>
                        </div>
                        <p className="max-w-sm text-gray-400 text-sm sm:text-base leading-relaxed">
                            A revolutionizing social blockchain game where only the strongest survive.
                        </p>
                    </div>

                    {/* Game Links */}
                    <div className="mb-8 sm:mb-0">
                        <h4 className="mb-3 sm:mb-4 pb-2 border-[#161616] border-b font-semibold text-white text-sm sm:text-base uppercase tracking-wider">
                            Game links
                        </h4>
                        <ul className="sm:flex sm:flex-col gap-2 sm:gap-1 grid grid-cols-3">
                            <li>
                                <button
                                    onClick={() => handleExternalLink('https://docs.playmafia.io', 'documentation')}
                                    className="py-1 text-gray-400 hover:text-white text-sm sm:text-base transition-colors"
                                >
                                    Documentation
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => handleExternalLink('https://bnb.playmafia.io', 'launch_app')}
                                    className="py-1 text-gray-400 hover:text-white text-sm sm:text-base transition-colors"
                                >
                                    Launch app
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => {
                                        trackFooterNavigation('action', 'sign_up');
                                        onNewPlayerClick?.();
                                    }}
                                    className="py-1 text-gray-400 hover:text-white text-sm sm:text-base transition-colors"
                                >
                                    Sign up
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => handleExternalLink('https://dune.com/playmafia_team/playmafia', 'analytics')}
                                    className="py-1 text-gray-400 hover:text-white text-sm sm:text-base transition-colors"
                                >
                                    Analytics
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => {
                                        trackFooterNavigation('action', 'intro_video');
                                        onVideoClick?.();
                                    }}
                                    className="py-1 text-gray-400 hover:text-white text-sm sm:text-base transition-colors"
                                >
                                    Intro video
                                </button>
                            </li>
                        </ul>
                    </div>

                    {/* Other */}
                    <div className="mb-8 sm:mb-0">
                        <h4 className="mb-3 sm:mb-4 pb-2 border-[#161616] border-b font-semibold text-white text-sm sm:text-base uppercase tracking-wider">
                            Other
                        </h4>
                        <ul className="sm:flex sm:flex-col gap-2 sm:gap-1 grid grid-cols-3">
                            <li>
                                <button
                                    onClick={() => handleModalNavigation('/game-support', 'support')}
                                    className="py-1 text-gray-400 hover:text-white text-sm sm:text-base transition-colors"
                                >
                                    Support
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => handleModalNavigation('/updates', 'updates')}
                                    className="py-1 text-gray-400 hover:text-white text-sm sm:text-base transition-colors"
                                >
                                    Updates
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => handleModalNavigation('/roadmap', 'road_map')}
                                    className="py-1 text-gray-400 hover:text-white text-sm sm:text-base transition-colors"
                                >
                                    Road map
                                </button>
                            </li>
                            <li>
                                <button
                                    // onClick={() => handleModalNavigation('/press-kit', 'press_kit')}
                                    className="py-1 text-gray-400 hover:text-white text-sm sm:text-base transition-colors"
                                >
                                    Press kit
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => handleModalNavigation('/terms-of-service', 'terms_conditions')}
                                    className="py-1 text-gray-400 hover:text-white text-sm sm:text-base transition-colors"
                                >
                                    Terms & Conditions
                                </button>
                            </li>
                        </ul>
                    </div>

                    {/* Socials */}
                    <div className="mb-8 sm:mb-0">
                        <h4 className="mb-3 sm:mb-4 pb-2 border-[#161616] border-b font-semibold text-white text-sm sm:text-base uppercase tracking-wider">
                            Socials
                        </h4>
                        <ul className="sm:flex sm:flex-col gap-2 sm:gap-1 grid grid-cols-3">
                            <li>
                                <button
                                    onClick={() => handleExternalLink('https://discord.gg/playmafia', 'discord')}
                                    className="group flex items-center space-x-3 py-1 text-gray-400 hover:text-white text-sm sm:text-base transition-colors"
                                >
                                    <SiDiscord className="flex-shrink-0 w-5 sm:w-6 h-5 sm:h-6 text-[#5865F2] group-hover:text-[#4752C4]" />
                                    <span>Discord</span>
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => handleExternalLink('https://t.me/playmafia', 'telegram')}
                                    className="group flex items-center space-x-3 py-1 text-gray-400 hover:text-white text-sm sm:text-base transition-colors"
                                >
                                    <SiTelegram className="flex-shrink-0 w-5 sm:w-6 h-5 sm:h-6 text-[#26A5E4] group-hover:text-[#1E88CC]" />
                                    <span>Telegram</span>
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => handleExternalLink('https://x.com/playmafia', 'x')}
                                    className="group flex items-center space-x-3 py-1 text-gray-400 hover:text-white text-sm sm:text-base transition-colors"
                                >
                                    <SiX className="flex-shrink-0 w-5 sm:w-6 h-5 sm:h-6 text-white group-hover:text-gray-300" />
                                    <span>X</span>
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => handleExternalLink('https://youtube.com/@playmafia', 'youtube')}
                                    className="group flex items-center space-x-3 py-1 text-gray-400 hover:text-white text-sm sm:text-base transition-colors"
                                >
                                    <SiYoutube className="flex-shrink-0 w-5 sm:w-6 h-5 sm:h-6 text-[#FF0000] group-hover:text-[#CC0000]" />
                                    <span>Youtube</span>
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
}
