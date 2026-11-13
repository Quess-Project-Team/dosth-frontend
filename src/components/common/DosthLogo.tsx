import type { SVGProps } from 'react'

type DosthLogoProps = SVGProps<SVGSVGElement>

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
        d="m9.4 14.7 2.2-1.9a2 2 0 0 1 2.6.1l1 .8 1.1-.8a2 2 0 0 1 2.5.1l1.4 1.2-2.7 3a2 2 0 0 1-2.7.1l-.9-.8-1 .8a2 2 0 0 1-2.7-.1l-2.6-2.5Z"
        stroke="white"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
      <path
        d="m13.1 13.8 1.5 1.4 1.7-1.4m-4.2 2.4.6.6m5-4 .7.6"
        stroke="white"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.3"
      />
    </svg>
  )
}
