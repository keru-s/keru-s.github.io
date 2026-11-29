import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FootprintCarousel } from "@/components/footprint-carousel";
import { formatArticleDate, getFeaturedArticles } from "@/lib/articles";
import { projectSummaries } from "@/lib/home-content";
import { footprints, profile, projects } from "@/lib/site-content";

const homeProjectIndexes = [0, 1, 2, 4];
const videoPosters = [
  "/images/projects/todo-block-poster.jpg",
  "/images/projects/touchfish-poster.jpg"
];

export default async function HomePage() {
  const articles = await getFeaturedArticles();
  const homeProjects = homeProjectIndexes.map((index) => ({
    ...projects[index],
    summary: projectSummaries[index]
  }));

  return (
    <div className="liquid-home">
      <a className="skip-link" href="#content">跳至主要内容</a>
      <main id="content" tabIndex={-1}>
        <section className="hero container">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" />AI 研发工程师 · 7 年研发经验</p>
            <h1>把复杂问题<br />做成<span>清晰的产品</span></h1>
            <p className="hero-description">5 年阿里国际电商核心链路经验。主导 0 → 1 商品 Agent，也持续构建 Mac、Web 与 Agent 工具。</p>
            <dl className="hero-practices" aria-label="核心能力">
              <div><dt>AI 工程化落地</dt><dd>模型选型、Prompt、SFT、推理优化、多模态接入与自动化评测</dd></div>
              <div><dt>复杂业务交付</dt><dd>覆盖商品、评价、问答、店铺核心链路，连续 4 年优秀绩效</dd></div>
              <div><dt>独立产品构建</dt><dd>SwiftUI、Web Serial、Agent Skills 与 NAS 自动化编排</dd></div>
            </dl>
          </div>
          <aside className="hero-profile profile-card glass-card" aria-label="个人简介">
            <div className="profile-top">
              <div className="avatar-wrap"><Image className="avatar" src="/images/profile-songkeru.webp" alt="宋科儒个人头像" fill priority sizes="88px" /></div>
            </div>
            <h2>宋科儒</h2>
            <p className="profile-role">AI 研发工程师</p>
            <p className="profile-bio">专注大模型工程化落地与行业解决方案研发，云栖大会、AiDD 研发数字峰会分享嘉宾。</p>
            <dl className="profile-stats" aria-label="职业数据">
              <div><dt>7 年</dt><dd>研发经验</dd></div>
              <div><dt>5 年</dt><dd>阿里国际电商</dd></div>
              <div><dt>0 → 1</dt><dd>商品 Agent</dd></div>
              <div><dt>3000+</dt><dd>内部直播同时在线</dd></div>
            </dl>
            <div className="profile-tags"><span className="tag">LLM 应用</span><span className="tag">Agent</span><span className="tag">研发工具</span></div>
            <div className="profile-foot"><span className="status-dot" />阿里云开发者公众号作者</div>
          </aside>
        </section>

        <section className="section section-work container" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <div><p className="section-kicker">Selected work · 4 projects</p><h2 id="work-title">个人项目</h2></div>
            <p>从真实问题出发，独立完成设计、开发并公开源码。</p>
          </div>
          <div className="featured-grid">
            {homeProjects.slice(0, 2).map((project, index) => (
              <article className="project-card glass-card" key={project.title}>
                <div className="project-media">
                  <video src={project.video} poster={videoPosters[index]} width={1280} height={720} controls playsInline preload="none" aria-label={`${project.title}演示视频`} />
                </div>
                <div className="project-copy">
                  <div className="project-title-row"><h3>{project.title}</h3><a className="round-link" href={project.href} target="_blank" rel="noreferrer" aria-label={`查看${project.title}仓库`}><ArrowUpRight /></a></div>
                  <p>{project.summary}</p>
                  <div className="profile-tags">{project.highlights.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
          <div className="secondary-projects">
            {homeProjects.slice(2).map((project) => (
              <article className="secondary-project glass-card" key={project.title}>
                <div className="project-title-row"><h3>{project.title}</h3><a className="round-link" href={project.href} target="_blank" rel="noreferrer" aria-label={`查看${project.title}仓库`}><ArrowUpRight /></a></div>
                <p>{project.summary}</p>
                <div className="profile-tags">{project.highlights.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="section container" id="output" aria-labelledby="output-title">
          <div className="section-heading">
            <div><p className="section-kicker">Writing & speaking</p><h2 id="output-title">公开输出</h2></div>
            <p>公开演讲、技术写作与内部分享，保留实践中的决策和排查过程。</p>
          </div>
          <div className="talks-grid">
            {footprints.slice(0, 2).map((item) => (
              <article className="talk-card glass-card" key={item.title}>
                <FootprintCarousel images={item.images} imageAlt={item.imageAlt} />
                <div className="talk-copy">
                  <p className="talk-meta">{item.date} · {item.stage} · {item.title}</p>
                  <h3>{item.theme}</h3>
                  <p>{item.description}</p>
                  {item.actions?.length ? <div className="talk-links">{item.actions.map((action) => <Link key={action.label} href={action.href} target="_blank" rel="noreferrer">{action.label}<ArrowUpRight /></Link>)}</div> : null}
                </div>
              </article>
            ))}
          </div>
          <div className="output-detail-grid">
            <div className="notes-panel glass-card">
              <div className="notes-heading"><h3>技术文章</h3><Link href="/articles">全部文章<ArrowUpRight /></Link></div>
              {articles.map((article) => (
                <Link className="note-link-compact" href={`/articles/${article.slug}`} key={article.slug}>
                  <time>{formatArticleDate(article.publishedAt)}</time><h4>{article.title}</h4><ArrowUpRight />
                </Link>
              ))}
            </div>
            <aside className="more-output glass-card" aria-labelledby="more-output-title">
              <p className="section-kicker">More output</p><h3 id="more-output-title">更多公开输出</h3>
              {footprints.slice(2).map((item) => (
                <article key={item.title}>
                  <span>{item.title} · {item.date}</span><h4>{item.theme}</h4><p>{item.description}</p>
                  {item.actions?.map((action) => <Link key={action.label} href={action.href} target="_blank" rel="noreferrer">{action.label}<ArrowUpRight /></Link>)}
                </article>
              ))}
            </aside>
          </div>
        </section>

        <section className="section container" id="career" aria-labelledby="career-title">
          <div className="career-card glass-card">
            <div><p className="section-kicker">Experience</p><h2 id="career-title">职业履历</h2><p>{profile.summary}</p></div>
            <ol className="career-list">{profile.career.map((item) => <li key={item}>{item}</li>)}</ol>
          </div>
        </section>
      </main>
      <footer className="site-footer container"><div><h2>保持好奇，持续交付。</h2><p>宋科儒 · 4 个开源项目 · AI 研发工程师</p></div><a href="#content">回到顶部 ↑</a></footer>
    </div>
  );
}
