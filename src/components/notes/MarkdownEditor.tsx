import { Textarea } from "@/components/ui/textarea";
import { MarkdownViewer } from "./MarkdownViewer";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { useRef } from "react";

interface MarkdownEditorProps {
  content: string;
  onChange: (content: string) => void;
  className?: string;
}

export function MarkdownEditor({
  content,
  onChange,
  className,
}: MarkdownEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handlePaste = async (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const items = e.clipboardData?.items;
    if (!items) return;

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      
      // 이미지 파일 처리
      if (item.type.startsWith("image/")) {
        e.preventDefault();
        const file = item.getAsFile();
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
          const base64String = event.target?.result as string;
          
          // 현재 커서 위치에 이미지 마크다운 삽입
          const textarea = textareaRef.current;
          if (!textarea) return;

          const start = textarea.selectionStart;
          const end = textarea.selectionEnd;
          const beforeText = content.substring(0, start);
          const afterText = content.substring(end);
          
          // 이미지 마크다운 형식: ![alt text](data:image/...;base64,...)
          const imageMarkdown = `![image](${base64String})`;
          const newContent = beforeText + imageMarkdown + afterText;
          
          onChange(newContent);
          
          // 커서를 이미지 마크다운 다음으로 이동
          setTimeout(() => {
            textarea.selectionStart = start + imageMarkdown.length;
            textarea.selectionEnd = start + imageMarkdown.length;
            textarea.focus();
          }, 0);
        };
        reader.readAsDataURL(file);
        return;
      }
    }
  };

  return (
    <div className={cn("flex h-full", className)}>
      {/* 에디터 */}
      <div className="flex-1 flex flex-col border-r">
        <div className="p-2 border-b bg-muted/30">
          <span className="text-xs font-medium text-muted-foreground">에디터</span>
        </div>
        <Textarea
          ref={textareaRef}
          value={content}
          onChange={(e) => onChange(e.target.value)}
          onPaste={handlePaste}
          className="flex-1 resize-none rounded-none border-0 font-mono text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
          placeholder="마크다운을 입력하세요... (이미지는 Ctrl+V로 붙여넣기 가능)"
        />
      </div>

      {/* 미리보기 */}
      <div className="flex-1 flex flex-col">
        <div className="p-2 border-b bg-muted/30">
          <span className="text-xs font-medium text-muted-foreground">미리보기</span>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-6">
            <MarkdownViewer content={content} />
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
