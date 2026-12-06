import React from 'react';

/**
 * Unified hand-drawn editorial vector SVG illustrations for「左一右二」:
 * - Ink Black (#292421) crisp 2.6-3px line work
 * - Cream White (#FFF4E3) & warm ivory paper fills
 * - Tomato Red (#C82E2E) brand focal accents
 * - Kraft Paper (#C9AB7A) subtle tactile tone
 */

export const CoverCakeEmblem: React.FC<{ className?: string }> = ({ className = 'w-28 h-24' }) => (
  <svg viewBox="0 0 180 144" fill="none" className={className} aria-hidden="true">
    {/* Double decorative horizontal rules */}
    <line x1="12" y1="74" x2="40" y2="74" stroke="#292421" strokeWidth="2" />
    <line x1="18" y1="79" x2="40" y2="79" stroke="#C9AB7A" strokeWidth="1.5" />
    <line x1="140" y1="74" x2="168" y2="74" stroke="#292421" strokeWidth="2" />
    <line x1="140" y1="79" x2="162" y2="79" stroke="#C9AB7A" strokeWidth="1.5" />

    {/* Single restrained star above */}
    <path
      d="M90 8L92.3 14.5L99 14.7L93.7 18.8L95.6 25.2L90 21.4L84.4 25.2L86.3 18.8L81 14.7L87.7 14.5L90 8Z"
      fill="#C82E2E"
    />

    {/* Cake stand plate */}
    <ellipse cx="90" cy="122" rx="52" ry="7" fill="#C9AB7A" fillOpacity="0.45" />
    <path d="M44 118H136" stroke="#292421" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M76 118L72 130H108L104 118" fill="#FFF4E3" stroke="#292421" strokeWidth="2.5" strokeLinejoin="round" />

    {/* 6-inch cake sponge body */}
    <rect
      x="50"
      y="70"
      width="80"
      height="48"
      rx="6"
      fill="#FFFBF4"
      stroke="#292421"
      strokeWidth="2.8"
    />
    {/* Kraft bakery ribbon band */}
    <rect x="50" y="96" width="80" height="10" fill="#C9AB7A" fillOpacity="0.55" />
    <line x1="50" y1="96" x2="130" y2="96" stroke="#292421" strokeWidth="1.6" />
    <line x1="50" y1="106" x2="130" y2="106" stroke="#292421" strokeWidth="1.6" />

    {/* Cream scalloped frosting */}
    <path
      d="M48 74C54 84 62 72 69 80C76 88 83 73 90 81C97 88 104 73 111 80C118 87 126 74 132 76V68C132 63.5 128.5 60 124 60H56C51.5 60 48 63.5 48 68V74Z"
      fill="#FFF4E3"
      stroke="#292421"
      strokeWidth="2.8"
      strokeLinejoin="round"
    />

    {/* Berries */}
    <circle cx="65" cy="58" r="5" fill="#C82E2E" stroke="#292421" strokeWidth="2.2" />
    <circle cx="115" cy="58" r="5" fill="#C82E2E" stroke="#292421" strokeWidth="2.2" />

    {/* "10" Candles */}
    <rect x="76" y="39" width="7" height="21" rx="2" fill="#C82E2E" stroke="#292421" strokeWidth="2.2" />
    <rect x="97" y="39" width="13" height="21" rx="6.5" fill="#FFF4E3" stroke="#292421" strokeWidth="2.4" />
    <rect x="101.5" y="44" width="4" height="11" rx="2" fill="#FFF4E3" stroke="#292421" strokeWidth="1.8" />

    {/* Flames */}
    <path d="M79.5 28C82.5 31.8 82.5 35.8 79.5 37.5C76.5 35.8 76.5 31.8 79.5 28Z" fill="#C82E2E" />
    <path d="M103.5 28C106.5 31.8 106.5 35.8 103.5 37.5C100.5 35.8 100.5 31.8 103.5 28Z" fill="#C82E2E" />
  </svg>
);

/**
 * Stage 1: 1岁 · 凌晨三点摇奶瓶
 * Tilts dynamically with physics angle, counter-tilted sloshing milk surface & rising bubbles.
 */
