import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/navbar";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="not-found" id="content">
        <div>
          <p>404</p>
          <h1>没找到这个页面</h1>
          <nav aria-label="继续浏览">
            <a href="/" className="back-link"><ArrowLeft size={16} /> 回到首页</a>
            <a href="/articles/" className="back-link">工程文章 <ArrowUpRight size={16} /></a>
          </nav>
        </div>
      </main>
    </>
  );
}
