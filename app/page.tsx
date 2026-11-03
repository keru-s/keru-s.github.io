import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { FootprintCarousel } from "@/components/footprint-carousel";
import { formatArticleDate, getFeaturedArticles } from "@/lib/articles";
import {
  capabilityProofs,
  projectProofs,
  projectSummaries,
  strengths
} from "@/lib/home-content";
import { footprints, profile, projects } from "@/lib/site-content";

export default async function HomePage() {
  const articles = await getFeaturedArticles();

  return (
    <div className="neumorphic-home">
      <a className="skip-link" href="#content">跳至主要内容</a>
      <main id="content" tabIndex={-1}>
        <section className="c-hero">
          <div className="c-hero__copy"><h1>把复杂问题，<br />做成清晰的产品。</h1><p>我擅长把复杂业务问题拆开，把模型、工程和交互整合成真正能用的产品。</p><a href="#work">看看我做出的产品 <ArrowUpRight size={17} /></a></div>
          <div className="c-profile"><div><Image src="/images/profile-songkeru.webp" alt="宋科儒个人头像" fill priority sizes="96px" /></div><h2>宋科儒</h2><p>AI 研发工程师</p><span>阿里国际电商核心链路 5 年经验<br />主导 0 → 1 商品 Agent<br />连续 4 年优秀绩效</span></div>
        </section>

        <section className="c-strengths" aria-label="核心能力与证据">{strengths.map((item, index) => <article className="c-strengths__detail" key={item.title}><strong>{capabilityProofs[index]}</strong><h2>{item.title}</h2><p>{index === 0 ? "面向东南亚电商商品业务，完成从模型选型到业务适配的完整实践，让 LLM 真正解决商品问答问题。" : item.summary}</p><span>{index === 0 ? "覆盖模型选型、Prompt、SFT、推理优化、多模态接入与自动化评测。" : item.evidence}</span></article>)}</section>

        <section id="work" className="c-work">
          <div className="c-section-title"><h2>代表项目</h2><p>每一个产品，都从一个具体问题开始。</p></div>
          <div className="c-featured">{projects.slice(0, 2).map((project, index) => <article key={project.title}><div className="c-video"><video src={project.video} controls playsInline preload="metadata" aria-label={`${project.title}演示视频`} /></div><div className="c-project__copy"><a href={project.href} target="_blank" rel="noreferrer"><h3>{project.title}</h3><ArrowUpRight /></a><p>{projectSummaries[index]}</p><dl><div><dt>问题</dt><dd>{projectProofs[index].challenge}</dd></div><div><dt>交付</dt><dd>{projectProofs[index].proof}</dd></div></dl></div></article>)}</div>
          <div className="c-project-list">{projects.slice(2).map((project, index) => <article key={project.title}><div><h3>{project.title}</h3><ul>{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul></div><p>{projectSummaries[index + 2]}</p><a href={project.href} target="_blank" rel="noreferrer" aria-label={`查看${project.title}仓库`}><ArrowUpRight /></a></article>)}</div>
        </section>

        <section id="output" className="c-output">
          <div className="c-section-title"><h2>公开输出</h2><p>把做过的事情讲清楚，把有用的经验留下来。</p></div>
          <div className="c-talks">{footprints.map((item) => <article key={item.title}><div className="c-talk__media"><FootprintCarousel images={item.images} imageAlt={item.imageAlt} /></div><div><span>{item.stage} · {item.date}</span><h3>{item.title}</h3><h4>{item.theme}</h4><p>{item.description}</p>{item.actions?.length ? <div className="c-links">{item.actions.map((action) => <Link key={action.label} href={action.href} target={action.external ? "_blank" : undefined} rel={action.external ? "noreferrer" : undefined}>{action.label}<ArrowUpRight size={14} /></Link>)}</div> : null}</div></article>)}</div>
          <div className="c-notes"><div className="c-section-title"><h2>技术文章</h2><Link href="/articles">全部文章 <ArrowUpRight size={15} /></Link></div>{articles.map((article) => <Link href={`/articles/${article.slug}`} key={article.slug}><time>{formatArticleDate(article.publishedAt)}</time><h3>{article.title}</h3><p>{article.summary}</p><ArrowUpRight /></Link>)}</div>
        </section>

        <section id="career" className="c-career"><div><h2>职业履历</h2><p>{profile.summary}</p><a href="https://github.com/keru-s" target="_blank" rel="noreferrer"><Github size={17} /> 在 GitHub 持续构建</a></div><ol>{profile.career.map((item) => <li key={item}>{item}</li>)}</ol></section>
      </main>
      <footer className="c-footer"><h2>保持好奇，持续交付。</h2><p>宋科儒 · AI 研发工程师</p><a href="#content">回到顶部 ↑</a></footer>
    </div>
  );
}
