import { Github } from "lucide-react";
import { profile } from "@/lib/site-content";

export function Navbar() {
  return (
    <header className="site-header" id="top">
      <a href="#content" className="skip-link">跳至主要内容</a>
      <nav className="site-nav" aria-label="主导航">
        <a href="/" className="brand">{profile.name}<span>{profile.role}</span></a>
        <a href="/#talks">演讲</a>
        <a href="/articles/">文章</a>
        <a href="/#work">作品</a>
        <a href="/#experience">关于我</a>
        <a className="github-link" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
          <Github size={18} />
        </a>
      </nav>
    </header>
  );
}
