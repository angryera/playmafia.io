import { XMarkIcon } from '@heroicons/react/24/outline';

import { termsSections } from './termsContent';

function renderParagraph(text: string, emphasis?: string) {
  if (!emphasis) return text;

  const start = text.indexOf(emphasis);
  return <>{text.slice(0, start)}<strong className="text-white/90">{emphasis}</strong>{text.slice(start + emphasis.length)}</>;
}

interface TermsOfServiceProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TermsOfService({ isOpen, onClose }: TermsOfServiceProps) {
  if (!isOpen) return null;

  return (
    <div className="z-[9999] fixed inset-0 overflow-y-auto">
      <div className="flex justify-center items-start sm:items-center p-2 sm:p-4 min-h-full">
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

        <div className="relative flex flex-col bg-[#191919] shadow-2xl mt-2 sm:mt-0 p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl w-full max-w-lg sm:max-w-2xl md:max-w-4xl max-h-[96vh] sm:max-h-[90vh]">
          <div className="top-0 sticky bg-[#191919] px-2 sm:px-4 md:px-6 py-3 sm:py-4 border-gray-200/10 border-b rounded-t-lg sm:rounded-t-xl">
            <div className="flex justify-between items-center">
              <h2 className="font-bold text-white text-lg sm:text-xl md:text-2xl">Playmafia.io Terms of Service</h2>
              <button
                type="button"
                aria-label="Close Terms of Service"
                onClick={onClose}
                className="hover:bg-gray-700/50 p-1.5 sm:p-2 rounded-lg transition-colors"
              >
                <XMarkIcon className="w-5 sm:w-6 h-5 sm:h-6 text-gray-400 hover:text-white" />
              </button>
            </div>
          </div>

          <div className="space-y-6 px-2 sm:px-4 md:px-6 py-4 sm:py-6 overflow-y-auto">
            <div className="space-y-1 text-white text-sm sm:text-base">
              <p><strong>Version:</strong> 4.2</p>
              <p><strong>Platform:</strong> Playmafia.io</p>
              <p><strong>Website:</strong> <a className="underline" href="https://playmafia.io">https://playmafia.io</a></p>
              <p><strong>Last Updated:</strong> October 22, 2026</p>
            </div>

            {termsSections.map((section) => (
              <section key={section.heading} className="space-y-3 sm:space-y-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">{section.heading}</h3>
                <div className="space-y-2 sm:space-y-3 text-white/70 text-sm sm:text-base">
                  {section.blocks.map((block, index) => {
                    if (block.kind === 'paragraph') {
                      return block.text === 'info@playmafia.io' ? (
                        <p key={index}>
                          <a className="underline text-white" href="mailto:info@playmafia.io">info@playmafia.io</a>
                        </p>
                      ) : <p key={index}>{renderParagraph(block.text, block.emphasis)}</p>;
                    }

                    const List = block.kind === 'ordered' ? 'ol' : 'ul';
                    return (
                      <List key={index} className={`space-y-2 pl-6 ${block.kind === 'ordered' ? 'list-decimal' : 'list-disc'}`}>
                        {block.items.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}
                      </List>
                    );
                  })}
                </div>
              </section>
            ))}

            <p className="text-white/50 text-sm text-center">END OF TERMS OF SERVICE — VERSION 4.2</p>
          </div>
        </div>
      </div>
    </div>
  );
}
