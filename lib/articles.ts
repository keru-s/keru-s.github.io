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
  "agent-image-source-verification": {
    topic: "图片编辑",
    question: "「把这张商品图的背景换成白色」",
    answer: "助手看得见图片，修图工具却拿不到原图。查了调用记录才发现，助手把图片描述填进了本该放下载地址的地方。",
    label: "如何验证 Agent 给出的图片链接？",
    intro: "从上传到修图，追查图片地址在哪一步传错了。"
  },
  "vllm-prefix-cache-slowdown": {
    topic: "推理优化",
    question: "多写三条例子，审核反而更快了？",
    answer: "每件商品都用同一份审核规则。原先规则太短，系统每次都要重读。调小缓存块、补上示例后，大部分规则就能直接复用。",
    label: "提示词变长，推理反而更快了？",
    intro: "256 并发下，单个 worker 的吞吐量从 3.66 升至 8.48 行/秒。"
  },
  "agent-ui-architecture": {
    topic: "商品诊断",
    question: "「哪些商品卖得不好？」",
    answer: "模型选出要查的商品，后端核对数据，前端把结果画成商品列表。连按钮也让模型写，会发生什么？",
    label: "Agent UI 中，模型、后端和前端如何分工？",
    intro: "从模型直接写界面到 A2UI，看看哪些决定应该交给代码。"
  },
  "agent-engineering-experience": {
    topic: "工具选择",
    question: "只查一个商品，要带上所有说明书吗？",
    answer: "把所有接口和文档塞进每轮对话，模型反而更容易选错工具。先给目录，等它选好任务再读对应的操作步骤。",
    label: "Skill、MCP 和 CLI 各自该做什么？",
    intro: "按需加载知识，精简工具列表，减少上下文开销。"
  },
  "a2a-context-design": {
    topic: "多轮对话",
    question: "只问了一句话，消息怎么就超长了？",
    answer: "两个助手交接任务时，一个附上全部聊天记录，另一个又原样传了回来。对话越久，连最短的追问也会失败。",
    label: "Agent 之间如何传递会话和任务状态？",
    intro: "从一次消息超长故障，分清聊天记录和任务历史。"
  },
  "agent-guardrails-boundaries": {
    topic: "金额校验",
    question: "礼品卡面值 500，售价就得是 500 吗？",
    answer: "面值和售价本来就可以不同。程序把两个数字当成同一笔钱来核对，反而可能拦下正确的回答。",
    label: "全局硬校验为什么会引入新错误？",
    intro: "复盘金额与币种校验为何误拦正确答案。"
  },
};

export async function getFeaturedArticles() {
  const articles = new Map((await getAllArticles()).map((article) => [article.slug, article]));
  return Object.entries(readingList).flatMap(([slug, note]) => {
    const article = articles.get(slug);
    return article ? [{ slug, ...note, title: article.title }] : [];
  });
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
