import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "宋科儒 | AI 研发工程师",
  description:
    "宋科儒 的个人主页，聚焦大模型工程化落地、AI 应用研发与公开技术输出。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="dark" suppressHydrationWarning>
      <body>
        <div className="ambient" aria-hidden="true"><div className="orb orb-one" /><div className="orb orb-two" /><div className="orb orb-three" /></div>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
