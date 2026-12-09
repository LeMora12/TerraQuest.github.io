import { useEffect, useRef, useState, type ReactNode } from "react";

export const modules = [
  ["/mapa", "Mundo & Mapa Dinámico"],
  ["/mecanicas", "Mecánicas RPG"],
  ["/comunidad", "Comunidad & Raids"],
] as const;

const paths: Record<string, string> = {
  mountain: "M2 19l7-11 4 6 2-3 7 8H2ZM7 12l2 2 2-2",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  offline: "M3 3l18 18M7 7a5 5 0 0 0-1 9h8M12 5a6 6 0 0 1 6 5 4 4 0 0 1 2 7",
  radio:
    "M8 8a6 6 0 0 0 0 8M5 5a10 10 0 0 0 0 14M16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14M12 10v4",
  compass: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM15.5 8.5l-2 5-5 2 2-5z",
  arrow: "M5 19 19 5M7 5h12v12",
  box: "M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10",
  shield: "M12 2l8 3v6c0 6-8 11-8 11S4 17 4 11V5z",
  flag: "M5 22V3h13l-2 4 2 4H5",
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "M5 5l14 14M19 5 5 19",
  download: "M12 2v13l-5-5m5 5 5-5M4 16v5h16v-5",
  activity: "M2 12h5l3-8 4 16 3-8h5",
  pin: "M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0ZM14 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
  people:
    "M15 21v-3a5 5 0 0 0-10 0v3M13 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0M17 5a3 3 0 0 1 0 6m1 3c3 0 4 3 4 6",
  medal: "M8 2h8v9l-4 3-4-3zM12 14v7l-3-2-3 2 2-8m5 1 4 7 1-4 3-1-5-5",
  leaf: "M21 3C8 2 3 8 4 15c2 7 12 7 15-3zM3 21l12-12",
  layers: "M2 8l10-6 10 6-10 6zM2 13l10 6 10-6M2 17l10 6 10-6",
  check: "M3 12l6 6L21 5",
  target: "M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM12 1v4M12 19v4M1 12h4m14 0h4",
};
export function Icon({ name, size = 18 }: { name: string; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name] || paths.compass} />
    </svg>
  );
}
export type Notice = (title: string, body: ReactNode) => void;
export function Dialog({
  item,
  close,
}: {
  item: { title: string; body: ReactNode } | null;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (item && !ref.current?.open) ref.current?.showModal();
  }, [item]);
  return (
    <dialog
      ref={ref}
      onClose={close}
      aria-labelledby="dialog-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      {item && (
        <div className="p-7">
          <div className="flex items-start justify-between gap-5">
            <h2 id="dialog-title">{item.title}</h2>
            <button
              className="iconbtn"
              aria-label="Cerrar"
              onClick={() => ref.current?.close()}
            >
              <Icon name="close" />
            </button>
          </div>
          <div className="dialog-body">{item.body}</div>
          <button
            className="btn dark mt-5"
            onClick={() => ref.current?.close()}
          >
            Entendido
          </button>
        </div>
      )}
    </dialog>
  );
}
export function Header({ page }: { page: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-head">
      <div className="header-inner">
        <a href="/" className="brand">
          TerraQuest
          <small>
            EXPEDITION
            <br />
            ENGINE
          </small>
        </a>
        <nav
          className={open ? "nav open" : "nav"}
          id="main-nav"
          aria-label="Navegación principal"
        >
          {modules.map(([href, label]) => (
            <a
              key={href}
              href={href}
              aria-current={page === href ? "page" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <a className="btn amber head-download" href="/#descarga">
          Descargar App
        </a>
        <button
          className="menu-btn iconbtn"
          aria-controls="main-nav"
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <a className="brand" href="/">
              TerraQuest
            </a>
            <p>
              Plataforma táctica de expedición y navegación fuera de red para
              trail runners y montañistas de Latinoamérica. Cartografía dinámica
              y progreso gamificado.
            </p>
            <small>GRID LATAM 2026　 OFFLINE READY</small>
          </div>
          {(
            [
              [
                "Módulos",
                [
                  ["Mundo & Cartografía", "/mapa"],
                  ["Mecánicas RPG", "/mecanicas"],
                  ["Raids y Gremios", "/comunidad"],
                ],
              ],
              [
                "Expediciones",
                [
                  ["Eventos y dorsales", "/comunidad#raids"],
                  ["Descargas Mobile", "/#descarga"],
                ],
              ],
              [
                "En el terreno",
                [
                  ["Misiones diarias", "/mecanicas#misiones"],
                  ["Gremios locales", "/comunidad#gremios"],
                ],
              ],
            ] as [string, string[][]][]
          ).map(([title, links]) => (
            <div key={title}>
              <h3>{title}</h3>
              {links.map(([s, url]) => (
                <a key={s} href={url}>
                  {s}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="foot-end">
          <span>
            © 2026 Grupo #4 TerraQuest. Todos los derechos reservados.
          </span>
          <small>Sistema táctico TerraQuest v2.4</small>
        </div>
      </div>
    </footer>
  );
}
export function Intro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="intro">
      <small>{eyebrow}</small>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}
export function Bar({
  value,
  tone = "forest",
}: {
  value: number;
  tone?: string;
}) {
  return (
    <div className={"bar " + tone}>
      <span style={{ width: value + "%" }} />
    </div>
  );
}
export function Tag({
  children,
  tone = "",
}: {
  children: ReactNode;
  tone?: string;
}) {
  return <span className={"tag " + tone}>{children}</span>;
}
export function HeroCard() {
  return (
    <article className="route-card">
      <div className="flex items-center gap-3">
        <div className="level">
          14<b>✓</b>
        </div>
        <div className="grow">
          <strong>Nivel 14 - Montañista Andino</strong>
          <small className="block">Gremio: Los Halcones del Rucu</small>
        </div>
        <Tag tone="blue">GPS Fix Lock</Tag>
      </div>
      <div className="flex justify-between gap-2 mt-5 mb-1">
        <small>Expedición rumbo a nivel 15</small>
        <small>3,420 / 4,000 XP</small>
      </div>
      <Bar value={85.5} tone="teal" />
      <a href="/mapa" aria-label="Explorar el sendero Cascada El Bejuco">
        <img
          src="/assets/vista-el-bejuco.jpg"
          className="route-img"
          alt="Recorrido de la Cascada El Bejuco en el Parque Nacional Pico Bonito."
        />
      </a>
      <div className="grid grid-cols-2 gap-3">
        <div className="metric">
          <Icon name="mountain" />
          <div>
            <small>Cascada El Bejuco</small>
            <strong>2.37 km de ida</strong>
          </div>
        </div>
        <div className="metric">
          <Icon name="compass" />
          <div>
            <small>Tiempo estimado</small>
            <strong>53 min</strong>
          </div>
        </div>
      </div>
    </article>
  );
}
export const attributes = [
  [
    "Fuerza de Ascenso",
    "Piernas & Gemelos",
    "18",
    "Permite ascensos superiores a +1,200 m de desnivel acumulado continuo.",
    "mountain",
    "forest",
  ],
  [
    "Resistencia Hipóxica",
    "VO2 Max & Altura",
    "14",
    "Habilita misiones por encima de los 4,200 metros sobre el nivel del mar.",
    "layers",
    "teal",
  ],
  [
    "Agilidad de Core",
    "Técnica de Bajada",
    "21",
    "Estabilidad y control en pedregales y descensos empinados.",
    "activity",
    "sage",
  ],
];
export const missions = [
  [
    "Misión diaria",
    "Dificultad: Moderada",
    "Ascenso Técnico: Cerro El Chorro",
    "Completar 8.4 km con +550 m de ganancia antes del atardecer.",
    "+250 XP",
    "",
    "mountain",
  ],
  [
    "Armadura articular",
    "15 minutos en sala",
    "Side-Quest: Fortalecimiento de Rodilla & Tibial",
    "Isometría de cuádriceps, sentadilla búlgara y elevación de sóleo.",
    "+80 XP",
    "Protección articular",
    "shield",
  ],
  [
    "Misión verde",
    "Comunitario",
    "Leave No Trace: Recolector de Sendero",
    "Retira 3 residuos inorgánicos y valida con fotografía geolocalizada.",
    "+120 XP",
    "",
    "leaf",
  ],
];
