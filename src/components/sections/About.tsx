import { Icon } from "@/components/ui/Icons";
import { skillCategories } from "@/data/skills";
import { Skills } from "./Skills";

export function About() {
  return (
    <section id="about" className="spread" aria-labelledby="about-title">
      <h2 id="about-title">About me</h2>
      <div className="about-copy">
        <p>
          I started in SEO in Colombo in 2012. Back then, my job was to help people find a store.
          These days, I work on what happens after they click.
        </p>
        <p>
          I joined the Ounass team at Al Tayer in Dubai in 2019. As a senior backend developer,
          I help keep our luxury storefront fast, secure and easy to run. I work mainly on Adobe
          Commerce (Magento 2), along with our Node.js services and the Cloudflare Worker in
          front of them.
        </p>
        <p>
          I like turning ideas into working products quickly. At the first Ounass AI Hackathon
          in 2025, my team built <strong>StyleGen</strong>. It’s now in production, generating
          studio images of models wearing styled outfits.
        </p>
        <p>
          Which VIP clients should a personal shopper contact first? That’s the question my
          team tackled at the second hackathon in 2026. We built <strong>PSClientelling</strong>,
          an AI agent that ranks clients for outreach and curates lookbooks.
        </p>
      </div>
      <aside className="awards" aria-labelledby="awards-title">
        <h3 id="awards-title">
          <Icon name="trophy" size={23} />
          Awards &amp; recognition
        </h3>
        <ul>
          <li>
            <strong>Rockstar of the Year 2021–22</strong>
            <span>Ounass</span>
          </li>
          <li>
            <strong>Quarterly Rockstar, Q2 2021–22</strong>
            <span>Ounass</span>
          </li>
          <li>
            <strong>1st place &amp; Audience Award</strong>
            <span>StyleGen, Ounass AI Hackathon 2025</span>
            <small className="print-only"> (team project, now in production)</small>
          </li>
          <li>
            <strong>3rd place</strong>
            <span>PSClientelling, Ounass AI Hackathon 2026</span>
            <small className="print-only"> (team project)</small>
          </li>
        </ul>
      </aside>
      <div className="about-details">
        <div className="print-only">
          <h2>Skills</h2>
          {skillCategories.flatMap(({ skills }) => skills).join(", ")}
          <h2>Education</h2>
        </div>
        <p>
          I hold an MSc in Information Technology from Cardiff Metropolitan University and
          certifications from the British Computer Society.
        </p>
        <Skills />
      </div>
    </section>
  );
}
