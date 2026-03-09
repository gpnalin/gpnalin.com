import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function About() {
  return (
    <section className="bg-background-surface py-20">
      <div className="mx-auto max-w-4xl px-6">
        <ScrollReveal>
          <SectionHeading id="about">About Me</SectionHeading>
        </ScrollReveal>

        <ScrollReveal>
          <div className="space-y-4 text-foreground-muted leading-relaxed">
            <p>
              I&apos;m a developer with over 13 years of experience building web
              applications and e-commerce platforms. My journey started in SEO
              and digital marketing, which gave me a deep understanding of web
              performance, search optimization, and user experience — skills
              that continue to inform my development work today.
            </p>
            <p>
              Since transitioning to software engineering, I&apos;ve specialized in{" "}
              <span className="text-accent-cyan">Magento</span> and{" "}
              <span className="text-accent-cyan">PHP</span>-based e-commerce
              solutions. Currently at{" "}
              <span className="text-foreground font-medium">Ounass</span> in
              Dubai, I work on a luxury fashion e-commerce platform serving the
              GCC region, focusing on performance optimization with Varnish
              caching and AWS cloud infrastructure.
            </p>
            <p>
              I hold a{" "}
              <span className="text-foreground font-medium">
                Master of Science in Information Technology
              </span>{" "}
              from Cardiff Metropolitan University, along with certifications
              from the British Computer Society.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
