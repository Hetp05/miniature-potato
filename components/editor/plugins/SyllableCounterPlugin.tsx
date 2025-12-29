// components/editor/plugins/SyllableCounterPlugin.tsx
"use client";

import { useEffect, useState } from "react";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { $getRoot } from "lexical";
import { countLineSyllables } from "@/lib/syllable-counter";

/**
 * Lexical plugin that displays syllable counts for each line
 * Renders numbers on the left side of the editor, inline with text
 */
export function SyllableCounterPlugin() {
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
    <div className="absolute left-0 top-0 -mt-[3px] w-12 h-full pointer-events-none select-none">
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
