/**
 * Illustrated cartoon hospitality & flying messages scene for `/contact` (Server Component, 0 KB JS).
 * - Sky: Two cartoon paper airplanes gliding along looping dashed trails + winged floating envelope
 * - Left: Cozy striped Jordanian Bedouin hospitality tent with swinging lantern & steaming coffee pot (Dallah)
 * - Right: Rolling Irbid olive hills with a charming cartoon mailbox, bobbing flag & peeking letter
 * - Adapts seamlessly between Daytime (clouds & sun) and Nighttime (twinkling stars & glowing campfire/lantern)
 */

const PLANE_PATH_LEFT =
  "M -40 165 C 120 90, 260 40, 410 112 C 485 148, 435 198, 378 164 C 330 135, 385 64, 540 58";
const PLANE_PATH_RIGHT =
  "M 1480 148 C 1320 75, 1185 45, 1045 104 C 975 134, 1020 186, 1072 156 C 1118 130, 1068 62, 910 66";

const CONTACT_STARS = [
  { x: 130, y: 48, r: 1.6, dur: "3.9s", delay: "0.2s" },
  { x: 285, y: 74, r: 1.4, dur: "4.7s", delay: "1.1s" },
  { x: 465, y: 44, r: 1.8, dur: "4.2s", delay: "0.5s" },
  { x: 640, y: 34, r: 1.5, dur: "5.0s", delay: "1.6s" },
  { x: 830, y: 46, r: 1.8, dur: "3.7s", delay: "0.8s" },
  { x: 995, y: 68, r: 1.4, dur: "4.5s", delay: "1.4s" },
  { x: 1170, y: 42, r: 1.9, dur: "4.1s", delay: "0.3s" },
  { x: 1335, y: 66, r: 1.5, dur: "4.9s", delay: "1.0s" },
] as const;

