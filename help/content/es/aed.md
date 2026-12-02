---
title: Añadir <em>desfibriladores.</em>
nav: Desfibriladores
eyebrow: AED
icon: i-heart
summary: Añade desfibriladores con ubicación, acceso y horario.
description: Añade a OpenStreetMap desfibriladores (AED) disponibles al público o completa sus datos: descripción del lugar, acceso, horario, planta y operador.
lead: No llevan agua, pero son igual de importantes. Un desfibrilador puede salvar una vida si alguien lo encuentra en los primeros minutos. Añádelo con Hydranten Jäger casi tan rápido como un hidrante.
order: 6
---

## Añadir un dispositivo nuevo {#neu}

:::steps
1. Haz una foto como con un hidrante; lo ideal es fotografiar el aparato o el cartel verde de AED.
2. En el formulario, elige el tipo **Desfibrilador**, al final de la lista.
3. Los campos del hidrante desaparecerán y verás los **datos del desfibrilador**.
4. Rellena lo que puedas comprobar y pulsa **SUBIR A OSM**.
:::

Si el dispositivo está dentro de un edificio, coloca el marcador en el lugar donde está, no en la calle, delante del edificio.

## Datos {#angaben}

:::figure aed spots=where,access,hours
Datos del desfibrilador: (1) ubicación exacta, (2) quién puede usarlo, (3) cuándo está disponible.
:::

**Todos los campos son opcionales.** No se guardan los que se dejan en *Sin especificar*.

| Dato | Ejemplo | Etiqueta OSM |
| --- | --- | --- |
| **Descripción de la ubicación** | «En el vestíbulo, a la izquierda del ascensor». Los botones *Entrada*, *Vestíbulo*, *Recepción* y *Escalera* te ayudan a describirla. | <code>defibrillator:location</code> |
| **Acceso** | *Acceso público*, *Solo para clientes* o *Privado* | <code>access</code> |
| **Horario de acceso** | *Las 24 horas (24/7)* o *En horarios concretos*, por ejemplo <code>Mo-Fr 08:00-18:00</code> | <code>opening_hours</code> |
| **Dentro o fuera** | ¿Está dentro del edificio o en una pared exterior? | <code>indoor</code> |
| **Planta** | Solo en interiores: <code>0</code> = planta baja, <code>-1</code> = sótano, <code>1</code> = primera planta | <code>level</code> |
| **Operador** | Quién gestiona el dispositivo, por ejemplo el ayuntamiento o una empresa | <code>operator</code> |
| **Teléfono** | Solo un número publicado en el dispositivo o en su cartel. No introduzcas números privados. | <code>phone</code> |
| **Nota para otros colaboradores** | Información que no encaja en otro campo | <code>description</code> |
| **Identificación / referencia** | Número del dispositivo, si lo tiene | <code>ref</code> |

Debajo de **«Esto se guardará»**, la app muestra los datos nuevos y los cambios antes de subirlos.

## Completar un desfibrilador existente {#ergaenzen}

Los dispositivos que ya están en OpenStreetMap aparecen en el mapa con símbolos verdes. Pulsa uno para comprobar y completar sus datos.

:::note La app no borra datos
Hay una regla estricta para los desfibriladores: la app **solo añade y corrige datos**. Dejar un campo vacío no borra nada de OpenStreetMap. Los elementos que la app no puede editar muestran *«No se puede editar aquí y no se modifica»*. Si quieres borrar un dato, edítalo directamente en OpenStreetMap.
:::

## Qué no debes indicar {#nicht}

- **Códigos de cajas o armarios.** La app no los solicita deliberadamente y no deben incluirse en una base de datos pública.
- **Teléfonos privados** ni nombres de personas.
- Dispositivos en **habitaciones privadas** a las que no se pueda acceder desde fuera. La excepción es que sepas cómo entrar y marques honestamente el acceso como *Privado*.

## Quién utiliza estos datos {#nutzung}

Los desfibriladores de OpenStreetMap aparecen en mapas y aplicaciones como [OpenFireMap](https://openfiremap.org/) y en proyectos de primeros auxilios. Cuanto más precisa sea la ubicación y el horario, más fácil será encontrar el aparato en una emergencia.
