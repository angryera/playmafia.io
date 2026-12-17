import { type ReactNode, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRightIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import { FaPlay } from 'react-icons/fa6';
import { SiGitbook, SiTelegram, SiX } from 'react-icons/si';
import { LuChartLine, LuCompass, LuHistory, LuLifeBuoy, LuScrollText } from 'react-icons/lu';
import { useNavigate } from 'react-router-dom';

import { CHANGE_LOG } from '../consts/ChangeLog';
import { GAME_IMAGES } from '../consts/Game';
import { CHAIN_LINKS, EXTERNAL, MODAL_ROUTES, SECTION_LINKS } from '../consts/Nav';
import { goToSection, trackClick } from '../helpers/track';
import { formatVersion } from '../helpers/version';
import ChooseChain from './modals/ChooseChain';

interface HeaderProps {
  onWatchVideoClick: () => void;
}

const NAV_SECTIONS = SECTION_LINKS.filter((s) => s.id !== 'ranks' && s.id !== 'faq');
const LIVE_CHAINS = CHAIN_LINKS.filter((c) => c.href);
const LATEST = CHANGE_LOG[0];

export default function Header({ onWatchVideoClick }: HeaderProps) {
  const navigate = useNavigate();
  const [isChooseChainOpen, setIsChooseChainOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  // Scroll state: floating capsule, reading progress and scroll spy
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setIsScrolled(y > 40);
      setProgress(max > 0 ? Math.min(1, y / max) : 0);

      const line = window.innerHeight * 0.4;
      let current: string | null = null;
      for (const sec of SECTION_LINKS) {
        const r = document.getElementById(sec.id)?.getBoundingClientRect();
        if (r && r.top <= line && r.bottom > line) current = sec.id;
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll + close on Escape while the mobile menu is open
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsMobileMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isMobileMenuOpen]);

  const compact = isScrolled || isMobileMenuOpen;

  const openModalRoute = (route: string, name: string, source: string) => {
    trackClick('modal_navigation_click', 'navigation', `${name}_from_${source}`, 'Modal Navigation Clicked', {
      source,
      modal_type: name,
      target_route: route,
    });
    setIsMobileMenuOpen(false);
    navigate(route);
  };

  const jump = (id: string) => {
    setIsMobileMenuOpen(false);
    goToSection(id);
  };

  const newPlayer = () => {
    trackClick('header_click', 'conversion', 'new_player', 'New Player Clicked', { source: 'header' });
    setIsMobileMenuOpen(false);
    setIsChooseChainOpen(true);
  };

  const watchTrailer = () => {
    setIsMobileMenuOpen(false);
    onWatchVideoClick();
  };

  const resources = [
    { label: 'Documentation', sub: 'Full game rules', icon: <SiGitbook className="w-4 h-4" />, href: EXTERNAL.docs },
    { label: 'Analytics', sub: 'Live stats on Dune', icon: <LuChartLine className="w-4 h-4" />, href: EXTERNAL.dune },
    { label: 'Updates', sub: 'Change log', icon: <LuHistory className="w-4 h-4" />, onClick: () => openModalRoute(MODAL_ROUTES.updates, 'updates', 'header') },
    { label: 'Roadmap', sub: "What's next", icon: <LuCompass className="w-4 h-4" />, onClick: () => openModalRoute(MODAL_ROUTES.roadmap, 'roadmap', 'header') },
    { label: 'Game support', sub: 'Get help', icon: <LuLifeBuoy className="w-4 h-4" />, onClick: () => openModalRoute(MODAL_ROUTES.support, 'game_support', 'header') },
    { label: 'Terms of service', sub: 'The fine print', icon: <LuScrollText className="w-4 h-4" />, onClick: () => openModalRoute(MODAL_ROUTES.terms, 'terms_of_service', 'header') },
  ];

  return (
    <>
      <ChooseChain isOpen={isChooseChainOpen} onClose={() => setIsChooseChainOpen(false)} />

      <header className="fixed inset-x-0 top-0 z-100 font-body">
        {/* ---------- Ticker strip (collapses on scroll) ---------- */}
        <div className={`grid transition-[grid-template-rows,opacity] duration-500 ${compact ? 'grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr] opacity-100'}`}>
          <div className="overflow-hidden">
            <div className="bg-black/50 backdrop-blur-sm border-white/[0.06] border-b">
              <div className="flex justify-between items-center gap-4 mx-auto px-5 sm:px-8 max-w-[1440px] h-9 text-[12px]">
                <div className="flex items-center gap-2.5 min-w-0 text-bone/70">
                  <span className="relative flex w-1.5 h-1.5 shrink-0">
                    <span className="absolute inset-0 bg-emerald-400 rounded-full animate-ping" />
                    <span className="relative bg-emerald-400 rounded-full w-1.5 h-1.5" />
                  </span>
                  <span className="truncate">
                    Live on <span className="text-bone">BNB Chain</span> &amp; <span className="text-bone">Pulsechain</span>
                    <span className="hidden md:inline text-smoke/70"> · Robinhood Chain &amp; Monad coming soon</span>
                  </span>
                </div>
                {LATEST && (
                  <button
                    onClick={() => openModalRoute(MODAL_ROUTES.updates, 'updates', 'ticker')}
                    className="group flex items-center gap-2 text-bone/70 hover:text-bone transition-colors cursor-pointer shrink-0"
                  >
                    <span className="bg-gold/15 px-2 py-0.5 border border-gold/30 rounded-full font-semibold text-[10px] text-gold uppercase tracking-[0.14em]">
                      New
                    </span>
                    <span className="hidden sm:inline">v{formatVersion(LATEST.version)} · {LATEST.sections[0]?.title}</span>
                    <span className="sm:hidden">v{formatVersion(LATEST.version)}</span>
                    <ArrowRightIcon className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ---------- Main bar: full width at top, floating capsule on scroll ---------- */}
        <div className={`transition-all duration-500 ${compact ? 'px-3 sm:px-5 pt-3' : 'px-0 pt-0'}`}>
          <nav
            className={`relative mx-auto flex items-center justify-between gap-4 transition-all duration-500 ease-out ${compact
              ? 'h-14 max-w-6xl rounded-full border border-white/10 bg-ink/75 pl-2.5 pr-2 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-xl'
              : 'h-20 lg:h-[88px] max-w-[1440px] border border-transparent px-5 sm:px-8'
              }`}
          >
            {/* Gold edge + reading progress (capsule only) */}
            <span className={`pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent transition-opacity duration-500 ${compact ? 'opacity-100' : 'opacity-0'}`} />
            <span className={`pointer-events-none absolute inset-x-8 -bottom-px h-px overflow-hidden transition-opacity duration-500 ${compact && !isMobileMenuOpen ? 'opacity-100' : 'opacity-0'}`}>
              <span
                className="block bg-gradient-to-r from-gold/0 via-gold to-gold-2 h-full origin-left"
                style={{ transform: `scaleX(${progress})` }}
              />
            </span>

            {/* Brand */}
            <a
              href="/"
              onClick={(e) => {
                if (window.location.pathname === '/') {
                  e.preventDefault();
                  setIsMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="group flex items-center gap-3 shrink-0"
              aria-label="PlayMafia home"
            >
              <span className="relative">
                <span className="absolute -inset-1.5 bg-gold/25 opacity-0 group-hover:opacity-100 blur-md rounded-full transition-opacity" />
                <img
                  src="/assets/imgs/logo.png"
                  alt=""
                  className={`relative rounded-full ring-1 ring-gold/50 transition-all duration-500 ${compact ? 'h-9 w-9' : 'h-11 w-11 lg:h-12 lg:w-12'}`}
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className={`font-primary font-bold tracking-[0.2em] text-bone transition-all duration-500 ${compact ? 'text-lg' : 'text-2xl lg:text-[1.7rem]'}`}>
                  MAFIA
                </span>
                <span className={`wordmark-tag text-gold/80 transition-all duration-500 ${compact ? 'mt-0 h-0 opacity-0' : 'mt-1.5 h-2.5 opacity-100'}`}>
                  playmafia.io
                </span>
              </span>
            </a>

            {/* Center: section links with sliding indicator */}
            <div className="hidden lg:flex items-center gap-1">
              <SlidingNav items={NAV_SECTIONS} active={activeSection} onSelect={jump} subtle={!compact} />
              <Dropdown
                align="center"
                trigger={(open) => (
                  <span className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm transition-colors ${open ? 'text-gold' : 'text-bone/75 hover:text-bone'}`}>
                    More
                    <ChevronDownIcon className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
                  </span>
                )}
              >
                {(close) => (
                  <div className="flex w-[680px]">
                    <div className="flex-1 p-2">
                      <div className="gap-1 grid grid-cols-2">
                        {resources.map((r) => (
                          <MenuItem key={r.label} {...r} onDone={close} />
                        ))}
                      </div>
                      <div className="flex justify-between items-center mt-2 px-3 pt-3 pb-1 border-white/10 border-t">
                        <span className="caps text-smoke">Join the family</span>
                        <div className="flex items-center gap-2">
                          <SocialIcon href={EXTERNAL.telegram} label="Telegram"><SiTelegram className="w-4 h-4" /></SocialIcon>
                          <SocialIcon href={EXTERNAL.x} label="X"><SiX className="w-3.5 h-3.5" /></SocialIcon>
                        </div>
                      </div>
                    </div>
                    {/* Featured trailer card */}
                    <button
                      onClick={() => { close(); watchTrailer(); }}
                      className="group relative m-2 ml-0 rounded-xl w-52 overflow-hidden text-left cursor-pointer"
                    >
                      <img src={GAME_IMAGES.planning} alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10" />
                      <span className="top-1/2 left-1/2 absolute flex justify-center items-center bg-gold shadow-[0_0_40px_rgba(212,166,74,0.6)] rounded-full w-12 h-12 text-ink transition-transform -translate-x-1/2 -translate-y-1/2 group-hover:scale-110">
                        <FaPlay className="ml-0.5 w-4 h-4" />
                      </span>
                      <span className="right-4 bottom-4 left-4 absolute">
                        <span className="block caps text-gold">Trailer · 2:06</span>
                        <span className="block mt-1 font-display font-bold text-bone text-lg leading-tight">See the game in action</span>
                      </span>
                    </button>
                  </div>
                )}
              </Dropdown>
            </div>

            {/* Right: actions */}
            <div className="flex items-center gap-2">
              <div className="hidden md:block">
                <Dropdown
                  align="right"
                  trigger={(open) => (
                    <span className={`flex items-center gap-2.5 rounded-full border py-1.5 pl-1.5 pr-3.5 text-sm font-medium transition-colors ${open ? 'border-gold/60 bg-white/5 text-bone' : 'border-white/15 text-bone/85 hover:border-white/30 hover:text-bone'}`}>
                      <span className="flex -space-x-2">
                        {LIVE_CHAINS.map((c) => (
                          <img key={c.id} src={c.logo} alt="" className="bg-ink rounded-full ring-2 ring-ink w-7 h-7 object-cover" />
                        ))}
                      </span>
                      Launch app
                      <ChevronDownIcon className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
                    </span>
                  )}
                >
                  {() => (
                    <div className="p-2 w-72">
                      <p className="px-3 pt-2 pb-2 caps text-smoke">Choose your territory</p>
                      {CHAIN_LINKS.map((c) => (
                        <ChainRow key={c.id} chain={c} />
                      ))}
                    </div>
                  )}
                </Dropdown>
              </div>

              <button
                onClick={newPlayer}
                className="hidden sm:inline-flex relative items-center gap-2 bg-gradient-to-b from-gold-2 to-gold shadow-[0_8px_30px_-8px_rgba(212,166,74,0.75),inset_0_1px_0_rgba(255,255,255,0.45)] px-5 py-2.5 rounded-full overflow-hidden font-semibold text-ink text-sm transition-all hover:-translate-y-px cursor-pointer btn-shine"
              >
                New player
                <ArrowRightIcon className="w-3.5 h-3.5" strokeWidth={2.5} />
              </button>

              {/* Mobile toggle */}
              <button
                onClick={() => setIsMobileMenuOpen((o) => !o)}
                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMobileMenuOpen}
                className={`lg:hidden relative flex justify-center items-center rounded-full border transition-colors cursor-pointer ${compact ? 'h-10 w-10' : 'h-11 w-11'} ${isMobileMenuOpen ? 'border-gold/60' : 'border-white/15 hover:border-white/30'}`}
              >
                <span className={`absolute h-px w-5 transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 bg-gold' : '-translate-y-[4px] bg-bone'}`} />
                <span className={`absolute h-px w-5 transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 bg-gold' : 'translate-y-[4px] bg-bone'}`} />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* ---------- Mobile menu ---------- */}
      <div
        className={`lg:hidden fixed inset-0 z-90 bg-ink/97 backdrop-blur-xl font-body transition-all duration-500 ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}
        aria-hidden={!isMobileMenuOpen}
      >
        <div className="-top-40 -right-40 absolute bg-gold/10 blur-[120px] rounded-full w-[500px] h-[500px] pointer-events-none" />
        <div className="relative flex flex-col mx-auto px-6 sm:px-8 pt-24 pb-8 max-w-xl h-full overflow-y-auto">
          <ol className="space-y-1">
            {SECTION_LINKS.map((s, i) => (
              <li
                key={s.id}
                className="transition-all duration-500"
                style={{
                  transitionDelay: isMobileMenuOpen ? `${80 + i * 50}ms` : '0ms',
                  opacity: isMobileMenuOpen ? 1 : 0,
                  transform: isMobileMenuOpen ? 'none' : 'translateY(16px)',
                }}
              >
                <button onClick={() => jump(s.id)} className="group flex items-baseline gap-4 py-2 w-full text-left cursor-pointer">
                  <span className="w-6 text-gold/70 text-xs tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <span className={`font-display text-4xl font-bold transition-colors ${activeSection === s.id ? 'text-gold' : 'text-bone group-hover:text-gold'}`}>
                    {s.label}
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <div className="gap-3 grid grid-cols-[1fr_auto] mt-10">
            <button
              onClick={newPlayer}
              className="relative bg-gradient-to-b from-gold-2 to-gold py-4 rounded-full overflow-hidden font-semibold text-ink cursor-pointer btn-shine"
            >
              Create your mobster
            </button>
            <button
              onClick={watchTrailer}
              aria-label="Watch the trailer"
              className="flex justify-center items-center border border-white/15 hover:border-gold/60 rounded-full w-14 text-bone hover:text-gold transition-colors cursor-pointer"
            >
              <FaPlay className="ml-0.5 w-4 h-4" />
            </button>
          </div>

          <p className="mt-10 mb-3 caps text-smoke">Launch app</p>
          <div className="gap-2 grid grid-cols-2">
            {CHAIN_LINKS.map((c) => (
              <ChainRow key={c.id} chain={c} compact />
            ))}
          </div>

          <p className="mt-10 mb-3 caps text-smoke">Resources</p>
          <div className="gap-1 grid grid-cols-2">
            {resources.map((r) => (
              <MenuItem key={r.label} {...r} compact onDone={() => setIsMobileMenuOpen(false)} />
            ))}
          </div>

          <div className="flex justify-between items-center mt-auto pt-10">
            <span className="text-smoke/60 text-xs">© {new Date().getFullYear()} PlayMafia.io</span>
            <div className="flex gap-2">
              <SocialIcon href={EXTERNAL.telegram} label="Telegram"><SiTelegram className="w-4 h-4" /></SocialIcon>
              <SocialIcon href={EXTERNAL.x} label="X"><SiX className="w-3.5 h-3.5" /></SocialIcon>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ---------- Pieces ---------- */

/** Section links with a gold pill that glides to the hovered / active item. */
function SlidingNav({
  items,
  active,
  onSelect,
  subtle,
}: {
  items: readonly { id: string; label: string }[];
  active: string | null;
  onSelect: (id: string) => void;
  subtle: boolean;
}) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [rect, setRect] = useState<{ left: number; width: number } | null>(null);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const target = hovered ?? active;

  const measure = useCallback(() => {
    const el = target ? refs.current[target] : null;
    setRect(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
  }, [target]);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  return (
    <div
      onMouseLeave={() => setHovered(null)}
      className={`relative flex items-center rounded-full p-1 transition-colors duration-500 ${subtle ? 'border border-white/10 bg-black/25 backdrop-blur' : 'border border-transparent'}`}
    >
      <span
        aria-hidden
        className={`absolute top-1 bottom-1 rounded-full bg-gold/15 ring-1 ring-gold/35 transition-all duration-300 ease-out ${rect ? 'opacity-100' : 'opacity-0'}`}
        style={rect ? { left: rect.left, width: rect.width } : undefined}
      />
      {items.map((s) => (
        <button
          key={s.id}
          ref={(el) => { refs.current[s.id] = el; }}
          onMouseEnter={() => setHovered(s.id)}
          onClick={() => onSelect(s.id)}
          className={`relative rounded-full px-4 py-2 text-sm transition-colors cursor-pointer ${target === s.id ? 'text-gold' : 'text-bone/75 hover:text-bone'}`}
        >
          {s.label}
        </button>
      ))}
    </div>
  );
}

function Dropdown({
  trigger,
  children,
  align = 'left',
}: {
  trigger: (open: boolean) => ReactNode;
  children: (close: () => void) => ReactNode;
  align?: 'left' | 'right' | 'center';
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const openedAt = useRef(0);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const enter = () => {
    window.clearTimeout(timer.current);
    if (!open) openedAt.current = Date.now();
    setOpen(true);
  };
  const leave = () => {
    timer.current = window.setTimeout(() => setOpen(false), 140);
  };

  const pos = align === 'right' ? 'right-0' : align === 'center' ? 'left-1/2 -translate-x-1/2' : 'left-0';

  return (
    <div ref={ref} className="relative" onMouseEnter={enter} onMouseLeave={leave}>
      <button
        // A click right after hover-open should keep it open, not toggle it shut
        onClick={() => setOpen((o) => (o && Date.now() - openedAt.current < 500 ? true : !o))}
        aria-expanded={open}
        className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold outline-none cursor-pointer"
      >
        {trigger(open)}
      </button>
      <div
        className={`absolute top-full pt-4 ${pos} transition-all duration-200 ${open ? 'visible opacity-100 translate-y-0' : 'invisible opacity-0 -translate-y-1'}`}
      >
        <div className="relative bg-ink-2/95 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.95)] backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
          <span className="top-0 absolute inset-x-8 bg-gradient-to-r from-transparent via-gold/50 to-transparent h-px" />
          {children(() => setOpen(false))}
        </div>
      </div>
    </div>
  );
}

function MenuItem({
  label,
  sub,
  icon,
  href,
  onClick,
  onDone,
  compact,
}: {
  label: string;
  sub: string;
  icon: ReactNode;
  href?: string;
  onClick?: () => void;
  onDone?: () => void;
  compact?: boolean;
}) {
  const body = (
    <>
      <span className="flex justify-center items-center bg-white/5 group-hover:bg-gold/15 border border-white/10 group-hover:border-gold/40 rounded-xl w-9 h-9 text-bone/80 group-hover:text-gold transition-colors shrink-0">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block font-medium text-bone text-sm">{label}</span>
        {!compact && <span className="block text-smoke text-xs">{sub}</span>}
      </span>
    </>
  );
  const cls = 'group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-white/5 cursor-pointer';
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} onClick={onDone}>
        {body}
      </a>
    );
  }
  return (
    <button
      className={cls}
      onClick={() => {
        onDone?.();
        onClick?.();
      }}
    >
      {body}
    </button>
  );
}

function ChainRow({ chain, compact }: { chain: (typeof CHAIN_LINKS)[number]; compact?: boolean }) {
  const live = Boolean(chain.href);
  const inner = (
    <>
      <img src={chain.logo} alt="" className={`h-8 w-8 rounded-full object-cover ${live ? '' : 'grayscale opacity-50'}`} />
      <span className="flex-1 min-w-0">
        <span className={`block text-sm font-medium truncate ${live ? 'text-bone' : 'text-smoke'}`}>{chain.name}</span>
        <span className="flex items-center gap-1.5 text-xs">
          <span className={`h-1.5 w-1.5 rounded-full ${live ? 'bg-emerald-400' : 'bg-smoke/50'}`} />
          <span className={live ? 'text-emerald-300/90' : 'text-smoke/70'}>{live ? 'Live' : 'Coming soon'}</span>
        </span>
      </span>
      {live && !compact && <span className="text-gold text-sm transition-transform group-hover:translate-x-0.5">→</span>}
    </>
  );
  const cls = `group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${compact ? 'border border-white/10' : ''} ${live ? 'hover:bg-white/5' : 'cursor-not-allowed'}`;
  return live ? (
    <a
      href={chain.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cls}
      onClick={() => trackClick('header_click', 'launch_app', chain.id, 'Launch App Clicked', { chain: chain.id })}
    >
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex justify-center items-center border border-white/15 hover:border-gold/60 rounded-full w-9 h-9 text-bone/80 hover:text-gold transition-colors"
    >
      {children}
    </a>
  );
}
