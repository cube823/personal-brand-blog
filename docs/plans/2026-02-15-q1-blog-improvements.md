# Q1 Blog Improvements Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Q1 브랜딩 플랜에 맞춰 블로그를 개선한다 - 새 포지셔닝 반영, 카테고리 필터 활성화, About 페이지 추가, RSS 피드 생성.

**Architecture:** 기존 정적 Next.js 블로그에 카테고리 필터(클라이언트 컴포넌트), About 페이지, RSS XML 생성을 추가한다. 데이터 모델에 `category` 필드를 추가하고, 네비게이션을 전역 컴포넌트로 추출한다.

**Tech Stack:** Next.js 16, React 19, Tailwind CSS 4, TypeScript 5, Static Export (Cloudflare Pages)

---

## Task 1: BRAND.md 및 메타데이터 업데이트

**Files:**
- Modify: `BRAND.md`
- Modify: `app/layout.tsx:4-8`

**Step 1: BRAND.md 업데이트**

`BRAND.md`의 내용을 새 포지셔닝으로 교체:

```markdown
# Brand System v2

## Positioning

이더리움에서 가장 쓰기 좋은 경험을 만드는 빌더.

## Tone and Manner

- 선명하게 말한다.
- 모르는 것은 검증한다.
- 기술 설명은 사람과 비즈니스 맥락까지 연결한다.
- 직접 해보고 쓴다.

## Content Pillars

1. DApp UX Analysis — DApp 사용성 분석과 개선 제안
2. Build Log — 프로덕트 빌딩 과정과 의사결정 기록
3. Learning — 온체인 스킬 학습 과정 공유

## Social Profile Copy

### X Bio

Building the best onboarding UX on Ethereum.
Shipping DApps that people actually use.
cubenote.xyz

### LinkedIn Headline

Frontend Developer | Ethereum DApp UX Builder | Shipping products people actually use

### Short Intro

이더리움에서 사용자가 실제로 쓸 수 있는 DApp을 만드는 프런트엔드 빌더입니다.
온보딩 UX에 집중하며, 빌드하고 공유하고 반복합니다.
```

**Step 2: layout.tsx 메타데이터 업데이트**

`app/layout.tsx`의 metadata를 수정:

```tsx
export const metadata: Metadata = {
  title: "CUBE NOTE | Ethereum DApp UX Builder",
  description:
    "이더리움에서 가장 쓰기 좋은 경험을 만드는 빌더. DApp UX 분석, 빌드 로그, 온체인 학습 기록.",
};
```

**Step 3: 빌드 확인**

Run: `npm run build`
Expected: 빌드 성공

**Step 4: Commit**

```bash
git add BRAND.md app/layout.tsx
git commit -m "chore: update brand positioning to Ethereum DApp UX Builder"
```

---

## Task 2: Post 타입에 category 필드 추가

**Files:**
- Modify: `lib/posts.ts`

**Step 1: Post 타입에 category 추가**

`lib/posts.ts`의 Post 타입과 데이터를 수정:

```typescript
export type Category = "ux-analysis" | "build-log" | "learning";

export const CATEGORY_LABELS: Record<Category, string> = {
  "ux-analysis": "UX 분석",
  "build-log": "빌드 로그",
  "learning": "학습",
};

export type Post = {
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  category: Category;
  content: string[];
};
```

**Step 2: 기존 포스트에 category 추가**

각 포스트에 적절한 카테고리를 지정:

```typescript
export const posts: Post[] = [
  {
    slug: "keeper-bot-from-signal-to-action",
    title: "keeper-bot: 시그널을 행동으로 바꾸는 설계",
    summary: "청산 기회를 발견하는 로직보다, 잘못된 실행을 막는 규칙이 왜 중요한지 정리했습니다.",
    publishedAt: "2026-02-14",
    category: "build-log",
    content: [
      "청산은 빠르게 반응하는 문제가 아니라, 불확실한 신호를 실행 가능한 규칙으로 바꾸는 문제였습니다.",
      "포지션 티어링, 수익성 계산, 실행 전 시뮬레이션을 분리해 판단의 일관성을 유지했습니다.",
      "결과적으로 핵심은 더 많은 트랜잭션이 아니라, 실패 트랜잭션을 줄이는 설계였습니다.",
    ],
  },
  {
    slug: "language-of-risk",
    title: "리스크를 설명하는 언어가 제품의 신뢰를 만든다",
    summary: "사용자가 두려워하는 지점을 감추지 않고, 행동 가능한 안내로 바꾸는 방식에 대해 씁니다.",
    publishedAt: "2026-02-13",
    category: "ux-analysis",
    content: [
      "사용자는 기술을 평가하기 전에, 실패했을 때의 책임 구조를 먼저 감지합니다.",
      "좋은 경고 문구는 공포를 키우는 문장이 아니라 다음 행동을 구체적으로 제시하는 문장입니다.",
      "신뢰는 기능이 아니라 언어와 흐름에서 먼저 형성된다고 생각합니다.",
    ],
  },
  {
    slug: "execution-under-uncertainty",
    title: "불확실성 아래에서 실행력을 유지하는 개인 시스템",
    summary: "AI 시대에 개발자가 대체 불가능해지려면 무엇을 반복해야 하는지, 내 운영 루틴을 정리했습니다.",
    publishedAt: "2026-02-12",
    category: "learning",
    content: [
      "도구는 빨라졌지만, 무엇을 만들지 선택하는 감각은 여전히 사람의 몫입니다.",
      "저는 매주 문제 정의, 가설, 프로토타입, 검증 기록을 하나의 루프로 묶어 운영합니다.",
      "완성도를 높이는 것보다 학습 속도를 높이는 것이 장기적으로 더 큰 차이를 만든다고 믿습니다.",
    ],
  },
];
```

**Step 3: getPostsByCategory 헬퍼 추가**

`lib/posts.ts` 하단에 추가:

```typescript
export function getPostsByCategory(category: Category) {
  return posts.filter((post) => post.category === category);
}
```

**Step 4: 빌드 확인**

Run: `npm run build`
Expected: 빌드 성공

**Step 5: Commit**

```bash
git add lib/posts.ts
git commit -m "feat: add category field to post data model"
```

---

## Task 3: 전역 네비게이션 컴포넌트 추출

**Files:**
- Create: `app/components/nav.tsx`
- Modify: `app/page.tsx` (nav 부분 교체)
- Modify: `app/blog/page.tsx` (nav 부분 교체)
- Modify: `app/blog/[slug]/page.tsx` (nav 부분 교체)

**Step 1: Nav 컴포넌트 생성**

`app/components/nav.tsx` 생성. About 링크를 포함한 전역 네비게이션:

```tsx
import Link from "next/link";

export function Nav() {
  return (
    <header className="top-nav rise-in">
      <Link
        className="text-xl font-extrabold tracking-tight text-[#03c75a]"
        href="/"
      >
        CUBE NOTE
      </Link>
      <nav className="nav-tabs">
        <Link className="tab" href="/blog">
          글 목록
        </Link>
        <Link className="tab" href="/about">
          소개
        </Link>
      </nav>
    </header>
  );
}
```

**Step 2: 각 페이지에서 기존 header를 Nav로 교체**

`app/page.tsx` — 기존 `<header className="top-nav rise-in">...</header>` 블록을 `<Nav />`로 교체. import 추가: `import { Nav } from "@/app/components/nav";`

`app/blog/page.tsx` — 동일하게 교체.

`app/blog/[slug]/page.tsx` — 동일하게 교체.

**Step 3: 빌드 확인**

Run: `npm run build`
Expected: 빌드 성공 (About 페이지는 아직 없으므로 정적 빌드 시 about 링크만 존재)

