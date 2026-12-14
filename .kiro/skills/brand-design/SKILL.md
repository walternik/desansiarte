---
name: brand-design
description: Define y aplica la identidad visual, la marca, la paleta de colores, la tipografía, el logotipo, las animaciones y los criterios de diseño del sitio institucional de Desansiarte, un espacio de arteterapia. Utilizar esta skill al crear, diseñar o modificar cualquier parte de la interfaz.
---

# Skill de diseño de marca — Desansiarte

## 1. Identidad de marca

**Nombre de la marca:** Desansiarte
**Subtítulo:** arteterapia

Desansiarte es un espacio de arteterapia acompañado por una facilitadora. La propuesta trabaja el bienestar emocional, el autoconocimiento y el acompañamiento de procesos de salud a través de recursos artísticos. La identidad visual debe transmitir:

- Tranquilidad y bienestar emocional.
- Creatividad, sin estridencia.
- Sentimientos positivos y una cercanía cálida.
- Claridad: se entiende qué es el espacio en pocos segundos.
- Cuidado: un lugar seguro para explorar lo que las palabras no alcanzan.

El diseño debe sentirse calmo, luminoso y hecho a mano. Evitar la estética clínica, la de una guardería de manualidades y la de una plantilla genérica.

### Voz

- Español rioplatense, con voseo, en un trato cercano y respetuoso.
- Frases breves. Una idea por bloque.
- Hablar de personas que se acercan, no de pacientes ni de diagnósticos.
- La arteterapia acompaña. No prometer curas ni presentar el arte como reemplazo de un tratamiento psicológico o médico.
- Escribir el nombre siempre como **Desansiarte**, con la «D» inicial en mayúscula y el resto en minúsculas.
- Escribir la práctica como **arteterapia**, en una sola palabra y en minúsculas, salvo en el logotipo, que ya trae «ARTETERAPIA» en mayúsculas.

## 2. Logotipo e identidad gráfica

El logotipo es el archivo `src/assets/logo.png`. No redibujarlo, recolorearlo, estirarlo ni reemplazarlo.

- Es un wordmark horizontal: «Desansiarte» en caligrafía violeta y, debajo, «ARTETERAPIA» en versalitas. El archivo mide 315×138 px e incluye fondo lila.
- Ese fondo coincide con el lila `#e2cbf7` del header y del footer. El logo va directo sobre esas dos superficies, sin caja blanca, sin sombra y sin borde.
- No colocarlo sobre blanco, crema, celeste, rosa, azul ni violeta: el rectángulo lila del archivo se vería como un parche.
- Mantener la proporción original. En el header, fijar la altura en `h-16` (4 rem) en móvil y `h-20` (5 rem) en escritorio. En el footer, fijar la altura en `h-12` (3 rem) en móvil y `h-14` (3,5 rem) en escritorio. Dejar el ancho en automático.
- Dejar un margen libre alrededor del logo equivalente, como mínimo, a un cuarto de la altura del wordmark.
- Incluir siempre el texto alternativo «Desansiarte — arteterapia».
- El ícono del sitio (favicon) es `public/desansiarte.ico`.
- No utilizar emojis como logotipo ni repetir la caligrafía del logo en títulos o párrafos. El trazo escrito vive solo en la imagen.

## 3. Paleta de colores

La paleta combina los colores del espacio con dos tonos de apoyo para el fondo de Inicio y el hover de los botones.

| Color | Código HEX | Token de Tailwind | Uso principal |
|---|---|---|---|
| Lila | `#e2cbf7` | `lila` | Header, footer y manchas suaves del fondo de Inicio |
| Violeta | `#402761` | `violeta` | Texto, títulos, botones principales, íconos y enlaces |
| Blanco | `#FFFFFF` | `blanco` | Tarjetas de La propuesta, fondo de El bienestar y texto sobre violeta |
| Celeste | `#b6cef1` | `celeste` | Fondo de La propuesta y manchas suaves del fondo de Inicio |
| Azul | `#5b7396` | `azul` | Filetes, íconos de los beneficios y bordes de imagen sobre blanco |
| Rosa | `#fccffc` | `rosa` | Manchas del fondo de Inicio, fondo de la tarjeta al pasar el mouse y centro de la margarita |
| Rosa flor | `#e989d4` | `rosa-flor` | Pétalos de la margarita del footer. El rosa `#fccffc` no se distingue sobre el lila |
| Crema | `#F7F2FB` | `crema` | Fondo de Inicio |
| Violeta profundo | `#2E1A45` | `violeta-profundo` | Hover y estado activo de los botones violetas |

