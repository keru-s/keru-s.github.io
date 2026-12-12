import type { Metadata } from "next";
import type { ReactNode } from "react";
import { profile, talk } from "@/lib/site-content";
import "./globals.css";

const title = `${profile.name} | ${profile.role}`;
const description = "宋科儒的 AI 工程实践。观看 AiDD 深圳站演讲，浏览云栖大会现场照片，阅读商品 Agent、推理优化等工程文章，体验 Todo Block 和 TouchFish 扩展配置器。";

export const metadata: Metadata = {
  metadataBase: new URL("https://keru-s.github.io"),
  title,
  description,
  openGraph: {
    locale: "zh_CN",
    images: [{ url: talk.portrait, alt: "宋科儒在 AiDD 深圳站演讲" }]
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
