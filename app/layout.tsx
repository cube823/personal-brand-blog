import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CUBE NOTE | Ethereum DApp UX Builder",
  description:
    "이더리움에서 가장 쓰기 좋은 경험을 만드는 빌더. DApp UX 분석, 빌드 로그, 온체인 학습 기록.",
  alternates: {
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">{children}</body>
    </html>
  );
}
