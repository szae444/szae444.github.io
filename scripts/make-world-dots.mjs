import { writeFile } from "node:fs/promises";

const response = await fetch("https://raw.githubusercontent.com/johan/world.geo.json/master/countries.geo.json");
if (!response.ok) throw new Error(`World geometry: ${response.status}`);
const world = await response.json();

function contains(ring, x, y) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const a = ring[i], b = ring[j];
    if (((a[1] > y) !== (b[1] > y)) && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]) inside = !inside;
  }
  return inside;
}

const polygons = world.features.flatMap((feature) =>
  feature.geometry.type === "Polygon" ? [feature.geometry.coordinates] : feature.geometry.coordinates,
).map((rings) => {
  const xs = rings[0].map(([x]) => x);
  const ys = rings[0].map(([, y]) => y);
  return { rings, minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys) };
});

const dots = [];
for (let py = 13; py <= 219; py += 5.2) {
  const lat = 84 - (py - 13) * (143 / 206);
  for (let px = 11; px <= 669; px += 5.2) {
    const lon = -180 + (px - 11) * (360 / 658);
    const land = polygons.some(({ rings, minX, maxX, minY, maxY }) =>
      lon >= minX && lon <= maxX && lat >= minY && lat <= maxY && contains(rings[0], lon, lat) && !rings.slice(1).some((hole) => contains(hole, lon, lat))
    );
    if (land) dots.push(`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="1.35"/>`);
  }
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 230" fill="#9d9da1"><g>${dots.join("")}</g><circle cx="561" cy="114" r="3.5" fill="#ef725c"/><circle cx="561" cy="114" r="8" fill="none" stroke="#ef725c" stroke-width="1.4"/></svg>`;
await writeFile("public/brands/world-dots.svg", svg);
console.log(`${dots.length} land dots`);
