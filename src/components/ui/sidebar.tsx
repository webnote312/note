import React from "react";
import { ChevronRight, FileText, Folder, FolderOpen, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { Category } from "@/data/notes";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

// 폴더 아이콘 색상 팔레트 - 최대 12개 색상으로 순환 할당
const colorPalette = [
  { folder: "text-blue-500", open: "text-blue-600", bg: "bg-blue-100/50 dark:bg-blue-950/30" },
  { folder: "text-purple-500", open: "text-purple-600", bg: "bg-purple-100/50 dark:bg-purple-950/30" },
  { folder: "text-amber-500", open: "text-amber-600", bg: "bg-amber-100/50 dark:bg-amber-950/30" },
  { folder: "text-rose-500", open: "text-rose-600", bg: "bg-rose-100/50 dark:bg-rose-950/30" },
  { folder: "text-cyan-500", open: "text-cyan-600", bg: "bg-cyan-100/50 dark:bg-cyan-950/30" },
  { folder: "text-fuchsia-500", open: "text-fuchsia-600", bg: "bg-fuchsia-100/50 dark:bg-fuchsia-950/30" },
  { folder: "text-teal-500", open: "text-teal-600", bg: "bg-teal-100/50 dark:bg-teal-950/30" },
  { folder: "text-indigo-500", open: "text-indigo-600", bg: "bg-indigo-100/50 dark:bg-indigo-950/30" },
  { folder: "text-lime-500", open: "text-lime-600", bg: "bg-lime-100/50 dark:bg-lime-950/30" },
  { folder: "text-orange-500", open: "text-orange-600", bg: "bg-orange-100/50 dark:bg-orange-950/30" },
  { folder: "text-pink-500", open: "text-pink-600", bg: "bg-pink-100/50 dark:bg-pink-950/30" },
  { folder: "text-emerald-500", open: "text-emerald-600", bg: "bg-emerald-100/50 dark:bg-emerald-950/30" },
];

// 카테고리명 또는 ID의 해시값을 기반으로 색상 선택
function getCategoryColor(categoryId: string) {
  // 간단한 해시 함수: 문자열을 숫자로 변환
  let hash = 0;
  for (let i = 0; i < categoryId.length; i++) {
    const char = categoryId.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  
  // 절댓값으로 팔레트 크기만큼 나눔
  const colorIndex = Math.abs(hash) % colorPalette.length;
  return colorPalette[colorIndex];
}

interface SidebarProps {
  categories: Category[];
  selectedNoteId: string;
  onSelectNote: (id: string) => void;
  isCategoryExpanded: (id: string) => boolean;
  onToggleCategory: (id: string) => void;
  searchQuery?: string;
  onSearchQueryChange?: (query: string) => void;
  searchResults?: Category[];
  onSearchSelect?: (id: string) => void;
}

export function Sidebar({
  categories,
  selectedNoteId,
  onSelectNote,
  isCategoryExpanded,
  onToggleCategory,
  searchQuery: propSearchQuery,
  onSearchQueryChange,
  searchResults,
  onSearchSelect,
}: SidebarProps) {
  const [searchQuery, setSearchQuery] = React.useState(propSearchQuery || "");

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearchQueryChange?.(value);
  };

  // 검색어가 있을 때는 searchResults, 없으면 categories
  const renderCategories = searchQuery && searchResults ? searchResults : categories;

  // 검색어 하이라이트용 함수
  const highlightText = (text: string) => {
    if (!searchQuery) return text;
    const regex = new RegExp(`(${searchQuery})`, "gi");
    const parts = text.split(regex);
    return parts.map((part, i) =>
      regex.test(part) ? (
        <span key={i} className="bg-yellow-200 dark:bg-yellow-700">
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  return (
    <aside className="w-64 border-r bg-sidebar flex flex-col h-full">
      {/* 검색창 */}
      <div className="h-14 px-4 py-2 border-b flex items-center gap-2 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 transition-colors duration-300">
        <input
          type="text"
          placeholder="검색..."
          value={searchQuery}
          onChange={handleSearchChange}
          className="w-full px-3 py-1.5 text-sm rounded bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary transition-colors duration-200"
        />
      </div>

      {/* 리스트 영역 */}
      <ScrollArea className="flex-1">
        <nav className="p-2 space-y-1">
          {renderCategories.map((category) => (
            <div key={category.id}>
              {/* Category 이름 하이라이트 */}
              <div
                className={`px-2 py-1 rounded cursor-pointer ${
                  selectedNoteId === category.id ? "bg-primary/20" : ""
                }`}
                onClick={() =>
                  searchQuery && onSearchSelect
                    ? onSearchSelect(category.id)
                    : onSelectNote(category.id)
                }
              >
                {highlightText(category.name)}
              </div>

              {/* 카테고리 확장 영역 */}
              {isCategoryExpanded(category.id) &&
                category.notes?.map((note) => (
                  <div
                    key={note.id}
                    className={`pl-4 py-1 rounded cursor-pointer ${
                      selectedNoteId === note.id ? "bg-primary/20" : ""
                    }`}
                    onClick={() =>
                      searchQuery && onSearchSelect
                        ? onSearchSelect(note.id)
                        : onSelectNote(note.id)
                    }
                  >
                    {highlightText(note.title)}
                  </div>
                ))}
            </div>
          ))}
        </nav>
      </ScrollArea>
    </aside>
  );
}

interface CategoryItemProps {
  category: Category;
  selectedNoteId: string;
  onSelectNote: (id: string) => void;
  isExpanded: boolean;
  onToggle: () => void;
}

function CategoryItem({
  category,
  selectedNoteId,
  onSelectNote,
  isExpanded,
  onToggle,
}: CategoryItemProps) {
  const hasChildren = category.children && category.children.length > 0;
  const colors = getCategoryColor(category.id);

  return (
    <Collapsible open={isExpanded} onOpenChange={onToggle}>
      <CollapsibleTrigger asChild>
        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start gap-2 px-2 py-2 h-auto font-semibold transition-all duration-300",
            "hover:bg-accent/50",
            isExpanded && "bg-accent/30"
          )}
        >
          <ChevronRight
            className={cn(
              "h-4 w-4 transition-transform duration-300",
              isExpanded && "rotate-90"
            )}
          />
          {isExpanded ? (
            <FolderOpen className={`h-4 w-4 ${colors.open} transition-colors duration-300`} />
          ) : (
            <Folder className={`h-4 w-4 ${colors.folder} transition-colors duration-300`} />
          )}
          <span>{category.name}</span>
        </Button>
      </CollapsibleTrigger>
      {hasChildren && (
        <CollapsibleContent className="transition-all duration-300">
          <div className="ml-4 pl-2 border-l border-accent/30">
            {category.children?.map((child) => (
              <Button
                key={child.id}
                variant="ghost"
                className={cn(
                  "w-full justify-start gap-2 px-2 py-1.5 h-auto font-normal text-sm transition-all duration-300",
                  selectedNoteId === child.id
                    ? `${colors.bg} text-foreground font-medium`
                    : "text-sidebar-foreground hover:bg-accent/40"
                )}
                onClick={() => onSelectNote(child.id)}
              >
                <FileText className={cn(
                  "h-4 w-4 transition-colors duration-300",
                  selectedNoteId === child.id && colors.open
                )} />
                <span>{child.name}</span>
              </Button>
            ))}
          </div>
        </CollapsibleContent>
      )}
    </Collapsible>
  );
}
