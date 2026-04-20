import { XMarkIcon } from "@heroicons/react/24/outline";
import { CHANGE_LOG, UPDATES_FOOTER_TEXT } from "../../consts/ChangeLog";

interface UpdatesProps {
  isOpen: boolean;
  onClose: () => void;
}

const formatVersion = (version: string): string => {
  const semverMatch = version.match(/^(\d+)\.(\d{3})$/);

  if (!semverMatch) {
    return version;
  }

  const [, major, compactVersion] = semverMatch;
  const minor = compactVersion[0];
  const patch = Number(compactVersion.slice(1));

  return `${major}.${minor}.${patch}`;
};

export default function Updates({ isOpen, onClose }: UpdatesProps) {
  if (!isOpen) return null;

  return (
    <div className="z-[9999] fixed inset-0 overflow-y-auto">
      <div className="flex justify-center items-start sm:items-center p-2 sm:p-4 min-h-full">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal Content */}
        <div className="relative flex flex-col bg-[#191919] shadow-2xl mt-2 sm:mt-0 p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl w-full max-w-lg sm:max-w-2xl md:max-w-4xl max-h-[96vh] sm:max-h-[90vh]">
          {/* Header */}
          <div className="top-0 sticky bg-[#191919] px-2 sm:px-4 md:px-6 py-3 sm:py-4 border-gray-200/10 border-b rounded-t-lg sm:rounded-t-xl">
            <div className="flex justify-between items-center">
              <h2 className="font-bold text-white text-lg sm:text-xl md:text-2xl">
                Change Log
              </h2>
              <button
                onClick={onClose}
                className="hover:bg-gray-700/50 p-1.5 sm:p-2 rounded-lg transition-colors"
              >
                <XMarkIcon className="w-5 sm:w-6 h-5 sm:h-6 text-gray-400 hover:text-white" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-4 sm:space-y-6 px-2 sm:px-4 md:px-6 py-4 sm:py-6 overflow-y-auto">
            {CHANGE_LOG.map((entry, index) => (
              <div key={`${entry.version}-${entry.date}`}>
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex sm:flex-row flex-col sm:items-center sm:space-x-4 space-y-2 sm:space-y-0">
                    <h3 className="font-bold text-white text-lg sm:text-xl">
                      Version {formatVersion(entry.version)}
                    </h3>
                    {entry.latest && (
                      <span className="bg-green-500/20 px-2 sm:px-3 py-1 rounded-full w-fit font-medium text-green-400 text-xs sm:text-sm">
                        Latest
                      </span>
                    )}
                  </div>
                  <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                    <p>
                      <strong>Date:</strong> {entry.date}
                    </p>
                  </div>

                  {entry.sections.map((section) => (
                    <div key={`${entry.version}-${section.title}`} className="space-y-2 sm:space-y-3">
                      <h4 className="font-semibold text-white text-base sm:text-lg">
                        {section.title}
                      </h4>
                      <ul className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base list-disc list-inside">
                        {section.items.map((item) => (
                          <li key={`${entry.version}-${section.title}-${item}`}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {index < CHANGE_LOG.length - 1 && <hr className="border-gray-700 my-4 sm:my-6" />}
              </div>
            ))}

            {/* Footer */}
            <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-gray-700 border-t">
              <div className="space-y-2 sm:space-y-3 text-white/50 text-sm sm:text-base">
                <p>{UPDATES_FOOTER_TEXT.description}</p>
                <p>
                  <strong>Next update:</strong> {UPDATES_FOOTER_TEXT.nextUpdate}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
