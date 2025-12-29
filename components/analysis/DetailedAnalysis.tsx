// components/analysis/DetailedAnalysis.tsx
"use client";

import { WordAnalysis } from "@/lib/syllable-counter";

interface DetailedAnalysisProps {
  linesData: Array<{
    text: string;
    total: number;
    words: WordAnalysis[];
  }>;
}

/**
 * Detailed word-by-word syllable analysis component
 * Shows breakdown of syllable counting for each word
 */
export function DetailedAnalysis({ linesData }: DetailedAnalysisProps) {
  return (
    <div className="mt-6 p-6 bg-white rounded-lg shadow-lg max-w-4xl mx-auto">
      <h3 className="text-xl font-bold mb-4">Analyse mot par mot</h3>
      {linesData
        .filter((l) => l.total > 0)
        .map((lineData, lineIdx) => (
          <div key={lineIdx} className="mb-6 last:mb-0">
            <div className="flex items-baseline gap-3 mb-3 pb-2 border-b-2">
              <span className="text-sm font-bold text-gray-600">
                Vers {lineIdx + 1}
              </span>
              <span className="font-serif text-gray-800 flex-1">
                {lineData.text}
              </span>
              <span className="font-bold text-indigo-600">
                {lineData.total}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {lineData.words.map((word, wordIdx) => (
                <div key={wordIdx} className="p-3 bg-gray-50 rounded border">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-serif font-bold">
                      {word.original}
                    </span>
                    <span className="text-lg font-bold text-indigo-600">
                      {word.finalSyllables}
                    </span>
                  </div>
                  <div className="text-xs text-gray-600 space-y-1">
                    {word.elidedPart && (
                      <p className="text-purple-600 font-semibold">
                        ✂️ Élision: &quot;{word.elidedPart}&quot;
                      </p>
                    )}
                    <p>{word.explanation}</p>
                    {word.hasEMuet && (
                      <p
                        className={`font-semibold ${
                          word.eMuetCounted
                            ? "text-green-600"
                            : "text-orange-600"
                        }`}
                      >
                        {word.eMuetCounted ? "✓ E prononcé" : "✗ E élidé"}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
    </div>
  );
}
