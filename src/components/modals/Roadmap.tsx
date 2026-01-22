import { useEffect } from 'react';
import { XMarkIcon, CheckIcon } from '@heroicons/react/24/outline';
import { CDN_BASE_URL, CHAIN_LOGOS_URL } from '../../configs/Link';
import { FaRegHourglass } from "react-icons/fa";


interface RoadmapProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Roadmap({ isOpen, onClose }: RoadmapProps) {
  // Disable body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      // Save current scroll position
      const scrollY = window.scrollY;

      // Apply styles to prevent scrolling
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';

      return () => {
        // Restore scroll position and re-enable scrolling
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        document.body.style.overflow = '';
        window.scrollTo(0, scrollY);
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const roadmapItems = [
    {
      id: 1,
      title: "MAFIA Announcement",
      date: "14/05/2024",
      quarter: "",
      status: "completed",
      side: "center"
    },
    {
      id: 2,
      title: "BNB Deployment",
      date: "",
      quarter: "Q2 2024",
      status: "completed",
      icon: `${CHAIN_LOGOS_URL}/bnb.png`,
      side: "left"
    },
    {
      id: 3,
      title: "PLS Deployment",
      date: "",
      quarter: "Q2 2024",
      status: "completed",
      icon: `${CHAIN_LOGOS_URL}/pls.png`,
      side: "right"
    },
    {
      id: 4,
      title: "Players & family creation",
      date: "",
      quarter: "Q2 2024",
      status: "completed",
      icon: `/assets/imgs/logo.png`,
      side: "left"
    },
    {
      id: 5,
      title: "Inventory & Marketplace",
      date: "",
      quarter: "Q2 2024",
      status: "completed",
      icon: `/assets/imgs/logo.png`,
      side: "right"
    },
    {
      id: 6,
      title: "PLS Vault requirement met",
      date: "",
      quarter: "Q3 2024",
      status: "completed",
      icon: `${CHAIN_LOGOS_URL}/pls.png`,
      side: "left"
    },
    {
      id: 7,
      title: "Exchange & Metaverse",
      date: "",
      quarter: "Q4 2024",
      status: "completed",
      icon: `/assets/imgs/logo.png`,
      side: "right"
    },
    {
      id: 8,
      title: "Businesses & Ranking",
      date: "",
      quarter: "Q1 2025",
      status: "completed",
      icon: `/assets/imgs/logo.png`,
      side: "left"
    },
    {
      id: 9,
      title: "Equipment & XP Market",
      date: "",
      quarter: "Q2 2025",
      status: "completed",
      icon: `/assets/imgs/logo.png`,
      side: "right"
    },
    {
      id: 10,
      title: "Perks & Communication",
      date: "",
      quarter: "Q3 2025",
      status: "completed",
      icon: `/assets/imgs/logo.png`,
      side: "left"
    },
    {
      id: 11,
      title: "Story mode & missions",
      date: "",
      quarter: "Q4 2025",
      status: "completed",
      icon: `/assets/imgs/logo.png`,
      side: "right"
    },
    {
      id: 12,
      title: "Playmafia.io Rebrand",
      date: "",
      quarter: "Q4 2025",
      status: "completed",
      icon: `/assets/imgs/logo.png`,
      side: "left"
    },
    {
      id: 13,
      title: "Marketing campaign",
      date: "",
      quarter: "Q4 2025",
      status: "pending",
      icon: `/assets/imgs/logo.png`,
      side: "right"
    },
    {
      id: 14,
      title: "Group crimes",
      date: "",
      quarter: "Q4 2025",
      status: "pending",
      icon: `/assets/imgs/logo.png`,
      side: "left"
    },
    {
      id: 15,
      title: "BASE Chain Deployment",
      date: "",
      quarter: "Q4 2025",
      status: "pending",
      icon: `${CHAIN_LOGOS_URL}/base.png`,
      side: "right"
    },
    {
      id: 16,
      title: "Monad Chain Deployment",
      date: "",
      quarter: "Q4 2025",
      status: "pending",
      icon: `${CHAIN_LOGOS_URL}/monad.png`,
      side: "left"
    },
    {
      id: 17,
      title: "Tokenomics change",
      date: "",
      quarter: "Q1 2026",
      status: "pending",
      icon: `/assets/imgs/icons/currency.png`,
      side: "right"
    },
    {
      id: 18,
      title: "Killing & Vault enabled",
      date: "",
      quarter: "Q1 2026",
      status: "pending",
      icon: `/assets/imgs/logo.png`,
      side: "left"
    },
    {
      id: 19,
      title: "Exchange listings",
      date: "",
      quarter: "Q2 2026",
      status: "pending",
      icon: `/assets/imgs/icons/currency.png`,
      side: "right"
    },
    {
      id: 20,
      title: "Chainlink CCIP integration",
      date: "",
      quarter: "Q2 2026",
      status: "pending",
      icon: `${CDN_BASE_URL}/3rd-brandings/chainlink.png`,
      side: "left"
    },
    {
      id: 21,
      title: "Protocol decentralization",
      date: "",
      quarter: "Q3 2026",
      status: "pending",
      icon: `/assets/imgs/logo.png`,
      side: "right"
    }
  ];

  return (
    <div className="z-[9999] fixed inset-0 overflow-hidden">
      <div className="flex justify-center items-start sm:items-center p-2 sm:p-4 min-h-full">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal Content */}
        <div className="relative bg-[#191919] shadow-2xl mt-2 sm:mt-0 border-[#262626] border-1 rounded-lg sm:rounded-2xl w-full max-w-lg sm:max-w-2xl md:max-w-4xl max-h-[96vh] sm:max-h-[90vh] overflow-hidden">
          {/* Header */}
          <div className="flex justify-between items-center px-4 sm:px-6 md:px-8 py-4 sm:py-6">
            <div className="flex-1 text-center">
              <h2 className="font-bold text-white text-lg sm:text-xl md:text-2xl lg:text-4xl">Road map</h2>
            </div>
            <button
              onClick={onClose}
              className="p-1 sm:p-2 text-gray-400 hover:text-white transition-colors"
            >
              <XMarkIcon className="w-5 sm:w-6 h-5 sm:h-6" />
            </button>
          </div>

          {/* Content */}
          <div className="px-4 sm:px-6 md:px-8 py-8 sm:py-6 max-h-[calc(96vh-80px)] sm:max-h-[calc(90vh-120px)] overflow-y-auto">
            <div className="relative mx-auto max-w-4xl">
              {/* Vertical Timeline Line - Hide on mobile, show on desktop */}
              <div className="hidden md:block top-20 left-1/2 absolute bg-[#282727] w-2 h-full -translate-x-1/2 transform"></div>

              {/* Timeline Items */}
              <div className="space-y-6 md:space-y-12">
                {roadmapItems.map((item) => (
                  <div key={item.id} className="relative">
                    {/* Hide separate quarter labels on mobile, show only on desktop */}
                    {item.side === 'left' && (
                      <div className="hidden md:block top-1/2 left-[50%] z-10 absolute -translate-x-1/2 -translate-y-1/2">
                        <span className="flex justify-center items-center bg-[#282727] px-2 py-1 rounded-lg text-[#999999] text-xs">
                          {item.quarter || item.date}
                        </span>
                      </div>
                    )}
                    {item.side === 'right' && (
                      <div className="hidden md:block top-1/2 right-[50%] z-10 absolute -translate-y-1/2 translate-x-1/2">
                        <span className="flex justify-center items-center bg-[#282727] px-2 py-1 rounded-lg text-[#999999] text-xs">
                          {item.quarter || item.date}
                        </span>
                      </div>
                    )}

                    {/* Content Card */}
                    {item.side === 'center' ? (
                      // Center card (MAFIA Announcement)
                      <div className="flex justify-center">
                        <div className={`w-100 px-6 py-4 rounded-xl`}>
                          <div className="relative flex flex-col items-center gap-2 bg-[#282727] p-5 rounded-xl text-center">
                            <img src={`/assets/imgs/logo.png`} alt={item.title} className="-top-10 left-[50%] absolute bg-[#282727] p-4 rounded-full size-20 translate-x-[-50%]" />

                            <h3 className="z-10 font-bold text-white text-lg">{item.title}</h3>
                            {item.date && (
                              <div className="flex justify-center items-center gap-2">
                                <CheckIcon className="w-4 h-4 text-green-400" />
                                <span className="text-[#999999] text-sm">{item.date}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      // Left/Right cards
                      <div className={`flex ${item.side === 'left' ? 'justify-start' : 'justify-end'}`}>
                        <div className={`relative w-full sm:w-80 md:w-72 ${item.side === 'left' ? 'md:mr-12' : 'md:ml-12'}`}>
                          <span
                            className="hidden md:block top-0 absolute"
                            style={{
                              right: item.side === 'right' ? '100%' : 'auto',
                              left: item.side === 'left' ? '100%' : 'auto',
                              top: '50%',
                              transform: 'translateY(-50%)',
                              width: '120px',
                              height: '8px',
                              backgroundColor: '#2a2a2a',
                            }}
                          />

                          {/* Quarter/Date Header */}
                          {(item.quarter || item.date) && (
                            <div className="sm:hidden sm:mb-2">
                              <span className="inline-block bg-[#2a2a2a] px-3 py-1 sm:rounded-md rounded-t-md font-medium text-[#999999] text-xs">
                                {item.quarter || item.date}
                              </span>
                            </div>
                          )}

                          <div className={`p-4 rounded-b-xl rounded-br-xl sm:rounded-xl bg-[#2a2a2a]`}>
                            <div className="flex items-start gap-3">
                              <img src={item.icon} alt={item.title} className="flex-shrink-0 w-10 h-10 object-contain" />

                              <div className="flex-1 min-w-0">
                                <h3 className="mb-2 font-bold text-white text-sm">{item.title}</h3>
                                {item.status === 'completed' && (
                                  <div className="flex items-center gap-1">
                                    <CheckIcon className="w-3 h-3 text-green-400" />
                                    <span className="text-[#999999] text-xs">Completed</span>
                                  </div>
                                )}

                                {
                                  item.status === 'pending' && (
                                    <div className="flex items-center gap-1">
                                      <FaRegHourglass className="w-3 h-3 text-[#999999]" />
                                      <span className="text-[#999999] text-xs">Pending</span>
                                    </div>
                                  )
                                }
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
