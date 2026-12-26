/**
 * Illustrated storybook cartoon panorama of Jordan for `/about` (Server Component, 0 KB JS).
 * - Left: Petra's rose-red cliffs & Al-Khazneh Treasury (with flickering candles in Dark Mode — "Petra by Night")
 * - Sky: Floating Wadi Rum hot-air balloon, drifting clouds & gliding birds (day) / twinkling stars (night)
 * - Right: Green olive hills, Ajloun Castle with fluttering pennant (lit windows at night) & Jerash columns
 */

const FLOCK_BIRDS = [
  {
    id: "lead",
    y0: 122,
    y1: 102,
    y2: 96,
    y3: 92,
    y4: 84,
    dur: "28s",
    delay: "-6.5s",
    scale: 1.05,
    opacity: 0.72,
    flapDur: "3.6s",
    flapDelay: "0s",
  },
  {
    id: "wing-a",
    y0: 144,
    y1: 126,
    y2: 118,
    y3: 114,
    y4: 108,
    dur: "30.5s",
    delay: "-9.4s",
    scale: 0.86,
    opacity: 0.58,
    flapDur: "3.3s",
    flapDelay: "-1.2s",
  },
  {
    id: "wing-b",
    y0: 96,
    y1: 80,
    y2: 74,
    y3: 70,
    y4: 66,
    dur: "32.5s",
    delay: "-12.6s",
    scale: 0.74,
    opacity: 0.48,
    flapDur: "3.9s",
    flapDelay: "-2.1s",
  },
  {
    id: "distant",
    y0: 76,
    y1: 64,
    y2: 60,
    y3: 56,
    y4: 54,
    dur: "37s",
    delay: "-22s",
    scale: 0.58,
    opacity: 0.36,
    flapDur: "3.1s",
    flapDelay: "-0.7s",
  },
] as const;

/**
 * Minimalist single-stroke soaring bird with 5-phase realistic wing physics:
 * High Upstroke -> Mid Push -> Deep Downstroke -> Trailing-Tip Recovery -> Calm Glide.
 * All paths share the exact `M C C` signature for silky Bezier interpolation.
 */
const BIRD_GLIDE =
  "M -12.5 -2.4 C -8.4 -5.4, -3.4 -3.8, 0 -0.2 C 3.4 -3.8, 8.4 -5.4, 12.5 -2.4";
const BIRD_UP =
  "M -10.5 -8.0 C -7.0 -10.4, -2.8 -7.8, 0 -1.2 C 2.8 -7.8, 7.0 -10.4, 10.5 -8.0";
const BIRD_MID =
  "M -13.2 -1.2 C -8.8 -3.8, -3.6 -2.8, 0 0.2 C 3.6 -2.8, 8.8 -3.8, 13.2 -1.2";
const BIRD_DOWN =
  "M -9.8 6.6 C -7.2 3.2, -3.4 0.4, 0 -1.2 C 3.4 0.4, 7.2 3.2, 9.8 6.6";
const BIRD_RECOVER =
  "M -11.2 1.4 C -7.2 -3.6, -3.0 -5.6, 0 -2.0 C 3.0 -5.6, 7.2 -3.6, 11.2 1.4";

const BIRD_WING_VALUES = [
  BIRD_GLIDE,
  BIRD_UP,
  BIRD_MID,
  BIRD_DOWN,
  BIRD_RECOVER,
  BIRD_UP,
  BIRD_MID,
  BIRD_DOWN,
  BIRD_RECOVER,
  BIRD_UP,
  BIRD_MID,
  BIRD_DOWN,
  BIRD_RECOVER,
  BIRD_GLIDE,
  BIRD_GLIDE,
].join(";");

const WING_KEY_TIMES =
  "0;0.06;0.11;0.16;0.21;0.27;0.32;0.37;0.42;0.48;0.53;0.58;0.64;0.74;1";
