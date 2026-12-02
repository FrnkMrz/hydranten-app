---
title: Cuenta, rango <em>e historial.</em>
nav: Cuenta y rango
eyebrow: Ajustes
icon: i-rank
summary: Tu rango, historial de cambios, desconexión y restablecimiento.
description: Ajustes de Hydranten Jäger: cuenta OSM, estilo del mapa, rangos de bomberos, historial de cambios y restablecimiento de la app.
lead: Los ajustes muestran tu identidad en OpenStreetMap, cuántos hidrantes has cartografiado y qué has editado últimamente.
order: 7
---

## Ajustes {#einstellungen}

Ábrelos pulsando el botón con tu nombre (o *Login OSM*) de la parte inferior de la pantalla de inicio.

:::figure settings spots=style,account,history,back
Ajustes: (1) estilo del mapa, (2) cuenta OSM, (3) historial, (4) volver al mapa.
:::

1. **Estilo del mapa:** OpenFireMap, estándar, satélite o topográfico. Consulta [El mapa](../map/#kartenstil).
2. **Cuenta OSM:** tu nombre de OpenStreetMap. Desde aquí puedes iniciar sesión o desconectarte.
3. **Historial:** tus últimos cambios.
4. **Atrás** vuelve a la pantalla de inicio.

Debajo aparecen **tu rango**, un enlace a esta documentación y la opción *Restablecer App (Emergencia)*.

## Rangos {#dienstgrade}

Subes de rango con cada hidrante que añades, siguiendo los rangos de los cuerpos de bomberos voluntarios de Baviera, Alemania. Es solo un pequeño incentivo. Los nombres de los rangos se mantienen en alemán.

:::pair
:::figure settings-rank
Tu rango actual, su insignia y el progreso hacia el siguiente.
:::
:::figure ranks
Pulsa tu rango para ver todos los niveles. Los que ya has alcanzado aparecen iluminados.
:::
;;;

| Rango | A partir de este número de hidrantes |
| --- | --- |
| Feuerwehranwärter (aspirante a bombero) | 0 |
| Feuerwehrmann (bombero) | 10 |
| Oberfeuerwehrmann | 50 |
| Hauptfeuerwehrmann | 100 |
| Löschmeister | 200 |
| Oberlöschmeister | 400 |
| Hauptlöschmeister | 600 |
| Brandmeister | 1.000 |
| Oberbrandmeister | 2.500 |
| Hauptbrandmeister | 5.000 |
| Kommandant (jefe del cuerpo) | 10.000 |
| Kreisbrandmeister | 25.000 |
| Kreisbrandinspektor | 50.000 |
| Kreisbrandrat (jefe de bomberos del distrito) | 100.000 |

### ¿Qué cuenta? {#was-zaehlt}

Cuenta cada **hidrante, depósito o punto de aspiración** de OpenStreetMap cuya versión actual esté vinculada a tu cuenta. También cuentan los que hayas añadido con otros programas y los que solo hayas corregido. Los desfibriladores no cuentan.

Si otra persona edita más adelante uno de tus hidrantes, a partir de ese momento contará para esa persona. Por eso tu número también puede bajar.

La app consulta el total en un servidor público de Overpass y lo guarda en el móvil durante una hora. Si los servidores están ocupados, verás *«Rango no disponible ahora»*. Pulsa de nuevo el rango más tarde.

## Historial {#verlauf}

:::figure history
Historial: los últimos diez cambios que has cerrado, con fecha, descripción y programa.
:::

El **Historial** muestra los últimos diez cambios que has cerrado en OpenStreetMap. Pulsa el número de un cambio para verlo en openstreetmap.org. Allí puedes consultar exactamente qué etiquetas se guardaron.

## Desconectarse {#abmelden}

**Desconectar** cierra la conexión de la app con tu cuenta OSM. El token de acceso se borra del móvil. Tus cambios en OpenStreetMap no se modifican.

Para revocar también el permiso de la app en OpenStreetMap, abre los ajustes de tu cuenta en openstreetmap.org, ve a *Aplicaciones OAuth 2* y elimina el acceso de Hydranten Jäger.

## Restablecer la app {#zuruecksetzen}

Al final de los ajustes está **Restablecer App (Emergencia)**. Borra todo lo que la app ha guardado en el móvil: inicio de sesión, idioma, estilo del mapa, última ubicación y caché. Después, la app arranca como si fuera la primera vez.

Úsalo solo si la app se bloquea o muestra algo extraño. Tus datos de OpenStreetMap no se ven afectados.
