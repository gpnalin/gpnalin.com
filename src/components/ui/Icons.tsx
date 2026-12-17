const paths = {
  trophy: (
    <path d="M6 3h12v5c0 4-2.8 7-6 7s-6-3-6-7V3ZM6 5H2v1c0 3 2 5 4.7 5M18 5h4v1c0 3-2 5-4.7 5M12 15v2a4 4 0 0 1-4 4h8a4 4 0 0 1-4-4" />
  ),
  print: (
    <path d="M6 8V3h12v5M6 17H3a1 1 0 0 1-1-1v-6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1h-3M6 14h12v7H6zM18 11h.5" />
  ),
  upRight: <path d="M5 19 19 5M6 5h13v13" />,
  down: <path d="M12 3v18m-7-7 7 7 7-7" />,
  up: <path d="M12 21V3m-7 7 7-7 7 7" />,
  right: <path d="M3 12h18m-7-7 7 7-7 7" />,
  left: <path d="M21 12H3m7-7-7 7 7 7" />,
  switch: <path d="m16 3 4 4-4 4M4 7h16M8 21l-4-4 4-4m12 4H4" />,
  menu: <path d="M3 8h18M3 16h18" />,
  close: <path d="m5 5 14 14M5 19 19 5" />,
  moon: <path d="M20.8 13.05A9.1 9.1 0 0 1 10.95 3.2a9 9 0 1 0 9.85 9.85Z" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 1v2m0 18v2M3 12H1m22 0h-2M4.2 4.2l1.4 1.4m12.8 12.8 1.4 1.4m0-15.6-1.4 1.4M5.6 18.4l-1.4 1.4" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.75" />
    </>
  ),
  copy: (
    <>
      <rect x="8" y="8" width="13" height="13" rx="2" />
      <path d="M15 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1" />
    </>
  ),
  check: <path d="m3.5 12 5.5 5.5L20.5 6" />,
  github: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12 .8a11.4 11.4 0 0 0-3.6 22.22c.57.1.78-.24.78-.54v-2.13c-3.17.69-3.84-1.35-3.84-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.03-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.74 2.67 1.24 3.32.95.1-.74.4-1.24.73-1.53-2.53-.29-5.2-1.27-5.2-5.64 0-1.24.45-2.26 1.18-3.06-.12-.29-.51-1.45.12-3.02 0 0 .96-.3 3.14 1.17a10.9 10.9 0 0 1 5.72 0c2.18-1.47 3.14-1.17 3.14-1.17.63 1.57.24 2.73.12 3.02.74.8 1.18 1.82 1.18 3.06 0 4.38-2.67 5.34-5.22 5.62.42.36.78 1.05.78 2.12v3.15c0 .3.2.65.79.54A11.4 11.4 0 0 0 12 .8Z"
    />
  ),
  linkedin: (
    <path
      fill="currentColor"
      stroke="none"
      fillRule="evenodd"
      d="M3.5 1.5h17c1.1 0 2 .9 2 2v17a2 2 0 0 1-2 2h-17a2 2 0 0 1-2-2v-17c0-1.1.9-2 2-2ZM6.4 8.1a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM4.85 19.3H8V9.4H4.85v9.9Zm5.15 0h3.1v-4.9c0-1.3.24-2.56 1.9-2.56s1.67 1.47 1.67 2.65v4.81h3.1v-5.43c0-2.67-.58-4.72-3.69-4.72a3.25 3.25 0 0 0-3 1.65V9.4H10v9.9Z"
    />
  ),
};

export function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
