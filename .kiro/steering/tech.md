---
inclusion: always
---

# Stack tecnológico

## Tecnologías

- JavaScript.
- React.
- Vite.
- Tailwind CSS.

## Arquitectura

El sitio será una SPA de una sola página, sin backend y sin enrutador.

React gestionará la interfaz. Cada sección del cuerpo es un componente y la página las muestra en orden: Inicio, La propuesta, El bienestar y Contacto. El footer cierra la página. El ancla de Contacto es la sección del formulario.

Vite se utilizará para el desarrollo y la generación del build de producción.

Tailwind CSS se utilizará para los estilos y el diseño responsive. Los colores de la paleta se definen una sola vez como tokens del tema de Tailwind, con los nombres de `.kiro/skills/brand-design/SKILL.md`.

## Recursos estáticos

- El logo está en `src/assets/logo.png` y se importa desde los componentes con `import logoDesansiarte from '../assets/logo.png'`. Vite genera la URL, con hash, en el build. El archivo incluye fondo lila y solo se muestra en el header y en el footer.
- El favicon está en `public/desansiarte.ico`. Se declara en `index.html` con `<link rel="icon" type="image/x-icon" href="/desansiarte.ico">` y Vite lo copia tal cual al build.
- Las imágenes de la práctica son WebP locales en `src/assets/imagenes/`. No cargar imágenes desde un CDN o servicio externo.
- Los textos de la página y los datos de contacto viven en `src/data/`, separados de los componentes.

## Animaciones

- Las animaciones se implementan con CSS (`@keyframes` y transiciones), sin librerías de animación.
- El fondo de Inicio es continuo y usa solo `transform` y `opacity`.
- Las tarjetas de La propuesta se animan con una transición cada vez que el puntero entra: suben 6 px, la imagen escala a 1,04 y el fondo pasa de blanco a rosa. Al salir, vuelven al reposo.
- Con `prefers-reduced-motion: reduce`, el fondo queda quieto, las tarjetas no se desplazan ni escalan y las margaritas del pie no giran.
- Los elementos animados del fondo son decorativos y llevan `aria-hidden="true"`. Las tarjetas siguen siendo contenido legible en reposo.

## Navegación interna

- Los enlaces del header son anclas (`#inicio`, `#propuesta`, `#bienestar`, `#contacto`).
- `#contacto` apunta a la sección del formulario. El footer no usa ese id.
- El desplazamiento suave se activa con CSS (`scroll-behavior: smooth`) y se respeta `prefers-reduced-motion`.
- Cada ancla lleva `scroll-margin-top` suficiente para que el header fijo no tape el título. El valor cubre la altura real del header, logo y padding incluidos.

## Reglas técnicas

- No utilizar TypeScript.
- No implementar backend.
- No agregar enrutador, gestor de estado global ni librerías de UI.
- No incorporar servicios de autenticación ni analítica.
- Evitar dependencias innecesarias.
- Mantener el código modular y reutilizable.
- Los datos de contacto son los reales y viven solo en `src/data/contacto.js`: el mail `desansiartesm@gmail.com`, Instagram, Facebook y el endpoint de Formspree. No inventar teléfonos.
- El formulario se envía con `fetch` desde el navegador. No agregar el SDK de Formspree ni un backend propio.

## Calidad

- Utilizar nombres descriptivos.
- Separar los datos de los componentes visuales.
- Evitar duplicación de código.
- Accesibilidad: HTML semántico (`header`, `main`, `section`, `footer`, `nav`), texto alternativo en el logo y en las imágenes, y foco visible.
- Pruebas con Vitest y React Testing Library, solo para la estructura de la página y los datos.
- Verificar con `npm run build` y `npm run lint` antes de dar una tarea por terminada.
- Mantener compatibilidad con el despliegue como sitio estático en Firebase Hosting, publicado automáticamente con GitHub Actions al hacer push a `main`. El sitio público previsto es `https://desansiarte.web.app/`.

## Limitaciones

El sitio es informativo y estático. El formulario de Contacto publica en Formspree desde el navegador. El mail del pie y el de la invitación abren el cliente de correo. Las redes abren su sitio.
