import type { Metadata } from "next";
import { WkShell } from "./shell";

export const metadata: Metadata = {
  title: "Work | CUBE NOTE",
  description: "퇴근 후에 만든 개인 프로젝트들. 보드게임, 알람 앱, 부동산 데이터, 청산 봇.",
};

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return <WkShell>{children}</WkShell>;
}
