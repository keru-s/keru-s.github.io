import { ArrowLeft, ArrowUp } from "lucide-react";
import { formatArticleDate, getAllArticles, getArticleBySlug } from "@/lib/articles";

export const dynamicParams = false;

export async function generateStaticParams() {
  const articles = await getAllArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  return { title: `${article.title} | 宋科儒`, description: article.summary };
}

export default async function ArticleDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  return (
    <main className="article-shell" id="content">
      <a href="/articles/" className="back-link"><ArrowLeft size={16} /> 全部文章</a>
      <article>
        <header className="article-header">
          <h1>{article.title}</h1>
          <div className="article-meta">
            <time dateTime={article.publishedAt}>{formatArticleDate(article.publishedAt)}</time>
            <span>{article.tags.join(" · ")}</span>
          </div>
          <p>{article.summary}</p>
        </header>
        <div className="article-content">{article.content}</div>
      </article>
      <footer className="article-end">
        <a href="/articles/" className="back-link"><ArrowLeft size={16} /> 全部文章</a>
        <a href="#top" className="back-link">回到顶部 <ArrowUp size={16} /></a>
      </footer>
    </main>
  );
}
