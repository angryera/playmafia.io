import { XMarkIcon } from "@heroicons/react/24/outline";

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
            {/* Version 0.837 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex sm:flex-row flex-col sm:items-center sm:space-x-4 space-y-2 sm:space-y-0">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.837
                </h3>
                <span className="bg-green-500/20 px-2 sm:px-3 py-1 rounded-full w-fit font-medium text-green-400 text-xs sm:text-sm">
                  Latest
                </span>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 12/09/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  New features
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Added Rank activation</p>
                  <p>• Added Pre-game vault activation</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.836 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex sm:flex-row flex-col sm:items-center sm:space-x-4 space-y-2 sm:space-y-0">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.836
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 11/06/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  New features
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Added story mode</p>
                  <p>• Added referral system</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.835 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex sm:flex-row flex-col sm:items-center sm:space-x-4 space-y-2 sm:space-y-0">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.835
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 10/21/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  New features
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Added Weekly missions</p>
                  <p>• Assigned new avatars to all users</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.834 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.834
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 6/10/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Balancing update
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Reduced 24h building yield with 28%</p>
                  <p>• Decreased building upgrade price with 70%</p>
                  <p>• Added GI Credits to crates</p>
                  <p>• Added Subscription items to crates</p>
                  <p>• Removed OG Nfts from crates</p>
                  <p>• You can now extend your subscription by renewing it.</p>
                  <p>
                    • Subscriptions can now be inventory items. If you have one
                    of these you can stock it, activate it or transfer it.
                  </p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.833 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.833
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 30/09/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Quality of life updates
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Added label option to garage.</p>
                  <p>• Removed email notice on bust outs.</p>
                  <p>• Improved caching setup and fixed on-site performance.</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.832 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.832
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 25/09/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  MAFIA Update
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Added game intelligence feature</p>
                  <p>• Added GI Credit asset</p>
                  <p>• Added new subscription plans (Player+ and Unlimited)</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.831 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.831
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 21/09/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Open source scripting
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Added scripting tools to documentation</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.830 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.830
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 19/09/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Worth update
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>
                    • Spent helper credits now contribute to your worth points
                  </p>
                  <p>• 30 day historic spend has been credited</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.829 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.829
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 19/09/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Strength update
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Added defense and offense values</p>
                  <p>• Manage your equipment</p>
                  <p>• All equipment setups are now city based</p>
                  <p>• Equipment no longer contributes to your worth score</p>
                  <p>• Equipment changes add a 3 hour cooldown</p>
                  <p>
                    • On site metrics page added to track staked tokens,
                    bullets, cash & helper credits
                  </p>
                  <p>• Race XP added to worth</p>
                  <p>• Shop owner profits reduced from 20% to 10% of sales.</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.828 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.828
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 09/09/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Bodyguard training balance
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Reduced cost of training with 75%</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.827 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.827
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 05/09/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  MAFIA Update
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Added on-site email communication system</p>
                  <p>• Added real-time chat sidebar</p>
                  <p>• Added bodyguard training ability</p>
                  <p>• Bodyguards added to shop</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.826 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.826
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 29/08/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  MAFIA Shop
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Added shop business</p>
                  <p>• Users can now buy guns, transport, armor and more.</p>
                  <p>• Owners get 20% of sales price</p>
                  <p>• 8 hour re-stock cooldown</p>
                  <p>• Limited stock amount per shop item</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.825 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.825
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 22/08/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Jail update
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Changed ability to navigate more pages while in jail</p>
                  <p>
                    • Users can now navigate and use all functions not related
                    to earning XP
                  </p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.825 Jackpot */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.825
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 22/08/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Jackpot Hall update
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Added Jackpot casino</p>
                  <p>
                    • Added ability to wager in-game assets against other
                    players
                  </p>
                  <p>
                    • Items eligible: Cash, Helper credits, Shop items, Mafia
                    token, keys & perk boxes
                  </p>
                  <p>• 3% fee goes to owner</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.824 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.824
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 19/08/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Helper bot balancing
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Increased upper limit to 5000 credits</p>
                  <p>
                    • Increased kill skill bot average success chance from 4% to
                    12%
                  </p>
                  <p>
                    • Decreased average bullet price on bullet bot from 650 to
                    200
                  </p>
                  <p>
                    • Added cash bonus ability to car helper bot for every car
                    stolen above 13 cars
                  </p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.823 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.823
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 14/08/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Added perk features to Helper bots
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• You can now combine up to 4 perks per helper bot</p>
                  <p>
                    • Perks greatly impact the outcome rewards of helper bots
                  </p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.822 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.822
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 09/08/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Perk update
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Added perk boxes</p>
                  <p>
                    • Added more than 100 unique perks that you can use to
                    impact your gameplay
                  </p>
                  <p>• Added free-claim converter of perk boxes</p>
                  <p>• Added MAFIA staking together with Perk activation</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.821 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.821
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 25/07/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Worth balance
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Added Kill skill to worth</p>
                  <p>• Added Bust out skill to worth</p>
                  <p>
                    • Fixed issue with cars to returning to garage after race
                  </p>
                  <p>• Fixed bidding issue on XP market auction</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.820 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.820
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 16/06/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Race update
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Added ability to Create or join races</p>
                  <p>• Added new XP type Race XP</p>
                  <p>• Added ability to lose health</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.819 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.819
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 7/06/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Hospital business
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Added hospital business</p>
                  <p>• Purchase health units up to 1000 max.</p>
                  <p>
                    • Added ability to convert health bulk items to liquid
                    units.
                  </p>
                  <p>• Hospital owners get 10% of health cash purchases</p>
                  <p>• All accounts gets 50 health as starting point</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.818 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.818
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 7/06/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Hospital business
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Added hospital business</p>
                  <p>• Purchase health units up to 1000 max.</p>
                  <p>
                    • Added ability to convert health bulk items to liquid
                    units.
                  </p>
                  <p>• Hospital owners get 10% of health cash purchases</p>
                  <p>• All accounts gets 50 health as starting point</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.817 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.817
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 3/06/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  XP Market update
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Added XP marketplace</p>
                  <p>
                    • Ability to list Rank XP, Kill XP, Race XP and Bust out XP
                    for sale
                  </p>
                  <p>• All sales function as auctions</p>
                  <p>• All successful sales pay a 30% fee</p>
                  <p>• Each new bid adds 60 minutes to the timer</p>
                  <p>• Each new bid requires a 5% increase</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.816 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.816
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 25/05/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Casino balance update
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Removed ability to keep a casino closed</p>
                  <p>
                    • Casinos will have 1 hour closing time after ownership
                    transfer
                  </p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.815 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.815
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 23/05/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Misc. updates
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Added bust out XP</p>
                  <p>• Bulk sell option added to garage</p>
                  <p>• To activate player+ you will use 1 key</p>
                  <p>• Key claim has been removed from player+</p>
                  <p>• Removed bullets from crates</p>
                  <p>• Added MAFIA tokens to crates</p>
                  <p>• Added keys to crates</p>
                  <p>• Added OG NFTs to crates</p>
                  <p>• Added Shop items to crates</p>
                  <p>• Added Noti credits to crates</p>
                  <p>• Added bodyguards to crates</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.814 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.814
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 21/05/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Balance update
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Map building yield reduced with 30%</p>
                  <p>• Bullet prices reduced with 40%</p>
                  <p>• Removed failed option for buying bullets</p>
                  <p>• Bulletfactory owners fee increased from 1% to 2%</p>
                  <p>• Bank business owners fee increased from 2% to 3%</p>
                  <p>
                    • Failed smuggling attempts now only give 20 min cooldown
                  </p>
                  <p>• Smuggling business owners fee increased from 1% to 2%</p>
                  <p>• Updated all helperbots to reflect changes</p>
                  <p>• Increased cash reward on regular crimes by 300%</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.813 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.813
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 15/05/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Worth page
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>
                    • Added ability to see what assets give you worth points
                  </p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.812 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.812
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 7/05/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Bank business
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Added bank business</p>
                  <p>• Users are now able to transfer cash between accounts</p>
                  <p>• Cash transfer fee 10%</p>
                  <p>• Bank owners get 2% of the fee</p>
                  <p>• 15 min cooldown between cash transfers</p>
                  <p>• Travel XP added</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.811 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.811
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 5/04/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Bullet factory
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Produce bullet stock every 120 min</p>
                  <p>
                    • Bullet price moves randomly per generation within a range
                  </p>
                  <p>
                    • Amount of bullets produced per generation is also random
                    within a range
                  </p>
                  <p>• Purchase cooldown is 2 hours</p>
                  <p>
                    • Bullet factory owners get 1% cash fee and 1% bullet fee.
                  </p>
                  <p>
                    • Added ability to deposit bullet bulk items into liquid
                    units
                  </p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.810 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.810
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 2/04/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Rank balancing
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>
                    • Added ability to still manual rank while having active
                    helper bots
                  </p>
                  <p>
                    • Ranking while having helper bots activated now gives 20%
                    of normal XP
                  </p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.809 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.809
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 17/03/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Ranking is now live!
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Updated main website design frame to left side menu</p>
                  <p>• Added ability to perform crimes</p>
                  <p>• Added ability to earn Rank XP</p>
                  <p>• Added ability to travel</p>
                  <p>• Added ability to go to jail</p>
                  <p>• Added garage</p>
                  <p>• Added ability to train kill skill xp</p>
                  <p>• Added ability to smuggle booze or narcotics</p>
                  <p>• Added helper bots</p>
                  <p>• Added ability to bust other players out of jail</p>
                  <p>• Added ranking leaderboard</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.808 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.808
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 06/02/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Slot machines are live
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Slotmachine casino business now available</p>
                  <p>• RTP 95%</p>
                  <p>• 3 wheels and 1 line</p>
                  <p>• Up to 10 auto spins</p>
                  <p>• Max win 500x</p>
                  <p>• Owners can set their own min and max bets.</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.807 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.807
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 06/02/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Misc. updates
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Increased roulette fee from 0.5% to 1%</p>
                  <p>
                    • Added cancellation fee of 1.5% to liquidity positions on
                    Exchange
                  </p>
                  <p>• Added Helper credits to Exchange converter</p>
                  <p>• Updated rank structure to contain 30 ranks</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.806 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.806
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 26/01/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Roulette casino live
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Double zero american roulette style</p>
                  <p>• RTP 95%</p>
                  <p>• Owners can manage min and max bets</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.805 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.805
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 21/01/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Cash history page
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Latest 20 balance changes to your cash is logged</p>
                  <p>• Track all your income and expenses</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.804 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.804
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 21/01/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Misc. updates
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Re-enabled converter feature in Exchange</p>
                  <p>
                    • Implemented dynamics price offers to converter based on
                    exchange listings
                  </p>
                  <p>• Deployed Marketing DAO</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.803 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.803
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 14/01/2025
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  OTC Exchange update
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>
                    • Added ability for users to create and accept OTC offers
                  </p>
                  <p>• Added compatibility with any game item</p>
                  <p>• Added dynamic cash fee based on traded item</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.802 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.802
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 26/12/2024
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Metaverse map live
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>
                    • 7,000 unique metaverse tiles available across 11 cities
                  </p>
                  <p>• Claim a metaverse tile by using a key</p>
                  <p>
                    • Upgrade your buildings to earn defense, offense and yield.
                  </p>
                  <p>• Added city developer role</p>
                  <p>• Added vault suspension feature</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Version 0.801 */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-4">
                <h3 className="font-bold text-white text-lg sm:text-xl">
                  Version 0.801
                </h3>
              </div>
              <div className="space-y-1 sm:space-y-2 text-white/70 text-xs sm:text-sm">
                <p>
                  <strong>Date:</strong> 10/12/2024
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-white text-base sm:text-lg">
                  Exchange is now live
                </h4>
                <div className="space-y-1.5 sm:space-y-2 text-white/50 text-sm sm:text-base">
                  <p>• Deposit feature. Buy cash directly from other users</p>
                  <p>
                    • Withdraw feature. Sell your cash as limit sells to the
                    protocol or other users
                  </p>
                  <p>
                    • All cash sales are done in MAFIA tokens. Sellers receive
                    tokens.
                  </p>
                  <p>
                    • Sellers manage their own liquidity positions and ratio
                    prices.
                  </p>
                  <p>• Added city developer role</p>
                  <p>• Added vault suspension feature</p>
                  <p>
                    • Update to vault splitter. 70% to vault, 28% to Exchange
                    buys and 2% to DAO
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-gray-700 border-t">
              <div className="space-y-2 sm:space-y-3 text-white/50 text-sm sm:text-base">
                <p>
                  Stay up to date with the latest changes and improvements to
                  PlayMafia. Follow us on our social channels for real-time
                  updates.
                </p>
                <p>
                  <strong>Next update:</strong> Coming soon with enhanced
                  gameplay features and new content.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
