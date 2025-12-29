"use client";

import React, { useState, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import cn from "classnames";
import {
  LexicalComposer,
  InitialConfigType,
} from "@lexical/react/LexicalComposer";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
// import LexicalErrorBoundary from "@lexical/react/LexicalErrorBoundary";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import {
  $getRoot,
  $getSelection,
  EditorState,
  FORMAT_TEXT_COMMAND,
  COMMAND_PRIORITY_CRITICAL,
  TextNode,
} from "lexical";
import { $isRangeSelection } from "lexical";
import { mergeRegister } from "@lexical/utils";
import { Bold, Italic, Underline, Undo, Redo } from "lucide-react";

// ============================================================================
// FRENCH SYLLABLE COUNTING LOGIC
// ============================================================================

const H_MUET_STARTS = [
  "homme",
  "heure",
  "histoire",
  "honneur",
  "horreur",
  "habit",
  "herbe",
  "hiver",
  "huile",
  "humeur",
  "horizon",
  "hôtel",
  "hôpital",
  "humble",
  "honnête",
  "héritier",
  "habitude",
  "harmonie",
  "humanité",
  "hymen",
];

const startsWithVowelSound = (word: string): boolean => {
  if (!word) return false;
  const clean = word
    .toLowerCase()
    .replace(/^['\'''`]/g, "")
    .replace(/[^a-zàâäéèêëïîôùûü]/g, "");
  if (!clean) return false;
  const firstChar = clean[0];
  if ("aeiouyâàäéèêëïîôùûü".includes(firstChar)) return true;
  if (firstChar === "h") {
    return H_MUET_STARTS.some((h) => clean.startsWith(h));
  }
  return false;
};

const endsWithEMuet = (word: string): boolean => {
  const clean = word.toLowerCase().replace(/[^a-zàâäéèêëïîôùûü]/g, "");
  return /e$|es$|ent$/.test(clean);
};

const countSyllablesInWord = (word: string): number => {
  const clean = word.toLowerCase().replace(/[^a-zàâäéèêëïîôùûü]/g, "");
  if (!clean) return 0;
  let count = 0;
  let i = 0;
  while (i < clean.length) {
    if ("aeiouyâàäéèêëïîôùûü".includes(clean[i])) {
      count++;
      while (i < clean.length && "aeiouyâàäéèêëïîôùûü".includes(clean[i])) {
        i++;
      }
    } else {
      i++;
    }
  }
  return count;
};

interface WordAnalysis {
  original: string;
  cleaned: string;
  baseSyllables: number;
  elidedPart: string;
  finalSyllables: number;
  hasEMuet: boolean;
  eMuetCounted: boolean;
  explanation: string;
}

const analyzeWord = (word: string, nextWord: string | null): WordAnalysis => {
  const original = word;
  let cleaned = word.replace(/[.,;:!?«»""()—…]/g, "");
  let elidedPart = "";
  const elisionMatch = cleaned.match(/^([ldjnmtc]'|qu')/i);
  if (elisionMatch) {
    elidedPart = elisionMatch[0];
    cleaned = cleaned.substring(elidedPart.length);
  }
  const baseSyllables = countSyllablesInWord(cleaned);
  const hasEMuet = endsWithEMuet(cleaned);
  let eMuetCounted = false;
  let finalSyllables = baseSyllables;
  let explanation = elidedPart ? `Élision: "${elidedPart}" ignoré. ` : "";
  explanation += `Syllabes: ${baseSyllables}`;
  if (hasEMuet) {
    const beforeVowel = nextWord && startsWithVowelSound(nextWord);
    if (beforeVowel) {
      finalSyllables = Math.max(0, baseSyllables - 1);
      explanation += ` - 1 (e élidé avant voyelle)`;
    } else if (!nextWord) {
      finalSyllables = Math.max(0, baseSyllables - 1);
      explanation += ` - 1 (e final)`;
    } else {
      eMuetCounted = true;
      explanation += ` (e prononcé avant consonne)`;
    }
  }
  return {
    original,
    cleaned,
    baseSyllables,
    elidedPart,
    finalSyllables,
    hasEMuet,
    eMuetCounted,
    explanation: `${explanation} = ${finalSyllables}`,
  };
};

const countLineSyllables = (
  line: string,
): { total: number; words: WordAnalysis[] } => {
  if (!line.trim()) return { total: 0, words: [] };
  const rawWords = line.split(/\s+/).filter((w) => w.length > 0);
  const analyses: WordAnalysis[] = [];
  for (let i = 0; i < rawWords.length; i++) {
    const word = rawWords[i];
    const nextWord = i < rawWords.length - 1 ? rawWords[i + 1] : null;
    analyses.push(analyzeWord(word, nextWord));
  }
  const total = analyses.reduce((sum, a) => sum + a.finalSyllables, 0);
  return { total, words: analyses };
};

// ============================================================================
// SYLLABLE COUNTER DECORATOR PLUGIN
// ============================================================================

function SyllableCounterPlugin() {
  const [editor] = useLexicalComposerContext();
  const [lineCounts, setLineCounts] = useState<number[]>([]);

  useEffect(() => {
    return editor.registerUpdateListener(({ editorState }) => {
      editorState.read(() => {
        const root = $getRoot();
        const children = root.getChildren();
        const counts: number[] = [];

        children.forEach((node) => {
          const text = node.getTextContent();
          const { total } = countLineSyllables(text);
          counts.push(total);
        });

        setLineCounts(counts);
      });
    });
  }, [editor]);

  return (
    <div className="absolute left-0 top-0 w-12 h-full pointer-events-none select-none">
      <div className="sticky top-0 flex flex-col font-mono text-sm text-gray-400 pt-[15px]">
        {lineCounts.map((count, idx) => (
          <div
            key={idx}
            className="h-[24px] flex items-center justify-end pr-2"
          >
            {count > 0 && <span>{count}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// TOOLBAR PLUGIN
// ============================================================================

function ToolbarPlugin() {
  const [editor] = useLexicalComposerContext();
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  const updateToolbar = useCallback(() => {
    const selection = $getSelection();
    if ($isRangeSelection(selection)) {
      setIsBold(selection.hasFormat("bold"));
      setIsItalic(selection.hasFormat("italic"));
      setIsUnderline(selection.hasFormat("underline"));
    }
  }, []);

  useEffect(() => {
    return mergeRegister(
      editor.registerUpdateListener(({ editorState }) => {
        editorState.read(() => {
          updateToolbar();
        });
      }),
      editor.registerCommand(
        "CAN_UNDO_COMMAND" as any,
        (payload) => {
          setCanUndo(payload as boolean);
          return false;
        },
        COMMAND_PRIORITY_CRITICAL,
      ),
      editor.registerCommand(
        "CAN_REDO_COMMAND" as any,
        (payload) => {
          setCanRedo(payload as boolean);
          return false;
        },
        COMMAND_PRIORITY_CRITICAL,
      ),
    );
  }, [editor, updateToolbar]);

  return (
    <div className="flex items-center gap-1 p-2 border-b bg-background">
      <Button
        size="sm"
        variant="ghost"
        onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "bold")}
        className={cn(isBold && "bg-muted")}
      >
        <Bold className="h-4 w-4" />
      </Button>
      <Button
        size="sm"
        variant="ghost"
        onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "italic")}
        className={cn(isItalic && "bg-muted")}
      >
        <Italic className="h-4 w-4" />
      </Button>
      <Button
        size="sm"
        variant="ghost"
        onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "underline")}
        className={cn(isUnderline && "bg-muted")}
      >
        <Underline className="h-4 w-4" />
      </Button>
      <div className="w-px h-6 bg-border mx-1" />
      <Button
        size="sm"
        variant="ghost"
        disabled={!canUndo}
        onClick={() => editor.dispatchCommand("UNDO_COMMAND" as any, undefined)}
      >
        <Undo className="h-4 w-4" />
      </Button>
      <Button
        size="sm"
        variant="ghost"
        disabled={!canRedo}
        onClick={() => editor.dispatchCommand("REDO_COMMAND" as any, undefined)}
      >
        <Redo className="h-4 w-4" />
      </Button>
    </div>
  );
}

// ============================================================================
// MAIN EDITOR COMPONENT
// ============================================================================

const editorTheme = {
  text: {
    bold: "font-bold",
    italic: "italic",
    underline: "underline",
  },
  paragraph: "mb-0 leading-[24px]",
};

const initialConfig: InitialConfigType = {
  namespace: "FrenchPoetryEditor",
  theme: editorTheme,
  onError: (error: Error) => {
    console.error(error);
  },
};

export default function FrenchPoetrySyllableCounter() {
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [editorText, setEditorText] = useState("");
  const [linesData, setLinesData] = useState<
    Array<{ text: string; total: number; words: WordAnalysis[] }>
  >([]);

  const handleEditorChange = useCallback((editorState: EditorState) => {
    editorState.read(() => {
      const root = $getRoot();
      const textContent = root.getTextContent();
      setEditorText(textContent);

      const lines = textContent.split("\n");
      const linesWithData = lines.map((line) => ({
        text: line,
        ...countLineSyllables(line),
      }));
      setLinesData(linesWithData);
    });
  }, []);

  return (
    <main className="flex-col items-center justify-center p-6">
      <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance font-sans pb-10">
        Compteur de <span className="font-serif bg-yellow-300">Syllabes</span>{" "}
        Poétiques
      </h1>

      <div className="relative mx-auto max-w-4xl">
        <LexicalComposer initialConfig={initialConfig}>
          <div className="relative border rounded-lg shadow-2xl bg-background overflow-hidden">
            <ToolbarPlugin />
            <div className="relative">
              <SyllableCounterPlugin />
              <div className="pl-12">
                <RichTextPlugin
                  contentEditable={
                    <ContentEditable
                      className="min-h-[400px] px-4 py-3 outline-none font-serif text-base leading-[24px]"
                      placeholder={
                        <div className="absolute top-3 left-16 text-gray-400 pointer-events-none font-serif">
                          Écrivez vos vers ici...
                        </div>
                      }
                    />
                  }
                  ErrorBoundary={undefined} // ErrorBoundary={LexicalErrorBoundary}
                />
              </div>
            </div>
            <HistoryPlugin />
            <OnChangePlugin onChange={handleEditorChange} />
          </div>
        </LexicalComposer>
      </div>

      {/* Optional: Detailed Analysis Section */}
      {editorText && (
        <div className="mt-4 text-center max-w-4xl mx-auto">
          <Button
            onClick={() => setShowAnalysis(!showAnalysis)}
            variant="outline"
          >
            {showAnalysis ? "Masquer" : "Afficher"} l'analyse détaillée
          </Button>
        </div>
      )}

      {showAnalysis && editorText && (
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
                    <div
                      key={wordIdx}
                      className="p-3 bg-gray-50 rounded border"
                    >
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
                            ✂️ Élision: "{word.elidedPart}"
                          </p>
                        )}
                        <p>{word.explanation}</p>
                        {word.hasEMuet && (
                          <p
                            className={`font-semibold ${word.eMuetCounted ? "text-green-600" : "text-orange-600"}`}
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
      )}
    </main>
  );
}
