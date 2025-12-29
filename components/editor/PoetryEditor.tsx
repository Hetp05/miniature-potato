// components/editor/PoetryEditor.tsx
"use client";

import { useCallback, useState } from "react";
import {
  LexicalComposer,
  InitialConfigType,
} from "@lexical/react/LexicalComposer";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { $getRoot, EditorState } from "lexical";
import { Button } from "@/components/ui/button";
import { SyllableCounterPlugin } from "./plugins/SyllableCounterPlugin";
import { ToolbarPlugin } from "./plugins/ToolbarPlugin";
import { DetailedAnalysis } from "../analysis/DetailedAnalysis";
import { countLineSyllables, WordAnalysis } from "@/lib/syllable-counter";

/**
 * Lexical editor theme configuration
 */
const editorTheme = {
  text: {
    bold: "font-bold",
    italic: "italic",
    underline: "underline",
  },
  paragraph: "mb-0 leading-[24px]",
};

/**
 * Lexical editor initial configuration
 */
const initialConfig: InitialConfigType = {
  namespace: "FrenchPoetryEditor",
  theme: editorTheme,
  onError: (error: Error) => {
    console.error(error);
  },
};

/**
 * Main Poetry Editor component with syllable counting
 */
export function PoetryEditor() {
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

  // Provide a simple error boundary for Lexical
  function LexicalErrorBoundary(error: Error) {
    return (
      <div className="p-4 text-red-600">
        Une erreur est survenue dans l'éditeur : {error.message}
      </div>
    );
  }

  return (
    <div className="w-full" id="PoetryEditor">
      <div className="relative mx-auto max-w-(--breakpoint-xl)">
        <LexicalComposer initialConfig={initialConfig}>
          <div className="relative border rounded-lg shadow-2xl bg-background overflow-hidden">
            <ToolbarPlugin />
            <div className="relative">
              <SyllableCounterPlugin />
              <div className="pl-12">
                <RichTextPlugin
                  contentEditable={
                    <ContentEditable
                      spellCheck={false}
                      className="min-h-[400px] px-4 py-3 outline-none font-serif text-base leading-6"
                      placeholder={
                        <div className="absolute top-3 left-16 text-gray-400 pointer-events-none font-serif">
                          Écrivez vos vers ici...
                        </div>
                      }
                      aria-placeholder="Écrivez vos vers ici..."
                    />
                  }
                  // @ts-ignore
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
            {showAnalysis ? "Masquer" : "Afficher"} l&apos;analyse détaillée
          </Button>
        </div>
      )}

      {showAnalysis && editorText && <DetailedAnalysis linesData={linesData} />}
    </div>
  );
}