export const MilkBottleSvg: React.FC<{
  angle: number;
  progress: number; // 0..1
  pulseKey: number;
}> = ({ angle, progress, pulseKey }) => {
  const fillTopY = 128 - progress * 46; // rises from 128 up to 82
  const sloshTilt = -angle * 0.7;

  return (
    <svg viewBox="0 0 220 210" fill="none" className="w-52 h-48 overflow-visible" aria-hidden="true">
      {/* Quiet 3:00 AM window backdrop */}
      <rect
        x="20"
        y="18"
        width="52"
        height="64"
        rx="4"
        fill="#FFFBF4"
        stroke="#C9AB7A"
        strokeWidth="1.8"
      />
      <line x1="46" y1="18" x2="46" y2="82" stroke="#C9AB7A" strokeWidth="1.4" />
      <line x1="20" y1="50" x2="72" y2="50" stroke="#C9AB7A" strokeWidth="1.4" />
      {/* Crescent moon inside window */}
      <path
        d="M36 29C31.8 30.8 30.2 35.7 32.5 39.7C34.8 43.7 39.8 45.2 43.7 43.1C39.6 43.2 36.2 40.1 35.8 36C35.5 33.4 36.3 31 37.6 29H36Z"
        fill="#292421"
      />
      {/* 03:00 tiny clock tag */}
      <text
        x="46"
        y="98"
        textAnchor="middle"
        fontSize="10"
        fontWeight="700"
        fill="#756B63"
        style={{ fontFamily: 'var(--font-mono)' }}
      >
        03:00
      </text>

      {/* Motion arc lines when tilting */}
      {Math.abs(angle) > 4 && (
        <g stroke="#C82E2E" strokeWidth="2.2" strokeLinecap="round" opacity={Math.min(1, Math.abs(angle) / 14)}>
          <path d="M58 106C54 118 54 132 60 144" />
          <path d="M168 104C173 116 173 130 166 142" />
        </g>
      )}

      {/* Ground shadow */}
      <ellipse cx="114" cy="194" rx="44" ry="6" fill="#C9AB7A" fillOpacity="0.4" />

      {/* Interactive rotating bottle group */}
      <g
        style={{
          transform: `rotate(${angle.toFixed(2)}deg)`,
          transformOrigin: '114px 136px',
        }}
      >
        <defs>
          <clipPath id="bottleInteriorClip">
            <rect x="82" y="64" width="64" height="118" rx="18" />
          </clipPath>
        </defs>

        {/* Nipple */}
        <path
          d="M103 35C103 25 108 18 114 18C120 18 125 25 125 35V46H103V35Z"
          fill="#C9AB7A"
          fillOpacity="0.55"
          stroke="#292421"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />

        {/* Bottle collar ring in Tomato Red */}
        <rect
          x="90"
          y="46"
          width="48"
          height="18"
          rx="5"
          fill="#C82E2E"
          stroke="#292421"
          strokeWidth="2.8"
        />
        <line x1="99" y1="51" x2="99" y2="59" stroke="#FFF4E3" strokeWidth="2" strokeLinecap="round" />
        <line x1="109" y1="51" x2="109" y2="59" stroke="#FFF4E3" strokeWidth="2" strokeLinecap="round" />
        <line x1="119" y1="51" x2="119" y2="59" stroke="#FFF4E3" strokeWidth="2" strokeLinecap="round" />
        <line x1="129" y1="51" x2="129" y2="59" stroke="#FFF4E3" strokeWidth="2" strokeLinecap="round" />

        {/* Glass bottle shell */}
        <rect
          x="80"
          y="64"
          width="68"
          height="120"
          rx="20"
          fill="#FFFBF4"
          stroke="#292421"
          strokeWidth="3"
        />

        {/* Sloshing milk liquid + rising bubbles */}
        <g clipPath="url(#bottleInteriorClip)">
          <g
            style={{
              transform: `rotate(${sloshTilt.toFixed(2)}deg)`,
              transformOrigin: `114px ${fillTopY}px`,
            }}
          >
            <path
              d={`M 54 ${fillTopY} Q 84 ${fillTopY - 7} 114 ${fillTopY} T 174 ${fillTopY} L 174 210 L 54 210 Z`}
              fill="#FFF4E3"
            />
            <path
              d={`M 54 ${fillTopY + 2} Q 84 ${fillTopY - 5} 114 ${fillTopY + 2} T 174 ${fillTopY + 2}`}
              stroke="#C9AB7A"
              strokeWidth="2.4"
              fill="none"
            />
            {/* Creamy shade */}
            <rect x="54" y={fillTopY + 12} width="120" height="120" fill="#F6E5C9" fillOpacity="0.6" />
          </g>

          {/* Rising bubbles animated on clicks */}
          <g key={pulseKey}>
            <circle cx="102" cy={Math.max(fillTopY + 14, 102)} r="4" fill="#FFFBF4" stroke="#C9AB7A" strokeWidth="1.4" />
            <circle cx="126" cy={Math.max(fillTopY + 26, 118)} r="3.2" fill="#FFFBF4" stroke="#C9AB7A" strokeWidth="1.4" />
            <circle cx="115" cy={Math.max(fillTopY + 42, 140)} r="5" fill="#FFFBF4" stroke="#C9AB7A" strokeWidth="1.4" />
            {progress > 0.25 && (
              <circle cx="96" cy={Math.max(fillTopY + 34, 132)} r="2.8" fill="#FFFBF4" stroke="#C9AB7A" strokeWidth="1.3" />
            )}
            {progress > 0.55 && (
              <circle cx="131" cy={Math.max(fillTopY + 16, 100)} r="3.6" fill="#FFFBF4" stroke="#C9AB7A" strokeWidth="1.3" />
            )}
          </g>
        </g>

        {/* Outer glass stroke re-drawn cleanly over liquid */}
        <rect
          x="80"
          y="64"
          width="68"
          height="120"
          rx="20"
          fill="none"
          stroke="#292421"
          strokeWidth="3"
        />

        {/* Measurement ticks */}
        <g stroke="#292421" strokeWidth="2" strokeLinecap="round" opacity="0.65">
          <line x1="88" y1="88" x2="100" y2="88" />
          <line x1="88" y1="106" x2="96" y2="106" />
          <line x1="88" y1="124" x2="102" y2="124" />
          <line x1="88" y1="142" x2="96" y2="142" />
          <line x1="88" y1="160" x2="100" y2="160" />
        </g>

        {/* Glass highlight */}
        <path
          d="M137 82V156"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.85"
        />
      </g>
    </svg>
  );
};

