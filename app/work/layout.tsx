import type { Metadata } from "next";
import { Inter_Tight, Instrument_Serif } from "next/font/google";
import "./work.css";

const sans = Inter_Tight({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--wk-sans" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--wk-serif" });

export const metadata: Metadata = {
  title: "Work | CUBE NOTE",
  description: "퇴근 후에 만든 개인 프로젝트들. 보드게임, 알람 앱, 부동산 데이터, 청산 봇.",
};

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return <div className={`wk ${sans.variable} ${serif.variable}`}>{children}</div>;
}
