interface LogoProps {
  inverted?: boolean
}

export function Logo({ inverted = false }: LogoProps) {
  return (
    <a
      href="#top"
      className="group inline-flex items-center focus:outline-none"
      aria-label="Bright Minds Childcare Home"
    >
      <img
        src={inverted ? '/images/bright-minds-logo-light.png' : '/images/bright-minds-logo.png'}
        alt="Bright Minds Childcare"
        className={`w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03] ${
          inverted ? 'h-11 sm:h-12' : 'h-9 sm:h-10'
        }`}
      />
    </a>
  )
}
