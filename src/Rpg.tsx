import { attributes, Bar, Icon, Intro, Tag, type Notice } from "./UI";
const quests = [
  [
    "15 minutos",
    "Biomecánica",
    "Fortalecimiento de Rodilla y Tendón Rotuliano",
    "Sentadillas excéntricas en cuña declinada y puentes tibiales.",
    "+80 XP",
  ],
  [
    "20 minutos",
    "Potencia",
    "Isometría de Cuádriceps y Step-ups de Montaña",
    "Wall-sits y subidas a banco que imitan escalones de roca volcánica.",
    "+120 XP",
  ],
  [
    "Misión sendero",
    "Impacto ecológico",
    "Leave No Trace: Recolección Geotagged en Sendero",
    "Recolección y reporte fotográfico de residuos durante tu salida de trote.",
    "+200 XP",
  ],
];
export default function Rpg({ notice }: { notice: Notice }) {
  return (
    <>
      <div className="sub-hero">
        <div className="wrap">
          <Tag>Biometría fuera de red // Motor RPG v2.4</Tag>{" "}
          <Tag tone="mint">Protocolo fisiológico</Tag>
          <h1>Tu Cuerpo es Tu Personaje: Progresión y Árbol de Habilidades</h1>
          <div className="intro-row">
            <p>
              En los Andes no hay barras de salud simuladas. Las cumbres son{" "}
              <b>Jefes Finales</b> que exigen niveles biológicos reales: VO2 max
              certificado, umbral de lactato, desnivel acumulado y resiliencia
              articular.
            </p>
            <a href="#misiones" className="btn amber">
              <Icon name="flag" /> Comenzar Side-Quest de Hoy
            </a>
          </div>
        </div>
      </div>
      <div className="wrap subpage">
        <div className="split map-grid">
          <article className="panel padded">
            <div className="flex items-center flex-wrap gap-4">
              <img
                className="avatar-img"
                src="/assets/montanista.jpg"
                alt="Perfil de montañista"
              />
              <div>
                <h3>Mateo 'Cóndor' Silva</h3>
                <b>Montañista Andino</b>
                <small className="block">
                  Rango de gremio: Explorador de vanguardia
                </small>
              </div>
            </div>
            <div className="inset mt-8">
              <small>Puntos de expedición (XP)　3,420 / 4,000 XP</small>
              <Bar value={85.5} tone="amber" />
              <div className="mini-grid three">
                {[
                  ["VO2 max calc.", "54.2 ml/kg"],
                  ["Desnivel mes", "+11,480 m"],
                  ["Cargas excéntricas", "Óptimo (94%)"],
                ].map(([t, v]) => (
                  <div key={t}>
                    <small>{t}</small>
                    <b>{v}</b>
                  </div>
                ))}
              </div>
            </div>
          </article>
          <article className="panel padded">
            <h3>Insignias Tácticas</h3>
            {["Paso de Glaciar", "Guardián del Páramo", "Resistencia 50K"].map(
              (t) => (
                <div className="field flex gap-3 items-center" key={t}>
                  <Icon name="medal" />
                  <b>{t}</b>
                </div>
              ),
            )}
            <small>Próximo desbloqueo: Cresta de Viento (Nivel 15)</small>
          </article>
        </div>
        <section className="sub-section" id="atributos">
          <Intro
            eyebrow="Bio-métricas de terreno"
            title="Árbol de Atributos Físicos"
          />
          <div className="cards3">
            {attributes.map(([t, sub, n, d, ic, c]) => (
              <article key={t} className="panel padded">
                <div className="flex justify-between items-center">
                  <div className="ico dark">
                    <Icon name={ic} />
                  </div>
                  <Tag>Nivel {n} / 25</Tag>
                </div>
                <h3>{t}</h3>
                <small>{sub}</small>
                <p>{d}</p>
                <Bar value={Number(n) * 4} tone={c} />
              </article>
            ))}
          </div>
        </section>
        <section id="misiones" className="sub-section">
          <Intro
            eyebrow="Prescripción táctica diaria"
            title="Side-Quests de Armadura Física"
          />
          <div className="cards3">
            {quests.map(([time, tag, t, d, xp]) => (
              <article className="panel padded quest" key={t}>
                <div className="flex justify-between">
                  <small>{time}</small>
                  <Tag tone="mint">{tag}</Tag>
                </div>
                <h3>{t}</h3>
                <p>{d}</p>
                <div className="field">
                  <b>{xp}</b>
                </div>
                <button
                  className="btn pale w-full"
                  onClick={() =>
                    notice(
                      t,
                      <>
                        <p>{d}</p>
                        <p>
                          {time} · Recompensa de la misión: {xp}.
                        </p>
                      </>,
                    )
                  }
                >
                  Ver misión
                </button>
              </article>
            ))}
          </div>
        </section>
        <section className="panel padded sub-section">
          <Intro
            eyebrow="Mecanismo de desbloqueo táctico"
            title="Jefes de Cumbre"
          />
          <div className="split equal inset">
            <div>
              <img
                className="rounded-xl w-full"
                src="/assets/cotopaxi.jpg"
                alt="Volcán Cotopaxi, jefe de cumbre"
              />
              <p>
                Este estratovolcán activo domina la Cordillera Oriental. Revisa
                el perfil del jefe y las condiciones de desbloqueo del juego.
              </p>
            </div>
            <div>
              <small>Requisitos de seguridad fisiológica</small>
              {[
                ["Resistencia Hipóxica", "Nivel 14 / Requerido 20"],
                ["Fuerza de Ascenso", "Nivel 18 / Requerido 22"],
                ["Aclimatación Certificada", "Validada · Rucu Pichincha"],
              ].map(([t, d]) => (
                <div key={t} className="field">
                  <h4>{t}</h4>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <div className="sync">
          <div>
            <b>Convierte tu esfuerzo físico en estatus de gremio real</b>
          </div>
          <a className="btn amber" href="/comunidad">
            Ver gremios
          </a>
        </div>
      </div>
    </>
  );
}