**Step 4: Commit**

```bash
git add app/components/nav.tsx app/page.tsx app/blog/page.tsx app/blog/[slug]/page.tsx
git commit -m "refactor: extract global Nav component with About link"
```

---

## Task 4: 카테고리 필터 구현

**Files:**
- Create: `app/components/category-filter.tsx` (클라이언트 컴포넌트)
- Modify: `app/page.tsx` (필터 추가)
- Modify: `app/blog/page.tsx` (필터 추가)

**Step 1: CategoryFilter 클라이언트 컴포넌트 생성**

`app/components/category-filter.tsx`:

```tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import type { Category } from "@/lib/posts";
import { CATEGORY_LABELS } from "@/lib/posts";

type FilterablePost = {
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  category: Category;
};

export function CategoryFilter({ posts }: { posts: FilterablePost[] }) {
  const [active, setActive] = useState<Category | "all">("all");

  const filtered =
    active === "all"
      ? posts
      : posts.filter((p) => p.category === active);

  const categories: Array<{ key: Category | "all"; label: string }> = [
    { key: "all", label: "전체" },
    { key: "ux-analysis", label: CATEGORY_LABELS["ux-analysis"] },
    { key: "build-log", label: CATEGORY_LABELS["build-log"] },
    { key: "learning", label: CATEGORY_LABELS["learning"] },
  ];

  return (
    <>
      <div className="nav-tabs mb-6">
        {categories.map((cat) => (
          <button
            key={cat.key}
            className={`tab ${active === cat.key ? "tab-active" : ""}`}
            onClick={() => setActive(cat.key)}
          >
            {cat.label}
          </button>
        ))}
      </div>
      <ul className="space-y-4 md:space-y-5">
        {filtered.map((post, index) => (
          <li
            key={post.slug}
            className="post-card rise-in"
            style={{ animationDelay: `${index * 70 + 120}ms` }}
          >
            <div className="card-band" />
            <div className="p-6">
              <div className="flex items-center gap-2">
                <p className="text-xs tracking-wide text-[var(--muted)]">
                  {post.publishedAt}
                </p>
                <span className="text-xs font-medium text-[var(--accent)]">
                  {CATEGORY_LABELS[post.category]}
                </span>
              </div>
              <Link
                className="mt-2 block text-2xl font-bold leading-tight text-[#101828] transition-colors hover:text-[var(--accent)] md:text-3xl"
                href={`/blog/${post.slug}`}
              >
                {post.title}
              </Link>
              <p className="mt-3 max-w-3xl text-base leading-7 text-[var(--muted)]">
                {post.summary}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
```

**Step 2: blog/page.tsx에 CategoryFilter 적용**

`app/blog/page.tsx`에서 기존 탭 네비게이션과 포스트 목록을 `CategoryFilter`로 교체:

```tsx
import { Nav } from "@/app/components/nav";
import { CategoryFilter } from "@/app/components/category-filter";
import { posts } from "@/lib/posts";

export const metadata = {
  title: "Blog | CUBE NOTE",
  description: "DApp UX 분석, 빌드 로그, 온체인 학습 기록",
};

export default function BlogListPage() {
  const sorted = [...posts].sort(
    (a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt),
  );

  return (
    <main className="page-shell min-h-screen py-8 md:py-14">
      <Nav />
      <div className="surface rise-in mb-6 p-7 md:mb-8 md:p-10">
        <p className="text-label">Archive</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-[#101828] md:text-5xl">
          모든 기록
        </h1>
      </div>
      <CategoryFilter posts={sorted} />
    </main>
  );
}
```

**Step 3: 홈페이지(page.tsx)에서도 카테고리 라벨 표시**

`app/page.tsx`의 최근 발행 글 섹션에서 각 포스트 카드에 카테고리 라벨 추가. import 추가: `import { CATEGORY_LABELS } from "@/lib/posts";`