Definir estos valores una sola vez como tokens del tema de Tailwind. No usar valores HEX sueltos en los componentes.

La crema es un lila casi blanco: evita un blanco clínico en la primera pantalla y se distingue del header. El violeta profundo solo oscurece el botón principal al interactuar. El rosa flor solo pinta los pétalos de la margarita, porque el rosa `#fccffc` no se distingue sobre el lila. No sumar más colores.

### Contraste

El violeta `#402761` sobre lila, blanco, crema, celeste y rosa supera 7:1. El blanco sobre violeta y sobre violeta profundo también. Usar violeta para todo párrafo y título que apoye sobre un fondo claro de la paleta.

El azul `#5b7396` sobre blanco llega a 4,8:1. Sirve para detalles cortos de al menos 16 px sobre blanco: un filete, un ícono, el borde de una imagen. No usarlo para párrafos, ni para texto menor a 16 px, ni para texto sobre lila, crema, celeste o rosa: en esos fondos no alcanza 4,5:1. Los íconos del footer van en violeta, no en azul.

El rosa y el celeste no llevan texto blanco. Sobre ellos, el texto es violeta.

### Jerarquía y aplicación de los colores

Cada color tiene una función fija.

**Lila — header y footer**

- Fondo del header y del footer.
- Manchas decorativas de Inicio, detrás del texto y con opacidad baja.
- No usarlo como color de texto.

**Crema — fondo de Inicio y de Contacto**

- Fondo de la primera sección y de la sección Contacto.
- Texto y títulos en violeta.
- El botón «Conocé la propuesta» usa fondo violeta y texto blanco. «Escribime» usa borde violeta y texto violeta.
- Las manchas decorativas usan lila, celeste y rosa.

**Celeste — fondo de La propuesta**

- Fondo continuo de la sección del medio.
- Título e introducción en violeta.
- Las tarjetas apoyan en blanco para separarse del celeste.

**Blanco — tarjetas y El bienestar**

- Superficie de las tarjetas en reposo.
- Fondo de la tercera sección.
- Texto en violeta. Detalles cortos en azul.

**Rosa — acento de interacción**

- Manchas del fondo de Inicio.
- Fondo de la tarjeta cuando el puntero está encima.
- No usarlo en botones ni en texto.

**Violeta — color de acción y de lectura**

- Texto principal, títulos, enlaces del header y botón principal, con texto blanco en el botón.
- Enlace activo del header: botón con fondo violeta y texto blanco. Los demás enlaces son botones sin relleno.
- Hover y activo del botón principal: `#2E1A45`.
- No usar violeta profundo como fondo de una sección.

**Azul — detalle sobre blanco**

- Íconos de los beneficios, filete bajo el título de El bienestar y borde fino de las imágenes de las tarjetas.
- Dibujos decorativos de Contacto, del mismo trazo suelto. Van sobre crema y no son texto.
- No es color de botón ni de párrafo.

## 4. Tipografía

Dos familias, con roles separados.

Títulos:

1. Fraunces.
2. Lora.
3. La serif del sistema (`ui-serif`).

Texto y botones:

1. Nunito Sans.
2. DM Sans.
3. La sans-serif del sistema (`ui-sans-serif`).

Criterios:

- La caligrafía queda reservada al archivo del logo. No aplicar una fuente script a títulos ni a párrafos.
- No usar tipografía monoespaciada.
- Jerarquía clara: título del hero muy grande, títulos de sección grandes, texto de 16 px como mínimo.
- Evitar pesos demasiado finos. Títulos en un peso medio o seminegrita; texto en regular.
- Alturas de línea cómodas, sobre todo en los párrafos del hero y de las introducciones.
- Cargar las fuentes de forma local o con `font-display: swap`.

## 5. Principios de diseño de interfaz

El sitio lo visitan personas que buscan un espacio de bienestar, a menudo desde el celular y sin conocer la arteterapia.

Priorizar:

- Un mensaje claro en la primera pantalla.
- Navegación directa a cada sección y al contacto.
- Contraste alto entre texto y fondo.
- Espacios generosos entre secciones.
- Diseño responsive con enfoque mobile-first.
- Una idea principal por sección.
- Imágenes de la actividad (pintura, collage, escritura, música), sin texto incrustado. Son fotografías reales de licencia libre. El crédito va en el `title` de la imagen y aparece al pasar el mouse.

Evitar:

- Listados de diagnósticos, jerga clínica y promesas de resultados.
- Animaciones que tapen la lectura o que se muevan sin pausa delante del título.
- Degradados llamativos y glassmorphism.
- Tarjetas con sombras pesadas o esquinas muy redondeadas.
- Bloques de texto largos.
- Íconos sin etiqueta para acciones importantes.
- Fotos de stock con sonrisas genéricas, logos de tecnologías y cualquier motivo de software.

