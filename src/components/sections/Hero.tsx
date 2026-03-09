import Link from "next/link";
import { Terminal } from "@/components/ui/Terminal";
import { TerminalTyping } from "./TerminalTyping";

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden">
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,229,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative mx-auto w-full max-w-3xl px-6 py-20">
        <Terminal>
          <TerminalTyping />
        </Terminal>

        <div className="mt-8 text-center">
          <p className="text-lg text-foreground-muted">
            Building scalable e-commerce solutions with{" "}
            <span className="text-accent-cyan">Magento</span>,{" "}
            <span className="text-accent-green">PHP</span>, and{" "}
            <span className="text-accent-purple">AWS</span>.
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <a
              href="#experience"
              className="rounded-lg border border-accent-cyan bg-accent-cyan/10 px-6 py-2.5 font-mono text-sm text-accent-cyan transition-colors hover:bg-accent-cyan/20"
            >
              View My Work
            </a>
            <Link
              href="/blog"
              className="rounded-lg border border-border px-6 py-2.5 font-mono text-sm text-foreground-muted transition-colors hover:border-accent-cyan hover:text-accent-cyan"
            >
              Read Blog
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
