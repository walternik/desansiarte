# Requirements Document

## Introduction

Esta etapa construye el sitio institucional de Desansiarte, un espacio de arteterapia acompañado por una facilitadora. Lucía llega desde el celular y quiere entender si este lugar la ayuda a decir lo que no puede poner en palabras. Martín quiere saber cómo es la propuesta y cómo escribir.

El sitio es una sola página con header, cuatro secciones de cuerpo y footer. Es informativo: no tiene backend propio ni datos dinámicos. El formulario de Contacto se envía desde el navegador a Formspree.

La paleta es lila, violeta, blanco, celeste, azul y rosa, con crema y violeta profundo como tonos de apoyo. El logo es `src/assets/logo.png` y el ícono del sitio es `public/desansiarte.ico`. La identidad completa está en `.kiro/skills/brand-design/SKILL.md`.

## Requirements

### Requirement 1

**User Story:** Como visitante, quiero un header con el logo y enlaces a las partes de la página, para llegar rápido a lo que me interesa.

#### Acceptance Criteria

1. WHEN el visitante abre el sitio THEN el sistema SHALL mostrar un header con fondo lila `#e2cbf7`, el logo `src/assets/logo.png` a la izquierda, con altura de 4 rem en móvil y 5 rem en escritorio, y los enlaces Inicio, La propuesta, El bienestar y Contacto.
2. WHEN el visitante elige un enlace del header THEN el sistema SHALL desplazar la página hasta la zona correspondiente sin recargarla, y el título de esa zona SHALL quedar visible debajo del header.
3. WHEN el visitante se desplaza por la página THEN el sistema SHALL mantener el header visible en la parte superior.
4. WHEN una zona está visible THEN el sistema SHALL marcar solo ese enlace del header como botón con fondo violeta y texto blanco. Los demás enlaces SHALL verse como botones sin relleno y SHALL NOT usar subrayado. Una sección cuenta desde que ocupa al menos un 30 % de su alto. Si varias superan ese umbral, gana la primera del orden Inicio, La propuesta, El bienestar, Contacto.
5. WHEN la pantalla es angosta THEN el sistema SHALL reemplazar los enlaces por un botón de menú con etiqueta accesible que muestre y oculte los enlaces, y SHALL cerrar el menú al elegir un enlace.
6. WHEN el visitante usa el logo THEN el sistema SHALL llevarlo a la sección Inicio.
7. IF el navegador carga el sitio THEN el sistema SHALL mostrar `public/desansiarte.ico` como ícono de la pestaña.
8. WHEN el header se muestra THEN el sistema SHALL presentar el logo directamente sobre el lila, con el texto alternativo «Desansiarte — arteterapia».

### Requirement 2

**User Story:** Como visitante, quiero una primera sección que me diga qué es Desansiarte, para entender en pocos segundos si este espacio es para mí.

#### Acceptance Criteria

1. WHEN el visitante abre el sitio THEN el sistema SHALL mostrar la sección Inicio con fondo crema `#F7F2FB`.
2. WHEN la sección Inicio se muestra THEN el sistema SHALL presentar un único `h1` con el texto «Arteterapia», debajo el subtítulo «Cuando las palabras no alcanzan» en el mismo tamaño que el título «La propuesta», un párrafo que presente a Desansiarte como espacio de arteterapia para el bienestar emocional y el autoconocimiento, y dos botones: «Conocé la propuesta» hacia `#propuesta` y «Escribime» hacia `#contacto`.
3. WHEN la sección Inicio se muestra THEN el sistema SHALL mostrar animaciones de fondo relacionadas con la práctica artística, como manchas de acuarela, trazos suaves o recortes de collage, detrás del texto.
4. WHEN hay animaciones de fondo THEN el sistema SHALL dejarlas detrás del contenido, con opacidad baja y sin interceptar clics, de modo que el texto se lea con claridad.
5. IF el visitante tiene activada la preferencia de reducir movimiento THEN el sistema SHALL mostrar los elementos del fondo sin movimiento.
6. WHEN las animaciones se muestran THEN el sistema SHALL ocultarlas a los lectores de pantalla.
7. WHEN la pantalla es angosta THEN el sistema SHALL mostrar menos elementos animados, SHALL ubicar la imagen de Inicio debajo de los botones y SHALL mantener el `h1` y el párrafo legibles sin superposiciones.
8. WHEN la pantalla es ancha THEN el sistema SHALL mostrar la imagen de Inicio junto al texto, dentro de la primera vista junto con el `h1` y los dos botones.

### Requirement 3

**User Story:** Como visitante, quiero ver cómo se trabaja en Desansiarte y con qué recursos, para reconocer si hay un camino expresivo que me sirva.