const WING_KEY_SPLINES = Array(14).fill("0.42 0 0.58 1").join(";");

const NIGHT_STARS = [
  { x: 110, y: 54, r: 1.5, dur: "3.8s", delay: "0s" },
  { x: 245, y: 38, r: 1.9, dur: "4.6s", delay: "0.7s" },
  { x: 420, y: 66, r: 1.4, dur: "3.4s", delay: "1.2s" },
  { x: 560, y: 34, r: 1.7, dur: "5.1s", delay: "0.4s" },
  { x: 745, y: 42, r: 1.5, dur: "4.0s", delay: "1.8s" },
  { x: 890, y: 62, r: 1.9, dur: "4.8s", delay: "0.9s" },
  { x: 1035, y: 36, r: 1.4, dur: "3.6s", delay: "1.5s" },
  { x: 1210, y: 52, r: 1.8, dur: "4.4s", delay: "0.2s" },
  { x: 1350, y: 74, r: 1.5, dur: "5.0s", delay: "1.1s" },
] as const;

export function AboutHeroArt() {
  return (
    <div
      aria-hidden="true"
      className="about-hero-bg pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <svg
        viewBox="0 0 1440 460"
        preserveAspectRatio="xMidYMax slice"
        className="h-full w-full select-none"
      >
        <defs>
          {/* Warm sun / moonlight sky halo */}
          <radialGradient id="about-sky-glow" cx="50%" cy="18%" r="52%">
            <stop offset="0%" stopColor="#ffe5b4" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ffe5b4" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="about-night-glow" cx="50%" cy="18%" r="50%">
            <stop offset="0%" stopColor="#e87a54" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#e87a54" stopOpacity="0" />
          </radialGradient>

          {/* Petra canyon sandstone gradients (Day & Night) */}
          <linearGradient id="petra-cliff-day" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#e5a47b" />
            <stop offset="55%" stopColor="#ce7a52" />
            <stop offset="100%" stopColor="#a85636" />
          </linearGradient>
          <linearGradient id="petra-cliff-night" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#4c3540" />
            <stop offset="55%" stopColor="#352635" />
            <stop offset="100%" stopColor="#241c2c" />
          </linearGradient>
          <linearGradient id="petra-facade-day" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f3c5a2" />
            <stop offset="100%" stopColor="#d98b63" />
          </linearGradient>
          <linearGradient id="petra-facade-night" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6c4d4e" />
            <stop offset="100%" stopColor="#45323d" />
          </linearGradient>

          {/* Ajloun olive hills gradients (Day & Night) */}
          <linearGradient id="ajloun-hill-day" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8ba97e" />
            <stop offset="100%" stopColor="#5c7b52" />
          </linearGradient>
          <linearGradient id="ajloun-hill-night" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2c4442" />
            <stop offset="100%" stopColor="#1b2c32" />
          </linearGradient>

          {/* Candle & burner warm glow */}
          <radialGradient id="petra-candle-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffe58f" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>

          {/* Seamless bottom dissolve into page --background */}
          <linearGradient id="about-bottom-dissolve" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopOpacity="0"
              style={{ stopColor: "var(--background)" }}
            />
            <stop
              offset="65%"
              stopOpacity="0.6"
              style={{ stopColor: "var(--background)" }}
            />
            <stop
              offset="100%"
              stopOpacity="1"
              style={{ stopColor: "var(--background)" }}
            />
          </linearGradient>
        </defs>

        {/* ---- 1. Sky Atmosphere: Day Sun/Clouds/Birds vs Night Stars ---- */}
        <g className="dark:hidden">
          <rect width="1440" height="460" fill="url(#about-sky-glow)" />

          {/* Fluffy cartoon cloud left */}
          <g
            className="cartoon-cloud"
            style={{ "--cloud-dur": "9s", "--cloud-delay": "0s" } as React.CSSProperties}
            opacity="0.82"
          >
            <path
              d="M170 86 H276 C288 86 296 78 296 68 C296 58 287 50 276 50 C273 36 260 28 245 30 C235 18 214 18 204 32 C191 30 180 39 179 52 C166 54 158 63 158 72 C158 80 163 86 170 86 Z"
              fill="#ffffff"
            />
          </g>

          {/* Fluffy cartoon cloud right */}
          <g
            className="cartoon-cloud"
            style={
              { "--cloud-dur": "10.5s", "--cloud-delay": "-3.5s" } as React.CSSProperties
            }
            opacity="0.78"
          >
            <path
              d="M1115 98 H1238 C1251 98 1260 89 1260 78 C1260 67 1250 58 1238 58 C1234 42 1219 33 1202 36 C1190 22 1166 23 1155 39 C1141 37 1128 47 1127 61 C1113 63 1104 73 1104 83 C1104 92 1109 98 1115 98 Z"
              fill="#ffffff"
            />
          </g>

          {/* Realistic soaring & flapping flock on independent undulating air currents (pure CSS motion) */}
          <g className="cartoon-bird-motion">
            {FLOCK_BIRDS.map((bird) => (
              <g key={bird.id} opacity={bird.opacity}>
                <g
                  className="cartoon-bird-flight"
                  style={
                    {
                      "--bf-dur": bird.dur,
                      "--bf-delay": bird.delay,
                      "--by0": `${bird.y0}px`,
                      "--by1": `${bird.y1}px`,
                      "--by2": `${bird.y2}px`,
                      "--by3": `${bird.y3}px`,
                      "--by4": `${bird.y4}px`,
                    } as React.CSSProperties
                  }
                >
                  <g transform={`scale(${bird.scale})`}>
                    <FlappingBird
                      flapDur={bird.flapDur}
                      flapDelay={bird.flapDelay}
                    />
                  </g>
                </g>
              </g>
            ))}
          </g>

          {/* Calm stationary fallback for prefers-reduced-motion */}
          <g className="cartoon-bird-static">
            <g transform="translate(460, 102) scale(1.15)" opacity="0.72">
              <FlappingBird flapDur="3.6s" flapDelay="0s" animated={false} />
            </g>
            <g transform="translate(508, 118) scale(0.92)" opacity="0.58">
              <FlappingBird flapDur="3.6s" flapDelay="0s" animated={false} />
            </g>
            <g transform="translate(425, 84) scale(0.76)" opacity="0.46">
              <FlappingBird flapDur="3.6s" flapDelay="0s" animated={false} />
            </g>
          </g>
        </g>

        <g className="hidden dark:inline">
          <rect width="1440" height="460" fill="url(#about-night-glow)" />
          {/* Twinkling cartoon night stars */}
          {NIGHT_STARS.map((star, idx) => (
            <circle
              key={idx}
              cx={star.x}
              cy={star.y}
              r={star.r}
              fill={idx % 3 === 0 ? "#f7c95c" : "#f5f0e8"}
              className="cartoon-star"
              style={
                {
                  "--star-dur": star.dur,
                  "--star-delay": star.delay,
                } as React.CSSProperties
              }
            />
          ))}
        </g>

        {/* ---- 2. Floating Cartoon Wadi Rum Hot-Air Balloon (Left-Center Sky) ---- */}
        <g transform="translate(332, 134)">
          <g className="cartoon-balloon">
            {/* Night burner glow inside throat */}
            <circle
              cx="0"
              cy="28"
              r="22"
              fill="url(#petra-candle-glow)"
              className="hidden dark:inline"
              opacity="0.7"
            />
            {/* Balloon envelope body */}
            <path
              d="M0 -42 C24 -42 36 -22 33 0 C30 16 17 26 9 32 H-9 C-17 26 -30 16 -33 0 C-36 -22 -24 -42 0 -42 Z"
              fill="var(--primary)"
            />
            {/* Center warm cream stripe */}
            <path
              d="M0 -42 C12 -42 18 -20 16 0 C14 15 8 25 4 32 H-4 C-8 25 -14 15 -16 0 C-18 -20 -12 -42 0 -42 Z"
              fill="#faf3e6"
              className="dark:opacity-90"
            />
            {/* Inner decorative terracotta stripe */}
            <path
              d="M0 -42 C5 -42 7 -18 6 0 C5 15 3 25 1.5 32 H-1.5 C-3 25 -5 15 -6 0 C-7 -18 -5 -42 0 -42 Z"
              fill="var(--secondary)"
            />
            {/* Horizontal patterned Jordan band */}
            <path
              d="M-32 -5 Q0 2 32 -5 L31 3 Q0 10 -31 3 Z"
              fill="#f4c56a"
              opacity="0.88"
            />
            {/* Ropes & wicker basket */}
            <path
              d="M-7 32 L-5 44 M7 32 L5 44"
              stroke="var(--muted)"
              strokeWidth="1.2"
            />
            <rect
              x="-8"
              y="43"
              width="16"
              height="10"
              rx="2.5"
              fill="#9e6238"
              stroke="#6e3f1f"
              strokeWidth="1"
            />
          </g>
        </g>

        {/* ---- 3. Distant Soft Horizon Hills (Connecting Left & Right Wings) ---- */}
        <path
          d="M0 374 Q220 332 450 368 T960 364 T1440 352 L1440 460 L0 460 Z"
          className="fill-[#edd8be] dark:fill-[#1d273c]"
          opacity="0.7"
        />

        {/* ---- 4. LEFT WING: Cartoon Petra Canyon & Al-Khazneh Treasury ---- */}
        <g transform="translate(0, 12)">
          {/* Rose-red sandstone cliffs hugging Petra */}
          <path
            d="M-10 448 L-10 142 Q35 128 74 148 L92 178 Q128 166 164 176 L192 162 Q238 148 274 174 L305 232 Q332 288 364 368 L392 448 Z"
            className="fill-[url(#petra-cliff-day)] dark:fill-[url(#petra-cliff-night)]"
          />
          {/* Carved recessed niche shadow */}
          <rect
            x="64"
            y="186"
            width="174"
            height="214"
            rx="4"
            className="fill-[#9d4e31] dark:fill-[#221825]"
            opacity="0.65"
          />

          {/* Cartoon Al-Khazneh Treasury Facade */}
          <g>
            {/* Upper broken pediments */}
            <path
              d="M78 242 L118 212 V242 Z M224 242 L184 212 V242 Z"
              className="fill-[url(#petra-facade-day)] dark:fill-[url(#petra-facade-night)]"
            />
            {/* Central Tholos drum, conical roof & iconic urn */}
            <rect
              x="130"
              y="224"
              width="42"
              height="38"
              rx="2"
              className="fill-[url(#petra-facade-day)] dark:fill-[url(#petra-facade-night)]"
            />
            <path
              d="M126 226 L151 200 L176 226 Z"
              className="fill-[#e69e74] dark:fill-[#5e4145]"
            />
            <circle
              cx="151"
              cy="195"
              r="6"
              className="fill-[#f5caa6] dark:fill-[#7c5856]"
            />
            {/* Main horizontal frieze */}
            <rect
              x="74"
              y="260"
              width="154"
              height="14"
              rx="2"
              className="fill-[#f7d4b6] dark:fill-[#765555]"
            />
            {/* Main triangular pediment */}
            <path
              d="M72 292 L151 268 L230 292 Z"
              className="fill-[url(#petra-facade-day)] dark:fill-[url(#petra-facade-night)]"
            />
            {/* Six cartoon Corinthian columns */}
            {[86, 108, 130, 172, 194, 216].map((cx) => (
              <g key={cx}>
                <rect
                  x={cx - 5}
                  y="292"
                  width="10"
                  height="96"
                  rx="2"
                  className="fill-[url(#petra-facade-day)] dark:fill-[url(#petra-facade-night)]"
                />
                <rect
                  x={cx - 7}
                  y="290"
                  width="14"
                  height="6"
                  rx="1.5"
                  className="fill-[#fae0c6] dark:fill-[#886260]"
                />
              </g>
            ))}
            {/* Grand Treasury doorway */}
            <rect
              x="138"
              y="328"
              width="26"
              height="60"
              rx="2"
              className="fill-[#592617] dark:fill-[#160f19]"
            />
            {/* Steps base */}
            <rect
              x="66"
              y="386"
              width="170"
              height="14"
              rx="3"
              className="fill-[#e1966c] dark:fill-[#4a333d]"
            />
          </g>

          {/* Dark Mode exclusive: "Petra by Night" flickering golden candles! */}
          <g className="hidden dark:inline">
            {[96, 124, 151, 178, 206].map((cx, idx) => (
              <g key={cx} transform={`translate(${cx}, 402)`}>
                <circle
                  cx="0"
                  cy="-2"
                  r="15"
                  fill="url(#petra-candle-glow)"
                  className="cartoon-candle"
                  style={
                    {
                      "--flicker-dur": `${2.0 + idx * 0.25}s`,
                      "--flicker-delay": `${idx * 0.3}s`,
                    } as React.CSSProperties
                  }
                />
                <rect
                  x="-3.5"
                  y="-4"
                  width="7"
                  height="8"
                  rx="1.5"
                  fill="#f7c95c"
                />
                <circle cx="0" cy="-5" r="2" fill="#fff7d6" />
              </g>
            ))}
          </g>
        </g>

        {/* ---- 5. RIGHT WING: Cartoon Ajloun Olive Hills, Castle & Jerash Columns ---- */}
        <g transform="translate(0, 12)">
          {/* Soft green Ajloun hill */}
          <path
            d="M1040 448 Q1120 326 1255 292 Q1360 266 1455 305 L1455 448 Z"
            className="fill-[url(#ajloun-hill-day)] dark:fill-[url(#ajloun-hill-night)]"
          />

          {/* Cute Cartoon Ajloun Castle crowning the hill */}
          <g transform="translate(1228, 212)">
            {/* Left tower */}
            <rect
              x="0"
              y="18"
              width="38"
              height="80"
              rx="3"
              className="fill-[#e6cfa8] dark:fill-[#444e66]"
            />
            {/* Center keep */}
            <rect
              x="34"
              y="32"
              width="76"
              height="68"
              rx="2"
              className="fill-[#f2dfc0] dark:fill-[#515c76]"
            />
            {/* Right taller tower */}
            <rect
              x="104"
              y="8"
              width="42"
              height="92"
              rx="3"
              className="fill-[#dcc196] dark:fill-[#3b455c]"
            />
            {/* Battlements / crenellations */}
            <path
              d="M0 18 V10 H9 V18 H15 V10 H24 V18 H30 V10 H38 V18 M104 8 V0 H113 V8 H120 V0 H129 V8 H136 V0 H146 V8"
              className="fill-[#e6cfa8] dark:fill-[#444e66]"
            />
            {/* Tall flagpole with golden finial & waving Flag of Jordan */}
            <line
              x1="125"
              y1="0"
              x2="125"
              y2="-31"
              stroke="var(--text)"
              strokeOpacity="0.6"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <circle cx="125" cy="-32" r="2.1" fill="#f4c56a" />
            <g transform="translate(125.6, -30)">
              <g className="cartoon-flag-motion">
                <JordanFlag animated />
              </g>
              <g className="cartoon-flag-static">
                <JordanFlag animated={false} />
              </g>
            </g>
            {/* Arched castle gate */}
            <path
              d="M62 100 V74 A10 10 0 0 1 82 74 V100 Z"
              className="fill-[#6e523a] dark:fill-[#1a2030]"
            />
            {/* Windows — soft dark slits by day, cozy golden lit windows at night! */}
            {[
              { x: 15, y: 38 },
              { x: 15, y: 62 },
              { x: 52, y: 48 },
              { x: 84, y: 48 },
              { x: 121, y: 28 },
              { x: 121, y: 54 },
            ].map((w, idx) => (
              <rect
                key={idx}
                x={w.x}
                y={w.y}
                width="8"
                height="13"
                rx="4"
                className="fill-[#7c5e42] dark:fill-[#f7c95c]"
              />
            ))}
          </g>

          {/* Two cute cartoon Jerash Roman columns at the hill foot */}
          <g transform="translate(1132, 314)">
            <rect
              x="0"
              y="0"
              width="52"
              height="9"
              rx="2"
              className="fill-[#f0d8b2] dark:fill-[#56617a]"
            />
            <rect
              x="7"
              y="9"
              width="12"
              height="68"
              rx="2"
              className="fill-[#e8caa0] dark:fill-[#465169]"
            />
            <rect
              x="33"
              y="9"
              width="12"
              height="68"
              rx="2"
              className="fill-[#e8caa0] dark:fill-[#465169]"
            />
          </g>

          {/* Swaying cartoon Ajloun olive & pine trees */}
          <g
            transform="translate(1196, 368)"
            className="cartoon-tree"
            style={{ "--sway-dur": "5.2s", "--sway-delay": "0s" } as React.CSSProperties}
          >
            <rect
              x="-3"
              y="-18"
              width="6"
              height="20"
              rx="2"
              className="fill-[#7d5538] dark:fill-[#3e312e]"
            />
            <circle
              cx="0"
              cy="-28"
              r="18"
              className="fill-[#597d4f] dark:fill-[#395b50]"
            />
            <circle
              cx="-10"
              cy="-22"
              r="12"
              className="fill-[#6f9662] dark:fill-[#466c5d]"
            />
          </g>

          <g
            transform="translate(1386, 356)"
            className="cartoon-tree"
            style={
              { "--sway-dur": "6.0s", "--sway-delay": "-1.5s" } as React.CSSProperties
            }
          >
            <rect
              x="-3"
              y="-16"
              width="6"
              height="18"
              rx="2"
              className="fill-[#7d5538] dark:fill-[#3e312e]"
            />
            <path
              d="M0 -52 L16 -14 H-16 Z"
              className="fill-[#4a6b46] dark:fill-[#304f47]"
            />
            <path
              d="M0 -40 L19 -8 H-19 Z"
              className="fill-[#5e8256] dark:fill-[#3c5f54]"
            />
          </g>
        </g>

        {/* ---- 6. Foreground Rolling Sand Swell + Seamless Bottom Dissolve ---- */}
        <path
          d="M0 408 Q360 384 720 406 T1440 398 L1440 460 L0 460 Z"
          className="fill-[#f2dec3] dark:fill-[#171f31]"
          opacity="0.88"
        />
        <rect
          x="0"
          y="392"
          width="1440"
          height="68"
          fill="url(#about-bottom-dissolve)"
        />
      </svg>
    </div>
  );
}