/**
 * Stage 2: 3岁 · 幼儿园门口的眼泪
 * Hand-drawn child at the kindergarten gate whose expression smoothly transitions
 * from crying (step 0) to beaming smile & wave (step 5).
 */
export const KindergartenChildSvg: React.FC<{ step: number }> = ({ step }) => {
  const clamped = Math.max(0, Math.min(5, step));

  return (
    <svg viewBox="0 0 240 200" fill="none" className="w-60 h-48" aria-hidden="true">
      {/* Kindergarten gate arch behind */}
      <path
        d="M36 176V64C36 42 54 28 120 28C186 28 204 42 204 64V176"
        stroke="#C9AB7A"
        strokeWidth="2.4"
      />
      <path
        d="M46 176V72C46 54 62 40 120 40C178 40 194 54 194 72V176"
        stroke="#C9AB7A"
        strokeWidth="1.2"
        strokeDasharray="4 4"
      />
      {/* Gate plaque */}
      <rect
        x="84"
        y="20"
        width="72"
        height="22"
        rx="3"
        fill="#FFF4E3"
        stroke="#292421"
        strokeWidth="2.2"
      />
      <text
        x="120"
        y="35"
        textAnchor="middle"
        fontSize="11"
        fontWeight="700"
        fill="#292421"
        letterSpacing="2"
      >
        幼儿园
      </text>

      {/* Ground double line */}
      <line x1="20" y1="176" x2="220" y2="176" stroke="#292421" strokeWidth="2.2" />
      <line x1="36" y1="181" x2="204" y2="181" stroke="#C9AB7A" strokeWidth="1.4" />

      {/* Parent hand reaching gently from left */}
      <g opacity={clamped >= 5 ? 0.55 : 1}>
        <path
          d="M22 132C42 130 58 134 74 142C79 144 82 149 78 153C74 157 66 155 60 153C46 149 35 148 22 148"
          fill="#FFF4E3"
          stroke="#292421"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Child Body (Overall / Smock) */}
      <path
        d="M95 130H145L152 176H88L95 130Z"
        fill="#C82E2E"
        stroke="#292421"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* White Peter Pan collar */}
      <path
        d="M102 130L120 142L138 130"
        fill="#FFF4E3"
        stroke="#292421"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Little kindergarten backpack strap */}
      <line x1="103" y1="133" x2="100" y2="164" stroke="#FFF4E3" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="137" y1="133" x2="140" y2="164" stroke="#FFF4E3" strokeWidth="3.5" strokeLinecap="round" />

      {/* Child Left Arm (holding parent's hand early, relaxed later) */}
      <path
        d={clamped <= 3 ? 'M95 138L74 147' : 'M95 138L80 154'}
        stroke="#292421"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Child Right Arm (waving bravely at step 4-5) */}
      <path
        d={
          clamped >= 4
            ? 'M145 138C158 132 166 122 170 112'
            : 'M145 138L158 154'
        }
        stroke="#292421"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {clamped >= 4 && (
        <circle cx="171" cy="110" r="5" fill="#FFF4E3" stroke="#292421" strokeWidth="2.4" />
      )}

      {/* Child Head */}
      <circle cx="120" cy="96" r="34" fill="#FFFBF4" stroke="#292421" strokeWidth="2.8" />
      {/* Ears */}
      <circle cx="85" cy="98" r="5.5" fill="#FFFBF4" stroke="#292421" strokeWidth="2.4" />
      <circle cx="155" cy="98" r="5.5" fill="#FFFBF4" stroke="#292421" strokeWidth="2.4" />

      {/* Hair Bangs */}
      <path
        d="M86 90C88 67 104 59 120 59C136 59 152 67 154 90C144 80 135 76 128 82C122 75 112 75 106 82C98 76 92 81 86 90Z"
        fill="#292421"
      />
      {/* Cute cowlick */}
      <path d="M120 59C122 52 128 50 132 53" stroke="#292421" strokeWidth="2.4" strokeLinecap="round" />

      {/* Cheeks */}
      <ellipse
        cx="99"
        cy="107"
        rx="5.5"
        ry="3.2"
        fill="#C82E2E"
        opacity={clamped >= 3 ? 0.35 : 0.18}
      />
      <ellipse
        cx="141"
        cy="107"
        rx="5.5"
        ry="3.2"
        fill="#C82E2E"
        opacity={clamped >= 3 ? 0.35 : 0.18}
      />

      {/* Progressive Eyebrows, Eyes, Tears & Mouth */}
      {clamped === 0 && (
        <g>
          {/* Squeezed crying eyes */}
          <path d="M100 94L110 99L100 103" stroke="#292421" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M140 94L130 99L140 103" stroke="#292421" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          {/* Streaming tears */}
          <path d="M101 105C99 112 99 116 101 118C103 116 103 112 101 105Z" fill="#C9AB7A" stroke="#292421" strokeWidth="1.5" />
          <path d="M139 105C137 112 137 116 139 118C141 116 141 112 139 105Z" fill="#C9AB7A" stroke="#292421" strokeWidth="1.5" />
          {/* Open crying mouth */}
          <path d="M111 116C114 109 126 109 129 116C126 121 114 121 111 116Z" fill="#C82E2E" stroke="#292421" strokeWidth="2.2" />
        </g>
      )}

      {clamped === 1 && (
        <g>
          {/* Worried brows */}
          <path d="M98 90L110 86" stroke="#292421" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M142 90L130 86" stroke="#292421" strokeWidth="2.2" strokeLinecap="round" />
          {/* Big teary eyes */}
          <circle cx="106" cy="99" r="4" fill="#292421" />
          <circle cx="134" cy="99" r="4" fill="#292421" />
          <circle cx="104.5" cy="97.5" r="1.4" fill="#FFF4E3" />
          <circle cx="132.5" cy="97.5" r="1.4" fill="#FFF4E3" />
          {/* Single teardrop */}
          <path d="M102 107C100.5 112 100.5 115 102 117C103.5 115 103.5 112 102 107Z" fill="#C9AB7A" stroke="#292421" strokeWidth="1.4" />
          {/* Wobbly frown */}
          <path d="M112 117C116 112 124 112 128 117" stroke="#292421" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      )}

      {clamped === 2 && (
        <g>
          {/* Softening eyes */}
          <circle cx="106" cy="98" r="3.6" fill="#292421" />
          <circle cx="134" cy="98" r="3.6" fill="#292421" />
          <circle cx="105" cy="97" r="1.2" fill="#FFF4E3" />
          <circle cx="133" cy="97" r="1.2" fill="#FFF4E3" />
          {/* Tiny tear */}
          <circle cx="138" cy="106" r="2.2" fill="#C9AB7A" />
          {/* Pursed hopeful mouth */}
          <path d="M114 115Q120 113 126 115" stroke="#292421" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      )}

      {clamped === 3 && (
        <g>
          {/* Calm round eyes */}
          <circle cx="106" cy="98" r="3.5" fill="#292421" />
          <circle cx="134" cy="98" r="3.5" fill="#292421" />
          {/* Small relieved smile */}
          <path d="M113 114Q120 119 127 114" stroke="#292421" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}

      {clamped === 4 && (
        <g>
          {/* Happy smiling eyes */}
          <path d="M100 99C103 94 109 94 112 99" stroke="#292421" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M128 99C131 94 137 94 140 99" stroke="#292421" strokeWidth="2.6" strokeLinecap="round" />
          {/* Warm grin */}
          <path d="M110 112Q120 121 130 112" stroke="#292421" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      )}

      {clamped === 5 && (
        <g>
          {/* Beaming crescent eyes */}
          <path d="M99 99C103 93 109 93 113 99" stroke="#292421" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M127 99C131 93 137 93 141 99" stroke="#292421" strokeWidth="2.8" strokeLinecap="round" />
          {/* Big happy laugh */}
          <path
            d="M109 111H131C130 119 125.5 123 120 123C114.5 123 110 119 109 111Z"
            fill="#C82E2E"
            stroke="#292421"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* Small celebration star beside waving hand */}
          <path
            d="M180 90L181.8 94.8L187 95L183 98.2L184.4 103L180 100.1L175.6 103L177 98.2L173 95L178.2 94.8L180 90Z"
            fill="#C82E2E"
          />
        </g>
      )}
    </svg>
  );
};