#### Acceptance Criteria

1. WHEN el visitante llega a la sección La propuesta THEN el sistema SHALL mostrarla con fondo celeste `#b6cef1`.
2. WHEN la sección se muestra THEN el sistema SHALL presentar el título «La propuesta», una introducción sobre el proceso creativo, mirar el panorama completo, el burnout, las enfermedades crónicas, los cuidadores familiares y el acompañamiento, y una tarjeta por recurso con imagen, título y descripción corta.
3. WHEN la sección se muestra THEN el sistema SHALL incluir estas cuatro tarjetas, en este orden: Pintura, Collage y modelado, Escritura, y Música y movimiento.
4. WHEN el puntero entra en una tarjeta THEN el sistema SHALL elevarla, escalar levemente su imagen y cambiar su fondo de blanco a rosa, y WHEN el puntero sale THEN el sistema SHALL devolver la tarjeta al reposo. La transición SHALL repetirse en cada entrada del puntero.
5. WHEN una tarjeta se muestra en reposo THEN el sistema SHALL dejar visibles la imagen, el título y la descripción, sin depender del hover para leerlas.
6. IF el visitante tiene activada la preferencia de reducir movimiento THEN el sistema SHALL mostrar las tarjetas sin desplazamiento ni escala.
7. WHEN el texto se muestra sobre el celeste o sobre la tarjeta THEN el sistema SHALL usar violeta `#402761`, con contraste de al menos 4,5:1.
8. WHEN la pantalla cambia de tamaño THEN el sistema SHALL reacomodar las tarjetas de una a dos o cuatro columnas sin desbordar horizontalmente.

### Requirement 4

**User Story:** Como visitante, quiero saber qué puede abrir este proceso y a quién acompaña, para decidir si me acerco.

#### Acceptance Criteria

1. WHEN el visitante llega a la tercera sección THEN el sistema SHALL mostrarla con fondo blanco y el título «El bienestar».
2. WHEN la sección se muestra THEN el sistema SHALL presentar cinco beneficios, en este orden: Expresión, Autoestima, Calma, Creatividad y Autoconocimiento. Cada uno SHALL tener un ícono de trazo suelto que represente esa palabra, un título y una frase breve. La sección SHALL NOT mostrar los números 01 a 05.
3. WHEN la sección se muestra THEN el sistema SHALL incluir un cierre que indique que cualquier persona puede acercarse y que el arte acompaña sin reemplazar un tratamiento psicológico o médico cuando hace falta.
4. WHEN la sección se muestra THEN el sistema SHALL NOT incluir un botón de contacto. El contacto queda en la sección siguiente.
5. WHEN la sección se muestra THEN el sistema SHALL presentar los beneficios como lista calma, sin la animación de elevación de las tarjetas de La propuesta.
6. WHEN se agrega un beneficio a la lista de datos THEN el sistema SHALL mostrarlo sin cambios en el componente.

### Requirement 5

**User Story:** Como visitante, quiero un footer con las redes y el mail, para comunicarme con Desansiarte.

#### Acceptance Criteria

1. WHEN el visitante llega al final de la página THEN el sistema SHALL mostrar un footer con fondo lila `#e2cbf7` que contenga el logo, más chico que el del header (3 rem en móvil y 3,5 rem en escritorio), los íconos de Instagram, Facebook y mail en un solo color violeta, con el mail junto a Facebook y sin la dirección escrita, una margarita rosa en el lugar de ese texto, con una margarita violeta más chica a la izquierda y una azul más chica a la derecha, ambas descentradas, y, como última línea, el texto «Desansiarte ©» seguido del año calendario actual.
2. WHEN el visitante elige el mail THEN el sistema SHALL abrir un enlace `mailto:desansiartesm@gmail.com`. WHEN elige Instagram o Facebook THEN el sistema SHALL abrir la URL correspondiente en una pestaña nueva.
3. WHEN el footer se muestra THEN el sistema SHALL NOT usar el id `contacto`. Ese ancla pertenece a la sección de formulario.
4. WHEN el footer se muestra THEN el sistema SHALL usar estas URLs y ningún otro contacto: `https://www.instagram.com/desansiarte/` y `https://www.facebook.com/p/Desansiarte-Arteterapia-61593527292800/`. El footer SHALL NOT incluir teléfonos ni LinkedIn.
5. WHEN la pantalla es angosta THEN el sistema SHALL apilar logo, íconos y margarita. WHEN el ancho alcanza tablet THEN el sistema SHALL alinear en una fila el logo, los íconos al centro y la margarita.

### Requirement 6

**User Story:** Como visitante con cualquier dispositivo, quiero que el sitio se vea bien y sea accesible, para leerlo con calma.

