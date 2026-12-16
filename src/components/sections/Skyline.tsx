"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Icon } from "@/components/ui/Icons";

const cities = [
  { city: "Dubai", country: "UAE", zone: "GST", landmark: "Burj Khalifa" },
  { city: "Colombo", country: "Sri Lanka", zone: "SLST", landmark: "Lotus Tower" },
];

// Match the stacked mobile view and the desktop grid in globals.css.
const skylineSizes =
  "(max-width: 515px) 94vw, (max-width: 700px) 480px, (max-width: 1100px) 52vw, (max-width: 1520px) 50vw, 760px";

function Clock({ city }: { city: string }) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-GB", {
      timeZone: `Asia/${city}`,
      timeStyle: "medium",
    });
    const tick = () => setTime(clock.format(new Date()));
    const timer = window.setInterval(tick, 1000);
    tick();
    return () => window.clearInterval(timer);
  }, [city]);

  return <span className="digits">{time || "--:--:--"}</span>;
}

export function Skyline() {
  const [index, setIndex] = useState(0);
  const [alternate, setAlternate] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const next = (index + 1) % cities.length;
  const active = cities[index];
  const citySwitch = `Show ${cities[next].city} skyline and local time`;

  function loadAlternate() {
    if (alternate === "idle" || alternate === "error") setAlternate("loading");
  }

  // Leave the first print visible until the second one has decoded.
  const visible = alternate === "ready" ? index : 0;
  const prints = alternate === "idle" || alternate === "error" ? cities.slice(0, 1) : cities;

  return (
    <figure className="skyline">
      <div className="prints">
        {prints.map(({ city, landmark }, i) => (
          <Image
            key={city}
            width={1536}
            height={1024}
            sizes={skylineSizes}
            src={`/images/${city.toLowerCase()}.webp`}
            alt={`${landmark} above the ${city} waterfront, drawn in black ink against an orange sun.`}
            aria-hidden={i !== visible}
            preload={i === 0}
            fetchPriority={i === 0 ? "high" : "auto"}
            loading={i === 0 ? undefined : "eager"}
            onLoad={i === 0 ? undefined : () => setAlternate("ready")}
            onError={
              i === 0
                ? undefined
                : () => {
                    setIndex(0);
                    setAlternate("error");
                  }
            }
          />
        ))}
      </div>
      <figcaption>
        <button
          type="button"
          className="city-switch"
          onPointerEnter={loadAlternate}
          onFocus={loadAlternate}
          onClick={() => {
            loadAlternate();
            setIndex(next);
          }}
          title={citySwitch}
        >
          <Icon name="pin" size={16} />
          <span aria-live="polite">
            {active.city}, {active.country}
          </span>
          <span className="time">
            <Clock city={active.city} /> {active.zone}
          </span>
          <span className="sr-only">{citySwitch}</span>
          <Icon name="switch" size={16} />
        </button>
        {alternate === "error" && (
          <p role="status">Couldn’t load Colombo. Select the city to retry.</p>
        )}
      </figcaption>
    </figure>
  );
}