포스트 카드의 날짜 아래에 추가:

```tsx
<span className="text-xs font-medium text-[var(--accent)]">
  {CATEGORY_LABELS[post.category]}
</span>
```

**Step 4: 홈페이지 nav 탭 영역 제거**

홈페이지의 기존 비활성 탭 (`전체 콘텐츠`, `이더리움` 등)은 Nav 컴포넌트로 대체되었으므로 제거 확인.

**Step 5: 빌드 확인**

Run: `npm run build`
Expected: 빌드 성공

**Step 6: Commit**

```bash
git add app/components/category-filter.tsx app/blog/page.tsx app/page.tsx
git commit -m "feat: implement category filter for blog posts"
```

---

## Task 5: About 페이지 생성

**Files:**
- Create: `app/about/page.tsx`

**Step 1: About 페이지 작성**

`app/about/page.tsx`:

```tsx
import { Nav } from "@/app/components/nav";

export const metadata = {
  title: "About | CUBE NOTE",
  description: "이더리움에서 가장 쓰기 좋은 경험을 만드는 빌더, Cube에 대해.",
};

export default function AboutPage() {
  return (
    <main className="page-shell min-h-screen py-8 md:py-14">
      <Nav />
      <article className="surface rise-in p-7 md:p-11">
        <p className="text-label">About</p>
        <h1 className="display-title mt-4 text-4xl text-[#101828] md:text-5xl">
          이더리움에서 가장 쓰기 좋은
          <br />
          경험을 만드는 빌더입니다.
        </h1>

        <div className="mt-8 space-y-6 text-lg leading-9 text-[#1f2937]">
          <p>
            프론트엔드 개발자로서 이더리움 생태계에서 사용자가 실제로 쓸 수 있는
            제품을 만듭니다. 대부분의 DApp이 기능은 갖추고 있지만 사용성이
            떨어지는 문제에 주목하고, 온보딩 UX를 개선하는 데 집중하고 있습니다.
          </p>
          <p>
            경영학과 인문학을 공부한 배경 위에, 기술과 사람, 비즈니스를 연결하는
            시각으로 제품을 설계합니다. 화려한 기술 스택보다 사용자가 다음 행동을
            자연스럽게 할 수 있는 흐름을 더 중요하게 생각합니다.
          </p>
          <p>
            이 블로그에는 DApp UX 분석, 프로덕트 빌딩 과정, 온체인 기술 학습
            기록을 남기고 있습니다. 직접 해보고, 공유하고, 피드백 받고, 반복하는
            것이 저의 방식입니다.
          </p>
        </div>

        <section className="mt-10 border-t border-[var(--line)] pt-8">
          <h2 className="text-xl font-bold text-[#101828]">지금 하고 있는 것</h2>
          <ul className="mt-4 space-y-3 text-base leading-7 text-[var(--muted)]">
            <li>이더리움 DApp 온보딩 UX 분석 및 개선 프로젝트</li>
            <li>viem/wagmi 기반 온체인 프론트엔드 개발</li>
            <li>주 1회 블로그 발행 (UX 분석, 빌드 로그, 학습 기록)</li>
          </ul>
        </section>

        <section className="mt-8 border-t border-[var(--line)] pt-8">
          <h2 className="text-xl font-bold text-[#101828]">연락</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              className="chip"
              href="https://x.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              X (Twitter)
            </a>
            <a className="chip" href="mailto:hello@example.com">
              Email
            </a>
            <a
              className="chip"
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </section>
      </article>
    </main>
  );
}
```

**Step 2: 빌드 확인**

Run: `npm run build`
Expected: 빌드 성공, `/about` 페이지 정적 생성됨

**Step 3: Commit**

```bash
git add app/about/page.tsx
git commit -m "feat: add About page with builder introduction"
```

---

## Task 6: RSS 피드 생성

**Files:**
- Create: `app/feed.xml/route.ts`

