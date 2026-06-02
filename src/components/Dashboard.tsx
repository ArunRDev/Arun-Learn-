import React from 'react';
import { Flame, Compass, Award, Calendar, ExternalLink, ShieldCheck, ChevronRight } from 'lucide-react';
import { YOUTUBE_CHANNELS } from '../data';

interface DashboardProps {
  completedDaysCount: number;
  streak: number;
  toggleStreakDay: (dayIndex: number) => void;
  streakDays: number[];
  setActiveTab: (tab: string) => void;
}

export default function Dashboard({
  completedDaysCount,
  streak,
  toggleStreakDay,
  streakDays,
  setActiveTab
}: DashboardProps) {
  // Hardcoded stats based on count
  const consistencyLevel =
    completedDaysCount === 0
      ? 'Novice'
      : completedDaysCount > 40
      ? 'Fluent Speaker'
      : completedDaysCount > 15
      ? 'Aspirant (Improving)'
      : 'Beginner';

  const progressPercentage = Math.min(100, Math.round((completedDaysCount / 90) * 100));

  // Custom data for the elegant SVG verbal density chart
  const speechVolumeData = [
    { week: 'W1', minutes: 5, label: 'Fear Break' },
    { week: 'W2', minutes: 12, label: 'Grammar Focus' },
    { week: 'W3', minutes: 15, label: 'Sentence Build' },
    { week: 'W4', minutes: 22, label: 'Tech Words' },
    { week: 'W5', minutes: 28, label: 'Cloud vocab' },
    { week: 'W6', minutes: 35, label: 'Mock Pitch' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Premium Apple Title Row */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-black/[0.04]">
        <div>
          <h2 className="text-3xl font-display font-extrabold tracking-tight text-apple-gray-deep">
            Welcome Back, Arun
          </h2>
          <p className="text-sm text-black/50 font-medium">
            Let's break down the language barrier and get you that IT Job.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/15 rounded-xl text-emerald-700 text-xs font-bold flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Target: IT Interview Ready</span>
          </div>
        </div>
      </header>

      {/* Grid of Apple-Premium Rounded Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Progress Card */}
        <div className="bg-white border border-black/[0.04] rounded-3xl p-6 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-black/40 font-mono tracking-wider uppercase">
              Overall Roadmap Progress
            </span>
            <span className="text-xs font-bold text-apple-blue font-mono bg-apple-blue/5 px-2.5 py-1 rounded-full">
              {progressPercentage}%
            </span>
          </div>
          <div>
            <h3 className="text-4xl font-display font-extrabold text-apple-gray-deep tracking-tight">
              {completedDaysCount} <span className="text-lg font-semibold text-black/40">/ 90 Days</span>
            </h3>
            <div className="w-full bg-apple-gray-light rounded-full h-2.5 mt-4 overflow-hidden">
              <div
                className="bg-apple-blue h-2.5 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('roadmap')}
            className="mt-6 flex items-center justify-center gap-2 w-full py-2.5 bg-apple-gray-light hover:bg-black/[0.04] transition-all duration-300 rounded-xl text-xs font-bold text-apple-gray-deep"
          >
            Open Roadmap
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Consistency Level */}
        <div className="bg-white border border-black/[0.04] rounded-3xl p-6 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-black/40 font-mono tracking-wider uppercase">
              Confidence Index
            </span>
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></div>
          </div>
          <div>
            <span className="text-xs text-black/40 font-medium">Current Status</span>
            <h3 className="text-2xl font-display font-black text-apple-gray-deep mt-1 leading-tight">
              {consistencyLevel}
            </h3>
            <p className="text-xs text-black/50 mt-2 font-medium leading-relaxed">
              Arun, practicing for just 15 minutes daily converts fear into conversational fluency!
            </p>
          </div>
          <button
            onClick={() => setActiveTab('drills')}
            className="mt-6 flex items-center justify-center gap-2 w-full py-2.5 bg-apple-gray-light hover:bg-black/[0.04] transition-all duration-300 rounded-xl text-xs font-bold text-apple-gray-deep"
          >
            Start Practice Drill
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Current Active Streak */}
        <div className="bg-white border border-black/[0.04] rounded-3xl p-6 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-black/40 font-mono tracking-wider uppercase">
              Habit Tracker
            </span>
            <Flame className="w-5 h-5 text-amber-500 fill-amber-500" />
          </div>
          <div>
            <h3 className="text-4xl font-display font-extrabold text-apple-gray-deep tracking-tight">
              {streak} <span className="text-lg font-semibold text-black/40">Day Streak</span>
            </h3>
            <p className="text-xs text-black/50 mt-3 font-medium leading-relaxed">
              Tamil-medium students who achieve a 14-day speaking streak experience a profound speaking confidence jump.
            </p>
          </div>
          <button
            onClick={() => setActiveTab('interview')}
            className="mt-6 flex items-center justify-center gap-2 w-full py-2.5 bg-gradient-to-tr from-apple-blue to-purple-600 shadow-sm shadow-apple-blue/15 hover:opacity-95 transition-all duration-300 rounded-xl text-xs font-bold text-white"
          >
            Simulate Tech Interview
            <ChevronRight className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>

      {/* Two-Column Dashboard Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Speaking Growth & 14-Day Calendar Tracker */}
        <div className="lg:col-span-8 space-y-8">
          {/* Custom SVG Bar Chart - Professional & Interactive Visual Indicator */}
          <div className="bg-white border border-black/[0.04] rounded-3xl p-6 shadow-xs">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-md font-bold text-apple-gray-deep">
                  Estimated Daily Speaking Target (Minutes)
                </h3>
                <p className="text-xs text-black/40 font-medium">
                  Incremental speaking milestones over your 90 days.
                </p>
              </div>
              <div className="flex items-center gap-1.5 bg-apple-blue/5 text-apple-blue text-[10px] font-bold font-mono px-2 py-0.5 rounded-md">
                <Compass className="w-3.5 h-3.5" />
                <span>Exponential Curves</span>
              </div>
            </div>

            {/* Custom Interactive SVG Graph */}
            <div className="w-full h-44 flex items-end justify-between gap-2.5 pt-4">
              {speechVolumeData.map((d, index) => (
                <div key={index} className="flex-1 flex flex-col items-center group relative cursor-pointer">
                  {/* Speech Bubble Tooltip */}
                  <div className="absolute bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-apple-gray-deep text-white text-[10px] font-bold px-2 py-1 rounded-lg shadow-sm whitespace-nowrap">
                    {d.minutes} mins/day ({d.label})
                  </div>
                  {/* Dynamic Height Bar */}
                  <div
                    className="w-full bg-apple-gray-light hover:bg-apple-blue/25 transition-all duration-500 rounded-xl relative overflow-hidden"
                    style={{ height: `${d.minutes * 3}px` }}
                  >
                    <div
                      className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-apple-blue to-cyan-400 rounded-xl transition-all duration-1000 ease-out"
                      style={{ height: `${completedDaysCount > index * 10 ? '100' : '30'}%` }}
                    ></div>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-black/30 mt-2.5">{d.week}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 14-Day Streak Calendar Grid */}
          <div className="bg-white border border-black/[0.04] rounded-3xl p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <div>
                <h3 className="text-md font-bold text-apple-gray-deep">
                  Active Practice Attendance Track
                </h3>
                <p className="text-xs text-black/40 font-medium">
                  Toggle day cells to mark speaking completions.
                </p>
              </div>
              <div className="flex items-center gap-1 text-[11px] font-bold text-black/40 font-mono bg-apple-gray-light px-2.5 py-1 rounded-lg border border-black/[0.02]">
                <Calendar className="w-3.5 h-3.5" />
                <span>14-Day Micro Cycles</span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-7 gap-3">
              {Array.from({ length: 14 }).map((_, i) => {
                const dayNum = i + 1;
                const isChecked = streakDays.includes(dayNum);
                return (
                  <button
                    key={dayNum}
                    onClick={() => toggleStreakDay(dayNum)}
                    className={`p-3.5 rounded-2xl border text-center transition-all duration-300 relative select-none group ${
                      isChecked
                        ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-800 font-bold'
                        : 'bg-[#fafafa] border-black/[0.04] hover:bg-white hover:border-black/10'
                    }`}
                  >
                    <div className="text-[10px] font-mono text-black/40 group-hover:text-black/60 font-medium uppercase">
                      {"W" + Math.ceil(dayNum / 7) + " D" + (((dayNum - 1) % 7) + 1)}
                    </div>
                    <div className="text-lg font-display font-extrabold mt-1.5 leading-none">
                      {isChecked ? '✓' : '•'}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Curated Spoken English Playlists & Helpful Mentorship Focus */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[#fafafa] border border-black/[0.04] rounded-3xl p-6 shadow-xs flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="p-1 px-2.5 bg-apple-blue/5 border border-apple-blue/10 text-apple-blue rounded-full text-[10px] font-extrabold font-mono uppercase tracking-wider">
                  Target Resources
                </span>
              </div>
              <h3 className="text-md font-bold text-apple-gray-deep mb-3">
                Curated Tamil-Medium Spoken Playlists
              </h3>
              <p className="text-xs text-black/50 leading-relaxed mb-6 font-medium">
                These Channels and playlist portals have been curated because of their clear simplified explanations for Native Tamil-medium developers.
              </p>

              {/* YouTube Links Panel */}
              <div className="space-y-3">
                {YOUTUBE_CHANNELS.slice(0, 3).map((chan, index) => (
                  <a
                    key={index}
                    href={chan.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex justify-between items-start p-3 bg-white hover:bg-white/95 border border-black/[0.03] hover:border-black/10 rounded-2xl group transition-all duration-300 text-left"
                  >
                    <div className="min-w-0 pr-2">
                      <p className="text-xs font-bold text-apple-gray-deep truncate block">
                        {chan.name}
                      </p>
                      <p className="text-[10px] text-black/40 truncate block mt-0.5">
                        {chan.description}
                      </p>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-black/30 group-hover:text-apple-blue flex-shrink-0 transition-colors mt-0.5" />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-black/[0.04] pt-4">
              <div className="p-3.5 bg-yellow-400/[0.03] border border-yellow-400/10 rounded-2xl flex items-start gap-2.5">
                <Award className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-bold text-apple-gray-deep leading-tight">
                    Arun's Career Focus
                  </p>
                  <p className="text-[10px] text-black/50 leading-relaxed mt-1 font-medium">
                    Do not worry about native accents. Indian tech business interviewers only check if you can express technical solutions logically and clearly without hesitation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
