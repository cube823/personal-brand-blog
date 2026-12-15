import { Nav } from "@/app/components/nav";

export const metadata = {
  title: "About | CUBE NOTE",
  description: "문제를 정의하고 결정을 내려 끝까지 만드는 프로덕트 엔지니어, Cube에 대해.",
};

export default function AboutPage() {
  return (
    <main className="page-shell min-h-screen py-8 md:py-14">
      <Nav />
      <article className="surface rise-in p-7 md:p-11">
        <p className="text-label">About</p>
        <h1 className="display-title mt-4 text-4xl text-[#101828] md:text-5xl">
          문제를 정의하고 결정을 내려
          <br />
          끝까지 만드는 사람입니다.
        </h1>

        <div className="mt-8 space-y-6 text-lg leading-9 text-[#1f2937]">
          <p>
            프로덕트 엔지니어로서 기획, 디자인, 백엔드, 프론트의 결정을 혼자
            끝까지 지고 제품을 만듭니다. 기능이 있는 것보다 사용자가 실제로 쓸 수
            있는 것이 중요하다고 생각하고, 문제를 정의하는 일부터 직접 합니다.
          </p>
          <p>
            경영학과 인문학을 공부한 배경 위에, 기술과 사람, 비즈니스를 연결하는
            시각으로 제품을 설계합니다. 화려한 기술 스택보다 사용자가 다음 행동을
            자연스럽게 할 수 있는 흐름을 더 중요하게 생각합니다.
          </p>
          <p>
            이 블로그에는 제품의 기획·디자인·기술 결정, 회고, 책·영화·제품 리뷰를
            남기고 있습니다. 직접 해보고, 공유하고, 피드백 받고, 반복하는
            것이 저의 방식입니다.
          </p>
        </div>

        <section className="mt-10 border-t border-[var(--line)] pt-8">
          <h2 className="text-xl font-bold text-[#101828]">지금 하고 있는 것</h2>
          <ul className="mt-4 space-y-3 text-base leading-7 text-[var(--muted)]">
            <li>개인 프로젝트를 기획부터 배포까지 혼자 만들기 (작업 페이지 참고)</li>
            <li>결정 기록을 남기고 글로 발행하기</li>
            <li>주 1회 블로그 발행 (제품, 회고, 리뷰)</li>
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
