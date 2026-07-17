/**
 * Clean SVG recreation of the Nagham Al Amatori brand mark:
 * neon pink stylized "N" + divider + stacked wordmark.
 */
export default function NaghamLogo({ className = '', size = 'md' }) {
  const iconSize = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-11 w-11' : 'h-9 w-9'
  const gap = size === 'sm' ? 'gap-2.5' : 'gap-3'
  const nameClass =
    size === 'sm'
      ? 'text-[0.8rem] tracking-[0.06em]'
      : size === 'lg'
        ? 'text-[1.05rem] tracking-[0.08em]'
        : 'text-[0.9rem] tracking-[0.07em]'
  const subClass =
    size === 'sm'
      ? 'text-[0.55rem] tracking-[0.28em]'
      : size === 'lg'
        ? 'text-[0.7rem] tracking-[0.32em]'
        : 'text-[0.62rem] tracking-[0.3em]'
  const dividerH = size === 'sm' ? 'h-7' : size === 'lg' ? 'h-10' : 'h-8'

  return (
    <span className={`inline-flex items-center ${gap} ${className}`} aria-label="Nagham Al Amatori">
      <svg
        className={`shrink-0 ${iconSize}`}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <defs>
          <linearGradient id="nDepth" x1="8" y1="6" x2="40" y2="42" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF2D95" />
            <stop offset="0.45" stopColor="#FF2D95" />
            <stop offset="0.55" stopColor="#C4186E" />
            <stop offset="1" stopColor="#FF2D95" />
          </linearGradient>
          <filter id="nGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="1" stdDeviation="1.2" floodColor="#FF2D95" floodOpacity="0.45" />
          </filter>
        </defs>

        {/* Depth / fold shadow under the diagonal */}
        <path
          d="M14 10 L34 38"
          stroke="#1a1a1a"
          strokeWidth="9"
          strokeLinecap="round"
          opacity="0.55"
        />
        <path
          d="M34 10 V38"
          stroke="#1a1a1a"
          strokeWidth="9"
          strokeLinecap="round"
          opacity="0.35"
        />

        {/* Stylized N */}
        <g filter="url(#nGlow)">
          <path
            d="M14 10 V38"
            stroke="#FF2D95"
            strokeWidth="7.5"
            strokeLinecap="round"
          />
          <path
            d="M14 10 L34 38"
            stroke="url(#nDepth)"
            strokeWidth="7.5"
            strokeLinecap="round"
          />
          <path
            d="M34 10 V38"
            stroke="#FF2D95"
            strokeWidth="7.5"
            strokeLinecap="round"
          />
        </g>

        {/* Subtle overlap highlight on left upright + top of diagonal */}
        <path
          d="M14 10 V26"
          stroke="#FF5AAD"
          strokeWidth="7.5"
          strokeLinecap="round"
          opacity="0.35"
        />
      </svg>

      <span className={`${dividerH} w-px shrink-0 bg-[#888888]/55`} aria-hidden />

      <span className="flex flex-col justify-center leading-none">
        <span className={`font-body font-bold uppercase text-[#888888] ${nameClass}`}>
          NAGHAM
        </span>
        <span className={`mt-1 font-body font-normal lowercase text-[#888888] ${subClass}`}>
          alamatori
        </span>
      </span>
    </span>
  )
}
