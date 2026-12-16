"use client";

import { useState } from "react";
import styles from "./CacheDemo.module.css";

export function CacheDemo() {
  const [requests, setRequests] = useState(0);
  const hit = requests > 1;

  return (
    <figure className={`not-prose ${styles.demo}`}>
      <figcaption className={styles.caption}>
        <span>Try the cache</span>
        <span className={styles.path}>GET /jacket.html</span>
      </figcaption>

      <div className={styles.diagram} data-hit={hit} aria-hidden="true">
        <div className={styles.route}>
          {requests > 0 && <span className={styles.packet} key={requests} />}
        </div>
        <div className={styles.node}>
          <svg viewBox="0 0 40 40">
            <rect x="3" y="6" width="34" height="28" rx="3" />
            <path d="M3 14h34M8 10h1m3 0h1m3 0h1" />
            <path d="m16 27 5-6m0 0h-5m5 0v5" />
          </svg>
          Browser
        </div>
        <div className={styles.node}>
          <svg viewBox="0 0 40 40">
            <path d="M3 13 20 4l17 9-17 9Z" fill={requests ? "var(--accent)" : "none"} />
            <path d="m3 20 17 9 17-9M3 27l17 9 17-9" />
          </svg>
          Varnish
        </div>
        <div className={styles.node}>
          <svg viewBox="0 0 40 40">
            <rect x="4" y="6" width="32" height="12" rx="2" />
            <rect x="4" y="22" width="32" height="12" rx="2" />
            <path d="M9 12h1m4 0h1m9 0h7M9 28h1m4 0h1m9 0h7" />
          </svg>
          Magento
        </div>
      </div>

      <div className={styles.status} role="status" aria-atomic="true">
        {requests === 0 ? (
          "Request the same product page twice to compare the routes."
        ) : (
          <>
            <span className={styles.result}>
              #{requests} {hit ? "HIT" : "MISS"}
            </span>
            {hit
              ? "Varnish serves its copy without calling Magento."
              : "Magento builds the page. Varnish saves a copy."}
          </>
        )}
      </div>

      <div className={styles.controls}>
        <button type="button" onClick={() => setRequests((n) => n + 1)}>
          {requests ? "Request again" : "Request page"}
        </button>
        <button type="button" aria-disabled={requests === 0} onClick={() => setRequests(0)}>
          Purge cache
        </button>
      </div>
    </figure>
  );
}
