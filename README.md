# 📝 미니 블로그 (My Mini Blog)

React (Vite), React Router, Supabase를 활용해 만든 미니 블로그 싱글 페이지 애플리케이션(SPA)입니다. 게시글 조회, 작성, 수정, 삭제(CRUD)와 제목 검색 기능을 제공합니다.

## 주요 기능

- **홈 화면 (`/`)**: 블로그 진입 및 주요 메뉴 이동
- **글 목록 & 검색 (`/posts`)**: Supabase `posts` 테이블의 게시글 조회 및 제목 기반 검색
- **글 상세 (`/posts/:id`)**: 개별 게시글 내용 확인, 수정 화면 이동, 삭제
- **글 작성 / 수정 (`/posts/new`, `/posts/:id/edit`)**: 새 글 등록 및 기존 글 내용 수정
- **404 페이지**: 정의되지 않은 경로 접근 시 안내 및 홈 이동 제공

## 기술 스택

- **Frontend**: React, Vite, React Router DOM
- **Backend / DB**: Supabase (PostgreSQL, Table Editor, SQL Editor)
- **개발 환경**: Node.js, PowerShell, VS Code

## 프로젝트 구조

```text
my-mini-blog/
├── src/
│   ├── components/      # Layout, Input 등 재사용 컴포넌트
│   ├── hooks/           # usePosts.js (게시글 조회/상태 관리 커스텀 훅)
│   ├── lib/             # supabase.js (Supabase 클라이언트 설정)
│   ├── pages/           # HomePage, PostListPage, PostDetailPage, PostFormPage, NotFoundPage
│   └── App.jsx          # 라우팅 설정
├── .env                 # Supabase URL 및 Key 환경변수
└── package.json