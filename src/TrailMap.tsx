import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Icon } from "./UI";
import { distance, type Trail } from "./trails";

export default function TrailMap({ trail }: { trail: Trail }) {
  const host = useRef<HTMLDivElement>(null);
  const instance = useRef<L.Map | null>(null);
  const userPoint = useRef<L.CircleMarker | null>(null);
  const reset = useRef<() => void>(() => {});
  const [message, setMessage] = useState("");
  const [locating, setLocating] = useState(false);

  useEffect(() => {
    if (!host.current) return;
    const sheet = L.latLngBounds(trail.sheet);
    const routeBounds = L.latLngBounds(trail.points);
    const map = L.map(host.current, {
      zoomControl: false,
      zoomAnimation: false,
      attributionControl: false,
      scrollWheelZoom: false,
      maxBounds: sheet,
      maxBoundsViscosity: 1,
      zoomSnap: 0.1,
      zoomDelta: 0.5,
      maxZoom: 19,
    });
    instance.current = map;
    const fit = () => {
      map.stop();
      map.invalidateSize();
      const floor = map.getBoundsZoom(sheet, true);
      map.setMinZoom(floor);
      map.fitBounds(routeBounds, {
        padding: [32, 34],
        animate: false,
        maxZoom: 17,
      });
    };
    reset.current = fit;
    fit();
    const image = L.imageOverlay(trail.image, sheet, {
      alt: "Relieve y curvas de nivel de " + trail.park,
      interactive: false,
    }).addTo(map);
    image.on("error", () =>
      setMessage("No se pudo cargar el relieve. Vuelve a abrir el mapa."),
    );
    L.polyline(trail.points, {
      color: "#fff4bf",
      weight: 8,
      opacity: 0.88,
      interactive: false,
    }).addTo(map);
    L.polyline(trail.points, {
      color: "#994810",
      weight: 5.2,
      opacity: 1,
      interactive: false,
    }).addTo(map);
    for (const [i, p] of [
      trail.points[0],
      trail.points[trail.points.length - 1],
    ].entries()) {
      const label = i === 0 ? "Inicio del recorrido" : "Final del recorrido";
      const marker = L.marker(p, {
        title: label,
        alt: label,
        icon: L.divIcon({
          className: "trail-checkpoint",
          html: String(i + 1),
          iconSize: [28, 32],
          iconAnchor: [14, 31],
        }),
      });
      marker
        .addTo(map)
        .bindPopup(label + " · " + (i === 0 ? "0 km" : distance(trail.meters)));
    }
    trail.marks
      .filter((m) => trail.meters - m.km * 1000 > 75)
      .forEach((m) => {
        L.marker(m.position, {
          interactive: false,
          keyboard: false,
          icon: L.divIcon({
            className: "trail-km",
            html: m.km + " km",
            iconSize: [38, 18],
            iconAnchor: [19, -7],
          }),
        }).addTo(map);
      });
    L.control
      .zoom({
        position: "topright",
        zoomInTitle: "Acercar mapa",
        zoomOutTitle: "Alejar mapa",
      })
      .addTo(map);
    L.control
      .scale({ imperial: false, position: "bottomleft", maxWidth: 83 })
      .addTo(map);
    const observer = new ResizeObserver(fit);
    observer.observe(host.current);
    return () => {
      observer.disconnect();
      instance.current = null;
      userPoint.current = null;
      map.remove();
    };
  }, [trail]);

  function locate() {
    const map = instance.current;
    if (!map || locating) return;
    if (!navigator.geolocation) {
      setMessage("Este navegador no ofrece ubicación.");
      return;
    }
    setLocating(true);
    setMessage("Buscando tu ubicación…");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        if (instance.current !== map) return;
        setLocating(false);
        const point = L.latLng(pos.coords.latitude, pos.coords.longitude);
        if (!L.latLngBounds(trail.sheet).contains(point)) {
          setMessage("Tu ubicación está fuera del área de este sendero.");
          return;
        }
        userPoint.current?.remove();
        userPoint.current = L.circleMarker(point, {
          radius: 7,
          color: "#fff",
          weight: 3,
          fillColor: "#2974bd",
          fillOpacity: 1,
        })
          .addTo(map)
          .bindTooltip("Tu ubicación");
        map.panTo(point);
        setMessage("Ubicación actualizada.");
      },
      (err) => {
        if (instance.current !== map) return;
        setLocating(false);
        setMessage(
          err.code === 1
            ? "El navegador no tiene permiso para mostrar tu ubicación."
            : "No se pudo obtener tu ubicación.",
        );
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 },
    );
  }
  return (
    <>
      <div className="trail-map-shell">
        <div
          ref={host}
          className="trail-canvas"
          role="region"
          aria-label={"Mapa topográfico de " + trail.name}
        />
        <button
          className="trail-reset"
          onClick={() => reset.current()}
          title="Ver recorrido completo"
          aria-label="Ver recorrido completo"
        >
          <Icon name="compass" size={19} />
        </button>
      </div>
      <div className="trail-legend">
        <span>
          <i className="legend-line" />
          Recorrido
        </span>
        <span>
          <b>1</b>Punto de control
        </span>
        <button type="button" onClick={locate} disabled={locating}>
          <i className="legend-position" />
          {locating ? "Localizando…" : "Mi ubicación"}
        </button>
      </div>
      {message && (
        <p className="trail-location-status" role="status">
          {message}
        </p>
      )}
      <p className="trail-credit">
        Curvas de nivel cada 20 m ·{" "}
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noreferrer"
        >
          © OpenStreetMap
        </a>{" "}
        · Relieve{" "}
        <a
          href="https://registry.opendata.aws/terrain-tiles/"
          target="_blank"
          rel="noreferrer"
        >
          Mapzen / USGS
        </a>
      </p>
    </>
  );
}