## 6. Animaciones de fondo

La primera sección tiene animaciones de fondo relacionadas con la práctica artística. Son decorativas y quedan detrás del texto.

Elementos:

- Manchas suaves de acuarela en lila, celeste y rosa, apoyadas en los bordes.
- Dos trazos finos, como un lápiz, en violeta con opacidad baja.
- Recortes pequeños de collage, rectángulos apenas rotados, también en los bordes.

Reglas:

- Usar solo CSS con `transform` y `opacity`.
- Cada elemento recorre su ciclo en 8 a 14 segundos. El movimiento es lento.
- La opacidad de las manchas no supera el 40 % en el tramo visible, para no competir con el título.
- Los elementos no cruzan el título ni los botones.
- Respetar `prefers-reduced-motion`: sin movimiento, dejando las formas quietas.
- Marcar el contenedor con `aria-hidden="true"` y `pointer-events-none`.
- En móvil, mostrar menos elementos.

## 7. Estilo de los componentes

### Botones

- «Conocé la propuesta» usa fondo violeta, texto blanco y hover violeta profundo.
- «Escribime» usa borde violeta y texto violeta sobre crema. En hover, el fondo pasa a lila y el texto sigue en violeta.
- Altura mínima de 44 px, esquinas ligeramente redondeadas y espacios internos cómodos.
- Etiquetas de una a tres palabras.

### Header

- Fondo lila, fijo al desplazar (`sticky`), con un borde inferior violeta al 15 % de opacidad para separarlo del contenido.
- Logo a la izquierda, con altura `h-16` en móvil y `h-20` en escritorio.
- Enlaces a la derecha: Inicio, La propuesta, El bienestar y Contacto. Color violeta.
- Los enlaces se ven como botones redondeados. El de la sección activa es el único con fondo violeta y texto blanco. Los demás quedan sin relleno, con texto violeta, y no se subrayan.
- En móvil, los enlaces van en un menú desplegable abierto por un botón con etiqueta accesible.

### Tarjetas de La propuesta

Son el único grupo de tarjetas del sitio y se animan cada vez que el puntero entra.

- En reposo: superficie blanca, borde de imagen en azul, título y descripción en violeta, imagen arriba con proporción 3:2.
- Al pasar el mouse: la tarjeta sube 6 px (`translateY(-6px)`), la imagen crece a escala 1,04 y el fondo de la tarjeta pasa a rosa. La transición dura unos 250 ms.
- Al salir el puntero, vuelve al reposo. La próxima entrada repite la misma transición.
- El texto y la imagen se leen completos en reposo. El hover no esconde ni revela contenido.
- Con `prefers-reduced-motion`, la tarjeta no se desplaza ni escala. El cambio de fondo a rosa puede quedar, porque no es movimiento.
- Esquinas con un radio moderado, sombra suave solo durante el hover y espaciado consistente.
- En una pantalla táctil, sin hover, se muestra el estado de reposo.

### El bienestar

- Fondo blanco, título en violeta y un filete azul corto bajo el título.
- Cinco beneficios en lista. Cada uno lleva un ícono azul de trazo suelto, título violeta y una frase breve. Los íconos son: una marca abierta (Expresión), un corazón irregular (Autoestima), dos olas (Calma), un pincel (Creatividad) y un ojo (Autoconocimiento).
- Estos ítems no usan la animación de las tarjetas del medio. La sección se lee en calma.
- Un párrafo de cierre. Esta sección no lleva botón de contacto. El formulario es la sección siguiente.

### Contacto

- Fondo crema, título en violeta y la invitación en violeta. El mail de esa frase es un enlace `mailto:`.
- El formulario apoya en una tarjeta blanca, con Nombre, Correo, Mensaje y el botón «Enviar» en violeta con texto blanco.
- A los costados, desde tablet, cinco dibujos de trazo suelto en azul, inclinados, de tamaños distintos y sin alinear. A la izquierda: sol, flor y barco de papel. A la derecha: flor y nube con rayo. En el teléfono no se muestran. Son decorativos: `aria-hidden` y sin recibir clics.
- El texto del formulario queda en una columna angosta al centro, para no pisar los dibujos.

### Imágenes

Van en `src/assets/imagenes/`, en WebP y sin texto incrustado. Son fotografías reales de licencia libre (CC0, CC BY o CC BY-SA). La de Inicio va en 4:3 y las de las tarjetas en 3:2. El crédito «Foto: {autor}, {licencia} (recorte)» va en el `title` de la imagen y se ve al pasar el mouse.

