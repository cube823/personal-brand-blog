"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { WorkHeader } from "./work-header";

type Item = { slug: string; title: string; sub: string; site?: string; bg: string; card: string; thumb: string };

const pad = (i: number) => String(i + 1).padStart(2, "0");

export function WorkSlider({ items }: { items: Item[] }) {
  const root = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const el = root.current!;
    const q = <T extends Element>(s: string) => el.querySelector<T>(s)!;
    const bgs = [...el.querySelectorAll<HTMLElement>(".wk-bgs .wk-l")];
    const cards = [...el.querySelectorAll<HTMLElement>(".wk-cards .wk-l")];
    const titles = [...el.querySelectorAll<HTMLElement>(".wk-t")];
    const num = q<HTMLElement>(".wk-num");
    const prog = q<HTMLElement>(".wk-prog");
    const all = q<HTMLElement>(".wk-all");
    const strip = q<HTMLElement>(".wk-strip");
    const cursor = q<HTMLElement>(".wk-cur");
    const live = q<HTMLElement>(".wk-sr");
    // WHY: Firefox 마우스 휠은 줄 단위(deltaMode 1)로 와서 픽셀로 바꾸지 않으면 임계값에 못 닿는다.
    const px = (e: WheelEvent) => (e.deltaMode === 1 ? e.deltaY * 40 : e.deltaY);
    const N = items.length;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];
    let cur = -1;
    let busy = false;

    // 새 장면은 아래(또는 위)에서 닦아내듯 드러나고, 이전 장면은 반대로 밀려난다.
    const wipe = (list: HTMLElement[], n: number, o: number, dir: number, delay: number) => {
      const layer = list[n];
      const art = layer.firstElementChild as HTMLElement;
      list.forEach((e, i) => {
        if (i !== n && i !== o) {
          e.className = "wk-l";
          e.style.clipPath = "";
        }
      });
      if (o >= 0) {
        list[o].className = "wk-l is-old";
        const oa = list[o].firstElementChild as HTMLElement;
        oa.style.transition = `transform 1.2s var(--wk-e) ${delay}s`;
        oa.style.transform = `translateY(${-dir * 18}%)`;
      }
      layer.className = "wk-l";
      layer.style.transition = "none";
      layer.style.clipPath = dir > 0 ? "inset(100% 0 0 0)" : "inset(0 0 100% 0)";
      art.style.transition = "none";
      art.style.transform = `translateY(${dir * 28}%) scale(1.15)`;
      layer.getBoundingClientRect();
      layer.className = "wk-l is-cur";
      layer.style.transition = `clip-path 1.2s var(--wk-e) ${delay}s`;
      layer.style.clipPath = "inset(0 0 0 0)";
      art.style.transition = `transform 1.6s var(--wk-e) ${delay}s`;
      art.style.transform = "";
    };

    const go = (target: number, d?: number) => {
      const n = (target + N) % N;
      if (n === cur || busy) return;
      const dir = d ?? (n > cur ? 1 : -1);
      const o = cur;
      cur = n;
      busy = true;
      el.dataset.cur = String(n);
      wipe(bgs, n, o, dir, 0);
      wipe(cards, n, o, dir, 0.1);
      titles.forEach((t, i) => {
        t.className = "wk-t" + (i === n ? " is-cur" : i === o ? " is-old" : "");
        t.inert = i !== n; // 지금 장면의 '사이트 열기'만 누르고 포커스할 수 있다
      });
      live.textContent = `${items[n].title} — ${items[n].sub}`;
      num.style.transform = `translateY(${dir * 100}%)`;
      timers.push(
        window.setTimeout(() => {
          num.style.transition = "none";
          num.textContent = pad(n);
          num.style.transform = `translateY(${-dir * 100}%)`;
          num.getBoundingClientRect();
          num.style.transition = "";
          num.style.transform = "none";
        }, still ? 0 : 450),
        window.setTimeout(() => (busy = false), still ? 50 : 1100),
      );
      prog.style.width = ((n + 1) / N) * 100 + "%";
      try {
        sessionStorage.setItem("wk-cur", String(n));
      } catch {}
    };

    const overlay = () => all.classList.contains("is-on");
    const openAll = () => {
      all.classList.add("is-on");
      all.removeAttribute("inert");
      const it = strip.children[cur] as HTMLElement;
      strip.scrollLeft = it.offsetLeft - (strip.clientWidth - it.offsetWidth) / 2;
      cursor.classList.remove("is-on");
      timers.push(window.setTimeout(() => it.focus({ preventScroll: true }), 400));
    };
    const closeAll = () => {
      if (!overlay()) return;
      all.classList.remove("is-on");
      all.setAttribute("inert", "");
      q<HTMLElement>(".wk-open").focus();
    };

    let acc = 0;
    let lastWheel = 0;
    const onWheel = (e: WheelEvent) => {
      if (overlay()) return;
      // WHY: 트랙패드 관성 스크롤이 전환 중에 쌓이면 끝나자마자 여러 장이 넘어간다.
      if (busy) {
        acc = 0;
        return;
      }
      const t = performance.now();
      if (t - lastWheel > 220) acc = 0;
      lastWheel = t;
      acc += px(e);
      if (Math.abs(acc) > 40 && !busy) {
        const s = Math.sign(acc);
        go(cur + s, s);
        acc = 0;
      }
    };
    let ty: number | null = null;
    const onTouchStart = (e: TouchEvent) => (ty = e.touches[0].clientY);
    const onTouchEnd = (e: TouchEvent) => {
      if (ty == null || overlay()) return;
      const d = ty - e.changedTouches[0].clientY;
      if (Math.abs(d) > 50) go(cur + Math.sign(d), Math.sign(d));
      ty = null;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return closeAll();
      if (overlay() || e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) return;
      if (e.key === " " && (e.target as Element).closest("button, a, [role=link]")) return;
      if (["ArrowDown", "ArrowRight", "PageDown", " "].includes(e.key)) {
        e.preventDefault();
        go(cur + 1, 1);
      }
      if (["ArrowUp", "ArrowLeft", "PageUp"].includes(e.key)) {
        e.preventDefault();
        go(cur - 1, -1);
      }
    };
    const onMove = (e: PointerEvent) => {
      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";
      const hit = (e.target as Element).closest(".wk-cards, .wk-it");
      cursor.classList.toggle("is-on", !!hit);
      cursor.textContent = hit?.classList.contains("wk-cards") ? "자세히" : "보기";
    };
    const onStripWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) strip.scrollLeft += px(e);
    };
    const onStripClick = (e: MouseEvent) => {
      const b = (e.target as Element).closest<HTMLElement>(".wk-it");
      if (!b) return;
      closeAll();
      timers.push(window.setTimeout(() => go(Number(b.dataset.i)), still ? 0 : 350));
    };
    const openDetail = () => router.push(`/work/${items[cur].slug}`);
    const onCardKey = (e: KeyboardEvent) => e.key === "Enter" && openDetail();

    const cardsEl = q<HTMLElement>(".wk-cards");
    const on = <K extends keyof WindowEventMap>(k: K, f: (e: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => {
      window.addEventListener(k, f, o);
      return () => window.removeEventListener(k, f);
    };
    const offs = [
      on("wheel", onWheel, { passive: true }),
      on("touchstart", onTouchStart, { passive: true }),
      on("touchend", onTouchEnd),
      on("keydown", onKey),
      on("pointermove", onMove),
    ];
    const bind = (t: HTMLElement, k: string, f: EventListener) => {
      t.addEventListener(k, f);
      offs.push(() => t.removeEventListener(k, f));
    };
    bind(strip, "wheel", onStripWheel as EventListener);
    bind(strip, "click", onStripClick as EventListener);
    bind(cardsEl, "click", openDetail);
    bind(cardsEl, "keydown", onCardKey as EventListener);
    bind(q(".wk-open"), "click", openAll);
    bind(q(".wk-close"), "click", closeAll);
    bind(q(".wk-up"), "click", () => go(cur - 1, -1));
    bind(q(".wk-dn"), "click", () => go(cur + 1, 1));

    let start = 0;
    try {
      start = Number(sessionStorage.getItem("wk-cur")) || 0;
    } catch {}
    go(Math.min(start, N - 1), 1);

    return () => {
      offs.forEach((f) => f());
      timers.forEach(clearTimeout);
    };
  }, [items, router]);

  return (
    <div className="wk-slider" ref={root}>
      <div className="wk-bgs" aria-hidden="true">
        {items.map((p) => (
          <div key={p.slug} className="wk-l" dangerouslySetInnerHTML={{ __html: p.bg }} />
        ))}
      </div>
      <div className="wk-cards" role="link" tabIndex={0} aria-label="프로젝트 자세히 보기">
        {items.map((p) => (
          <div key={p.slug} className="wk-l" dangerouslySetInnerHTML={{ __html: p.card }} />
        ))}
      </div>
      <p className="wk-sr" aria-live="polite" />
      <div className="wk-titles">
        {items.map((p) => (
          <div key={p.slug} className="wk-t" inert>
            <h2 aria-hidden="true"><span>{p.title}</span></h2>
            <p aria-hidden="true"><span>{p.sub}</span></p>
            {p.site && (
              <p className="wk-go">
                <a href={p.site} target="_blank" rel="noreferrer" aria-label={`${p.title} 사이트 열기`}>
                  <span>사이트 열기 ↗</span>
                </a>
              </p>
            )}
          </div>
        ))}
      </div>
      <div className="wk-grain" />
      <WorkHeader />
      <div className="wk-foot">
        <button className="wk-open">
          <span className="wk-dots">{Array.from({ length: 6 }, (_, i) => <i key={i} />)}</span>
          All Projects
        </button>
        <div className="wk-ctr">
          <button className="wk-arr wk-up" aria-label="이전 프로젝트">↑</button>
          <span>
            <b><span className="wk-num">01</span></b> <small>/ {pad(items.length - 1)}</small>
          </span>
          <button className="wk-arr wk-dn" aria-label="다음 프로젝트">↓</button>
        </div>
      </div>
      <div className="wk-prog" />

      <section className="wk-all" aria-label="전체 프로젝트" inert>
        <WorkHeader light />
        <div className="wk-strip">
          {items.map((p, i) => (
            <button key={p.slug} className="wk-it" data-i={i} style={{ transitionDelay: `${0.15 + i * 0.05}s` }}>
              <div className="wk-im" dangerouslySetInnerHTML={{ __html: p.thumb }} />
              <div><b>{p.title}</b><span>{pad(i)}</span></div>
            </button>
          ))}
        </div>
        <div className="wk-foot">
          <button className="wk-close">✕&nbsp; Close</button>
          <span className="wk-lbl">Scroll to explore</span>
        </div>
      </section>
      <div className="wk-cur">보기</div>
    </div>
  );
}
