import { Moon, Sun, Monitor, Search, Menu, Edit, Eye, Save, RotateCcw } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "@/hooks/useTheme";
import { Note } from "@/data/notes";
import { Command, CommandEmpty, CommandGroup, CommandItem, CommandList } from "@/components/ui/command";

const iconColorMap = {
  light: {
    search: "text-amber-600 hover:text-amber-700",
    menu: "text-slate-700 hover:text-slate-900",
    edit: "text-blue-600 hover:text-blue-700",
    eye: "text-purple-600 hover:text-purple-700",
    save: "text-emerald-600 hover:text-emerald-700",
    reset: "text-rose-600 hover:text-rose-700",
    sun: "text-orange-600 hover:text-orange-700",
  },
  dark: {
    search: "text-amber-400 hover:text-amber-300",
    menu: "text-slate-300 hover:text-slate-100",
    edit: "text-blue-400 hover:text-blue-300",
    eye: "text-purple-400 hover:text-purple-300",
    save: "text-emerald-400 hover:text-emerald-300",
    reset: "text-rose-400 hover:text-rose-300",
    sun: "text-orange-400 hover:text-orange-300",
  },
};

interface HeaderProps {
  onOpenSearch: () => void;
  onToggleSidebar: () => void;
  isEditing: boolean;
  onToggleEdit: () => void;
  onSave?: () => void;
  onReset?: () => void;
  isEditEnabled?: boolean;
  isMobile?: boolean;
  searchOpen?: boolean;
  searchQuery?: string;
  onSearchQueryChange?: (query: string) => void;
  searchResults?: Note[];
  onSearchSelect?: (id: string) => void;
}

export function Header({
  onOpenSearch,
  onToggleSidebar,
  isEditing,
  onToggleEdit,
  onSave,
  onReset,
  isEditEnabled = false,
  isMobile,
  searchOpen = false,
  searchQuery = "",
  onSearchQueryChange,
  searchResults = [],
  onSearchSelect,
}: HeaderProps) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [showSearchInput, setShowSearchInput] = useState(false);
  
  const colors = resolvedTheme === "dark" ? iconColorMap.dark : iconColorMap.light;
  const ThemeIcon = resolvedTheme === "dark" ? Moon : Sun;

  const handleSearchOpen = () => {
    setShowSearchInput(true);
    onOpenSearch();
  };

  const handleSearchClose = () => {
    setShowSearchInput(false);
  };

  // ESC 키 처리
  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      handleSearchClose();
    }
  };

  return (
    <div className="flex flex-col">
      <header className="h-14 border-b bg-background/80 backdrop-blur-sm flex items-center justify-between px-4 gap-4 relative z-20 transition-colors duration-300">
        <div className="flex items-center gap-3">
          {isMobile && (
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onToggleSidebar}
              className={`transition-all duration-300 ${colors.menu}`}
            >
              <Menu className="h-5 w-5" />
            </Button>
          )}
          {/* 로고 - 데스크톱에서만 표시 */}
          <div className="hidden sm:flex items-center gap-2 group cursor-pointer transition-all duration-300">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white font-bold text-xs shadow-sm group-hover:shadow-md group-hover:scale-110 transition-all duration-300">
              312
            </div>
            <span className="font-bold text-lg group-hover:text-green-600 transition-colors duration-300">note312</span>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleEdit}
            title={isEditing ? "보기 모드" : "편집 모드"}
            className={`transition-all duration-300 ${isEditing ? colors.eye : colors.edit}`}
          >
            {isEditing ? (
              <Eye className="h-4 w-4" />
            ) : (
              <Edit className="h-4 w-4" />
            )}
          </Button>

          {isEditEnabled && isEditing && (
            <>
              <Button
                variant="ghost"
                size="icon"
                onClick={onSave}
                title="저장"
                className={`transition-all duration-300 ${colors.save}`}
              >
                <Save className="h-4 w-4" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={onReset}
                title="초기화"
                className={`transition-all duration-300 ${colors.reset}`}
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
            </>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon"
                className={`transition-all duration-300 ${colors.sun}`}
              >
                <ThemeIcon className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-popover z-50">
              <DropdownMenuItem onClick={() => setTheme("light")} className="transition-colors duration-200 cursor-pointer">
                <Sun className="mr-2 h-4 w-4 text-amber-500" />
                <span>라이트</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme("dark")} className="transition-colors duration-200 cursor-pointer">
                <Moon className="mr-2 h-4 w-4 text-slate-400" />
                <span>다크</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme("system")} className="transition-colors duration-200 cursor-pointer">
                <Monitor className="mr-2 h-4 w-4 text-indigo-500" />
                <span>시스템</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
    </div>
  );
}
