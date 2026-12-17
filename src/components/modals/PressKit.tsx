import { type ReactNode, useState } from 'react';
import { ArrowDownTrayIcon } from '@heroicons/react/24/outline';
import ModalShell from './ModalShell';

interface PressKitProps {
  isOpen: boolean;
  onClose: () => void;
}

// Asset downloads are not wired up yet (the press kit is disabled in the nav).
const downloadAsset = (assetName: string, format: string) => {
  console.log(`Downloading ${assetName} in ${format} format`);
};

export default function PressKit({ isOpen, onClose }: PressKitProps) {
  const [bg, setBg] = useState<'dark' | 'light'>('dark');

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      eyebrow="Press kit"
      title="Brand assets"
      subtitle="Logos, icon, typography and banners for press and partners."
    >
      <div className="gap-4 grid sm:grid-cols-2 p-6 sm:p-8">
        <AssetCard
          title="Logo"
          meta="3021 × 600"
          body="The full MAFIA lockup. Use on dark backgrounds where possible."
          formats={['SVG', 'PNG', 'PDF']}
          onDownload={(f) => downloadAsset('logo', f)}
          preview={
            <div className={`relative flex h-full items-center justify-center gap-4 transition-colors ${bg === 'light' ? 'bg-bone' : 'bg-ink'}`}>
              <img src="/assets/imgs/logo.png" alt="" className="rounded-full w-16 h-16" />
              <span className={`font-primary text-4xl font-bold tracking-[0.18em] ${bg === 'light' ? 'text-ink' : 'text-bone'}`}>MAFIA</span>
              <div className="bottom-3 left-1/2 absolute flex gap-1 bg-ink/70 backdrop-blur p-1 rounded-full -translate-x-1/2">
                {(['dark', 'light'] as const).map((b) => (
                  <button
                    key={b}
                    onClick={() => setBg(b)}
                    className={`rounded-full px-3 py-1 text-[11px] capitalize cursor-pointer ${bg === b ? 'bg-gold text-ink' : 'text-bone/80'}`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
          }
        />
        <AssetCard
          title="Icon"
          meta="256 × 256"
          body="The emblem on its own, for avatars and app icons."
          formats={['SVG', 'PNG', 'PDF']}
          onDownload={(f) => downloadAsset('icon', f)}
          preview={
            <div className="flex justify-center items-center bg-ink h-full">
              <img src="/assets/imgs/logo.png" alt="" className="shadow-[0_0_60px_-10px_rgba(212,166,74,0.6)] rounded-full w-28 h-28" />
            </div>
          }
        />
        <AssetCard
          title="Typography"
          meta="Regular · Italic · Bold"
          body="Philosopher is the brand typeface for the wordmark and headings."
          link={{ label: 'Google Fonts', href: 'https://fonts.google.com/specimen/Philosopher' }}
          preview={
            <div className="flex flex-col justify-center items-center bg-ink h-full">
              <span className="font-primary font-bold text-bone text-5xl">Aa</span>
              <span className="mt-2 font-primary text-smoke text-lg">Philosopher</span>
            </div>
          }
        />
        <AssetCard
          title="Banners pack"
          meta="1920 × 1080 · 4 pcs"
          body="Promotional banners for social media and campaigns."
          formats={['PNG']}
          onDownload={(f) => downloadAsset('banners', f)}
          preview={<img src="https://play-mafia.sfo3.cdn.digitaloceanspaces.com/bgs/bannerpack.webp" alt="" className="w-full h-full object-cover" />}
        />
      </div>
    </ModalShell>
  );
}

function AssetCard({
  title,
  meta,
  body,
  preview,
  formats,
  onDownload,
  link,
}: {
  title: string;
  meta: string;
  body: string;
  preview: ReactNode;
  formats?: string[];
  onDownload?: (format: string) => void;
  link?: { label: string; href: string };
}) {
  return (
    <div className="bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden">
      <div className="border-white/10 border-b h-44">{preview}</div>
      <div className="p-5">
        <div className="flex justify-between items-baseline">
          <h3 className="font-display font-bold text-bone text-xl">{title}</h3>
          <span className="text-smoke text-xs">{meta}</span>
        </div>
        <p className="mt-2 text-smoke text-sm">{body}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {formats?.map((f) => (
            <button
              key={f}
              onClick={() => onDownload?.(f)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 border border-white/15 hover:border-gold/60 rounded-full text-bone/80 hover:text-gold text-xs transition-colors cursor-pointer"
            >
              <ArrowDownTrayIcon className="w-3.5 h-3.5" /> {f}
            </button>
          ))}
          {link && (
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 border border-white/15 hover:border-gold/60 rounded-full text-bone/80 hover:text-gold text-xs transition-colors"
            >
              {link.label} ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
