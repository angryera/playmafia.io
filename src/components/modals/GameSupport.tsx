import { XMarkIcon } from '@heroicons/react/24/outline';

interface GameSupportProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function GameSupport({ isOpen, onClose }: GameSupportProps) {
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
        <div className="relative flex flex-col bg-[#191919] shadow-2xl mt-2 sm:mt-0 p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl w-full max-w-lg sm:max-w-xl md:max-w-3xl max-h-[96vh] sm:max-h-[90vh]">
          {/* Header */}
          <div className="top-0 sticky bg-[#191919] px-2 sm:px-4 md:px-6 py-3 sm:py-4 border-gray-200/10 border-b rounded-t-lg sm:rounded-t-xl">
            <div className="flex justify-between items-center">
              <h2 className="font-bold text-white text-lg sm:text-xl md:text-2xl">Game Support</h2>
              <button
                onClick={onClose}
                className="hover:bg-gray-700/50 p-1.5 sm:p-2 rounded-lg transition-colors"
              >
                <XMarkIcon className="w-5 sm:w-6 h-5 sm:h-6 text-gray-400 hover:text-white" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="px-2 sm:px-4 md:px-6 py-4 sm:py-6 overflow-y-auto">
            <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
              <p className="text-white/70 text-sm sm:text-base">
                Need help with PlayMafia? Submit a support ticket using the form below and our team will get back to you as soon as possible.
              </p>
              <div className="flex items-center space-x-2 text-white/50 text-xs sm:text-sm">
                <div className="bg-green-500 rounded-full w-2 h-2"></div>
                <span>Typical response time: 24-48 hours</span>
              </div>
            </div>

            {/* Embedded Google Form */}
            <div className="bg-white rounded-lg overflow-hidden">
              <iframe 
                src="https://docs.google.com/forms/d/e/1FAIpQLSfsYw7dWUQ_hDEszFu7VlRyj2ObguclUlqF2pCJ-2uL_j6Yew/viewform?embedded=true" 
                width="100%" 
                height="500"
                frameBorder="0" 
                marginHeight={0} 
                marginWidth={0}
                title="Game Support Form"
                className="w-full h-[400px] sm:h-[500px] md:h-[600px]"
              >
                Loading support form...
              </iframe>
            </div>

            {/* Footer */}
            <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-gray-700 border-t">
              <div className="space-y-1.5 sm:space-y-2 text-white/50 text-xs sm:text-sm">
                <p>
                  <strong>For urgent issues:</strong> Join our Telegram group for immediate community support.
                </p>
                <p>
                  <strong>Bug reports:</strong> Please include detailed steps to reproduce the issue.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
