import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark, oneLight } from "react-syntax-highlighter/dist/esm/styles/prism";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";

interface MarkdownViewerProps {
  content: string;
  className?: string;
}

export function MarkdownViewer({ content, className }: MarkdownViewerProps) {
  const { resolvedTheme } = useTheme();
  const codeStyle = resolvedTheme === "dark" ? oneDark : oneLight;

  return (
    <div className={cn("prose prose-sm md:prose-base dark:prose-invert max-w-none", className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({ node, inline, className, children, ...props }: any) {
            const match = /language-(\w+)/.exec(className || "");
            const language = match ? match[1] : "";

            if (!inline && match) {
              return (
                <SyntaxHighlighter
                  style={codeStyle}
                  language={language}
                  PreTag="div"
                  className="rounded-lg !bg-muted"
                  {...props}
                >
                  {String(children).replace(/\n$/, "")}
                </SyntaxHighlighter>
              );
            }

            return (
              <code
                className={cn(
                  "px-1.5 py-0.5 rounded text-sm font-mono bg-muted",
                  className
                )}
                {...props}
              >
                {children}
              </code>
            );
          },
          h1: ({ children }) => (
            <h1 id={generateId(children)} className="scroll-mt-20 text-3xl font-bold mb-4 font-mono">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 id={generateId(children)} className="scroll-mt-20 text-2xl font-semibold mt-8 mb-4 pb-2 border-b font-mono">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 id={generateId(children)} className="scroll-mt-20 text-xl font-semibold mt-6 mb-3 font-mono">
              {children}
            </h3>
          ),
          h4: ({ children }) => (
            <h4 id={generateId(children)} className="scroll-mt-20 text-lg font-semibold mt-4 mb-2 font-mono">
              {children}
            </h4>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              className="text-primary hover:underline"
              target={href?.startsWith("http") ? "_blank" : undefined}
              rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              {children}
            </a>
          ),
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-primary/30 pl-4 italic text-muted-foreground">
              {children}
            </blockquote>
          ),
          table: ({ children }) => (
            <div className="overflow-x-auto my-4">
              <table className="min-w-full border-collapse border border-border">
                {children}
              </table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border border-border bg-muted px-4 py-2 text-left font-semibold">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border border-border px-4 py-2">{children}</td>
          ),
          ul: ({ children }) => (
            <ul className="list-disc list-inside space-y-1 my-2">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal list-inside space-y-1 my-2">{children}</ol>
          ),
          li: ({ children, ...props }: any) => {
            // 체크박스 처리
            const checked = props.checked;
            if (checked !== undefined) {
              return (
                <li className="flex items-center gap-2 list-none">
                  <input
                    type="checkbox"
                    checked={checked}
                    readOnly
                    className="h-4 w-4 rounded border-border"
                  />
                  <span className={checked ? "line-through text-muted-foreground" : ""}>
                    {children}
                  </span>
                </li>
              );
            }
            return <li>{children}</li>;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

function generateId(children: React.ReactNode): string {
  const text = typeof children === "string" 
    ? children 
    : Array.isArray(children) 
      ? children.map(c => typeof c === "string" ? c : "").join("")
      : "";
  return text
    .toLowerCase()
    .replace(/[^a-z0-9가-힣\s]/g, "")
    .replace(/\s+/g, "-");
}
