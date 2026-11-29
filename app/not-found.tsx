import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found__panel glass-card">
        <p>404</p>
        <h1>这篇内容还没准备好</h1>
        <p>你访问的页面暂时不存在，先回到首页或文章列表继续浏览。</p>
        <div><Link href="/" className="soft-button">回到首页</Link><Link href="/articles" className="soft-button">查看文章</Link></div>
      </div>
    </main>
  );
}
