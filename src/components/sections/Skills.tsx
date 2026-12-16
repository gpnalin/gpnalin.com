import { skillCategories } from "@/data/skills";
import { SOCIAL_LINKS } from "@/lib/constants";
import { Icon } from "@/components/ui/Icons";

export function Skills() {
  return (
    <details className="skills" id="skills">
      <summary>
        Skills and tools <span className="expand-mark" aria-hidden="true" />
      </summary>
      <dl>
        {skillCategories.map(({ name, skills }) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{skills.join(", ")}</dd>
          </div>
        ))}
        <div>
          <dt>Code samples</dt>
          <dd>
            <a className="more" href={`${SOCIAL_LINKS.github}/module-date-time`}>
              Magento 2 date API <Icon name="upRight" size={15} />
            </a>
            <a className="more" href={`${SOCIAL_LINKS.github}/wp-decoupled-framework`}>
              Headless WordPress with Twig <Icon name="upRight" size={15} />
            </a>
          </dd>
        </div>
      </dl>
    </details>
  );
}
