import type { Coordinates, Governorate } from "@/types/place";

/**
 * Geographic SVG geometry and coordinate projection for Jordan.
 *
 * Borders derived from public-domain geoBoundaries (ADM0 & ADM1) for the
 * Hashemite Kingdom of Jordan, simplified via Douglas-Peucker for crisp
 * rendering and minimal bundle footprint (< 4.5 KB total).
 */

export const JORDAN_MAP_VIEWBOX = {
  width: 640,
  height: 680,
} as const;

/** Equirectangular projection calibrated to Jordan's central latitude (~31.25° N). */
const PROJECTION = {
  minLng: 34.957693791000054,
  maxLat: 33.37433903900006,
  cosLat: 0.8549118706729466,
  scale: 141.28195781866364,
  offX: 88.64549228665328,
  offY: 46.0,
} as const;

/** Exact national border outline of Jordan in viewBox coordinates (106 points). */
export const JORDAN_BORDER_PATH =
  "M586.2,193.4L580.9,190.0L578.0,182.8L578.3,175.0L583.2,164.6L582.5,154.0L551.9,46.0L319.4,192.0L315.9,196.4L262.6,186.4L251.8,174.9L238.3,165.2L234.5,167.5L233.1,166.2L228.6,166.2L223.9,167.7L221.3,158.6L217.2,154.0L217.3,147.6L210.0,145.1L210.2,142.1L205.2,137.6L198.3,136.3L193.3,137.2L190.6,135.8L190.5,133.8L189.3,133.6L185.8,134.7L184.1,137.5L177.3,141.1L166.7,144.4L166.2,146.8L161.7,150.9L164.2,162.1L163.0,163.8L161.6,163.8L162.4,165.9L160.9,167.2L163.8,171.2L162.4,174.5L163.7,176.8L160.7,187.2L162.1,191.2L161.6,200.0L163.3,212.9L161.2,223.0L157.7,232.0L158.3,237.1L159.9,239.7L158.8,241.8L160.5,246.5L159.7,251.2L158.0,253.7L159.2,258.4L161.0,260.2L160.1,262.3L162.0,274.8L158.9,280.5L153.0,300.4L151.7,324.7L142.5,345.6L143.1,348.9L147.7,356.1L148.8,366.9L145.0,376.8L145.1,387.0L143.9,389.3L137.5,393.5L134.3,399.2L134.2,406.4L129.3,411.5L128.4,420.6L119.0,440.4L115.9,457.1L113.7,461.3L116.9,474.1L113.1,481.1L110.1,493.1L111.8,505.9L112.7,508.9L104.9,520.1L103.9,538.9L99.2,548.1L98.8,552.9L95.5,562.7L95.9,572.4L91.4,582.1L91.1,587.4L94.8,590.4L90.8,601.5L91.2,606.6L89.6,608.4L88.9,613.6L223.3,638.0L275.6,593.3L305.8,541.5L396.4,522.6L416.5,475.5L456.8,452.0L336.0,310.7L577.6,240.0L613.4,207.6L611.6,199.6L606.3,193.6L603.7,192.7L586.2,193.4Z";

/** Dead Sea water polygon aligned along Jordan's western shoreline. */
export const DEAD_SEA_PATH =
  "M156.0,272.0L162.4,276.2L162.0,288.9L160.4,304.5L158.5,321.4L155.6,336.2L150.3,344.0L152.3,349.7L150.3,361.7L148.1,373.7L143.3,377.9L139.0,373.0L138.2,358.1L139.9,344.0L140.6,327.1L142.7,308.7L145.9,290.3L149.9,276.2Z";

/** Gulf of Aqaba tip along Jordan's southern Red Sea coast. */
export const GULF_OF_AQABA_PATH =
  "M91.1,586.0L94.5,588.9L93.3,596.9L90.7,606.1L88.4,613.9L80.5,632.2L67.2,632.2L77.4,604.7L85.3,588.0Z";

/** Jordan River line tracing the western valley into the Dead Sea. */
export const JORDAN_RIVER_PATH =
  "M165.0,137.7L162.0,151.2L162.0,169.5L161.4,190.7L162.0,214.7L159.9,237.3L159.9,259.9L158.4,272.7";

export interface JordanGovernorateRegion {
  id: string;
  name: string;
  d: string;
}

