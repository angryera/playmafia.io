import { Checkbox, Field, Input, Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react';
import { CheckIcon, ChevronDownIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { countries } from 'country-flags-svg-v2';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { GrPowerReset } from "react-icons/gr";
import { IoMdFemale, IoMdMale } from "react-icons/io";
import { useSwitchChain } from 'wagmi';
import { useSearchParams } from 'react-router-dom';


import { FEMALE_AVATAR_COUNT, MALE_AVATAR_COUNT } from '../../configs/Avatar';
import { AVATAR_BASE_URL } from '../../configs/Link';
import type { BlockchainOption } from '../../consts/Blockchain';
import { BLOCKCHAIN_OPTIONS } from '../../consts/Blockchain';

import { useWallet } from '../../hooks/useWallet';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { clearProfiles, createProfileAction, getAddressFromReferralCode, getProfileNames, getUserBoughtTicket, getUserTicketId, registerProfile, signProfile } from '../../store/slices/profileSlice';

import { MAFIA_SITE_URLS } from '../../configs/Endpoint';
import '../../types/analytics';
import TermsOfService from './TermsOfService';

// Configuration constants
const MAX_PROFILE_NAME_LEN = 14;
const DEAD_ADDRESS = '0x0000000000000000000000000000000000000000';

interface NewPlayerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NewPlayer({ isOpen, onClose }: NewPlayerProps) {
  // Redux hooks
  const dispatch = useAppDispatch();
  const { profiles } = useAppSelector((state) => state.profile);

  // Wallet connection
  const { address, isConnected, isConnecting, connectWallet, disconnectWallet } = useWallet();
  const { switchChain } = useSwitchChain()

  // URL search params for referral code
  const [searchParams] = useSearchParams();

  const [selectedBlockchain, setSelectedBlockchain] = useState<BlockchainOption | null>(null);
  const [characterName, setCharacterName] = useState('');
  const [validationMessage, setValidationMessage] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<{ id: string, name: string } | null>(null);
  const [selectedGender, setSelectedGender] = useState<{ id: number, name: string, icon: React.ComponentType<{ className?: string }>, iconColor: string } | null>(null);
  const [avatarNumber, setAvatarNumber] = useState<number>(0);
  const [isAvatarLoading, setIsAvatarLoading] = useState(false);
  const [referralCode, setReferralCode] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);

  const [referralAddress, setReferralAddress] = useState<string>(DEAD_ADDRESS);

  const [isReferralEnabled] = useState(true);

  // Generate random avatar number based on gender
  const generateRandomAvatar = (gender: number) => {
    if (gender === 0) {
      return Math.floor(Math.random() * MALE_AVATAR_COUNT);
    } else if (gender === 1) {
      return Math.floor(Math.random() * FEMALE_AVATAR_COUNT);
    }
    return 0;
  };

  // Generate avatar URL
  const getAvatarUrl = () => {
    if (selectedGender) {
      return `${AVATAR_BASE_URL}/${selectedGender.name.toLowerCase()}/original/${avatarNumber + 1}.png`;
    }
    return "https://play-mafia.sfo3.cdn.digitaloceanspaces.com/bgs/riding-donkey.jpg"; // fallback
  };

  // Check if wallet already has a profile on this chain
  const existingProfile = profiles.find(
    profile => address && profile.address.toLowerCase() === address.toLowerCase() && profile.imageId >= 0
  );

  // Check for duplicate names
  const checkDuplicated = (name: string) => {
    const profileNames = profiles.map(profile => profile.name.toLowerCase());
    const isDuplicate = profileNames.includes(name.toLowerCase());
    if (isDuplicate) {
      setValidationMessage("This profile name is already taken.");
    }
    return isDuplicate;
  };

  // Handle profile name validation
  const handleProfileNameChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    let value = event.target.value;

    if (value.length === 0) {
      setCharacterName(value);
      setValidationMessage('');
      return;
    } else {
      value = value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();

      const regex = /^[A-Z][a-z]*$/;

      if (value.length > MAX_PROFILE_NAME_LEN) {
        setValidationMessage(
          `Maximum Profile name length is ${MAX_PROFILE_NAME_LEN} letters`
        );
        return;
      }

      if (regex.test(value)) {
        setCharacterName(value);
        if (checkDuplicated(value)) return;

        setValidationMessage("");
      } else {
        setValidationMessage("Profile name must consist only of letters.");
      }
    }
  };

  const countryOptions = countries.map(country => ({
    id: country.iso2.toLowerCase(),
    name: country.name
  }));

  const genderOptions = [
    { id: 0, name: 'Male', icon: IoMdMale, iconColor: 'text-blue-500' },
    { id: 1, name: 'Female', icon: IoMdFemale, iconColor: 'text-pink-500' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isConnected || !selectedBlockchain || !characterName || !selectedCountry || !selectedGender || !acceptTerms || !!validationMessage) {
      return;
    }

    handleProfileCreation();
  };

  const createSignMsg = (
    ticketId: number,
    country: string,
    address: string,
    gender: number,
    imageId: number
  ) => {
    if (!selectedBlockchain) return;
    const genderStr = gender === 0 ? "Male" : "Female";
    const domain = MAFIA_SITE_URLS[selectedBlockchain.id];
    return {
      ticketId,
      country,
      address,
      gender: genderStr,
      domain: domain,
      uri: `https://${domain}`,
      imageId: imageId,
    };
  };

  const registerUserProfile = async ({
    signature,
    signMsg,
  }: {
    signature: string;
    signMsg: {
      ticketId: number;
      country: string;
      address: string;
      gender: string;
      domain: string;
      uri: string;
      imageId: number;
    };
  }) => {
    try {
      await dispatch(registerProfile({ signature, signMsg, chain: selectedBlockchain?.id || '' })).unwrap();

      toast.success('Profile registered successfully');

      setTimeout(() => {
        if (selectedBlockchain) {
          window.open(`${MAFIA_SITE_URLS[selectedBlockchain.id]}/profile/${characterName}`, '_blank');
        }
      }, 3000);

      onClose();
    } catch (error) {
      toast.error('Error occurred while registering profile, please try again later.');
      throw error;
    };
  };

  const handleProfileCreation = async () => {
    if (!address) return;
    if (!selectedBlockchain) return;

    let userTicketId = await dispatch(getUserTicketId({ chain: selectedBlockchain.id, account: address })).unwrap();
    const bought = await dispatch(getUserBoughtTicket({ chain: selectedBlockchain.id, account: address })).unwrap();

    // Register profile
    const registerProfile = () => {
      const signMsg = createSignMsg(
        userTicketId,
        selectedCountry?.name || 'United States',
        address,
        selectedGender?.id || 0,
        avatarNumber
      );

      if (!signMsg) return;

      dispatch(signProfile({ signMsg: JSON.stringify(signMsg) }))
        .unwrap()
        .then(async (signature: string) => {
          await registerUserProfile({ signature, signMsg });
        })
        .catch((error: Error) => {
          toast.error('Error occurred while signing profile, please try again later.');
          throw error;
        });
    };

    // Purchase Ticket
    const createProfile = () => {
      dispatch(createProfileAction({
        referralAddress,
        chain: selectedBlockchain.id,
        account: address,
        name: characterName,
      })).unwrap().then(() => {
        const checkTicket = async () => {
          userTicketId = await dispatch(getUserTicketId({ chain: selectedBlockchain.id, account: address })).unwrap();
          if (userTicketId !== 0) {
            registerProfile();
          } else {
            setTimeout(checkTicket, 3000); // Retry after 3 seconds if still 0
          }
        };

        checkTicket();
      }).catch((error) => {
        toast.error('Error occurred while creating profile, please try again later.');
        throw error;
      });
    };

    // User hasn't purchased tickets, create profile first
    if (!bought) {
      createProfile();
    } else {
      registerProfile();
    }
  };

  const handleConnectWallet = () => {
    connectWallet();
  };

  const handleAvatarLoad = () => {
    setIsAvatarLoading(false);
  };

  const handleAvatarError = () => {
    setIsAvatarLoading(false);
  };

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

  // Fetch profile names when blockchain changes
  useEffect(() => {
    if (isOpen && selectedBlockchain && !selectedBlockchain.disabled) {
      dispatch(clearProfiles());
      dispatch(getProfileNames(selectedBlockchain.id));
    }
  }, [isOpen, selectedBlockchain, dispatch]);

  // Update avatar when gender changes
  useEffect(() => {
    if (selectedGender) {
      setIsAvatarLoading(true);
      setAvatarNumber(generateRandomAvatar(selectedGender.id));
    }
  }, [selectedGender]);

  useEffect(() => {
    if (selectedBlockchain) {
      switchChain({ chainId: selectedBlockchain.chainId });
    }
  }, [selectedBlockchain, switchChain]);

  useEffect(() => {
    if (existingProfile) {
      setCharacterName(existingProfile.name);
      setAvatarNumber(existingProfile.imageId);
    }
  }, [existingProfile])

  // Extract referral code from URL query parameter
  useEffect(() => {
    if (isOpen) {
      const refParam = searchParams.get('ref');
      if (refParam) {
        setReferralCode(refParam.toUpperCase());
      }
    }
  }, [isOpen, searchParams]);

  // Fetch referral address when referral code or blockchain changes
  useEffect(() => {
    if (!selectedBlockchain?.id) {
      // If no blockchain selected, use dead address
      setReferralAddress(DEAD_ADDRESS);
      return;
    }

    // Debounce the API call to avoid too many requests while typing
    const timeoutId = setTimeout(() => {
      if (referralCode && referralCode.trim()) {
        dispatch(getAddressFromReferralCode({ chainId: selectedBlockchain.id, referralCode: referralCode.trim() }))
          .unwrap()
          .then((data: { address: string }) => {
            setReferralAddress(data.address);
          })
          .catch(() => {
            // If referral code is invalid, use dead address
            setReferralAddress(DEAD_ADDRESS);
          });
      } else {
        // If no referral code, use dead address
        setReferralAddress(DEAD_ADDRESS);
      }
    }, 500); // 500ms debounce delay

    // Cleanup function to cancel the timeout if referralCode or selectedBlockchain changes
    return () => {
      clearTimeout(timeoutId);
    };
  }, [referralCode, selectedBlockchain, dispatch]);

  if (!isOpen) return null;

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
          <div className="relative flex md:flex-row flex-col shadow-2xl mx-4 md:mx-0 border-[#262626] border-2 rounded-2xl w-full max-w-4xl max-h-[95vh] md:max-h-[90vh] overflow-hidden">
            {/* Close button - positioned relative to entire modal */}
            <button
              onClick={onClose}
              className="top-4 md:top-6 right-4 md:right-6 z-20 absolute bg-black/50 hover:bg-black/70 p-1 rounded-full text-gray-400 hover:text-white transition-colors"
            >
              <XMarkIcon className="w-5 md:w-6 h-5 md:h-6" />
            </button>

            {/* Top/Left Side - Image */}
            <div className="relative w-full md:w-1/2 h-[40vh] md:h-auto md:min-h-[480px]">
              {/* Character avatar */}
              <img
                src={getAvatarUrl()}
                alt={selectedGender ? `${selectedGender.name} character avatar` : "Character avatar"}
                className="w-full h-full object-cover object-top sm:object-center"
                onLoad={handleAvatarLoad}
                onError={handleAvatarError}
              />

              {/* Loading skeleton */}
              {isAvatarLoading && (
                <div className="absolute inset-0 bg-[#000000] opacity-0 animate-pulse">
                  <div className="flex flex-col justify-center items-center w-full h-full">
                  </div>
                </div>
              )}

              {/* Avatar regenerate button */}
              {selectedGender && (
                <button
                  type="button"
                  onClick={() => {
                    setIsAvatarLoading(true);
                    setAvatarNumber(generateRandomAvatar(selectedGender.id));
                  }}
                  disabled={isAvatarLoading}
                  className="bottom-4 md:bottom-6 left-[50%] absolute flex items-center gap-2 bg-black/80 hover:bg-black/90 disabled:opacity-50 shadow-2xl backdrop-blur-sm px-4 py-2.5 rounded-full text-white text-base transition-colors -translate-x-1/2 cursor-pointer disabled:cursor-not-allowed transform"
                >
                  <GrPowerReset className={`w-4 h-4 text-[#2fab75] ${isAvatarLoading ? 'animate-spin' : ''}`} />
                  {isAvatarLoading ? 'Loading...' : 'New Avatar'}
                </button>
              )}

              {/* Free to play badge */}
              <div className="top-4 md:top-6 left-4 md:left-6 absolute bg-black/80 backdrop-blur-sm px-3 md:px-4 py-2 rounded-full">
                <div className="flex items-center space-x-2">
                  <img src={'/assets/imgs/icons/currency.png'} className="mr-2 md:mr-3 w-4 md:w-5 h-4 md:h-5" />
                  <span className="font-medium text-white text-xs md:text-sm">Free to play</span>
                </div>
              </div>

              {/* Existing Profile Warning Overlay */}
              {isConnected && existingProfile && (
                <div className="absolute inset-0 flex justify-center items-center bg-black/85 backdrop-blur-md p-3 md:p-6">
                  <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 shadow-2xl p-4 md:p-8 border-2 border-yellow-500/50 rounded-xl md:rounded-2xl w-full max-w-sm">
                    <div className="flex flex-col items-center space-y-3 md:space-y-4 text-center">
                      {/* Title */}
                      <div className="space-y-1.5 md:space-y-2">
                        <div className="flex justify-center items-center gap-2">
                          <svg className="flex-shrink-0 w-6 md:w-7 h-6 md:h-7 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                          <h3 className="font-bold text-yellow-400 text-lg md:text-2xl">Profile Exists!</h3>
                        </div>
                        <p className="text-white/90 text-xs md:text-base">
                          This wallet already has a profile on
                        </p>
                        <p className="font-semibold text-yellow-300 text-sm md:text-lg">
                          {selectedBlockchain?.name || 'this chain'}
                        </p>
                      </div>

                      {/* Profile Name Badge */}
                      <div className="bg-white/10 backdrop-blur-sm px-3 md:px-4 py-1.5 md:py-2 border border-white/20 rounded-lg w-full max-w-xs">
                        <p className="mb-0.5 md:mb-1 text-[10px] text-white/70 md:text-xs uppercase tracking-wider">Profile Name</p>
                        <p className="font-bold text-white text-base md:text-lg truncate">{existingProfile.name}</p>
                      </div>

                      {/* Message */}
                      <p className="px-2 md:px-0 text-[12px] text-white/80 md:text-sm">
                        Please disconnect and use a different wallet, or go to your existing profile.
                      </p>

                      {/* Action Buttons */}
                      <div className="flex flex-col gap-2 md:gap-3 pt-1 md:pt-2 w-full">
                        <button
                          type="button"
                          onClick={() => {
                            if (!selectedBlockchain) return;
                            window.open(`${MAFIA_SITE_URLS[selectedBlockchain.id]}/profile/${existingProfile.name}`, '_blank');
                            onClose();
                          }}
                          className="bg-gradient-to-r from-blue-500 hover:from-blue-600 to-blue-600 hover:to-blue-700 shadow-lg hover:shadow-xl px-4 md:px-6 py-2.5 md:py-3 rounded-lg w-full font-semibold text-white text-xs md:text-base transition-all duration-200 cursor-pointer"
                        >
                          Go to Profile
                        </button>
                        <button
                          type="button"
                          onClick={disconnectWallet}
                          className="bg-white/10 hover:bg-white/20 px-4 md:px-6 py-2.5 md:py-3 border border-white/30 hover:border-white/50 rounded-lg w-full font-semibold text-white text-xs md:text-base transition-all duration-200 cursor-pointer"
                        >
                          Disconnect Wallet
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom/Right Side - Form */}
            <div className="relative flex flex-col justify-center bg-[#191919] p-6 md:p-12 w-full md:w-1/2 overflow-y-auto">
              {/* Form Content */}
              <div className="space-y-4 md:space-y-8">
                <div className="text-center">
                  <p className="mb-2 text-gray-400 text-xs md:text-sm">Get ready for your journey</p>
                  <h2 className="font-bold text-white text-2xl md:text-3xl">Who will you become ?</h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                  {/* Gender Selection */}
                  <Field className={`${existingProfile ? 'opacity-50 cursor-not-allowed' : ''}`}>
                    <Listbox value={selectedGender} onChange={setSelectedGender} disabled={!!existingProfile}>
                      <div className="relative">
                        <ListboxButton className="bg-[#020202] px-4 py-3 pl-10 rounded-lg focus:outline-none w-full text-white text-sm text-left transition-colors cursor-pointer">
                          <div className="flex items-center">
                            {selectedGender ? (
                              <>
                                <selectedGender.icon className={`w-4 h-4 mr-3 ${selectedGender.iconColor}`} />
                                <span className="text-white">{selectedGender.name}</span>
                              </>
                            ) : (
                              <span className="text-gray-500">Select gender</span>
                            )}
                          </div>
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
                                  <div className="flex items-center">
                                    <option.icon className={`w-4 h-4 mr-3 ${option.iconColor}`} />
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
                          {BLOCKCHAIN_OPTIONS.map((option) => (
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
                  <Field className={`${existingProfile ? 'opacity-50 cursor-not-allowed' : ''}`}>
                    <div className="relative">
                      <Input
                        type="text"
                        value={characterName}
                        onChange={handleProfileNameChange}
                        placeholder="Type character name"
                        disabled={!!existingProfile}
                        className={`bg-[#020202] px-4 py-3 pl-10 rounded-lg focus:outline-none w-full text-white text-sm transition-colors placeholder-gray-500 border border-transparent ${validationMessage ? 'border border-red-500' : ''}`}
                        maxLength={MAX_PROFILE_NAME_LEN}
                      />
                      <img src="/assets/imgs/icons/new-player/user.png" alt="User" className="top-1/2 left-3 absolute w-4 h-4 -translate-y-1/2 transform" />
                      {validationMessage && (
                        <p className="top-full left-1 z-10 absolute bg-[#191919] mt-1 px-1 text-red-400 text-xs">{validationMessage}</p>
                      )}
                    </div>
                  </Field>

                  {/* Country Selection */}
                  <Field className={`${existingProfile ? 'opacity-50 cursor-not-allowed' : ''}`}>
                    <Listbox value={selectedCountry} onChange={setSelectedCountry} disabled={!!existingProfile}>
                      <div className="relative">
                        <ListboxButton className="bg-[#020202] px-4 py-3 pl-10 rounded-lg focus:outline-none w-full text-white text-sm text-left transition-colors cursor-pointer">
                          <span className={selectedCountry ? 'text-white' : 'text-gray-500'}>
                            {selectedCountry ? selectedCountry.name : 'Select country'}
                          </span>
                          <img src="/assets/imgs/icons/new-player/globe.png" alt="Country" className="top-1/2 left-3 absolute w-4 h-4 -translate-y-1/2 transform" />
                          <ChevronDownIcon className="top-1/2 right-3 absolute w-5 h-5 text-gray-400 -translate-y-1/2 pointer-events-none transform" />
                        </ListboxButton>
                        <ListboxOptions className="z-[9999] absolute bg-[#020202] shadow-lg mt-1 border border-[#606060]/40 rounded-lg focus:outline-none w-full max-h-40 overflow-auto">
                          {countryOptions.map((option) => (
                            <ListboxOption
                              key={option.id}
                              value={option}
                              className={({ focus, selected }) =>
                                `relative cursor-pointer select-none py-2 px-3 text-sm transition-colors ${focus ? 'bg-gray-600 text-white' : 'text-white hover:bg-gray-700'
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
                  {isReferralEnabled && (
                    <div className={`space-y-2 md:space-y-3 ${existingProfile ? 'opacity-50 cursor-not-allowed' : ''}`}>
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
                        <div className="flex flex-col justify-center items-center">
                          <div className="flex items-center bg-[#020202] px-4 py-3 rounded-lg">
                            <div className="flex items-center space-x-2">
                              <img src="/assets/imgs/icons/helperitem.png" alt="Credits" className="w-4 h-4" />
                              <span className="font-medium text-green-400 text-sm whitespace-nowrap">100 credits</span>
                            </div>
                          </div>

                          <span className="font-medium text-green-400 text-sm whitespace-nowrap">$5</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Wallet Connection Section */}
                  <div className="flex md:flex-row flex-col justify-between items-center gap-4 md:gap-0 space-y-2 md:space-y-4">
                    {/* Terms Checkbox */}
                    <Field className={`flex justify-center md:justify-start items-center gap-1 mb-0 ${existingProfile ? 'opacity-50 cursor-not-allowed' : ''}`}>
                      <Checkbox
                        checked={acceptTerms}
                        onChange={setAcceptTerms}
                        disabled={!!existingProfile}
                        className="group block bg-[#2a2a2a] data-[checked]:bg-green-500 disabled:opacity-50 border border-gray-600 data-[checked]:border-green-500 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-[#191919] focus-visible:ring-offset-2 size-4 disabled:cursor-not-allowed"
                      >
                        <CheckIcon className="hidden group-data-[checked]:block size-3" />
                      </Checkbox>

                      <div className="text-gray-300 text-xs md:text-xs md:text-left text-center">
                        I accept the{' '}
                        <button
                          type="button"
                          className="text-green-400 hover:text-green-300 underline transition-colors cursor-pointer"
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
                      </div>
                    </Field>

                    {/* Wallet Connection Status */}
                    <div className="flex justify-center md:justify-end items-center gap-1">
                      <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
                      <span className={`text-xs ${isConnected ? 'text-green-400' : 'text-red-400'}`}>
                        {isConnected ? 'Wallet connected' : 'Wallet not connected'}
                      </span>
                    </div>
                  </div>

                  {/* Action Button */}
                  {!isConnected ? (
                    <button
                      type="button"
                      onClick={handleConnectWallet}
                      disabled={isConnecting}
                      className="bg-gradient-to-r from-green-500 hover:from-green-600 disabled:from-gray-600 to-green-600 hover:to-green-700 disabled:to-gray-700 px-4 md:px-6 py-3 rounded-lg w-full font-semibold text-white text-sm md:text-base transition-all duration-200 cursor-pointer disabled:cursor-not-allowed"
                    >
                      {isConnecting ? 'Connecting...' : 'Connect wallet'}
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={!selectedBlockchain || !characterName || !selectedCountry || !selectedGender || !acceptTerms || !!existingProfile || !!validationMessage}
                      className="bg-gradient-to-r from-green-500 hover:from-green-600 disabled:from-gray-600 to-green-600 hover:to-green-700 disabled:to-gray-700 px-4 md:px-6 py-3 rounded-lg w-full font-semibold text-white text-sm md:text-base transition-all duration-200 cursor-pointer disabled:cursor-not-allowed"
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