export function ContactHeroArt() {
  return (
    <div
      aria-hidden="true"
      className="contact-hero-bg pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <svg
        viewBox="0 0 1440 440"
        preserveAspectRatio="xMidYMax slice"
        className="h-full w-full select-none"
      >
        <defs>
          <radialGradient id="contact-lantern-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffe599" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#f59e0b" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="irbid-hill-day" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#92b084" />
            <stop offset="100%" stopColor="#5d7c53" />
          </linearGradient>
          <linearGradient id="irbid-hill-night" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2a4341" />
            <stop offset="100%" stopColor="#192a31" />
          </linearGradient>

          <linearGradient id="contact-bottom-dissolve" x1="0" y1="0" x2="0" y2="1">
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

        {/* ---- 1. Sky Atmosphere: Cartoon Clouds (Day) vs Stars (Night) ---- */}
        <g className="dark:hidden">
          <g
            className="cartoon-cloud"
            style={{ "--cloud-dur": "9.5s", "--cloud-delay": "0s" } as React.CSSProperties}
            opacity="0.82"
          >
            <path
              d="M150 90 H262 C274 90 282 82 282 72 C282 62 273 54 262 54 C258 40 245 32 230 34 C219 22 198 22 188 36 C175 34 164 43 163 56 C150 58 142 67 142 76 C142 84 146 90 150 90 Z"
              fill="#ffffff"
            />
          </g>
          <g
            className="cartoon-cloud"
            style={
              { "--cloud-dur": "11s", "--cloud-delay": "-4s" } as React.CSSProperties
            }
            opacity="0.78"
          >
            <path
              d="M1160 96 H1270 C1282 96 1290 88 1290 78 C1290 68 1281 60 1270 60 C1266 46 1253 38 1238 40 C1227 28 1206 28 1196 42 C1183 40 1172 49 1171 62 C1158 64 1150 73 1150 82 C1150 90 1154 96 1160 96 Z"
              fill="#ffffff"
            />
          </g>
        </g>

        <g className="hidden dark:inline">
          {CONTACT_STARS.map((star, idx) => (
            <circle
              key={idx}
              cx={star.x}
              cy={star.y}
              r={star.r}
              fill={idx % 2 === 0 ? "#f7c95c" : "#f5f0e8"}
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

        {/* ---- 2. Looping Dashed Flight Trails & Gliding Cartoon Paper Airplanes ---- */}
        <g fill="none" strokeLinecap="round">
          <path
            d={PLANE_PATH_LEFT}
            stroke="var(--primary)"
            strokeOpacity="0.3"
            strokeWidth="1.8"
            strokeDasharray="5 7"
          />
          <path
            d={PLANE_PATH_RIGHT}
            stroke="var(--secondary)"
            strokeOpacity="0.3"
            strokeWidth="1.8"
            strokeDasharray="5 7"
          />
        </g>

        {/* Left cartoon paper airplane gliding along loop */}
        <g className="cartoon-plane-motion">
          <animateMotion
            dur="13s"
            repeatCount="indefinite"
            rotate="auto"
            path={PLANE_PATH_LEFT}
          />
          <PaperAirplane accent="var(--primary)" />
        </g>
        <g
          className="cartoon-plane-static"
          transform="translate(365, 118) rotate(-18)"
        >
          <PaperAirplane accent="var(--primary)" />
        </g>

        {/* Right cartoon paper airplane gliding along opposite loop */}
        <g className="cartoon-plane-motion">
          <animateMotion
            dur="15s"
            begin="-5s"
            repeatCount="indefinite"
            rotate="auto"
            path={PLANE_PATH_RIGHT}
          />
          <PaperAirplane accent="var(--secondary)" />
        </g>
        <g
          className="cartoon-plane-static"
          transform="translate(1070, 108) rotate(165)"
        >
          <PaperAirplane accent="var(--secondary)" />
        </g>

        {/* ---- 3. Cute Floating Cartoon Winged Envelope (Upper Right) ---- */}
        <g transform="translate(1126, 178)">
          <g className="cartoon-envelope">
            {/* Left flapping cartoon wing */}
            <path
              d="M-20 0 C-36 -14 -44 -6 -38 4 C-46 8 -38 18 -20 10 Z"
              fill="#ffffff"
              stroke="var(--border)"
              strokeWidth="1.2"
              className="cartoon-wing-l"
            />
            {/* Right flapping cartoon wing */}
            <path
              d="M20 0 C36 -14 44 -6 38 4 C46 8 38 18 20 10 Z"
              fill="#ffffff"
              stroke="var(--border)"
              strokeWidth="1.2"
              className="cartoon-wing-r"
            />
            {/* Envelope body */}
            <rect
              x="-20"
              y="-13"
              width="40"
              height="27"
              rx="4"
              fill="#fffaf2"
              stroke="var(--primary)"
              strokeWidth="1.8"
            />
            <path
              d="M-19 -11 L0 4 L19 -11"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            {/* Cute terracotta heart/wax seal */}
            <circle cx="0" cy="4" r="4" fill="var(--primary)" />
          </g>
        </g>

        {/* ---- 4. Soft Mid-ground Rolling Landscape ---- */}
        <path
          d="M0 364 Q240 318 490 358 T1000 352 T1440 330 L1440 440 L0 440 Z"
          className="fill-[#edd9bf] dark:fill-[#1d273c]"
          opacity="0.72"
        />

        {/* ---- 5. LEFT WING: Cozy Striped Bedouin Hospitality Tent & Steaming Coffee Pot ---- */}
        <g transform="translate(0, 6)">
          {/* Warm sandy mound under camp */}
          <path
            d="M-10 434 Q165 326 375 376 L410 434 Z"
            className="fill-[#e6be92] dark:fill-[#2b293b]"
          />

          {/* Cozy Cartoon Bedouin Tent (Beit Al-Sha'ar) */}
          <g transform="translate(52, 260)">
            {/* Guy ropes */}
            <line
              x1="0"
              y1="62"
              x2="-26"
              y2="112"
              stroke="var(--muted)"
              strokeWidth="1.4"
              opacity="0.65"
            />
            <line
              x1="196"
              y1="62"
              x2="222"
              y2="112"
              stroke="var(--muted)"
              strokeWidth="1.4"
              opacity="0.65"
            />
            {/* Tent canopy silhouette */}
            <path
              d="M-4 64 Q48 48 98 14 Q148 48 200 64 L190 116 H6 Z"
              className="fill-[#362624] dark:fill-[#251f2d]"
            />
            {/* Festive terracotta & cream woven Jordan tent stripes */}
            <path
              d="M18 57 Q58 42 98 14 Q138 42 178 57 L172 72 Q134 56 98 34 Q62 56 24 72 Z"
              fill="var(--primary)"
            />
            <path
              d="M28 70 Q64 56 98 36 Q132 56 168 70 L164 80 Q130 66 98 48 Q66 66 32 80 Z"
              fill="#f8ead6"
              opacity="0.92"
            />
            {/* Warm welcoming tent opening */}
            <path
              d="M66 116 L98 54 L130 116 Z"
              className="fill-[#f7d8a8] dark:fill-[#3e2a29]"
            />
            {/* Swinging warm Arabic lantern hanging inside entrance */}
            <g transform="translate(98, 56)">
              <g className="cartoon-lantern">
                <circle
                  cx="0"
                  cy="16"
                  r="26"
                  fill="url(#contact-lantern-glow)"
                  className="opacity-55 dark:opacity-100"
                />
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="10"
                  stroke="#9c6b3b"
                  strokeWidth="1.4"
                />
                <path
                  d="M-5 11 H5 L7 20 L0 24 L-7 20 Z"
                  fill="#ffd66b"
                  stroke="#b46920"
                  strokeWidth="1.2"
                />
              </g>
            </g>
          </g>

          {/* Cute Cartoon Arabic Coffee Pot (Dallah) with Rising Steam */}
          <g transform="translate(274, 342)">
            {/* Rising steam curls */}
            <path
              d="M12 -14 Q18 -22 12 -30"
              fill="none"
              stroke="var(--muted)"
              strokeWidth="1.6"
              strokeLinecap="round"
              className="cartoon-steam"
              style={{ "--steam-delay": "0s" } as React.CSSProperties}
            />
            <path
              d="M20 -12 Q26 -20 20 -28"
              fill="none"
              stroke="var(--muted)"
              strokeWidth="1.5"
              strokeLinecap="round"
              className="cartoon-steam"
              style={{ "--steam-delay": "1.6s" } as React.CSSProperties}
            />
            {/* Dallah brass body */}
            <path
              d="M2 24 C-2 16 1 8 5 4 H13 C17 8 20 16 16 24 Z"
              fill="#dfa24b"
              stroke="#9a6321"
              strokeWidth="1.2"
            />
            {/* Pointed lid */}
            <path d="M4 4 L9 -5 L14 4 Z" fill="#f0bd67" />
            {/* Curved spout & handle */}
            <path
              d="M14 10 Q24 4 25 -2"
              fill="none"
              stroke="#c4832c"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M3 8 C-7 8 -7 20 2 20"
              fill="none"
              stroke="#c4832c"
              strokeWidth="2"
            />
          </g>

          {/* Night-only cozy campfire next to tent */}
          <g
            transform="translate(238, 366)"
            className="hidden dark:inline"
          >
            <circle cx="0" cy="-6" r="24" fill="url(#contact-lantern-glow)" />
            <path
              d="M-10 4 L10 -2 M-10 -2 L10 4"
              stroke="#5c3a25"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M0 -18 C7 -10 8 -2 0 1 C-8 -2 -7 -10 0 -18 Z"
              fill="#f97316"
              className="cartoon-candle"
              style={{ "--flicker-dur": "1.6s" } as React.CSSProperties}
            />
            <path
              d="M0 -11 C4 -7 4 -2 0 0 C-4 -2 -4 -7 0 -11 Z"
              fill="#fde68a"
              className="cartoon-candle"
              style={
                {
                  "--flicker-dur": "1.3s",
                  "--flicker-delay": "0.2s",
                } as React.CSSProperties
              }
            />
          </g>
        </g>

        {/* ---- 6. RIGHT WING: Rolling Irbid Olive Hills & Cute Cartoon Mailbox ---- */}
        <g transform="translate(0, 6)">
          {/* Green Irbid hillside */}
          <path
            d="M1065 434 Q1180 318 1320 296 Q1395 286 1455 312 L1455 434 Z"
            className="fill-[url(#irbid-hill-day)] dark:fill-[url(#irbid-hill-night)]"
          />

          {/* Swaying cartoon olive trees */}
          <g
            transform="translate(1182, 356)"
            className="cartoon-tree"
            style={{ "--sway-dur": "5.6s", "--sway-delay": "0s" } as React.CSSProperties}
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
              cx="11"
              cy="-22"
              r="12"
              className="fill-[#729965] dark:fill-[#497060]"
            />
          </g>

          <g
            transform="translate(1372, 344)"
            className="cartoon-tree"
            style={
              { "--sway-dur": "6.2s", "--sway-delay": "-2s" } as React.CSSProperties
            }
          >
            <rect
              x="-3"
              y="-20"
              width="6"
              height="22"
              rx="2"
              className="fill-[#7d5538] dark:fill-[#3e312e]"
            />
            <circle
              cx="0"
              cy="-32"
              r="20"
              className="fill-[#4a6b46] dark:fill-[#2f4e46]"
            />
            <circle
              cx="-11"
              cy="-24"
              r="13"
              className="fill-[#628859] dark:fill-[#3e6357]"
            />
          </g>

          {/* Charming Cartoon Terracotta Mailbox with Letter & Bobbing Flag */}
          <g transform="translate(1272, 286)">
            {/* Wooden post */}
            <rect
              x="-4"
              y="32"
              width="8"
              height="54"
              rx="2"
              className="fill-[#8a5a38] dark:fill-[#4a362c]"
            />
            {/* Mailbox rounded body */}
            <path
              d="M-28 34 V14 A20 20 0 0 1 -8 -6 H20 A16 16 0 0 1 36 10 V34 Z"
              fill="var(--primary)"
            />
            {/* Open front flap interior */}
            <path
              d="M-28 34 V14 A14 14 0 0 1 -14 0 A14 14 0 0 1 0 14 V34 Z"
              className="fill-[#5f2616] dark:fill-[#201621]"
            />
            {/* Peeking cream envelope inside mailbox */}
            <g transform="translate(-14, 18) rotate(-10)">
              <rect
                x="-12"
                y="-8"
                width="22"
                height="15"
                rx="2"
                fill="#fffaf0"
                stroke="#d6c6b2"
                strokeWidth="1"
              />
              <path
                d="M-11 -7 L-1 1 L9 -7"
                fill="none"
                stroke="var(--primary)"
                strokeWidth="1.2"
              />
            </g>
            {/* Cute waving red/gold mailbox flag */}
            <g transform="translate(14, 14)">
              <g className="cartoon-flag">
                <rect
                  x="0"
                  y="-24"
                  width="3"
                  height="26"
                  rx="1.5"
                  fill="#f7c95c"
                />
                <rect
                  x="2"
                  y="-24"
                  width="13"
                  height="9"
                  rx="2"
                  fill="#f7c95c"
                />
              </g>
            </g>
          </g>
        </g>

        {/* ---- 7. Foreground Rolling Swell + Seamless Bottom Dissolve ---- */}
        <path
          d="M0 392 Q360 368 720 390 T1440 382 L1440 440 L0 440 Z"
          className="fill-[#f2dec3] dark:fill-[#171f31]"
          opacity="0.88"
        />
        <rect
          x="0"
          y="376"
          width="1440"
          height="64"
          fill="url(#contact-bottom-dissolve)"
        />
      </svg>
    </div>
  );
}

/** Crisp illustrated origami paper airplane pointing along +x for native SVG animateMotion. */
function PaperAirplane({ accent }: { accent: string }) {
  return (
    <g>
      {/* Upper bright wing */}
      <path d="M18 0 L-14 -11 L-8 0 Z" fill="#fffaf2" stroke={accent} strokeWidth="1.1" />
      {/* Center folded crease */}
      <path d="M18 0 L-8 0 L-10 5 Z" fill={accent} opacity="0.85" />
      {/* Lower shaded wing */}
      <path d="M18 0 L-14 10 L-8 0 Z" fill="#f3e6d3" stroke={accent} strokeWidth="1.1" />
    </g>
  );
}
