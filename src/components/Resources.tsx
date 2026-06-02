import React, { useState } from 'react';
import { Book, Bookmark, ExternalLink, Search, Sparkles, Youtube, CheckCircle2 } from 'lucide-react';
import { YOUTUBE_CHANNELS, PHRASE_BOOK } from '../data';

export default function Resources() {
  const [searchPhraseQuery, setSearchPhraseQuery] = useState('');

  // Filter conversational phrases
  const filteredPhrases = PHRASE_BOOK.filter((phrase) =>
    phrase.english.toLowerCase().includes(searchPhraseQuery.toLowerCase()) ||
    phrase.tamilMeaning.toLowerCase().includes(searchPhraseQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-fade-in text-apple-gray-deep">
      {/* Header */}
      <header className="pb-2 border-b border-black/[0.04]">
        <h2 className="text-3xl font-display font-extrabold tracking-tight">Mentorship Resources</h2>
        <p className="text-sm text-black/50 font-medium">
          A dictionary of corporate IT expressions, mini Tamil glossaries, and curated learning portals.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left column: Phrasebook searcher */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-black/[0.04] rounded-3xl p-6 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-black/[0.04]">
              <div>
                <h3 className="text-md font-bold">The Corporate Phrasebook</h3>
                <p className="text-xs text-black/40 font-medium font-semibold">Copy these expressions for standups, chat briefs, and evaluations.</p>
              </div>

              {/* Phrase search */}
              <div className="relative w-full sm:w-60">
                <Search className="w-4 h-4 text-black/30 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter key phrase book..."
                  value={searchPhraseQuery}
                  onChange={(e) => setSearchPhraseQuery(e.target.value)}
                  className="w-full text-[11px] font-bold pl-8.5 pr-3 py-2 bg-apple-gray-light focus:bg-white border hover:border-black/10 focus:border-apple-blue rounded-xl outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-3.5 max-h-[440px] overflow-y-auto pr-2">
              {filteredPhrases.length === 0 ? (
                <div className="text-center py-12">
                  <Book className="w-8 h-8 text-black/10 mx-auto mb-2" />
                  <p className="text-xs font-bold text-black/40">No phrases match search query.</p>
                </div>
              ) : (
                filteredPhrases.map((p, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-[#fafafa] hover:bg-white hover:shadow-xs transition-all duration-300 border border-black/[0.02] hover:border-black/5 rounded-2xl space-y-2.5"
                  >
                    <div>
                      <span className="text-[8px] font-mono font-extrabold text-[#0c9c9b] bg-[#0c9c9b]/5 px-2 py-0.5 rounded-full uppercase">
                        Active Saying
                      </span>
                      <p className="text-sm font-display font-black text-apple-gray-deep mt-1">
                        "{p.english}"
                      </p>
                    </div>

                    <div className="border-t border-black/[0.03] pt-2 flex flex-col gap-1">
                      <span className="text-[8px] font-mono text-black/30 font-bold uppercase">Meaning (பொருள்):</span>
                      <p className="text-xs text-black/60 font-medium">
                        {p.tamilMeaning}
                      </p>
                    </div>

                    <div className="text-[10px] font-mono text-black/40 font-medium">
                      🛠️ Context usage: {p.usageContext}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right column: Target Spoken English Playlists & Portals list */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-black/[0.04] rounded-3xl p-6 shadow-xs space-y-6">
            <div>
              <h3 className="text-md font-bold text-apple-gray-deep">
                High-Quality Spoken Channels
              </h3>
              <p className="text-xs text-black/40 font-medium">
                Direct external launchers verifying lessons for Arun's IT preparation.
              </p>
            </div>

            <div className="space-y-3.5">
              {YOUTUBE_CHANNELS.map((chan, index) => (
                <a
                  key={index}
                  href={chan.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start justify-between p-4 bg-[#fafafa] hover:bg-white border border-black/[0.02] hover:border-black/10 hover:shadow-xs rounded-2xl group transition-all duration-300 text-left"
                >
                  <div className="min-w-0 pr-3">
                    <span className="text-[8px] font-mono font-extrabold text-apple-blue tracking-wider bg-apple-blue/5 px-2 py-0.5 rounded-md uppercase">
                      {chan.tag}
                    </span>
                    <h4 className="text-xs font-bold text-apple-gray-deep mt-2 block">
                      {chan.name}
                    </h4>
                    <p className="text-[10px] text-black/40 mt-1 block leading-relaxed font-semibold">
                      {chan.description}
                    </p>
                  </div>
                  <Youtube className="w-5 h-5 text-red-600 group-hover:scale-110 flex-shrink-0 transition-all mt-1" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
