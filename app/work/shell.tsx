import { Inter_Tight, Instrument_Serif } from "next/font/google";
import "./work.css";

const sans = Inter_Tight({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--wk-sans" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--wk-serif" });

// 홈(/)과 /work가 같은 글꼴·스타일을 쓰도록 감싼다.
export function WkShell({ children }: { children: React.ReactNode }) {
  return <div className={`wk ${sans.variable} ${serif.variable}`}>{children}</div>;
}
