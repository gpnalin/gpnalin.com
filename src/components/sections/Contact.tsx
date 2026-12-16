"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icons";
import { SOCIAL_LINKS } from "@/lib/constants";

export function Contact() {
  const [result, setResult] = useState("");
  useEffect(() => {
    if (!result) return;
    const timer = window.setTimeout(() => setResult(""), 3000);
    return () => window.clearTimeout(timer);
  }, [result]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.email);
      setResult("Email copied");
    } catch {
      setResult("Select the address to copy it manually.");
    }
  }

  return (
    <section className="spread contact" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Get in touch</h2>
      <div>
        <div className="email">
          <a href={`mailto:${SOCIAL_LINKS.email}`}>{SOCIAL_LINKS.email}</a>
          <button className="circle" aria-label="Copy email address" type="button" onClick={copy}>
            <Icon name={result === "Email copied" ? "check" : "copy"} size={18} />
          </button>
        </div>
        <p role="status">{result}</p>
        <div className="contact-links">
          <a href={SOCIAL_LINKS.github}>
            GitHub <Icon name="upRight" size={16} />
          </a>
          <a href={SOCIAL_LINKS.linkedin}>
            LinkedIn <Icon name="upRight" size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
