import React from 'react';
import { Compass, BookOpen, Mic, MessageSquare, Flame, Award, User, X } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  streak: number;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ activeTab, setActiveTab, streak, isOpen, onClose }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Compass, subText: 'Overview & metrics' },
    { id: 'roadmap', label: '90-Day Roadmap', icon: BookOpen, subText: 'Daily checklist' },
    { id: 'drills', label: 'Practice Drills', icon: Mic, subText: 'Timer & exercises' },
    { id: 'interview', label: 'Mock Interview', icon: MessageSquare, subText: 'AI speech coach' },
  ];

  return (
    <>
      {/* Mobile Drawer Overlay Background Blur */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/25 backdrop-blur-xs z-40 md:hidden transition-all duration-300"
        />
      )}

      <aside className={`w-68 border-r border-black/5 bg-[#fafafa]/95 backdrop-blur-md flex flex-col h-screen select-none fixed inset-y-0 left-0 z-50 transform ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } transition-transform duration-300 ease-in-out md:relative md:translate-x-0`}>
        {/* Premium Apple Branding */}
        <div className="p-6 pb-2 border-b border-black/[0.03] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-apple-blue to-violet-500 shadow-md flex items-center justify-center text-white text-xl font-display font-bold">
              fI
            </div>
            <div>
              <h1 className="font-display font-extrabold text-lg tracking-tight text-apple-gray-deep leading-tight">
                FluentIT
              </h1>
              <p className="text-[10px] text-black/40 font-mono tracking-widest uppercase">
                English Mentor
              </p>
            </div>
          </div>

          {/* Close Sidebar Button for Mobile Viewports */}
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-black/[0.03] rounded-lg md:hidden text-black/40 hover:text-black/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav List */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <p className="text-[10px] font-mono tracking-wider text-black/30 font-semibold px-2 mb-3 uppercase">
            Learning Portal
          </p>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  onClose(); // Self-closing triggers on mobile
                }}
                className={`w-full flex items-center gap-3.5 px-3.5 py-3 rounded-xl transition-all duration-300 text-left ${
                  isActive
                    ? 'bg-apple-blue text-white shadow-sm shadow-apple-blue/20 font-medium'
                    : 'text-black/60 hover:text-black/80 hover:bg-black/[0.02]'
                }`}
              >
                <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-white' : 'text-black/40'}`} />
                <div>
                  <p className="text-sm font-semibold leading-tight">{item.label}</p>
                  <p className={`text-[10px] leading-tight mt-0.5 ${isActive ? 'text-white/70' : 'text-black/30'}`}>
                    {item.subText}
                  </p>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Premium User Profile Widget */}
        <div className="p-4 border-t border-black/[0.04] bg-white/40">
          <div className="bg-white rounded-2xl border border-black/[0.03] p-3.5 flex items-center gap-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-apple-gray-light flex items-center justify-center text-apple-gray-deep border border-black/[0.03]">
              <User className="w-5 h-5 text-black/50" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-xs font-bold text-apple-gray-deep truncate leading-tight">
                Arun
              </h3>
              <p className="text-[10px] text-black/40 leading-none mt-1 truncate">
                MCA Cloud & UI/UX Aspirant
              </p>
            </div>
            <div className="flex items-center gap-0.5 bg-amber-500/10 text-amber-600 px-2 py-1 rounded-lg text-[10px] font-bold font-mono">
              <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span>{streak}d</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
