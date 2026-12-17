import { type ReactNode } from 'react';
import { ArrowUpIcon } from '@heroicons/react/24/outline';
import { SiGitbook, SiTelegram, SiX } from 'react-icons/si';
import { useNavigate } from 'react-router-dom';

import { CHAIN_LINKS, EXTERNAL, MODAL_ROUTES, SECTION_LINKS } from '../consts/Nav';
import { goToSection, trackClick } from '../helpers/track';

interface FooterProps {
    onNewPlayerClick?: () => void;
    onVideoClick?: () => void;
}

type FooterLink = {
    label: string;
    onClick?: () => void;
    href?: string;
    soon?: boolean;
};

export default function Footer({ onNewPlayerClick, onVideoClick }: FooterProps) {
    const navigate = useNavigate();

    const track = (linkType: string, linkName: string, url?: string) =>
        trackClick('footer_link_click', 'navigation', `${linkType}_${linkName}`, 'Footer Link Clicked', {
            link_type: linkType,
            link_name: linkName,
            url: url || 'internal',
        });

    const modal = (route: string, name: string) => () => {
        track('modal', name, route);
        navigate(route);
    };

    const ext = (href: string, name: string): FooterLink['onClick'] => () => track('external', name, href);

    const columns: { title: string; links: FooterLink[] }[] = [
        {
            title: 'The game',
            links: SECTION_LINKS.map((s) => ({
                label: s.label,
                onClick: () => {
                    track('section', s.id);
                    goToSection(s.id);
                },
            })),
        },
        {
            title: 'Play',
            links: [
                { label: 'Create your mobster', onClick: () => { track('action', 'sign_up'); onNewPlayerClick?.(); } },
                ...CHAIN_LINKS.filter((c) => c.href).map((c) => ({
                    label: `Launch on ${c.name}`,
                    href: c.href,
                    onClick: ext(c.href!, `launch_${c.id}`),
                })),
                { label: 'Watch the trailer', onClick: () => { track('action', 'intro_video'); onVideoClick?.(); } },
            ],
        },
        {
            title: 'Resources',
            links: [
                { label: 'Documentation', href: EXTERNAL.docs, onClick: ext(EXTERNAL.docs, 'documentation') },
                { label: 'Analytics', href: EXTERNAL.dune, onClick: ext(EXTERNAL.dune, 'analytics') },
                { label: 'Updates', onClick: modal(MODAL_ROUTES.updates, 'updates') },
                { label: 'Roadmap', onClick: modal(MODAL_ROUTES.roadmap, 'road_map') },
                { label: 'Press kit', soon: true },
            ],
        },
        {
            title: 'Help',
            links: [
                { label: 'Game support', onClick: modal(MODAL_ROUTES.support, 'support') },
                { label: 'Terms & Conditions', onClick: modal(MODAL_ROUTES.terms, 'terms_conditions') },
                { label: 'Telegram community', href: EXTERNAL.telegram, onClick: ext(EXTERNAL.telegram, 'telegram') },
            ],
        },
    ];

    return (
        <footer className="relative bg-ink border-white/10 border-t overflow-hidden font-body">
            {/* Ambient glow */}
            <div className="-top-40 left-1/2 absolute bg-gold/10 blur-[120px] rounded-full w-[900px] h-[400px] -translate-x-1/2 pointer-events-none" />

            <div className="relative mx-auto px-5 sm:px-8 pt-12 lg:pt-14 max-w-[1440px]">
                <div className="gap-10 lg:gap-10 grid lg:grid-cols-[1.1fr_2fr]">
                    {/* Brand block */}
                    <div className="max-w-sm">
                        <div className="flex items-center gap-3">
                            <img src="/assets/imgs/logo.png" alt="" className="rounded-full ring-1 ring-gold/40 w-10 h-10" />
                            <div className="leading-none">
                                <div className="font-primary font-bold text-bone text-2xl tracking-[0.18em]">MAFIA</div>
                                <div className="mt-1 wordmark-tag text-gold/80">playmafia.io</div>
                            </div>
                        </div>
                        <p className="mt-4 text-smoke text-sm leading-relaxed">
                            A social strategy game on the blockchain where only the strongest survive. Start as a Nobody. Leave as a legend.
                        </p>

                        <div className="flex flex-wrap gap-2 mt-4">
                            {CHAIN_LINKS.map((c) => (
                                <span
                                    key={c.id}
                                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs ${c.href ? 'border-emerald-400/30 text-bone/90' : 'border-white/10 text-smoke/70'}`}
                                >
                                    <img src={c.logo} alt="" className={`h-4 w-4 rounded-full object-cover ${c.href ? '' : 'grayscale opacity-60'}`} />
                                    {c.name}
                                    <span className={`h-1.5 w-1.5 rounded-full ${c.href ? 'bg-emerald-400' : 'bg-smoke/40'}`} />
                                </span>
                            ))}
                        </div>

                        <div className="flex gap-2 mt-5">
                            <Social href={EXTERNAL.telegram} label="Telegram" onClick={() => track('external', 'telegram', EXTERNAL.telegram)}>
                                <SiTelegram className="w-[18px] h-[18px]" />
                            </Social>
                            <Social href={EXTERNAL.x} label="X" onClick={() => track('external', 'x', EXTERNAL.x)}>
                                <SiX className="w-4 h-4" />
                            </Social>
                            <Social href={EXTERNAL.docs} label="Documentation" onClick={() => track('external', 'documentation', EXTERNAL.docs)}>
                                <SiGitbook className="w-[18px] h-[18px]" />
                            </Social>
                        </div>
                    </div>

                    {/* Link columns */}
                    <div className="gap-x-6 gap-y-8 grid grid-cols-2 sm:grid-cols-4">
                        {columns.map((col) => (
                            <div key={col.title}>
                                <h4 className="eyebrow text-gold">{col.title}</h4>
                                <ul className="space-y-2.5 mt-4">
                                    {col.links.map((l) => (
                                        <li key={l.label}>
                                            <FooterItem link={l} />
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Oversized wordmark */}
                <div
                    aria-hidden
                    className="mt-10 lg:mt-12 font-display font-black text-[16vw] lg:text-[8.5rem] text-transparent leading-[0.8] tracking-tight text-center whitespace-nowrap select-none"
                    style={{
                        WebkitTextStroke: '1px rgba(212,166,74,0.35)',
                        maskImage: 'linear-gradient(180deg, black 30%, transparent 95%)',
                        WebkitMaskImage: 'linear-gradient(180deg, black 30%, transparent 95%)',
                    }}
                >
                    PlayMafia
                </div>
            </div>

            {/* Bottom bar */}
            <div className="relative border-white/10 border-t">
                <div className="flex sm:flex-row flex-col justify-between items-center gap-4 mx-auto px-5 sm:px-8 py-4 max-w-[1440px] text-smoke/70 text-xs">
                    <span>© {new Date().getFullYear()} PlayMafia.io. All rights reserved.</span>
                    <span className="hidden md:inline">Play responsibly. In-game assets carry real value.</span>
                    <button
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="group flex items-center gap-2 hover:text-bone transition-colors cursor-pointer"
                    >
                        Back to top
                        <span className="flex justify-center items-center border border-white/15 group-hover:border-gold/60 rounded-full w-8 h-8 group-hover:text-gold transition-colors">
                            <ArrowUpIcon className="w-3.5 h-3.5" />
                        </span>
                    </button>
                </div>
            </div>
        </footer>
    );
}

function FooterItem({ link }: { link: FooterLink }) {
    const cls = 'group inline-flex items-center text-sm text-bone/70 hover:text-bone transition-colors';
    if (link.soon) {
        return (
            <span className="inline-flex items-center gap-2 text-smoke/50 text-sm cursor-not-allowed">
                {link.label}
                <span className="px-1.5 py-0.5 border border-white/10 rounded caps !text-[10px] !tracking-[0.12em]">Soon</span>
            </span>
        );
    }
    const underline = <span className="bg-gold mr-0 group-hover:mr-2 w-0 group-hover:w-3 h-px transition-all" />;
    if (link.href) {
        return (
            <a href={link.href} target="_blank" rel="noopener noreferrer" onClick={link.onClick} className={cls}>
                {underline}
                {link.label}
                <span className="ml-1.5 text-[10px] text-smoke/50">↗</span>
            </a>
        );
    }
    return (
        <button onClick={link.onClick} className={`${cls} cursor-pointer text-left`}>
            {underline}
            {link.label}
        </button>
    );
}

function Social({ href, label, onClick, children }: { href: string; label: string; onClick?: () => void; children: ReactNode }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            onClick={onClick}
            className="flex justify-center items-center bg-white/[0.03] hover:bg-gold/10 border border-white/15 hover:border-gold/60 rounded-full w-11 h-11 text-bone/80 hover:text-gold transition-colors"
        >
            {children}
        </a>
    );
}
