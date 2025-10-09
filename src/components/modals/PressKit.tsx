import { XMarkIcon } from '@heroicons/react/24/outline';
import { ArrowDownTrayIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';

interface PressKitProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function PressKit({ isOpen, onClose }: PressKitProps) {
    const [textColor, setTextColor] = useState<'white' | 'black'>('white');

    if (!isOpen) return null;

    const downloadAsset = (assetName: string, format: string) => {
        // Placeholder download functionality
        console.log(`Downloading ${assetName} in ${format} format`);
    };

    return (
        <div className="z-[9999] fixed inset-0 overflow-y-auto">
            <div className="flex justify-center items-start sm:items-center p-2 sm:p-4 min-h-full">
                {/* Backdrop */}
                <div
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm"
                    onClick={onClose}
                />

                {/* Modal Content */}
                <div className="relative flex flex-col bg-[#191919] shadow-2xl mt-2 sm:mt-0 p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl w-full max-w-lg sm:max-w-2xl md:max-w-5xl max-h-[96vh] sm:max-h-[90vh]">
                    {/* Header */}
                    <div className="top-0 sticky bg-[#191919] px-2 sm:px-4 md:px-6 py-3 sm:py-4 border-gray-200/10 border-b rounded-t-lg sm:rounded-t-xl">
                        <div className="flex justify-between items-center">
                            <h2 className="font-bold text-white text-lg sm:text-xl md:text-2xl lg:text-4xl text-center">Press kit</h2>
                            <button
                                onClick={onClose}
                                className="hover:bg-gray-700/50 p-1.5 sm:p-2 rounded-lg transition-colors"
                            >
                                <XMarkIcon className="w-5 sm:w-6 h-5 sm:h-6 text-gray-400 hover:text-white" />
                            </button>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-col gap-6 sm:gap-8 md:gap-10 px-2 sm:px-4 md:px-6 py-4 sm:py-6 overflow-y-auto">
                        {/* Logo Section */}
                        <div className="items-start gap-12 grid lg:grid-cols-2 pb-10 border-gray-800/50 border-b">
                            {/* Logo Display */}
                            <div className="relative">
                                <div className={`flex justify-center items-center p-12 border border-gray-800/50 rounded-2xl h-60 ${textColor === 'black' ? 'bg-white' : 'bg-[#0a0a0a]'}`}>
                                    <div className="flex justify-center items-center space-x-4">
                                        <div className="flex justify-center items-center bg-gradient-to-br from-red-600 to-red-800 shadow-xl rounded-full w-20 h-20">
                                            <span className="font-bold text-white text-3xl">M</span>
                                        </div>
                                        <span className={`font-bold text-5xl tracking-wider ${textColor === 'black' ? 'text-black' : 'text-white'}`}>MAFIA</span>
                                    </div>

                                    {/* Text Color Toggle - Overlayed on logo display */}
                                    <div className="bottom-4 left-1/2 absolute flex space-x-2 -translate-x-1/2 transform">
                                        <button
                                            onClick={() => setTextColor('white')}
                                            className={`px-3 py-1.5 border rounded-lg font-medium text-xs transition-all duration-200 cursor-pointer backdrop-blur-sm ${textColor === 'white'
                                                ? 'bg-gray-600/90 border-gray-500 text-white'
                                                : 'bg-black/70 hover:bg-black/80 border-gray-700/70 hover:border-gray-600 text-white'
                                                }`}
                                        >
                                            WHITE
                                        </button>
                                        <button
                                            onClick={() => setTextColor('black')}
                                            className={`px-3 py-1.5 border rounded-lg font-medium text-xs transition-all duration-200 cursor-pointer backdrop-blur-sm ${textColor === 'black'
                                                ? 'bg-gray-600/90 border-gray-500 text-white'
                                                : 'bg-black/70 hover:bg-black/80 border-gray-700/70 hover:border-gray-600 text-white'
                                                }`}
                                        >
                                            BLACK
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Logo Info & Download */}
                            <div className="space-y-6">
                                <div>
                                    <h3 className="mb-4 font-bold text-white text-2xl">Logo</h3>
                                    <p className="text-white/70 text-sm leading-relaxed">
                                        A brand logo is a unique visual symbol representing a company's
                                        identity, values, and purpose. It enhances recognition,
                                        communication, professional builds trust, and helps customers
                                        emotionally connect with the brand.
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center space-x-2 text-white/70 text-sm">
                                        <ArrowDownTrayIcon className="w-4 h-4" />
                                        <span>Download</span>
                                        <span className="text-white/50">3021 x 600</span>
                                    </div>
                                    <div className="flex space-x-2">
                                        <button
                                            onClick={() => downloadAsset('logo', 'SVG')}
                                            className="bg-[#121212] hover:bg-[#3a3a3a] px-6 py-1.5 border border-gray-700/50 hover:border-gray-600 rounded-lg font-medium text-white text-sm transition-all duration-200 cursor-pointer"
                                        >
                                            SVG
                                        </button>
                                        <button
                                            onClick={() => downloadAsset('logo', 'PNG')}
                                            className="bg-[#121212] hover:bg-[#3a3a3a] px-6 py-1.5 border border-gray-700/50 hover:border-gray-600 rounded-lg font-medium text-white text-sm transition-all duration-200 cursor-pointer"
                                        >
                                            PNG
                                        </button>
                                        <button
                                            onClick={() => downloadAsset('logo', 'PDF')}
                                            className="bg-[#121212] hover:bg-[#3a3a3a] px-6 py-1.5 border border-gray-700/50 hover:border-gray-600 rounded-lg font-medium text-white text-sm transition-all duration-200 cursor-pointer"
                                        >
                                            PDF
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Icon Section */}
                        <div className="items-start gap-12 grid lg:grid-cols-2 pb-10 border-gray-800/50 border-b">
                            {/* Icon Display */}
                            <div className="flex justify-center items-center bg-[#0a0a0a] p-12 border border-gray-800/50 rounded-2xl h-60">
                                <div className="flex justify-center items-center">
                                    <div className="flex justify-center items-center bg-gradient-to-br from-red-600 to-red-800 shadow-xl rounded-full w-32 h-32">
                                        <span className="font-bold text-white text-5xl">M</span>
                                    </div>
                                </div>
                            </div>

                            {/* Icon Info & Download */}
                            <div className="space-y-6">
                                <div>
                                    <h3 className="mb-4 font-bold text-white text-2xl">Icon</h3>
                                    <p className="text-white/70 text-sm leading-relaxed">
                                        The graphic icon in a logo visually captures a brand's essence. It
                                        simplifies complex ideas, enhances memorability, and creates
                                        immediate recognition by embedding the brand visual and across various
                                        platforms and audiences.
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center space-x-2 text-white/70 text-sm">
                                        <ArrowDownTrayIcon className="w-4 h-4" />
                                        <span>Download</span>
                                        <span className="text-white/50">256 x 256</span>
                                    </div>
                                    <div className="flex space-x-2">
                                        <button
                                            onClick={() => downloadAsset('icon', 'SVG')}
                                            className="bg-[#121212] hover:bg-[#3a3a3a] px-6 py-1.5 border border-gray-700/50 hover:border-gray-600 rounded-lg font-medium text-white text-sm transition-all duration-200 cursor-pointer"
                                        >
                                            SVG
                                        </button>
                                        <button
                                            onClick={() => downloadAsset('icon', 'PNG')}
                                            className="bg-[#121212] hover:bg-[#3a3a3a] px-6 py-1.5 border border-gray-700/50 hover:border-gray-600 rounded-lg font-medium text-white text-sm transition-all duration-200 cursor-pointer"
                                        >
                                            PNG
                                        </button>
                                        <button
                                            onClick={() => downloadAsset('icon', 'PDF')}
                                            className="bg-[#121212] hover:bg-[#3a3a3a] px-6 py-1.5 border border-gray-700/50 hover:border-gray-600 rounded-lg font-medium text-white text-sm transition-all duration-200 cursor-pointer"
                                        >
                                            PDF
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Font Section */}
                        <div className="items-start gap-12 grid lg:grid-cols-2 pb-10 border-gray-800/50 border-b">
                            {/* Font Display */}
                            <div className="flex justify-center items-center bg-[#0a0a0a] p-12 border border-gray-800/50 rounded-2xl h-60">
                                <div className="flex justify-center items-center">
                                    <span className="font-bold text-white text-4xl sm:text-5xl md:text-6xl">
                                        Philosopher
                                    </span>
                                </div>
                            </div>

                            {/* Font Info & Download */}
                            <div className="space-y-6">
                                <div>
                                    <h3 className="mb-4 font-bold text-white text-2xl">Font</h3>
                                    <p className="text-white/70 text-sm leading-relaxed">
                                        The Philosopher Google Font offers an elegant, modern serif style
                                        with balanced curves. It enhances readability while sophistication,
                                        and is ideal for headings, or branding that aims for timeless,
                                        professionalism.
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center space-x-2 text-white/70 text-sm">
                                        <ArrowDownTrayIcon className="w-4 h-4" />
                                        <span>Download</span>
                                        <span className="text-white/50">Regular, Italic, Bold</span>
                                    </div>
                                    <div>
                                        <a
                                            href="https://fonts.google.com/specimen/Philosopher"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-block bg-[#121212] hover:bg-[#3a3a3a] px-6 py-1.5 border border-gray-700/50 hover:border-gray-600 rounded-lg font-medium text-white text-sm transition-all duration-200 cursor-pointer"
                                        >
                                            Google Fonts
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Banners Pack Section */}
                        <div className="items-start gap-12 grid lg:grid-cols-2">
                            <img src='https://play-mafia.sfo3.cdn.digitaloceanspaces.com/bgs/bannerpack.webp' className='border border-gray-800/50 rounded-2xl h-60 object-cover' />

                            {/* Banners Info & Download */}
                            <div className="space-y-6">
                                <div>
                                    <h3 className="mb-4 font-bold text-white text-2xl">Banners pack</h3>
                                    <p className="text-white/70 text-sm leading-relaxed">
                                        Collection of promotional banners featuring the MAFIA brand
                                        with various color schemes and designs. Perfect for social media,
                                        advertising campaigns, and digital marketing materials across
                                        different platforms.
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center space-x-2 text-white/70 text-sm">
                                        <ArrowDownTrayIcon className="w-4 h-4" />
                                        <span>Download</span>
                                        <span className="text-white/50">1920 x 1080 - 4x pcs</span>
                                    </div>
                                    <div>
                                        <button
                                            onClick={() => downloadAsset('banners', 'PNG')}
                                            className="bg-[#121212] hover:bg-[#3a3a3a] px-6 py-1.5 border border-gray-700/50 hover:border-gray-600 rounded-lg font-medium text-white text-sm transition-all duration-200 cursor-pointer"
                                        >
                                            PNG
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
