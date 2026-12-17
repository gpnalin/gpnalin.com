import { Icon } from "@/components/ui/Icons";
import { CURRENT_ROLE, SOCIAL_LINKS } from "@/lib/constants";
import { Skyline } from "./Skyline";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="name">
      <div className="intro">
        <h1 id="name">
          Nalin Perera<span>.</span>
        </h1>
        <p className="role">{CURRENT_ROLE}</p>
        <p className="bio">
          I build the systems behind <a href="https://www.ounass.ae/">Ounass</a> in Dubai
          with Adobe Commerce and Node.js.
        </p>
        <div className="print-only print-links">
          Dubai, UAE
          <a href={`mailto:${SOCIAL_LINKS.email}`}>{SOCIAL_LINKS.email}</a>
          <a href="https://gpnalin.com">gpnalin.com</a>
          <a href={SOCIAL_LINKS.linkedin}>linkedin.com/in/gpnalin</a>
        </div>
        <div className="actions">
          <a className="pill filled" href="#experience">
            View experience <Icon name="down" size={18} />
          </a>
          <a className="circle" href={SOCIAL_LINKS.github} aria-label="GitHub">
            <Icon name="github" size={21} />
          </a>
          <a className="circle" href={SOCIAL_LINKS.linkedin} aria-label="LinkedIn">
            <Icon name="linkedin" />
          </a>
        </div>
      </div>
      <Skyline />
    </section>
  );
}
