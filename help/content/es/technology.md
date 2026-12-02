---
title: Cómo funciona <em>técnicamente.</em>
nav: Tecnología
eyebrow: Bajo el capó
icon: i-code
topnav: yes
summary: Fuentes de datos, cálculo de los 3 metros, OAuth, subida, seguridad.
description: Cómo está construida Hydranten Jäger: una app web sin servidor propio, datos de hidrantes de OpenFireMap y Overpass, el desplazamiento de 3 metros, OAuth 2.0 con PKCE, subida a OpenStreetMap, seguridad y privacidad.
lead: Para quienes quieren saber qué ocurre al pulsar un botón. En resumen, todo funciona en el navegador. Los datos se guardan directamente en OpenStreetMap; no tenemos un servidor propio que almacene tus datos.
order: 9
---

## Vista general {#ueberblick}

:::diagram architecture
La app funciona íntegramente en el navegador. Se comunica directamente con OpenStreetMap, las fuentes de datos del mapa y los servidores de teselas. No hay un servidor de Hydranten Jäger que almacene datos de los usuarios.
:::

- **No tenemos backend propio.** hydrantenjaeger.de solo sirve archivos estáticos (GitHub Pages). Todo lo demás ocurre en el navegador.
- **Los datos pertenecen a OpenStreetMap.** Lo que introduces se guarda directamente en el mapa libre del mundo, con la [Open Database License](https://www.openstreetmap.org/copyright).
- **Código abierto.** El código completo está en [GitHub](https://github.com/FrnkMrz/hydranten-app) (licencia MIT).

## La aplicación web {#web-app}

| Componente | Para qué sirve |
| --- | --- |
| **JavaScript Vanilla** (módulos ES) | Toda la app, sin framework. Es ligera y carga rápido. |
| **Vite** | Servidor de desarrollo y compilación para producción. |
| **Tailwind CSS** | Estilos. |
| **Leaflet** | Los mapas de la pantalla de inicio y del formulario. |
| **vite-plugin-pwa / Workbox** | Service worker: permite abrir los archivos de la app sin conexión y muestra avisos de actualización. |
| **geolib** | Cálculo geodésico del desplazamiento de 3 metros. |
| **piexifjs** | Escribe la posición GPS en los datos EXIF de la foto guardada. |
| **pmtiles** y teselas vectoriales | Lee el conjunto regional de hidrantes y el mapa de OpenFireMap. |
| **MapLibre GL** | Dibuja el mapa base de OpenFireMap como mapa vectorial (WebGL). |

La app es una **aplicación web progresiva** (PWA). El service worker almacena la app (HTML, JavaScript, CSS e iconos) para que arranque rápido. Las teselas del mapa y los datos de hidrantes sí necesitan conexión. Una vez por hora, la app busca una versión nueva y pregunta antes de recargar, para no perder una aportación que hayas empezado.

## De dónde vienen los hidrantes {#daten-laden}

:::diagram loading
Primero se consulta el conjunto regional rápido y luego las actualizaciones en directo de Overpass. Fuera de esa región, la app consulta Overpass directamente.
:::

La app carga, desde el nivel de zoom 14, los puntos etiquetados `emergency=fire_hydrant`, `water_tank`, `suction_point` y `defibrillator` dentro de la zona visible del mapa.

:::steps
1. **Conjunto de datos regional:** si la zona está en Alemania, Austria, Suiza, Liechtenstein o Luxemburgo, la app lee los puntos de un archivo PMTiles generado por el [proceso de OpenFireMap](https://openfiremap.org/) (`pipeline.openfiremap.org`). El archivo se crea periódicamente a partir de OpenStreetMap. La app usa solicitudes HTTP Range para cargar solo las teselas necesarias, así el mapa aparece en unos cientos de milisegundos.
2. **Actualización en directo:** después, la app pregunta a Overpass solo por los puntos **más nuevos** que el conjunto (`newer:`). Estos sustituyen a los antiguos. Si falla la actualización, los datos regionales siguen visibles.
3. **Consulta directa a Overpass:** fuera de esa región, o si no se puede acceder al conjunto, todos los puntos vienen de Overpass.
:::

**Resistencia ante fallos de Overpass.** Los servidores públicos de Overpass suelen estar ocupados. Por eso la app alterna entre cuatro instancias: `overpass-api.de`, `lz4.overpass-api.de`, `z.overpass-api.de` y `overpass.kumi.systems`. Si hay errores de red, tiempos de espera agotados (12 s por solicitud), sobrecarga (429, 5xx) u otros errores HTTP, prueba con la siguiente. Un servidor que acaba de limitar las solicitudes se pausa entre 30 y 90 segundos. Solo se detiene inmediatamente ante un HTTP 400, porque una consulta mal formada fallaría en todos los servidores.

**Caché.** La app conserva en memoria durante tres minutos las zonas que ya ha cargado (hasta doce), para que pequeños desplazamientos del mapa no generen otra solicitud.

## El mapa base de OpenFireMap {#grundkarte}

El estilo predeterminado *OpenFireMap* es un mapa vectorial. La app carga un archivo PMTiles de `pipeline.openfiremap.org`, también solo para la zona visible, y lo dibuja con MapLibre sobre el mapa normal de OpenStreetMap. El estilo está pensado para emergencias: zonas tranquilas sin rojo, números de casa legibles desde lejos, flechas de sentido único, puentes, túneles, pasos a nivel y edificios importantes en una emergencia.

El mapa está disponible en Alemania, Austria y Suiza. Fuera de esa zona, o si falla el archivo, una solicitud Range o WebGL, el mapa de OpenStreetMap que hay debajo permanece visible. Los hidrantes no dependen de este mapa: siempre se muestran encima como puntos independientes.

## Cambios visibles al instante {#sofort-sichtbar}

Después de subir algo, Overpass y el conjunto regional tardan en reflejar el cambio. Para que sigas viendo enseguida el hidrante, la app guarda en el almacenamiento del navegador los puntos nuevos, modificados y borrados (`created_hydrants`, `updated_hydrants`, `deleted_hydrants`). Al dibujar el mapa superpone esta lista a los datos cargados. Esta técnica se llama **interfaz optimista**.

## El desplazamiento de 3 metros {#versatz}

:::diagram offset
El punto de partida es la ubicación GPS. La app avanza 3 metros en la dirección hacia la que miras y coloca allí el marcador.
:::

1. **Posición:** al pulsar el disparador, la app obtiene una ubicación nueva y precisa (`enableHighAccuracy`). Solo la acepta si tiene como máximo 20 segundos y una precisión de 40 metros.
2. **Dirección:** si el GPS proporciona una dirección de movimiento, la app la usa. Si no, utiliza la brújula: `deviceorientationabsolute` en Android y `webkitCompassHeading` en iPhone. Un filtro de paso bajo (factor 0,15) suaviza las lecturas inestables.
3. **Cálculo:** con `computeDestinationPoint` de geolib, la app calcula el punto situado a 3 metros en esa dirección, siguiendo el elipsoide terrestre y no un mapa plano.
4. **Sin dirección:** el marcador se queda en la posición GPS.

Después solo se puede mover el marcador unos 200 metros (±0,002°) desde esa posición, para evitar que se añadan a OpenStreetMap elementos lejanos.

## Inicio de sesión con OAuth 2.0 y PKCE {#anmeldung}

La app inicia sesión con el estándar **flujo de autorización OAuth 2.0 con PKCE**, recomendado para aplicaciones sin servidor propio:

:::steps
1. La app crea un **verificador de código** aleatorio y obtiene de él el **desafío de código** con SHA-256, además de un **estado** aleatorio para detectar respuestas falsificadas.
2. Te envía a `openstreetmap.org/oauth2/authorize` y solicita los permisos `read_prefs` (leer tu nombre) y `write_api` (modificar los datos del mapa).
3. Inicias sesión **en OpenStreetMap**. La app nunca ve tu contraseña.
4. OpenStreetMap te devuelve un código de un solo uso. La app comprueba el estado y canjea el código junto con el verificador por un token de acceso.
5. El token se guarda en el almacenamiento del navegador del móvil (`osm-auth`) y se renueva automáticamente antes de caducar.
:::

El identificador de cliente de la app es público. Con PKCE, eso es correcto y no supone un secreto.

## Subida a OpenStreetMap {#hochladen}

:::diagram upload
Cada subida es un pequeño conjunto de cambios independiente: abrirlo, escribir un punto y cerrarlo.
:::

Cada cambio usa la API OSM 0.6 en tres pasos:

1. **Abrir un conjunto de cambios** (`PUT /changeset/create`) con las etiquetas `created_by=Hydranten Jäger v<version>`, `comment` (por ejemplo, *«Adding Hydrant in Nürnberg via Hydranten Jäger»*) y `locale`. Antes, Nominatim obtiene el nombre del lugar mediante una consulta inversa y lo añade al comentario.
2. **Escribir el punto:** `PUT /node/create` para hidrantes nuevos. Al editar, `PUT /node/<id>` con la versión que la app leyó al abrirlo. Al borrar, `DELETE /node/<id>`.
3. **Cerrar el conjunto de cambios** (`PUT /changeset/<id>/close`).

Al editar, la app solo escribe las etiquetas que hayas cambiado. Si alguien modificó el punto entretanto (diferencia de versión, **409 Conflict**), no sobrescribe nada. Carga la versión actual, muestra qué ha cambiado desde la carga y tú decides: conservar el borrador o volver a cargar. Solo se puede mover un punto si la API OSM confirma que no pertenece a ninguna vía. Si no está claro, la posición sigue bloqueada. Antes de enviar, la app escapa todos los valores para XML y valida los ID de nodos y conjuntos de cambios antes de incorporarlos a una dirección.

## Qué etiquetas se escriben {#tags}

| Tipo en la app | Etiquetas |
| --- | --- |
| De columna | `emergency=fire_hydrant` + `fire_hydrant:type=pillar` |
| Subterráneo | `emergency=fire_hydrant` + `fire_hydrant:type=underground` |
| Mural | `emergency=fire_hydrant` + `fire_hydrant:type=wall` |
| Columna seca | `emergency=fire_hydrant` + `fire_hydrant:type=dry_hydrant` |
| Cisterna / depósito | `emergency=water_tank` |
| Punto de aspiración | `emergency=suction_point` |
| Desfibrilador | `emergency=defibrillator` |

Según el tipo y lo que introduzcas, se añaden estas etiquetas:

| Dato | Etiqueta | Valores |
| --- | --- | --- |
| Ubicación | `fire_hydrant:position` | `sidewalk`, `lane`, `parking_lane`, `green` |
| Diámetro | `fire_hydrant:diameter` | milímetros, por ejemplo `100` |
| Volumen (cisterna) | `water_tank:volume` | por ejemplo `100 m3` |
| Número | `ref` | texto libre |
| Fuente de agua | `water_source` | `main`, `groundwater`, `pond`, `lake`, `river`, `reservoir` |
| Placa (subterráneo) | `fire_hydrant:diameter:signed`, `ref:signed` | `yes` / `no` |
| Nota | `note` | texto libre |
| Datos del AED | `defibrillator:location`, `access`, `opening_hours`, `indoor`, `level`, `operator`, `phone`, `description`, `ref` | consulta [Desfibriladores](../aed/#angaben) |

Al editar, la app guarda solo las etiquetas que cambies. Las demás etiquetas del punto permanecen igual. Si un cambio de tipo elimina etiquetas, la app las muestra antes. En los desfibriladores, nunca borra etiquetas. Las etiquetas que usa la app también están en formato legible por máquina en el [archivo taginfo](/taginfo.json).

## Foto y EXIF {#foto}

La foto se obtiene de la imagen de la cámara mediante un elemento `<canvas>` y permanece en memoria como un blob. Nunca se transmite. Si guardas una copia, `piexifjs` escribe la posición del hidrante en los datos GPS EXIF del JPEG. En un móvil, la app la ofrece al menú de compartir (Web Share API); en un ordenador, inicia una descarga.

## Rango {#rang}

Para calcular el rango, la app pregunta a Overpass cuántos puntos etiquetados `emergency=fire_hydrant`, `suction_point` o `water_tank` fueron editados por última vez con tu nombre OSM (`node(user:"…")` con `out count`). Es una consulta mundial, sin límite de zona del mapa. La app utiliza los mismos cuatro servidores y espera hasta 50 segundos. Guarda el resultado durante una hora.

## Seguridad {#sicherheit}

- **Política de seguridad de contenido:** la app solo puede cargar scripts desde su propia dirección y comunicarse con los servicios especificados (OpenStreetMap, Overpass, Nominatim, el proceso de OpenFireMap y los servidores de teselas). Bloquea scripts en línea, complementos y marcos.
- **Sin scripts de terceros**, rastreo, anuncios ni cookies.
- **Los datos de OpenStreetMap son texto no confiable.** Los nombres y las etiquetas solo se insertan en la página escapados o como `textContent`, nunca como HTML.
- **Política de referencia** `strict-origin`: los otros servicios solo saben que la solicitud viene de hydrantenjaeger.de, no desde qué página.
- **Dependencias:** CI comprueba si hay vulnerabilidades conocidas mediante `npm audit` en cada compilación.

¿Has encontrado un problema de seguridad? No lo publiques; escríbenos a [info@openfiremap.org](mailto:info@openfiremap.org).

## Privacidad, en detalle técnico {#datenschutz}

| Servicio | Qué recibe | Cuándo |
| --- | --- | --- |
| GitHub Pages (hydrantenjaeger.de) | Dirección IP (registro del servidor) | Al abrir la app y la documentación |
| Teselas: OpenStreetMap, Esri, OpenTopoMap | Dirección IP y zona del mapa | Al mostrar el mapa, según el estilo elegido |
| Proceso de OpenFireMap | Dirección IP y zona del mapa | Al cargar hidrantes en DE, AT, CH, LI y LU y el mapa OpenFireMap en DE, AT y CH |
| Servidores Overpass | Dirección IP, zona del mapa y tu nombre OSM para calcular el rango | Al cargar hidrantes y calcular el rango |
| Nominatim | Dirección IP y posición del hidrante | Al subirlo (para obtener el nombre del lugar del comentario) |
| OpenStreetMap | Token, datos del hidrante y posición | Al iniciar sesión, subir, editar o borrar |

En el móvil, la app guarda en `localStorage`: el token (`osm-auth`), tu nombre OSM y foto de perfil, el idioma, el estilo del mapa, tu última ubicación, las listas para mostrar cambios al instante y el recuento en caché del rango. La foto y las imágenes de la cámara nunca se almacenan ni se transmiten. El texto legal vinculante está en la [política de privacidad](/datenschutz/#en).

Esta documentación tampoco carga nada de otros servidores: ni fuentes, ni scripts ni analítica.

## Calidad y publicación {#qualitaet}

Cada cambio de código pasa por un proceso de GitHub Actions:

1. **Lint** con ESLint y una **comprobación de seguridad** de las dependencias.
2. **Traducciones:** los 15 idiomas deben tener todos los textos. Alemán e inglés son obligatorios.
3. **Pruebas unitarias y de integración** con Vitest: lógica de etiquetas, inicio de sesión, conmutación de Overpass, reglas de seguridad y páginas de privacidad.
4. **Compilación de producción**, incluida esta documentación.
5. **Pruebas de extremo a extremo en móvil** con Playwright en un Pixel 5 y un iPhone 12 simulados: añadir y editar hidrantes, iniciar sesión, mapa y páginas legales.

La versión nueva solo se publica en GitHub Pages cuando todo está correcto.

## Esta documentación {#doku}

La documentación se genera a partir de archivos Markdown de la carpeta `help/` del proyecto. Un script de Playwright hace las capturas automáticamente desde la app real en formato móvil, con GPS, brújula, cámara e inicio de sesión simulados. También mide la ubicación de los botones para mantener correctamente los números de las imágenes cuando cambia la interfaz. No se sube nada durante el proceso.

## Enlaces {#links}

- [Código fuente en GitHub](https://github.com/FrnkMrz/hydranten-app)
- [OpenFireMap](https://openfiremap.org/): el mapa de estos datos
- [Wiki OSM: hidrantes](https://wiki.openstreetmap.org/wiki/Tag:emergency%3Dfire_hydrant)
- [Wiki OSM: desfibriladores](https://wiki.openstreetmap.org/wiki/Tag:emergency%3Ddefibrillator)
- [API Overpass](https://wiki.openstreetmap.org/wiki/Overpass_API)
- [OAuth 2.0 en OpenStreetMap](https://wiki.openstreetmap.org/wiki/OAuth)
