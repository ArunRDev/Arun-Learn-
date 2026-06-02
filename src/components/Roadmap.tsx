import React, { useState } from 'react';
import { CheckCircle2, ChevronRight, Play, Search, AlertCircle, Filter, Check } from 'lucide-react';
import { DayTask } from '../types';

interface RoadmapProps {
  roadmap: DayTask[];
  toggleDayCompletion: (dayNum: number) => void;
}

export default function Roadmap({ roadmap, toggleDayCompletion }: RoadmapProps) {
  const [selectedMonth, setSelectedMonth] = useState<1 | 2 | 3>(1);
  const [activeDayNum, setActiveDayNum] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'done' | 'pending'>('all');

  // Filter based on month bounds
  const getDaysForMonth = (month: 1 | 2 | 3) => {
    const minDay = (month - 1) * 30 + 1;
    const maxDay = month * 30;
    return roadmap.filter((day) => day.dayNum >= minDay && day.dayNum <= maxDay);
  };

  const daysInActiveMonth = getDaysForMonth(selectedMonth);

  // Apply search query and completion filter
  const filteredDays = daysInActiveMonth.filter((day) => {
    const matchesSearch =
      day.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      day.taskDescription.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCompletion =
      filterType === 'all' ||
      (filterType === 'done' && day.isCompleted) ||
      (filterType === 'pending' && !day.isCompleted);

    return matchesSearch && matchesCompletion;
  });

  const activeDay = roadmap.find((day) => day.dayNum === activeDayNum) || roadmap[0];

  return (
    <div className="space-y-8 animate-fade-in text-apple-gray-deep">
      {/* Title section */}
      <header className="pb-2 border-b border-black/[0.04] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-display font-extrabold tracking-tight">
            The 90-Day Roadmap
          </h2>
          <p className="text-sm text-black/50 font-medium">
            Personalized progressive checklist to build high-grade communication confidence.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-black/30" />
          <input
            type="text"
            placeholder="Search lessons & checklists..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs font-semibold pl-10 pr-4 py-2.5 bg-white border border-black/5 hover:border-black/10 focus:border-apple-blue rounded-xl outline-none transition-all"
          />
        </div>
      </header>

      {/* Month Tabs Slider (Apple design style) */}
      <div className="flex bg-[#fafafa] border border-black/[0.04] p-1.5 rounded-2xl max-w-lg">
        {([
          { id: 1, label: '🌱 Month 1: Foundation', shortLabel: '🌱 Month 1', desc: 'Days 1-30' },
          { id: 2, label: '⚡ Month 2: Tech Speak', shortLabel: '⚡ Month 2', desc: 'Days 31-60' },
          { id: 3, label: '🏆 Month 3: Interviews', shortLabel: '🏆 Month 3', desc: 'Days 61-90' },
        ] as const).map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setSelectedMonth(tab.id);
              // Auto-set the first day of that month as active helper
              setActiveDayNum((tab.id - 1) * 30 + 1);
            }}
            className={`flex-1 text-center py-2.5 px-2 rounded-xl transition-all duration-300 relative ${
              selectedMonth === tab.id
                ? 'bg-white shadow-sm font-semibold'
                : 'text-black/50 hover:text-black/80'
            }`}
          >
            <p className="text-xs font-bold leading-tight">
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.shortLabel}</span>
            </p>
            <p className="text-[9px] text-black/30 font-mono font-bold leading-tight mt-0.5">{tab.desc}</p>
          </button>
        ))}
      </div>

      {/* Main interactive grid zone */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: List of Days in month */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-black/40 font-mono tracking-wider uppercase">
              Month {selectedMonth} Activities ({filteredDays.length})
            </span>

            {/* Filter buttons */}
            <div className="flex bg-[#fafafa] border border-black/[0.03] p-1 rounded-xl gap-0.5 text-[10px] font-bold">
              {(['all', 'done', 'pending'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`px-3 py-1.5 rounded-lg capitalize transition-all ${
                    filterType === type ? 'bg-white shadow-xs font-bold text-apple-gray-deep' : 'text-black/40 hover:text-black/60'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[500px] overflow-y-auto pr-2 border border-black/[0.02] p-4 bg-[#fafafa]/40 rounded-3xl">
            {filteredDays.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <AlertCircle className="w-8 h-8 text-black/20 mx-auto mb-2" />
                <p className="text-xs font-bold text-black/40">No entries match filters.</p>
              </div>
            ) : (
              filteredDays.map((day) => (
                <div
                  key={day.dayNum}
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveDayNum(day.dayNum)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveDayNum(day.dayNum);
                    }
                  }}
                  className={`p-3 rounded-2xl text-left transition-all relative border cursor-pointer select-none ${
                    activeDayNum === day.dayNum
                      ? 'border-apple-blue bg-white shadow-sm ring-1 ring-apple-blue/10'
                      : 'border-black/[0.02] bg-white hover:bg-[#fafafa]'
                  }`}
                >
                  {/* Task Circle Checkbox */}
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] font-mono font-bold text-black/30">
                      Day {day.dayNum}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleDayCompletion(day.dayNum);
                      }}
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-all ${
                        day.isCompleted
                          ? 'bg-emerald-500 text-white'
                          : 'bg-black/[0.03] hover:bg-black/10'
                      }`}
                    >
                      {day.isCompleted && <Check className="w-3.5 h-3.5 stroke-[3px]" />}
                    </button>
                  </div>

                  <h4 className={`text-xs font-bold leading-snug mt-3 truncate block ${day.isCompleted ? 'line-through text-black/30' : 'text-apple-gray-deep'}`}>
                    {day.title}
                  </h4>
                  <span className="text-[9px] font-mono text-black/30 bg-black/[0.03] px-1.5 py-0.5 rounded-md mt-2 inline-block capitalize">
                    {day.category}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Column: Card Details (Apple side pane style) */}
        <div className="lg:col-span-5">
          <div className="bg-white border border-black/[0.04] rounded-3xl p-6 shadow-sm space-y-6 sticky top-8">
            <div className="pb-3 border-b border-black/[0.04]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-extrabold text-apple-blue tracking-widest uppercase">
                  ACTIVE MISSION DETAIL
                </span>
                <span className="text-xs font-mono font-bold text-black/40">
                  DAY {activeDay.dayNum} OF 90
                </span>
              </div>
              <h3 className="text-xl font-display font-extrabold text-apple-gray-deep mt-2 leading-tight">
                {activeDay.title}
              </h3>
            </div>

            <div className="space-y-4">
              {/* Objective */}
              <div>
                <p className="text-[10px] font-mono text-black/40 font-bold uppercase tracking-wider mb-1.5">
                  Task Guidelines
                </p>
                <p className="text-xs text-black/70 leading-relaxed font-semibold">
                  {activeDay.taskDescription}
                </p>
              </div>

              {/* Tamil Advice translation hint */}
              {activeDay.tamilHint && (
                <div className="p-3.5 bg-apple-gray-light border border-black/5 rounded-2xl">
                  <p className="text-[10px] font-mono text-apple-blue font-bold uppercase tracking-wider mb-1">
                    Tamil Guidance (உதவிக் குறிப்பு)
                  </p>
                  <p className="text-xs text-apple-gray-deep font-semibold leading-relaxed">
                    {activeDay.tamilHint}
                  </p>
                </div>
              )}
            </div>

            {/* Launch Actions */}
            <div className="pt-2 space-y-3">
              <a
                href={activeDay.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 bg-red-600 hover:bg-red-700 active:scale-95 transition-all text-white text-xs font-bold rounded-xl shadow-xs"
              >
                <Play className="w-4 h-4 fill-white" />
                Open Learning Resource on YouTube
              </a>

              <button
                onClick={() => toggleDayCompletion(activeDay.dayNum)}
                className={`w-full py-3 text-xs font-bold rounded-xl transition-all border ${
                  activeDay.isCompleted
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                    : 'border-black/[0.05] bg-[#fafafa] hover:bg-[#f3f3f3]'
                }`}
              >
                {activeDay.isCompleted ? '✓ Marked as Completed' : 'Mark Day as Done'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
