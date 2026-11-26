/**
 * LoginIllustration.jsx
 * Original metallic architectural diamond illustration for CPMS Login Brand Panel.
 */

export function LoginIllustration({ className = "size-64 sm:size-72", ...props }) {
  return (
    <svg
      viewBox="0 0 300 300"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <defs>
        {/* Subtle background radar/grid concentric rings */}
        <linearGradient id="diamondGrid" x1="0" y1="0" x2="300" y2="300" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" stopOpacity="0.08" />
          <stop offset="1" stopColor="white" stopOpacity="0.01" />
        </linearGradient>

        {/* Facet gradients for metallic 3D luster */}
        <linearGradient id="facetTopLeft" x1="150" y1="50" x2="60" y2="150" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="1" stopColor="#C5C9CD" stopOpacity="0.6" />
        </linearGradient>

        <linearGradient id="facetTopRight" x1="150" y1="50" x2="240" y2="150" gradientUnits="userSpaceOnUse">
          <stop stopColor="#D5D7D8" stopOpacity="0.8" />
          <stop offset="1" stopColor="#9EA2A7" stopOpacity="0.5" />
        </linearGradient>

        <linearGradient id="facetBottomLeft" x1="60" y1="150" x2="150" y2="250" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A4A9AD" stopOpacity="0.7" />
          <stop offset="1" stopColor="#515459" stopOpacity="0.4" />
        </linearGradient>

        <linearGradient id="facetBottomRight" x1="240" y1="150" x2="150" y2="250" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7E8388" stopOpacity="0.6" />
          <stop offset="1" stopColor="#303236" stopOpacity="0.4" />
        </linearGradient>

        {/* Center pyramid ridge highlights */}
        <linearGradient id="ridgeFrontLeft" x1="150" y1="50" x2="150" y2="150" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="1" stopColor="#C5C9CD" stopOpacity="0.3" />
        </linearGradient>

        <linearGradient id="ridgeFrontRight" x1="150" y1="50" x2="150" y2="150" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E5E7E8" stopOpacity="0.6" />
          <stop offset="1" stopColor="#7E8388" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      {/* Background Architectural Grid Lines */}
      <g stroke="currentColor" strokeOpacity="0.1" strokeWidth="1">
        <line x1="30" y1="90" x2="270" y2="90" strokeDasharray="4 4" />
        <line x1="30" y1="150" x2="270" y2="150" strokeDasharray="4 4" />
        <line x1="30" y1="210" x2="270" y2="210" strokeDasharray="4 4" />
        <line x1="90" y1="30" x2="90" y2="270" strokeDasharray="4 4" />
        <line x1="150" y1="30" x2="150" y2="270" strokeDasharray="4 4" />
        <line x1="210" y1="30" x2="210" y2="270" strokeDasharray="4 4" />
      </g>

      {/* Orbiting Axis Diamond Outline */}
      <path
        d="M150 25 L275 150 L150 275 L25 150 Z"
        stroke="currentColor"
        strokeOpacity="0.15"
        strokeWidth="1.2"
        fill="none"
      />

      {/* Outer Glow Perimeter */}
      <polygon
        points="150,50 240,150 150,250 60,150"
        fill="url(#diamondGrid)"
        stroke="currentColor"
        strokeOpacity="0.2"
        strokeWidth="1.5"
      />

      {/* 3D Polyhedral Diamond Facets */}
      {/* Upper Left Quadrant */}
      <polygon points="150,50 60,150 150,150" fill="url(#facetTopLeft)" />
      {/* Upper Right Quadrant */}
      <polygon points="150,50 240,150 150,150" fill="url(#facetTopRight)" />
      {/* Lower Left Quadrant */}
      <polygon points="60,150 150,250 150,150" fill="url(#facetBottomLeft)" />
      {/* Lower Right Quadrant */}
      <polygon points="240,150 150,250 150,150" fill="url(#facetBottomRight)" />

      {/* Interior Inner Core Projection Facet */}
      <polygon points="150,50 120,150 150,250" fill="url(#ridgeFrontLeft)" />
      <polygon points="150,50 180,150 150,250" fill="url(#ridgeFrontRight)" />

      {/* Central Horizon Crease */}
      <line x1="60" y1="150" x2="240" y2="150" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.5" />
      <line x1="150" y1="50" x2="150" y2="250" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1.5" />

      {/* Apex Vertex Highlights */}
      <circle cx="150" cy="50" r="2.5" fill="#FFFFFF" />
      <circle cx="240" cy="150" r="2" fill="#D5D7D8" />
      <circle cx="150" cy="250" r="2" fill="#9EA2A7" />
      <circle cx="60" cy="150" r="2" fill="#D5D7D8" />
      <circle cx="150" cy="150" r="3" fill="#FFFFFF" />
    </svg>
  );
}
