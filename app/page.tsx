import { ArrowUp, ArrowUpRight, CirclePlay, Play } from "lucide-react";
import type { ReactNode } from "react";
import { ConferenceGallery, DemoVideo, PublicationImage } from "@/components/home-media";
import { TodoCover } from "@/components/todo-cover";
import { TouchFishCover } from "@/components/touchfish-cover";
import { getFeaturedArticles } from "@/lib/articles";
import { conferencePhoto } from "@/lib/photography";
import { albums, demos, experience, profile, publications, talk, tools } from "@/lib/site-content";
import "./home.css";

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}<ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}

function Introduction() {
  return (
    <section className="intro" aria-labelledby="name">
      <div className="intro-photo">
        <img
          {...conferencePhoto(talk.portrait, "(max-width: 760px) 114vw, (max-width: 1700px) 100vw, 1700px")}
          alt="宋科儒在 AiDD 研发数字峰会深圳站演讲"
          fetchPriority="high"
        />
      </div>
      <div className="portfolio-width">
        <nav aria-label="主导航">
          <a href="#talks">演讲</a>
          <a href="#notes">文章</a>
          <a href="#work">作品</a>
          <a href="#experience">关于我</a>
        </nav>
        <div className="intro-copy">
          <h1 id="name">{profile.name} <span>{profile.role}</span></h1>
          <p>
            <span>在阿里国际电商做研发 5 年，连续 4 年绩效优秀</span>
            <span>主导商品 Agent 和 AI 问答产品「问大家」的研发</span>
            <span>受邀在 2025 云栖大会分享 AI 编程实践</span>
          </p>
          <a className="intro-play" href={talk.replay} target="_blank" rel="noreferrer">
            <span className="play-icon"><Play fill="currentColor" strokeWidth={1.2} size={20} aria-hidden="true" /></span>
            <span>用 Qoder 读懂老项目<small>观看 AiDD 深圳站现场演讲</small></span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Talks() {
  return (
    <section className="portfolio-section" id="talks" aria-labelledby="talks-title">
      <header>
        <h2 id="talks-title">演讲现场</h2>
        <ExternalLink href={talk.replay}><CirclePlay size={17} aria-hidden="true" /> AiDD 现场录像</ExternalLink>
      </header>
      <div className="conference-pair">
        {albums.map((album) => (
          <ConferenceGallery key={album.title} {...album} sizes="(max-width: 800px) 88vw, (max-width: 1372px) 42vw, 570px" />
        ))}
      </div>
      <div className="talk-story">
        <h3>{talk.title}</h3>
        <p>{talk.description}</p>
        <ExternalLink href={talk.event}>AiDD 活动介绍</ExternalLink>
      </div>
      <ul className="publications">
        {publications.map((item) => (
          <li key={item.href}>
            <small>{item.date} · {item.source}</small>
            <span>{item.title}{item.audience && <em>{item.audience}</em>}</span>
            <div>
              <PublicationImage image={item.image} title={item.title} label={item.imageLabel} />
              <ExternalLink href={item.href}>{item.linkLabel}</ExternalLink>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Articles({ featured, links }: Awaited<ReturnType<typeof getFeaturedArticles>>) {
  return (
    <section className="portfolio-section" id="notes" aria-labelledby="notes-title">
      <header>
        <h2 id="notes-title">工程文章</h2>
        <a href="/articles/">全部文章 <ArrowUpRight size={16} aria-hidden="true" /></a>
      </header>
      <div className="reading">
        {featured && (
          <a href={`/articles/${featured.slug}/`} className="featured-article">
            <div className="throughput">
              <small>256 并发下，单个 worker 每秒审核的行数</small>
              <div><span>修复前</span>3.66<i aria-hidden="true" /></div>
              <div><span>修复后</span>8.48<i aria-hidden="true" /></div>
            </div>
            <h3>提示词变长，推理反而更快了？<ArrowUpRight size={20} aria-hidden="true" /></h3>
            <p>vLLM 的缓存块缩小到 800 个 token 后，商品短描述的公共提示词还差 76 个才够一块。补上三条规则示例后，每次要重新计算的部分从 724 个 token 降到了 48 个。</p>
          </a>
        )}
        <ul className="article-links">
          {links.map(({ slug, title, label, intro }) => (
            <li key={slug}>
              <a href={`/articles/${slug}/`} title={title}>
                <span>{label}<small>{intro}</small></span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="portfolio-section" id="work" aria-labelledby="work-title">
      <header>
        <h2 id="work-title">个人作品</h2>
        <ExternalLink href={profile.github}>GitHub</ExternalLink>
      </header>
      <div className="project-demos">
        {demos.map((demo) => (
          <figure key={demo.title}>
            <DemoVideo {...demo}>{demo.id === "touchfish" ? <TouchFishCover /> : <TodoCover />}</DemoVideo>
            <figcaption>
              <div>
                <h3>{demo.title}</h3>
                {demo.live && <ExternalLink href={demo.live}>在线试用</ExternalLink>}
                <ExternalLink href={demo.source}>源码</ExternalLink>
              </div>
              <p>{demo.description}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <ul className="tool-links">
        {tools.map((tool) => (
          <li key={tool.href}>
            <ExternalLink href={tool.href}>
              <strong>{tool.title}</strong>
              <span>{tool.description}</span>
            </ExternalLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

function About() {
  return (
    <section className="portfolio-section" id="experience" aria-labelledby="experience-title">
      <header>
        <h2 id="experience-title">关于我</h2>
        <span>7 年研发经验</span>
      </header>
      <div className="work-story">
        {experience.map(({ org, span, paragraphs }) => (
          <div key={org}>
            <h3>{org} <small>{span}</small></h3>
            {paragraphs.map((text) => <p key={text}>{text}</p>)}
          </div>
        ))}
      </div>
    </section>
  );
}

export default async function HomePage() {
  const articles = await getFeaturedArticles();
  return (
    <div className="portfolio" id="top">
      <a href="#content" className="skip-link">跳至主要内容</a>
      <main id="content" tabIndex={-1}>
        <Introduction />
        <div className="portfolio-width">
          <Talks />
          <Articles {...articles} />
          <Projects />
          <About />
        </div>
      </main>
      <footer className="portfolio-footer portfolio-width">
        <span>{profile.name} · {profile.role}</span>
        <ExternalLink href={profile.github}>GitHub</ExternalLink>
        <a href="#top">回到顶部 <ArrowUp size={15} aria-hidden="true" /></a>
      </footer>
    </div>
  );
}
