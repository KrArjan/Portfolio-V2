// Inline SVG icon set — no icon library needed.
import type { SVGProps } from "react";

export type IconName =
  | "github"
  | "linkedin"
  | "instagram"
  | "x"
  | "mail"
  | "discord"
  | "reddit"
  | "steam"
  | "spotify"
  | "resume"
  | "arrow"
  | "soundOn"
  | "soundOff"
  | "terminal"
  | "external"
  | "navAbout"
  | "navWork"
  | "navStack"
  | "navLog"
  | "navContact"
  | "chevron"
  | "arrowUp"
  | "pin"
  | "spark";

const P: Record<IconName, React.ReactNode> = {
  github: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
    />
  ),
  linkedin: (
    <path
      fill="currentColor"
      stroke="none"
      d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"
    />
  ),
  instagram: (
    <>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.3" />
      <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  x: (
    <path
      fill="currentColor"
      stroke="none"
      d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z"
    />
  ),
  mail: (
    <>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="m3.5 6.5 8.5 6 8.5-6" />
    </>
  ),
  // line-drawn versions of the brand marks, in the same stroke style as the rest of the set
  discord: (
    <>
      <path d="M7.5 6.2a14 14 0 0 1 9 0l1.3-1.7c1.9.4 3.3 1.1 4.2 1.9 1 2.6 1.6 6 1.4 10.2-1.4 1.4-3 2.2-4.8 2.7l-1.2-1.8c-1.1.4-2.4.6-3.4.6s-2.3-.2-3.4-.6l-1.2 1.8c-1.8-.5-3.4-1.3-4.8-2.7C.4 12.4 1 9 2 6.4c.9-.8 2.3-1.5 4.2-1.9Z" />
      <circle cx="9" cy="12.2" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="15" cy="12.2" r="1.4" fill="currentColor" stroke="none" />
    </>
  ),
  reddit: (
    <>
      <ellipse cx="12" cy="14.5" rx="8.5" ry="6" />
      <circle cx="19.6" cy="9.6" r="1.8" />
      <circle cx="4.4" cy="9.6" r="1.8" />
      <path d="m12 8.5 1.3-5 4.2 1" />
      <circle cx="18.6" cy="4.5" r="1.3" />
      <circle cx="9" cy="13.5" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="13.5" r="1.1" fill="currentColor" stroke="none" />
      <path d="M9 17.2c1.8 1.2 4.2 1.2 6 0" />
    </>
  ),
  steam: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <circle cx="15.5" cy="9" r="2.6" />
      <circle cx="9" cy="15.5" r="1.8" />
      <path d="m2.8 13.8 4.6 1.9M10.6 14.3l3.1-3.4" />
    </>
  ),
  spotify: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M7 9.3c3.5-1 7.3-.7 10.3.9M7.6 12.5c2.9-.8 6-.5 8.5.8M8.2 15.5c2.3-.6 4.6-.4 6.6.6" />
    </>
  ),
  resume: (
    <>
      <path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2.5V8h5.5M8.5 13h7M8.5 17h5" />
    </>
  ),
  arrow: <path d="M7 17 17 7M8 7h9v9" />,
  external: <path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" />,
  soundOn: (
    <>
      <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4Z" />
      <path d="M15.5 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" />
    </>
  ),
  soundOff: (
    <>
      <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4Z" />
      <path d="m16 9.5 5 5M21 9.5l-5 5" />
    </>
  ),
  // ── nav glyphs (drawn on hover via stroke-dash animation) ──
  navAbout: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <circle cx="9" cy="11" r="2.4" />
      <path d="M5.8 17c.6-1.7 1.8-2.6 3.2-2.6s2.6.9 3.2 2.6M14.5 9.5h3.5M14.5 13h3.5" />
    </>
  ),
  navWork: (
    <>
      <path d="M12 3 21 7.5 12 12 3 7.5Z" />
      <path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5" />
    </>
  ),
  navStack: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
      <path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5" />
    </>
  ),
  navLog: <path d="M2.5 12h4l2.5-6.5 4 13 3-9 1.5 2.5h4" />,
  navContact: (
    <>
      <circle cx="12" cy="10" r="1.6" />
      <path d="M8.2 6.2a5.4 5.4 0 0 0 0 7.6M15.8 6.2a5.4 5.4 0 0 1 0 7.6M5.4 3.4a9.4 9.4 0 0 0 0 13.2M18.6 3.4a9.4 9.4 0 0 1 0 13.2M12 11.6 9 21M12 11.6 15 21M10 18h4" />
    </>
  ),
  chevron: <path d="m6 9 6 6 6-6" />,
  arrowUp: <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" />,
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  spark: <path d="M12 2.5v5M12 16.5v5M2.5 12h5M16.5 12h5M5.3 5.3l3.5 3.5M15.2 15.2l3.5 3.5M5.3 18.7l3.5-3.5M15.2 8.8l3.5-3.5" />,
  terminal: (
    <>
      <rect x="2.5" y="4" width="19" height="16" rx="2.5" />
      <path d="m7 9.5 3 2.5-3 2.5M12.5 15H17" />
    </>
  ),
};

export default function Icon({
  name,
  size = 18,
  ...rest
}: { name: IconName; size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...rest}
    >
      {P[name]}
    </svg>
  );
}
