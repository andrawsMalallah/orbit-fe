<template>
  <!-- The edge of a dark planet with the light just behind it. Its center is far below the picture. -->
  <svg
    class="planet-horizon"
    viewBox="0 0 800 600"
    preserveAspectRatio="xMaxYMax slice"
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="planet-air" gradientUnits="userSpaceOnUse" cx="620" cy="960" r="780">
        <stop offset="0.87" class="planet-horizon__air-near" />
        <stop offset="0.9" class="planet-horizon__air-middle" />
        <stop offset="1" class="planet-horizon__air-far" />
      </radialGradient>
      <radialGradient id="planet-ground" gradientUnits="userSpaceOnUse" cx="620" cy="960" r="680">
        <stop offset="0.86" class="planet-horizon__ground-dark" />
        <stop offset="1" class="planet-horizon__ground-lit" />
      </radialGradient>
      <linearGradient id="planet-edge" gradientUnits="userSpaceOnUse" x1="90" x2="800" y1="0" y2="0">
        <stop offset="0" class="planet-horizon__edge-dark" />
        <stop offset="0.35" class="planet-horizon__edge-cyan" />
        <stop offset="0.62" class="planet-horizon__edge-bright" />
        <stop offset="0.82" class="planet-horizon__edge-copper" />
        <stop offset="1" class="planet-horizon__edge-dark" />
      </linearGradient>
      <!-- The light is strongest at one point of the edge and fades to both sides. -->
      <radialGradient id="planet-light" gradientUnits="userSpaceOnUse" cx="520" cy="290" r="480">
        <stop offset="0" stop-color="#fff" />
        <stop offset="1" stop-color="#fff" stop-opacity="0" />
      </radialGradient>
      <mask id="planet-light-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="600">
        <rect width="800" height="600" fill="url(#planet-light)" />
      </mask>
    </defs>

    <rect width="800" height="600" fill="url(#planet-air)" mask="url(#planet-light-mask)" />
    <circle class="planet-horizon__ground" cx="620" cy="960" r="680" />
    <g mask="url(#planet-light-mask)">
      <circle fill="url(#planet-ground)" cx="620" cy="960" r="680" />
      <circle class="planet-horizon__edge" stroke="url(#planet-edge)" cx="620" cy="960" r="680" />
    </g>
  </svg>
</template>
