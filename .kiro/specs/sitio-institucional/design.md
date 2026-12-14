# Documento de diseño

## Overview

Esta etapa publica el sitio institucional de Desansiarte como una SPA de una sola página, sin backend propio ni enrutador. Lucía entiende qué ofrece el espacio desde el celular. Martín revisa la propuesta y escribe desde el formulario de Contacto.

El sitio usa JavaScript, React, Vite y Tailwind CSS, sin TypeScript. Los textos y las listas están en archivos de datos y los componentes solo los muestran.

La identidad visual sale de la skill `.kiro/skills/brand-design/SKILL.md`: lila, violeta, blanco, celeste, azul y rosa, más crema y violeta profundo. El logo es `src/assets/logo.png` y el ícono es `public/desansiarte.ico`.

### Decisiones

- La página es una sola vista. Los enlaces del header son anclas a `#inicio`, `#propuesta`, `#bienestar` y `#contacto`. No se instala un enrutador.
- Contacto es una sección del cuerpo, con fondo crema y el id `contacto`. El footer no usa ese id. El cuerpo tiene cuatro secciones: Inicio, La propuesta, El bienestar y Contacto.
- Inicio responde qué es el espacio. La propuesta, en el medio, responde con qué recursos se trabaja y concentra las tarjetas con hover. El bienestar responde para qué sirve y a quién acompaña, sin listar diagnósticos.
- El logo tiene fondo lila incorporado. Aparece solo en el header y en el footer, ambos `#e2cbf7`. No se coloca sobre crema, blanco, celeste ni violeta.
- El logo del header mide `h-16` en móvil y `h-20` en escritorio. El del footer mide `h-12` en móvil y `h-14` en escritorio. El `scroll-margin-top` de las anclas cubre la altura completa del header.
- El header es `sticky`. Un borde inferior violeta al 15 % de opacidad lo separa del contenido al desplazarse.
- El enlace activo se calcula con `IntersectionObserver` en el hook `useSeccionActiva`. El menú móvil y el envío del formulario también usan estado local.
- El fondo de Inicio es CSS puro con `transform` y `opacity`. No hay librerías de animación ni canvas.
- Las tarjetas de La propuesta usan una transición CSS. Cada entrada del puntero eleva la tarjeta 6 px, escala la imagen a 1,04 y pasa el fondo de blanco a rosa. No es una animación de una sola vez al entrar en pantalla.
- Con `prefers-reduced-motion: reduce`, el fondo queda quieto y las tarjetas no se desplazan ni escalan.
- Las imágenes son WebP locales en `src/assets/imagenes/`. Cada lista de datos importa su archivo, de modo que Vite lo incluya en el build y verifique que exista.
- El contacto es real y vive en `src/data/contacto.js`: mail, redes y el endpoint público de Formspree. No hay teléfonos ni LinkedIn. El envío es un `fetch` desde el navegador, sin SDK y sin backend propio.
- El contenido está en español rioplatense. El `h1` es «Arteterapia». Debajo, «Cuando las palabras no alcanzan» usa el mismo tamaño que el título «La propuesta». Los otros títulos de sección son «La propuesta», «El bienestar» y «Contacto».
- La voz habla de personas que se acercan. El cierre de El bienestar dice que el arte acompaña y no reemplaza un tratamiento psicológico o médico cuando hace falta.

Si alguna de estas reglas no coincide con lo esperado, se puede volver a los requisitos antes de armar el plan.

## Architecture

```mermaid
flowchart TD
  subgraph pagina [Página]
    App[App]
    Encabezado[Encabezado]
    Inicio[SeccionInicio]
    Propuesta[SeccionPropuesta]
    Bienestar[SeccionBienestar]
    ContactoSeccion[SeccionContacto]
    Pie[PieDePagina]
    Fondo[FondoAnimado]
  end

  subgraph estado [Estado]
    HookActiva[useSeccionActiva]
  end

  subgraph datos [Datos]
    Enlaces[enlacesNavegacion]
    DatosInicio[inicio]
    DatosPropuesta[propuesta]
    DatosBienestar[bienestar]
    DatosContacto[contacto]
  end

  App --> Encabezado
  App --> Inicio
  App --> Propuesta
  App --> Bienestar
  App --> ContactoSeccion
  ContactoSeccion --> DatosContacto
  App --> Pie
  Inicio --> Fondo
  Encabezado --> HookActiva
  Encabezado --> Enlaces
  Inicio --> DatosInicio
  Propuesta --> DatosPropuesta
  Bienestar --> DatosBienestar
  Pie --> DatosContacto
```

