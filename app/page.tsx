import { ArticleReader } from "@/components/article-reader";
import { ArrowUp, ArrowUpRight, Check, CirclePlay, Play } from "lucide-react";
import type { ReactNode } from "react";
import { ConferenceGallery, DemoVideo, PublicationImage } from "@/components/home-media";
import { CinemaTicket } from "@/components/cinema-ticket";
import { TodoCover } from "@/components/todo-cover";
import { TouchFishCover } from "@/components/touchfish-cover";
import { getFeaturedArticles } from "@/lib/articles";
import { conferencePhoto } from "@/lib/photography";
import { albums, demos, experience, profile, publications, talk, tools } from "@/lib/site-content";
import "./home.css";
import "./studio.css";

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}<ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}

function Introduction() {
  return (
    <section className="studio-hero" aria-labelledby="name">
      <div className="portfolio-width">
        <header className="studio-bar">
          <a href="#top" className="studio-mark">科儒<small>个人数字工作室</small></a>
          <nav aria-label="主导航">
            <a href="#talks">演讲</a>
            <a href="#notes">文章</a>
            <a href="#work">作品</a>
            <a href="#experience">关于我</a>
          </nav>
        </header>
        <div className="studio-scene">
          <div className="studio-bio">
            <div className="identity">
              <img src="/images/profile-songkeru.webp" width="90" height="90" alt="" />
              <h1 id="name">{profile.name} <small>{profile.role}</small></h1>
            </div>
            <p>在阿里国际电商做了 5 年研发，主导了商品 Agent 和 AI 问答产品「问大家」</p>
            <p>受邀在 2025 云栖大会分享 AI 编程实践</p>
            <p>我也给自己做工具。用 Todo&nbsp;Block 拆任务，用 TouchFish 配快捷键，想看电影时，给「片到家」发条 QQ 消息</p>
            <div className="studio-links">
              <a href={talk.replay} target="_blank" rel="noreferrer"><Play fill="currentColor" size={15} />看 AiDD 现场演讲</a>
              <a href="/articles/">工程文章 <ArrowUpRight size={16} /></a>
            </div>
          </div>
          <div className="studio-desk">
            <a className="print" href={talk.replay} target="_blank" rel="noreferrer" aria-label="观看 AiDD 深圳站演讲，用 Qoder 读懂老项目">
              <img {...conferencePhoto(albums[1].photos[0], "(max-width: 800px) 44vw, 340px")} alt="" />
              <span><Play fill="currentColor" /> AiDD · 深圳</span>
            </a>
            <div className="notebook">
              <DemoVideo {...demos[0]}>
                <span className="paper" aria-hidden="true">
                  <strong><img src="/images/projects/todo-icon.webp" width="32" height="32" alt="" />Todo Block</strong>
                  {["选出 12 张作品", "安排展览顺序", "核对冲印样张"].map(task => (
                    <span key={task}><Check size={16} strokeWidth={3} />{task}</span>
                  ))}
                </span>
              </DemoVideo>
            </div>
            <div className="movie-pass">
              <DemoVideo {...demos[2]}><CinemaTicket /></DemoVideo>
            </div>
            <div className="keyboard">
              <DemoVideo {...demos[1]}><TouchFishCover /></DemoVideo>
            </div>
          </div>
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

function Articles({ articles }: { articles: Awaited<ReturnType<typeof getFeaturedArticles>> }) {
  return (
    <section className="portfolio-section" id="notes" aria-labelledby="notes-title">
      <header>
        <h2 id="notes-title">工程文章</h2>
        <a href="/articles/">全部文章</a>
      </header>
      <ArticleReader articles={articles} />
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
          <figure key={demo.id} className={demo.id}>
            <DemoVideo {...demo}>
              {demo.id === "todo-block" && <TodoCover />}
              {demo.id === "touchfish" && <TouchFishCover />}
              {demo.id === "mediary" && <CinemaTicket />}
            </DemoVideo>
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
          <Articles articles={articles} />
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
