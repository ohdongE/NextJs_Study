# Day 2 — 2026-08-18

## 오늘 한 것

### 1. 서버 컴포넌트에서 데이터 페칭
- `app/blog/page.js`에 글 목록 페이지 작성. 컴포넌트 자체를 `async function`으로 선언하고 내부에서 `await fetch(...)`로 데이터를 받아 바로 렌더링
- `useEffect` / `useState` 없이 데이터가 화면에 렌더링되는 걸 확인

### 2. `loading.js`로 로딩 UI 처리
- `app/blog/loading.js` 생성. 데이터 fetch 중 자동으로 보여지는 로딩 화면 확인
- `isLoading` state를 직접 관리할 필요 없이 파일 컨벤션만으로 처리됨

### 3. 목록 → 상세 페이지 연결
- `app/blog/page.js`의 각 글 제목을 `Link href={`/blog/${post.id}`}`로 감싸서 상세 페이지로 연결
- `app/blog/[slug]/page.js`에서 `params.slug` 값으로 실제 상세 데이터를 fetch해서 렌더링

## 헷갈렸던 점 / 다시 볼 것

- **`params`가 Promise다**: 이 프로젝트는 Next.js 16.3.0을 쓰는데, 이 버전부터 동적 라우트의 `params`가 객체가 아니라 Promise로 바뀜. `params.slug`로 바로 접근하면 안 되고 `const { slug } = await params;`로 풀어써야 함. 처음엔 이걸 몰라서 상세 페이지에 아무것도 안 떠서 헤맸음 — 예전 버전 자료/튜토리얼 볼 때 이 차이 주의할 것

## 다음에 할 것 (Day 3)

- fetch 캐싱 동작 확인 (같은 요청을 반복해도 캐싱되는지 콘솔 로그로 관찰)
- 서버 액션 & 라우트 핸들러
