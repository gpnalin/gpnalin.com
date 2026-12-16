import { experiences } from "@/data/experience";
import { PrintResume } from "./PrintResume";

export function Experience() {
  return (
    <section id="experience" className="spread" aria-labelledby="experience-title">
      <div>
        <h2 id="experience-title">Experience</h2>
        <PrintResume />
      </div>
      <div className="positions">
        {experiences.map((entry) => (
          <details key={entry.startDate} open={entry.endDate === "Present"}>
            <summary>
              <span className="position">
                <strong>{entry.company}</strong>
                {entry.role}
              </span>
              <span className="period">
                {entry.startDate} – {entry.endDate}
              </span>
              <span className="expand-mark" aria-hidden="true" />
              <span className="print-only">{entry.description.join(". ")}.</span>
            </summary>
            <div className="duties">
              <p>{entry.location}</p>
              <ul>
                {entry.description.map((line) => (
                  <li key={line}>{line}.</li>
                ))}
              </ul>
              <p className="tech-list">{entry.technologies.join(" · ")}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
