import { XMarkIcon } from '@heroicons/react/24/outline';

interface TermsOfServiceProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TermsOfService({ isOpen, onClose }: TermsOfServiceProps) {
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
              <h2 className="font-bold text-white text-lg sm:text-xl md:text-2xl">Terms of Service</h2>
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
            <div className="space-y-2 text-white text-sm sm:text-base">
              <p><strong>Effective Date:</strong> October 7, 2025</p>
              <p><strong>Last Updated:</strong> [Insert Date]</p>
            </div>

            <div className="space-y-3 sm:space-y-4 text-white/50 text-sm sm:text-base">
              <p>
                These Terms of Service ("Agreement," "Terms") govern your access to and use of the
                website, services, and blockchain-based game (the "Game") operated by [Playmafia.io
                Name/Team Name] ("Playmafia.io," "we," "us," or "our"). By creating a free account,
                accessing, or using the Game, you ("User," "you," or "your") acknowledge that you
                have read, understood, and agree to be bound by these Terms.
              </p>
              <p>
                If you do not agree with these Terms, do not create an account, access the Game, or
                otherwise use our services.
              </p>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <h3 className="font-bold text-white text-lg sm:text-xl">1. Eligibility</h3>
              <div className="space-y-2 sm:space-y-3 text-white/50 text-sm sm:text-base">
                <p>
                  1.1 You must be at least 18 years old (or the legal age of majority in your jurisdiction)
                  to create an account and use the Game.
                </p>
                <p>
                  1.2 By creating an account, you represent and warrant that you meet these eligibility
                  requirements and have the legal capacity to enter into this Agreement.
                </p>
                <p>
                  1.3 Users are solely responsible for ensuring that their participation in the Game
                  complies with all applicable laws, regulations, and restrictions in their jurisdiction.
                </p>
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <h3 className="font-bold text-white text-lg sm:text-xl">2. Description of the Game</h3>
              <div className="space-y-2 sm:space-y-3 text-white/50 text-sm sm:text-base">
                <p>
                  2.1 The Game is a blockchain-based entertainment platform that involves mechanics
                  of stealing, robbing, and otherwise obtaining in-game assets from other players.
                </p>
                <p>
                  2.2 Players can interact with smart contracts, trade digital assets, and participate in
                  various game activities that may involve risk and potential loss of in-game value.
                </p>
                <p>
                  2.3 All in-game assets, currencies, and items are digital and exist solely within the
                  Game environment on supported blockchain networks.
                </p>
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <h3 className="font-bold text-white text-lg sm:text-xl">3. Account Registration and Security</h3>
              <div className="space-y-2 sm:space-y-3 text-white/50 text-sm sm:text-base">
                <p>
                  3.1 To participate in the Game, you must connect a compatible cryptocurrency wallet
                  and may need to create an account on our platform.
                </p>
                <p>
                  3.2 You are solely responsible for maintaining the security of your wallet, private keys,
                  and any account credentials.
                </p>
                <p>
                  3.3 You agree to provide accurate and complete information during registration and to
                  update such information as necessary.
                </p>
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <h3 className="font-bold text-white text-lg sm:text-xl">4. Risks and Disclaimers</h3>
              <div className="space-y-2 sm:space-y-3 text-white/50 text-sm sm:text-base">
                <p>
                  4.1 Participation in the Game involves inherent risks, including but not limited to the
                  potential loss of digital assets, cryptocurrency, and in-game items.
                </p>
                <p>
                  4.2 The Game operates on blockchain networks, which may be subject to network
                  congestion, technical issues, or other disruptions beyond our control.
                </p>
                <p>
                  4.3 We do not guarantee the continuous availability, functionality, or performance of
                  the Game or any blockchain network.
                </p>
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <h3 className="font-bold text-white text-lg sm:text-xl">5. Intellectual Property</h3>
              <div className="space-y-2 sm:space-y-3 text-white/50 text-sm sm:text-base">
                <p>
                  5.1 The Game, including all content, features, and functionality, is owned by the Playmafia.io
                  and is protected by international copyright, trademark, and other intellectual property laws.
                </p>
                <p>
                  5.2 You are granted a limited, non-exclusive, non-transferable license to access and use
                  the Game for personal entertainment purposes only.
                </p>
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <h3 className="font-bold text-white text-lg sm:text-xl">6. Prohibited Activities</h3>
              <div className="space-y-2 sm:space-y-3 text-white/50 text-sm sm:text-base">
                <p>
                  6.1 You agree not to engage in any activities that may compromise the security, integrity,
                  or availability of the Game or its systems.
                </p>
                <p>
                  6.2 Prohibited activities include but are not limited to: cheating, exploiting bugs,
                  reverse engineering, or attempting to gain unauthorized access to game systems.
                </p>
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <h3 className="font-bold text-white text-lg sm:text-xl">7. Limitation of Liability</h3>
              <div className="space-y-2 sm:space-y-3 text-white/50 text-sm sm:text-base">
                <p>
                  7.1 To the maximum extent permitted by law, the Playmafia.io shall not be liable for any
                  indirect, incidental, special, consequential, or punitive damages arising from your use
                  of the Game.
                </p>
                <p>
                  7.2 Our total liability to you for all claims arising from or related to the Game shall
                  not exceed the amount you paid to us, if any, in the 12 months preceding the claim.
                </p>
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <h3 className="font-bold text-white text-lg sm:text-xl">8. Modifications</h3>
              <div className="space-y-2 sm:space-y-3 text-white/50 text-sm sm:text-base">
                <p>
                  8.1 We reserve the right to modify these Terms at any time. Changes will be effective
                  immediately upon posting on our website.
                </p>
                <p>
                  8.2 Your continued use of the Game after any changes constitutes acceptance of the
                  modified Terms.
                </p>
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <h3 className="font-bold text-white text-lg sm:text-xl">9. Contact Information</h3>
              <div className="space-y-2 sm:space-y-3 text-white/50 text-sm sm:text-base">
                <p>
                  If you have any questions about these Terms of Service, please contact us at:
                </p>
                <p>
                  Email: [Insert Email]<br />
                  Website: playmafia.io
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
