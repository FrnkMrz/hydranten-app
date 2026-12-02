---
title: Colabora <em>con el proyecto.</em>
nav: Colaborar
eyebrow: Comunidad
icon: i-people
summary: Comprueba, informa, traduce, programa y utiliza los datos.
description: Cómo ayudar a Hydranten Jäger además de cartografiar: comprobar hidrantes, informar de errores, traducir, programar y usar los datos.
lead: Cada hidrante que añades ayuda. Si quieres hacer más, aquí tienes algunas ideas, desde un paseo con el móvil hasta una solicitud de cambios.
order: 10
---

## En la calle {#unterwegs}

- **Completa las zonas vacías:** busca en el mapa calles sin puntos rojos y compruébalas en tu próximo paseo.
- **Revisa lo que ya hay:** ¿son correctos el tipo, la ubicación y el diámetro? Una corrección vale tanto como una aportación nueva. Consulta [Comprobar y editar](../edit/).
- **Lee las placas:** en los hidrantes subterráneos, el diámetro suele estar escrito en la placa. Así la aportación será mucho más útil.
- **Añade desfibriladores:** ¿hay un AED en el ayuntamiento, el supermercado o el club deportivo? Añádelo e indica cuándo se puede acceder. Consulta [Desfibriladores](../aed/).

## Para los cuerpos de bomberos {#feuerwehren}

Los cuerpos de bomberos suelen conocer mejor que nadie los hidrantes de su zona. Una tarde usando Hydranten Jäger sirve para practicar el conocimiento local y actualizar los datos de OpenStreetMap. Todas las personas que usan mapas libres se benefician, incluidos los cuerpos de bomberos vecinos.

En el mapa de [OpenFireMap](https://openfiremap.org/) podrás ver todos los hidrantes de tu zona e imprimir planos en PDF. La [ayuda de OpenFireMap para cuerpos de bomberos](https://openfiremap.org/help/fire-brigades/) explica cómo hacerlo (solo en alemán y para Alemania).

:::warn Datos oficiales
Solo puedes copiar a OpenStreetMap planos de la empresa de aguas o del ayuntamiento si te han dado permiso explícito. Lo que compruebes personalmente en el lugar sí puedes añadirlo.
:::

## Errores e ideas {#feedback}

¿Algo no funciona o tienes una idea? Abre una [incidencia en GitHub](https://github.com/FrnkMrz/hydranten-app/issues) o escribe a [info@openfiremap.org](mailto:info@openfiremap.org). Ayuda incluir:

- modelo del móvil y navegador (por ejemplo, *iPhone 15, Safari*),
- qué hiciste y qué ocurrió,
- una captura de pantalla.

## Traducir {#uebersetzen}

La app está disponible en 15 idiomas y la documentación, por ahora, en alemán, inglés, árabe, checo y español. Habrá más idiomas. ¿Hablas alguno y te apetece revisar los textos? Ponte en contacto con nosotros. La guía para añadir idiomas a la documentación está en `help/TRANSLATING.md`, dentro del proyecto.

## Código {#code}

Hydranten Jäger es de código abierto con licencia MIT. Para ejecutarlo localmente:

```bash
git clone https://github.com/FrnkMrz/hydranten-app.git
cd hydranten-app
npm install
npm run dev
```

Antes de abrir una solicitud de cambios, ejecuta `npm test` y `npm run lint`. Los nuevos textos de la app deben añadirse a todos los archivos de idioma de `src/locales/`. Las páginas de documentación están en `help/content/`. Ejecuta `npm run help:shots` para volver a hacer las capturas.

## Usar los datos {#daten}

Todo lo que se cartografía con Hydranten Jäger se guarda en OpenStreetMap y, por tanto, está sujeto a la [Open Database License](https://www.openstreetmap.org/copyright). Puedes utilizar los datos libremente, también para tus propios mapas y planes operativos, siempre que incluyas el crédito *«© OpenStreetMap contributors»* y compartas los cambios con la misma licencia.

Puedes consultar fácilmente los datos con [Overpass Turbo](https://overpass-turbo.eu/), por ejemplo, todos los hidrantes de tu municipio. En [OpenFireMap](https://openfiremap.org/) hay mapas y exportaciones ya preparados.