/**
 * Stage 3: 6岁 · 乳牙与大书包
 */
export const SchoolbagSceneSvg: React.FC<{
  packed: [boolean, boolean, boolean];
  closed: boolean;
  bounce: boolean;
}> = ({ packed, closed, bounce }) => (
  <svg
    viewBox="0 0 210 176"
    fill="none"
    className={`w-48 h-40 transition-transform duration-200 ${bounce ? 'scale-105' : 'scale-100'}`}
    aria-hidden="true"
  >
    {/* Ground shadow */}
    <ellipse cx="105" cy="164" rx="64" ry="7" fill="#C9AB7A" fillOpacity="0.4" />

    {/* Top carry handle */}
    <path
      d="M84 48V35C84 28 92 24 105 24C118 24 126 28 126 35V48"
      stroke="#292421"
      strokeWidth="3.2"
      strokeLinecap="round"
    />

    {/* Side straps */}
    <path d="M48 64C36 74 34 114 48 142" stroke="#292421" strokeWidth="3" strokeLinecap="round" />
    <path d="M162 64C174 74 176 114 162 142" stroke="#292421" strokeWidth="3" strokeLinecap="round" />

    {/* Bag main cavity */}
    <rect
      x="48"
      y="48"
      width="114"
      height="110"
      rx="16"
      fill="#C9AB7A"
      stroke="#292421"
      strokeWidth="3"
    />

    {/* Open interior pocket showing packed items peeking out before closing */}
    {!closed && (
      <g>
        <rect
          x="58"
          y="54"
          width="94"
          height="32"
          rx="6"
          fill="#292421"
          fillOpacity="0.14"
        />
        {packed[0] && (
          <path
            d="M72 64C72 58 80 58 82 62C84 58 92 58 92 64C92 71 88 77 86 77C84 77 83 72 82 72C81 72 80 77 78 77C76 77 72 71 72 64Z"
            fill="#FFFBF4"
            stroke="#292421"
            strokeWidth="2.2"
          />
        )}
        {packed[1] && (
          <g transform="translate(104, 48) rotate(12)">
            <rect x="0" y="6" width="8" height="28" fill="#C82E2E" stroke="#292421" strokeWidth="2" />
            <polygon points="0,6 8,6 4,0" fill="#FFF4E3" stroke="#292421" strokeWidth="2" strokeLinejoin="round" />
          </g>
        )}
        {packed[2] && (
          <path
            d="M122 60L144 64L134 80L120 72Z"
            fill="#C82E2E"
            stroke="#292421"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        )}
      </g>
    )}

    {/* Front lower cream pocket */}
    <rect
      x="62"
      y="104"
      width="86"
      height="42"
      rx="8"
      fill="#FFF4E3"
      stroke="#292421"
      strokeWidth="2.6"
    />
    {/* Double horizontal stitch accent */}
    <line x1="72" y1="120" x2="138" y2="120" stroke="#C82E2E" strokeWidth="2" />
    <line x1="72" y1="125" x2="138" y2="125" stroke="#C82E2E" strokeWidth="1" />

    {/* Top Flap (Open upward vs Snapped Closed) */}
    {closed ? (
      <g>
        <path
          d="M48 64C48 53 56 46 66 46H144C154 46 162 53 162 64V88C162 96 154 102 144 102H66C56 102 48 96 48 88V64Z"
          fill="#C82E2E"
          stroke="#292421"
          strokeWidth="3"
        />
        {/* Straps + latched buckle */}
        <rect x="74" y="88" width="12" height="24" rx="2" fill="#FFF4E3" stroke="#292421" strokeWidth="2.4" />
        <rect x="124" y="88" width="12" height="24" rx="2" fill="#FFF4E3" stroke="#292421" strokeWidth="2.4" />
        <rect x="97" y="92" width="16" height="16" rx="3" fill="#FFF4E3" stroke="#292421" strokeWidth="2.4" />
        <circle cx="105" cy="100" r="2.8" fill="#292421" />
      </g>
    ) : (
      <g>
        {/* Flap folded slightly back */}
        <path
          d="M52 52C52 42 60 36 70 36H140C150 36 158 42 158 52V58H52V52Z"
          fill="#C82E2E"
          stroke="#292421"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
      </g>
    )}
  </svg>
);