`App` ordena el header, el `main` con las cuatro secciones y el footer. No hay estado compartido: cada componente lee su propio archivo de datos. El estado del envío vive solo en `SeccionContacto`.

### Estructura de la página

| Zona | Elemento | Fondo | Ancla |
| --- | --- | --- | --- |
| Header | `Encabezado` | Lila `#e2cbf7` | — |
| Cuerpo, sección 1 | `SeccionInicio` | Crema `#F7F2FB` | `#inicio` |
| Cuerpo, sección 2 | `SeccionPropuesta` | Celeste `#b6cef1` | `#propuesta` |
| Cuerpo, sección 3 | `SeccionBienestar` | Blanco `#FFFFFF` | `#bienestar` |
| Cuerpo, sección 4 | `SeccionContacto` | Crema `#F7F2FB` | `#contacto` |
| Footer | `PieDePagina` | Lila `#e2cbf7` | — |

## Components and Interfaces

Todos los componentes son funciones con exportación nombrada, en `src/components/`. No hay carpetas nuevas más allá de la estructura de `.kiro/steering/structure.md`.

### Componentes

- `Encabezado`. Logo enlazado a `#inicio` y `nav` con los enlaces de `enlacesNavegacion`. Los enlaces se ven como botones. `useSeccionActiva` marca el activo con fondo violeta y texto blanco, sin subrayado. En pantallas angostas muestra un botón de menú con `aria-label`, `aria-expanded` y `aria-controls`. Elegir un enlace cierra el menú. Requisitos 1.1 a 1.8.
- `SeccionInicio`. `section#inicio` con fondo crema, un eyebrow «Desansiarte», el `h1`, el párrafo y dos botones. Incluye `FondoAnimado` detrás del contenido y la imagen `inicio.webp`. En móvil el orden es texto, botones e imagen. Desde `md`, texto e imagen van en dos columnas y la sección cubre el alto útil restante de la primera pantalla sin recortar el `h1`. Requisitos 2.1, 2.2, 2.7 y 2.8.
- `FondoAnimado`. Contenedor `absolute inset-0` con `aria-hidden="true"` y `pointer-events-none`. Dibuja los elementos decorativos descritos abajo. Requisitos 2.3 a 2.7.
- `SeccionPropuesta`. `section#propuesta` con fondo celeste. Título, introducción y cuadrícula de tarjetas tomadas de `propuesta`. Cada tarjeta tiene imagen, título y descripción. La clase de hover aplica el levantamiento, la escala de la imagen y el fondo rosa. Requisitos 3.1 a 3.8.
- `SeccionBienestar`. `section#bienestar` con fondo blanco, título «El bienestar», filete azul, lista de beneficios y párrafo de cierre. No lleva botón de contacto. Requisitos 4.1 a 4.6.
- `SeccionContacto`. `section#contacto` con fondo crema. Título «Contacto», invitación con el mail como `mailto:` y formulario de nombre, correo y mensaje sobre una tarjeta blanca. El envío es `fetch` a `contacto.formulario` con `Accept: application/json`. Un honeypot `_gotcha`, fuera de pantalla y con `aria-hidden`, corta el pedido si viene completo y muestra el mismo éxito. Si falta un campo, si el correo no tiene formato de mail o si solo hay espacios, no se llama a Formspree y el aviso queda junto a ese campo. Si Formspree responde mal o no hay red, se conserva lo escrito y se muestra el aviso de envío. Desde `md`, cinco dibujos de trazo suelto en azul quedan a los costados, ocultos al lector de pantalla y sin recibir clics: sol, flor y barco de papel a la izquierda; flor y nube con rayo a la derecha. Tamaños distintos, sin alinear e inclinados. En teléfono no se muestran. Requisitos 7.1 a 7.8.
- `PieDePagina`. `footer` con fondo lila, sin el id `contacto`. En teléfono, logo, íconos y margarita se apilan. Desde `md`, el logo, los íconos de Instagram, Facebook y mail (trazo violeta, al centro, el mail junto a Facebook) y las tres margaritas comparten una fila. La rosa es la mayor. La violeta, a su izquierda, y la azul, a su derecha, son más chicas y no comparten su centro. Giran de a una, en ese orden, y quedan quietas si el visitante reduce el movimiento. La dirección no se escribe en el pie. «Desansiarte ©» seguido del año calendario actual queda centrado bajo los íconos, en un cuerpo un poco mayor (`text-sm`). Requisitos 5.1 a 5.5.

### Animaciones de fondo

`FondoAnimado` combina elementos CSS ubicados en los bordes de Inicio, detrás del contenido:

