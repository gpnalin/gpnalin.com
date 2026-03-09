import { skillCategories } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillBadge } from "@/components/ui/SkillBadge";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Skills() {
  return (
    <section className="bg-background-surface py-20">
      <div className="mx-auto max-w-4xl px-6">
        <ScrollReveal>
          <SectionHeading id="skills">Skills</SectionHeading>
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <ScrollReveal key={category.name}>
              <div className="rounded-lg border border-border bg-background p-5">
                <h3 className="mb-3 font-mono text-sm font-medium text-foreground">
                  <span className="mr-2">{category.icon}</span>
                  {category.name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <SkillBadge
                      key={skill.name}
                      name={skill.name}
                      primary={skill.primary}
                    />
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
