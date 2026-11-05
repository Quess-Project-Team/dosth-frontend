import type { SVGProps } from "react";

type DosthLogoProps = SVGProps<SVGSVGElement>;

export default function DosthLogo(props: DosthLogoProps) {
  return (
    <svg
      aria-label="Dosth"
      fill="none"
      role="img"
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect width="32" height="32" rx="8" fill="#2563EB" />
      <path
        d="M16 24.2 7.8 16.7a5.1 5.1 0 0 1 7.2-7.2l1 1 1-1a5.1 5.1 0 0 1 7.2 7.2L16 24.2Z"
        stroke="white"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
      <path
        d="m12.8 15.9 2.1 2.1 4.5-4.7"
        stroke="white"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}
