import { WkShell } from "./work/shell";
import WorkPage from "./work/page";

// 홈은 Work 슬라이더다. /work 주소도 같은 화면으로 남겨 둔다(기존 링크 호환).
export default function Page() {
  return (
    <WkShell>
      <WorkPage />
    </WkShell>
  );
}
