import { useEffect, useRef, useState } from 'react';
import { termsSections } from './termsContent';
import ModalShell, { Pill } from './ModalShell';

function renderParagraph(text: string, emphasis?: string) {
  if (!emphasis) return text;
  const start = text.indexOf(emphasis);
  return <>{text.slice(0, start)}<strong className="font-semibold text-bone">{emphasis}</strong>{text.slice(start + emphasis.length)}</>;
}

interface TermsOfServiceProps {
  isOpen: boolean;
  onClose: () => void;
}

const sectionId = (i: number) => `tos-section-${i}`;

export default function TermsOfService({ isOpen, onClose }: TermsOfServiceProps) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // Highlight the section currently at the top of the scroll area
  useEffect(() => {
    const body = bodyRef.current;
    if (!isOpen || !body) return;
    const onScroll = () => {
      const top = body.getBoundingClientRect().top + 80;
      let current = 0;
      termsSections.forEach((_, i) => {
        const el = document.getElementById(sectionId(i));
        if (el && el.getBoundingClientRect().top <= top) current = i;
      });
      setActive(current);
    };
    body.addEventListener('scroll', onScroll, { passive: true });
    return () => body.removeEventListener('scroll', onScroll);
  }, [isOpen]);

  const jump = (i: number) => {
    const body = bodyRef.current;
    const el = document.getElementById(sectionId(i));
    if (!body || !el) return;
    body.scrollTo({ top: el.offsetTop - 24, behavior: 'smooth' });
  };

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      eyebrow="Legal"
      title="Terms of Service"
      subtitle="Playmafia.io · Version 4.2"
      headerAside={<span className="hidden sm:inline-flex"><Pill tone="gold">v4.2</Pill></span>}
      bodyRef={bodyRef}
      bodyClassName="relative"
    >
      <div className="lg:gap-10 lg:grid lg:grid-cols-[230px_1fr] px-6 sm:px-8 py-8">
        {/* Table of contents */}
        <nav className="hidden lg:block">
          <div className="top-0 sticky">
            <p className="mb-3 caps text-smoke">Contents</p>
            <ol className="space-y-0.5 pr-2 border-white/10 border-l max-h-[60dvh] overflow-y-auto">
              {termsSections.map((s, i) => (
                <li key={s.heading}>
                  <button
                    onClick={() => jump(i)}
                    className={`-ml-px block w-full border-l py-1.5 pl-4 text-left text-xs leading-snug transition-colors cursor-pointer ${i === active ? 'border-gold text-gold' : 'border-transparent text-smoke hover:text-bone'}`}
                  >
                    {s.heading}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        {/* Content */}
        <article className="max-w-3xl">
          <div className="flex flex-wrap gap-x-6 gap-y-1 bg-white/[0.03] mb-8 px-5 py-4 border border-white/10 rounded-2xl text-smoke text-sm">
            <span><span className="text-bone">Version:</span> 4.2</span>
            <span><span className="text-bone">Platform:</span> Playmafia.io</span>
            <span>
              <span className="text-bone">Website:</span>{' '}
              <a className="text-gold hover:text-gold-2 underline underline-offset-4" href="https://playmafia.io">playmafia.io</a>
            </span>
          </div>

          {termsSections.map((section, i) => (
            <section key={section.heading} id={sectionId(i)} className="pb-8 scroll-mt-6">
              <h3 className="font-display font-bold text-bone text-xl sm:text-2xl">{section.heading}</h3>
              <div className="space-y-3 mt-4 text-smoke text-sm sm:text-[15px] leading-relaxed">
                {section.blocks.map((block, index) => {
                  if (block.kind === 'paragraph') {
                    return block.text === 'info@playmafia.io' ? (
                      <p key={index}>
                        <a className="text-gold hover:text-gold-2 underline underline-offset-4" href="mailto:info@playmafia.io">info@playmafia.io</a>
                      </p>
                    ) : (
                      <p key={index}>{renderParagraph(block.text, block.emphasis)}</p>
                    );
                  }
                  const List = block.kind === 'ordered' ? 'ol' : 'ul';
                  return (
                    <List
                      key={index}
                      className={`space-y-2 pl-6 marker:text-gold/70 ${block.kind === 'ordered' ? 'list-decimal' : 'list-disc'}`}
                    >
                      {block.items.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}
                    </List>
                  );
                })}
              </div>
            </section>
          ))}

          <p className="pt-6 border-white/10 border-t caps text-smoke/60 text-center">
            End of Terms of Service · Version 4.2
          </p>
        </article>
      </div>
    </ModalShell>
  );
}
