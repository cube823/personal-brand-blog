import Link from "next/link";
import { posts, CATEGORY_LABELS } from "@/lib/posts";
import { Nav } from "@/app/components/nav";
import { getProject } from "@/lib/work";

const caseStudy = getProject("keeper-bot")!;

export default function Page() {
  const latestPosts = [...posts]
    .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt))
    .slice(0, 3);

  return (
    <main className="page-shell min-h-screen py-8 md:py-14">
      <Nav />

      <section className="surface rise-in p-7 md:p-10">
        <p className="text-label">Personal Brief</p>
        <h1 className="display-title mt-3 text-4xl text-[#101828] md:text-6xl">
          문제를 정의하고 결정을 내려
          <br />
          끝까지 만드는 사람입니다.
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--muted)] md:text-lg">
          기획, 디자인, 백엔드, 프론트의 결정을 혼자 끝까지 지고 만드는 프로덕트 엔지니어입니다.
          무엇을 왜 그렇게 정했는지 기록합니다.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link className="primary-button" href="/blog">
            글 보러가기
          </Link>
          <a className="ghost-button" href="mailto:hello@example.com">
            대화하기
          </a>
        </div>
      </section>

      <section className="rise-in mt-6 md:mt-8">
        <input
          className="search-box"
          type="text"
          readOnly
          value="관심 주제를 찾아보세요: 제품, 회고, 리뷰..."
          aria-label="search"
        />
      </section>

      <section className="mt-6 space-y-4 md:mt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold tracking-tight text-[#101828] md:text-3xl">
            Case Study: {caseStudy.title}
          </h2>
          <Link className="chip" href={`/work/${caseStudy.slug}`}>
            문제 → 결정 → 결과
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <article className="post-card">
            <div className="card-band" />
            <div className="space-y-3 p-5">
              <p className="text-label">문제</p>
              <p className="text-sm leading-6 text-[var(--muted)]">{caseStudy.problem}</p>
            </div>
          </article>
          <article className="post-card">
            <div className="card-band" />
            <div className="space-y-3 p-5">
              <p className="text-label">내 결정</p>
              <div className="flex flex-wrap gap-2">
                {caseStudy.roles.map((r) => (
                  <span key={r} className="chip">{r}</span>
                ))}
              </div>
              <p className="text-sm leading-6 text-[var(--muted)]">{caseStudy.solution}</p>
            </div>
          </article>
          <article className="post-card">
            <div className="card-band" />
            <div className="space-y-3 p-5">
              <p className="text-label">결과</p>
              {/* ponytail: 실측 수치만 쓴다. keeper-bot 레포 test/ 기준(2026-12-15 셈) */}
              <p className="text-sm leading-6 text-[var(--muted)]">
                컨트랙트 단위 테스트 10개, Arbitrum 메인넷 포크 통합 테스트 16개를 작성했습니다.
                메인넷에서 실제로 청산한 기록은 아직 없습니다.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="mt-6 space-y-4 md:mt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold tracking-tight text-[#101828] md:text-3xl">최근 발행 글</h2>
          <Link className="chip" href="/blog">
            전체 글 보기
          </Link>
        </div>
        <ul className="grid gap-4 md:grid-cols-3">
          {latestPosts.map((post, index) => (
            <li
              key={post.slug}
              className="post-card rise-in"
              style={{ animationDelay: `${index * 90 + 140}ms` }}
            >
              <div className="card-band" />
              <div className="p-5">
              <p className="text-xs tracking-wide text-[var(--muted)]">{post.publishedAt}</p>
              <span className="text-xs font-medium text-[var(--accent)]">{CATEGORY_LABELS[post.category]}</span>
              <Link
                className="mt-3 block text-xl font-semibold leading-tight text-[#101828] transition-colors hover:text-[var(--accent)]"
                href={`/blog/${post.slug}`}
              >
                {post.title}
              </Link>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{post.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
