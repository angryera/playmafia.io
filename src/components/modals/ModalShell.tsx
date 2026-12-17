import { type ReactNode, type RefObject } from 'react';
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { XMarkIcon } from '@heroicons/react/24/outline';

type Size = 'md' | 'lg' | 'xl';

const SIZES: Record<Size, string> = {
  md: 'sm:max-w-xl',
  lg: 'sm:max-w-3xl',
  xl: 'sm:max-w-5xl',
};

interface ModalShellProps {
  isOpen: boolean;
  onClose: () => void;
  title: ReactNode;
  eyebrow?: string;
  subtitle?: ReactNode;
  /** Optional cinematic banner image behind the header. */
  image?: string;
  size?: Size;
  children: ReactNode;
  /** Sticky footer area (actions, notes). */
  footer?: ReactNode;
  /** Extra content on the right side of the header (e.g. a pill). */
  headerAside?: ReactNode;
  bodyClassName?: string;
  bodyRef?: RefObject<HTMLDivElement | null>;
}

/**
 * Shared shell for every popup on the site: dark glass panel, gold eyebrow,
 * serif title, scrollable body and an optional sticky footer. On phones it
 * becomes a bottom sheet. Headless UI handles focus trap, Escape and scroll lock.
 */
export default function ModalShell({
  isOpen,
  onClose,
  title,
  eyebrow,
  subtitle,
  image,
  size = 'lg',
  children,
  footer,
  headerAside,
  bodyClassName = '',
  bodyRef,
}: ModalShellProps) {
  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-[9999] font-body">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity duration-300 data-[closed]:opacity-0"
      />

      <div className="fixed inset-0 flex justify-center items-end sm:items-center sm:p-6">
        <DialogPanel
          transition
          className={`relative flex flex-col w-full ${SIZES[size]} max-h-[92dvh] sm:max-h-[88dvh] overflow-hidden rounded-t-3xl sm:rounded-3xl border border-white/10 bg-ink-2 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.95)] transition duration-300 ease-out data-[closed]:translate-y-8 data-[closed]:opacity-0 sm:data-[closed]:translate-y-0 sm:data-[closed]:scale-[0.97]`}
        >
          {/* Gold hairline */}
          <div className="top-0 right-10 left-10 z-20 absolute bg-gradient-to-r from-transparent via-gold/60 to-transparent h-px" />

          {/* Header */}
          <div className={`relative shrink-0 overflow-hidden border-b border-white/10 ${image ? 'pt-24 sm:pt-28' : ''}`}>
            {image && (
              <>
                <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-ink-2/80 to-ink-2/20" />
              </>
            )}
            {/* Mobile grab handle */}
            <div className="sm:hidden top-2.5 left-1/2 z-10 absolute bg-white/20 rounded-full w-10 h-1 -translate-x-1/2" />

            <div className="relative flex justify-between items-start gap-4 px-6 sm:px-8 pt-7 pb-5">
              <div className="min-w-0">
                {eyebrow && (
                  <p className="flex items-center gap-2 eyebrow text-gold">
                    <span className="bg-gold/70 w-6 h-px" />
                    {eyebrow}
                  </p>
                )}
                <DialogTitle className="mt-2 font-display font-bold text-bone text-3xl sm:text-4xl leading-tight">
                  {title}
                </DialogTitle>
                {subtitle && <p className="mt-2 text-smoke text-sm leading-relaxed">{subtitle}</p>}
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {headerAside}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="flex justify-center items-center bg-ink/60 backdrop-blur border border-white/15 hover:border-gold/60 rounded-full w-10 h-10 text-bone/80 hover:text-gold transition-colors cursor-pointer"
                >
                  <XMarkIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Body */}
          <div ref={bodyRef} className={`flex-1 min-h-0 overflow-y-auto overscroll-contain ${bodyClassName}`}>
            {children}
          </div>

          {footer && (
            <div className="bg-ink/60 backdrop-blur px-6 sm:px-8 py-4 border-white/10 border-t shrink-0">{footer}</div>
          )}
        </DialogPanel>
      </div>
    </Dialog>
  );
}

/** Small status pill used across popups. */
export function Pill({ tone = 'neutral', children }: { tone?: 'gold' | 'green' | 'neutral'; children: ReactNode }) {
  const tones = {
    gold: 'border-gold/40 bg-gold/10 text-gold',
    green: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
    neutral: 'border-white/15 bg-white/5 text-smoke',
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${tones[tone]}`}>
      {children}
    </span>
  );
}