export const KeepsakeSvg: React.FC<{ kind: 'tooth' | 'pencil' | 'scarf'; className?: string }> = ({
  kind,
  className = 'w-10 h-10',
}) => {
  if (kind === 'tooth') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 18C12 10 20 9 24 14C28 9 36 10 36 18C36 27 32 38 29 38C26.5 38 25.5 31 24 31C22.5 31 21.5 38 19 38C16 38 12 27 12 18Z"
          fill="#FFFBF4"
          stroke="#292421"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path d="M18 17C19 15 21 15 22 16" stroke="#C9AB7A" strokeWidth="2" strokeLinecap="round" />
        <path d="M36 9L37.2 12L40 12.2L37.8 14L38.6 16.8L36 15.2L33.4 16.8L34.2 14L32 12.2L34.8 12L36 9Z" fill="#C82E2E" />
      </svg>
    );
  }
  if (kind === 'pencil') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <g transform="rotate(-38 24 24)">
          <rect x="19" y="8" width="10" height="24" fill="#C82E2E" stroke="#292421" strokeWidth="2.5" />
          <line x1="24" y1="8" x2="24" y2="32" stroke="#FFF4E3" strokeWidth="1.4" />
          <rect x="19" y="5" width="10" height="5" rx="1" fill="#C9AB7A" stroke="#292421" strokeWidth="2.2" />
          <polygon points="19,32 29,32 24,42" fill="#FFF4E3" stroke="#292421" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="22.4,38.5 25.6,38.5 24,42" fill="#292421" />
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 14L24 26L40 14L35 10L24 18L13 10L8 14Z"
        fill="#C82E2E"
        stroke="#292421"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <rect x="20" y="21" width="8" height="7" rx="2" fill="#C82E2E" stroke="#292421" strokeWidth="2.4" />
      <path
        d="M21 28L14 40L22 37L24 28Z"
        fill="#C82E2E"
        stroke="#292421"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M27 28L34 40L26 37L24 28Z"
        fill="#C82E2E"
        stroke="#292421"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
 * Stage 4: 8岁 · 作业本与复古血压仪
 */
