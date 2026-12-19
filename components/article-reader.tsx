"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { getFeaturedArticles } from "@/lib/articles";
import "./article-reader.css";

type Articles = Awaited<ReturnType<typeof getFeaturedArticles>>;

function pageNumber(index: number) {
  return String(index + 1).padStart(2, "0");
}

export function ArticleReader({ articles }: { articles: Articles }) {
  const [index, setIndex] = useState(0);
  if (!articles.length) return null;

  const step = (delta: number) => setIndex(i => (i + delta + articles.length) % articles.length);
  return (
    <div className="reading">
      <div className="reader">
        <div className="reader-panel">
          <a className="reader-screen" href={`/articles/${articles[index].slug}/`}>
            <span className="reader-head">工程手记 <span>{pageNumber(index)} / {pageNumber(articles.length - 1)}</span></span>
            <span className="reader-pages" aria-live="polite" aria-atomic="true">
              {articles.map(({ slug, topic, question, answer }, i) => (
                <span key={slug} className="reader-page" aria-hidden={i !== index}>
                  <small>{topic}</small>
                  <strong>{question}</strong>
                  <span>{answer}</span>
                </span>
              ))}
            </span>
            <span className="reader-foot">
              <span className="reader-progress" aria-hidden="true">
                <span style={{ width: (index + 1) / articles.length * 100 + "%" }} />
              </span>
              阅读原文
            </span>
          </a>
          <div className="reader-keys">
            <button type="button" aria-label="上一篇预览" onClick={() => step(-1)}><ChevronLeft size={18} /></button>
            <span aria-hidden="true">科儒</span>
            <button type="button" aria-label="下一篇预览" onClick={() => step(1)}><ChevronRight size={18} /></button>
          </div>
        </div>
      </div>
      <ul className="article-links">
        {articles.map(({ slug, label, intro }, i) => (
          <li key={slug}>
            <a href={`/articles/${slug}/`} data-preview={i === index}
              onPointerEnter={event => { if (event.pointerType === "mouse") setIndex(i); }}
              onFocus={() => setIndex(i)}>
              <span className="note-number" aria-hidden="true">{pageNumber(i)}</span>
              <span>{label}<small>{intro}</small></span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
