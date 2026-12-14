import { useEffect, useState } from "react";
import "../styles/southwest-map.css";

// Simplified state outlines, [longitude, latitude].
const STATES = {
  CA: [
    [-124.2, 42], [-120, 42], [-120, 39], [-114.63, 35.0], [-114.47, 34.1],
    [-114.72, 32.72], [-117.12, 32.53], [-117.25, 33.0], [-117.9, 33.6],
    [-118.4, 33.75], [-118.5, 34.03], [-119.2, 34.15], [-120.45, 34.45],
    [-120.65, 35.0], [-121.3, 35.6], [-121.9, 36.6], [-122.5, 37.5],
    [-123.0, 38.0], [-123.7, 38.9], [-123.8, 39.8], [-124.4, 40.4],
    [-124.2, 41.0],
  ],
  NV: [[-120, 42], [-114.04, 42], [-114.04, 36.2], [-114.63, 35.0], [-120, 39]],
  UT: [
    [-114.05, 42], [-111.05, 42], [-111.05, 41], [-109.05, 41],
    [-109.05, 37], [-114.05, 37],
  ],
  AZ: [
    [-114.05, 37], [-109.05, 37], [-109.05, 31.33], [-111.07, 31.33],
    [-114.81, 32.49], [-114.72, 32.72], [-114.47, 34.1], [-114.63, 35.0],
    [-114.04, 36.2],
  ],
};

const LABELS = { CA: [-120.3, 37.6], NV: [-116.9, 39.6], UT: [-111.4, 39.4], AZ: [-111.4, 34.6] };

// Selected federal sites: military installations, VA medical centers,
// federal prisons, federal buildings and land-management facilities.
const SITES = [
  // Nevada
  ["Nellis AFB", -115.03, 36.24],
  ["Creech AFB", -115.67, 36.59],
  ["VA Southern Nevada", -115.16, 36.29],
  ["Lloyd D. George Federal Courthouse", -115.15, 36.17],
  ["Hoover Dam", -114.74, 36.02],
  ["Nevada National Security Site", -116.0, 36.66],
  ["Tonopah Test Range", -116.78, 38.06],
  ["NAS Fallon", -118.7, 39.42],
  ["Hawthorne Army Depot", -118.6, 38.53],
  ["Reno VA Medical Center", -119.8, 39.53],
  // Utah
  ["Hill AFB", -111.97, 41.12],
  ["IRS Ogden Campus", -111.97, 41.2],
  ["Salt Lake City VA", -111.84, 40.75],
  ["Salt Lake City Federal Building", -111.89, 40.76],
  ["Tooele Army Depot", -112.33, 40.55],
  ["Dugway Proving Ground", -112.94, 40.19],
  ["Zion National Park", -113.03, 37.3],
  ["Arches National Park", -109.59, 38.73],
  // Arizona
  ["Luke AFB", -112.38, 33.54],
  ["Phoenix VA", -112.07, 33.49],
  ["FCI Phoenix", -112.08, 33.83],
  ["Gila Bend Air Force Auxiliary Field", -112.72, 32.88],
  ["Davis-Monthan AFB", -110.88, 32.17],
  ["Tucson VA", -110.97, 32.18],
  ["USP Tucson", -110.95, 32.08],
  ["Fort Huachuca", -110.35, 31.55],
  ["FCI Safford", -109.67, 32.78],
  ["MCAS Yuma", -114.61, 32.66],
  ["Yuma Proving Ground", -114.4, 33.0],
  ["Prescott VA", -112.45, 34.55],
  ["Grand Canyon National Park", -112.14, 36.06],
  ["USGS Flagstaff", -111.66, 35.2],
  // Southern California
  ["Camp Pendleton", -117.39, 33.38],
  ["Naval Base San Diego", -117.12, 32.68],
  ["NAS North Island", -117.2, 32.7],
  ["MCAS Miramar", -117.14, 32.87],
  ["San Diego VA", -117.24, 32.88],
  ["Edwards AFB", -117.88, 34.91],
  ["NAWS China Lake", -117.68, 35.65],
  ["Fort Irwin", -116.68, 35.26],
  ["MCLB Barstow", -116.99, 34.86],
  ["MCAGCC Twentynine Palms", -116.06, 34.23],
  ["March ARB", -117.26, 33.88],
  ["Loma Linda VA", -117.26, 34.05],
  ["NSWC Corona", -117.57, 33.88],
  ["FCC Victorville", -117.35, 34.62],
  ["West Los Angeles VA", -118.45, 34.05],
  ["Long Beach VA", -118.12, 33.78],
  ["Los Angeles AFB", -118.38, 33.92],
  ["FCI Terminal Island", -118.27, 33.73],
  ["MDC Los Angeles", -118.24, 34.05],
  ["NWS Seal Beach", -118.07, 33.74],
  ["Naval Base Ventura County", -119.21, 34.16],
  ["Vandenberg SFB", -120.57, 34.73],
  ["FCC Lompoc", -120.5, 34.68],
];

const HUBS = [
  ["Las Vegas", -115.14, 36.17],
  ["Phoenix", -112.07, 33.45],
  ["Los Angeles", -118.24, 34.05],
  ["Salt Lake City", -111.89, 40.76],
  ["San Diego", -117.16, 32.72],
  ["Tucson", -110.97, 32.22],
];

