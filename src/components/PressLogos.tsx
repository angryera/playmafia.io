import { useState } from 'react'
import { PRESS_LOGOS_URL } from '../consts/Link'

const PRESS_LOGOS = [
    'binance.png',
    'bitcoincom.png',
    'coincodex.png',
    'coinjournal.png',
    'coinmarketcap.png',
    'cointelegraph.png',
    'cryptobriefing.png',
    'cryptodaily.png',
    'cryptoslate.png',
    'dailycoin.png',
    'dailyhodl.png',
    'decrypt.png',
    'theblock.png',
    'thedefiant.png',
    'walletinvestor.png'
]

export default function PressLogos() {
    // State for hover pause functionality
    const [isCarouselHovered, setIsCarouselHovered] = useState(false)

    // Create duplicates for seamless loop
    const firstRow = [...PRESS_LOGOS, ...PRESS_LOGOS]
    const secondRow = [...PRESS_LOGOS.slice().reverse(), ...PRESS_LOGOS.slice().reverse()]

    return (
        <section className="bg-black/20 backdrop-blur-sm pt-5 pb-12 md:pb-20">
            <div className="mx-auto w-full max-w-full">
                <div className="mb-8 md:mb-12 px-4 text-center">
                    <h2 className="font-bold text-white text-xl md:text-2xl lg:text-3xl">
                        As Featured On
                    </h2>
                </div>

                {/* Carousel Container with Hover/Touch Detection */}
                <div
                    className="space-y-4 md:space-y-8"
                    onMouseEnter={() => setIsCarouselHovered(true)}
                    onMouseLeave={() => setIsCarouselHovered(false)}
                    onTouchStart={() => setIsCarouselHovered(true)}
                    onTouchEnd={() => setIsCarouselHovered(false)}
                >
                    {/* First Row - Moving Left */}
                    <div className="relative overflow-hidden">
                        <div
                            className="flex space-x-3 md:space-x-6 lg:space-x-8"
                            style={{
                                animation: 'scroll-left 30s linear infinite',
                                animationPlayState: isCarouselHovered ? 'paused' : 'running',
                                width: 'calc(200%)'
                            }}
                        >
                            {firstRow.map((logo, index) => (
                                <div
                                    key={`first-${index}`}
                                    className="flex-shrink-0 bg-white/10 hover:bg-white/20 active:bg-white/20 backdrop-blur-sm px-3 md:px-4 lg:px-6 py-2 md:py-3 lg:py-4 border border-white/10 rounded-lg transition-all duration-300"
                                >
                                    <img
                                        src={`${PRESS_LOGOS_URL}/${logo}`}
                                        alt={logo.replace('.png', '').replace(/([A-Z])/g, ' $1').trim()}
                                        className="w-auto h-12 sm:h-16 md:h-20 lg:h-24 object-contain hover:scale-110 active:scale-110 transition-all duration-300"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Second Row - Moving Right */}
                    <div className="relative overflow-hidden">
                        <div
                            className="flex space-x-3 md:space-x-6 lg:space-x-8"
                            style={{
                                animation: 'scroll-right 30s linear infinite',
                                animationPlayState: isCarouselHovered ? 'paused' : 'running',
                                width: 'calc(200%)'
                            }}
                        >
                            {secondRow.map((logo, index) => (
                                <div
                                    key={`second-${index}`}
                                    className="flex-shrink-0 bg-white/10 hover:bg-white/20 active:bg-white/20 backdrop-blur-sm px-3 md:px-4 lg:px-6 py-2 md:py-3 lg:py-4 border border-white/10 rounded-lg transition-all duration-300"
                                >
                                    <img
                                        src={`${PRESS_LOGOS_URL}/${logo}`}
                                        alt={logo.replace('.png', '').replace(/([A-Z])/g, ' $1').trim()}
                                        className="w-auto h-12 sm:h-16 md:h-20 lg:h-24 object-contain hover:scale-110 active:scale-110 transition-all duration-300"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

        </section>
    )
}
