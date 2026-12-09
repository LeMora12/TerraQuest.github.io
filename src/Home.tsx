import {
  attributes,
  missions,
  Bar,
  HeroCard,
  Icon,
  Intro,
  Tag,
  type Notice,
} from "./UI";
import { storeLinks } from "./settings";

function Progression() {
  return (
    <section className="band">
      <div className="wrap">
        <Intro
          eyebrow="Sistema de habilidades y estadísticas"
          title="Tu Cuerpo es Tu Personaje: Estadísticas Reales y Desbloqueos"
        >
          En TerraQuest los niveles no se compran ni son ficticios. Tu fuerza de
          piernas, tu capacidad de VO2 max y tu preparación funcional son las
          llaves para habilitar cumbres catalogadas como 'Jefes Finales'.
        </Intro>
        <div className="split wide-right">
          <div className="inset attr">
            <div className="flex flex-wrap items-center justify-between gap-1">
              <h3>Atributos de Supervivencia</h3>
              <Tag>Rango clase: Explorador</Tag>
            </div>
            {attributes.map(([a, b, n, d, ic, t]) => (
              <div className="attr-row" key={a}>
                <div className="flex justify-between gap-2">
                  <b className="inline-flex items-center gap-2">
                    <Icon name={ic} size={15} />
                    {a} ({b})
                  </b>
                  <b>Nv. {n}/25</b>
                </div>
                <Bar value={Number(n) * 4} tone={t} />
                <p>{d}</p>
              </div>
            ))}
            <a className="field-link" href="/mecanicas">
              <Icon name="shield" /> Requisito para Boss Final: Volcán Cotopaxi
            </a>
          </div>
          <div className="stack">
            <div className="inset">
              <h3>♢　Armadura Física Previa: Side-Quests en Casa</h3>
              <p>
                Completa micro-rutinas funcionales de 15 minutos diseñadas para
                ganar puntos de armadura articular.
              </p>
            </div>
            {missions.map(([tag, s, title, d, xp, reward, ic]) => (
              <a className="mission panel" href="/mecanicas#misiones" key={tag}>
                <div className="ico">
                  <Icon name={ic} />
                </div>
                <div>
                  <small>
                    {tag} · {s}
                  </small>
                  <h4>{title}</h4>
                  <p>{d}</p>
                </div>
                <div className="mission-reward">
                  <b>{xp}</b>
                  {reward && <span>{reward}</span>}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
function CommunitySection() {
  return (
    <section className="band">
      <div className="wrap split equal">
        <div>
          <h2>Gremios y expediciones en grupo</h2>
          {[
            [
              "people",
              "Parties y Gremios de Senderistas Locales",
              "Conéctate con una party para coordinar salidas grupales.",
            ],
            [
              "medal",
              "Raids Comunitarias y Dorsales Digitales",
              "Eventos de trail organizados con cronometraje y dorsales digitales.",
            ],
          ].map(([ic, t, d]) => (
            <div className="feature" key={t}>
              <div className="ico">
                <Icon name={ic} />
              </div>
              <div>
                <h4>{t}</h4>
                <p>{d}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="stack self-center">
          <article className="panel padded">
            <small>Próxima raid comunitaria</small>
            <div className="feature">
              <div className="level">
                <Icon name="flag" />
              </div>
              <div>
                <a href="/comunidad#raids">
                  <h3>Travesía Integral de los 3 Picos</h3>
                </a>
                <p>
                  24 km · +1,480 m desnivel · 34 expedicionarios confirmados
                </p>
              </div>
            </div>
            <div className="avatars">
              <i>GH</i>
              <i>MR</i>
              <i>AL</i>
              <i>+31</i>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
export function Download({ notice }: { notice: Notice }) {
  return (
    <section id="descarga" className="download-band tint">
      <div className="wrap">
        <div className="download-box">
          <Tag>Acceso temprano · Expediciones 2026</Tag>
          <h2>Tu expedición comienza hoy.</h2>
          <p>
            Únete a la mayor comunidad de corredores y montañistas de
            Latinoamérica. Explora los senderos, elige tu próxima misión y sigue tu progreso.
          </p>
          <div className="flex flex-wrap gap-4 mt-9">
            {(["App Store", "Google Play"] as const).map((name) => {
              const content = (
                <>
                  <Icon name="download" />
                  <span>
                    <small>
                      {storeLinks[name] ? "Disponible en" : "Versión beta"}
                    </small>
                    {name}
                  </span>
                </>
              );
              return storeLinks[name] ? (
                <a
                  key={name}
                  className="btn amber store"
                  href={storeLinks[name]}
                >
                  {content}
                </a>
              ) : (
                <button
                  key={name}
                  className="btn amber store"
                  onClick={() =>
                    notice(
                      name,
                      "La descarga de la beta estará disponible aquí cuando TerraQuest publique su enlace oficial.",
                    )
                  }
                >
                  {content}
                </button>
              );
            })}
          </div>
          <div className="perks">
            <span>✓　100% Gratuito en Fase Beta</span>
            <span>♧　Bajo consumo de batería</span>
            <span>♢　Datos cifrados en local</span>
          </div>
        </div>
      </div>
    </section>
  );
}
export default function Home({ notice }: { notice: Notice }) {
  return (
    <>
      <section className="home-hero">
        <div className="wrap hero-grid">
          <div>
            <h1>
              Convierte cada sendero de Latinoamérica en tu próxima{" "}
              <span className="mission-emphasis">misión RPG</span>.
            </h1>
            <p className="lead">
              Explora mapas sin conexión, completa misiones y comparte tus rutas con la comunidad de trail running y senderismo.
            </p>
            <div className="badges">
              {[
                ["offline", "Modo Offline 100% Funcional"],
                ["mountain", "Senderos de Honduras"],
                ["flag", "Misiones de expedición"],
              ].map(([ic, t]) => (
                <span key={ic}>
                  <Icon name={ic} size={16} />
                  {t}
                </span>
              ))}
            </div>
            <div className="actions">
              <a className="btn amber" href="#descarga">
                Descargar la Beta Gratuita
              </a>
              <a className="btn dark" href="/mapa">
                <Icon name="compass" /> Ver Cómo Funciona el Mapa
              </a>
            </div>
            <div className="stats">
              {[
                ["4", "Senderos de Honduras"],
                ["2", "Parques nacionales"],
                ["GPX", "Recorridos descargables"],
              ].map(([n, s]) => (
                <div key={n}>
                  <strong>{n}</strong>
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>
          <HeroCard />
        </div>
      </section>
      <Progression />
      <CommunitySection />
      <Download notice={notice} />
    </>
  );
}
