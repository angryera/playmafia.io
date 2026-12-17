import { useMemo, useState } from 'react';
import { CHANGE_LOG, UPDATES_FOOTER_TEXT } from '../../consts/ChangeLog';
import { formatVersion } from '../../helpers/version';
import ModalShell, { Pill } from './ModalShell';

interface UpdatesProps {
  isOpen: boolean;
  onClose: () => void;
}

const PAGE = 8;

export default function Updates({ isOpen, onClose }: UpdatesProps) {
  const [shown, setShown] = useState(PAGE);
  const entries = useMemo(() => CHANGE_LOG.slice(0, shown), [shown]);
  const latest = CHANGE_LOG[0];

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      eyebrow="Change log"
      title="What's new in the underworld"
      subtitle={latest ? `Latest: version ${formatVersion(latest.version)}, released ${latest.date}.` : undefined}
      footer={
        <div className="flex sm:flex-row flex-col justify-between sm:items-center gap-2 text-smoke text-xs">
          <span>{UPDATES_FOOTER_TEXT.description}</span>
          <span className="text-bone/70 shrink-0">
            <span className="text-gold">Next:</span> {UPDATES_FOOTER_TEXT.nextUpdate}
          </span>
        </div>
      }
    >
      <ol className="relative px-6 sm:px-8 py-8">
        <span className="top-10 bottom-10 left-[2.15rem] sm:left-[2.65rem] absolute bg-gradient-to-b from-gold/60 via-white/10 to-transparent w-px" />
        {entries.map((entry) => (
          <li key={`${entry.version}-${entry.date}`} className="relative pb-10 pl-10 last:pb-2">
            <span
              className={`absolute left-0 top-1.5 flex h-[18px] w-[18px] items-center justify-center rounded-full border ${entry.latest ? 'border-gold bg-gold/20' : 'border-white/20 bg-ink-2'}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${entry.latest ? 'bg-gold' : 'bg-white/30'}`} />
            </span>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h3 className="font-display font-bold text-bone text-2xl">v{formatVersion(entry.version)}</h3>
              {entry.latest && <Pill tone="gold">Latest</Pill>}
              <span className="text-smoke text-xs">{entry.date}</span>
            </div>

            <div className="gap-3 grid mt-4">
              {entry.sections.map((section) => (
                <div key={`${entry.version}-${section.title}`} className="bg-white/[0.03] p-4 sm:p-5 border border-white/10 rounded-2xl">
                  <h4 className="font-semibold text-bone text-sm">{section.title}</h4>
                  <ul className="space-y-2 mt-3">
                    {section.items.map((item) => (
                      <li key={item} className="flex gap-3 text-smoke text-sm leading-relaxed">
                        <span className="bg-gold/70 mt-2 rounded-full w-1 h-1 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>

      {shown < CHANGE_LOG.length && (
        <div className="px-6 sm:px-8 pb-8 text-center">
          <button
            onClick={() => setShown((n) => n + PAGE)}
            className="px-6 py-2.5 border border-white/15 hover:border-gold/60 rounded-full text-bone/80 hover:text-gold text-sm transition-colors cursor-pointer"
          >
            Show older releases ({CHANGE_LOG.length - shown} more)
          </button>
        </div>
      )}
    </ModalShell>
  );
}
