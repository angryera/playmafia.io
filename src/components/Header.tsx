import { ChevronRightIcon } from '@heroicons/react/24/outline';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { FiLink, FiRadio } from "react-icons/fi";
import { SiBnbchain, SiGitbook, SiDiscord, SiYoutube, SiTelegram } from "react-icons/si";
import { TbDeviceAnalytics } from "react-icons/tb";

export default function Header() {
  return (
    <header className="top-0 right-0 left-0 z-100 fixed px-4 md:px-8 py-4">
      <nav className="flex justify-between items-center mx-auto max-w-7xl">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <img src={`/assets/imgs/logo.png`} alt="Logo" className="w-15 h-15" />
          <span className="font-bold text-2xl tracking-wider">MAFIA</span>
        </div>

        {/* Navigation Menu */}
        <div className="hidden md:flex items-center space-x-8">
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

        <button className="bg-[#151719] hover:bg-[#151719]/80 px-6 py-2 rounded-lg font-semibold transition-all duration-200 cursor-pointer">
          Launch App
        </button>
      </nav>
    </header>
  )
}
