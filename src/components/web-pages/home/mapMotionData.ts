export type LabelSide =
  | "top-left"
  | "bottom-left"
  | "top-right"
  | "bottom-right"
  | "left"
  | "right";

export interface MapRouteKeyframe {
  id: string;
  label: string;
  city: string;
  airportCode: string;
  countrySlug: string;
  labelSide: LabelSide;
  initialRotate: number;
  opacity: number[];
  opacityTimes: number[];
  rotate: number[];
  x: number[];
  y: number[];
  keyframeTimes: number[];
  curveCtrl: { cx: number; cy: number };
  delay: number;
}

export const MAP_WIDTH = 1120;
export const MAP_HEIGHT = 520;

export const MAP_ORIGIN = {
  x: 556.2,
  y: 107.7,
  label: "Paris, France",
  airportCode: "CDG",
  countrySlug: "france",
};

const STEPS = 32;
const OPACITY_VALUES = [0, 0.45, 1, 1, 0.45, 0, 0];
const OPACITY_TIMES = [0, 0.05, 0.12, 0.72, 0.8, 0.86, 1];

// Plane flies during [0..0.85] of the cycle, then rests briefly before repeating.
const KEYFRAME_TIMES = [
  ...Array.from({ length: STEPS + 1 }, (_, i) => +((i / STEPS) * 0.85).toFixed(4)),
  1,
];

function buildRoute(spec: {
  id: string;
  label: string;
  city: string;
  airportCode: string;
  countrySlug: string;
  labelSide: LabelSide;
  endX: number;
  endY: number;
  cx: number;
  cy: number;
  delay: number;
}): MapRouteKeyframe {
  const { x: x0, y: y0 } = MAP_ORIGIN;
  const { endX: x2, endY: y2, cx: x1, cy: y1 } = spec;

  const xs: number[] = [];
  const ys: number[] = [];
  const rots: number[] = [];

  for (let i = 0; i <= STEPS; i++) {
    const t = i / STEPS;
    const mt = 1 - t;
    const px = mt * mt * x0 + 2 * mt * t * x1 + t * t * x2;
    const py = mt * mt * y0 + 2 * mt * t * y1 + t * t * y2;
    const dx = 2 * mt * (x1 - x0) + 2 * t * (x2 - x1);
    const dy = 2 * mt * (y1 - y0) + 2 * t * (y2 - y1);
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;

    xs.push(+px.toFixed(1));
    ys.push(+py.toFixed(1));
    rots.push(+angle.toFixed(2));
  }

  // Hold final position during the brief rest [0.85..1]
  xs.push(xs[xs.length - 1]);
  ys.push(ys[ys.length - 1]);
  rots.push(rots[rots.length - 1]);

  return {
    id: spec.id,
    label: spec.label,
    city: spec.city,
    airportCode: spec.airportCode,
    countrySlug: spec.countrySlug,
    labelSide: spec.labelSide,
    initialRotate: rots[0],
    opacity: OPACITY_VALUES,
    opacityTimes: OPACITY_TIMES,
    rotate: rots,
    x: xs,
    y: ys,
    keyframeTimes: KEYFRAME_TIMES,
    curveCtrl: { cx: x1, cy: y1 },
    delay: spec.delay,
  };
}

export const MAP_ROUTES: MapRouteKeyframe[] = [
  buildRoute({
    id: "canada",
    label: "Canada",
    city: "Toronto",
    airportCode: "YYZ",
    countrySlug: "canada",
    labelSide: "top-left",
    endX: 289.4,
    endY: 128.4,
    cx: 425,
    cy: 45,
    delay: 0,
  }),
  buildRoute({
    id: "united-states",
    label: "United States",
    city: "New York",
    airportCode: "JFK",
    countrySlug: "united-states",
    labelSide: "bottom-left",
    endX: 306.9,
    endY: 140.1,
    cx: 432,
    cy: 86,
    delay: 0.9,
  }),
  buildRoute({
    id: "united-kingdom",
    label: "United Kingdom",
    city: "London",
    airportCode: "LHR",
    countrySlug: "united-kingdom",
    labelSide: "top-left",
    endX: 548.1,
    endY: 97.2,
    cx: 547,
    cy: 102,
    delay: 1.8,
  }),
  buildRoute({
    id: "germany",
    label: "Germany",
    city: "Frankfurt",
    airportCode: "FRA",
    countrySlug: "germany",
    labelSide: "top-right",
    endX: 576.9,
    endY: 102.8,
    cx: 567,
    cy: 95,
    delay: 2.6,
  }),
  buildRoute({
    id: "switzerland",
    label: "Switzerland",
    city: "Zurich",
    airportCode: "ZRH",
    countrySlug: "switzerland",
    labelSide: "bottom-right",
    endX: 576.5,
    endY: 113.6,
    cx: 568,
    cy: 118,
    delay: 3.4,
  }),
  buildRoute({
    id: "qatar",
    label: "Qatar",
    city: "Doha",
    airportCode: "DOH",
    countrySlug: "qatar",
    labelSide: "bottom-left",
    endX: 716.8,
    endY: 201.3,
    cx: 655,
    cy: 125,
    delay: 1.2,
  }),
  buildRoute({
    id: "india",
    label: "India",
    city: "Delhi",
    airportCode: "DEL",
    countrySlug: "india",
    labelSide: "top-left",
    endX: 800.7,
    endY: 188.1,
    cx: 695,
    cy: 112,
    delay: 1.6,
  }),
  buildRoute({
    id: "bangladesh",
    label: "Bangladesh",
    city: "Dhaka",
    airportCode: "DAC",
    countrySlug: "bangladesh",
    labelSide: "right",
    endX: 843.8,
    endY: 207.2,
    cx: 720,
    cy: 102,
    delay: 2.0,
  }),
  buildRoute({
    id: "australia",
    label: "Australia",
    city: "Sydney",
    airportCode: "SYD",
    countrySlug: "australia",
    labelSide: "left",
    endX: 1042.3,
    endY: 436.1,
    cx: 855,
    cy: 175,
    delay: 2.5,
  }),
];
