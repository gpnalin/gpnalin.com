import { socialLinks } from "@/data/social";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Contact() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-4xl px-6">
        <ScrollReveal>
          <SectionHeading id="contact">Contact</SectionHeading>
        </ScrollReveal>

        <ScrollReveal>
          <p className="mb-8 text-foreground-muted">
            Interested in collaborating or have a question? Feel free to reach
            out.
          </p>

          <div className="space-y-3 rounded-lg border border-border bg-background-surface p-6 font-mono">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={
                  link.href.startsWith("mailto:")
                    ? undefined
                    : "noopener noreferrer"
                }
                className="group flex items-center gap-2 text-sm transition-colors"
              >
                <span className="text-accent-green">$</span>
                <span className="text-foreground-muted group-hover:text-accent-cyan">
                  {link.command}
                </span>
              </a>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