| Elemento | Descripción | Movimiento |
| --- | --- | --- |
| Manchas de acuarela | Elipses en lila, celeste y rosa, con opacidad máxima del 40 % | Pulso lento de `opacity` y `scale`, en ciclos de 8 a 14 segundos |
| Trazos | Dos curvas finas en violeta, por debajo del 25 % de opacidad | Deriva corta con `transform` |
| Recortes | Rectángulos pequeños, apenas rotados, en los bordes | Flotan con `translate`, en ciclos de 8 a 14 segundos |

Los recortes y una de las manchas llevan `hidden md:block` para mostrar menos elementos en móvil. Ningún elemento cruza el `h1` ni los botones.

### Tarjetas

La transición de `.tarjeta-recurso` dura 250 ms. En `@media (hover: hover)` y sin reducción de movimiento:

- La tarjeta usa `transform: translateY(-6px)`.
- La imagen, recortada por el contenedor, usa `transform: scale(1.04)`.
- El fondo pasa de `blanco` a `rosa`.

El estado de reposo ya muestra imagen, título y descripción. En táctil, sin hover, permanece el reposo. Con `prefers-reduced-motion: reduce` se anulan el desplazamiento y la escala.

### Hook

`useSeccionActiva(idsDeSeccion)` crea un `IntersectionObserver` para cada ancla de sección y devuelve el `id` de la zona visible. Una sección cuenta desde el 30 % de su alto, y gana la primera del orden declarado. El footer no se observa. Si no hay soporte del navegador, devuelve `null` y el header queda sin enlace activo. Desconecta el observador al desmontar.

### Datos

- `enlacesNavegacion.js`. Lista de `{ id, etiqueta }`: `inicio`, `propuesta`, `bienestar`, `contacto`.
- `inicio.js`. Eyebrow, `h1`, párrafo, etiquetas de los botones y la imagen de Inicio con su texto alternativo.
- `propuesta.js`. Título, introducción y cuatro recursos.
- `bienestar.js`. Título, introducción breve, cinco beneficios y párrafo de cierre.
- `contacto.js`. Instagram, Facebook, mail, texto de copyright, textos del formulario y el endpoint de Formspree.

### Estilos

`src/index.css` importa Tailwind y define los tokens `lila`, `violeta`, `blanco`, `celeste`, `azul`, `rosa`, `rosa-flor`, `crema` y `violeta-profundo`. También define los `@keyframes` del fondo, la transición de las tarjetas, `scroll-behavior: smooth` y el bloque `@media (prefers-reduced-motion: reduce)`.

Las fuentes son Fraunces para títulos y Nunito Sans para texto y botones, cargadas en local o con `font-display: swap`.

### Imágenes

| Archivo | Texto alternativo | Uso |
| --- | --- | --- |
| `inicio.webp` | «Manos pintando con acuarela sobre un dibujo a lápiz» | Inicio. Carga prioritaria. Proporción 4:3. Nik MacMillan, CC0 |
| `pintura.webp` | «Caja de acuarelas usada, con pincel, sobre una tela manchada de color» | Tarjeta Pintura. Michal Klajban, CC BY-SA 4.0 |
| `collage.webp` | «Tijeras sobre recortes de papel y cintas durante un collage» | Tarjeta Collage y modelado. Luovuksissa, CC BY-SA 4.0 |
| `escritura.webp` | «Manos escribiendo en un cuaderno abierto» | Tarjeta Escritura. Thought Catalog, CC0 |
| `movimiento.webp` | «Manos tocando las teclas de un piano» | Tarjeta Música y movimiento. Candeadly, CC BY 4.0 |

Las cuatro imágenes de tarjeta son fotografías reales de licencia libre, en proporción 3:2, con carga diferida y un filete azul de 2 px. No llevan texto incrustado. El crédito «Foto: {autor}, {licencia} (recorte)» va en el atributo `title` de la imagen y aparece al pasar el mouse.

## Data Models

No hay persistencia. Los datos son listas estáticas en JavaScript. Los textos de abajo son el contenido normativo de la página.

