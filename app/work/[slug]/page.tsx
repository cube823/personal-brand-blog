import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects, type Shot } from "@/lib/work";
import { artSvg } from "@/lib/work-art";
import { WorkHeader } from "../work-header";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: `${p.title} | Work`, description: p.intro } : {};
}

const Art = ({ svg, className }: { svg: string; className: string }) => (
  <div className={className} dangerouslySetInnerHTML={{ __html: svg }} />
);

// 실제 화면은 그림을 배경으로 깔고 그 위에 기기 틀로 얹는다.
const Media = ({ className, svg, shots }: { className: string; svg: string; shots: Shot[] }) => (
  <div className={`${className} wd-media`}>
    <div className="wd-media-bg" dangerouslySetInnerHTML={{ __html: svg }} />
    <div className="wd-shots">
      {shots.map((s) => (
        // eslint-disable-next-line @next/next/no-img-element -- 정적 export라 next/image 최적화를 쓰지 않는다
        <img key={s.src} className={`wd-shot${s.phone ? " is-phone" : ""}`} src={s.src} alt={s.alt} loading="lazy" />
      ))}
    </div>
  </div>
);

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];

  return (
    <article className="wd">
      <section className="wd-hero">
        <Art className="wd-hero-art" svg={artSvg(p.art, p.zoom)} />
        <WorkHeader />
        <div className="wd-hero-text">
          <h1><span>{p.title}</span></h1>
          <p><span>{p.sub}</span></p>
          {p.site && (
            <a className="wd-cta" href={p.site} target="_blank" rel="noreferrer">사이트 열기 ↗</a>
          )}
        </div>
      </section>

      <section className="wd-intro wd-band">
        <p className="wd-lead wd-rise">{p.intro}</p>
        <dl className="wd-meta wd-rise">
          <div><dt>프로젝트</dt><dd>{p.title}</dd></div>
          <div><dt>내가 내린 결정</dt><dd>{p.roles.map((r) => <span key={r}>{r}</span>)}</dd></div>
          <div><dt>분류</dt><dd>{p.cat}</dd></div>
          <div><dt>연도 · 상태</dt><dd>{p.year} · {p.status}</dd></div>
          {p.site && (
            <div><dt>사이트</dt><dd><a className="wd-link" href={p.site} target="_blank" rel="noreferrer">사이트 열기 ↗</a></dd></div>
          )}
          {p.repo && (
            <div><dt>저장소</dt><dd><a className="wd-link" href={p.repo} target="_blank" rel="noreferrer">GitHub ↗</a></dd></div>
          )}
        </dl>
      </section>

      <section className="wd-words wd-band" aria-label={p.words.join(" ")}>
        {p.words.map((w, k) => (
          <span key={w} className="wd-word" style={{ marginLeft: `${k * 12}vw` }}>{w}</span>
        ))}
      </section>

      <section className="wd-pair wd-band">
        <div className="wd-rise"><h2>문제</h2><p>{p.problem}</p></div>
        <div className="wd-rise"><h2>결정과 근거</h2><p>{p.solution}</p></div>
      </section>

      {p.gallery ? (
        <Media className="wd-wide" svg={artSvg(p.art)} shots={p.gallery} />
      ) : (
        <Art className="wd-wide" svg={artSvg(p.art)} />
      )}

      {p.features.map((f, k) => (
        <section key={f.title} className={`wd-feat wd-band${k % 2 ? " is-flip" : ""}`}>
          <div className="wd-feat-text wd-rise">
            <span className="wd-idx">{String(k + 1).padStart(2, "0")}</span>
            <h2>{f.title}</h2>
            <p>{f.text}</p>
          </div>
          {f.shot ? (
            <Media className="wd-feat-art" svg={artSvg(p.art, f.crop)} shots={[f.shot]} />
          ) : (
            <Art className="wd-feat-art" svg={artSvg(p.art, f.crop)} />
          )}
        </section>
      ))}

      {(p.result || p.retro) && (
        <section className="wd-pair wd-facts wd-band">
          {p.result && (
            <div className="wd-rise"><h2>결과</h2><ul>{p.result.map((t) => <li key={t}>{t}</li>)}</ul></div>
          )}
          {p.retro && (
            <div className="wd-rise"><h2>돌아보며</h2><ul>{p.retro.map((t) => <li key={t}>{t}</li>)}</ul></div>
          )}
        </section>
      )}

      <section className="wd-stack wd-band">
        <h2>만든 재료</h2>
        <ul>
          {p.stack.map((s) => <li key={s} className="wd-rise">{s}</li>)}
        </ul>
      </section>

      <Link className="wd-next" href={`/work/${next.slug}`}>
        <Art className="wd-next-art" svg={artSvg(next.art, next.zoom)} />
        <span className="wd-next-label">다음 프로젝트</span>
        <span className="wd-next-title">{next.title}</span>
        <span className="wd-next-sub">{next.sub}</span>
      </Link>
    </article>
  );
}
