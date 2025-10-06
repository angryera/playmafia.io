import { Button, Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { ChevronRightIcon } from '@heroicons/react/24/outline';
import { FaPlus } from "react-icons/fa6";
import { FiLink, FiRadio } from "react-icons/fi";
import { LuLayoutGrid } from "react-icons/lu";
import { SiBnbchain, SiDiscord, SiGitbook, SiTelegram, SiYoutube } from "react-icons/si";
import { TbDeviceAnalytics } from "react-icons/tb";
import { BsYoutube } from "react-icons/bs";
import { CHAIN_LOGOS_URL } from '../consts/Link';

interface HeaderProps {
  onWatchVideoClick: () => void;
}

export default function Header({ onWatchVideoClick }: HeaderProps) {
  return (
    <header className="top-0 right-0 left-0 z-100 fixed bg-gradient-to-b from-black via-black/80 to-transparent px-4 md:px-8 py-4">
      <nav className="flex justify-between items-center mx-auto max-w-[1440px]">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <img src={`/assets/imgs/logo.png`} alt="Logo" className="border-[#262626] border-2 rounded-full w-20 h-20" />
          <span className="font-bold text-4xl tracking-wider">MAFIA</span>
        </div>

        {/* Navigation Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <button
            onClick={onWatchVideoClick}
            className="flex items-center space-x-1 font-poppins font-normal text-gray-300 hover:text-white transition-colors cursor-pointer"
          >
            <BsYoutube className="fill-[#ea1111] mr-1 w-4 h-4" />
            <span>Watch video</span>
          </button>

          <a href="#" className="flex items-center space-x-1 font-poppins font-normal text-gray-300 hover:text-white transition-colors">
            <SiGitbook className="w-4 h-4" />
            <span>Documentation</span>
          </a>
          <a href="#" className="flex items-center space-x-1 font-poppins font-normal text-gray-300 hover:text-white transition-colors">
            <SiBnbchain className="w-4 h-4" />
            <span>Blockchains</span>
            <ChevronRightIcon className="w-4 h-4 rotate-90" />
          </a>
          <a href="#" className="flex items-center space-x-1 font-poppins font-normal text-gray-300 hover:text-white transition-colors">
            <TbDeviceAnalytics className="w-4 h-4" />
            <span>Analytics</span>
            <ChevronRightIcon className="w-4 h-4 rotate-90" />
          </a>

          <div className="relative">
            <Menu as="div" className="relative">
              <MenuButton className="flex items-center space-x-1 outline-none focus:not-data-focus:outline-none font-poppins font-normal text-gray-300 hover:text-white transition-colors">
                <FiRadio className="w-4 h-4" />
                <span>Social</span>
                <ChevronRightIcon className="w-4 h-4 rotate-90" />
              </MenuButton>

              <MenuItems className="top-full right-0 z-50 absolute bg-white shadow-lg mt-2 py-2 border border-gray-200 rounded-lg focus:outline-none w-56">
                <MenuItem>
                  {({ focus }) => (
                    <a
                      href="#"
                      className={`flex items-center px-4 py-3 text-sm ${focus ? 'bg-gray-50' : ''
                        }`}
                    >
                      <SiDiscord className="mr-3 w-5 h-5 text-[#5865F2]" />
                      <div>
                        <div className="font-semibold text-gray-900">Discord</div>
                        <div className="text-gray-500 text-xs">Community server</div>
                      </div>
                    </a>
                  )}
                </MenuItem>
                <MenuItem>
                  {({ focus }) => (
                    <a
                      href="#"
                      className={`flex items-center px-4 py-3 text-sm ${focus ? 'bg-gray-50' : ''
                        }`}
                    >
                      <SiYoutube className="mr-3 w-5 h-5 text-[#FF0000]" />
                      <div>
                        <div className="font-semibold text-gray-900">Youtube</div>
                        <div className="text-gray-500 text-xs">Streams and videos</div>
                      </div>
                    </a>
                  )}
                </MenuItem>
                <MenuItem>
                  {({ focus }) => (
                    <a
                      href="#"
                      className={`flex items-center px-4 py-3 text-sm ${focus ? 'bg-gray-50' : ''
                        }`}
                    >
                      <SiTelegram className="mr-3 w-5 h-5 text-[#0088CC]" />
                      <div>
                        <div className="font-semibold text-gray-900">Telegram</div>
                        <div className="text-gray-500 text-xs">Official support</div>
                      </div>
                    </a>
                  )}
                </MenuItem>
              </MenuItems>
            </Menu>
          </div>
          <a href="#" className="flex items-center space-x-1 font-poppins font-normal text-gray-300 hover:text-white transition-colors">
            <FiLink className="w-4 h-4" />
            <span>Partners</span>
            <ChevronRightIcon className="w-4 h-4 rotate-90" />
          </a>
        </div>

        <Button className="flex items-center gap-2 space-x-2 bg-gradient-to-b from-[#47a87d] hover:from-[#47a87d]/90 to-[#58d1c9] hover:to-[#58d1c9]/90 px-6 py-2 rounded-lg h-full font-semibold transition-all duration-200 cursor-pointer">
          <FaPlus className="w-4 h-4" />
          New Player
        </Button>

        <div className="relative">
          <Menu as="div" className="relative">
            <MenuButton className="flex items-center gap-2 bg-[#151719] hover:bg-[#151719]/80 px-4 py-2 rounded-lg outline-none focus:not-data-focus:outline-none font-semibold text-[#7b7b7b] transition-all duration-200 cursor-pointer">
              <LuLayoutGrid className="w-4 h-4" />
              Launch App
              <ChevronRightIcon className="w-4 h-4 rotate-90" />
            </MenuButton>

            <MenuItems className="top-full right-0 z-50 absolute bg-[#151719] shadow-2xl mt-2 py-2 rounded-lg focus:outline-none w-40">
              <MenuItem>
                {({ focus }) => (
                  <a
                    href="#"
                    className={`flex items-center gap-2 px-4 py-3 text-sm transition-colors cursor-pointer ${focus ? 'bg-[#2a2d31]' : ''
                      }`}
                  >
                    <img src={`${CHAIN_LOGOS_URL}/bnb.png`} className="size-5" />
                    <div>
                      <div className="font-semibold text-white">BNBChain</div>
                    </div>
                  </a>
                )}
              </MenuItem>
              <MenuItem>
                {({ focus }) => (
                  <a
                    href="#"
                    className={`flex items-center gap-2 px-4 py-3 text-sm transition-colors ${focus ? 'bg-[#2a2d31]' : ''
                      }`}
                  >
                    <img src={`${CHAIN_LOGOS_URL}/pls.png`} className="size-5" />
                    <div>
                      <div className="font-semibold text-white">Pulsechain</div>
                    </div>
                  </a>
                )}
              </MenuItem>
              <MenuItem>
                {({ focus }) => (
                  <a
                    href="#"
                    className={`flex items-center gap-2 px-4 py-3 text-sm transition-colors grayscale-100 cursor-pointer ${focus ? 'bg-[#2a2d31]' : ''}`}
                  >
                    <img src={`${CHAIN_LOGOS_URL}/base.png`} className="size-5" />
                    <div>
                      <div className="font-semibold text-[#666666]">Base</div>
                    </div>
                  </a>
                )}
              </MenuItem>
              <MenuItem>
                {({ focus }) => (
                  <a
                    href="#"
                    className={`flex items-center gap-2 px-4 py-3 text-sm transition-colors  grayscale-100 cursor-pointer ${focus ? 'bg-[#2a2d31]' : ''
                      }`}
                  >
                    <img src={`${CHAIN_LOGOS_URL}/monad.png`} className="size-5" />
                    <div>
                      <div className="font-semibold text-[#666666]">Monad</div>
                    </div>
                  </a>
                )}
              </MenuItem>
            </MenuItems>
          </Menu>
        </div>
      </nav>
    </header>
  )
}
