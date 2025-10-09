import { useEffect } from 'react';
import { XMarkIcon, CheckIcon } from '@heroicons/react/24/outline';
import { CHAIN_LOGOS_URL } from '../../consts/Link';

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
      date: "10.23.2022",
      quarter: "",
      status: "completed",
      side: "center"
    },
    {
      id: 2,
      title: "BNB Game deployment",
      date: "",
      quarter: "Q1 2023",
      status: "completed",
      icon: `${CHAIN_LOGOS_URL}/bnb.png`,
      side: "left"
    },
    {
      id: 3,
      title: "PLS Game deployment",
      date: "",
      quarter: "Q2 2023",
      status: "completed",
      icon: `${CHAIN_LOGOS_URL}/pls.png`,
      side: "right"
    },
    {
      id: 4,
      title: "Players & family creation",
      date: "",
      quarter: "Q2 2023",
      status: "completed",
      icon: `/assets/imgs/logo.png`,
      side: "left"
    },
    {
      id: 5,
      title: "Inventory & marketplace",
      date: "",
      quarter: "Q3 2023",
      status: "completed",
      icon: `/assets/imgs/logo.png`,
      side: "right"
    },
    {
      id: 6,
      title: "Advanced gameplay features",
      date: "",
      quarter: "Q4 2024",
      status: "upcoming",
      icon: `/assets/imgs/logo.png`,
      side: "left"
    }
  ];

  return (
    <div className="z-[9999] fixed inset-0 overflow-hidden">
      <div className="flex justify-center items-center p-4 min-h-full">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal Content */}
        <div className="relative bg-[#191919] shadow-2xl border-[#262626] border-1 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
          {/* Header */}
          <div className="flex justify-between items-center px-8 py-6">
            <div className="flex-1 text-center">
              <h2 className="font-bold text-white text-4xl">Road map</h2>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <XMarkIcon className="w-6 h-6" />
            </button>
          </div>

          {/* Content */}
          <div className="px-8 py-6 max-h-[calc(90vh-120px)] overflow-y-auto">
            <div className="relative mx-auto max-w-4xl">
              {/* Vertical Timeline Line */}
              <div className="top-20 left-1/2 absolute bg-[#282727] w-2 h-full -translate-x-1/2 transform"></div>

              {/* Timeline Items */}
              <div className="space-y-12">
                {roadmapItems.map((item) => (
                  <div key={item.id} className="relative">
                    {item.side === 'left' && (
                      <div className="top-1/2 left-[50%] z-10 absolute -translate-x-1/2 -translate-y-1/2">
                        <span className="flex justify-center items-center bg-[#282727] px-2 py-1 rounded-lg text-[#999999] text-xs">
                          {item.quarter || item.date}
                        </span>
                      </div>
                    )}
                    {item.side === 'right' && (
                      <div className="top-1/2 right-[50%] z-10 absolute -translate-y-1/2 translate-x-1/2">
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
                        <div className={`relative w-72 ${item.side === 'left' ? 'mr-12' : 'ml-12'}`}>
                          <span
                            className="top-0 absolute"
                            style={{
                              right: item.side === 'right' ? '100%' : 'auto',
                              left: item.side === 'left' ? '100%' : 'auto',
                              top: '50%',
                              transform: 'translateY(-50%)',
                              width: '120px',
                              height: '8px',
                              backgroundColor: '#2a2a2a',
                              display: 'block',
                            }}
                          />
                          <div className={`p-4 rounded-xl bg-[#2a2a2a]`}>
                            <div className="flex items-center gap-3">
                              <img src={item.icon} alt={item.title} className="w-10 h-10" />

                              <div className="flex-1">
                                <h3 className="mb-1 font-bold text-white text-sm">{item.title}</h3>
                                {item.status === 'completed' && (
                                  <div className="flex items-center gap-1">
                                    <CheckIcon className="w-3 h-3 text-green-400" />
                                    <span className="text-[#999999] text-xs">Completed</span>
                                  </div>
                                )}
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

          {/* Footer */}
          <div className="bg-[#0f0f0f] px-8 py-4 border-[#262626] border-t">
            <p className="text-gray-400 text-sm text-center">
              Stay tuned for more exciting updates and features coming to PlayMafia.io
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
