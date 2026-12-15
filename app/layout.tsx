import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CUBE NOTE | Product Engineer",
  description:
    "문제를 정의하고 결정을 내려 끝까지 만드는 프로덕트 엔지니어. 제품, 회고, 리뷰를 씁니다.",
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
