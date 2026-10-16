import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react';
import { ArrowRightIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';
import { PROFILE_CREATION_URLS } from '../../configs/Endpoint';
import { BLOCKCHAIN_OPTIONS } from '../../consts/Blockchain';

interface ChooseChainProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ChooseChain({ isOpen, onClose }: ChooseChainProps) {
  const [selectedChain, setSelectedChain] = useState<string | null>(null);
  const availableChains = BLOCKCHAIN_OPTIONS.filter(chain => !chain.disabled && PROFILE_CREATION_URLS[chain.id]);

  const handleClose = () => {
    setSelectedChain(null);
    onClose();
  };

  const handleContinue = () => {
    if (!selectedChain) return;

    const destination = new URL(PROFILE_CREATION_URLS[selectedChain]);
    const referralCode = new URLSearchParams(window.location.search).get('ref');
    if (referralCode) destination.searchParams.set('ref', referralCode);

    window.location.assign(destination.toString());
  };

  return (
    <Dialog open={isOpen} onClose={handleClose} className="relative z-[9999]">
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" aria-hidden="true" />
      <div className="fixed inset-0 flex items-center justify-center p-3 sm:p-6">
        <DialogPanel className="relative flex w-full max-w-3xl flex-col overflow-y-auto rounded-2xl border-2 border-[#262626] bg-[#191919] shadow-2xl max-h-[calc(100dvh-1.5rem)] md:min-h-[460px] md:flex-row md:overflow-hidden">
          <div className="relative h-32 shrink-0 overflow-hidden bg-[#101010] md:h-auto md:w-[40%]">
            <img
              src="/assets/imgs/landing/infobg_mobile.png"
              alt=""
              className="absolute inset-0 h-full w-full object-cover object-top md:object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/15" aria-hidden="true" />
            <div className="absolute bottom-4 left-5 flex items-center gap-2 text-white md:bottom-7 md:left-7">
              <img src="/assets/imgs/logo.png" alt="" className="h-7 w-7 rounded-full md:h-9 md:w-9" />
              <span className="font-alata text-sm tracking-[0.2em] md:text-base">MAFIA</span>
            </div>
          </div>

          <div className="relative flex flex-1 flex-col justify-center px-5 pb-6 pt-7 sm:px-9 sm:pb-9 sm:pt-9 md:px-10 md:py-12">
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close"
              className="absolute right-4 top-4 rounded-full bg-black/50 p-1.5 text-gray-400 transition-colors hover:bg-black/70 hover:text-white focus-visible:outline-2 focus-visible:outline-green-400 cursor-pointer sm:right-5 sm:top-5"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>

            <div className="pr-7">
              <p className="font-alata text-xs uppercase tracking-[0.18em] text-[#58d1c9]">New player</p>
              <DialogTitle className="mt-2 text-3xl font-bold text-white sm:text-4xl">Choose your chain</DialogTitle>
              <p className="mt-2 text-sm leading-6 text-gray-400">Select where you want to create your profile.</p>
            </div>

            <fieldset className="mt-7 space-y-3">
              <legend className="sr-only">Blockchain</legend>
              {availableChains.map(chain => (
                <label
                  key={chain.id}
                  className={`flex w-full items-center gap-4 rounded-lg border px-4 py-3.5 transition-colors focus-within:ring-2 focus-within:ring-green-500 cursor-pointer ${selectedChain === chain.id ? 'border-[#2fab75] bg-[#10241c]' : 'border-[#343434] bg-[#020202] hover:border-[#666]'}`}
                >
                  <input
                    type="radio"
                    name="chain"
                    value={chain.id}
                    checked={selectedChain === chain.id}
                    onChange={() => setSelectedChain(chain.id)}
                    className="sr-only"
                  />
                  <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#333] bg-[#1d1d1d]">
                    <img src={chain.logo} alt="" className="h-8 w-8 object-contain" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-white">{chain.name}</span>
                    <span className="block truncate font-alata text-xs text-gray-500">{new URL(PROFILE_CREATION_URLS[chain.id]).host}</span>
                  </span>
                  <span aria-hidden="true" className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${selectedChain === chain.id ? 'border-[#2fab75]' : 'border-gray-600'}`}>
                    {selectedChain === chain.id && <span className="h-2.5 w-2.5 rounded-full bg-[#2fab75]" />}
                  </span>
                </label>
              ))}
            </fieldset>

            <button
              type="button"
              onClick={handleContinue}
              disabled={!selectedChain}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#333] px-6 py-3 font-semibold text-gray-500 transition-all enabled:bg-gradient-to-r enabled:from-[#2fab75] enabled:to-[#45b796] enabled:text-white enabled:hover:brightness-110 enabled:cursor-pointer disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400"
            >
              Continue to create profile
              <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