/** All 12 Jordanian governorate outlines (clipped inside JORDAN_BORDER_PATH). */
export const JORDAN_GOVERNORATES: readonly JordanGovernorateRegion[] = [
  {
    id: "Ma'an",
    name: "Ma'an",
    d: "M182.8,630.5L223.2,638.0L277.2,592.9L306.1,541.4L395.9,522.4L415.3,474.9L456.5,451.7L365.0,343.5L231.8,342.7L232.4,355.5L241.6,365.3L208.0,432.5L200.6,429.2L174.8,437.9L148.8,435.7L146.3,457.8L138.2,473.9L141.8,491.2L132.2,504.9L130.3,519.4L136.8,529.1L154.7,529.8L165.1,538.5L176.3,572.8L182.8,630.5Z",
  },
  {
    id: "Karak",
    name: "Karak",
    d: "M231.8,342.7L195.9,342.9L193.4,340.6L195.1,327.3L191.6,321.5L150.7,317.5L141.8,343.0L149.2,363.1L142.5,387.1L137.9,392.5L148.7,396.5L151.9,380.9L176.3,383.9L194.7,392.2L217.9,412.6L241.6,365.3L232.4,355.5L231.8,342.7Z",
  },
  {
    id: "Madaba",
    name: "Madaba",
    d: "M191.6,321.5L199.3,304.7L189.6,287.2L193.3,277.9L190.2,265.1L171.2,269.0L167.6,279.5L154.7,282.3L150.4,311.5L150.7,317.5L191.6,321.5Z",
  },
  {
    id: "Balqa",
    name: "Balqa",
    d: "M177.7,268.8L180.0,259.5L172.1,255.2L173.3,251.1L185.8,245.1L190.3,237.2L196.8,236.3L203.1,229.3L192.0,217.5L176.1,217.4L169.3,211.5L160.3,210.9L154.5,232.3L159.0,268.6L154.7,282.3L166.1,280.6L170.6,269.4L177.7,268.8Z",
  },
  {
    id: "Jerash",
    name: "Jerash",
    d: "M198.7,223.4L210.2,213.5L206.1,200.3L213.6,191.4L209.3,189.0L194.9,195.0L189.9,206.6L179.8,210.3L175.3,216.5L189.6,216.5L198.7,223.4Z",
  },
  {
    id: "Ajloun",
    name: "Ajloun",
    d: "M176.4,214.9L189.9,206.6L193.0,196.7L201.1,192.3L196.3,182.7L170.1,190.3L166.3,202.6L169.9,213.5L176.4,214.9Z",
  },
  {
    id: "Irbid",
    name: "Irbid",
    d: "M169.3,211.5L166.2,200.1L171.4,188.5L178.8,189.8L195.6,182.5L201.1,192.3L207.7,188.6L213.6,191.4L216.7,187.2L214.3,181.3L224.4,182.3L223.7,164.2L217.5,153.9L217.7,148.0L209.5,145.1L206.8,139.6L187.0,134.8L161.8,149.5L159.8,209.7L169.3,211.5Z",
  },
  {
    id: "Mafraq",
    name: "Mafraq",
    d: "M210.4,210.0L214.3,210.9L213.6,215.9L217.7,218.4L222.4,215.7L227.4,219.6L266.2,218.6L270.2,224.4L323.3,245.6L433.7,282.5L575.1,241.5L613.3,207.3L608.1,190.0L581.7,197.3L574.9,172.5L587.5,169.0L551.6,45.2L315.8,196.5L262.4,186.5L238.0,165.1L223.8,167.6L224.0,182.9L213.8,182.0L216.6,188.2L206.1,200.3L210.4,210.0Z",
  },
  {
    id: "Tafilah",
    name: "Tafilah",
    d: "M217.9,412.6L194.7,392.2L176.3,383.9L151.9,380.9L148.7,396.5L137.9,392.5L136.2,395.0L128.0,421.7L144.4,435.4L174.8,437.9L198.4,429.3L208.0,432.5L217.9,412.6Z",
  },
  {
    id: "Aqaba",
    name: "Aqaba",
    d: "M148.8,435.7L142.2,434.5L139.2,428.7L128.0,421.7L119.2,440.1L113.6,462.6L116.2,469.4L112.6,489.0L114.6,505.7L106.9,516.7L103.8,528.9L103.7,544.0L91.6,580.4L93.5,593.6L88.5,613.5L182.8,630.5L176.3,572.8L165.1,538.5L154.7,529.8L136.8,529.1L130.3,519.4L132.2,504.9L141.8,491.2L138.2,473.9L146.3,457.8L148.8,435.7Z",
  },
  {
    id: "Amman",
    name: "Amman",
    d: "M365.0,343.5L299.0,271.1L287.9,276.6L268.2,260.0L270.1,255.1L279.1,250.1L262.5,232.4L245.5,231.2L240.9,237.1L229.7,236.9L216.7,242.6L203.1,229.3L196.8,236.3L190.3,237.2L185.8,245.1L172.7,252.1L172.7,255.8L180.0,259.5L177.7,268.8L192.4,266.3L193.3,277.9L189.6,287.2L199.3,304.7L191.6,321.5L195.1,327.3L193.9,342.2L365.0,343.5Z",
  },
  {
    id: "Zarqa",
    name: "Zarqa",
    d: "M203.1,229.3L216.7,242.6L229.7,236.9L240.9,237.1L245.5,231.2L262.5,232.4L279.1,250.1L270.1,255.1L268.2,260.0L287.9,276.6L299.0,271.1L336.3,310.4L433.7,282.5L323.3,245.6L270.2,224.4L266.2,218.6L227.4,219.6L222.4,215.7L217.7,218.4L213.6,215.9L214.3,210.9L210.4,210.0L209.6,215.2L198.7,223.4L203.1,229.3Z",
  },
];

