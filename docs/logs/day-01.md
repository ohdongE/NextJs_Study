# Day 1 — 2026-08-12

## 오늘 한 것

### 1. 프로젝트 세팅
- `create-next-app`으로 프로젝트 생성 (JavaScript, App Router, Tailwind)
- git 초기화, 날짜별 커밋으로 학습 히스토리 관리하기로 함

### 2. 파일 기반 라우팅
- `app/about/page.js` → `/about` 라우트 생성
- `app/blog/[slug]/page.js` → 동적 라우트. `[slug]`는 실제 폴더명이며 대괄호 안 이름이 `params.slug`로 전달됨
- `next/link`의 `Link`로 페이지 이동 구현 (SPA처럼 클라이언트 사이드 네비게이션)

### 3. 서버 vs 클라이언트 컴포넌트 경계
- App Router는 기본이 **서버 컴포넌트** — `useState` 등 훅 사용 시 에러 발생
- `"use client"`를 파일 최상단에 붙이면 클라이언트 컴포넌트로 전환, 훅/이벤트 핸들러 사용 가능
- 실행 위치 차이를 `console.log`로 확인: 서버 컴포넌트는 터미널에, 클라이언트 컴포넌트는 브라우저 콘솔에 출력
- 실무 원칙: 기본은 서버 컴포넌트로 두고, 인터랙션이 필요한 최소 단위만 클라이언트 컴포넌트로 분리

## 헷갈렸던 점 / 다시 볼 것

-

## 다음에 할 것 (Day 2)

- 데이터 페칭 & 캐싱 — 서버 컴포넌트에서 `async/await`로 fetch, `useEffect` 없이 렌더링하는 패턴