```js
// enlacesNavegacion.js
export const enlacesNavegacion = [
  { id: 'inicio', etiqueta: 'Inicio' },
  { id: 'propuesta', etiqueta: 'La propuesta' },
  { id: 'bienestar', etiqueta: 'El bienestar' },
  { id: 'contacto', etiqueta: 'Contacto' },
]

// inicio.js
export const inicio = {
  eyebrow: 'Desansiarte',
  titulo: 'Arteterapia',
  subtitulo: 'Cuando las palabras no alcanzan',
  parrafo:
    '¿Te pasó de querer decir lo que sentís, lo que te pasa o lo que pensás, y no encontrar las palabras? Desansiarte es un espacio de arteterapia para el bienestar emocional, el autoconocimiento y el acompañamiento a través del arte. El dibujo, la pintura, la escritura, el movimiento y el sonido sostienen lo que el lenguaje no cubre.',
  botonPropuesta: 'Conocé la propuesta',
  botonContacto: 'Escribime',
}

// propuesta.js
export const propuesta = {
  titulo: 'La propuesta',
  introduccion:
    'En Desansiarte el proceso creativo es el centro. No hace falta saber dibujar ni llegar con una obra pensada. Se combinan recursos expresivos para ampliar la mirada, explorar emociones y acompañar el desarrollo personal. Hay espacios orientados al bienestar emocional y a los estados de ánimo, también para quien convive con malestares físicos asociados al estrés o al dolor. Hay lugar para quien atraviesa un burnout, posee una enfermedad crónica y para los cuidadores familiares.',
}

export const recursos = [
  {
    id: 'pintura',
    titulo: 'Pintura',
    descripcion:
      'Color, trazo y mandalas para acercarte a lo que sentís, sin tener que explicarlo primero.',
  },
  {
    id: 'collage',
    titulo: 'Collage y modelado',
    descripcion:
      'Papeles, texturas y arcilla para dar forma a lo que todavía no se puede decir.',
  },
  {
    id: 'escritura',
    titulo: 'Escritura',
    descripcion:
      'Una página en blanco para la memoria, el relato o lo que simplemente pide salir.',
  },
  {
    id: 'movimiento',
    titulo: 'Música y movimiento',
    descripcion:
      'Sonido, gesto, títeres o máscaras. El cuerpo también expresa lo que las palabras no alcanzan.',
  },
]

// bienestar.js
export const bienestar = {
  titulo: 'El bienestar',
  introduccion:
    'Crear es una forma de mirar hacia adentro. La obra importa por lo que permite conocer, no por cómo queda.',
  cierre:
    'Cualquier persona puede acercarse: quien quiera explorarse o quien atraviesa un momento en el que las palabras no alcanzan. El arte acompaña, no reemplaza un tratamiento psicológico o médico cuando hace falta.',
}

export const beneficios = [
  {
    id: 'expresion',
    titulo: 'Expresión',
    descripcion: 'Dar lugar a emociones y sentimientos que no entran en una frase.',
  },
  {
    id: 'autoestima',
    titulo: 'Autoestima',
    descripcion: 'Encontrar una vía amable para mirarse con más cuidado.',
  },
  {
    id: 'calma',
    titulo: 'Calma',
    descripcion: 'Acompañar el estrés y la ansiedad desde el hacer, sin apuro.',
  },
  {
    id: 'creatividad',
    titulo: 'Creatividad',
    descripcion: 'Despertar la imaginación y otras maneras de resolver lo que pesa.',
  },
  {
    id: 'autoconocimiento',
    titulo: 'Autoconocimiento',
    descripcion: 'Observar lo que aparece en el proceso y reconocerse en eso.',
  },
]

// contacto.js
export const contacto = {
  instagram: 'https://www.instagram.com/desansiarte/',
  facebook: 'https://www.facebook.com/p/Desansiarte-Arteterapia-61593527292800/',
  email: 'desansiartesm@gmail.com',
  copyright: `Desansiarte © ${new Date().getFullYear()}`,
  titulo: 'Contacto',
  invitacionAntes:
    'Completá el formulario y te respondemos a la brevedad, o escribinos directamente a ',
  formulario: 'https://formspree.io/f/mvkrawrl',
  asunto: 'Consulta desde Desansiarte',
  mensajeExito: 'Listo. Tu mensaje llegó y te respondemos a la brevedad.',
  mensajeErrorAntes: 'No se pudo enviar. Probá de nuevo o escribinos a ',
}
```

Cada recurso y la imagen de Inicio suman, en el archivo de datos, el import del WebP y el `alt` de la tabla de imágenes. El ejemplo de arriba omite esos imports para mostrar el texto.

| Dato | Regla |
| --- | --- |
| `enlacesNavegacion[].id` | Coincide con el `id` de una sección. El footer no entra en esa lista. |
| `inicio.titulo` | Texto exacto «Arteterapia». |
| `inicio.subtitulo` | Texto exacto «Cuando las palabras no alcanzan», en el tamaño del título «La propuesta». |
| `recursos` | Los cuatro recursos, en el orden Pintura, Collage y modelado, Escritura, Música y movimiento. Cada uno con `id`, `titulo`, `descripcion`, imagen y `alt`. |
| `beneficios` | Los cinco beneficios, en el orden Expresión, Autoestima, Calma, Creatividad y Autoconocimiento. |
| `bienestar.cierre` | Incluye que el arte acompaña y que no reemplaza un tratamiento psicológico o médico. |
| `contacto` | Mail, Instagram, Facebook y el endpoint de Formspree reales. Sin teléfonos. |
| `contacto.copyright` | «Desansiarte ©» y el año calendario actual. |

