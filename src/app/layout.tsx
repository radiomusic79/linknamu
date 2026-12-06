import type { Metadata } from "next";
import { Gowun_Dodum, Nunito } from "next/font/google";
import "./globals.css";

// 영문·숫자: 둥근 산세리프 Nunito
const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

// 한글: 부드러운 인상의 고운돋움 (한글 글리프는 subsets 대상이 아니므로 preload 끔)
const gowunDodum = Gowun_Dodum({
  variable: "--font-gowun",
  weight: "400",
  preload: false,
});

export const metadata: Metadata = {
  title: "링크나무",
  description: "나의 모든 링크를 한 페이지에",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${nunito.variable} ${gowunDodum.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
