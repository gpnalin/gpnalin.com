"use client";

import { useEffect, useRef, useState, type ComponentProps } from "react";
import { Icon } from "@/components/ui/Icons";

export function CodeBlock({ children, ...props }: ComponentProps<"pre">) {
  const block = useRef<HTMLPreElement>(null);
  const [result, setResult] = useState("");
  useEffect(() => {
    if (!result) return;
    const timer = window.setTimeout(() => setResult(""), 2500);
    return () => window.clearTimeout(timer);
  }, [result]);

  async function copy() {
    if (!block.current) return;
    try {
      await navigator.clipboard.writeText(block.current.textContent ?? "");
      setResult("Copied");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(block.current);
      window.getSelection()?.removeAllRanges();
      window.getSelection()?.addRange(range);
      setResult("Selected for copying");
    }
  }

  return (
    <div className="code-block">
      <div className="code-tools">
        <button type="button" onClick={copy} aria-label="Copy code">
          <span role="status">{result || "Copy"}</span>
          <Icon name={result === "Copied" ? "check" : "copy"} size={15} />
        </button>
      </div>
      <pre {...props} ref={block} tabIndex={0}>
        {children}
      </pre>
    </div>
  );
}
