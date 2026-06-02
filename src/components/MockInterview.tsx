import React, { useState } from 'react';
import { Sparkles, ArrowRight, MessageSquare, AlertCircle, RefreshCw, Trophy, Target, ShieldQuestion, HelpCircle } from 'lucide-react';
import { MOCK_INTERVIEW_QUESTIONS } from '../data';

export default function MockInterview() {
  const [questions, setQuestions] = useState(MOCK_INTERVIEW_QUESTIONS);
  const [activeQIdx, setActiveQIdx] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  
  // Grading result states
  const [isGrading, setIsGrading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [evaluation, setEvaluation] = useState<{
    score: number;
    corrections: string[];
    suggestion: string;
    pronunciationTips: string;
    isOffline?: boolean;
  } | null>(null);

  const activeQuestion = questions[activeQIdx];

  const handleNext = () => {
    setUserAnswer('');
    setEvaluation(null);
    setErrorMsg('');
    setActiveQIdx((prev) => (prev + 1) % questions.length);
  };

  const handleShuffle = () => {
    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    setQuestions(shuffled);
    setActiveQIdx(0);
    setUserAnswer('');
    setEvaluation(null);
    setErrorMsg('');
  };

  const handleEvaluate = async () => {
    if (!userAnswer.trim()) {
      setErrorMsg("Please write or voice-type your answer before requesting evaluation.");
      return;
    }

    setIsGrading(true);
    setErrorMsg('');
    setEvaluation(null);

    try {
      const response = await fetch('/api/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: activeQuestion.question,
          answer: userAnswer,
          category: activeQuestion.category,
        }),
      });

      if (!response.ok) {
        throw new Error("API Route failure. Please verify backend setup status.");
      }

      const data = await response.json();
      setEvaluation(data);
    } catch (err: any) {
      console.error(err);
      setErrorMsg("AI evaluation route is currently offline. Ensure server is active and retry shortly.");
    } finally {
      setIsGrading(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in text-apple-gray-deep">
      {/* Header */}
      <header className="pb-2 border-b border-black/[0.04]">
        <h2 className="text-3xl font-display font-extrabold tracking-tight">AI Mock Interview Simulator</h2>
        <p className="text-sm text-black/50 font-medium">
          Simulate IT job technical rounds. State your answers aloud, draft them below, and request AI grading.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Question presenter & Input zone */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-black/[0.04] rounded-3xl p-6 shadow-xs space-y-6">
            {/* Category tag */}
            <div className="flex items-center justify-between pb-3 border-b border-black/[0.04]">
              <span className="text-[10px] font-mono font-extrabold text-apple-blue tracking-widest bg-apple-blue/5 px-3 py-1 rounded-full uppercase">
                {activeQuestion.category} Question
              </span>
              <span className="text-[10px] font-mono text-black/40 font-bold">
                Q {activeQIdx + 1} OF {questions.length}
              </span>
            </div>

            {/* Question Text */}
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider font-extrabold text-black/30 block mb-1">
                Interviewer Query
              </span>
              <h3 className="text-lg font-display font-black leading-snug">
                "{activeQuestion.question}"
              </h3>
            </div>

            {/* Speaking Hint */}
            <div className="flex items-start gap-2.5 p-3.5 bg-yellow-400/[0.04] border border-yellow-400/10 rounded-2xl text-[11px] font-semibold text-black/70">
              <HelpCircle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-amber-600 font-mono uppercase block mb-0.5 text-[9px] tracking-wider">
                  Tactical Speaking Hint (உதவிக் குறிப்பு)
                </span>
                {activeQuestion.hint}
              </div>
            </div>

            {/* Answer Box */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-mono tracking-wider font-extrabold text-black/30 block">
                Type or Voice-Draft Your Response
              </span>
              <textarea
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Type your response here or use your OS voice transcription to speak into this area..."
                className="w-full h-34 p-4 text-xs font-semibold bg-[#fafafa] focus:bg-white border border-black/5 hover:border-black/10 focus:border-apple-blue rounded-2xl outline-none font-sans leading-relaxed transition-all"
              />
            </div>

            {/* Buttons Row */}
            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleEvaluate}
                disabled={isGrading}
                className="flex-1 py-3 bg-apple-blue hover:bg-apple-blue/95 hover:shadow-md transition-all active:scale-95 text-xs text-white font-bold rounded-xl flex items-center justify-center gap-2"
              >
                {isGrading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Grading response...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 fill-white text-white" />
                    <span>AI Grade Performance</span>
                  </>
                )}
              </button>

              <button
                onClick={handleNext}
                className="py-3 px-5 bg-apple-gray-light hover:bg-[#eaeaea] text-xs font-bold rounded-xl text-apple-gray-deep flex items-center justify-center gap-1.5 transition-all"
              >
                <span>Skip</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleShuffle}
                className="p-3 bg-apple-gray-light hover:bg-[#eaeaea] rounded-xl text-black/50 transition-all cursor-pointer"
                title="Shuffle interview deck"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>

            {/* Error messaging */}
            {errorMsg && (
              <div className="p-3 bg-rose-50 text-rose-800 border border-rose-100 rounded-xl text-xs font-bold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600" />
                <span>{errorMsg}</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Evaluation results */}
        <div className="lg:col-span-5 space-y-6">
          {evaluation ? (
            <div className="bg-white border border-black/[0.04] rounded-3xl p-6 shadow-sm space-y-6 animate-fade-in">
              {/* Score bar */}
              <div className="pb-4 border-b border-black/[0.04] flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-mono font-extrabold text-[#f59e0b] tracking-wider uppercase">
                    AI Evaluator Rating
                  </h4>
                  <p className="text-xs text-black/40 font-medium">Based on professional IT grammar & vocabulary rules.</p>
                </div>
                <div className="w-14 h-14 rounded-full bg-apple-blue/5 border border-apple-blue/10 flex flex-col items-center justify-center select-none shadow-xs">
                  <span className="text-lg font-display font-black text-apple-blue leading-none">
                    {evaluation.score}
                  </span>
                  <span className="text-[8px] font-mono leading-none text-black/30 mt-0.5">/ 10</span>
                </div>
              </div>

              {/* Warnings / Corrections */}
              {evaluation.corrections && evaluation.corrections.length > 0 && (
                <div>
                  <span className="text-[10px] font-mono font-extrabold text-black/40 tracking-wider uppercase block mb-2">
                    🔄 Sentence Corrections
                  </span>
                  <ul className="space-y-2">
                    {evaluation.corrections.map((corr, idx) => (
                      <li key={idx} className="p-3 bg-[#fafafa] border border-black/[0.02] rounded-xl text-xs font-medium text-black/80 flex items-start gap-2 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 flex-shrink-0" />
                        <span>{corr}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Suggestions */}
              {evaluation.suggestion && (
                <div>
                  <span className="text-[10px] font-mono font-extrabold text-apple-blue tracking-wider uppercase block mb-1.5">
                    💡 suggested corporate rephrasing
                  </span>
                  <p className="text-xs text-apple-gray-deep font-semibold bg-apple-blue/[0.02] border border-apple-blue/10 p-4 rounded-2xl leading-relaxed italic">
                    "{evaluation.suggestion}"
                  </p>
                </div>
              )}

              {/* Pronunciation tips detail */}
              {evaluation.pronunciationTips && (
                <div className="p-4 bg-emerald-500/[0.02] border border-emerald-500/10 rounded-2xl">
                  <span className="text-[10px] font-mono font-extrabold text-emerald-700 tracking-wider uppercase block mb-1.5">
                    🗣️ Phonetics & Pronunciation Focus
                  </span>
                  <p className="text-xs text-emerald-800 font-semibold leading-relaxed">
                    {evaluation.pronunciationTips}
                  </p>
                </div>
              )}

              {evaluation.isOffline && (
                <div className="p-3 bg-amber-500/[0.02] border border-amber-500/10 rounded-2xl flex gap-2">
                  <AlertCircle className="w-4.5 h-4.5 text-[#f59e0b] flex-shrink-0 mt-0.5" />
                  <p className="text-[10px] text-black/50 leading-relaxed font-semibold">
                    Note: To get live native custom grading from Gemini, populate your own <b className="text-apple-blue">GEMINI_API_KEY</b> in Settings & Secrets panel!
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-[#fafafa]/50 border border-black/[0.03] border-dashed rounded-3xl p-8 text-center h-80 flex flex-col items-center justify-center">
              <HelpCircle className="w-10 h-10 text-black/10 mb-2.5" />
              <h4 className="text-xs font-bold text-black/50">Grading results will appear here.</h4>
              <p className="text-[11px] text-black/40 mt-1 max-w-xs font-medium">
                Answer the interviewer question step-by-step and trigger evaluation to receive corrections.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