export type MarkerLabelSide = "left" | "right" | "top";

interface MarkerLayoutRule {
  /** Tiny visual de-collision nudge in SVG units (stays inside the true governorate). */
  dx?: number;
  dy?: number;
  labelSide: MarkerLabelSide;
}

/**
 * Per-destination marker layout to keep the northern cluster
 * (Ajloun, Jerash, As-Salt, Amman) crisp and collision-free on all screens.
 */
const MARKER_LAYOUT: Record<string, MarkerLayoutRule> = {
  "umm-qais": { dy: -2, labelSide: "top" },
  ajloun: { dx: -7, dy: -3, labelSide: "left" },
  jerash: { dx: 4.5, dy: -3, labelSide: "right" },
  "as-salt": { dx: -7, dy: 2, labelSide: "left" },
  amman: { dx: 6, dy: 2, labelSide: "right" },
  "dead-sea": { labelSide: "right" },
  petra: { labelSide: "right" },
  "wadi-rum": { labelSide: "right" },
};

/** Continuous scenic North -> South order (avoids line crossings in the center). */
export const SCENIC_TRAIL_ORDER = [
  "umm-qais",
  "ajloun",
  "jerash",
  "amman",
  "as-salt",
  "dead-sea",
  "petra",
  "wadi-rum",
] as const;

export interface ProjectedPoint {
  x: number;
  y: number;
  xPct: number;
  yPct: number;
  labelSide: MarkerLabelSide;
}

/** Project real latitude/longitude coordinates into Jordan map SVG & percentage space. */
export function projectPlaceToMap(
  slug: string,
  coordinates: Coordinates,
): ProjectedPoint {
  const rule = MARKER_LAYOUT[slug] ?? { labelSide: "right" };
  const rawX =
    PROJECTION.offX +
    (coordinates.lng - PROJECTION.minLng) * PROJECTION.cosLat * PROJECTION.scale;
  const rawY =
    PROJECTION.offY + (PROJECTION.maxLat - coordinates.lat) * PROJECTION.scale;

  const x = +(rawX + (rule.dx ?? 0)).toFixed(1);
  const y = +(rawY + (rule.dy ?? 0)).toFixed(1);

  return {
    x,
    y,
    xPct: +((x / JORDAN_MAP_VIEWBOX.width) * 100).toFixed(3),
    yPct: +((y / JORDAN_MAP_VIEWBOX.height) * 100).toFixed(3),
    labelSide: rule.labelSide,
  };
}

/** Map a Place's governorate field to the matching ADM1 region IDs to highlight. */
export function getHighlightedGovernorates(governorate: Governorate): string[] {
  if (governorate === "Balqa & Madaba") return ["Balqa", "Madaba"];
  return [governorate];
}

/** Build a smooth Catmull-Rom cubic Bezier SVG path through the scenic trail points. */
export function buildScenicTrailPath(
  points: ReadonlyArray<{ x: number; y: number }>,
): string {
  if (points.length < 2) return "";

  const parts: string[] = [`M${points[0].x},${points[0].y}`];
  const tension = 0.22;

  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];

    const cp1x = +(p1.x + (p2.x - p0.x) * tension).toFixed(1);
    const cp1y = +(p1.y + (p2.y - p0.y) * tension).toFixed(1);
    const cp2x = +(p2.x - (p3.x - p1.x) * tension).toFixed(1);
    const cp2y = +(p2.y - (p3.y - p1.y) * tension).toFixed(1);

    parts.push(`C${cp1x},${cp1y} ${cp2x},${cp2y} ${p2.x},${p2.y}`);
  }

  return parts.join(" ");
}

/** Format latitude/longitude neatly (e.g., "30.33° N, 35.44° E"). */
export function formatCoordinates({ lat, lng }: Coordinates): string {
  const latDir = lat >= 0 ? "N" : "S";
  const lngDir = lng >= 0 ? "E" : "W";
  return `${Math.abs(lat).toFixed(2)}° ${latDir}, ${Math.abs(lng).toFixed(2)}° ${lngDir}`;
}
