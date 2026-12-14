# Plan de implementación

- [x] 1. Preparar el proyecto
  - Crear el proyecto con Vite y React en JavaScript, sin TypeScript, en la raíz del repositorio. El logo ya está en `src/assets/logo.png` y el ícono ya está en `public/desansiarte.ico`. No reemplazarlos.
  - Instalar y configurar Tailwind CSS con su integración para Vite. Agregar Vitest, React Testing Library y `jsdom` como dependencias de desarrollo.
  - Declarar el favicon en `index.html` con `/desansiarte.ico`, el `lang="es"`, el título «Desansiarte — arteterapia», una descripción del espacio de arteterapia y un `noscript` breve.
  - Definir en `src/index.css` los tokens de color de la skill de marca, Fraunces y Nunito Sans, `scroll-behavior: smooth` y el bloque `prefers-reduced-motion`.
  - Crear los scripts `dev`, `build`, `lint` y `test`.
  - _Requirements: 1.7, 6.4, 6.5, 6.6_

- [x] 2. Crear las imágenes y los datos de la página
  - [x] 2.1 Crear las cinco imágenes de la práctica
    - Guardar en `src/assets/imagenes/` los WebP `inicio.webp`, `pintura.webp`, `collage.webp`, `escritura.webp` y `movimiento.webp`.
    - Motivos, proporción y textos alternativos según `.kiro/specs/sitio-institucional/design.md`. Sin texto incrustado y dentro de la paleta.
    - _Requirements: 2.8, 3.3, 6.7_
  - [x] 2.2 Escribir las pruebas y los datos
    - Crear `src/data/enlacesNavegacion.js`, `src/data/inicio.js`, `src/data/propuesta.js`, `src/data/bienestar.js`, `src/data/contacto.js` y una prueba por archivo.
    - Comprobar los cuatro enlaces, el `h1`, las cuatro tarjetas en orden, los cinco beneficios en orden, las URLs reales y el mail `desansiartesm@gmail.com`.
    - _Requirements: 1.1, 2.2, 3.3, 4.2, 4.3, 5.1, 5.4_

- [x] 3. Implementar el header
  - Crear `src/hooks/useSeccionActiva.js`. Devuelve `null` si no hay `IntersectionObserver` y desconecta el observador al desmontar.
  - Crear `src/components/Encabezado.jsx` y su prueba. Fondo lila, logo enlazado a `#inicio`, con altura `h-16` en móvil y `h-20` en escritorio, enlaces de `enlacesNavegacion`, enlace activo como botón violeta con texto blanco, y header `sticky`.
  - Agregar el menú móvil con botón con `aria-label`, `aria-expanded` y `aria-controls`. Elegir un enlace lo cierra.
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.8_

- [x] 4. Implementar la sección Inicio con el fondo animado
  - Crear `src/components/FondoAnimado.jsx`: manchas de acuarela, trazos y recortes de collage, solo con CSS, con `aria-hidden="true"` y `pointer-events-none`.
  - Agregar los `@keyframes` en `src/index.css` y ocultar parte de los elementos en móvil con `hidden md:block`.
  - Crear `src/components/SeccionInicio.jsx` y su prueba: fondo crema, un único `h1` con el texto definido, párrafo, botones «Conocé la propuesta» y «Escribime», e imagen con su `alt`.
  - En móvil, la imagen va debajo de los botones. Desde `md`, texto e imagen comparten la primera pantalla.
  - Comprobar que el texto queda por encima de las animaciones y que con reducir movimiento no hay movimiento.
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8_

- [x] 5. Implementar la sección La propuesta
  - Crear `src/components/SeccionPropuesta.jsx` y su prueba.
  - Fondo celeste, título «La propuesta», introducción y cuatro tarjetas con imagen, título y descripción.
  - Transición de hover: elevación de 6 px, escala de imagen a 1,04 y fondo rosa, repetida en cada entrada del puntero. Con reducir movimiento, sin desplazamiento ni escala.
  - Cuadrícula de una a dos o cuatro columnas, sin desbordar horizontalmente.
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8_

- [x] 6. Implementar la sección El bienestar
  - Crear `src/components/SeccionBienestar.jsx` y su prueba.
  - Fondo blanco, título «El bienestar», filete azul, cinco beneficios en lista, párrafo de cierre, sin botón de contacto.
  - Los beneficios no usan la animación de las tarjetas del medio.
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6_

- [x] 7. Implementar el footer
  - Crear `src/components/PieDePagina.jsx` y su prueba.
  - Footer con fondo lila, sin el id `contacto`, logo más chico, íconos de Instagram, Facebook y mail en un solo violeta, el mail junto a Facebook y sin la dirección escrita, y una margarita rosa en ese lugar. Desde tablet, logo, íconos y margarita van en una fila. «Desansiarte ©» con el año calendario actual es la última línea.
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

- [x] 8. Armar la página y verificar
  - Integrar los componentes en `src/App.jsx` y `src/main.jsx`: `header`, `main` con cuatro `section` y `footer`. Agregar `scroll-margin-top` a las anclas.
  - Escribir la prueba de `App`: estructura semántica y que cada enlace del header apunta a un ancla existente.
  - Ejecutar `npm run test`, `npm run lint` y `npm run build` sin errores.
  - Revisar en el navegador el contraste, el hover de las tarjetas, el menú móvil, la primera pantalla en ancho de teléfono, la ausencia de desplazamiento horizontal desde 320 px y la preferencia de reducir movimiento.
  - _Requirements: 1.2, 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7_

- [x] 9. Implementar la sección Contacto
  - Crear `src/components/SeccionContacto.jsx` y su prueba.
  - Fondo crema, título «Contacto», invitación con el mail como `mailto:` y formulario de nombre, correo y mensaje que publica en Formspree sin salir de la página.
  - Honeypot `_gotcha`. Si viene completo, no se llama a Formspree. Si falta un campo o el correo no tiene formato, se avisa junto al campo y no se envía. Si el envío falla, se conserva lo escrito.
  - Desde tablet, cinco dibujos de trazo azul suelto, inclinados y de distinto tamaño: sol, flor y barco de papel a la izquierda; flor y nube con rayo a la derecha. En teléfono, ocultos.
  - El id `contacto` vive en esta sección. El enlace activo de Contacto usa el mismo umbral del 30 % que el resto.
  - _Requirements: 1.4, 5.3, 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8_
