import { Icon } from "@/components/ui/Icons";
import { Skills } from "./Skills";

export function About() {
  return (
    <section id="about" className="spread" aria-labelledby="about-title">
      <h2 id="about-title">About me</h2>
      <div className="about-copy">
        <p>
          I build backend services with Node.js and Express. I use AI agents to write and review code.
        </p>
        <p>
          I started in SEO in Colombo in 2012, helping people find online stores. Since joining
          Ounass in Dubai in 2019, I’ve worked on what happens after the click, keeping our Magento
          storefront fast with Varnish and AWS.
        </p>
      </div>
      <aside className="team-result" aria-label="Team achievements">
        <Icon name="trophy" size={32} />
        <h2 className="print-only">Team achievements</h2>
        <p>
          My team took <strong>first place</strong> at the inaugural Ounass Hackathon and{" "}
          <strong>third place</strong> at the second.
        </p>
      </aside>
      <div className="about-details">
        <div className="print-only">
          <h2>Skills</h2>
          Node.js, Express, JavaScript, AI-assisted coding, agentic development, Magento 1 &amp; 2,
          PHP, MySQL, AWS, Varnish, REST APIs, Git, CI/CD and technical SEO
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
