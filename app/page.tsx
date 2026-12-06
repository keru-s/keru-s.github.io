import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FootprintCarousel } from "@/components/footprint-carousel";
import { formatArticleDate, getFeaturedArticles } from "@/lib/articles";
import { experience, focusAreas, keyFacts, projectSummaries } from "@/lib/home-content";
import { footprints, profile, projects } from "@/lib/site-content";

const posters: Record<string, string> = {
  "/videos/todo-block-intro.mp4": "/images/projects/todo-block-poster.jpg",
  "/videos/touchfish-promo.mp4": "/images/projects/touchfish-poster.jpg"
};

export default async function HomePage() {
  const articles = await getFeaturedArticles();
  const works = projects.map((project, index) => ({ ...project, summary: projectSummaries[index] }));
  const [lead, second, ...rest] = works;
  const talks = footprints.slice(0, 2);
  const otherOutput = footprints.slice(2);

  return (
    <div className="home">
      <a className="skip-link" href="#content">跳至主要内容</a>
      <main id="content" tabIndex={-1}>
        <section className="hero container" aria-labelledby="hero-name">
          <div className="hero-intro">
            <div className="identity">
              <div className="avatar"><Image src="/images/profile-songkeru.webp" alt="宋科儒头像" fill priority sizes="56px" /></div>
              <div>
                <h1 id="hero-name">{profile.name}</h1>
                <p>{profile.role} · 7 年研发经验</p>
              </div>
            </div>
            <p className="lede">
              <span>阿里国际电商 5 年核心链路（商品、评价、问答、店铺）</span>
              <strong>从 0 到 1 主导商品 Agent 与 LLM 驱动的「问大家」业务</strong>
              <span>现专注大模型工程化落地</span>
            </p>
            <dl className="facts">
              {keyFacts.map((fact) => <div key={fact.label}><dt>{fact.value}</dt><dd>{fact.label}</dd></div>)}
            </dl>
            <div className="focus">
              <p className="label">擅长解决</p>
              <ul>{focusAreas.map((item) => <li key={item.title}><b>{item.title}</b><span>{item.detail}</span></li>)}</ul>
            </div>
            <div className="hero-links">
              <a className="btn btn-primary" href="#work">看作品</a>
              <a className="btn" href="#talks">演讲与文章</a>
              <a className="btn btn-quiet" href="https://github.com/keru-s" target="_blank" rel="noreferrer">GitHub<ArrowUpRight /></a>
            </div>
          </div>

          <figure className="hero-work">
            <div className="media">
              <video src={lead.video} poster={posters[lead.video!]} width={1280} height={720} controls playsInline preload="none" aria-label={`${lead.title}演示视频`} />
            </div>
            <figcaption>
              <p className="label">代表作品 · macOS 原生应用</p>
              <div className="caption-row">
                <h2>{lead.title}</h2>
                <a className="text-link" href={lead.href} target="_blank" rel="noreferrer">源码<ArrowUpRight /></a>
              </div>
              <p>{lead.summary}</p>
              <p className="meta">{lead.highlights.join(" · ")}</p>
            </figcaption>
          </figure>
        </section>

        <section className="section container" id="work" aria-labelledby="work-title">
          <header className="section-head"><p className="label">01</p><h2 id="work-title">个人作品</h2><p>独立完成设计与开发，源码全部公开。</p></header>

          <article className="work-feature">
            <div className="media">
              <video src={second.video} poster={posters[second.video!]} width={1280} height={720} controls playsInline preload="none" aria-label={`${second.title}演示视频`} />
            </div>
            <div className="work-copy">
              <p className="label">Web Serial · 硬件工具</p>
              <h3>{second.title}</h3>
              <p>{second.description}</p>
              <p className="meta">{second.highlights.join(" · ")}</p>
              <a className="text-link" href={second.href} target="_blank" rel="noreferrer">查看源码<ArrowUpRight /></a>
            </div>
          </article>

          <ol className="work-list">
            {rest.map((project) => (
              <li key={project.title}>
                <a href={project.href} target="_blank" rel="noreferrer">
                  <h3>{project.title}<ArrowUpRight /></h3>
                  <p>{project.summary}</p>
                  <span className="meta">{project.highlights.join(" · ")}</span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section className="section container" id="experience" aria-labelledby="experience-title">
          <header className="section-head"><p className="label">02</p><h2 id="experience-title">工作经历</h2><p>{profile.role}，现专注大模型工程化落地与行业解决方案研发。</p></header>
          <ol className="timeline">
            {experience.map((item) => (
              <li key={item.org}>
                <div className="when"><b>{item.org}</b><span>{item.span}</span></div>
                {item.points.length ? <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul> : null}
              </li>
            ))}
          </ol>
        </section>

        <section className="section container" id="talks" aria-labelledby="talks-title">
          <header className="section-head"><p className="label">03</p><h2 id="talks-title">演讲与写作</h2><p>把实践中的决策和排查过程讲出来、写下来。</p></header>
          <div className="talks">
            {talks.map((item) => (
              <article className="talk" key={item.title}>
                <FootprintCarousel images={item.images} imageAlt={item.imageAlt} />
                <p className="label">{item.stage} · {item.title}</p>
                <h3>{item.theme}</h3>
                <p>{item.description}</p>
                {item.actions?.length ? <div className="talk-links">{item.actions.map((action) => <a key={action.label} className="text-link" href={action.href} target="_blank" rel="noreferrer">{action.label}<ArrowUpRight /></a>)}</div> : null}
              </article>
            ))}
          </div>

          <div className="writing">
            <div>
              <div className="writing-head"><h3>技术文章</h3><Link className="text-link" href="/articles">全部文章<ArrowUpRight /></Link></div>
              <ul className="rows">
                {articles.map((article) => (
                  <li key={article.slug}><Link href={`/articles/${article.slug}`}><time>{formatArticleDate(article.publishedAt)}</time><span>{article.title}</span><ArrowUpRight /></Link></li>
                ))}
              </ul>
            </div>
            <div>
              <div className="writing-head"><h3>更多公开输出</h3></div>
              <ul className="rows">
                {otherOutput.map((item) => (
                  <li key={item.title}>
                    <a href={item.actions?.[0]?.href} target="_blank" rel="noreferrer"><time>{item.date}</time><span>{item.theme}<small>{item.title} · {item.description}</small></span><ArrowUpRight /></a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer container">
        <p>宋科儒 · {profile.role}</p>
        <div><a href="https://github.com/keru-s" target="_blank" rel="noreferrer">GitHub</a><a href="#content">回到顶部 ↑</a></div>
      </footer>
    </div>
  );
}
