# Next.js v15 Starter Kit

Next.js v15, TailwindCSS v4, shadcn/ui를 사용한 모던 웹 개발 스타터 킷입니다.

## 기술 스택

| 기술 | 버전 | 비고 |
|------|------|------|
| Next.js | v15 | App Router, Turbopack |
| React | v19 | Server Components |
| TypeScript | v5.x | Strict 모드 |
| TailwindCSS | v4 | CSS 기반 설정 |
| shadcn/ui | 최신 | New York 스타일 |
| lucide-react | 최신 | 아이콘 라이브러리 |
| next-themes | v0.4 | 다크모드 지원 |

## 시작하기

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000)에서 확인할 수 있습니다.

### 빌드

```bash
npm run build
```

### 린트

```bash
npm run lint
```

## 프로젝트 구조

```
claude-nextjs-starterkit/
├── components.json              # shadcn/ui 설정
├── next.config.ts
├── package.json
├── postcss.config.mjs           # TailwindCSS v4 PostCSS
├── tsconfig.json
├── README.md
│
├── public/
│   └── images/
│
└── src/
    ├── app/
    │   ├── globals.css          # TailwindCSS v4 + 테마
    │   ├── layout.tsx           # 루트 레이아웃
    │   ├── page.tsx             # 홈페이지
    │   ├── loading.tsx
    │   ├── not-found.tsx
    │   ├── error.tsx
    │   │
    │   └── (dashboard)/         # 대시보드 라우트 그룹
    │       ├── layout.tsx       # 사이드바 레이아웃
    │       └── dashboard/
    │           └── page.tsx     # 대시보드 메인
    │
    ├── components/
    │   ├── ui/                  # shadcn/ui 컴포넌트
    │   ├── layouts/             # Header, Footer, Sidebar
    │   ├── shared/              # ThemeToggle 등
    │   └── providers/           # ThemeProvider
    │
    ├── lib/
    │   └── utils.ts             # cn() 유틸리티
    │
    └── hooks/
        └── use-mounted.ts
```

## 주요 기능

- 다크모드 토글 (시스템/라이트/다크)
- 반응형 헤더 (모바일 햄버거 메뉴)
- 대시보드 레이아웃 (사이드바 + 컨텐츠 영역)
- shadcn/ui 컴포넌트 (Button, Card, Input, DropdownMenu, Sheet)
- 타입 안전한 코드
- 경로 별칭 (@/*)
- ESLint 설정

## shadcn/ui 컴포넌트 추가

```bash
npx shadcn@latest add [컴포넌트명]
```

예시:
```bash
npx shadcn@latest add dialog
npx shadcn@latest add toast
npx shadcn@latest add form
```

## TailwindCSS v4 특이사항

TailwindCSS v4는 `tailwind.config.js` 대신 CSS 기반 설정을 사용합니다.

- 설정 파일: `src/app/globals.css`
- PostCSS 플러그인: `@tailwindcss/postcss`
- `components.json`의 `tailwind.config` 필드는 빈 문자열로 설정

## 라이선스

MIT
