import { Bar, Icon, Intro, Tag, type Notice } from "./UI";
const quests = [
  [
    "Misión de exploración",
    "Pico Bonito",
    "Cascada El Bejuco",
    "Sigue el recorrido del mapa desde el inicio del sendero hasta el punto final de la cascada.",
    "+250 XP",
  ],
  [
    "Misión sendero",
    "Impacto ecológico",
    "Leave No Trace: Recolección Geotagged en Sendero",
    "Recolección y reporte fotográfico de residuos durante tu recorrido.",
    "+200 XP",
  ],
];
export default function Rpg({ notice }: { notice: Notice }) {
  return (
    <>
      <div className="sub-hero">
        <div className="wrap">
          <Tag>Mecánicas RPG</Tag>
          <h1>Misiones e insignias de exploración</h1>
          <div className="intro-row">
            <p>Completa misiones en el sendero para ganar experiencia y desbloquear insignias.</p>
            <a href="#misiones" className="btn amber">
              <Icon name="flag" /> Ver misiones de sendero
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
        <section id="misiones" className="sub-section">
          <Intro
            eyebrow="Expediciones"
            title="Misiones de sendero"
          />
          <div className="split equal">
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
        <div className="sync">
          <div>
            <b>Encuentra un gremio para tu próxima expedición</b>
          </div>
          <a className="btn amber" href="/comunidad">
            Ver gremios
          </a>
        </div>
      </div>
    </>
  );
}
