import { useNavigate } from 'react-router-dom';
import { SiDiscord, SiTelegram, SiX, SiYoutube } from "react-icons/si";

// Analytics type declarations
declare global {
    interface Window {
        gtag?: (command: string, targetId: string, config?: Record<string, unknown>) => void;
        analytics?: {
            track: (event: string, properties?: Record<string, unknown>) => void;
        };
    }
}

export default function Footer() {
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
        <footer className="bg-[#111111] backdrop-blur-sm py-16">
            <img src="/assets/bgs/footer_1.webp" alt="" srcSet="" className='top-0 left-0 absolute h-[300px]' />

            <img src="/assets/bgs/footer_2.webp" alt="" srcSet="" className='top-0 right-0 absolute h-[300px]'/>

            <div className="mx-auto px-6 lg:px-8 max-w-[1440px]">
                <div className="gap-20 grid grid-cols-1 lg:grid-cols-4">
                    {/* Logo and Description */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center space-x-3 mb-6">
                            <img src="/assets/imgs/logo.png" alt="MAFIA" className="w-12 h-12" />
                            <h3 className="font-bold text-white text-2xl">MAFIA</h3>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            A revolutionizing social blockchain game where only the strongest survive.
                        </p>
                    </div>

                    {/* Game Links */}
                    <div className="lg:col-span-1">
                        <h4 className="mb-3 pb-2 border-[#161616] border-b font-semibold text-white text-sm uppercase tracking-wider">
                            Game links
                        </h4>
                        <ul className="flex flex-col gap-1">
                            <li>
                                <button
                                    onClick={() => handleExternalLink('#', 'documentation')}
                                    className="text-gray-400 hover:text-white text-sm transition-colors"
                                >
                                    Documentation
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => handleExternalLink('#', 'launch_app')}
                                    className="text-gray-400 hover:text-white text-sm transition-colors"
                                >
                                    Launch app
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => {
                                        trackFooterNavigation('action', 'sign_up');
                                        // Trigger New Player modal or navigate to sign up
                                    }}
                                    className="text-gray-400 hover:text-white text-sm transition-colors"
                                >
                                    Sign up
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => handleExternalLink('#', 'analytics')}
                                    className="text-gray-400 hover:text-white text-sm transition-colors"
                                >
                                    Analytics
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => handleExternalLink('#', 'intro_video')}
                                    className="text-gray-400 hover:text-white text-sm transition-colors"
                                >
                                    Intro video
                                </button>
                            </li>
                        </ul>
                    </div>

                    {/* Other */}
                    <div className="lg:col-span-1">
                        <h4 className="mb-3 pb-2 border-[#161616] border-b font-semibold text-white text-sm uppercase tracking-wider">
                            Other
                        </h4>
                        <ul className="flex flex-col gap-1">
                            <li>
                                <button
                                    onClick={() => handleModalNavigation('/game-support', 'support')}
                                    className="text-gray-400 hover:text-white text-sm transition-colors"
                                >
                                    Support
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => handleModalNavigation('/updates', 'updates')}
                                    className="text-gray-400 hover:text-white text-sm transition-colors"
                                >
                                    Updates
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => handleModalNavigation('/roadmap', 'road_map')}
                                    className="text-gray-400 hover:text-white text-sm transition-colors"
                                >
                                    Road map
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => handleModalNavigation('/press-kit', 'press_kit')}
                                    className="text-gray-400 hover:text-white text-sm transition-colors"
                                >
                                    Press kit
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => handleModalNavigation('/terms-of-service', 'terms_conditions')}
                                    className="text-gray-400 hover:text-white text-sm transition-colors"
                                >
                                    Terms & Conditions
                                </button>
                            </li>
                        </ul>
                    </div>

                    {/* Socials */}
                    <div className="lg:col-span-1">
                        <h4 className="mb-3 pb-2 border-[#161616] border-b font-semibold text-white text-sm uppercase tracking-wider">
                            Socials
                        </h4>
                        <ul className="flex flex-col gap-1">
                            <li>
                                <button
                                    onClick={() => handleExternalLink('https://discord.gg/playmafia', 'discord')}
                                    className="group flex items-center space-x-3 text-gray-400 hover:text-white text-sm transition-colors"
                                >
                                    <SiDiscord className="w-5 h-5 text-[#5865F2] group-hover:text-[#4752C4]" />
                                    <span>Discord</span>
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => handleExternalLink('https://t.me/playmafia', 'telegram')}
                                    className="group flex items-center space-x-3 text-gray-400 hover:text-white text-sm transition-colors"
                                >
                                    <SiTelegram className="w-5 h-5 text-[#26A5E4] group-hover:text-[#1E88CC]" />
                                    <span>Telegram</span>
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => handleExternalLink('https://x.com/playmafia', 'x')}
                                    className="group flex items-center space-x-3 text-gray-400 hover:text-white text-sm transition-colors"
                                >
                                    <SiX className="w-5 h-5 text-white group-hover:text-gray-300" />
                                    <span>X</span>
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => handleExternalLink('https://youtube.com/@playmafia', 'youtube')}
                                    className="group flex items-center space-x-3 text-gray-400 hover:text-white text-sm transition-colors"
                                >
                                    <SiYoutube className="w-5 h-5 text-[#FF0000] group-hover:text-[#CC0000]" />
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
