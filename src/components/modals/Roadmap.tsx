import { CheckIcon } from '@heroicons/react/24/outline';
import { FaRegHourglass } from 'react-icons/fa';
import { ROADMAP_ITEMS, type RoadmapItem } from '../../consts/Roadmap';
import ModalShell, { Pill } from './ModalShell';

interface RoadmapProps {
  isOpen: boolean;
  onClose: () => void;
}

// Group milestones by quarter, keeping their original order.
function groupByQuarter(items: RoadmapItem[]) {
  const groups: { label: string; items: RoadmapItem[] }[] = [];
  for (const item of items) {
    const label = item.quarter || item.date || 'Milestone';
    const last = groups[groups.length - 1];
    if (last && last.label === label) last.items.push(item);
    else groups.push({ label, items: [item] });
  }
  return groups;
}

export default function Roadmap({ isOpen, onClose }: RoadmapProps) {
  const done = ROADMAP_ITEMS.filter((i) => i.status === 'completed').length;
  const total = ROADMAP_ITEMS.length;
  const pct = Math.round((done / total) * 100);
  const groups = groupByQuarter(ROADMAP_ITEMS);

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      eyebrow="Roadmap"
      title="The road to the top table"
      subtitle="Where we've been, and where the family goes next."
    >
      {/* Progress */}
      <div className="px-6 sm:px-8 pt-6">
        <div className="bg-white/[0.03] p-5 border border-white/10 rounded-2xl">
          <div className="flex justify-between items-baseline">
            <span className="text-smoke text-sm">
              <span className="font-display font-bold text-bone text-2xl">{done}</span> of {total} milestones delivered
            </span>
            <span className="font-display font-bold text-gold text-2xl">{pct}%</span>
          </div>
          <div className="bg-white/10 mt-3 rounded-full h-2 overflow-hidden">
            <div className="bg-gradient-to-r from-gold/70 to-gold-2 rounded-full h-full" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="px-6 sm:px-8 py-8">
        {groups.map((group, gi) => {
          const groupDone = group.items.every((i) => i.status === 'completed');
          return (
            <section key={`${group.label}-${gi}`} className="relative gap-x-6 grid grid-cols-[88px_1fr] sm:grid-cols-[110px_1fr] pb-8 last:pb-0">
              {/* Spine */}
              {gi < groups.length - 1 && (
                <span className={`absolute left-[100px] sm:left-[122px] top-3 bottom-0 w-px ${groupDone ? 'bg-gold/50' : 'bg-white/10'}`} />
              )}
              <div className="pt-0.5 text-right">
                <span className={`font-semibold text-xs uppercase tracking-widest ${groupDone ? 'text-gold' : 'text-smoke'}`}>{group.label}</span>
              </div>
              <div className="relative space-y-2.5">
                <span
                  className={`absolute -left-[18px] top-1 h-3 w-3 rounded-full border-2 ${groupDone ? 'border-gold bg-gold' : 'border-white/30 bg-ink-2'}`}
                />
                {group.items.map((item) => {
                  const complete = item.status === 'completed';
                  return (
                    <div
                      key={item.id}
                      className={`flex items-center gap-3 rounded-2xl border p-3 pr-4 ${complete ? 'border-white/10 bg-white/[0.03]' : 'border-dashed border-white/15'}`}
                    >
                      <img
                        src={item.icon ?? '/assets/imgs/logo.png'}
                        alt=""
                        className={`h-9 w-9 shrink-0 rounded-full object-contain ${complete ? '' : 'grayscale opacity-60'}`}
                      />
                      <span className={`flex-1 text-sm font-medium ${complete ? 'text-bone' : 'text-bone/70'}`}>{item.title}</span>
                      {complete ? (
                        <Pill tone="green">
                          <CheckIcon className="w-3 h-3" strokeWidth={3} /> Done
                        </Pill>
                      ) : (
                        <Pill tone="gold">
                          <FaRegHourglass className="w-2.5 h-2.5" /> Upcoming
                        </Pill>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </ModalShell>
  );
}
