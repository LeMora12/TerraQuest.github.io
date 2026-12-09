import { lazy, Suspense, useState, type ReactNode } from "react";
import Home from "./Home";

import Rpg from "./Rpg";
import Community from "./Community";
import { Header, Footer, Dialog } from "./UI";

const MapPage = lazy(() => import("./MapPage"));

export default function TerraQuest({ page = "/" }: { page?: string }) {
  const [item, setItem] = useState<{ title: string; body: ReactNode } | null>(
    null,
  );
  const notice = (title: string, body: ReactNode) => setItem({ title, body });
  const views: Record<string, ReactNode> = {
    "/": <Home notice={notice} />,
    "/mapa": (
      <Suspense
        fallback={
          <p className="wrap subpage" role="status">
            Cargando cartografía…
          </p>
        }
      >
        <MapPage />
      </Suspense>
    ),
    "/mecanicas": <Rpg notice={notice} />,
    "/comunidad": <Community notice={notice} />,
  };
  return (
    <div className="terra">
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      <Header page={page} />
      <main id="contenido">
        {views[page] ?? (
          <section className="wrap band">
            <h1>Página no encontrada</h1>
            <a href="/" className="btn dark">
              Volver al inicio
            </a>
          </section>
        )}
      </main>
      <Footer />
      <Dialog item={item} close={() => setItem(null)} />
    </div>
  );
}
