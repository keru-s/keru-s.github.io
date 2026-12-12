"use client";

import { useEffect, useId, useRef, useState } from "react";

let mermaidLoader: Promise<typeof import("mermaid")["default"]> | undefined;

function loadMermaid() {
  mermaidLoader ??= import("mermaid").then(({ default: mermaid }) => {
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: "strict",
      suppressErrorRendering: true,
      theme: "base",
      fontFamily: getComputedStyle(document.body).fontFamily,
      themeCSS: ".label { font-size: 15px; letter-spacing: normal; text-transform: none; }",
      themeVariables: {
        darkMode: true,
        background: "#1c1f25",
        primaryColor: "#2b303b",
        primaryTextColor: "#eeede9",
        primaryBorderColor: "#8893a7",
        secondaryColor: "#34302c",
        secondaryTextColor: "#eeede9",
        secondaryBorderColor: "#b68c72",
        tertiaryColor: "#22262e",
        tertiaryTextColor: "#eeede9",
        tertiaryBorderColor: "#606979",
        lineColor: "#bcc4d3",
        textColor: "#eeede9",
        mainBkg: "#2b303b",
        nodeBorder: "#8893a7",
        clusterBkg: "#22262e",
        clusterBorder: "#606979",
        edgeLabelBackground: "#1c1f25",
        actorBkg: "#2b303b",
        actorBorder: "#8893a7",
        actorTextColor: "#eeede9",
        actorLineColor: "#8893a7",
        signalColor: "#bcc4d3",
        signalTextColor: "#eeede9",
        labelBoxBkgColor: "#22262e",
        labelBoxBorderColor: "#606979",
        labelTextColor: "#eeede9",
        loopTextColor: "#eeede9",
        noteBkgColor: "#34302c",
        noteBorderColor: "#b68c72",
        noteTextColor: "#eeede9",
        activationBkgColor: "#34302c",
        activationBorderColor: "#b68c72",
        fontSize: "15px"
      },
      flowchart: { htmlLabels: false, useMaxWidth: false, curve: "linear", nodeSpacing: 28, rankSpacing: 40 },
      sequence: { useMaxWidth: false, wrap: true, actorMargin: 36, messageMargin: 32 }
    });
    return mermaid;
  }).catch((error: unknown) => {
    mermaidLoader = undefined;
    throw error;
  });
  return mermaidLoader;
}

type RenderState = { kind: "loading" } | { kind: "ready"; svg: string } | { kind: "error" };

export function MermaidDiagram({ source }: { source: string }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [state, setState] = useState<RenderState>({ kind: "loading" });
  const [copyStatus, setCopyStatus] = useState("");
  const copyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;
    setState({ kind: "loading" });

    async function render() {
      try {
        const mermaid = await loadMermaid();
        await document.fonts.ready;
        if (cancelled) return;
        await mermaid.parse(source);
        if (cancelled) return;
        const { svg } = await mermaid.render(`mermaid-${id}`, source);
        if (!cancelled) setState({ kind: "ready", svg });
      } catch {
        if (!cancelled) setState({ kind: "error" });
      }
    }

    void render();
    return () => { cancelled = true; };
  }, [id, source]);

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  async function copySource() {
    clearTimeout(copyTimer.current);
    try {
      await navigator.clipboard.writeText(source);
      setCopyStatus("已复制源码");
    } catch {
      setCopyStatus("复制失败，请展开源码手动复制");
    }
    copyTimer.current = setTimeout(() => setCopyStatus(""), 3000);
  }

  return (
    <figure className="mermaid-diagram" data-state={state.kind} aria-label="文章图表">
      <div className="mermaid-diagram__toolbar">
        <span aria-live="polite">{copyStatus}</span>
        <button type="button" onClick={copySource}>复制源码</button>
      </div>
      {state.kind === "ready" ? (
        <div className="mermaid-diagram__scroll" tabIndex={0} role="region" aria-label="图表，可横向滚动">
          <div className="mermaid-diagram__svg" dangerouslySetInnerHTML={{ __html: state.svg }} />
        </div>
      ) : (
        <p className="mermaid-diagram__status" role="status">
          {state.kind === "loading" ? "正在绘制图表…" : "图表未能渲染，请查看下方源码。"}
        </p>
      )}
      <details className="mermaid-diagram__source" open={state.kind === "error"}>
        <summary>查看 Mermaid 源码</summary>
        <pre><code>{source}</code></pre>
      </details>
    </figure>
  );
}
