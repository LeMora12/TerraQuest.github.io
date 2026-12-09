import { useState } from "react";
import { Icon } from "./UI";
import TrailMap from "./TrailMap";
import { trails, distance, downloadTrack } from "./trails";
import "./trail-map.css";

export default function MapPage() {
  const [selected, setSelected] = useState(trails[0].id);
  const trail = trails.find((item) => item.id === selected) ?? trails[0];
  return (
    <div className="wrap expedition-page">
      <div className="expedition-layout">
        <section className="expedition-main">
          <div className="trail-heading-line">
            <span className="trail-eyebrow">Mapa de expedición</span>
            <label className="trail-picker">
              Elegir sendero
              <select
                aria-label="Elegir sendero hondureño"
                value={selected}
                onChange={(event) => setSelected(event.target.value)}
              >
                {trails.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <h1>{trail.name}</h1>
          <div className="trail-summary">
            <strong>
              {distance(trail.meters)} · {trail.minutes} min aprox.
            </strong>
            <p>Camino peatonal de ida · {trail.park}</p>
          </div>
          <TrailMap key={trail.id} trail={trail} />
          <button
            className="btn dark track-download"
            onClick={() => downloadTrack(trail)}
          >
            <Icon name="download" />
            Descargar recorrido GPX
          </button>
        </section>
        <aside className="trail-directory">
          <h2>Senderos de Honduras</h2>
          <div
            className="trail-options"
            role="group"
            aria-label="Senderos de Honduras"
          >
            {trails.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected === item.id}
                onClick={() => setSelected(item.id)}
              >
                <span>
                  <strong>{item.name}</strong>
                  <small>
                    {item.park} · {item.department}
                  </small>
                </span>
                <span className="trail-option-length">
                  {distance(item.meters)}
                </span>
              </button>
            ))}
          </div>
          <div className="trail-reading">
            <h3>Cómo leer el recorrido</h3>
            <p>
              El punto 1 marca el inicio y el 2, el final. Las etiquetas blancas
              indican kilómetros desde la salida.
            </p>
            <p>
              La duración estima un paso de 2,7 km/h y puede variar con el
              desnivel y el estado del sendero.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
