---
title: El <em>mapa.</em>
nav: El mapa
eyebrow: Pantalla de inicio
icon: i-map
summary: Símbolos, estado de los datos, estilo del mapa y función de los botones.
description: Lo que aparece en la pantalla de inicio: hidrantes, puntos de agua y desfibriladores, tu posición, el estado de los datos y el estilo del mapa.
lead: La pantalla de inicio muestra lo que ya se ha cartografiado a tu alrededor. De un vistazo puedes ver dónde falta un hidrante.
order: 2
---

## Vista general {#ueberblick}

:::figure home spots=hydrant,aed,me,fullscreen,locate,start,language,account,info
La pantalla de inicio: arriba, el mapa de tu entorno; debajo, los cuatro pasos y el botón Empezar.
:::

1. **Hidrante:** un punto rojo. Púlsalo para consultar y editar sus datos.
2. **Desfibrilador:** un símbolo verde con un corazón.
3. **Tú:** el marcador azul indica tu posición GPS actual.
4. **Ampliar mapa:** muestra el mapa a pantalla completa.
5. **Ubicación:** obtiene una posición GPS nueva y centra el mapa en ti.
6. **EMPEZAR:** abre la cámara para añadir un hidrante.
7. **Idioma:** hay 15 idiomas y se recuerda el que elijas.
8. **Cuenta:** muestra *Login OSM* o tu nombre OSM y abre los ajustes.
9. **Información:** versión, enlace a esta documentación, aviso legal y política de privacidad.

## Significado de los símbolos {#symbole}

| Símbolo | Significado | Etiqueta OSM |
| --- | --- | --- |
| Punto rojo | Hidrante: pilar, subterráneo, mural o columna seca | `emergency=fire_hydrant` |
| Punto azul | Cisterna o punto de aspiración | `emergency=water_tank`, `emergency=suction_point` |
| Cuadrado verde con corazón | Desfibrilador (AED) | `emergency=defibrillator` |
| Marcador azul | Tu posición | – |

Si acabas de subir o borrar algo, el mapa lo muestra enseguida, antes incluso de que las fuentes de datos detecten el cambio. Más información en [Tecnología](../technology/#sofort-sichtbar).

## Tu zona {#ausschnitt}

El mapa se abre cerca de tu posición para que puedas ver cada hidrante por separado. Puedes desplazarte unos **200 metros** en cada dirección. Acerca o aleja el mapa con dos dedos.

El límite es intencionado: cartografía solo lo que puedes comprobar en el lugar, no hidrantes al otro lado de la ciudad. Para consultar otras zonas, usa [OpenFireMap](https://openfiremap.org/), que muestra los mismos datos en todo el mundo.

:::figure map-full spots=close,locate
Mapa a pantalla completa: (1) volver a la vista normal, (2) volver a centrar en tu ubicación.
:::

## Estado de los datos {#datenstand}

Mientras se carga, un pequeño aviso arriba te indica qué sucede:

- *«Cargando datos de hidrantes …»*: la app está buscando hidrantes en tu zona.
- *«La consulta de datos está tardando más»*: los servidores van lentos. La app sigue intentando y cambia de servidor si hace falta.
- *«Los datos de hidrantes están actualizados»*: ya se ha cargado todo. El aviso desaparece al poco tiempo.
- *«Datos existentes – actualización fallida»*: ves los últimos puntos cargados. Puede que falten cambios recientes.
- *«Los datos de hidrantes no están disponibles»*: no hay conexión con ninguna fuente de datos. Comprueba la red y pulsa el botón de ubicación.

En Alemania, Austria, Suiza, Liechtenstein y Luxemburgo, los hidrantes proceden de un conjunto regional rápido de OpenFireMap. Después, la app comprueba en directo los cambios de OpenStreetMap. En el resto del mundo consulta directamente OpenStreetMap (Overpass). Los detalles están en [Tecnología](../technology/#daten-laden).

## Estilo del mapa {#kartenstil}

En los ajustes puedes elegir entre cuatro fondos:

- **OpenFireMap** (predeterminado): nuestro estilo de mapa para los servicios de bomberos, basado en datos de OpenStreetMap. Las zonas tranquilas no tienen rojo, para que destaquen los hidrantes y parques de bomberos. Incluye números de casa legibles desde lejos, flechas de sentido único, puentes y túneles, pasos a nivel y edificios importantes en una emergencia, como hospitales, colegios, guarderías y residencias. Está disponible en Alemania, Austria y Suiza. En otros lugares, la app muestra automáticamente el mapa normal de OpenStreetMap.
- **Estándar:** el mapa normal de OpenStreetMap, disponible en todo el mundo.
- **Satélite:** imágenes de Esri. Útiles para colocar el hidrante justo en el borde de una acera o en una zona verde.
- **Topográfico:** OpenTopoMap con curvas de nivel. Práctico para puntos de aspiración y cisternas en el campo.

El estilo se aplica al mapa de inicio y al del formulario. El cambio se aplica al instante, incluso si ya hay un mapa abierto.

## Información y aspectos legales {#info}

:::figure info
Diálogo de información: versión de la app, enlace a la guía, aviso de uso, aviso legal, política de privacidad y licencias.
:::

El botón **ⓘ** de la esquina inferior derecha siempre lleva a esta documentación, al aviso legal y a la política de privacidad. También muestra el aviso más importante: **Hydranten Jäger no es una herramienta de emergencia.** Los datos pueden estar incompletos o desactualizados.