## Error Handling

El formulario es la única entrada del usuario. Los casos que se cubren:

| Situación | Qué ve el visitante | Qué hace el sistema |
| --- | --- | --- |
| Falta una imagen de recurso | El título y la descripción de la tarjeta | El nombre del recurso se muestra siempre como texto. El `alt` permanece en el `img` |
| El navegador no soporta `IntersectionObserver` | Header sin enlace activo | El hook devuelve `null`. La navegación por anclas sigue funcionando |
| Reducir movimiento activado | Fondo quieto y tarjetas sin desplazamiento | El CSS anula las animaciones de movimiento |
| Pantalla táctil | Tarjetas en reposo, con todo el texto visible | El hover no esconde contenido |
| JavaScript desactivado | Página en blanco | Fuera de alcance. Se muestra un `noscript` breve en `index.html` |
| Un `id` de enlace no coincide con una zona | — | La prueba de datos lo detecta antes del build |
| Un campo está vacío o el correo no tiene formato | El aviso junto a ese campo. El formulario sigue editable | No se llama a Formspree |
| Formspree responde con error o no hay red | El aviso «No se pudo enviar» y el mail para escribir directo. Lo escrito sigue en el formulario | No se vacía el formulario |
| El honeypot `_gotcha` viene con texto | El mismo mensaje de éxito | No se llama a Formspree |

## Testing Strategy

Las pruebas usan Vitest y React Testing Library con `jsdom`. Van junto al archivo que prueban. No se prueban los estilos ni las animaciones: el hover y el contraste se revisan en el navegador.

### Datos

- `enlacesNavegacion`: los cuatro `id` coinciden con un ancla de la página renderizada. Las etiquetas son Inicio, La propuesta, El bienestar y Contacto.
- `inicio`: el título es «Arteterapia», el subtítulo es «Cuando las palabras no alcanzan» y el párrafo menciona arteterapia.
- `recursos`: las cuatro tarjetas, sin repetidas, en el orden definido, cada una con imagen y `alt`.
- `beneficios`: los cinco títulos en el orden definido.
- `contacto`: el mail es `desansiartesm@gmail.com`, las dos URLs son las del requisito 5.4, el endpoint es `https://formspree.io/f/mvkrawrl` y no hay teléfonos.

### Componentes

- `Encabezado`: muestra el logo con el texto alternativo «Desansiarte — arteterapia» y los cuatro enlaces con el `href` correcto. El botón de menú tiene etiqueta accesible, cambia `aria-expanded` y cierra el menú al elegir un enlace.
- `SeccionInicio`: tiene un único `h1` con el texto definido y los dos botones con destinos `#propuesta` y `#contacto`. El `FondoAnimado` tiene `aria-hidden="true"`. La imagen de Inicio tiene su `alt`.
- `SeccionPropuesta`: muestra el título «La propuesta», la introducción y una tarjeta por recurso, con imagen y `alt`.
- `SeccionBienestar`: muestra el título «El bienestar», los cinco beneficios y el cierre. No renderiza un botón de contacto.
- `SeccionContacto`: tiene el id `contacto`, la invitación con el `mailto:`, los campos nombre, correo y mensaje, el honeypot `_gotcha` y cinco dibujos inclinados, tres a la izquierda y dos a la derecha, con `hidden md:block`. Un envío válido llama a Formspree. Si falta un campo o el correo no tiene formato, no llama y avisa junto al campo. Si el honeypot viene completo, no llama. Si la respuesta falla, conserva el texto.
- `PieDePagina`: muestra el logo, íconos de Instagram, Facebook y mail con el mail junto a Facebook, el `mailto:` sin la dirección escrita, una margarita rosa, y «Desansiarte ©» con el año calendario actual como última línea. No renderiza enlaces `tel:` ni LinkedIn. No usa el id `contacto`.
- `App`: contiene `header`, `main` con cuatro `section`, y `footer`.

### Verificación manual

El contraste, el hover de las tarjetas, el menú móvil, la primera pantalla en el teléfono y la ausencia de desplazamiento horizontal desde 320 px se revisan en el navegador. También se revisa con la preferencia de reducir movimiento activada y con `npm run build`.

El `title` del documento es «Desansiarte — arteterapia» y la descripción menciona el espacio de arteterapia para el bienestar emocional.
