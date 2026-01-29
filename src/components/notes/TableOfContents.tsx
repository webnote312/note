import { useMemo, useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { List } from "lucide-react";

interface TocItem {
  id: string;
  text: string;
  level: number;
}

interface TableOfContentsProps {
  content: string;
  className?: string;
}

export function TableOfContents({ content, className }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>("");

  const headings = useMemo(() => {
    // 코드 블록을 제외한 콘텐츠에서만 헤더 찾기
    const codeBlockRegex = /```[\s\S]*?```/g;
    const contentWithoutCodeBlocks = content.replace(codeBlockRegex, "");
    
    const regex = /^(#{1,6})\s+(.+)$/gm;
    const items: TocItem[] = [];
    let match;

    while ((match = regex.exec(contentWithoutCodeBlocks)) !== null) {
      const level = match[1].length;
      const text = match[2].trim();
      const id = text
        .toLowerCase()
        .replace(/[^a-z0-9가-힣\s]/g, "")
        .replace(/\s+/g, "-");

      items.push({ id, text, level });
    }

    return items;
  }, [content]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-80px 0px -80% 0px" }
    );

    headings.forEach((heading) => {
      const element = document.getElementById(heading.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [headings]);

  const handleClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (headings.length === 0) {
    return null;
  }

  return (
    <aside className={cn("w-56 border-l bg-background", className)}>
      <div className="h-14 border-b flex items-center px-4">
        <h2 className="text-sm font-semibold flex items-center gap-2 text-muted-foreground">
          <List className="h-4 w-4" />
          <span>목차</span>
        </h2>
      </div>
      <ScrollArea className="h-[calc(100vh-8rem)]">
        <nav className="p-4">
          <ul className="space-y-1">
            {headings.map((heading, index) => (
              <li
                key={`${heading.id}-${index}`}
                style={{ paddingLeft: `${(heading.level - 1) * 12}px` }}
              >
                <button
                  onClick={() => handleClick(heading.id)}
                  className={cn(
                    "text-left text-sm py-1 w-full truncate transition-colors hover:text-foreground",
                    activeId === heading.id
                      ? "text-primary font-medium"
                      : "text-muted-foreground"
                  )}
                >
                  {heading.text}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </ScrollArea>
    </aside>
  );
}
