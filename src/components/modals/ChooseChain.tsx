import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { ArrowRightIcon, CheckIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { useMemo, useState } from 'react';
import { PROFILE_CREATION_URLS } from '../../configs/Endpoint';
import { BLOCKCHAIN_OPTIONS } from '../../consts/Blockchain';
import { GAME_IMAGES } from '../../consts/Game';

interface ChooseChainProps {
  isOpen: boolean;
  onClose: () => void;
}

const PERKS = [
  { title: '7 days of protection', body: 'Nobody can touch you while you learn the ropes.' },
  { title: 'Free to start', body: 'Crimes, cash and rank XP need no stake.' },
  { title: '30 ranks to climb', body: 'From Nobody all the way to Godfather.' },
];

const STEPS = ['Chain', 'Wallet', 'Mobster'];

export default function ChooseChain({ isOpen, onClose }: ChooseChainProps) {
  const [selectedChain, setSelectedChain] = useState<string | null>(null);
  const availableChains = BLOCKCHAIN_OPTIONS.filter((c) => !c.disabled && PROFILE_CREATION_URLS[c.id]);
  const upcomingChains = BLOCKCHAIN_OPTIONS.filter((c) => c.disabled);

  const referralCode = useMemo(
    () => (isOpen && typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('ref') : null),
    [isOpen]
  );

  const handleClose = () => {
    setSelectedChain(null);
    onClose();
  };

  const handleContinue = () => {
    if (!selectedChain) return;
    const destination = new URL(PROFILE_CREATION_URLS[selectedChain]);
    if (referralCode) destination.searchParams.set('ref', referralCode);
    window.location.assign(destination.toString());
  };

  const selected = availableChains.find((c) => c.id === selectedChain);

  return (
    <Dialog open={isOpen} onClose={handleClose} className="relative z-[9999] font-body">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity duration-300 data-[closed]:opacity-0"
      />
      <div className="fixed inset-0 flex justify-center items-end sm:items-center sm:p-6">
        <DialogPanel
          transition
          className="relative flex md:flex-row flex-col bg-ink-2 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.95)] border border-white/10 rounded-t-3xl sm:rounded-3xl w-full sm:max-w-4xl max-h-[94dvh] overflow-hidden transition data-[closed]:translate-y-8 sm:data-[closed]:translate-y-0 data-[closed]:opacity-0 sm:data-[closed]:scale-[0.97] duration-300 ease-out"
        >
          <div className="top-0 right-10 left-10 z-20 absolute bg-gradient-to-r from-transparent via-gold/60 to-transparent h-px" />

          {/* Visual panel */}
          <div className="relative md:w-[42%] h-40 sm:h-48 md:h-auto overflow-hidden shrink-0">
            <img src={GAME_IMAGES.journey} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-ink-2 via-ink-2/60 md:via-ink-2/40 to-ink-2/10" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/40 to-transparent" />

            <div className="absolute inset-x-6 md:inset-x-8 bottom-5 md:bottom-8">
              <div className="flex items-center gap-2.5">
                <img src="/assets/imgs/logo.png" alt="" className="rounded-full ring-1 ring-gold/50 w-8 h-8" />
                <span className="font-primary font-bold text-bone text-lg tracking-[0.18em]">MAFIA</span>
              </div>
              <p className="hidden md:block mt-6 font-display font-bold text-bone text-3xl leading-tight">
                Everyone starts<br />as a <span className="text-gold-gradient italic">Nobody</span>.
              </p>
              <ul className="hidden md:block space-y-4 mt-6">
                {PERKS.map((p) => (
                  <li key={p.title} className="flex gap-3">
                    <span className="flex justify-center items-center bg-gold/15 mt-0.5 border border-gold/40 rounded-full w-5 h-5 text-gold shrink-0">
                      <CheckIcon className="w-3 h-3" strokeWidth={3} />
                    </span>
                    <span>
                      <span className="block font-semibold text-bone text-sm">{p.title}</span>
                      <span className="block text-smoke text-xs">{p.body}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Form panel */}
          <div className="relative flex flex-col flex-1 px-6 sm:px-9 pt-7 sm:pt-9 pb-6 sm:pb-8 min-h-0 overflow-y-auto">
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close"
              className="top-4 sm:top-5 right-4 sm:right-5 absolute flex justify-center items-center border border-white/15 hover:border-gold/60 rounded-full w-10 h-10 text-bone/80 hover:text-gold transition-colors cursor-pointer"
            >
              <XMarkIcon className="w-5 h-5" />
            </button>

            {/* Steps */}
            <ol className="flex items-center gap-2 pr-12">
              {STEPS.map((s, i) => (
                <li key={s} className="flex items-center gap-2 min-w-0">
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${i === 0 ? 'bg-gold text-ink' : 'border border-white/15 text-smoke'}`}
                  >
                    {i + 1}
                  </span>
                  <span className={`truncate text-xs ${i === 0 ? 'text-bone' : 'text-smoke/70 hidden sm:inline'}`}>{s}</span>
                  {i < STEPS.length - 1 && <span className="bg-white/15 w-4 sm:w-6 h-px shrink-0" />}
                </li>
              ))}
            </ol>

            <p className="mt-8 eyebrow text-gold">New player</p>
            <DialogTitle className="mt-2 font-display font-bold text-bone text-3xl sm:text-4xl leading-tight">
              Pick your territory
            </DialogTitle>
            <p className="mt-2 text-smoke text-sm leading-relaxed">
              Each chain is its own world, with its own families, leaderboard and Vault. You can play on more than one.
            </p>

            {referralCode && (
              <div className="flex items-center gap-2 bg-emerald-400/10 mt-5 px-4 py-2.5 border border-emerald-400/30 rounded-xl text-emerald-200 text-xs">
                <CheckIcon className="w-4 h-4 text-emerald-300" />
                Referral code <span className="font-semibold text-emerald-100">{referralCode}</span> will be applied.
              </div>
            )}

            <fieldset className="gap-3 grid grid-cols-2 mt-6">
              <legend className="sr-only">Blockchain</legend>
              {availableChains.map((chain) => {
                const active = selectedChain === chain.id;
                return (
                  <label
                    key={chain.id}
                    className={`group relative flex cursor-pointer flex-col rounded-2xl border p-4 transition-all focus-within:ring-2 focus-within:ring-gold/60 ${active ? 'border-gold bg-gold/10 shadow-[0_0_0_1px_rgba(212,166,74,0.4),0_20px_40px_-20px_rgba(212,166,74,0.5)]' : 'border-white/10 bg-ink/60 hover:border-white/25'}`}
                  >
                    <input
                      type="radio"
                      name="chain"
                      value={chain.id}
                      checked={active}
                      onChange={() => setSelectedChain(chain.id)}
                      className="sr-only"
                    />
                    <span className="flex justify-between items-start">
                      <img src={chain.logo} alt="" className="w-11 h-11 object-contain" />
                      <span
                        aria-hidden="true"
                        className={`flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${active ? 'border-gold bg-gold text-ink' : 'border-white/25'}`}
                      >
                        {active && <CheckIcon className="w-3 h-3" strokeWidth={3} />}
                      </span>
                    </span>
                    <span className="mt-4 font-display font-bold text-bone text-lg">{chain.name}</span>
                    <span className="flex items-center gap-1.5 mt-1 text-xs">
                      <span className="bg-emerald-400 rounded-full w-1.5 h-1.5" />
                      <span className="text-emerald-300/90">Live</span>
                      <span className="text-smoke/60 truncate">· {new URL(PROFILE_CREATION_URLS[chain.id]).host}</span>
                    </span>
                  </label>
                );
              })}
            </fieldset>

            {upcomingChains.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 mt-4">
                <span className="text-smoke/70 text-xs">Coming soon:</span>
                {upcomingChains.map((c) => (
                  <span key={c.id} className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-white/10 border-dashed rounded-full text-smoke text-xs">
                    <img src={c.logo} alt="" className="opacity-60 grayscale rounded-full w-3.5 h-3.5 object-cover" />
                    {c.name.replace(' (Coming Soon)', '')}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-auto pt-8">
              <button
                type="button"
                onClick={handleContinue}
                disabled={!selectedChain}
                className="flex justify-center items-center gap-2 bg-white/5 enabled:bg-gold enabled:hover:bg-gold-2 enabled:shadow-[0_10px_40px_-10px_rgba(212,166,74,0.6)] px-6 py-4 rounded-full w-full font-semibold text-smoke enabled:text-ink transition-all enabled:cursor-pointer disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2"
              >
                {selected ? `Create my mobster on ${selected.name}` : 'Select a chain to continue'}
                <ArrowRightIcon className="w-4 h-4" aria-hidden="true" />
              </button>
              <p className="mt-3 text-[11px] text-smoke/60 text-center">
                You'll continue on {selected ? new URL(PROFILE_CREATION_URLS[selected.id]).host : 'the game site'} to connect your wallet.
              </p>
            </div>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
