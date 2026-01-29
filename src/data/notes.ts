// 마크다운 노트 데이터
export interface Note {
  id: string;
  title: string;
  content: string;
  path: string;
  category: string;
}

export interface Category {
  id: string;
  name: string;
  icon?: string;
  children?: Category[];
}

export const categories: Category[] = [
  {
    id: "getting-started",
    name: "getting-started",
    children: [
      { id: "introduction", name: "introduction" },
      { id: "installation", name: "installation" },
    ],
  },
  {
    id: "guides",
    name: "guides",
    children: [
      { id: "markdown-basics", name: "markdown-basics" },
      { id: "advanced-features", name: "advanced-features" },
    ],
  },
  {
    id: "reference",
    name: "reference",
    children: [
      { id: "api", name: "api" },
      { id: "shortcuts", name: "shortcuts" },
    ],
  },
];

// 노트 경로 매핑
const notePathMap: Record<string, { folder: string; file: string }> = {
  introduction: { folder: "getting-started", file: "introduction" },
  installation: { folder: "getting-started", file: "installation" },
  "markdown-basics": { folder: "guides", file: "markdown-basics" },
  "advanced-features": { folder: "guides", file: "advanced-features" },
  api: { folder: "reference", file: "api" },
  shortcuts: { folder: "reference", file: "shortcuts" },
};

// 전역 노트 데이터 저장소
let notesMap: Record<string, Note> = {};
let notesLoading: Promise<void> | null = null;
let notesLoaded = false;

// .md 파일 로딩 (Promise 반환)
function loadNotesInternal(): Promise<void> {
  if (notesLoaded) {
    return Promise.resolve();
  }

  if (notesLoading) {
    return notesLoading;
  }

  notesLoading = (async () => {
    try {
      for (const [id, pathInfo] of Object.entries(notePathMap)) {
        const filePath = `/notes/${pathInfo.folder}/${pathInfo.file}.md`;
        try {
          const response = await fetch(filePath);
          
          if (response.ok) {
            const content = await response.text();
            // 제목 추출 (마크다운의 첫 번째 h1)
            const titleMatch = content.match(/^# (.+)$/m);
            const title = titleMatch ? titleMatch[1] : id;

            notesMap[id] = {
              id,
              title,
              content,
              path: `${pathInfo.folder}/${pathInfo.file}`,
              category: pathInfo.folder,
            };
          } else {
            console.warn(`Failed to load note: ${filePath} (${response.status})`);
          }
        } catch (error) {
          console.error(`Error loading note ${filePath}:`, error);
        }
      }
      notesLoaded = true;
    } catch (error) {
      console.error("Failed to load notes:", error);
    }
  })();

  return notesLoading;
}

// 노트 초기 로딩 시작
loadNotesInternal();

export function getNoteById(id: string): Note | undefined {
  return notesMap[id];
}

export function getAllNotes(): Note[] {
  return Object.values(notesMap);
}

export function searchNotes(query: string): Note[] {
  const lowerQuery = query.toLowerCase();
  return Object.values(notesMap).filter(
    (note) =>
      note.title.toLowerCase().includes(lowerQuery) ||
      note.content.toLowerCase().includes(lowerQuery)
  );
}

// 노트 로딩 완료 대기
export function waitForNotes(): Promise<void> {
  return loadNotesInternal();
}