const RADIUS_MI = 100;
const CYCLE_MS = 4500;

const LON0 = -124.6;
const LAT0 = 42.2;
const K = 100;
const COS = Math.cos((36 * Math.PI) / 180);
const project = ([lon, lat]) => [(lon - LON0) * K * COS, (LAT0 - lat) * K];
const W = Math.round((-108.8 - LON0) * K * COS);
const H = Math.round((LAT0 - 31.1) * K);
const R_UNITS = (RADIUS_MI / 69.0) * K;

function miles([lon1, lat1], [lon2, lat2]) {
  const r = Math.PI / 180;
  const a =
    Math.sin(((lat2 - lat1) * r) / 2) ** 2 +
    Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin(((lon2 - lon1) * r) / 2) ** 2;
  return 3958.8 * 2 * Math.asin(Math.sqrt(a));
}

function inside([x, y], poly) {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

const POLYS = Object.fromEntries(Object.entries(STATES).map(([k, p]) => [k, p.map(project)]));
const polyPoints = (p) => p.map((q) => q.join(",")).join(" ");

const STEP = 20;
const DOTS = [];
for (let y = STEP / 2; y < H; y += STEP) {
  for (let x = STEP / 2; x < W; x += STEP) {
    if (Object.values(POLYS).some((p) => inside([x, y], p))) DOTS.push([x, y]);
  }
}

const SITE_PTS = SITES.map(([name, lon, lat]) => ({ name, ll: [lon, lat], xy: project([lon, lat]) }));
const HUB_DATA = HUBS.map(([name, lon, lat]) => {
  const list = SITE_PTS.map((s) => ({ name: s.name, d: miles([lon, lat], s.ll) }))
    .filter((s) => s.d <= RADIUS_MI)
    .sort((a, b) => a.d - b.d)
    .map((s) => s.name);
  return { name, xy: project([lon, lat]), list, near: new Set(list) };
});
const SHOW = 5;

export default function SouthwestMap() {
  const [hub, setHub] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setHub((h) => (h + 1) % HUB_DATA.length), CYCLE_MS);
    return () => clearInterval(id);
  }, []);

  const active = HUB_DATA[hub];
  const [hx, hy] = active.xy;

  return (
    <figure className="hm-swmap">
      <div className="hm-swmap-readout" aria-live="polite" key={active.name}>
        <span className="hm-swmap-kicker">Within {RADIUS_MI} miles of</span>
        <strong>{active.name}</strong>
        <ul>
          {active.list.slice(0, SHOW).map((n) => (
            <li key={n}>{n}</li>
          ))}
          {active.list.length > SHOW && <li className="hm-swmap-more">+{active.list.length - SHOW} more on the map</li>}
        </ul>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Map of selected federal sites across Nevada, Arizona, Southern California and Utah">
        <defs>
          <radialGradient id="hm-swmap-glow">
            <stop offset="0" stopColor="#ff5a3c" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ff5a3c" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="hm-swmap-zone">
            <stop offset="0" stopColor="#d84a30" stopOpacity="0.02" />
            <stop offset="0.85" stopColor="#d84a30" stopOpacity="0.1" />
            <stop offset="1" stopColor="#d84a30" stopOpacity="0.18" />
          </radialGradient>
        </defs>

        <g className="hm-swmap-dots">
          {DOTS.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4" />
          ))}
        </g>
        <g className="hm-swmap-borders">
          {Object.entries(POLYS).map(([k, p]) => (
            <polygon key={k} points={polyPoints(p)} />
          ))}
        </g>
        <g className="hm-swmap-labels">
          {Object.entries(LABELS).map(([k, ll]) => {
            const [x, y] = project(ll);
            return (
              <text key={k} x={x} y={y}>
                {k}
              </text>
            );
          })}
        </g>

        <g key={active.name} className="hm-swmap-radius" transform={`translate(${hx} ${hy})`}>
          <circle className="hm-swmap-zone" r={R_UNITS} fill="url(#hm-swmap-zone)" />
          <circle className="hm-swmap-edge" r={R_UNITS} />
        </g>

        <g className="hm-swmap-sites">
          {SITE_PTS.map(({ name, xy: [x, y] }, i) => {
            const on = active.near.has(name);
            return (
              <g
                key={name}
                className={`hm-swmap-site${on ? " is-on" : ""}`}
                transform={`translate(${x} ${y})`}
                style={{ "--d": `${(i % 12) * 0.05}s` }}
              >
                <title>{name}</title>
                <circle className="hm-swmap-halo" r="58" fill="url(#hm-swmap-glow)" />
                <circle className="hm-swmap-ring" r="19" />
                <circle className="hm-swmap-core" r="17" />
              </g>
            );
          })}
        </g>

        <g className="hm-swmap-hub" transform={`translate(${hx} ${hy})`}>
          <circle r="13" />
          <text x="24" y="-22">
            {active.name}
          </text>
        </g>
      </svg>

      <figcaption>
        Selected military installations, VA medical centers, federal prisons,
        federal buildings and land-management sites. Straight-line distance.
      </figcaption>
    </figure>
  );
}