/** Billowing Flag of Jordan (Black / White / Green + Red chevron + 7-pointed white star). */
function JordanFlag({ animated }: { animated: boolean }) {
  const blackA =
    "M 0 0 C 11 -2.8, 22 2.4, 34 -1.4 L 34 4.6 C 22 8.4, 11 3.2, 0 6 Z";
  const blackB =
    "M 0 0 C 11 2.4, 22 -2.6, 34 1.6 L 34 7.6 C 22 3.4, 11 8.4, 0 6 Z";

  const whiteA =
    "M 0 6 C 11 3.2, 22 8.4, 34 4.6 L 34 10.6 C 22 14.4, 11 9.2, 0 12 Z";
  const whiteB =
    "M 0 6 C 11 8.4, 22 3.4, 34 7.6 L 34 13.6 C 22 9.4, 11 14.4, 0 12 Z";

  const greenA =
    "M 0 12 C 11 9.2, 22 14.4, 34 10.6 L 34 16.6 C 22 20.4, 11 15.2, 0 18 Z";
  const greenB =
    "M 0 12 C 11 14.4, 22 9.4, 34 13.6 L 34 19.6 C 22 15.4, 11 20.4, 0 18 Z";

  const redA = "M 0 0 L 14.2 8.1 L 0 18 Z";
  const redB = "M 0 0 L 14.2 9.9 L 0 18 Z";

  const dur = "2.2s";
  const splines = "0.42 0 0.58 1;0.42 0 0.58 1";
  const times = "0;0.5;1";

  return (
    <g>
      {/* Top Black Stripe */}
      <path d={blackA} fill="#171717">
        {animated && (
          <animate
            attributeName="d"
            dur={dur}
            repeatCount="indefinite"
            calcMode="spline"
            keyTimes={times}
            keySplines={splines}
            values={`${blackA};${blackB};${blackA}`}
          />
        )}
      </path>

      {/* Middle White Stripe */}
      <path d={whiteA} fill="#ffffff">
        {animated && (
          <animate
            attributeName="d"
            dur={dur}
            repeatCount="indefinite"
            calcMode="spline"
            keyTimes={times}
            keySplines={splines}
            values={`${whiteA};${whiteB};${whiteA}`}
          />
        )}
      </path>

      {/* Bottom Green Stripe */}
      <path d={greenA} fill="#007a3d">
        {animated && (
          <animate
            attributeName="d"
            dur={dur}
            repeatCount="indefinite"
            calcMode="spline"
            keyTimes={times}
            keySplines={splines}
            values={`${greenA};${greenB};${greenA}`}
          />
        )}
      </path>

      {/* Subtle cloth fabric highlight sheen moving across the stripes */}
      <path d={whiteA} fill="#000000" opacity="0.06">
        {animated && (
          <animate
            attributeName="d"
            dur={dur}
            repeatCount="indefinite"
            calcMode="spline"
            keyTimes={times}
            keySplines={splines}
            values={`${whiteA};${whiteB};${whiteA}`}
          />
        )}
      </path>

      {/* Hoist Red Triangle */}
      <path d={redA} fill="#ce1126">
        {animated && (
          <animate
            attributeName="d"
            dur={dur}
            repeatCount="indefinite"
            calcMode="spline"
            keyTimes={times}
            keySplines={splines}
            values={`${redA};${redB};${redA}`}
          />
        )}
      </path>

      {/* 7-Pointed White Jordanian Star */}
      <polygon
        points="4.6,6.8 5.01,8.14 6.32,7.63 5.53,8.79 6.74,9.49 5.34,9.59 5.55,10.98 4.6,9.95 3.65,10.98 3.86,9.59 2.46,9.49 3.67,8.79 2.88,7.63 4.19,8.14"
        fill="#ffffff"
      />
    </g>
  );
}

/** Minimalist gull-wing silhouette with fluid 5-phase wingtip follow-through & glide. */
function FlappingBird({
  flapDur,
  flapDelay,
  animated = true,
}: {
  flapDur: string;
  flapDelay: string;
  animated?: boolean;
}) {
  const vars = {
    "--flap-dur": flapDur,
    "--flap-delay": flapDelay,
  } as React.CSSProperties;

  return (
    <g className={animated ? "cartoon-bird__body" : undefined} style={vars}>
      <path
        d={BIRD_GLIDE}
        fill="none"
        stroke="#6b5041"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {animated && (
          <animate
            attributeName="d"
            dur={flapDur}
            begin={flapDelay}
            repeatCount="indefinite"
            calcMode="spline"
            keyTimes={WING_KEY_TIMES}
            keySplines={WING_KEY_SPLINES}
            values={BIRD_WING_VALUES}
          />
        )}
      </path>
    </g>
  );
}
