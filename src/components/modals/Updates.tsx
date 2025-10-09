import { XMarkIcon } from '@heroicons/react/24/outline';

interface UpdatesProps {
  isOpen: boolean;
  onClose: () => void;
}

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
              <h2 className="font-bold text-white text-lg sm:text-xl md:text-2xl">Change Log</h2>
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
            
            {/* Version 0.854 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex sm:flex-row flex-col sm:items-center sm:space-x-4 space-y-2 sm:space-y-0">
                <h3 className="font-bold text-white text-lg sm:text-xl">Version 0.854</h3>
                <span className="bg-green-500/20 px-2 sm:px-3 py-1 rounded-full w-fit font-medium text-green-400 text-xs sm:text-sm">Latest</span>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p><strong>Date:</strong> 20/08/2025</p>
              </div>
              
              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">Balancing update</h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Reduced 20% 16th with 34%</p>
                  <p>• Decreased building upgrade price with 70%</p>
                  <p>• Increased upgrade capacity with 5%</p>
                  <p>• Added subscription bonus for creators</p>
                  <p>• Removed 5% 15% from results</p>
                  <p>• You can now extend your crypto power by investing it</p>
                  <p>• Recommended for you so investors think if you have one of these you can check it, activate it or transfer it</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.853 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">Version 0.853</h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p><strong>Date:</strong> 15/08/2025</p>
              </div>
              
              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">Performance improvements</h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Optimized game loading times by 40%</p>
                  <p>• Fixed memory leaks in blockchain transactions</p>
                  <p>• Improved wallet connection stability</p>
                  <p>• Enhanced mobile responsiveness</p>
                  <p>• Added new animations for better user experience</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.852 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">Version 0.852</h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p><strong>Date:</strong> 10/08/2025</p>
              </div>
              
              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">New features & bug fixes</h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Added support for Pulsechain network</p>
                  <p>• Introduced new robbery mechanics</p>
                  <p>• Fixed transaction confirmation delays</p>
                  <p>• Improved security measures for player assets</p>
                  <p>• Enhanced anti-cheat system</p>
                  <p>• Added new character customization options</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.851 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">Version 0.851</h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p><strong>Date:</strong> 05/08/2025</p>
              </div>
              
              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">Initial release</h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Launched on BNB Chain network</p>
                  <p>• Core gameplay mechanics implemented</p>
                  <p>• Basic stealing and robbing features</p>
                  <p>• Player registration and wallet integration</p>
                  <p>• Initial economic system</p>
                  <p>• Community features and social interactions</p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-gray-700 border-t">
              <div className="space-y-2 sm:space-y-3 text-white/50 text-sm sm:text-base">
                <p>
                  Stay up to date with the latest changes and improvements to PlayMafia.
                  Follow us on our social channels for real-time updates.
                </p>
                <p>
                  <strong>Next update:</strong> Coming soon with Base network support and enhanced gameplay features.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
