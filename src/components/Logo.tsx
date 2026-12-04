interface LogoProps {
  inverted?: boolean
}

export function Logo({ inverted = false }: LogoProps) {
  return (
    <a
      href="#top"
      className="group inline-flex items-center gap-2.5 focus:outline-none sm:gap-3"
      aria-label="Bright Minds Childcare LLC Home"
    >
      <img
        src="/images/bright-minds-logo.png"
        alt="Bright Minds Childcare LLC"
        className={`shrink-0 rounded-full object-contain transition-transform duration-200 group-hover:scale-[1.04] ${
          inverted
            ? 'h-16 w-16 shadow-lg shadow-black/25 sm:h-18 sm:w-18'
            : 'h-11 w-11 shadow-sm shadow-[#101B42]/10'
        }`}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display tracking-tight ${
            inverted ? 'text-xl text-white sm:text-2xl' : 'text-lg text-[#101B42] sm:text-xl'
          }`}
        >
          Bright Minds
        </span>
        <span
          className={`font-heading mt-0.5 text-[10px] font-extrabold uppercase tracking-[0.18em] ${
            inverted ? 'text-[#FFD026]' : 'text-[#3355D6]'
          }`}
        >
          Childcare LLC
        </span>
      </span>
    </a>
  )
}
