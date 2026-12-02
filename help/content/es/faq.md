---
title: Preguntas <em>y ayuda.</em>
nav: Preguntas y ayuda
eyebrow: FAQ
icon: i-question
topnav: yes
summary: Respuestas a preguntas frecuentes y soluciones cuando algo falla.
description: Respuestas a preguntas habituales sobre Hydranten Jäger y ayuda con problemas de GPS, brújula, cámara, inicio de sesión y subida.
lead: Las preguntas más frecuentes y qué hacer cuando algo se atasca. ¿No encuentras aquí tu pregunta? Escríbenos.
order: 8
---

## General {#allgemein}

### ¿Es una app oficial de los bomberos? {#offiziell}

No. Hydranten Jäger es un proyecto comunitario gratuito basado en OpenStreetMap. Los datos cartografiados son públicos, pero no sustituyen los planos oficiales de hidrantes de las empresas de aguas.

### ¿Cuesta dinero? {#kosten}

No. La app es gratuita, no tiene anuncios ni rastreo. El código fuente es abierto ([GitHub](https://github.com/FrnkMrz/hydranten-app)).

### ¿Tengo que instalar algo? {#installation}

No. La app funciona en el navegador. Si quieres acceder más rápido, añádela a la pantalla de inicio; consulta [Primeros pasos](../getting-started/#installieren).

### ¿Necesito una cuenta OSM? {#konto}

No para consultar el mapa. Sí para subir, editar y borrar, porque cada cambio de OpenStreetMap pertenece a una cuenta. Crear una cuenta es gratis.

### ¿Funciona en todas partes? {#weltweit}

Sí, en todo el mundo. En Alemania, Austria, Suiza, Liechtenstein y Luxemburgo el mapa carga especialmente rápido porque hay un conjunto de datos regional. En el resto del mundo los datos se consultan directamente en OpenStreetMap.

### ¿Cuándo verán otras personas mi hidrante? {#sichtbar}

En la app aparece enseguida. Se guarda en OpenStreetMap nada más subirlo. Los mapas y servicios que usan datos OSM suelen mostrarlo en unos minutos o unas horas.

### ¿Para qué sirven los rangos? {#dienstgrade}

Cuantos más hidrantes estén asociados a tu cuenta, más subirás por los rangos de bomberos de Baviera, desde Feuerwehranwärter (aspirante) hasta Kreisbrandrat (jefe de bomberos del distrito). Consulta [Cuenta y rango](../account/#dienstgrade).

### ¿Puedo cartografiar hidrantes en una propiedad privada? {#privat}

Sí, si puedes verlos desde un espacio público. No entres en ninguna propiedad sin permiso.

## Privacidad {#datenschutz}

### ¿Se guarda mi foto en algún sitio? {#foto}

No. La foto solo se procesa temporalmente en el navegador. No se sube ni se analiza. Si decides guardarla o compartirla, se crea una copia con la ubicación GPS en el móvil.

### ¿Qué muestra OpenStreetMap sobre mí? {#oeffentlich}

Tu nombre de usuario OSM, la hora del cambio y qué has cambiado. Así funciona OpenStreetMap: todos los cambios se pueden consultar públicamente. Nadie ve dónde estabas al hacer la foto, solo la posición del hidrante.

### ¿Qué guarda la app en mi móvil? {#lokal}

El inicio de sesión, el idioma, el estilo del mapa, tu última ubicación y los hidrantes que acabas de añadir o borrar. Se guarda en el navegador del móvil. *Restablecer App* en los ajustes lo borra todo. Encontrarás la lista exacta en la [política de privacidad](/datenschutz/#en).

## Cuando algo se atasca {#probleme}

### «GPS no disponible» o «No hay una ubicación suficientemente precisa» {#gps}

- ¿Tiene el navegador permiso para usar la ubicación? Consulta [Primeros pasos](../getting-started/#freigaben).
- ¿Está activada la **ubicación precisa**? La app necesita una precisión de al menos 40 metros.
- Sal al exterior, lejos de edificios altos.
- Abre brevemente una app de mapas para activar el GPS y vuelve a Hydranten Jäger.

### El marcador está desplazado {#marker}

Normalmente hay algún objeto metálico que interfiere con la brújula: coches, farolas o vallas. Aléjate unos pasos y mueve el móvil haciendo un ocho. Antes de subir siempre puedes arrastrar el marcador a mano.

### La brújula marca 0° o no se mueve {#kompass}

En iPhone la app necesita el permiso **Movimiento y orientación**. Lo solicita al pulsar EMPEZAR. Si lo denegaste, cierra la app por completo y vuelve a abrirla. Los ordenadores normalmente no tienen brújula; en ellos, el marcador se coloca en tu posición.

### «Cámara no disponible» {#kamera}

Permite el acceso a la cámara para el navegador y cierra las apps que la estén usando (por ejemplo, una videollamada).

### El mapa no muestra hidrantes {#keine-hydranten}

- ¿Aparece arriba *«Los datos de hidrantes no están disponibles»*? Puede que no haya conexión o que los servidores estén sobrecargados. Espera un poco y pulsa el botón de ubicación.
- Quizá aún no se haya cartografiado nada en tu zona. ¡Precisamente por eso viene bien que estés aquí!

### No consigo iniciar sesión {#anmeldung}

- ¿Permite tu navegador las ventanas emergentes y las redirecciones a openstreetmap.org?
- Si después de iniciar sesión no vuelves a la app, abre de nuevo hydrantenjaeger.de e inténtalo otra vez.
- Si aparece *«401»* o *«No hay credenciales OSM»*, desconéctate en los ajustes y vuelve a conectarte.

### No se pudo subir {#upload}

Comprueba la conexión a Internet y vuelve a pulsar subir. El formulario se conserva. Si la app muestra un **conflicto**, otra persona acaba de cambiar el hidrante. La app te mostrará qué cambió; elige *Volver a cargar la versión actual* y vuelve a introducir tu cambio.

### La app se bloquea o muestra datos antiguos {#haengt}

1. Cierra la app por completo y vuelve a abrirla.
2. Si aparece el aviso de una versión nueva, pulsa **Actualizar ahora**.
3. Si no ayuda: Ajustes › **Restablecer App (Emergencia)**. Después tendrás que iniciar sesión de nuevo.

## Contacto {#kontakt}

¿Has encontrado un error o tienes una idea? Escribe a [info@openfiremap.org](mailto:info@openfiremap.org) o abre una [incidencia en GitHub](https://github.com/FrnkMrz/hydranten-app/issues). Ayuda indicar el modelo del móvil, el navegador y adjuntar una captura.
