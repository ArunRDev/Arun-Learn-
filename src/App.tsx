import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Roadmap from './components/Roadmap';
import PracticeDrills from './components/PracticeDrills';
import MockInterview from './components/MockInterview';
import Resources from './components/Resources';
import { getSpokenEnglishRoadmap } from './data';
import { DayTask } from './types';
import { BookOpen, Sparkles, Menu } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [roadmap, setRoadmap] = useState<DayTask[]>(() => {
    const rawData = getSpokenEnglishRoadmap();
    try {
      const savedCompletions = localStorage.getItem('fluid_english_completions');
      if (savedCompletions) {
        const completedNums: number[] = JSON.parse(savedCompletions);
        return rawData.map((day) => ({
          ...day,
          isCompleted: completedNums.includes(day.dayNum),
        }));
      }
    } catch (e) {
      console.error("Local storage completions read error", e);
    }
    return rawData;
  });

  const [streakDays, setStreakDays] = useState<number[]>(() => {
    try {
      const savedStreaks = localStorage.getItem('fluid_english_attendance');
      if (savedStreaks) {
        return JSON.parse(savedStreaks);
      }
    } catch (e) {
      console.error("Local storage streaks read error", e);
    }
    return [1]; // default day 1 checked
  });

  // Calculate completed days
  const completedDaysCount = roadmap.filter((day) => day.isCompleted).length;

  useEffect(() => {
    try {
      const completedNums = roadmap.filter((day) => day.isCompleted).map((day) => day.dayNum);
      localStorage.setItem('fluid_english_completions', JSON.stringify(completedNums));
    } catch (e) {
      console.error("Storage saves completions failure", e);
    }
  }, [roadmap]);

  useEffect(() => {
    try {
      localStorage.setItem('fluid_english_attendance', JSON.stringify(streakDays));
    } catch (e) {
      console.error("Storage saves attendance failure", e);
    }
  }, [streakDays]);

  const toggleDayCompletion = (dayNum: number) => {
    setRoadmap((prev) =>
      prev.map((day) => {
        if (day.dayNum === dayNum) {
          return { ...day, isCompleted: !day.isCompleted };
        }
        return day;
      })
    );
  };

  const toggleStreakDay = (dayIndex: number) => {
    setStreakDays((prev) => {
      if (prev.includes(dayIndex)) {
        return prev.filter((d) => d !== dayIndex).sort((a, b) => a - b);
      } else {
        return [...prev, dayIndex].sort((a, b) => a - b);
      }
    });
  };

  // Switch workspace frame panels cleanly
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard
            completedDaysCount={completedDaysCount}
            streak={streakDays.length}
            toggleStreakDay={toggleStreakDay}
            streakDays={streakDays}
            setActiveTab={setActiveTab}
          />
        );
      case 'roadmap':
        return (
          <Roadmap
            roadmap={roadmap}
            toggleDayCompletion={toggleDayCompletion}
          />
        );
      case 'drills':
        return <PracticeDrills />;
      case 'interview':
        return <MockInterview />;
      case 'resources':
        return <Resources />;
      default:
        return (
          <Dashboard
            completedDaysCount={completedDaysCount}
            streak={streakDays.length}
            toggleStreakDay={toggleStreakDay}
            streakDays={streakDays}
            setActiveTab={setActiveTab}
          />
        );
    }
  };

  return (
    <div className="flex h-screen bg-[#fcfcfd] overflow-hidden antialiased">
      {/* Sidebar Navigation Drawer (Zoho inspired layout) */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        streak={streakDays.length}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main interactive panel canvas (Apple elegant minimalist style) */}
      <main className="flex-1 flex flex-col min-w-0 bg-white relative">
        {/* Apple Style Floating Toolbar Header */}
        <header className="px-4 md:px-8 py-4 border-b border-black/[0.03] bg-white/[0.8] backdrop-blur-md sticky top-0 flex items-center justify-between z-20">
          <div className="flex items-center gap-3">
            {/* Mobile Layout Menu Hamburger Trigger */}
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="p-1.5 hover:bg-black/[0.03] rounded-lg md:hidden text-black/60 transition-colors focus:outline-none"
              aria-label="Toggle Navigation Options"
            >
              <Menu className="w-5.0 h-5.0" />
            </button>
            <span className="text-xs font-mono text-black/40 font-bold bg-apple-gray-light px-2.5 py-1 rounded-lg">
              Arun's Mentorship Portal
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setActiveTab('resources')}
              className="px-3.5 py-2 hover:bg-[#fafafa] active:scale-95 border border-black/[0.04] rounded-xl flex items-center gap-2 text-xs font-bold font-display transition-all"
            >
              <BookOpen className="w-4 h-4 text-apple-blue" />
              <span className="hidden sm:inline">Mentorship Resources Bank</span>
              <span className="sm:hidden">Bank</span>
            </button>
          </div>
        </header>

        {/* Dynamic Inner Component Workspace Router Frame */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 max-w-7xl w-full mx-auto pb-24">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