| Archivo | Motivo | Dónde |
|---|---|---|
| `inicio.webp` | Manos pintando con acuarela sobre un dibujo a lápiz. Nik MacMillan, CC0 | Inicio, al lado del texto en escritorio y debajo de los botones en móvil |
| `pintura.webp` | Caja de acuarelas usada, con pincel. Michal Klajban, CC BY-SA 4.0 | Tarjeta Pintura |
| `collage.webp` | Tijeras sobre recortes de papel. Luovuksissa, CC BY-SA 4.0 | Tarjeta Collage y modelado |
| `escritura.webp` | Manos escribiendo en un cuaderno. Thought Catalog, CC0 | Tarjeta Escritura |
| `movimiento.webp` | Manos en las teclas de un piano. Candeadly, CC BY 4.0 | Tarjeta Música y movimiento |

- La imagen de Inicio se carga enseguida. Las de las tarjetas, en diferido.
- Declarar ancho y alto para reservar el espacio.
- Texto alternativo descriptivo, en español, guardado junto al dato y no improvisado en el componente.
- Bordes ligeramente redondeados. En las tarjetas, un filete azul de 2 px.

### Footer

- Mismo lila del header y borde superior violeta al 15 % de opacidad.
- Logo más chico que el del header (`h-12` en móvil y `h-14` en escritorio).
- Instagram y Facebook como íconos de trazo, en un solo color violeta, sin el wordmark de cada red. No hay teléfonos ni LinkedIn.
- Esos íconos comparten tamaño, grosor de trazo y color. El área táctil es de al menos 44 px y cada enlace tiene nombre accesible.
- El mail es un ícono de sobre, del mismo trazo, tamaño y color que Instagram, colocado junto al ícono de Facebook. La dirección no se muestra: vive en el nombre accesible del enlace y en el `mailto:`.
- En el lugar que ocupaba el texto del mail hay tres margaritas decorativas, no son enlaces. La del centro es rosa, más grande. A su izquierda, una violeta más chica, subida respecto del centro de la rosa. A su derecha, una azul más chica, bajada respecto de ese mismo centro.
- Cada una da un giro breve y vuelve a su lugar, en este orden: rosa, violeta, azul. No se mueven juntas. Con `prefers-reduced-motion`, quedan quietas.
- En teléfono, logo, íconos y margarita se apilan. Desde tablet, el logo, los íconos al centro y la margarita van en una misma fila.
- «Desansiarte ©» seguido del año calendario actual queda centrado bajo los íconos de contacto, en `text-sm`.
- Texto y enlaces en violeta. Subrayado solo en hover y foco.

## 8. Distribución y consistencia visual

La página sigue este orden:

1. Header lila con logo y navegación.
2. Inicio sobre crema, con manchas suaves y la imagen del espacio.
3. La propuesta sobre celeste, con cuatro tarjetas blancas que reaccionan al mouse.
4. El bienestar sobre blanco, con los cinco beneficios en lista.
5. Contacto sobre crema, con el formulario en una tarjeta blanca y dibujos de trazo azul a los costados desde tablet.
6. Footer lila con logo, íconos de contacto y la margarita.

El paso de crema a celeste, de celeste a blanco y de blanco otra vez a crema marca cada sección sin oscurecer la página. El lila abre y cierra.

Mantener consistencia en espaciados, tipografía, bordes, botones e íconos. Usar un ancho máximo de contenido uniforme (`max-w-6xl`) y márgenes laterales iguales.

## 9. Accesibilidad

- Contraste mínimo de 4,5:1 entre texto y fondo, con las excepciones ya medidas del azul: solo detalles cortos de 16 px o más sobre blanco.
- Foco visible en enlaces y botones. Contorno violeta de 2 px sobre fondos claros. Contorno lila o blanco sobre el botón violeta.
- HTML semántico y un solo `h1`, en Inicio: «Arteterapia». Debajo, «Cuando las palabras no alcanzan» en el tamaño del título «La propuesta».
- Texto alternativo en el logo y en las imágenes de contenido. Las animaciones decorativas se ocultan al lector de pantalla.
- Botones y enlaces con tamaño táctil cómodo, desde 44 px.
- Respetar `prefers-reduced-motion` en el fondo, en las tarjetas y en el desplazamiento suave.
- No usar texto menor a 16 px. El mínimo absoluto de cualquier texto visible es 14 px, y el cuerpo no baja de 16 px.

El resultado tiene que sentirse como un espacio de arteterapia: calmo, creativo y cercano.
