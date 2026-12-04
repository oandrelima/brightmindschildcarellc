interface LogoProps {
  inverted?: boolean
  compact?: boolean
}

export function Logo({ inverted = false, compact = false }: LogoProps) {
  return (
    <a
      href="#top"
      className="group inline-flex items-center focus:outline-none"
      aria-label="Bright Minds Childcare LLC Home"
    >
      <img
        src={inverted ? '/images/bright-minds-logo-light.png' : '/images/bright-minds-logo.png'}
        alt="Bright Minds Childcare LLC"
        className={`w-auto object-contain transition-all duration-300 group-hover:scale-[1.04] ${
          inverted
            ? 'h-32 sm:h-36'
            : compact
              ? 'h-14 sm:h-16'
              : 'h-20 sm:h-24'
        }`}
      />
    </a>
  )
}
