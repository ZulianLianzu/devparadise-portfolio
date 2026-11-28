import type { ComponentType, SVGProps } from 'react'

export type IconProps = SVGProps<SVGSVGElement> & { size?: number }
export type AppIcon = ComponentType<IconProps>

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  xmlns: 'http://www.w3.org/2000/svg',
})

/* Marca propia */
export function IconSparkMark({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M12 2.5 9.6 9.6 2.5 12l7.1 2.4L12 21.5l2.4-7.1L21.5 12l-7.1-2.4Z" />
      <path d="M12 8.5v7M8.5 12h7" opacity=".45" />
    </svg>
  )
}

/* Servicios y proyectos */
export function IconPhone({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <rect x="6.5" y="2.5" width="11" height="19" rx="3" />
      <path d="m10 8.4 3 2.6-3 2.6" />
      <path d="m14 7.4-3 2.6 3 2.6" />
      <path d="M10.5 18.8h3" />
    </svg>
  )
}

export function IconDesktop({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <rect x="3" y="4" width="18" height="13" rx="2.2" />
      <path d="M8.5 20h7M12 17v3" />
      <rect x="6" y="7" width="5.5" height="4.2" rx="1" />
      <path d="M13.5 7H18M13.5 9.8H18M13.5 12.6H18" />
    </svg>
  )
}

export function IconBotChat({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.2 3.2V16H6.5A2.5 2.5 0 0 1 4 13.5v-7A2.5 2.5 0 0 1 6.5 4Z" />
      <circle cx="12" cy="10" r="2" />
      <path d="M12 6.4v1.1M12 12.5v1.1M8.4 10h1.1M14.5 10h1.1" />
    </svg>
  )
}

export function IconFlow({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <circle cx="6" cy="6" r="2.4" />
      <circle cx="18" cy="6" r="2.4" />
      <circle cx="12" cy="18" r="2.4" />
      <path d="M8.2 7.4 10.3 15.9M15.8 7.4 13.7 15.9M8.4 6h7.2" />
    </svg>
  )
}

export function IconBag({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M5 8h14l-1.1 12H6.1L5 8Z" />
      <path d="M9 8V6.2a3 3 0 0 1 6 0V8" />
      <path d="m12 11.2.8 1.7 1.9.3-1.4 1.3.4 1.9-1.7-.9-1.7.9.4-1.9-1.4-1.3 1.9-.3Z" />
    </svg>
  )
}

export function IconBoxCheck({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="M3 8v8l9 5 9-5V8" />
      <path d="m9 12.8 2.1 2.1 4-4.2" />
    </svg>
  )
}

export function IconChartArrow({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M4 20v-8M9.3 20V6M14.6 20v-6M20 20V9" />
      <path d="m16.6 5.2 3.6-1.8-.9 3.7" />
    </svg>
  )
}

export function IconClockRing({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5.2l3.4 2" />
    </svg>
  )
}

export function IconGlobeGrid({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.8 2.8 2.8 15.2 0 18M12 3c-2.8 2.8-2.8 15.2 0 18" />
    </svg>
  )
}

export function IconLayers({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
    </svg>
  )
}

export function IconCodeBrackets({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="m8 7-4 5 4 5M16 7l4 5-4 5M13.5 5l-3 14" />
    </svg>
  )
}

/* Interfaz */
export function IconContrast({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function IconMenu({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M4 7h16M4 12h11M4 17h16" />
    </svg>
  )
}

export function IconClose({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="m5.5 5.5 13 13M18.5 5.5l-13 13" />
    </svg>
  )
}

export function IconChat({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5c-1.2 0-2.4-.3-3.4-.8L4 20l1.8-4.8A7.5 7.5 0 1 1 20 11.5Z" />
      <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" strokeWidth="2.6" />
    </svg>
  )
}

export function IconArrowRight({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M4 12h15M13.5 6.5 20 12l-6.5 5.5" />
    </svg>
  )
}

export function IconArrowUpRight({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  )
}

export function IconArrowUp({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M12 19V5M6.5 10.5 12 5l5.5 5.5" />
    </svg>
  )
}

export function IconExternal({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M13 5h6v6M19 5l-8 8" />
      <path d="M18 14v4.5A1.5 1.5 0 0 1 16.5 20h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10" />
    </svg>
  )
}

export function IconCheck({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  )
}

export function IconCheckCircle({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.3 2.7 2.7L16 9.7" />
    </svg>
  )
}

export function IconShield({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M12 3 5 6v5.5c0 4.2 2.8 7.6 7 9.5 4.2-1.9 7-5.3 7-9.5V6l-7-3Z" />
      <path d="m9.2 12 2 2 3.8-4" />
    </svg>
  )
}

export function IconBadge({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <circle cx="12" cy="9.5" r="5.5" />
      <path d="m8.4 14.2-1.4 6.3 5-2.8 5 2.8-1.4-6.3" />
      <path d="m9.7 9.5 1.6 1.6 3-3.2" />
    </svg>
  )
}

export function IconHandshake({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="m3 10 4-4 3.5 3.5M21 10l-4-4-3.5 3.5" />
      <path d="m7 9 3 3a2 2 0 0 0 2.8 0l1-1M3 10v5l4 4 4-3 3 2 4-4V10" />
    </svg>
  )
}

export function IconMail({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}

export function IconPin({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M12 21s6.5-6.2 6.5-11a6.5 6.5 0 1 0-13 0c0 4.8 6.5 11 6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </svg>
  )
}

export function IconSend({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M21 4 3.5 11.2l7 2.3 2.3 7L21 4Z" />
      <path d="M10.5 13.5 21 4" />
    </svg>
  )
}

export function IconQuote({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M10 6H6.5A2.5 2.5 0 0 0 4 8.5V12h5V7.5" />
      <path d="M20 6h-3.5A2.5 2.5 0 0 0 14 8.5V12h5V7.5" />
      <path d="M4 12c0 3.3 1.8 5.5 5 6M14 12c0 3.3 1.8 5.5 5 6" />
    </svg>
  )
}

export function IconStar({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path
        d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8L12 3.5Z"
        fill="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  )
}

export function IconGrid({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
    </svg>
  )
}

export function IconList({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M9 6h11M9 12h11M9 18h11" />
      <path d="M4 6h.01M4 12h.01M4 18h.01" strokeWidth="2.6" />
    </svg>
  )
}
