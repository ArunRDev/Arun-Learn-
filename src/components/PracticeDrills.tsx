import React, { useState, useEffect, useRef } from 'react';
import { Clock, Play, Pause, RotateCcw, ShieldAlert, Sparkles, BookOpen } from 'lucide-react';

export default function PracticeDrills() {
  // Timer state
  const [timeLeft, setTimeLeft] = useState(600); // 10 min default
  const [isRunning, setIsRunning] = useState(false);
  const [selectedDuration, setSelectedDuration] = useState(600);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Sound effect fallback (using Web Audio API to generate a delightful focus bell)
  const playFocusBell = () => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime); // Pitch A5
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 1.2);
    } catch (e) {
      console.log('Audio alert fallback error', e);
    }
  };

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            playFocusBell();
            clearInterval(timerRef.current!);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning]);

  const handleSetTimer = (secs: number) => {
    setIsRunning(false);
    setSelectedDuration(secs);
    setTimeLeft(secs);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(selectedDuration);
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(remainder).padStart(2, '0')}`;
  };

  // Tamil-to-English interactive cognitive swapper items
  const cognitiveSwapperData = [
    {
      tamil: "எனக்கு ஆங்கிலம் பேசுவதற்கு பயமாக இருக்கிறது.",
      conceptError: "Direct translations focus on weakness. In IT, we substitute 'fear' with 'learning flow'.",
      english: "I am actively working on refining my spoken communication daily."
    },
    {
      tamil: "அந்த கோடு அல்லது டிசைன்ல ஏதோ தப்பு இருக்கு, நான் சரி பண்றேன்.",
      conceptError: "Do not say 'Tappu' (mistake) bluntly. Use corporate refinement terms.",
      english: "We identified a minor layout mismatch, and I am fine-tuning it now."
    },
    {
      tamil: "எனக்கு அனுபவம் இல்லை, ஆனா நான் கத்துக்குவேன்.",
      conceptError: "Avoid apologizing for having zero experience. State your technical adaptability.",
      english: "While I am launching my professional career, my adaptability to new cloud systems is very high."
    },
    {
      tamil: "நண்பா, உன்னோட மெயில் பாத்தேன், அதுல சில டவுட் இருக்கு.",
      conceptError: "Translate friendly workplace clarifications into polite technical reviews.",
      english: "Thank you for the detailed brief. I have noted a few query parameters for alignment."
    }
  ];

  const [activeSwapIdx, setActiveSwapIdx] = useState(0);

  return (
    <div className="space-y-8 animate-fade-in text-apple-gray-deep">
      {/* Header */}
      <header className="pb-2 border-b border-black/[0.04]">
        <h2 className="text-3xl font-display font-extrabold tracking-tight">Focus Drill Arena</h2>
        <p className="text-sm text-black/50 font-medium">
          Daily active exercises designed to reconstruct speech motor skills for Tamil medium aspirants.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Core Drills lists */}
        <div className="lg:col-span-8 space-y-6">
          {/* Mirror talking guide */}
          <div className="bg-white border border-black/[0.04] rounded-3xl p-6 shadow-xs">
            <div className="flex items-center gap-3.5 mb-4">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-600">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-md font-bold">The Mirror Talking Routine</h3>
                <p className="text-xs text-black/40 font-medium">Do this for 5 minutes straight initially.</p>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { title: "Elongate Mouth Movements", detail: "Speak slowly, separating syllables wide. Tamil is spoken with minimal lip stretch; English requires full mouth opening." },
                { title: "Sustain Eye Contact", detail: "Fix your gaze on your eyes in the mirror. It simulates high-intensity interview atmospheres, instantly breaking talking panic." },
                { title: "Remove Verbal Slag", detail: "Consciously pause instead of filler sounds. Trade 'aaa', 'eee', 'Basically', or 'You know' for a 1-second clean silence." }
              ].map((item, index) => (
                <div key={index} className="flex gap-3 p-3 text-left">
                  <div className="text-xs font-mono font-extrabold text-apple-blue">{index + 1}.</div>
                  <div>
                    <h4 className="text-xs font-bold">{item.title}</h4>
                    <p className="text-xs text-black/50 leading-relaxed font-semibold mt-1">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tamil-to-English Cognitive Mind-Swapper (Interactive widget based on Code requirements) */}
          <div className="bg-white border border-black/[0.04] rounded-3xl p-6 shadow-xs space-y-4">
            <div>
              <h3 className="text-md font-bold">Tamil ⟶ Corporate English Cognitive Swapper</h3>
              <p className="text-xs text-black/40 font-medium">Rebuild your thinking patterns directly. Skip direct literal translations.</p>
            </div>

            <div className="bg-[#fafafa] border border-black/[0.03] p-5 rounded-2xl relative space-y-3">
              <span className="text-[10px] font-mono tracking-wider font-extrabold text-black/30 bg-black/[0.03] px-2 py-0.5 rounded-md uppercase">
                Tamil Thought Pattern
              </span>
              <p className="text-md font-bold text-apple-gray-deep leading-relaxed">
                "{cognitiveSwapperData[activeSwapIdx].tamil}"
              </p>

              <div className="my-3 border-t border-dashed border-black/[0.06] pt-3">
                <span className="text-[10px] font-mono font-extrabold text-[#f59e0b] block uppercase">
                  ⚠️ Direct-translation warning:
                </span>
                <p className="text-xs text-black/50 leading-relaxed font-medium mt-1">
                  {cognitiveSwapperData[activeSwapIdx].conceptError}
                </p>
              </div>

              <div className="pt-3 border-t border-black/[0.03]">
                <span className="text-[10px] font-mono tracking-wider font-extrabold text-apple-blue bg-apple-blue/5 px-2 py-0.5 rounded-md uppercase">
                  Refined Corporate English Wording (Read Aloud 5×)
                </span>
                <p className="text-md font-display font-black text-apple-blue leading-relaxed mt-2.5">
                  "{cognitiveSwapperData[activeSwapIdx].english}"
                </p>
              </div>
            </div>

            {/* Slider Switcher controls */}
            <div className="flex gap-2 justify-end pt-1">
              {cognitiveSwapperData.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSwapIdx(idx)}
                  className={`w-3.5 h-3.5 rounded-full border transition-all ${
                    idx === activeSwapIdx ? 'bg-apple-blue border-apple-blue w-6' : 'bg-black/[0.05] border-transparent hover:bg-black/15'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Audio bell Practice Timer widget (Apple standard design style) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-black/[0.04] rounded-3xl p-6 shadow-xs text-center space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-black/[0.04]">
              <span className="text-xs font-bold text-black/30 font-mono tracking-wider uppercase">
                Practice Session clock
              </span>
              <Clock className="w-4 h-4 text-apple-blue" />
            </div>

            <div>
              <div className="text-5xl font-mono font-bold tracking-widest text-apple-gray-deep tabular-nums">
                {formatTime(timeLeft)}
              </div>
              <p className="text-[10px] uppercase font-mono tracking-wider text-black/30 font-semibold mt-2">
                Pacing practice duration
              </p>
            </div>

            {/* Micro Selector buttons */}
            <div className="flex bg-[#fafafa] border border-black/[0.03] p-1 rounded-xl gap-1">
              {[
                { label: '5 Min', secs: 300 },
                { label: '10 Min', secs: 600 },
                { label: '15 Min', secs: 900 }
              ].map((m) => (
                <button
                  key={m.secs}
                  onClick={() => handleSetTimer(m.secs)}
                  className={`flex-1 text-[10px] font-extrabold py-2 rounded-lg transition-all ${
                    selectedDuration === m.secs && timeLeft === m.secs
                      ? 'bg-white shadow-xs text-apple-blue font-extrabold'
                      : 'text-black/40 hover:text-black/60'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* Play Pause actions */}
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => setIsRunning(!isRunning)}
                className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                  isRunning
                    ? 'bg-rose-500/10 hover:bg-rose-500/15 text-rose-600 border border-rose-500/15'
                    : 'bg-apple-blue text-white shadow-sm shadow-apple-blue/20 hover:opacity-95'
                }`}
              >
                {isRunning ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>Pause Session</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-white text-white" />
                    <span>Start Practice</span>
                  </>
                )}
              </button>

              <button
                onClick={handleReset}
                className="p-3 bg-apple-gray-light hover:bg-[#eaeaea] text-black/60 rounded-xl transition-all"
                title="Reset timer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {timeLeft === 0 && (
              <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-xl text-xs font-bold flex items-center gap-2">
                <BookOpen className="w-4 h-4 animate-bounce text-emerald-600" />
                <span>Session completed! Read and record on checklist!</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
