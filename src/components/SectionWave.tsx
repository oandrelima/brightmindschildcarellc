interface SectionWaveProps {
  fromColor: string
  toColor: string
  variant?: 'cloud' | 'slope' | 'arch'
}

/*
 * Dual-layer seamlessly tiling (2880px = 2 x 1440px) animated wave transitions.
 * Both halves of each path are identical on [0..1440] and [1440..2880] with matching
 * start/end Y coordinates so -50% horizontal translation loops with zero seam!
 */
const TILING_FRONT_PATHS = {
  cloud:
    'M0,48 C240,92 480,8 720,48 C960,88 1200,8 1440,48 C1680,92 1920,8 2160,48 C2400,88 2640,8 2880,48 L2880,104 L0,104 Z',
  slope:
    'M0,52 C360,12 720,92 1080,40 C1260,18 1350,36 1440,52 C1800,12 2160,92 2520,40 C2700,18 2790,36 2880,52 L2880,104 L0,104 Z',
  arch:
    'M0,62 C360,14 1080,14 1440,62 C1800,14 2520,14 2880,62 L2880,104 L0,104 Z',
}

const TILING_BACK_PATHS = {
  cloud:
    'M0,56 C240,14 480,88 720,46 C960,10 1200,86 1440,56 C1680,14 1920,88 2160,46 C2400,10 2640,86 2880,56 L2880,104 L0,104 Z',
  slope:
    'M0,44 C360,88 720,14 1080,60 C1260,80 1350,60 1440,44 C1800,88 2160,14 2520,60 C2700,80 2790,60 2880,44 L2880,104 L0,104 Z',
  arch:
    'M0,46 C360,86 1080,86 1440,46 C1800,86 2520,86 2880,46 L2880,104 L0,104 Z',
}

export function SectionWave({
  fromColor,
  toColor,
  variant = 'cloud',
}: SectionWaveProps) {
  return (
    <div
      className="relative -my-px h-14 w-full overflow-hidden leading-none sm:h-20"
      style={{ backgroundColor: fromColor }}
      aria-hidden="true"
    >
      {/* Back translucent parallax wave */}
      <svg
        viewBox="0 0 2880 104"
        preserveAspectRatio="none"
        className="animate-wave-back absolute inset-y-0 left-0 h-full w-[200%] opacity-35"
      >
        <path d={TILING_BACK_PATHS[variant]} fill={toColor} />
      </svg>

      {/* Foreground crisp solid wave */}
      <svg
        viewBox="0 0 2880 104"
        preserveAspectRatio="none"
        className="animate-wave-front absolute inset-y-0 left-0 h-full w-[200%]"
      >
        <path d={TILING_FRONT_PATHS[variant]} fill={toColor} />
      </svg>
    </div>
  )
}
