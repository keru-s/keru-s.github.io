import Link from "next/link";
import { ArrowLeft } from "lucide-react";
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
    <main className="article-shell">
      <article className="article-panel glass-card">
        <Link href="/articles" className="soft-button"><ArrowLeft size={16} /> 返回文章列表</Link>
        <header className="article-header">
          <div className="article-header__tags">{article.tags.map((tag) => <span className="soft-tag" key={tag}>{tag}</span>)}</div>
          <h1>{article.title}</h1>
          <p>{article.summary}</p>
          <time>{formatArticleDate(article.publishedAt)}</time>
        </header>
        <div className="article-content mt-10">{article.content}</div>
      </article>
    </main>
  );
}
