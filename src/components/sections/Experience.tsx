import { experiences } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TimelineItem } from "@/components/ui/TimelineItem";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Experience() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-4xl px-6">
        <ScrollReveal>
          <SectionHeading id="experience">Experience</SectionHeading>
        </ScrollReveal>

        <div>
          {experiences.map((entry, i) => (
            <ScrollReveal key={i}>
              <TimelineItem entry={entry} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
