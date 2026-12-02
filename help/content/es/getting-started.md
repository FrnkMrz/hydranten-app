---
title: Primeros <em>pasos.</em>
nav: Primeros pasos
eyebrow: Inicio
icon: i-user
topnav: yes
summary: Crea una cuenta, instala la app, concede permisos e inicia sesión.
description: Crea una cuenta OSM, añade Hydranten Jäger a la pantalla de inicio, permite el acceso a la ubicación, la brújula y la cámara, y conéctate a OpenStreetMap.
lead: En cinco minutos estará todo listo. Solo necesitas el móvil y una cuenta gratuita de OpenStreetMap. No hay que instalar nada.
order: 1
---

## Qué necesitas {#voraussetzungen}

- **Un móvil** con GPS, brújula y cámara. Sirve cualquier iPhone o teléfono Android actual.
- **Un navegador actualizado:** Safari en iPhone; Chrome, Firefox, Edge o Samsung Internet en Android.
- **Una cuenta de OpenStreetMap.** Es gratuita y tus aportaciones aparecerán con este nombre.
- **Datos móviles o Wi-Fi.** Sin conexión no se cargan los hidrantes y no se pueden subir cambios.

La app también funciona en un ordenador, pero está pensada para usarla en la calle: te colocas delante del hidrante, haces una foto y lo subes.

## Crear una cuenta OSM {#osm-konto}

¿Ya tienes una cuenta de OpenStreetMap? Puedes saltarte esta sección.

:::steps
1. Abre [openstreetmap.org/user/new](https://www.openstreetmap.org/user/new).
2. Elige un **nombre de usuario**. Será público y aparecerá junto a todos tus cambios.
3. Confirma el correo que te envíe OpenStreetMap.
4. Listo. No hace falta configurar nada más en OpenStreetMap.
:::

:::tip ¿Qué nombre elegir?
Elige uno con el que te sientas a gusto. Todos los cambios en OpenStreetMap son públicos, también para los bomberos de tu localidad.
:::

## Añadir la app a la pantalla de inicio {#installieren}

Hydranten Jäger es una aplicación web (PWA). Abre [hydrantenjaeger.de](/) en el navegador. Cuando la añadas a la pantalla de inicio, se abrirá como una app normal: a pantalla completa, sin barra de direcciones y más rápido.

### iPhone y iPad (Safari) {#ios}

:::steps
1. Abre **hydrantenjaeger.de** en Safari.
2. Pulsa **Compartir** abajo (el cuadrado con la flecha hacia arriba).
3. Elige **Añadir a pantalla de inicio** y confirma con **Añadir**.
:::

### Android (Chrome) {#android}

:::steps
1. Abre **hydrantenjaeger.de** en Chrome.
2. Pulsa el menú **⋮** de la esquina superior derecha.
3. Elige **Instalar aplicación** o **Añadir a pantalla de inicio**.
:::

:::note Las actualizaciones llegan automáticamente
Cuando haya una versión nueva, la app mostrará *«Hay una nueva versión de la aplicación disponible»*. Pulsa **Actualizar ahora**. La app te pregunta antes, así que nunca se pierde una aportación que hayas empezado.
:::

## Permitir ubicación, brújula y cámara {#freigaben}

La primera vez que pulses **EMPEZAR**, el móvil te pedirá tres permisos. La app los necesita para funcionar:

| Permiso | Para qué sirve | Si falta |
| --- | --- | --- |
| **Ubicación** | Saber dónde estás. La app calcula desde ahí la posición del hidrante. | La app indica *«GPS no disponible»*. |
| **Movimiento y orientación** (solo iPhone) | Brújula: hacia dónde estás mirando. | La marca queda en tu posición en vez de 3&nbsp;m delante. |
| **Cámara** | Hacer una foto del hidrante para comprobarlo. | La app muestra *«Cámara no disponible»*. |

¿Denegaste un permiso por error? Puedes volver a permitirlo en los ajustes del móvil:

- **iPhone:** Ajustes › Apps › Safari › Ajustes de sitios web › Cámara o Ubicación. Comprueba también en Privacidad y seguridad › Localización que *Sitios web de Safari* puedan usar tu ubicación. La app vuelve a pedir la brújula la próxima vez que pulses EMPEZAR.
- **Android:** en Chrome, pulsa el icono a la izquierda de la dirección › Permisos › permite Ubicación y Cámara.

:::tip ¿Ubicación precisa?
Activa la **ubicación precisa** en los ajustes del sistema (iPhone: «Ubicación precisa»; Android: «Mejorar la precisión de la ubicación»). La app solo acepta posiciones con una precisión de al menos 40&nbsp;metros.
:::

## Conectarse a OpenStreetMap {#anmelden}

Puedes consultar el mapa sin iniciar sesión. Para subir cambios tienes que conectar tu cuenta OSM.

:::steps
1. En la pantalla de inicio, pulsa **Login OSM** abajo. Se abrirán los ajustes.
2. Pulsa **Conectar con OSM**.
3. Se abrirá la web de OpenStreetMap. Inicia sesión allí y permite el acceso de Hydranten Jäger.
4. La app se abrirá de nuevo y mostrará tu nombre OSM. Listo.
:::

:::figure settings spots=account,history,style
Ajustes después de iniciar sesión: (1) tu cuenta OSM, (2) el historial de tus cambios, (3) el estilo del mapa. Debajo aparece tu rango.
:::

La contraseña solo se introduce en OpenStreetMap, nunca en la app. La app recibe un token de acceso con dos permisos: leer tu nombre y modificar datos del mapa. El token se guarda en el móvil y se renueva automáticamente. Encontrarás los detalles técnicos en la página de [Tecnología](../technology/#anmeldung).

## Ya está {#bereit}

Eso es todo. Sigue con el [mapa](../map/) o ve directamente a tu [primer hidrante](../capture/).
