import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI 창업 코파일럿 - 초보 창업자를 위한 AI 기반 사업 가이드",
  description:
    "창업 초보자가 아이디어부터 검증, 실행까지 명확한 방향을 제시받아 빠르게 시작할 수 있도록 돕습니다. 어디서부터 시작해야 할지 막막한 분들을 위한 AI 창업 가이드.",
  keywords: [
    "창업",
    "AI",
    "사업 가이드",
    "스타트업",
    "창업 컨설팅",
    "사업 계획",
  ],
  authors: [{ name: "AI Business Copilot" }],
  openGraph: {
    title: "AI 창업 코파일럿",
    description: "초보 창업자를 위한 AI 기반 사업 가이드",
    type: "website",
  },
  viewport: "width=device-width, initial-scale=1",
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
