import { Children, isValidElement, type ComponentProps } from "react";
import { MermaidDiagram } from "./mermaid-diagram";

export function ArticlePre({ children, ...props }: ComponentProps<"pre">) {
  const child = Children.toArray(children)[0];

  if (isValidElement<{ className?: string; children?: unknown }>(child)) {
    const { className, children: source } = child.props;
    if (className?.split(/\s+/).includes("language-mermaid") && typeof source === "string") {
      return <MermaidDiagram source={source.trim()} />;
    }
  }

  return <pre {...props}>{children}</pre>;
}