export const HomeworkMonitorSvg: React.FC<{
  bp: number;
  isCalm: boolean;
}> = ({ bp, isCalm }) => {
  // Needle angle maps 115..178 mmHg to -45deg..+50deg
  const ratio = Math.max(0, Math.min(1, (bp - 115) / (178 - 115)));
  const needleDeg = -48 + ratio * 96;

  return (
    <svg viewBox="0 0 280 124" fill="none" className="w-full max-w-[276px] h-auto" aria-hidden="true">
      {/* Left: Open Math Homework Notebook */}
      <g>
        <rect
          x="8"
          y="12"
          width="136"
          height="100"
          rx="5"
          fill="#FFFBF4"
          stroke="#292421"
          strokeWidth="2.5"
        />
        {/* Notebook spiral binding */}
        <line x1="22" y1="12" x2="22" y2="112" stroke="#C9AB7A" strokeWidth="1.6" />
        {[24, 42, 60, 78, 96].map((cy) => (
          <circle key={cy} cx="15" cy={cy} r="2.2" fill="#292421" />
        ))}
        {/* Ruled lines */}
        <line x1="28" y1="36" x2="134" y2="36" stroke="#C9AB7A" strokeWidth="1" opacity="0.65" />
        <line x1="28" y1="58" x2="134" y2="58" stroke="#C9AB7A" strokeWidth="1" opacity="0.65" />
        <line x1="28" y1="80" x2="134" y2="80" stroke="#C9AB7A" strokeWidth="1" opacity="0.65" />
        <line x1="28" y1="100" x2="134" y2="100" stroke="#C9AB7A" strokeWidth="1" opacity="0.65" />

        {/* Header */}
        <text x="32" y="29" fontSize="10" fontWeight="700" fill="#756B63">
          口算练习 · 20:30
        </text>
        {/* Wrong calculation */}
        <text
          x="29"
          y="53"
          fontSize="14.5"
          fontWeight="700"
          fill="#292421"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          3×7 = 24
        </text>
        {/* Red teacher/parent circle & question mark */}
        <ellipse
          cx="93"
          cy="48"
          rx="14"
          ry="10.5"
          stroke="#C82E2E"
          strokeWidth="2.1"
          strokeDasharray="3 2"
        />
        <text x="113" y="53" fontSize="15" fontWeight="900" fill="#C82E2E">
          ?
        </text>

        {/* Second line erased scribble */}
        <text x="32" y="74" fontSize="11" fill="#756B63">
          讲了第 3 遍，又写错了
        </text>
        {/* Little eraser */}
        <rect
          x="100"
          y="85"
          width="30"
          height="16"
          rx="3"
          fill="#FFF4E3"
          stroke="#292421"
          strokeWidth="2"
        />
        <rect x="100" y="85" width="12" height="16" rx="2" fill="#C82E2E" stroke="#292421" strokeWidth="2" />
      </g>

      {/* Right: Analog + Digital BP Dial Gauge */}
      <g transform="translate(158, 12)">
        <rect
          x="0"
          y="0"
          width="114"
          height="100"
          rx="8"
          fill="#FFF4E3"
          stroke="#292421"
          strokeWidth="2.5"
        />
        {/* Top double accent */}
        <line x1="10" y1="14" x2="104" y2="14" stroke="#292421" strokeWidth="1.5" />
        <text
          x="57"
          y="10"
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="700"
          fill="#756B63"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          BP MONITOR
        </text>

        {/* Gauge arc */}
        <path
          d="M22 68 A 35 35 0 0 1 57 33"
          stroke="#2E6F4E"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M57 33 A 35 35 0 0 1 92 68"
          stroke="#C82E2E"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Rotating needle */}
        <g
          style={{
            transform: `rotate(${needleDeg.toFixed(1)}deg)`,
            transformOrigin: '57px 68px',
            transition: 'transform 80ms linear',
          }}
        >
          <line x1="57" y1="68" x2="57" y2="39" stroke="#292421" strokeWidth="2.6" strokeLinecap="round" />
        </g>
        <circle cx="57" cy="68" r="5" fill={isCalm ? '#2E6F4E' : '#C82E2E'} stroke="#292421" strokeWidth="2" />

        {/* Scale labels */}
        <text x="16" y="88" fontSize="9" fontWeight="700" fill="#2E6F4E" style={{ fontFamily: 'var(--font-mono)' }}>
          115
        </text>
        <text x="82" y="88" fontSize="9" fontWeight="700" fill="#C82E2E" style={{ fontFamily: 'var(--font-mono)' }}>
          180
        </text>
      </g>
    </svg>
  );
};

