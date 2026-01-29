import { useState, useEffect } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { MarkdownViewer } from "./MarkdownViewer";
import { MarkdownEditor } from "./MarkdownEditor";
import { TableOfContents } from "./TableOfContents";
import { useNotes, useSearch } from "@/hooks/useNotes";
import { useIsMobile } from "@/hooks/use-mobile";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function NotesLayout() {
  const isMobile = useIsMobile();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState("");

  const {
    categories,
    selectedNote,
    selectedNoteId,
    selectNote,
    toggleCategory,
    isCategoryExpanded,
    saveNote,
    resetNote,
    isEditEnabled,
  } = useNotes();

  const search = useSearch();

  // 노트 선택 시 편집 내용 초기화
  useEffect(() => {
    if (selectedNote) {
      setEditContent(selectedNote.content);
    }
  }, [selectedNote]);

  const handleSelectNote = (id: string) => {
    selectNote(id);
    setSidebarOpen(false);
    setIsEditing(false);
  };

  const handleSearchSelect = (id: string) => {
    selectNote(id);
    search.close();
    setIsEditing(false);
  };

  const handleSaveNote = () => {
    if (selectedNoteId) {
      saveNote(selectedNoteId, editContent);
      setIsEditing(false);
    }
  };

  const handleResetNote = () => {
    if (selectedNoteId) {
      resetNote(selectedNoteId);
      if (selectedNote) {
        setEditContent(selectedNote.content);
      }
    }
  };

  const currentContent = isEditing ? editContent : (selectedNote?.content || "");

  // 데스크톱 사이드바
  const sidebarContent = (
    <Sidebar
      categories={categories}
      selectedNoteId={selectedNoteId}
      onSelectNote={handleSelectNote}
      isCategoryExpanded={isCategoryExpanded}
      onToggleCategory={toggleCategory}
    />
  );

  return (
    <div className="h-screen flex flex-col bg-background">
      <Header
        onOpenSearch={search.open}
        onToggleSidebar={() => setSidebarOpen(true)}
        isEditing={isEditing}
        onToggleEdit={() => setIsEditing(!isEditing)}
        onSave={handleSaveNote}
        onReset={handleResetNote}
        isEditEnabled={isEditEnabled}
        isMobile={isMobile}
        searchOpen={search.isOpen}
        searchQuery={search.query}
        onSearchQueryChange={search.setQuery}
        searchResults={search.results}
        onSearchSelect={handleSearchSelect}
      />

      <div className="flex-1 flex overflow-hidden">
        {/* 모바일 사이드바 (Sheet) */}
        {isMobile ? (
          <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
            <SheetContent side="left" className="p-0 w-72">
              {sidebarContent}
            </SheetContent>
          </Sheet>
        ) : (
          // 데스크톱 사이드바
          <div className="hidden md:block">{sidebarContent}</div>
        )}

        {/* 본문 */}
        <main className="flex-1 flex flex-col overflow-hidden">
          {selectedNote && (
            <>
              <div className="h-14 border-b flex items-center px-4">
                <div className="w-full max-w-4xl px-6">
                  <h1 className="text-2xl font-bold">{selectedNote.title}</h1>
                  <p className="text-sm text-muted-foreground mt-1">
                    {selectedNote.path}
                  </p>
                </div>
              </div>

              {isEditing ? (
                <MarkdownEditor
                  content={editContent}
                  onChange={setEditContent}
                  className="flex-1"
                />
              ) : (
                <ScrollArea className="flex-1">
                  <div className="flex justify-center">
                    <div className="w-full max-w-4xl px-6 py-6">
                      <MarkdownViewer content={currentContent} />
                    </div>
                  </div>
                </ScrollArea>
              )}
            </>
          )}
        </main>

        {/* TOC (데스크톱 & 읽기 모드에서만) */}
        {!isMobile && !isEditing && selectedNote && (
          <TableOfContents
            content={currentContent}
            className="hidden lg:block"
          />
        )}
      </div>
    </div>
  );
}
