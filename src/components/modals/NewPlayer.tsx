import { useState, useEffect } from 'react';
import { XMarkIcon, ChevronDownIcon, CheckIcon } from '@heroicons/react/24/outline';
import { Listbox, ListboxButton, ListboxOptions, ListboxOption, Field, Input, Checkbox } from '@headlessui/react';
import { CHAIN_LOGOS_URL } from '../../consts/Link';
import { findFlagUrlByIso2Code } from 'country-flags-svg-v2';
import { useWallet } from '../../hooks/useWallet';
import TermsOfService from './TermsOfService';

// Analytics type declarations
declare global {
  interface Window {
    gtag?: (command: string, targetId: string, config?: Record<string, unknown>) => void;
    analytics?: {
      track: (event: string, properties?: Record<string, unknown>) => void;
    };
  }
}

interface NewPlayerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NewPlayer({ isOpen, onClose }: NewPlayerProps) {
  const [selectedBlockchain, setSelectedBlockchain] = useState<{ id: string, name: string, logo: string, disabled?: boolean } | null>(null);
  const [characterName, setCharacterName] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<{ id: string, name: string, flag: string } | null>(null);
  const [selectedGender, setSelectedGender] = useState<{ id: string, name: string } | null>(null);
  const [referralCode, setReferralCode] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);

  // Wallet connection
  const { isConnected, isConnecting, connectWallet } = useWallet();

  const blockchainOptions = [
    { id: 'bnb', name: 'BNB Chain', logo: `${CHAIN_LOGOS_URL}/bnb.png` },
    { id: 'pulsechain', name: 'Pulsechain', logo: `${CHAIN_LOGOS_URL}/pls.png` },
    { id: 'base', name: 'BASE (Coming Soon)', logo: `${CHAIN_LOGOS_URL}/base.png`, disabled: true },
    { id: 'monad', name: 'Monad (Coming Soon)', logo: `${CHAIN_LOGOS_URL}/monad.png`, disabled: true },
  ];

  const countryOptions = [
    { id: 'us', name: 'United States', flag: findFlagUrlByIso2Code('US') },
    { id: 'gb', name: 'United Kingdom', flag: findFlagUrlByIso2Code('GB') },
    { id: 'ca', name: 'Canada', flag: findFlagUrlByIso2Code('CA') },
    { id: 'au', name: 'Australia', flag: findFlagUrlByIso2Code('AU') },
    { id: 'de', name: 'Germany', flag: findFlagUrlByIso2Code('DE') },
    { id: 'fr', name: 'France', flag: findFlagUrlByIso2Code('FR') },
    { id: 'jp', name: 'Japan', flag: findFlagUrlByIso2Code('JP') },
    { id: 'kr', name: 'South Korea', flag: findFlagUrlByIso2Code('KR') },
    { id: 'other', name: 'Other', flag: '🌐' },
  ];

  const genderOptions = [
    { id: 'male', name: 'Male' },
    { id: 'female', name: 'Female' },
  ];

  // Disable body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      // Save current scroll position
      const scrollY = window.scrollY;

      // Apply styles to prevent scrolling
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';

      return () => {
        // Restore scroll position and re-enable scrolling
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        document.body.style.overflow = '';
        window.scrollTo(0, scrollY);
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isConnected || !selectedBlockchain || !characterName || !selectedCountry || !selectedGender || !acceptTerms) {
      return;
    }
    // Handle form submission
    console.log('Creating new player:', {
      blockchain: selectedBlockchain.id,
      name: characterName,
      country: selectedCountry.id,
      gender: selectedGender.id,
      referralCode: referralCode || null
    });
    onClose();
  };

  const handleConnectWallet = () => {
    connectWallet();
  };

  return (
    <>
      <div className="z-[9999] fixed inset-0 overflow-hidden">
        <div className="flex justify-center items-center min-h-full">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal Content */}
          <div className="relative flex shadow-2xl border-[#262626] border-2 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
            {/* Left Side - Image */}
            <div className="relative w-1/2 min-h-[480px]">
              <img
                src="https://play-mafia.sfo3.cdn.digitaloceanspaces.com/bgs/riding-donkey.jpg"
                alt="Character riding donkey"
                className="w-full h-full object-cover"
              />
              {/* Free to play badge */}
              <div className="top-6 left-6 absolute bg-black/80 backdrop-blur-sm px-4 py-2 rounded-full">
                <div className="flex items-center space-x-2">
                  <img src={'/assets/imgs/icons/currency.png'} className="mr-3 w-5 h-5" />
                  <span className="font-medium text-white text-sm">Free to play</span>
                </div>
              </div>
            </div>

            {/* Right Side - Form */}
            <div className="relative flex flex-col justify-center bg-[#191919] p-12 w-1/2">
              {/* Close button */}
              <button
                onClick={onClose}
                className="top-6 right-6 absolute text-gray-400 hover:text-white transition-colors"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>

              {/* Form Content */}
              <div className="space-y-8">
                <div className="text-center">
                  <p className="mb-2 text-gray-400 text-sm">Get ready for your journey</p>
                  <h2 className="font-bold text-white text-3xl">Who will you become ?</h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Blockchain Selection */}
                  <Field>
                    <Listbox value={selectedBlockchain} onChange={setSelectedBlockchain}>
                      <div className="relative">
                        <ListboxButton className="bg-[#020202] px-4 py-3 pl-10 rounded-lg focus:outline-none w-full text-white text-sm text-left transition-colors cursor-pointer">
                          <div className="flex items-center">
                            {selectedBlockchain ? (
                              <>
                                <img src={selectedBlockchain.logo} alt={selectedBlockchain.name} className="mr-3 w-5 h-5" />
                                <span className="text-white">{selectedBlockchain.name}</span>
                              </>
                            ) : (
                              <span className="text-gray-500">Select blockchain</span>
                            )}
                          </div>
                          <img src="/assets/imgs/icons/new-player/chains.png" alt="Blockchain" className="top-1/2 left-3 absolute w-4 h-4 -translate-y-1/2 transform" />
                          <ChevronDownIcon className="top-1/2 right-3 absolute w-5 h-5 text-gray-400 -translate-y-1/2 pointer-events-none transform" />
                        </ListboxButton>

                        <ListboxOptions className="z-[9999] absolute bg-[#020202] shadow-lg mt-1 rounded-lg focus:outline-none w-full max-h-60 overflow-auto">
                          {blockchainOptions.map((option) => (
                            <ListboxOption
                              key={option.id}
                              value={option}
                              disabled={option.disabled}
                              className={({ focus, selected, disabled }) =>
                                `relative cursor-pointer select-none py-3 px-4 text-sm transition-colors ${disabled
                                  ? 'text-gray-500 cursor-not-allowed'
                                  : focus
                                    ? 'bg-gray-600 text-white'
                                    : 'text-white hover:bg-gray-700'
                                } ${selected ? 'bg-gray-600' : ''}`
                              }
                            >
                              {({ selected }) => (
                                <div className="flex justify-between items-center">
                                  <div className="flex items-center">
                                    <img src={option.logo} alt={option.name} className={`w-5 h-5 mr-3 ${option.disabled ? 'grayscale' : ''}`} />
                                    <span className={selected ? 'font-medium' : 'font-normal'}>
                                      {option.name}
                                    </span>
                                  </div>
                                  {selected && (
                                    <CheckIcon className="w-4 h-4 text-green-500" />
                                  )}
                                </div>
                              )}
                            </ListboxOption>
                          ))}
                        </ListboxOptions>
                      </div>
                    </Listbox>
                  </Field>

                  {/* Character Name */}
                  <Field>
                    <div className="relative">
                      <Input
                        type="text"
                        value={characterName}
                        onChange={(e) => setCharacterName(e.target.value)}
                        placeholder="Type character name"
                        className="bg-[#020202] px-4 py-3 pl-10 rounded-lg focus:outline-none w-full text-white text-sm transition-colors placeholder-gray-500"
                        maxLength={20}
                      />
                      <img src="/assets/imgs/icons/new-player/user.png" alt="User" className="top-1/2 left-3 absolute w-4 h-4 -translate-y-1/2 transform" />
                    </div>
                  </Field>

                  {/* Country Selection */}
                  <Field>
                    <Listbox value={selectedCountry} onChange={setSelectedCountry}>
                      <div className="relative">
                        <ListboxButton className="bg-[#020202] px-4 py-3 pl-10 rounded-lg focus:outline-none w-full text-white text-sm text-left transition-colors cursor-pointer">
                          <div className="flex items-center">
                            {selectedCountry ? (
                              <>
                                {selectedCountry.id === 'other' ? (
                                  <span className="mr-3 text-lg">{selectedCountry.flag}</span>
                                ) : (
                                  <img src={selectedCountry.flag} alt={selectedCountry.name} className="mr-3 w-5 h-5" />
                                )}
                                <span className="text-white">{selectedCountry.name}</span>
                              </>
                            ) : (
                              <span className="text-gray-500">Select country</span>
                            )}
                          </div>
                          <img src="/assets/imgs/icons/new-player/globe.png" alt="Country" className="top-1/2 left-3 absolute w-4 h-4 -translate-y-1/2 transform" />
                          <ChevronDownIcon className="top-1/2 right-3 absolute w-5 h-5 text-gray-400 -translate-y-1/2 pointer-events-none transform" />
                        </ListboxButton>
                        <ListboxOptions className="z-[9999] absolute bg-[#020202] shadow-lg mt-1 rounded-lg focus:outline-none w-full max-h-50 overflow-auto">
                          {countryOptions.map((option) => (
                            <ListboxOption
                              key={option.id}
                              value={option}
                              className={({ focus, selected }) =>
                                `relative cursor-pointer select-none py-3 px-4 text-sm transition-colors ${focus ? 'bg-gray-600 text-white' : 'text-white hover:bg-gray-700'
                                } ${selected ? 'bg-gray-600' : ''}`
                              }
                            >
                              {({ selected }) => (
                                <div className="flex justify-between items-center">
                                  <div className="flex items-center">
                                    {option.id === 'other' ? (
                                      <span className="mr-3 text-lg">{option.flag}</span>
                                    ) : (
                                      <img src={option.flag} alt={option.name} className="mr-3 w-5 h-5" />
                                    )}
                                    <span className={selected ? 'font-medium' : 'font-normal'}>
                                      {option.name}
                                    </span>
                                  </div>
                                  {selected && (
                                    <CheckIcon className="w-4 h-4 text-green-500" />
                                  )}
                                </div>
                              )}
                            </ListboxOption>
                          ))}
                        </ListboxOptions>
                      </div>
                    </Listbox>
                  </Field>

                  {/* Gender Selection */}
                  <Field>
                    <Listbox value={selectedGender} onChange={setSelectedGender}>
                      <div className="relative">
                        <ListboxButton className="bg-[#020202] px-4 py-3 pl-10 rounded-lg focus:outline-none w-full text-white text-sm text-left transition-colors cursor-pointer">
                          <span className={selectedGender ? 'text-white' : 'text-gray-500'}>
                            {selectedGender ? selectedGender.name : 'Select gender'}
                          </span>
                          <img src="/assets/imgs/icons/new-player/gender.png" alt="Gender" className="top-1/2 left-3 absolute w-4 h-4 -translate-y-1/2 transform" />
                          <ChevronDownIcon className="top-1/2 right-3 absolute w-5 h-5 text-gray-400 -translate-y-1/2 pointer-events-none transform" />
                        </ListboxButton>
                        <ListboxOptions className="z-[9999] absolute bg-[#020202] shadow-lg mt-1 rounded-lg focus:outline-none w-full max-h-60 overflow-auto">
                          {genderOptions.map((option) => (
                            <ListboxOption
                              key={option.id}
                              value={option}
                              className={({ focus, selected }) =>
                                `relative cursor-pointer select-none py-3 px-4 text-sm transition-colors ${focus ? 'bg-gray-600 text-white' : 'text-white hover:bg-gray-700'
                                } ${selected ? 'bg-gray-600' : ''}`
                              }
                            >
                              {({ selected }) => (
                                <div className="flex justify-between items-center">
                                  <span className={selected ? 'font-medium' : 'font-normal'}>
                                    {option.name}
                                  </span>
                                  {selected && (
                                    <CheckIcon className="w-4 h-4 text-green-500" />
                                  )}
                                </div>
                              )}
                            </ListboxOption>
                          ))}
                        </ListboxOptions>
                      </div>
                    </Listbox>
                  </Field>

                  {/* Referral Section */}
                  <div className="space-y-3">
                    <div className="flex gap-3">
                      {/* Referral Code Input */}
                      <Field className="flex-1">
                        <div className="relative">
                          <Input
                            type="text"
                            value={referralCode}
                            onChange={(e) => setReferralCode(e.target.value.toUpperCase())}
                            placeholder="Enter referral code"
                            className="bg-[#020202] px-4 py-3 pl-10 rounded-lg focus:outline-none w-full text-white text-sm transition-colors placeholder-gray-500"
                            maxLength={10}
                          />
                          <img src="/assets/imgs/icons/new-player/social-network.png" alt="Referral" className="top-1/2 left-3 absolute w-4 h-4 -translate-y-1/2 transform" />
                        </div>
                      </Field>

                      {/* Credits Display */}
                      <div className="flex items-center bg-[#020202] px-4 py-3 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <img src="/assets/imgs/icons/helperitem.png" alt="Credits" className="w-4 h-4" />
                          <span className="font-medium text-green-400 text-sm whitespace-nowrap">50 credits</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Wallet Connection Section */}
                  <div className="flex justify-between items-center space-y-4">
                    {/* Terms Checkbox */}
                    <Field className="flex justify-center items-center gap-1 mb-0">
                      <Checkbox
                        checked={acceptTerms}
                        onChange={setAcceptTerms}
                        className="group block bg-[#2a2a2a] data-[checked]:bg-green-500 border border-gray-600 data-[checked]:border-green-500 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-[#191919] focus-visible:ring-offset-2 size-4"
                      >
                        <CheckIcon className="hidden group-data-[checked]:block size-3" />
                      </Checkbox>

                      <label className="text-gray-300 text-xs whitespace-nowrap">
                        I accept the{' '}
                        <button
                          type="button"
                          className="text-green-400 hover:text-green-300 underline"
                          onClick={() => {
                            setIsTermsModalOpen(true);

                            // Analytics tracking for Terms & Conditions modal opening
                            if (typeof window !== 'undefined' && window.gtag) {
                              window.gtag('event', 'modal_open', {
                                event_category: 'engagement',
                                event_label: 'terms_of_service_from_new_player',
                                value: 1
                              });
                            }

                            // Alternative analytics tracking (if using other services)
                            if (typeof window !== 'undefined' && window.analytics) {
                              window.analytics.track('Terms Modal Opened', {
                                source: 'new_player_popup',
                                modal_type: 'terms_of_service'
                              });
                            }
                          }}
                        >
                          Terms & Conditions
                        </button>
                      </label>
                    </Field>

                    {/* Wallet Connection Status */}
                    <div className="flex justify-center items-center gap-1">
                      <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
                      <span className={`text-xs whitespace-nowrap ${isConnected ? 'text-green-400' : 'text-red-400'}`}>
                        {isConnected ? 'Wallet connected' : 'Wallet not connected'}
                      </span>
                    </div>
                  </div>

                  {/* Action Button */}
                  {!isConnected ? (
                    <button
                      type="button"
                      onClick={handleConnectWallet}
                      disabled={isConnecting || !acceptTerms}
                      className="bg-gradient-to-r from-green-500 hover:from-green-600 disabled:from-gray-600 to-green-600 hover:to-green-700 disabled:to-gray-700 px-6 py-3 rounded-lg w-full font-semibold text-white transition-all duration-200 cursor-pointer disabled:cursor-not-allowed"
                    >
                      {isConnecting ? 'Connecting...' : 'Connect wallet'}
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={!selectedBlockchain || !characterName || !selectedCountry || !selectedGender || !acceptTerms}
                      className="bg-gradient-to-r from-green-500 hover:from-green-600 disabled:from-gray-600 to-green-600 hover:to-green-700 disabled:to-gray-700 px-6 py-3 rounded-lg w-full font-semibold text-white transition-all duration-200 cursor-pointer disabled:cursor-not-allowed"
                    >
                      Create player
                    </button>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Terms of Service Modal - shown on top of NewPlayer modal */}
      <TermsOfService
        isOpen={isTermsModalOpen}
        onClose={() => {
          setIsTermsModalOpen(false);

          // Analytics tracking for Terms & Conditions modal closing
          if (typeof window !== 'undefined' && window.gtag) {
            window.gtag('event', 'modal_close', {
              event_category: 'engagement',
              event_label: 'terms_of_service_from_new_player',
              value: 1
            });
          }

          if (typeof window !== 'undefined' && window.analytics) {
            window.analytics.track('Terms Modal Closed', {
              source: 'new_player_popup',
              modal_type: 'terms_of_service'
            });
          }
        }}
      />
    </>
  );
}