/**
 * Stage 5: 10岁 · 6寸主蛋糕 + 环绕的50个杯子蛋糕微光
 */
const CUPCAKE_RING_POINTS = Array.from({ length: 50 }, (_, idx) => {
  const angle = (idx / 50) * Math.PI * 2 - Math.PI / 2;
  // Two concentric warm ellipses around the main cake, leaving bottom caption completely clear
  const ring = idx % 2 === 0 ? 1 : 0;
  const rx = ring === 0 ? 114 : 132;
  const ry = ring === 0 ? 40 : 50;
  const x = 150 + Math.cos(angle) * rx;
  const y = 104 + Math.sin(angle) * ry;
  return { x, y, delay: (idx % 10) * 0.22, ring };
});

export const BirthdayCakeSceneSvg: React.FC<{
  lit1: boolean;
  lit0: boolean;
}> = ({ lit1, lit0 }) => {
  const bothLit = lit1 && lit0;

  return (
    <svg viewBox="0 0 300 198" fill="none" className="w-full max-w-[300px] h-auto" aria-hidden="true">
      <defs>
        <radialGradient id="cakeWarmHalo" cx="50%" cy="38%" r="54%">
          <stop offset="0%" stopColor="#F8C86A" stopOpacity={bothLit ? '0.52' : lit1 || lit0 ? '0.26' : '0'} />
          <stop offset="65%" stopColor="#C82E2E" stopOpacity={bothLit ? '0.12' : '0'} />
          <stop offset="100%" stopColor="#FFF4E3" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Warm candlelight atmosphere halo */}
      <circle cx="150" cy="86" r="126" fill="url(#cakeWarmHalo)" />

      {/* 50 Cupcake micro-lights encircling the 6-inch cake */}
      <g>
        {CUPCAKE_RING_POINTS.map((pt, i) => (
          <g key={i}>
            <circle
              cx={pt.x}
              cy={pt.y}
              r={bothLit ? 3.2 : 2.3}
              fill={bothLit ? (i % 3 === 0 ? '#C82E2E' : '#E2A93B') : '#C9AB7A'}
              opacity={bothLit ? 0.92 : 0.45}
              className={bothLit ? 'animate-twinkle' : undefined}
              style={bothLit ? { animationDelay: `${pt.delay}s`, transformOrigin: `${pt.x}px ${pt.y}px` } : undefined}
            />
            {bothLit && i % 5 === 0 && (
              <circle cx={pt.x} cy={pt.y} r="6.5" fill="#F8C86A" opacity="0.24" />
            )}
          </g>
        ))}
      </g>

      {/* Cake plate & pedestal */}
      <ellipse cx="150" cy="144" rx="84" ry="11" fill="#C9AB7A" fillOpacity="0.4" />
      <ellipse cx="150" cy="140" rx="76" ry="9.5" fill="#FFFBF4" stroke="#292421" strokeWidth="2.6" />

      {/* 6-inch main celebration cake body */}
      <rect
        x="86"
        y="62"
        width="128"
        height="76"
        rx="10"
        fill="#FFFBF4"
        stroke="#292421"
        strokeWidth="3"
      />

      {/* Kraft bakery belly band with double lines */}
      <rect x="86" y="100" width="128" height="22" fill="#C9AB7A" fillOpacity="0.42" />
      <line x1="86" y1="100" x2="214" y2="100" stroke="#292421" strokeWidth="1.8" />
      <line x1="86" y1="104" x2="214" y2="104" stroke="#292421" strokeWidth="1" />
      <line x1="86" y1="122" x2="214" y2="122" stroke="#292421" strokeWidth="1.8" />

      {/* Text etched cleanly on cake band */}
      <text
        x="150"
        y="116"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="700"
        fill="#292421"
        letterSpacing="1"
      >
        十岁成长礼 · 蓝田校区
      </text>

      {/* Whipped cream scalloped crown */}
      <path
        d="M84 72C94 84 104 66 115 78C126 90 138 66 150 78C162 90 174 66 185 78C196 88 206 70 216 73V60C216 52 209 46 200 46H100C91 46 84 52 84 60V72Z"
        fill="#FFF4E3"
        stroke="#292421"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Fresh tomato-red berries & cream piping */}
      <circle cx="104" cy="44" r="7" fill="#C82E2E" stroke="#292421" strokeWidth="2.4" />
      <circle cx="150" cy="42" r="6.5" fill="#C9AB7A" stroke="#292421" strokeWidth="2.4" />
      <circle cx="196" cy="44" r="7" fill="#C82E2E" stroke="#292421" strokeWidth="2.4" />

      {/* Clean caption below cupcake halo with generous margin */}
      <text
        x="150"
        y="186"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="700"
        fill="#756B63"
        style={{ fontFamily: 'var(--font-mono)' }}
      >
        1 × 6寸主蛋糕  ·  50 × 班级杯子蛋糕
      </text>
    </svg>
  );
};

