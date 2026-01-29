# API 문서

이 문서에서는 앱에서 사용하는 주요 타입과 함수를 설명합니다.

## 타입 정의

### Note

```typescript
interface Note {
  id: string;
  title: string;
  content: string;
  path: string;
  category: string;
}
```

### Category

```typescript
interface Category {
  id: string;
  name: string;
  icon?: string;
  children?: Category[];
}
```

## 훅 (Hooks)

### useNotes

노트 데이터를 관리하는 훅입니다.

```typescript
const { notes, selectedNote, selectNote } = useNotes();
```

#### 반환값

| 이름 | 타입 | 설명 |
|------|------|------|
| notes | Note[] | 모든 노트 목록 |
| selectedNote | Note | 현재 선택된 노트 |
| selectNote | (id: string) => void | 노트 선택 함수 |

### useSearch

검색 기능을 제공하는 훅입니다.

```typescript
const { query, setQuery, results } = useSearch();
```

## 컴포넌트

### MarkdownViewer

마크다운을 HTML로 렌더링하는 컴포넌트입니다.

```tsx
<MarkdownViewer content={note.content} />
```

#### Props

| 이름 | 타입 | 필수 | 설명 |
|------|------|------|------|
| content | string | ✅ | 마크다운 문자열 |
| className | string | - | 추가 CSS 클래스 |
