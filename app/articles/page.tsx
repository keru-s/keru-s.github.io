import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { getAllArticles, formatArticleDate } from "@/lib/articles";

export const metadata = {
  title: "技术思考 | 宋科儒",
  description: "宋科儒关于 Agent、A2UI、A2A、Prompt、SFT 与推理优化的工程思考。"
};

export default async function ArticlesPage() {
  const articles = await getAllArticles();

  return (
    <main className="articles-shell">
      <section className="articles-intro">
        <div><h1>技术思考</h1><p>记录我在 Agent、A2UI、A2A、Prompt、SFT 和推理优化方面的实践经验。</p></div>
        <Link href="/" className="soft-button"><ArrowLeft size={16} /> 返回首页</Link>
      </section>
      <div className="articles-list">
        {articles.map((article, index) => (
          <Reveal key={article.slug} delay={Math.min(index * 0.06, 0.3)} y={10}>
            <Link href={`/articles/${article.slug}`} className="article-card">
              <div className="article-card__tags">{article.tags.map((tag) => <span className="soft-tag" key={tag}>{tag}</span>)}</div>
              <div className="article-card__body">
                <div><h2>{article.title}</h2><time>{formatArticleDate(article.publishedAt)}</time><p>{article.summary}</p></div>
                <ArrowUpRight size={20} />
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </main>
  );
}
