// components/editor/plugins/ToolbarPlugin.tsx
"use client";

import { useCallback, useEffect, useState } from "react";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import {
  $getSelection,
  $isRangeSelection,
  FORMAT_TEXT_COMMAND,
  COMMAND_PRIORITY_CRITICAL,
} from "lexical";
import { mergeRegister } from "@lexical/utils";
import { Button } from "@/components/ui/button";
import { Bold, Italic, Underline, Undo, Redo } from "lucide-react";
import cn from "classnames";

/**
 * Toolbar plugin providing basic text formatting options
 * Bold, Italic, Underline, Undo, Redo
 */
export function ToolbarPlugin() {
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
        title="Gras (Ctrl+B)"
      >
        <Bold className="h-4 w-4" />
      </Button>
      <Button
        size="sm"
        variant="ghost"
        onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "italic")}
        className={cn(isItalic && "bg-muted")}
        title="Italique (Ctrl+I)"
      >
        <Italic className="h-4 w-4" />
      </Button>
      <Button
        size="sm"
        variant="ghost"
        onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "underline")}
        className={cn(isUnderline && "bg-muted")}
        title="Souligné (Ctrl+U)"
      >
        <Underline className="h-4 w-4" />
      </Button>
      <div className="w-px h-6 bg-border mx-1" />
      <Button
        size="sm"
        variant="ghost"
        disabled={!canUndo}
        onClick={() => editor.dispatchCommand("UNDO_COMMAND" as any, undefined)}
        title="Annuler (Ctrl+Z)"
      >
        <Undo className="h-4 w-4" />
      </Button>
      <Button
        size="sm"
        variant="ghost"
        disabled={!canRedo}
        onClick={() => editor.dispatchCommand("REDO_COMMAND" as any, undefined)}
        title="Rétablir (Ctrl+Shift+Z)"
      >
        <Redo className="h-4 w-4" />
      </Button>
    </div>
  );
}
