---
title: Comprobar y <em>corregir.</em>
nav: Comprobar y editar
eyebrow: Hidrantes existentes
icon: i-check-circle
summary: Corrige hidrantes existentes y bórralos solo cuando corresponda.
description: Comprueba en el lugar los hidrantes que ya están en OpenStreetMap, corrige el tipo, la ubicación y la posición, y borra solo los que hayan desaparecido.
lead: Muchos hidrantes ya están cartografiados, pero no siempre correctamente. Comprobarlos y corregirlos en el lugar suele ayudar más a los bomberos que añadir uno nuevo.
order: 5
---

## Abrir un hidrante {#oeffnen}

:::steps
1. Acércate a un hidrante que aparezca en el mapa como un punto rojo o azul.
2. **Pulsa el punto.** La app carga los datos actuales directamente desde OpenStreetMap.
3. Se abre el formulario **«Editar objeto»** con todos los datos guardados.
:::

Para editar tienes que haber iniciado sesión. No hace falta hacer una foto.

## Qué puedes cambiar {#aendern}

:::figure edit spots=marker,way,change
Un hidrante en modo edición: (1) posición guardada, (2) si se puede cambiar la posición, (3) cambiar posición.
:::

Al editar, la app abre un mapa grande. El marcador indica la posición guardada en OpenStreetMap. A propósito, **no puedes** arrastrarlo directamente aquí, para que un deslizamiento del dedo no mueva un hidrante por accidente.

### Cambiar la posición {#position}

:::steps
1. Pulsa **Cambiar posición**. El mapa ocupará toda la pantalla y aparecerá una **cruz** en el centro.
2. Mueve el mapa hasta que la cruz quede justo encima del hidrante.
3. Pulsa **Usar esta posición**. **Restaurar posición original** vuelve al punto anterior; **Cancelar** deja todo como estaba.
:::

:::figure edit-position spots=cross,restore,cancel,apply
Cambiar posición: (1) cruz, (2) volver a la posición guardada, (3) cancelar, (4) aplicar la nueva posición.
:::

En la parte inferior izquierda del mapa puedes ver si se permite cambiar la posición:

- *«Se puede cambiar la posición»*: el hidrante es un punto independiente.
- *«Posición bloqueada: el nodo pertenece a una vía»*: el hidrante forma parte de una línea de OpenStreetMap, como la pared de un edificio o una valla. Moverlo deformaría la línea. Para corregirlo, usa un editor OSM como [iD](https://www.openstreetmap.org/edit).
- *«No está clara la pertenencia a una vía»*: normalmente la app no pudo comprobarlo por un problema de red. Por seguridad, la posición sigue bloqueada. **Comprobar de nuevo si pertenece a una vía** vuelve a intentarlo.

### Tipo y datos {#details}

:::figure edit-form spots=type,position,update
Más abajo: (1) tipo, (2) ubicación y otros datos, (3) guardar.
:::

1. **Tipo:** por ejemplo, cambia *De columna* a *Subterráneo* si se cartografió mal. Si el cambio de tipo eliminaría datos incompatibles, la app te los muestra y pregunta antes.
2. **Ubicación y datos:** ubicación, diámetro, número, fuente de agua, placa y nota.
3. **Guardar:** en cuanto cambies algo, el botón de abajo dirá **Actualizar OSM**. Si no has cambiado nada, dirá **Atrás**.

Antes de guardar, la app muestra **qué cambiará** y pregunta *«¿Guardar estos cambios en el objeto OSM cargado?»*. Solo se guardan los datos que hayas cambiado. El resto del hidrante permanece igual, incluidas las etiquetas que el formulario desconoce, como `operator` o `survey:date`. Los valores que la app no puede mostrar aparecen como *«Valor existente desconocido»* y no se modifican.

Si sales de la edición después de cambiar algo, la app te preguntará si quieres descartar los cambios.

### Si alguien se adelantó {#konflikt}

Si otra persona editó el mismo hidrante mientras tenías abierto el formulario, la app no sobrescribe nada. Muestra un **conflicto de OSM** e indica qué ha *cambiado desde que se cargó*. Tú decides:

- **Conservar borrador:** se mantienen tus datos para que puedas revisarlos.
- **Volver a cargar la versión actual:** la app vuelve a cargar el hidrante. Después, introduce de nuevo tu cambio.

## Borrar {#loeschen}

:::figure edit-delete spots=delete
Al final del formulario está la opción Borrar. La app vuelve a preguntar antes de hacer nada.
:::

Al final del formulario está **Eliminar**. La app pregunta *«¿Realmente eliminar el hidrante?»*. El punto solo se borra de OpenStreetMap después de que confirmes.

:::warn Bórralo solo si ha desaparecido
Borra un hidrante únicamente si estás seguro **en el lugar** de que ya no existe. Un hidrante subterráneo bajo un coche o las hojas no ha desaparecido. Si dudas, déjalo y añade una **nota**, por ejemplo: «No encontrado el 12 de octubre; puede que lo hayan cubierto con asfalto».
:::

Si el hidrante está mal situado, muévelo en vez de borrarlo y volver a añadirlo. Así conserva su historial en OpenStreetMap.

## Cómo es una buena aportación {#qualitaet}

Un hidrante está bien cartografiado cuando:

- el punto está **exactamente** sobre el hidrante (en los subterráneos, sobre la tapa),
- el **tipo** es correcto,
- se indica la **placa** en los hidrantes subterráneos,
- el **diámetro** se ha leído en la placa y no se ha adivinado.

Si falta alguno de estos datos, vale la pena volver a comprobarlo.
