// A phone drawn as one SVG: metallic frame, notch, and the Sorted app screen.
export default function PhoneMockup({ className = "" }) {
  const bars = [34, 52, 26, 70, 44, 58, 38]; // bar heights in the chart

  return (
    <svg
      viewBox="0 0 380 800"
      role="img"
      aria-label="The Sorted app showing a monthly expense report"
      className={className}
      fontFamily="inherit"
    >
      <defs>
        {/* purple at the top fading to blue at the bottom, like the photo */}
        <linearGradient id="ph-frame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C9B8EE" />
          <stop offset=".5" stopColor="#9A86D0" />
          <stop offset="1" stopColor="#86AEE0" />
        </linearGradient>
        {/* the blue glow used on the logo and the highlighted bar */}
        <radialGradient id="ph-blue" cx=".5" cy=".5" r=".75">
          <stop offset=".65" stopColor="#0A55F5" />
          <stop offset="1" stopColor="#5C90FF" />
        </radialGradient>
        <radialGradient id="ph-logo" cx="32" cy="32" r="34" gradientUnits="userSpaceOnUse">
          <stop offset=".65" stopColor="#0A55F5" />
          <stop offset="1" stopColor="#7FAAFF" />
        </radialGradient>
        <clipPath id="ph-screen">
          <rect x="18" y="18" width="344" height="764" rx="44" />
        </clipPath>
      </defs>

      {/* side buttons */}
      <g fill="#8E7BC9">
        <rect x="0" y="150" width="5" height="34" rx="2.5" />
        <rect x="0" y="206" width="5" height="56" rx="2.5" />
        <rect x="0" y="272" width="5" height="56" rx="2.5" />
        <rect x="375" y="230" width="5" height="84" rx="2.5" />
      </g>

      {/* body, black bezel, white screen */}
      <rect x="4" y="4" width="372" height="792" rx="60" fill="url(#ph-frame)" />
      <rect x="9" y="9" width="362" height="782" rx="55" fill="#121418" />
      <rect x="18" y="18" width="344" height="764" rx="44" fill="#fff" />

      {/* everything inside the screen */}
      <g clipPath="url(#ph-screen)">
        {/* status bar */}
        <text x="52" y="42" fontSize="15" fontWeight="600" fill="#05101F">9:41</text>
        <rect x="300" y="29" width="26" height="13" rx="4" fill="none" stroke="#05101F" strokeWidth="1.5" />
        <rect x="303" y="32" width="17" height="7" rx="2" fill="#05101F" />

        {/* header: logo, name, add button */}
        <g transform="translate(34 70) scale(.5)">
          <path fill="url(#ph-logo)" d="M32 2a30 30 0 1 1 0 60H6a4 4 0 0 1-4-4V32A30 30 0 0 1 32 2Z" />
          <g fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round">
            <path strokeWidth="7" d="M23 20v7M41 20v7" />
            <path strokeWidth="6" d="M20 40l8 8 18-13" />
          </g>
        </g>
        <text x="76" y="93" fontSize="20" fontWeight="500" fill="#05101F">Sorted</text>
        <circle cx="322" cy="86" r="19" fill="#05101F" />
        <path d="M322 78v16M314 86h16" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />

        {/* title */}
        <text x="34" y="144" fontSize="12" fontWeight="500" letterSpacing="1.5" fill="#5B636B">NOVEMBER</text>
        <text x="34" y="182" fontSize="29" fontWeight="500" letterSpacing="-1" fill="#05101F">Your month, sorted.</text>

        {/* total spend card with bar chart */}
        <rect x="26" y="208" width="328" height="180" rx="24" fill="#fff" stroke="#E3E5E9" />
        <text x="46" y="240" fontSize="13" fill="#5B636B">Total spend</text>
        <text x="46" y="282" fontSize="40" fontWeight="500" letterSpacing="-1" fill="#05101F">$916.00</text>
        <rect x="262" y="248" width="74" height="26" rx="13" fill="#E3F7EC" />
        <text x="299" y="266" fontSize="13" fontWeight="500" textAnchor="middle" fill="#157A4A">+4.2%</text>
        {bars.map((h, i) => (
          <rect
            key={i}
            x={48 + i * 44}
            y={370 - h}
            width="24"
            height={h}
            rx="12"
            fill={i === 3 ? "url(#ph-blue)" : "#C9D9FF"}
          />
        ))}

        {/* category rows */}
        <rect x="26" y="404" width="328" height="72" rx="20" fill="#fff" stroke="#E3E5E9" />
        <circle cx="62" cy="440" r="18" fill="#E8F0FF" />
        <circle cx="62" cy="440" r="6" fill="#0A55F5" />
        <text x="92" y="436" fontSize="16" fontWeight="500" fill="#05101F">Travel</text>
        <rect x="92" y="449" width="170" height="6" rx="3" fill="#E3E5E9" />
        <rect x="92" y="449" width="153" height="6" rx="3" fill="#0A55F5" />
        <text x="336" y="446" fontSize="17" fontWeight="500" textAnchor="end" fill="#05101F">$420</text>

        <rect x="26" y="488" width="328" height="72" rx="20" fill="#fff" stroke="#E3E5E9" />
        <circle cx="62" cy="524" r="18" fill="#FFE9DD" />
        <circle cx="62" cy="524" r="6" fill="#FF6410" />
        <text x="92" y="520" fontSize="16" fontWeight="500" fill="#05101F">Software</text>
        <rect x="92" y="533" width="170" height="6" rx="3" fill="#E3E5E9" />
        <rect x="92" y="533" width="119" height="6" rx="3" fill="#FF6410" />
        <text x="336" y="530" fontSize="17" fontWeight="500" textAnchor="end" fill="#05101F">$310</text>

        <rect x="26" y="572" width="328" height="72" rx="20" fill="#fff" stroke="#E3E5E9" />
        <circle cx="62" cy="608" r="18" fill="#DDF6EA" />
        <circle cx="62" cy="608" r="6" fill="#2FCF8A" />
        <text x="92" y="604" fontSize="16" fontWeight="500" fill="#05101F">Food</text>
        <rect x="92" y="617" width="170" height="6" rx="3" fill="#E3E5E9" />
        <rect x="92" y="617" width="77" height="6" rx="3" fill="#2FCF8A" />
        <text x="336" y="614" fontSize="17" fontWeight="500" textAnchor="end" fill="#05101F">$186</text>

        {/* receipt scanned banner */}
        <rect x="26" y="660" width="328" height="64" rx="20" fill="url(#ph-blue)" />
        <circle cx="62" cy="692" r="16" fill="#fff" fillOpacity=".22" />
        <path d="M54 692l6 6 11-13" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <text x="90" y="688" fontSize="15" fontWeight="500" fill="#fff">Receipt scanned</text>
        <text x="90" y="708" fontSize="12.5" fill="#DCE8FF">Brew &amp; Bean · Food · $13.30</text>

        {/* home indicator */}
        <rect x="130" y="766" width="120" height="5" rx="2.5" fill="#05101F" />
      </g>

      {/* notch, drawn last so it sits on top of the screen */}
      <path d="M112 18H268V30Q268 50 248 50H132Q112 50 112 30Z" fill="#121418" />
      <rect x="165" y="29" width="50" height="6" rx="3" fill="#2A2D34" />
      <circle cx="236" cy="32" r="4.5" fill="#1D2230" />
    </svg>
  );
}