export const CandleFlameSvg: React.FC<{ lit: boolean }> = ({ lit }) => (
  <svg viewBox="0 0 32 42" fill="none" className="w-7 h-9" aria-hidden="true">
    {/* Wick */}
    <line x1="16" y1="30" x2="16" y2="40" stroke="#292421" strokeWidth="2.4" strokeLinecap="round" />
    {lit && (
      <g className="animate-flame">
        {/* Outer soft warm halo */}
        <circle cx="16" cy="20" r="14" fill="#F8C86A" opacity="0.34" />
        {/* Outer tomato-orange flame */}
        <path
          d="M16 4C22.5 13 24 22 16 31C8 22 9.5 13 16 4Z"
          fill="#C82E2E"
        />
        {/* Inner golden core */}
        <path
          d="M16 11C20 17 20.5 23 16 29C11.5 23 12 17 16 11Z"
          fill="#F5BA42"
        />
        {/* Bright cream center */}
        <ellipse cx="16" cy="23.5" rx="2.6" ry="4.5" fill="#FFF4E3" />
      </g>
    )}
  </svg>
);

export const SpeakerIconSvg: React.FC<{ on: boolean }> = ({ on }) => (
  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden="true">
    <path
      d="M4 9.5H8L13 5.5V18.5L8 14.5H4V9.5Z"
      fill={on ? '#292421' : 'none'}
      stroke="#292421"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {on ? (
      <>
        <path d="M16.5 8.8C17.8 10 17.8 14 16.5 15.2" stroke="#C82E2E" strokeWidth="2" strokeLinecap="round" />
        <path d="M19 6.5C21.2 9 21.2 15 19 17.5" stroke="#292421" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ) : (
      <path d="M16 9L21 15M21 9L16 15" stroke="#756B63" strokeWidth="2" strokeLinecap="round" />
    )}
  </svg>
);