**Step 1: RSS route handler 생성**

Next.js App Router의 Route Handler를 사용하여 RSS XML을 정적으로 생성.

`app/feed.xml/route.ts`:

```typescript
import { posts } from "@/lib/posts";

const SITE_URL = "https://cubenote.xyz";
const SITE_TITLE = "CUBE NOTE";
const SITE_DESCRIPTION =
  "이더리움에서 가장 쓰기 좋은 경험을 만드는 빌더. DApp UX 분석, 빌드 로그, 온체인 학습 기록.";

export function GET() {
  const sorted = [...posts].sort(
    (a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt),
  );

  const items = sorted
    .map(
      (post) => `    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${SITE_URL}/blog/${post.slug}</link>
      <guid>${SITE_URL}/blog/${post.slug}</guid>
      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
      <description><![CDATA[${post.summary}]]></description>
    </item>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${SITE_TITLE}</title>
    <link>${SITE_URL}</link>
    <description>${SITE_DESCRIPTION}</description>
    <language>ko</language>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
```

**Step 2: layout.tsx에 RSS 링크 추가**

`app/layout.tsx`의 `<head>` 내부에 RSS 자동 발견 링크를 metadata로 추가:

```tsx
export const metadata: Metadata = {
  title: "CUBE NOTE | Ethereum DApp UX Builder",
  description:
    "이더리움에서 가장 쓰기 좋은 경험을 만드는 빌더. DApp UX 분석, 빌드 로그, 온체인 학습 기록.",
  alternates: {
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
};
```

**Step 3: 빌드 확인**

Run: `npm run build`
Expected: 빌드 성공, `feed.xml` route 생성됨

**Step 4: Commit**

```bash
git add app/feed.xml/route.ts app/layout.tsx
git commit -m "feat: add RSS feed for blog subscription"
```

---

## Task 7: 홈페이지 Personal Brief 업데이트

**Files:**
- Modify: `app/page.tsx`

**Step 1: 홈페이지 텍스트 업데이트**

`app/page.tsx`의 Personal Brief 섹션을 새 포지셔닝에 맞게 수정:

기존:
```
숫자와 사람 사이의 간격을 작게 만드는 빌더입니다.
```

변경:
```
이더리움에서 가장 쓰기 좋은 경험을 만드는 빌더입니다.
```

기존 설명:
```
프로토콜의 메커니즘을 해석하고, 사용자가 실제로 움직일 수 있는 흐름으로 번역합니다.
불확실한 시장에서는 화려한 설명보다 검증 가능한 실행이 중요하다고 믿습니다.
```

변경:
```
DApp의 복잡한 메커니즘을 사용자가 자연스럽게 따라갈 수 있는 흐름으로 만듭니다.
온보딩 UX에 집중하며, 빌드하고 공유하고 반복합니다.
```

**Step 2: 검색 박스 placeholder 업데이트**

기존: `관심 주제를 찾아보세요: 온보딩, 신뢰, 실행 루프...`
변경: `관심 주제를 찾아보세요: DApp UX, 온보딩, 빌드 로그...`

**Step 3: 빌드 확인**

Run: `npm run build`
Expected: 빌드 성공

**Step 4: Commit**

```bash
git add app/page.tsx
git commit -m "chore: update homepage copy to match new brand positioning"
```

---

## Summary

| Task | 설명 | 예상 시간 |
|------|------|-----------|
| 1 | BRAND.md + 메타데이터 업데이트 | 5분 |
| 2 | Post 타입에 category 필드 추가 | 5분 |
| 3 | 전역 Nav 컴포넌트 추출 | 10분 |
| 4 | 카테고리 필터 구현 | 15분 |
| 5 | About 페이지 생성 | 10분 |
| 6 | RSS 피드 생성 | 10분 |
| 7 | 홈페이지 카피 업데이트 | 5분 |

**총 7개 태스크, 약 60분 소요 예상.**