#### Acceptance Criteria

1. WHEN el visitante abre el sitio en móvil, tablet o computadora THEN el sistema SHALL mostrarlo sin desplazamiento horizontal y con texto de cuerpo de 16 px como mínimo.
2. WHEN el visitante navega con teclado THEN el sistema SHALL mostrar un foco visible en enlaces y botones.
3. WHEN el sistema muestra texto sobre cualquier fondo THEN el sistema SHALL mantener un contraste mínimo de 4,5:1. El azul `#5b7396` SHALL usarse solo para detalles cortos de al menos 16 px sobre blanco, y para los dibujos decorativos de Contacto.
4. WHEN el sitio se construye THEN el sistema SHALL usar HTML semántico (`header`, `nav`, `main`, `section`, `footer`) y SHALL mostrar el contenido en español.
5. WHEN el visitante abre el sitio THEN el sistema SHALL aplicar la paleta definida en la skill de marca, sin usar otros colores de marca.
6. WHEN el sitio se genera para producción THEN el sistema SHALL producir archivos estáticos con `npm run build`, sin backend.
7. WHEN una imagen de contenido se muestra THEN el sistema SHALL cargarla desde `src/assets/imagenes/` y SHALL incluir un texto alternativo en español.

### Requirement 7

**User Story:** Como visitante, quiero completar un formulario o escribir al mail, para que me respondan sin salir del sitio.

#### Acceptance Criteria

1. WHEN el visitante llega a Contacto THEN el sistema SHALL mostrar una sección con fondo crema `#F7F2FB`, el título «Contacto», la frase «Completá el formulario y te respondemos a la brevedad, o escribinos directamente a desansiartesm@gmail.com» y un formulario con Nombre, Correo, Mensaje y el botón «Enviar».
2. WHEN la frase se muestra THEN el sistema SHALL presentar `desansiartesm@gmail.com` como enlace `mailto:`.
3. WHEN el visitante envía con un campo vacío o con un correo sin formato de mail THEN el sistema SHALL NOT llamar a Formspree y SHALL avisar junto al campo: «Completá tu nombre.», «Completá tu correo.», «El correo no es válido.» o «Escribí tu mensaje.». Los espacios solos cuentan como vacío.
4. WHEN el visitante envía nombre, correo válido y mensaje THEN el sistema SHALL publicar esos datos desde el navegador al endpoint de `contacto.formulario`, sin recargar la página, y SHALL mostrar «Listo. Tu mensaje llegó y te respondemos a la brevedad.»
5. IF el envío falla THEN el sistema SHALL avisar con «No se pudo enviar. Probá de nuevo o escribinos a » seguido del mail, y SHALL conservar lo escrito.
6. WHEN el formulario se muestra THEN el sistema SHALL incluir un campo honeypot de nombre `_gotcha`, oculto a la vista y a los lectores de pantalla. IF ese campo llega con texto THEN el sistema SHALL NOT llamar a Formspree y SHALL mostrar el mismo mensaje de éxito.
7. WHEN la pantalla es de teléfono THEN el sistema SHALL ocultar los dibujos decorativos. WHEN el ancho alcanza tablet THEN el sistema SHALL mostrar seis dibujos de trazo suelto en azul, tres a cada lado del formulario, de tamaños distintos, sin alinear e inclinados: sol, flor y perro a la izquierda; flor, ave y persona a la derecha. SHALL ocultarlos a los lectores de pantalla y SHALL NOT dejar que intercepten clics.
8. WHEN el enlace Contacto del header o el botón «Escribime» se elige THEN el sistema SHALL desplazar hasta esta sección, que lleva el id `contacto`.

## Métricas de éxito

1. Un visitante entiende que Desansiarte es un espacio de arteterapia sin salir de la primera pantalla.
2. Los cuatro enlaces del header llevan a su zona con un solo clic o toque.
3. Las cuatro tarjetas de La propuesta muestran imagen, título y descripción, y se animan cada vez que el puntero entra.
4. Los cinco beneficios aparecen en El bienestar, junto con el cierre que no reemplaza un tratamiento.
5. El footer muestra el logo, los íconos de Instagram, Facebook y mail, y una margarita rosa. La dirección no aparece escrita en el footer. En Contacto, el mail sí se lee dentro de la invitación.
6. El formulario de Contacto envía nombre, correo y mensaje a Formspree y confirma el envío en la misma página. En teléfono no se ven los dibujos de los costados.
7. El texto de cada sección tiene un contraste de al menos 4,5:1 sobre su fondo.
8. El build de producción termina sin errores y la página no tiene desplazamiento horizontal desde 320 px de ancho.
9. Con la preferencia de reducir movimiento activada, no hay elementos en movimiento en la página.
