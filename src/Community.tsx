import { useState } from "react";
import { Bar, Icon, Intro, Tag, type Notice } from "./UI";
const raids = [
  [
    "picos",
    "Dificultad élite",
    "Raid de los 3 Picos - Travesía 24K",
    "Crestas técnicas y senderos volcánicos. Medalla de participación al completar el recorrido.",
    "24 km",
    "$32 USD",
    "Colombia",
    "+1,480 m D+",
  ],
  [
    "canon",
    "Dificultad maestro",
    "Ultra Trail del Cañón 50K",
    "Dorsal verificado en perfil y cuatro checkpoints tácticos en el bosque.",
    "50 km",
    "$65 USD",
    "México",
    "+2,920 m D+",
  ],
  [
    "luciernagas",
    "Iniciación & principiantes",
    "Nocturna de las Luciérnagas 10K",
    "Raid nocturno asistido con guías veteranos en escuadrones compactos.",
    "10 km",
    "$18 USD",
    "Ecuador",
    "+310 m D+",
  ],
];
const guilds = [
  [
    "Ecuador · Pichincha",
    "Los Halcones del Rucu",
    "Alta Montaña & Aclimatación",
    "142",
    "680 km",
    "28",
  ],
  [
    "Colombia · Cerros Orientales",
    "Trail Cóndores Bogotá",
    "Senderismo Táctico & Bosque",
    "318",
    "1,240 km",
    "22",
  ],
  [
    "México · Izta-Popo",
    "Paso de Cortés Runners",
    "Volcanes & Terreno Mixto",
    "205",
    "915 km",
    "31",
  ],
];
const heat = [
  [12, 48, 142, 168, 95, 42, 18, 6],
  [9, 35, 92, 136, 115, 61, 23, 11],
  [8, 41, 101, 121, 89, 32, 14, 4],
];
export default function Community({ notice }: { notice: Notice }) {
  const [filter, setFilter] = useState("Todos"),
    [place, setPlace] = useState(0);
  return (
    <>
      <div className="sub-hero">
        <div className="wrap">
          <Tag tone="mint">Módulo multijugador activo</Tag>{" "}
          <Tag>Protocolo RAID v2.8 · LATAM GRID</Tag>
          <div className="intro-row">
            <div>
              <h1 className="sm-h1">
                Expediciones Colectivas, Gremios y Raids Oficiales
              </h1>
              <p>
                Conéctate con montañistas y trail runners locales. Únete a
                gremios, coordina salidas seguras y compite por dorsales
                digitales en eventos masivos oficiales en América Latina.
              </p>
            </div>
            <div className="mini-grid three">
              {[
                ["Raids activos", "14"],
                ["Gremios LATAM", "86"],
                ["Km validados mes", "28,940"],
              ].map(([t, n]) => (
                <div key={t}>
                  <small>{t}</small>
                  <b>{n}</b>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="wrap subpage">
        <section id="raids">
          <div className="intro-row">
            <Intro
              eyebrow="Eventos masivos B2B2C"
              title="Marketplace de Raids Oficiales"
            >
              Eventos cronometrados con cupos limitados, dorsal telemático en
              app y recompensas auditadas por marcas colaboradoras.
            </Intro>
            <label className="filter">
              Filtrar por país
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                {["Todos", "Colombia", "México", "Ecuador"].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="cards3">
            {raids
              .filter((r) => filter === "Todos" || r[6] === filter)
              .map(([pic, tag, t, d, km, price, country, gain]) => (
                <article className="panel raid" key={t}>
                  <div className="raid-photo">
                    <img src={"/assets/" + pic + ".jpg"} alt={t} />
                    <Tag>{tag}</Tag>
                    <small>{gain}</small>
                  </div>
                  <div className="p-5 flex flex-col grow">
                    <h3>{t}</h3>
                    <p>{d}</p>
                    <div className="field">
                      <small>Ubicación　 {country}</small>
                      <br />
                      <small>Distancia　 {km}</small>
                    </div>
                    <small className="mt-auto">Inscripción + dorsal</small>
                    <b>{price}</b>
                    <button
                      className="btn amber mt-3"
                      onClick={() =>
                        notice(
                          t,
                          <>
                            <p>
                              {country} · {km} · {gain}
                            </p>
                            <p>{d}</p>
                            <p>
                              Inscripción de referencia: {price}. Este evento
                              corresponde a la maqueta y no recibe
                              inscripciones.
                            </p>
                          </>,
                        )
                      }
                    >
                      Consultar dorsal
                    </button>
                  </div>
                </article>
              ))}
          </div>
        </section>
        <section id="gremios" className="sub-section">
          <Intro
            eyebrow="Comunidades de terreno"
            title="Gremios Locales y Escuadrones"
          >
            Únete a una party organizada para compartir balizas de
            geolocalización, sincronizar entrenamientos y desbloquear
            bonificaciones colectivas.
          </Intro>
          <div className="cards3">
            {guilds.map(([area, t, d, n, km, l]) => (
              <article className="panel padded" key={t}>
                <Tag>{area}</Tag>
                <div className="feature">
                  <div className="ico dark">
                    <Icon name="mountain" />
                  </div>
                  <div>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </div>
                </div>
                <div className="mini-grid three">
                  <div>
                    <small>Miembros</small>
                    <b>{n}</b>
                  </div>
                  <div>
                    <small>Km limpios</small>
                    <b>{km}</b>
                  </div>
                  <div>
                    <small>Nivel avg</small>
                    <b>{l}</b>
                  </div>
                </div>
                <button
                  className="btn pale w-full mt-3"
                  onClick={() =>
                    notice(
                      t,
                      <>
                        <p>
                          {area} · {d}
                        </p>
                        <p>
                          El gremio de muestra reúne {n} miembros y un total de{" "}
                          {km} limpios. Las solicitudes se gestionarán desde la
                          app de TerraQuest.
                        </p>
                      </>,
                    )
                  }
                >
                  Ver ficha del gremio
                </button>
              </article>
            ))}
          </div>
        </section>
        <section className="sub-section split wide-left">
          <div className="panel padded">
            <small>Seguridad colectiva preventiva</small>
            <h3>Mapa de Calor Social & Horas Seguras</h3>
            <p>
              Franjas horarias de afluencia en los senderos de la comunidad.
            </p>
            <div className="tabs">
              {["Quebrada Vieja", "Cumbres del Ajusco", "Rucu Pichincha"].map(
                (s, i) => (
                  <button
                    key={s}
                    aria-pressed={place === i}
                    onClick={() => setPlace(i)}
                  >
                    {s}
                  </button>
                ),
              )}
            </div>
            <div className="heat">
              {heat[place].map((n, i) => (
                <div key={i}>
                  <b
                    style={{
                      background:
                        n > 99 ? "#db8b32" : n > 40 ? "#a2b49e" : "#e7e8df",
                    }}
                  >
                    {n}
                  </b>
                  <small>{String(i + 5).padStart(2, "0")}:00</small>
                </div>
              ))}
            </div>
          </div>
          <div className="panel padded">
            <Tag>Meta mensual</Tag>
            <h3>Kilómetros del gremio</h3>
            <p>
              Cada integrante suma sus recorridos a la meta mensual de 1,000 km.
            </p>
            <div className="field">
              <small>Progreso actual　785 / 1,000 km</small>
              <Bar value={78.5} tone="amber" />
            </div>
          </div>
        </section>
        <div className="sync">
          <div>
            <small>Portal organizadores B2B</small>
            <h3>¿Eres organizador de carreras locales o director de club?</h3>
            <p>Conoce las funciones de raids y dorsales de TerraQuest.</p>
          </div>
          <a className="btn amber" href="/#descarga">
            Ver la app
          </a>
        </div>
      </div>
    </>
  );
}
