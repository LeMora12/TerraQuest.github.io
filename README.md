# TerraQuest

Landing en español con React, TypeScript, Tailwind CSS y Vite. Edición local del sitio público TerraQuest.

## Ver la copia lista para abrir

La carpeta `dist` incluye la landing compilada. Con Node.js instalado, abre una terminal en esta carpeta y ejecuta `node ver-local.mjs`. Visita [la vista local](http://127.0.0.1:4173). Esta opción funciona sin instalar dependencias. Los mapas topográficos y los trazados de Honduras están incluidos en la carpeta. Presiona Ctrl+C en la terminal para cerrar el servidor.

## Editar y ejecutar en desarrollo

Usa Node.js 22.12 o posterior. Desde la carpeta que contiene `package.json`, ejecuta en PowerShell:

```powershell
npm.cmd install
npm.cmd run dev
```

Abre la dirección local que muestra Vite. Para preparar la versión de producción, ejecuta `npm.cmd run build`. Puedes comprobarla con `npm.cmd run preview`.

## Editar la landing

- `src/Home.tsx` contiene la portada, las misiones y la descarga.
- `src/MapPage.tsx`, `src/Rpg.tsx` y `src/Community.tsx` contienen los tres módulos.
- `src/UI.tsx` contiene la cabecera, la navegación, el pie y los componentes compartidos.
- `src/terraquest.css` contiene la paleta, la tipografía y las adaptaciones para móvil. Las utilidades de Tailwind se aplican en los componentes.
- `public/assets/` contiene los recortes de las maquetas.
- `src/settings.ts` permite configurar los enlaces reales de App Store y Google Play. Hasta configurarlos, los botones muestran la disponibilidad de la beta.

## Navegación

Las rutas son `/`, `/mapa`, `/mecanicas` y `/comunidad`. Para publicar esta edición de Vite en otro alojamiento, configura las rutas del sitio para servir `index.html` cuando no exista el archivo solicitado.

Los eventos y la telemetría de muestra reproducen la maqueta. La cartografía de Honduras incluye trazados peatonales de OpenStreetMap. Los recorridos se descargan en formato GPX.

## Cartografía de Honduras

Las cuatro rutas se encuentran en `src/senderos.json`. Incluye coordenadas en orden latitud-longitud, identificadores de las vías de OpenStreetMap y límites geográficos de cada lámina. Los trazados provienen de [OpenStreetMap](https://www.openstreetmap.org/copyright) y se distribuyen bajo ODbL 1.0. Los identificadores se conservan en la descarga GPX.

Las dos láminas topográficas en `public/assets/topografia-*.jpg` combinan sombreado y curvas cada 20 metros derivados del modelo de elevación [Terrain Tiles de Mapzen / USGS](https://registry.opendata.aws/terrain-tiles/) con hidrografía y caminos de OpenStreetMap. Están georreferenciadas en Web Mercator y se muestran con Leaflet. Para consultar un sector, selecciona su sendero y utiliza los controles de zoom, el arrastre o el gesto de pinza.

La longitud corresponde a la suma de las distancias entre puntos sucesivos del camino de ida. La duración usa una velocidad orientativa de 2,7 km/h. «Mi ubicación» solicita permiso al navegador y muestra la posición dentro de la lámina del sendero. La ubicación se procesa en el dispositivo.
