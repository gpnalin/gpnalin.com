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
          In 2019, I joined Ounass in Dubai. My work there includes tuning Magento 2 and configuring
          Varnish so shoppers across the Gulf can browse the catalogue without waiting for each page
          to rebuild.
        </p>
        <div className="print-only">
          <h2>Skills</h2>
          Magento 1 &amp; 2, PHP, MySQL, AWS, Varnish, JavaScript, REST APIs, Git, CI/CD and
          technical SEO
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
