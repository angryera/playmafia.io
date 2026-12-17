import { type ReactNode } from 'react';
import { ArrowTopRightOnSquareIcon, BugAntIcon, ClockIcon } from '@heroicons/react/24/outline';
import { SiTelegram } from 'react-icons/si';
import { EXTERNAL } from '../../consts/Nav';
import ModalShell from './ModalShell';

interface GameSupportProps {
  isOpen: boolean;
  onClose: () => void;
}

const FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSfsYw7dWUQ_hDEszFu7VlRyj2ObguclUlqF2pCJ-2uL_j6Yew/viewform';

export default function GameSupport({ isOpen, onClose }: GameSupportProps) {
  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      eyebrow="Game support"
      title="How can we help?"
      subtitle="Submit a ticket below and the team will get back to you."
    >
      <div className="gap-6 grid lg:grid-cols-[280px_1fr] p-6 sm:p-8">
        {/* Info column */}
        <aside className="space-y-3">
          <InfoCard icon={<ClockIcon className="w-5 h-5" />} title="Response time">
            <span className="flex items-center gap-2">
              <span className="bg-emerald-400 rounded-full w-1.5 h-1.5" /> Typically 24–48 hours
            </span>
          </InfoCard>
          <InfoCard icon={<SiTelegram className="w-4 h-4" />} title="Urgent issue?">
            Ask the community on Telegram for immediate help.
            <a
              href={EXTERNAL.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 mt-3 text-gold hover:text-gold-2 text-xs"
            >
              Open Telegram <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" />
            </a>
          </InfoCard>
          <InfoCard icon={<BugAntIcon className="w-5 h-5" />} title="Reporting a bug">
            Include your chain, wallet address and the exact steps to reproduce it.
          </InfoCard>
          <a
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex justify-center items-center gap-2 px-4 py-3 border border-white/15 hover:border-gold/60 rounded-full text-bone/80 hover:text-gold text-sm transition-colors"
          >
            Open form in a new tab <ArrowTopRightOnSquareIcon className="w-4 h-4" />
          </a>
        </aside>

        {/* Form */}
        <div className="bg-white shadow-inner border border-white/10 rounded-2xl overflow-hidden">
          <iframe
            src={`${FORM_URL}?embedded=true`}
            width="100%"
            frameBorder="0"
            marginHeight={0}
            marginWidth={0}
            title="Game Support Form"
            className="w-full h-[480px] sm:h-[560px]"
          >
            Loading support form…
          </iframe>
        </div>
      </div>
    </ModalShell>
  );
}

function InfoCard({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="bg-white/[0.03] p-4 border border-white/10 rounded-2xl">
      <div className="flex items-center gap-3">
        <span className="flex justify-center items-center bg-gold/10 border border-gold/30 rounded-xl w-9 h-9 text-gold">{icon}</span>
        <span className="font-semibold text-bone text-sm">{title}</span>
      </div>
      <div className="flex flex-col items-start mt-3 text-smoke text-sm leading-relaxed">{children}</div>
    </div>
  );
}
