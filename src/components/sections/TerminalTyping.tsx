"use client";

import { useState, useEffect } from "react";

interface TerminalLine {
  command: string;
  output: string;
}

const lines: TerminalLine[] = [
  { command: "whoami", output: "Nalin Perera" },
  { command: "role", output: "Magento Developer @ Ounass, Dubai" },
  { command: "experience", output: "13+ years building e-commerce platforms" },
  { command: "skills --top", output: "PHP, Magento 2, AWS, Varnish, JavaScript" },
];

export function TerminalTyping() {
  const [displayedLines, setDisplayedLines] = useState<number>(0);
  const [currentText, setCurrentText] = useState("");
  const [phase, setPhase] = useState<"command" | "output">("command");

  useEffect(() => {
    if (displayedLines >= lines.length) return;

    const line = lines[displayedLines];
    const target = phase === "command" ? line.command : line.output;
    const prefix = phase === "command" ? "$ " : "> ";
    const fullText = prefix + target;

    if (currentText.length < fullText.length) {
      const timer = setTimeout(
        () => setCurrentText(fullText.slice(0, currentText.length + 1)),
        phase === "command" ? 40 : 25
      );
      return () => clearTimeout(timer);
    }

    if (phase === "command") {
      const timer = setTimeout(() => {
        setCurrentText("");
        setPhase("output");
      }, 200);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setCurrentText("");
      setPhase("command");
      setDisplayedLines((prev) => prev + 1);
    }, 400);
    return () => clearTimeout(timer);
  }, [currentText, displayedLines, phase]);

  return (
    <div className="space-y-1">
      {lines.slice(0, displayedLines).map((line, i) => (
        <div key={i}>
          <div className="text-foreground-subtle">
            <span className="text-accent-green">$ </span>
            {line.command}
          </div>
          <div className="text-foreground">
            <span className="text-accent-cyan">&gt; </span>
            {line.output}
          </div>
        </div>
      ))}
      {displayedLines < lines.length && (
        <div>
          <span
            className={
              phase === "command" ? "text-accent-green" : "text-accent-cyan"
            }
          >
            {currentText.slice(0, 2)}
          </span>
          <span className={phase === "command" ? "text-foreground-subtle" : "text-foreground"}>
            {currentText.slice(2)}
          </span>
          <span className="inline-block w-2 animate-terminal-blink bg-foreground">
            &nbsp;
          </span>
        </div>
      )}
      {displayedLines >= lines.length && (
        <div className="text-foreground-subtle">
          <span className="text-accent-green">$ </span>
          <span className="inline-block w-2 animate-terminal-blink bg-foreground">
            &nbsp;
          </span>
        </div>
      )}
    </div>
  );
}
