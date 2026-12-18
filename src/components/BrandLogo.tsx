export function BrandLogo() {
  return (
    <div className="group inline-flex items-center px-2.5 py-1 rounded-lg bg-black border border-emerald-500/30 shadow-[0_0_18px_rgba(16,185,129,0.2)] hover:border-emerald-400/60 transition-colors duration-150 select-none">
      <svg
        width="108"
        height="48"
        viewBox="0 0 216 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="block h-11 sm:h-12 w-auto"
      >
        <defs>
          <radialGradient id="jou-globe-bg" cx="42%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.9" />
            <stop offset="52%" stopColor="#065F46" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#022C22" />
          </radialGradient>
          <linearGradient id="jou-swoosh" x1="72" y1="54" x2="136" y2="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#059669" />
            <stop offset="55%" stopColor="#34D399" />
            <stop offset="100%" stopColor="#A7F3D0" />
          </linearGradient>
          <clipPath id="jou-globe-clip">
            <circle cx="106" cy="34" r="21" />
          </clipPath>
        </defs>

        {/* J */}
        <path
          d="M52 14H61V41C61 50.5 54.5 56 44.5 56C36.5 56 31.5 51.5 30 44.5L38.5 42.5C39.3 46 41.4 47.8 44.5 47.8C49 47.8 52 45 52 40.5V14Z"
          fill="#FFFFFF"
        />

        {/* Left dot */}
        <circle cx="71.5" cy="49.5" r="4.2" fill="#10B981" />

        {/* Central Universe Globe */}
        <circle cx="106" cy="34" r="21" fill="url(#jou-globe-bg)" stroke="#34D399" strokeWidth="1" strokeOpacity="0.65" />

        {/* Spinning Universe Sphere Content (Clipped inside Globe) */}
        <g clipPath="url(#jou-globe-clip)">
          <g className="jou-globe-spin">
            {/* Geodesic latitude & longitude arcs */}
            <ellipse cx="106" cy="34" rx="21" ry="8" stroke="#6EE7B7" strokeWidth="0.9" strokeOpacity="0.55" />
            <ellipse cx="106" cy="34" rx="21" ry="15" stroke="#34D399" strokeWidth="0.75" strokeOpacity="0.4" />
            <ellipse cx="106" cy="34" rx="8.5" ry="21" stroke="#6EE7B7" strokeWidth="0.9" strokeOpacity="0.65" />
            <ellipse cx="106" cy="34" rx="16" ry="21" stroke="#34D399" strokeWidth="0.75" strokeOpacity="0.45" />
            <line x1="85" y1="34" x2="127" y2="34" stroke="#A7F3D0" strokeWidth="0.85" strokeOpacity="0.5" />
            <line x1="106" y1="13" x2="106" y2="55" stroke="#A7F3D0" strokeWidth="0.85" strokeOpacity="0.5" />
            {/* Constellation nodes & facets */}
            <polygon points="94,25 103,20 101,31" fill="#A7F3D0" fillOpacity="0.32" />
            <polygon points="111,36 121,31 116,44" fill="#6EE7B7" fillOpacity="0.28" />
            <circle cx="94" cy="25" r="1.5" fill="#D1FAE5" />
            <circle cx="103" cy="20" r="1.3" fill="#A7F3D0" />
            <circle cx="117" cy="26" r="1.4" fill="#D1FAE5" />
            <circle cx="116" cy="44" r="1.5" fill="#A7F3D0" />
            <circle cx="96" cy="43" r="1.3" fill="#6EE7B7" />
          </g>
        </g>

        {/* Swooping Orbital Arc across the Universe Globe */}
        <path
          d="M78 44.5C73 41 80 31.5 99 24.5C116 18.2 131 16 132.5 18C123 23 111 29.5 97 37.5C86 43.8 81 46.5 78 44.5Z"
          fill="url(#jou-swoosh)"
        />

        {/* Orbital Satellite Node */}
        <circle cx="135" cy="14" r="4" fill="#34D399" />

        {/* Right dot */}
        <circle cx="139.5" cy="49.5" r="4.2" fill="#6EE7B7" />

        {/* U */}
        <path
          d="M151 14H160V38.5C160 44.8 163.5 48.2 169 48.2C174.5 48.2 178 44.8 178 38.5V14H187V39C187 49.8 179.6 56 169 56C158.4 56 151 49.8 151 39V14Z"
          fill="#FFFFFF"
        />

        {/* TECHNOLOGIES */}
        <text
          x="108"
          y="73"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="14.5"
          fontWeight="700"
          letterSpacing="5.2"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          TECHNOLOGIES
        </text>

        {/* INTERNATIONAL LTD. with Emerald Side Bars */}
        <rect x="20" y="84" width="28" height="2.2" rx="1.1" fill="#10B981" />
        <text
          x="108"
          y="88"
          textAnchor="middle"
          fill="#A7F3D0"
          fontSize="9"
          fontWeight="600"
          letterSpacing="2.4"
          fontFamily="DM Sans, sans-serif"
        >
          INTERNATIONAL LTD.
        </text>
        <rect x="168" y="84" width="28" height="2.2" rx="1.1" fill="#34D399" />
      </svg>
    </div>
  );
}
