"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Icon } from "@/components/ui/Icons";

const cities = [
  { city: "Dubai", country: "UAE", zone: "GST", landmark: "Burj Khalifa" },
  { city: "Colombo", country: "Sri Lanka", zone: "SLST", landmark: "Lotus Tower" },
];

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
  const next = (index + 1) % cities.length;
  const active = cities[index];
  const citySwitch = `Show ${cities[next].city} skyline and local time`;

  return (
    <figure className="skyline">
      <div className="prints">
        {cities.map(({ city, landmark }, i) => (
          <Image
            key={city}
            width={1536}
            height={1024}
            unoptimized
            src={`/images/${city.toLowerCase()}.webp`}
            alt={`${landmark} above the ${city} waterfront, drawn in black ink against an orange sun.`}
            aria-hidden={i !== index}
            preload={i === 0}
            fetchPriority={i === 0 ? "high" : "low"}
          />
        ))}
      </div>
      <figcaption>
        <button
          type="button"
          className="city-switch"
          onClick={() => setIndex(next)}
          aria-label={`${active.city}, ${active.country}. ${citySwitch}`}
          title={citySwitch}
        >
          <Icon name="pin" size={16} />
          <span aria-live="polite">
            {active.city}, {active.country}
          </span>
          <span className="time">
            <Clock city={active.city} /> {active.zone}
          </span>
          <Icon name="switch" size={16} />
        </button>
      </figcaption>
    </figure>
  );
}
