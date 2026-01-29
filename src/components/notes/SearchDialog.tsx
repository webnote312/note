import { useEffect, useCallback } from "react";
import { FileText } from "lucide-react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Note } from "@/data/notes";

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  query: string;
  onQueryChange: (query: string) => void;
  results: Note[];
  onSelectNote: (id: string) => void;
}

export function SearchDialog({
  open,
  onOpenChange,
  query,
  onQueryChange,
  results,
  onSelectNote,
}: SearchDialogProps) {
  // 단축키 처리
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
      if (e.key === "Escape") {
        onOpenChange(false);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  const handleSelect = useCallback(
    (noteId: string) => {
      onSelectNote(noteId);
      onOpenChange(false);
    },
    [onSelectNote, onOpenChange]
  );

  // 배경 클릭 시 닫기
  const handleBackdropClick = useCallback(() => {
    onOpenChange(false);
  }, [onOpenChange]);

  if (!open) return null;

  return (
    <>
      {/* 배경 (반투명) */}
      <div
        className="fixed inset-0 z-30 bg-black/20"
        onClick={handleBackdropClick}
      />

      {/* 검색 드롭다운 (Header 아래) */}
      <div className="fixed top-14 left-0 right-0 z-40 max-h-[calc(100vh-3.5rem)] overflow-y-auto">
        <div className="bg-background border-b border-border shadow-lg">
          <div className="max-w-7xl mx-auto px-4">
            <Command shouldFilter={false} className="border-none bg-transparent">
              <CommandInput
                placeholder="노트 검색... (제목, 내용)"
                value={query}
                onValueChange={onQueryChange}
                className="border-none bg-transparent focus-visible:ring-0 text-base py-3"
                autoFocus
              />
              {query.trim() !== "" && (
                <CommandList className="max-h-96 border-t">
                  {results.length === 0 ? (
                    <CommandEmpty className="py-4">검색 결과가 없습니다.</CommandEmpty>
                  ) : (
                    <CommandGroup heading={`검색 결과 (${results.length})`}>
                      {results.map((note) => (
                        <CommandItem
                          key={note.id}
                          value={note.id}
                          onSelect={() => handleSelect(note.id)}
                          className="cursor-pointer py-2 px-2 aria-selected:bg-accent"
                        >
                          <FileText className="mr-2 h-4 w-4 flex-shrink-0" />
                          <div className="flex flex-col flex-1 min-w-0">
                            <span className="font-semibold">{note.title}</span>
                            <span className="text-xs text-muted-foreground truncate">
                              {note.path}
                            </span>
                          </div>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  )}
                </CommandList>
              )}
            </Command>
          </div>
        </div>
      </div>
    </>
  );
}
