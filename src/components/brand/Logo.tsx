import { useId } from 'react'

type LogoProps = {
  className?: string
  size?: number
}

/** Marca da Shizu.inc — monograma "S" em malha geométrica. */
export function Logo({ className, size = 36 }: LogoProps) {
  const rawId = useId()
  const id = rawId.replace(/[^a-zA-Z0-9_-]/g, '')
  const bgId = `shizu-bg-${id}`
  const lineId = `shizu-line-${id}`

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={bgId} x1="4" y1="2" x2="36" y2="39" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2A163F" />
          <stop offset="0.55" stopColor="#160D24" />
          <stop offset="1" stopColor="#0A0710" />
        </linearGradient>
        <linearGradient id={lineId} x1="12" y1="10" x2="29" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E9DDFF" />
          <stop offset="0.5" stopColor="#B197FC" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
      <rect
        x="0.75"
        y="0.75"
        width="38.5"
        height="38.5"
        rx="12"
        fill={`url(#${bgId})`}
        stroke="rgba(196, 181, 253, 0.28)"
        strokeWidth="1"
      />
      <path
        d="M26.4 13.2c-1.25-1.62-3.25-2.5-5.5-2.5-3.65 0-6.35 2.2-6.35 5.3 0 2.9 2.3 4.25 5.85 5 3.5.75 5.7 2 5.7 4.9 0 3-2.7 5.3-6.35 5.3-2.6 0-4.9-.95-6.15-2.75"
        stroke={`url(#${lineId})`}
        strokeWidth="2.35"
        strokeLinecap="round"
      />
      <circle cx="28.8" cy="11.2" r="1.9" fill="#C4B5FD" />
      <circle cx="28.8" cy="11.2" r="3.6" stroke="rgba(196, 181, 253, 0.18)" strokeWidth="1" />
    </svg>
  )
}
