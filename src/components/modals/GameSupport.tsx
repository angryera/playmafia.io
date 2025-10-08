import { XMarkIcon } from '@heroicons/react/24/outline';

interface GameSupportProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function GameSupport({ isOpen, onClose }: GameSupportProps) {
  if (!isOpen) return null;

  return (
    <div className="z-[9999] fixed inset-0 overflow-y-auto">
      <div className="flex justify-center items-center p-4 min-h-full">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal Content */}
        <div className="relative flex flex-col bg-[#191919] shadow-2xl p-8 rounded-xl w-full max-w-3xl max-h-[90vh]">
          {/* Header */}
          <div className="top-0 sticky bg-[#191919] px-6 py-4 border-gray-200/10 border-b rounded-t-xl">
            <div className="flex justify-between items-center">
              <h2 className="font-bold text-white text-2xl">Game Support</h2>
              <button
                onClick={onClose}
                className="hover:bg-gray-50 p-2 rounded-lg transition-colors"
              >
                <XMarkIcon className="w-6 h-6 text-gray-500" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="px-6 py-6 overflow-y-auto">
            <div className="space-y-4 mb-6">
              <p className="text-white/70 text-sm">
                Need help with PlayMafia? Submit a support ticket using the form below and our team will get back to you as soon as possible.
              </p>
              <div className="flex items-center space-x-2 text-white/50 text-xs">
                <div className="bg-green-500 rounded-full w-2 h-2"></div>
                <span>Typical response time: 24-48 hours</span>
              </div>
            </div>

            {/* Embedded Google Form */}
            <div className="bg-white rounded-lg overflow-hidden">
              <iframe 
                src="https://docs.google.com/forms/d/e/1FAIpQLSfsYw7dWUQ_hDEszFu7VlRyj2ObguclUlqF2pCJ-2uL_j6Yew/viewform?embedded=true" 
                width="100%" 
                height="600" 
                frameBorder="0" 
                marginHeight={0} 
                marginWidth={0}
                title="Game Support Form"
                className="w-full"
              >
                Loading support form...
              </iframe>
            </div>

            {/* Footer */}
            <div className="mt-6 pt-4 border-gray-700 border-t">
              <div className="space-y-2 text-white/50 text-xs">
                <p>
                  <strong>For urgent issues:</strong> Join our Discord server for immediate community support.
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
