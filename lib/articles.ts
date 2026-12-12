import { promises as fs } from "fs";
import path from "path";
import type { ReactNode } from "react";
import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { notFound } from "next/navigation";
import { ArticlePre } from "@/components/article-pre";

export type ArticleMeta = {
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  tags: string[];
};

type ArticleFrontmatter = Omit<ArticleMeta, "slug">;
export type ArticleDetail = ArticleMeta & {
  content: ReactNode;
};

const articlesDirectory = path.join(process.cwd(), "content/articles");

async function getArticleFiles() {
  const files = await fs.readdir(articlesDirectory);
  return files.filter((file) => file.endsWith(".mdx"));
}

export async function getAllArticles(): Promise<ArticleMeta[]> {
  const files = await getArticleFiles();

  const articles = await Promise.all(
    files.map(async (file) => {
      const raw = await fs.readFile(path.join(articlesDirectory, file), "utf8");
      const { data } = matter(raw);

      return {
        slug: file.replace(/\.mdx$/, ""),
        title: data.title,
        summary: data.summary,
        publishedAt: data.publishedAt,
        tags: data.tags ?? []
      } as ArticleMeta;
    })
  );

  return articles.sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

const readingList = {
  "agent-ui-architecture": {
    label: "Agent UI 中，模型、后端和前端如何分工？",
    intro: "从模型直接写界面到 A2UI，看看哪些决定应该交给代码。"
  },
  "agent-engineering-experience": {
    label: "Skill、MCP 和 CLI 各自该做什么？",
    intro: "按需加载知识、精简工具列表，减少每轮对话的上下文开销。"
  },
  "a2a-context-design": {
    label: "Agent 之间如何传递会话和任务状态？",
    intro: "从一次 A2A 消息过长的排查说起，区分聊天记录与任务历史。"
  },
  "agent-guardrails-boundaries": {
    label: "全局硬校验为什么会引入新错误？",
    intro: "复盘金额与币种校验如何误拦正常结果，以及怎样缩小校验范围。"
  },
  "agent-image-source-verification": {
    label: "如何验证 Agent 给出的图片链接？",
    intro: "沿着附件上传、地址传递和图片编辑的流程，追查链接的真实来源。"
  }
};

export async function getFeaturedArticles() {
  const articles = new Map((await getAllArticles()).map((article) => [article.slug, article]));
  const links = Object.entries(readingList).flatMap(([slug, { label, intro }]) => {
    const article = articles.get(slug);
    return article ? [{ slug, label, intro, title: article.title }] : [];
  });
  return { featured: articles.get("vllm-prefix-cache-slowdown"), links };
}

export async function getArticleBySlug(slug: string): Promise<ArticleDetail> {
  const filePath = path.join(articlesDirectory, `${slug}.mdx`);

  try {
    const raw = await fs.readFile(filePath, "utf8");
    const { content, data } = matter(raw);
    const { content: compiledContent } = await compileMDX<ArticleFrontmatter>({
      source: content.replace(/^\s*# +([^\r\n]+)\r?\n/, (heading, title) =>
        title.trim() === data.title ? "" : heading
      ),
      components: { pre: ArticlePre },
      options: {
        parseFrontmatter: false,
        mdxOptions: {
          remarkPlugins: [remarkGfm]
        }
      }
    });

    return {
      slug,
      title: data.title,
      summary: data.summary,
      publishedAt: data.publishedAt,
      tags: data.tags ?? [],
      content: compiledContent
    };
  } catch {
    notFound();
  }
}

export function formatArticleDate(date: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(new Date(date));
}
