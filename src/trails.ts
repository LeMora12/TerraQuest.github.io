import { latLng, type LatLngTuple } from "leaflet";
import records from "./senderos.json";

export const trails = records.map((record) => {
  const points = record.positions.map(([lat, lon]): LatLngTuple => [lat, lon]);
  const marks: { km: number; position: LatLngTuple }[] = [];
  let meters = 0;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1],
      b = points[i];
    const segment = latLng(a).distanceTo(b);
    const nextKm = marks.length + 1;
    if (meters + segment >= nextKm * 1000) {
      const t = (nextKm * 1000 - meters) / segment;
      marks.push({
        km: nextKm,
        position: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t],
      });
    }
    meters += segment;
  }
  return {
    ...record,
    points,
    meters,
    minutes: Math.round((meters / 2700) * 60),
    marks,
    sheet: record.bounds.map(([lat, lon]): LatLngTuple => [lat, lon]) as [
      LatLngTuple,
      LatLngTuple,
    ],
  };
});
export type Trail = (typeof trails)[number];
export const distance = (meters: number) =>
  (meters / 1000).toLocaleString("es-HN", { maximumFractionDigits: 2 }) + " km";

export function downloadTrack(trail: Trail) {
  const gpx = document.implementation.createDocument(
    "http://www.topografix.com/GPX/1/1",
    "gpx",
    null,
  );
  const root = gpx.documentElement;
  root.setAttribute("version", "1.1");
  root.setAttribute("creator", "TerraQuest");
  function add(parent: Element, tag: string, text?: string) {
    const el = gpx.createElementNS(root.namespaceURI, tag);
    if (text) el.textContent = text;
    parent.appendChild(el);
    return el;
  }
  const track = add(root, "trk");
  add(track, "name", trail.name);
  add(
    track,
    "desc",
    "Trazado de OpenStreetMap, disponible bajo ODbL. " +
      trail.ways
        .map((id) => "https://www.openstreetmap.org/way/" + id)
        .join(" "),
  );
  const segment = add(track, "trkseg");
  for (const [lat, lon] of trail.points) {
    const p = add(segment, "trkpt");
    p.setAttribute("lat", String(lat));
    p.setAttribute("lon", String(lon));
  }
  const data = new Blob([new XMLSerializer().serializeToString(gpx)], {
    type: "application/gpx+xml",
  });
  const url = URL.createObjectURL(data);
  const link = document.createElement("a");
  link.href = url;
  link.download = trail.id + ".gpx";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
