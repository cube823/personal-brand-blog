import { projects } from "@/lib/work";
import { artSvg } from "@/lib/work-art";
import { WorkSlider } from "./work-slider";

export default function WorkPage() {
  // 그림은 서버에서 문자열로 만들어 넘긴다 — 클라이언트에서 다시 만들면 gradient id가 어긋난다.
  const items = projects.map((p) => ({
    slug: p.slug,
    title: p.title,
    sub: p.sub,
    site: p.site,
    bg: artSvg(p.art, p.zoom),
    card: artSvg(p.art),
    thumb: artSvg(p.art),
  }));
  return <WorkSlider items={items} />;
}
