---
title: Añadir los <em>datos.</em>
nav: Añadir datos
eyebrow: Pasos 3 y 4
icon: i-pencil
topnav: yes
summary: Tipo, ubicación, diámetro, placa y subida.
description: Comprueba la posición, elige el tipo y el lugar, indica el diámetro, número, fuente de agua y placa, y sube los datos a OpenStreetMap.
lead: Después de la foto, comprueba la posición e indica qué tipo de hidrante es. Casi nada es obligatorio. No rellenes nada que no sepas con seguridad.
order: 4
---

## El formulario {#formular}

:::figure form-top spots=back,marker,expand,photo,type,upload
Arriba aparecen el mapa con el marcador y la foto; debajo, los datos; al final, el botón de subida.
:::

1. **Atrás:** descarta la foto y vuelve a abrir la cámara.
2. **Marcador:** aquí se añadirá el hidrante. Puedes moverlo.
3. **Ampliar mapa:** abre el mapa a pantalla completa para colocar el punto con precisión.
4. **Foto:** púlsala para ampliar y guardar.
5. **Tipo:** ¿qué hay en el lugar? Consulta las opciones más abajo.
6. **SUBIR A OSM:** guarda el hidrante en OpenStreetMap.

## Comprobar la posición {#position}

Arriba a la derecha del mapa, la app muestra la precisión del GPS, por ejemplo *«Precisión GPS ±4 m. Comprueba la posición antes de guardar»*. Si la precisión es baja, fíjate bien en el marcador.

¿Está justo sobre el hidrante? Si no:

- **Arrastrar:** mueve el marcador con el dedo al lugar correcto.
- **Pulsar:** toca el mapa y el marcador saltará ahí.
- **Más precisión:** amplía el mapa con el botón de abajo a la izquierda. Con el estilo *Satélite* se ven bien los bordillos y las zonas verdes.

Puedes mover el mapa aproximadamente 200 metros alrededor de tu ubicación. No se pueden añadir elementos más alejados.

## ¿Qué tipo es? {#typ}

Elige lo que ves. Si no estás seguro, selecciona el tipo que puedas reconocer y deja los demás datos sin rellenar.

<div class="types">
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-pillar"/></svg>
    <div><h3>Pilar</h3><p>Sobresale del suelo como una columna, suele ser roja o amarilla y tiene salidas laterales.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-underground"/></svg>
    <div><h3>Subterráneo</h3><p>Una tapa en el suelo, a menudo con una placa roja y blanca en una pared o poste cercano.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-wall"/></svg>
    <div><h3>Mural</h3><p>Una conexión en la pared de un edificio o junto a ella, a menudo tras una pequeña puerta.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-dry"/></svg>
    <div><h3>Columna seca</h3><p>Una tubería fija sin presión de agua. Los bomberos bombean agua a través de ella.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-cistern"/></svg>
    <div><h3>Cisterna / depósito</h3><p>Depósito subterráneo de agua para extinción, normalmente con una placa y una conexión de aspiración.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-suction"/></svg>
    <div><h3>Punto de aspiración</h3><p>Lugar preparado junto a un estanque, lago o río desde el que los bomberos pueden aspirar agua directamente.</p></div>
  </article>
</div>

Al final también está **Desfibrilador**. Elígelo para añadir un AED en vez de un hidrante. Entonces aparecerán sus propios campos. Consulta [Desfibriladores](../aed/).

:::figure form-type spots=main,more,aed,sign
Selección del tipo: (1) los dos tipos más habituales, (2) otros puntos de agua, (3) desfibrilador, (4) placa, solo para hidrantes subterráneos.
:::

### Placa de los hidrantes subterráneos {#schild}

Un hidrante subterráneo es difícil de encontrar bajo la nieve, las hojas o un coche aparcado. Para eso sirve la placa. En Alemania tiene un borde rojo, una **H** grande, el diámetro y dos cifras de distancia. Elige:

- **Sí**, si hay una placa.
- **No**, si estás seguro de que no hay.
- **Desconocido**, si no la ves o no estás seguro.

Si la placa dice, por ejemplo, *H 100*, **100** es el diámetro de la tubería en milímetros. Introdúcelo en el campo *Diámetro* de abajo.

## Ubicación y otros datos {#details}

:::figure form-details spots=position,diameter,ref,source
Datos debajo del tipo: (1) ubicación, (2) diámetro, (3) número, (4) fuente de agua.
:::

Todos estos campos son opcionales. Los campos vacíos no se guardan.

| Campo | Qué indicar | Se guarda como |
| --- | --- | --- |
| **Ubicación** | ¿Dónde está el hidrante? *Acera*, *Calle*, *Aparcamiento*, *Zona verde* o *Ninguno*. | `fire_hydrant:position` |
| **Diámetro / tamaño** | Diámetro de la tubería en milímetros, por ejemplo `80`, `100`, `150`. Aparece en la placa. Solo hidrantes. | `fire_hydrant:diameter` |
| **Volumen** | Capacidad en m³, por ejemplo `100`. Solo cisternas. | `water_tank:volume` |
| **Número / referencia** | Número del hidrante o de la placa, si lo tiene. | `ref` |
| **Fuente de agua** | De dónde viene el agua. En hidrantes nuevos se preselecciona *Red de agua*; para puntos de aspiración, por ejemplo, *Estanque* o *Río*. | `water_source` |
| **Nota** | Información para otros colaboradores, por ejemplo «suele haber coches aparcados encima». Es pública. | `note` |

:::warn Indica solo lo que sepas con seguridad
Un diámetro incorrecto es peor que dejar el campo vacío. Los bomberos planifican con estos datos. No adivines: lee lo que pone en la placa o en el hidrante.
:::

## Subir {#hochladen}

¿Todo correcto? Pulsa **SUBIR A OSM**. La app te mostrará lo que está haciendo:

:::steps
1. **Buscar el nombre del lugar:** la app consulta Nominatim para obtener la calle y la localidad. El nombre se añade a la descripción del cambio.
2. **Abrir un conjunto de cambios:** OpenStreetMap crea un conjunto, por ejemplo *«Adding Hydrant in Nürnberg via Hydranten Jäger»*.
3. **Guardar el hidrante:** se crea el punto con sus etiquetas.
4. **Cerrar el conjunto de cambios:** listo. Verás el ID del nuevo nodo y el número del conjunto.
:::

:::figure upload
Subida correcta: la app muestra el registro, el ID del nodo nuevo y el número del conjunto de cambios.
:::

Pulsa **Hecho**. Volverás a la pantalla de inicio y el hidrante nuevo ya aparecerá en el mapa.

:::note ¿Cuándo lo verán otras personas?
Se guarda enseguida en OpenStreetMap. Los mapas como [OpenFireMap](https://openfiremap.org/) suelen mostrarlo en unos minutos o unas horas.
:::

### Si algo falla {#fehler}

- **«No hay credenciales OSM»:** no estás conectado a OpenStreetMap. Inicia sesión en los ajustes; consulta [Primeros pasos](../getting-started/#anmelden).
- **«Error al subir»:** normalmente se ha perdido la conexión. Comprueba la red y vuelve a pulsar subir. El formulario se conserva.
- Encontrarás más ayuda en las [preguntas frecuentes](../faq/#probleme).
