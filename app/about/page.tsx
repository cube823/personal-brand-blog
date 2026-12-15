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
