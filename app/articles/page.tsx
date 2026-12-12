import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getAllArticles, formatArticleDate } from "@/lib/articles";

export const metadata = {
  title: "工程文章 | 宋科儒",
  description: "宋科儒关于 Agent、A2UI、A2A、Prompt、SFT 与推理优化的工程实践。"
};

export default async function ArticlesPage() {
  const articles = await getAllArticles();

  return (
    <main className="articles-shell" id="content">
      <header className="articles-intro">
        <h1>工程文章</h1>
        <a href="/" className="back-link"><ArrowLeft size={16} /> 返回首页</a>
      </header>
      <ol className="articles-list">
        {articles.map(({ slug, title, publishedAt, summary }) => (
          <li key={slug}>
            <a href={`/articles/${slug}/`} className="article-card">
              <time dateTime={publishedAt}>{formatArticleDate(publishedAt)}</time>
              <h2>{title}</h2>
              <p>{summary}</p>
              <ArrowUpRight size={20} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ol>
    </main>
  );
}
