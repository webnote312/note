# 설치 가이드

이 문서에서는 프로젝트 설정 방법을 안내합니다.

## 요구사항

- Node.js 18 이상
- npm 또는 yarn

## 설치 단계

### 1. 저장소 클론

```bash
git clone https://github.com/your-repo/markdown-notes.git
cd markdown-notes
```

### 2. 의존성 설치

```bash
npm install
# 또는
yarn install
```

### 3. 개발 서버 실행

```bash
npm run dev
```

## 폴더 구조

```
src/
├── components/     # UI 컴포넌트
├── data/          # 노트 데이터
├── hooks/         # 커스텀 훅
├── lib/           # 유틸리티
└── pages/         # 페이지 컴포넌트
```

## 다음 단계

설치가 완료되면 [마크다운 기초](/guides/markdown-basics) 문서를 확인하세요.
